"""Developer-only fused lumen export, alpha.5. Not a diagnostic or flow-ready model.
Requires numpy, scipy, scikit-image, trimesh. Run from any directory.
The browser uses continuous separate tubes; this exporter generates an implicit
union of tapered segment capsules, separately for RCA/LCA and optional Ramus.
"""
import argparse, json
from pathlib import Path
import numpy as np
import trimesh
from skimage.measure import marching_cubes

HERE=Path(__file__).resolve().parent
def smooth_radius(profile, d):
    p=np.asarray(profile,dtype=float)
    i=np.clip(np.searchsorted(p[:,0],d,side="right")-1,0,len(p)-2)
    t=np.clip((d-p[i,0])/(p[i+1,0]-p[i,0]),0,1)
    return p[i,1]+(p[i+1,1]-p[i,1])*t*t*(3-2*t)

def resample(points, profile, extra=(), step=.3):
    p=np.asarray(points,dtype=float)
    a=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]
    k=np.unique(np.r_[a, np.asarray(extra,dtype=float), np.linspace(0,a[-1],int(np.ceil(a[-1]/step))+1)])
    k=k[(k>=0)&(k<=a[-1]+1e-8)]
    # Merge numerically identical knots, retaining explicit endpoints.
    k=k[np.r_[True,np.diff(k)>1e-8]]
    return np.column_stack([np.interp(k,a,p[:,i]) for i in range(3)]),smooth_radius(profile,k)

def blend_junction(field, lo, spacing, parent, child, width=.24, extent=5.):
    """Local polynomial smooth-min only at a known parent-child ostium."""
    root=child[0][0]
    shape=np.array(field.shape)
    lower=np.maximum(0,np.floor((root-extent-lo)/spacing).astype(int))
    upper=np.minimum(shape,np.ceil((root+extent-lo)/spacing).astype(int)+1)
    box=tuple(slice(int(l),int(h)) for l,h in zip(lower,upper))
    local_lo=lo+lower*spacing; local_shape=upper-lower
    def vessel_field(path):
        p,r=path; f=np.full(tuple(local_shape),1.,np.float32)
        for i in range(len(p)-1):
            a,b=p[i],p[i+1];v=b-a;vv=np.dot(v,v)
            if vv<1e-14:continue
            pad=max(r[i],r[i+1])+1.
            l=np.maximum(0,np.floor((np.minimum(a,b)-pad-local_lo)/spacing).astype(int));h=np.minimum(local_shape,np.ceil((np.maximum(a,b)+pad-local_lo)/spacing).astype(int)+1)
            if np.any(h<=l):continue
            ix=tuple(slice(int(x),int(y)) for x,y in zip(l,h));gr=np.ogrid[tuple(slice(int(x),int(y)) for x,y in zip(l,h))]
            d=[local_lo[j]+gr[j]*spacing-a[j] for j in range(3)];t=np.clip(sum(d[j]*v[j] for j in range(3))/vv,0,1)
            z=np.sqrt(sum((d[j]-t*v[j])**2 for j in range(3)))-(r[i]+t*(r[i+1]-r[i]));np.minimum(f[ix],z.astype(np.float32),out=f[ix])
        return f
    A,B=vessel_field(parent),vessel_field(child)
    gr=np.ogrid[tuple(slice(0,int(x)) for x in local_shape)]
    dist=np.sqrt(sum((local_lo[j]+gr[j]*spacing-root[j])**2 for j in range(3)))
    W=width*np.clip((extent-dist)/2,0,1)
    f=np.minimum(A,B)-np.maximum(W-np.abs(A-B),0)**2/(4*np.maximum(W,1e-9))
    np.minimum(field[box],f.astype(np.float32),out=field[box])

def union_tubes(paths, spacing=.12, blend=None):
    xyz=np.concatenate([p for p,r in paths])
    radius=max(float(r.max()) for p,r in paths)
    lo=np.floor((xyz.min(axis=0)-radius-3*spacing)/spacing)*spacing
    hi=xyz.max(axis=0)+radius+3*spacing
    shape=np.ceil((hi-lo)/spacing).astype(int)+1
    if np.prod(shape,dtype=np.int64)>350_000_000:
        raise ValueError(f"Grid too large {shape}; reduce scope, not small-vessel resolution")
    field=np.full(tuple(shape),2*spacing,np.float32)
    for p,r in paths:
        for i in range(len(p)-1):
            a,b=p[i],p[i+1]; v=b-a; vv=np.dot(v,v)
            if vv<1e-14: continue
            pad=max(r[i],r[i+1])+2*spacing
            lower=np.maximum(0,np.floor((np.minimum(a,b)-pad-lo)/spacing).astype(int))
            upper=np.minimum(shape,np.ceil((np.maximum(a,b)+pad-lo)/spacing).astype(int)+1)
            ix=tuple(slice(int(l),int(h)) for l,h in zip(lower,upper))
            grid=np.ogrid[tuple(slice(int(l),int(h)) for l,h in zip(lower,upper))]
            d=[lo[j]+grid[j]*spacing-a[j] for j in range(3)]
            t=np.clip(sum(d[j]*v[j] for j in range(3))/vv,0,1)
            f=np.sqrt(sum((d[j]-t*v[j])**2 for j in range(3)))-(r[i]+t*(r[i+1]-r[i]))
            np.minimum(field[ix],f.astype(np.float32),out=field[ix])
    if blend is not None: blend_junction(field,lo,spacing,*blend)
    vertices,faces,_,_=marching_cubes(field,level=0,spacing=(spacing,)*3,allow_degenerate=False)
    mesh=trimesh.Trimesh(vertices=vertices+lo,faces=faces,process=True)
    mesh.fix_normals()
    components=mesh.split(only_watertight=False)
    if not mesh.is_watertight or len(components)!=1 or not mesh.is_winding_consistent or mesh.euler_number!=2:
        raise RuntimeError(f"Union QA failed: watertight={mesh.is_watertight}, components={len(components)}, winding={mesh.is_winding_consistent}, euler={mesh.euler_number}")
    return mesh,dict(vertices=len(mesh.vertices),faces=len(mesh.faces),watertight=bool(mesh.is_watertight),components=len(components),winding_consistent=bool(mesh.is_winding_consistent),grid_shape=shape.tolist(),spacing=spacing,euler_number=int(mesh.euler_number))

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--spacing",type=float,default=.12)
    p.add_argument("--output",type=Path,default=HERE/"exports")
    p.add_argument("--data",type=Path,default=HERE/"lumen-model.json")
    args=p.parse_args()
    if not 0<args.spacing<=.13: p.error("spacing must be >0 and <=.13 model units")
    d=json.loads(args.data.read_text()); args.output.mkdir(parents=True,exist_ok=True)
    curves=d["curves"]; anchors=d["anchors"]; profiles=d["profiles"]
    paths={k:resample(v,profiles[k],[a["arc"] for a in anchors.values() if a["parent"]==k],step=.3) for k,v in curves.items() if k not in ("L-PDA","L-PLB")}
    sets={"RCA":["RCA","R-PDA","R-PLB","AM","Conus","RV1","PS1","PS2"],"LCA":["LAD","LCX","D1","D2","OM1","OM2","S1","S2","S3"]}
    report={"version":d["version"],"note":"voxelized capsule union with local LCx-OM1 smooth-min width .24, radial extent 5; no anatomical validation or proof against unintended contacts", "meshes":{}}
    scene=trimesh.Scene()
    for name,keys in sets.items():
        mesh,qa=union_tubes([paths[k] for k in keys],args.spacing,blend=(paths['LCX'],paths['OM1']) if name=='LCA' else None)
        mesh.visual.face_colors=[224,173,121,255] if name=="RCA" else [121,214,198,255]
        scene.add_geometry(mesh,node_name=name,geom_name=name)
        report["meshes"][name]=qa
    (args.output/"coronary_refined_right_supply.glb").write_bytes(scene.export(file_type="glb"))
    # Optional Ramus is a separate LCA union rather than overlapping variants.
    mesh,qa=union_tubes([paths[k] for k in sets["LCA"]+["RAMUS"]],args.spacing,blend=(paths["LCX"],paths["OM1"]))
    mesh.visual.face_colors=[121,214,198,255]
    variant=trimesh.Scene()
    variant.add_geometry(scene.geometry["RCA"].copy(),node_name="RCA",geom_name="RCA")
    variant.add_geometry(mesh,node_name="LCA_with_Ramus",geom_name="LCA_with_Ramus")
    (args.output/"coronary_refined_ramus.glb").write_bytes(variant.export(file_type="glb"))
    report["meshes"]["LCA_with_Ramus"]=qa
    (args.output/"mesh-qa.json").write_text(json.dumps(report,indent=2)+"\n")
    print(json.dumps(report,indent=2))

if __name__=="__main__": main()
