/* Optional, separate BodyParts3D reference. Never use its geometry to fit the cohort roadmap. */
(function () {
  'use strict';
  const base = new URL('.', document.currentScript.src);
  const panels = new WeakMap();
  let payload, inflight;
  const legend = { LM: 'LM', LAD: 'LAD', LCx: 'LCx', RCA: 'RCA', PDA: 'PDA' };
  const tr = (p, zh, en) => p.zh ? zh : en;
  const q = (p, sel) => p.el.querySelector(sel);
  const dot = (v, u) => v[0]*u[0]+v[1]*u[1]+v[2]*u[2];
  const byId = (a, id) => a.find(s=>s.id===id);
  function load() {
    if (payload) return Promise.resolve(payload);
    if (!inflight) inflight = Promise.all(['native-heart.json','native-coronary.json'].map(async name=>{
      const res=await fetch(new URL(name, base));
      if(!res.ok) throw Error('Reference unavailable');
      return res.json();
    })).then(([h,c])=>{
      if (!Array.isArray(h.structures) || !Array.isArray(c.vessels) || typeof h.transform!=='string'||typeof c.transform!=='string'||h.transform.split(';')[0].replace(/\s/g,'')!==c.transform.split(';')[0].replace(/\s/g,'')) throw Error('Native coordinate mismatch');
      return payload={structures:h.structures,vessels:c.vessels};
    }).finally(()=>{inflight=null});
    return inflight;
  }
  function labels(p) {
    if (p.lastZh===p.zh) return;
    p.lastZh=p.zh;
    q(p,'summary').textContent=tr(p,'心臟解剖參考','Heart anatomy reference');
    const comparison=tr(p,'同一投照方向 · 獨立 BodyParts3D 圖譜；未與主圖對位或共用比例。','Same projection direction · separate BodyParts3D atlas; no alignment or common scale with the roadmap.');
    q(p,'.ahr-intro').textContent=comparison;
    p.canvas.setAttribute('aria-label',tr(p,'獨立教學圖譜的心臟輪廓及冠脈位置','Heart contours and coronary positions in a separate teaching atlas'));
    q(p,'.ahr-gloss').textContent=tr(p,'LV 左心室腔 · RV 右心室腔 · Ao 升主動脈','LV left ventricular cavity · RV right ventricular cavity · Ao ascending aorta');
    q(p,'.ahr-context').textContent=tr(p,'典型走行：LAD 沿前室間溝、PDA 沿下方室間溝；RCA 和 LCx 分別沿右、左房室溝。此參考未分割心溝，亦非病人影像。','Typical paths: LAD in the anterior interventricular groove, PDA in the inferior interventricular groove; RCA and LCx follow the right and left AV grooves, respectively. Grooves are not segmented here. Not patient imaging.');
    q(p,'.ahr-credit').textContent=tr(p,'資料：BodyParts3D，Database Center for Life Science；改編網格，CC BY-SA 2.1 JP。','Data: BodyParts3D, Database Center for Life Science; adapted meshes, CC BY-SA 2.1 JP.');
    p.el.querySelector('a').textContent=tr(p,'授權','Licence');
    p.retry.textContent=tr(p,'重試','Retry');
  }
  function make(v) {
    const el=document.createElement('details');
    el.className='atlas-heart-ref'; el.open=true;
    el.innerHTML='<summary></summary><div class="ahr-body"><p class="ahr-intro"></p><canvas width="430" height="225" role="img"></canvas><p class="ahr-status" role="status"></p><button class="ahr-retry" type="button" hidden></button><p class="ahr-gloss"></p><p class="ahr-context"></p><p class="ahr-source"><span class="ahr-credit"></span> <a href="https://creativecommons.org/licenses/by-sa/2.1/jp/" target="_blank" rel="noopener"></a></p></div>';
    (v.el.querySelector('.view-controls')||v.screen).after(el);
    const p={el,canvas:el.querySelector('canvas'),retry:el.querySelector('.ahr-retry'),v,lastKey:'',timer:null};
    el.addEventListener('toggle', ()=>refresh(p));
    p.retry.addEventListener('click',()=>{p.failed=false;refresh(p)});
    return p;
  }
  function refresh(p) {
    labels(p);
    if (p.el.hidden||!p.el.open) { clearTimeout(p.timer); p.timer=null; return; }
    if (!payload) {
      if(p.failed){q(p,'.ahr-status').textContent=tr(p,'未能載入解剖參考。','Anatomy reference could not load.');p.retry.hidden=false;return}
      if(p.loading)return;
      p.canvas.hidden=true;p.retry.hidden=true;
      q(p,'.ahr-status').textContent=tr(p,'載入解剖參考…','Loading anatomy reference…');
      p.loading=true;
      load().then(()=>{p.loading=false;refresh(p)},()=>{p.loading=false;p.failed=true;refresh(p)});
      return;
    }
    p.canvas.hidden=false;p.retry.hidden=true;q(p,'.ahr-status').textContent='';
    const {a,b}=p.v, tone=getComputedStyle(p.el).getPropertyValue('--ahr-tone').trim();
    const key=[a,b,tone].join('/');
    if (key===p.lastKey) { clearTimeout(p.timer); p.timer=null; return; }
    if (key===p.nextKey&&p.timer) return;
    p.nextKey=key;
    clearTimeout(p.timer);
    // Draw the settled angle rather than replaying every drag sample.
    p.timer=setTimeout(()=>{
      p.timer=null;
      if(!p.el.open||p.el.hidden)return;
      draw(p,payload,a,b,tone==='light'); p.lastKey=key;
    },65);
  }
  function draw(p,data,a0,b0,light) {
    const c=p.canvas,ctx=c.getContext('2d');
    if(!ctx)return;
    const W=430,H=225, d=Math.min(2,devicePixelRatio||1);
    const w=Math.round(W*d),h=Math.round(H*d);
    if(c.width!==w||c.height!==h){c.width=w;c.height=h}
    ctx.setTransform(d,0,0,d,0,0); ctx.clearRect(0,0,W,H);
    const a=a0*Math.PI/180,b=b0*Math.PI/180;
    const right=[Math.cos(a),0,-Math.sin(a)],up=[-Math.sin(a)*Math.sin(b),Math.cos(b),-Math.cos(a)*Math.sin(b)];
    const meshes=[...data.structures,...data.vessels], projected=new Map();
    let xmin=Infinity,ymin=Infinity,xmax=-Infinity,ymax=-Infinity;
    for(const m of meshes){
      const points=m.vertices.map(x=>{
        const X=dot(x,right),Y=-dot(x,up);
        xmin=Math.min(xmin,X);xmax=Math.max(xmax,X);ymin=Math.min(ymin,Y);ymax=Math.max(ymax,Y);
        return [X,Y];
      });
      projected.set(m,points);
    }
    const scale=Math.min(292/Math.max(1,xmax-xmin),180/Math.max(1,ymax-ymin)),cx=(xmin+xmax)/2,cy=(ymin+ymax)/2;
    const xTo=x=>W/2+(x-cx)*scale, yTo=y=>H/2+(y-cy)*scale;
    const place=pt=>[xTo(dot(pt,right)),yTo(-dot(pt,up))];
    const structureColors=light?{LV:'#a74461',RV:'#39658d',Ao:'#a87817','V-wall':'#9c5f80','LA-wall':'#9c5f80','RA-wall':'#4d6b92'}:{LV:'#f1909f',RV:'#91bcf2',Ao:'#f0c16e','V-wall':'#ac7491','LA-wall':'#c68ea6','RA-wall':'#86a9d6'};
    const vesselColors=light?{LM:'#007365',LAD:'#007365',LCx:'#314f9d',RCA:'#974b12',PDA:'#795a0c'}:{LM:'#8ce3c4',LAD:'#67d4b3',LCx:'#9ab8ff',RCA:'#f5b47b',PDA:'#efcf79'};
    function silhouette(m,color,alpha){
      const points=projected.get(m);ctx.beginPath();
      for(const face of m.faces){
        let [u,v,t]=face.map(i=>points[i]);if(!u||!v||!t)continue;
        const det=(v[0]-u[0])*(t[1]-u[1])-(v[1]-u[1])*(t[0]-u[0]);
        if(Math.abs(det)<1e-6)continue;
        if(det<0)[v,t]=[t,v];
        ctx.moveTo(xTo(u[0]),yTo(u[1]));ctx.lineTo(xTo(v[0]),yTo(v[1]));ctx.lineTo(xTo(t[0]),yTo(t[1]));ctx.closePath();
      }
      ctx.globalAlpha=alpha;ctx.fillStyle=color;ctx.fill();ctx.globalAlpha=1;
    }
    for(const m of data.structures.filter(m=>m.group==='wall')) silhouette(m,structureColors[m.id],.13);
    for(const m of data.structures.filter(m=>m.group!=='wall')) silhouette(m,structureColors[m.id],.26);
    for(const m of data.vessels) silhouette(m,vesselColors[m.id]||(m.side==='RCA'?vesselColors.RCA:vesselColors.LAD),legend[m.id]? .92:.45);
    const marks=['Ao','LV','RV'].map(id=>{const m=byId(data.structures,id);return m&&{id,p:place(m.center),c:structureColors[id]}});
    for(const [id,frac] of [['LM',.44],['LAD',.62],['LCx',.57],['RCA',.52],['PDA',.64]]){
      const m=byId(data.vessels,id),pts=m?.centerline;
      if(pts?.length) marks.push({id,p:place(pts[Math.floor((pts.length-1)*frac)]),c:vesselColors[id]});
    }
    ctx.font='700 13px system-ui,sans-serif';ctx.lineWidth=1;ctx.textBaseline='middle';
    for (const side of [false,true]) {
      const items=marks.filter(m=>m&&(m.p[0]>W/2)===side).sort((l,r)=>l.p[1]-r.p[1]);
      let last=-2;
      items.forEach(({id,p:[x,y],c},i)=>{
        const low=18+i*17,high=H-18-(items.length-1-i)*17, yy=Math.max(low,last+17,Math.min(high,y));
        const end=side?W-36:36; last=yy;
        ctx.strokeStyle=c;ctx.globalAlpha=.75;
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(end,yy);ctx.stroke();ctx.globalAlpha=1;
        ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,2.4,0,2*Math.PI);ctx.fill();
        ctx.textAlign=side?'right':'left';ctx.fillText(id,side?W-8:8,yy);
      });
    }
  }
  window.AtlasHeartReference = { update(v,enabled,zh) {
    let p=panels.get(v);
    if(!p&&!enabled)return;
    if(!p){p=make(v);panels.set(v,p)}
    p.zh=!!zh;p.el.hidden=!enabled;refresh(p);
  }};
})();