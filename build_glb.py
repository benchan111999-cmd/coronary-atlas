"""Generate a display mesh from the published mean centerlines. Radii are illustrative."""
from pathlib import Path
import numpy as np, json, trimesh
from scipy.interpolate import PchipInterpolator
here=Path(__file__).resolve().parent
raw={k:np.array(v)[:,[0,2,1]]*np.array([1,1,-1])+np.array([-100,73,95]) for k,v in json.loads((here/'centerlines.json').read_text()).items()}
parts=[('pRCA','RCA',0,7,1.85,1.6,'f2c58c'),('mRCA','RCA',7,18,1.6,1.3,'dc955f'),('dRCA','RCA',18,29,1.3,1.05,'b96d46'),('R-PDA','R-PDA',0,13,.95,.34,'e6cd86'),('R-PLB','R-PLB',0,14,.9,.3,'e49b8e'),('LM','LAD',0,2,2.1,1.85,'b8eee4'),('pLAD','LAD',2,6,1.65,1.4,'8de3cf'),('mLAD','LAD',6,18,1.4,1.04,'48bca6'),('dLAD','LAD',18,30,1.04,.35,'299589'),('D1','D1',0,13,.9,.3,'e5dd9a'),('D2','D2',0,13,.75,.25,'c5b66d'),('pLCx','LCX',0,8,1.55,1.25,'8bb9f5'),('dLCx','LCX',8,32,1.25,.5,'517fc6'),('OM1','OM1',0,12,.95,.3,'bcaaf0'),('OM2','OM2',0,14,.85,.25,'9384d5'),('Ramus','RAMUS',0,14,1,.3,'d4a6d9'),('L-PDA','L-PDA',0,13,.8,.3,'e6cd86'),('L-PLB','L-PLB',0,14,.8,.3,'e49b8e')]
def mesh(p,r0,r1,col):
 t=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))];ts=np.linspace(0,t[-1],max(20,int(t[-1]*3)));q=PchipInterpolator(t,p,axis=0)(ts); tangent=np.gradient(q,axis=0);tangent/=np.linalg.norm(tangent,axis=1)[:,None];norm=np.array([0.,1.,0.]);vertices=[];N=20
 for i,(center,tg) in enumerate(zip(q,tangent)):
  norm=norm-tg*np.dot(norm,tg)
  if np.linalg.norm(norm)<1e-8:norm=np.cross(tg,[1,0,0] if abs(tg[0])<.9 else [0,0,1])
  norm/=np.linalg.norm(norm);binorm=np.cross(tg,norm);r=r0+(r1-r0)*i/(len(q)-1);vertices.extend(center+r*(np.cos(a)*norm+np.sin(a)*binorm) for a in np.linspace(0,2*np.pi,N,endpoint=False))
 faces=[]
 for i in range(len(q)-1):
  for j in range(N):
   a=i*N+j;b=i*N+(j+1)%N;c=a+N;d=b+N;faces.extend([(a,b,c),(b,d,c)])
 for start,center,reverse in [(0,q[0],True),((len(q)-1)*N,q[-1],False)]:
  idx=len(vertices);vertices.append(center)
  for j in range(N):
   a=start+j;b=start+(j+1)%N;faces.append((idx,b,a) if reverse else (idx,a,b))
 m=trimesh.Trimesh(vertices=np.array(vertices),faces=np.array(faces),process=False);m.fix_normals();m.visual.face_colors=[int(col[i:i+2],16) for i in (0,2,4)]+[255];return m
for name,subset in [('coronary_mean_right_supply',parts[:15]),('coronary_mean_all_variants',parts)]:
 scene=trimesh.Scene()
 for label,key,a,b,r0,r1,c in subset:scene.add_geometry(mesh(raw[key][a:b+1],r0,r1,c),node_name=label,geom_name=label)
 (here/(name+'.glb')).write_bytes(scene.export(file_type='glb'));print(name,len(scene.geometry),sum(len(m.faces) for m in scene.geometry.values()),all(m.is_watertight for m in scene.geometry.values()))
