// Review 2 fixed meshes; legacy roadmap projections and shared UI state.
window.createAtlasFusion = function (D) {
const cache=new Map();
const vs=`attribute vec3 p;attribute vec3 n;attribute float id;attribute float travel;attribute float pickid;uniform vec3 R,U,F;uniform vec2 offset;uniform vec2 aspect;varying vec3 N;varying float I,T,P;void main(){vec3 q=p;gl_Position=vec4((dot(q,R)-offset.x)*aspect.x,(dot(q,U)-offset.y)*aspect.y,-dot(q,F)/250.,1.);N=vec3(dot(n,R),dot(n,U),-dot(n,F));I=id;T=travel;P=pickid;}`;
const fs=`precision mediump float;varying vec3 N;varying float I,T,P;uniform float selected,progress,pick;uniform vec3 base,backdrop;uniform sampler2D palette;void main(){if(T>progress+0.00001)discard;if(pick>0.5){gl_FragColor=vec4(P/255.0,0.,0.,1.);return;}vec4 swatch=texture2D(palette,vec2((floor(I+.5)+.5)/256.,.5));vec3 col=mix(base,swatch.rgb,swatch.a);bool isSelected=selected>0.5&&abs(I-selected)<0.4;float shade=.55+.45*max(0.,dot(normalize(N),normalize(vec3(-.4,.6,-1.))));vec3 lit=col*shade;if(selected>0.5){if(isSelected){float focusShade=.78+.22*max(0.,dot(normalize(N),normalize(vec3(-.4,.6,-1.))));lit=col*focusShade;if(backdrop.r<.5)lit=mix(lit,vec3(1.),.10);}else{float grey=dot(lit,vec3(.2126,.7152,.0722));lit=mix(backdrop,mix(lit,vec3(grey),.82),.39);}}gl_FragColor=vec4(lit,1.);}`;
function bytes(s){let t=atob(s),a=new Uint8Array(t.length);for(let i=0;i<t.length;i++)a[i]=t.charCodeAt(i);return a.buffer}
function unpack(k){if(cache.has(k))return cache.get(k);let m=D.meshes[k],p=new Float32Array(bytes(m.v)),n=new Float32Array(bytes(m.n)),f=new Uint32Array(bytes(m.f)),id=new Uint8Array(bytes(m.id)),t=new Float32Array(bytes(m.t)),pk=new Uint8Array(bytes(m.pick)),buf=new Float32Array(f.length*9);for(let i=0;i<f.length;i++){let v=f[i]*3,b=i*9,j=Math.floor(i/3);buf.set(p.subarray(v,v+3),b);buf.set(n.subarray(v,v+3),b+3);buf[b+6]=id[j];buf[b+7]=t[f[i]];buf[b+8]=pk[j]}let out={buf,count:f.length};cache.set(k,out);return out}
function shader(gl,t,s){let x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x}
function setup(canvas){let gl=new URLSearchParams(location.search).get('renderer')==='canvas'?null:canvas.getContext('webgl',{antialias:false,preserveDrawingBuffer:false});if(!gl){const ctx=canvas.getContext('2d');if(!ctx)throw Error('Neither WebGL nor Canvas available');return {ctx,projected:null}};let pg=gl.createProgram();gl.attachShader(pg,shader(gl,gl.VERTEX_SHADER,vs));gl.attachShader(pg,shader(gl,gl.FRAGMENT_SHADER,fs));gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pg));gl.useProgram(pg);let loc={};for(let k of ['p','n','id','travel','pickid'])loc[k]=gl.getAttribLocation(pg,k);for(let k of ['R','U','F','aspect','offset','selected','progress','pick','base','backdrop','palette'])loc[k]=gl.getUniformLocation(pg,k);gl.enable(gl.DEPTH_TEST);return {gl,pg,loc,buffers:new Map(),paletteTexture:gl.createTexture(),paletteKey:null}}
function clipTriangle(pts,level){let out=[];for(let i=0;i<pts.length;i++){let a=pts[i],b=pts[(i+1)%pts.length],ai=a[3]<=level,bi=b[3]<=level;if(ai)out.push(a);if(ai!==bi){let t=(level-a[3])/(b[3]-a[3]);out.push(a.map((x,j)=>x+(b[j]-x)*t))}}return out}
function keys(s){return [...(s.tree==='LCA'?[]:['RCA_'+s.dominance]),...(s.tree==='RCA'?[]:['LCA_'+s.dominance+(s.ramus?'_RI':'')])]}
function init(canvas){
 try{return {...setup(canvas),canvas}}catch(err){console.warn('Fusion WebGL fallback:',err.message);return null}
}
const DARK=[11,20,25], LIGHT=[235,240,243], RCA=[224,173,120], LCA=[120,214,199];
let currentPalette={key:null,rgb:[],rgba:new Uint8Array(256*4)};
function paletteFor(input){
 const colors=D.labels.map(label=>String(input?.[label]||'').toLowerCase());
 const key=colors.join('|');if(key===currentPalette.key)return currentPalette;
 const rgb=[],rgba=new Uint8Array(256*4);
 colors.forEach((hex,i)=>{if(i>=255||!/^#[0-9a-f]{6}$/.test(hex))return;const id=i+1,c=hex.slice(1).match(/../g).map(n=>parseInt(n,16));rgb[id]=c;rgba.set([...c,255],id*4)});
 return currentPalette={key,rgb,rgba};
}
function config(state,f){return {...state,f,ids:keys(state),hitCode:0,swatches:paletteFor(state.palette),background:state.theme==='light'?LIGHT:DARK}}
function bindPalette(v,swatches){
 const g=v.gl;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,v.paletteTexture);
 if(v.paletteKey===swatches.key)return;
 g.texImage2D(g.TEXTURE_2D,0,g.RGBA,256,1,0,g.RGBA,g.UNSIGNED_BYTE,swatches.rgba);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);v.paletteKey=swatches.key;
}
function draw(v,state,pick=false){
 const {canvas,gl,loc}=v,{f,ids,progress,chosen,swatches,background}=state;
 if(v.ctx&&!gl){if(!pick)draw2d(v,state);return}
 const d=Math.min(1.5,devicePixelRatio||1),w=Math.max(1,Math.round(f.w*d)),h=Math.max(1,Math.round(f.h*d));
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 gl.viewport(0,0,w,h);gl.clearColor(...(pick?[0,0,0]:background.map(x=>x/255)),1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(v.pg);
 gl.uniform3fv(loc.R,f.b.right);gl.uniform3fv(loc.U,f.b.up);gl.uniform3fv(loc.F,f.b.eye);
 gl.uniform2f(loc.aspect,2*f.scale/f.w,2*f.scale/f.h);gl.uniform2f(loc.offset,f.cx,f.cy);
 bindPalette(v,swatches);gl.uniform1i(loc.palette,0);gl.uniform3fv(loc.backdrop,background.map(x=>x/255));gl.uniform1f(loc.selected,chosen);gl.uniform1f(loc.progress,progress);gl.uniform1f(loc.pick,pick?1:0);
 if(pick)gl.disable(gl.DITHER);else gl.enable(gl.DITHER);
 for(const k of ids){
  const m=unpack(k);
  if(!v.buffers.has(k)){const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,m.buf,gl.STATIC_DRAW);v.buffers.set(k,buf)}
  gl.bindBuffer(gl.ARRAY_BUFFER,v.buffers.get(k));
  for(const [key,size,off] of [['p',3,0],['n',3,12],['id',1,24],['travel',1,28],['pickid',1,32]]){gl.enableVertexAttribArray(loc[key]);gl.vertexAttribPointer(loc[key],size,gl.FLOAT,false,36,off)}
  gl.uniform3fv(loc.base,(k.startsWith('RCA')?RCA:LCA).map(x=>x/255));gl.drawArrays(gl.TRIANGLES,0,m.count);
 }
}
// Cache orthographic projection and lighting while only contrast or selection changes.
function draw2d(v,{f,ids,progress,chosen,swatches,background}){
 const c=v.canvas,d=Math.min(1.5,devicePixelRatio||1),w=Math.round(f.w*d),h=Math.round(f.h*d),ctx=v.ctx;
 const key=JSON.stringify([ids,f.w,f.h,f.cx,f.cy,f.scale,f.b.right,f.b.up,f.b.eye,swatches.key,background]);
 const resized=c.width!==w||c.height!==h;
 if(resized){c.width=w;c.height=h}
 if(v.projectionKey!==key){
  const light=[0,1,2].map(i=>(-.4*f.b.right[i]+.6*f.b.up[i]+f.b.eye[i])/Math.sqrt(1.52)), faces=[];
  const shadeColor=(rgb,shade,kind='normal')=>{let lit=rgb.map(x=>x*shade);if(kind==='dim'){const grey=.2126*lit[0]+.7152*lit[1]+.0722*lit[2];lit=lit.map((x,i)=>.39*(.18*x+.82*grey)+.61*background[i]);}else if(kind==='selected'){const focusShade=.78+.22*(shade-.55)/.45;lit=rgb.map(x=>x*focusShade);if(background[0]<128)lit=lit.map(x=>.9*x+25.5)}return 'rgb('+lit.map(Math.round).join(',')+')'};
  for(const k of ids){const z=unpack(k).buf,base=k.startsWith('RCA')?RCA:LCA;
   for(let i=0;i<z.length;i+=27){const t=[];let l=0;for(let j=0;j<3;j++){const q=i+j*9;t.push([...f.project([z[q],z[q+1],z[q+2]]),z[q+7]]);l+=z[q+3]*light[0]+z[q+4]*light[1]+z[q+5]*light[2]}
    const shade=.55+.45*Math.max(0,l/3),depth=(t[0][2]+t[1][2]+t[2][2])/3;
    const id=z[i+6],tint=swatches.rgb[id]||base;faces.push({t,depth,id,code:z[i+8],min:Math.min(t[0][3],t[1][3],t[2][3]),max:Math.max(t[0][3],t[1][3],t[2][3]),normal:shadeColor(tint,shade),dim:shadeColor(tint,shade,'dim'),selected:shadeColor(tint,shade,'selected')});
   }
  }
  faces.sort((a,b)=>a.depth-b.depth);v.projectionFaces=faces;v.projectionKey=key;v.paintKey=null;
 }
 const paintKey=JSON.stringify([key,progress,chosen,w,h]);if(!resized&&v.paintKey===paintKey)return;
 const level=progress+1e-5,polys=[];
 for(const x of v.projectionFaces){if(x.min>level)continue;const p=x.max<=level?x.t:clipTriangle(x.t,level);if(p.length<3)continue;const depth=p===x.t?x.depth:p.reduce((s,q)=>s+q[2],0)/p.length;polys.push([p,depth,x.code,chosen?(x.id===chosen?x.selected:x.dim):x.normal])}
 // Clipped triangles may change average depth. Retain the previous painter ordering.
 if(progress<1)polys.sort((a,b)=>a[1]-b[1]);ctx.setTransform(d,0,0,d,0,0);ctx.fillStyle='rgb('+background.join(',')+')';ctx.fillRect(0,0,f.w,f.h);
 for(const [p,,,rgb] of polys){ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);ctx.closePath();ctx.fillStyle=rgb;ctx.fill()}
 v.projected=polys;v.paintKey=paintKey;
}
function pick(v,state,x,y){
 if(v.gl){
  draw(v,state,true);
  const g=v.gl,w=v.canvas.width,h=v.canvas.height,p=new Uint8Array(4);
  g.readPixels(Math.min(w-1,Math.max(0,Math.floor(x*w/state.f.w))),Math.min(h-1,Math.max(0,h-1-Math.floor(y*h/state.f.h))),1,1,g.RGBA,g.UNSIGNED_BYTE,p);
  draw(v,state);return p[0];
 }
 for(let i=(v.projected?.length||0)-1;i>=0;i--){let [p,,code]=v.projected[i],inside=false;for(let j=0,k=p.length-1;j<p.length;k=j++){let a=p[j],b=p[k];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside}if(inside)return code}
 return 0;
}
return {init, draw, pick, config, labels:D.labels, candidates:D.pickLabels};

};
