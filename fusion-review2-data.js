/* Preview transport only. The assembled asset is byte-identical to Beta.1 RC Rev.1. */
(function(){
const base=new URL('.',document.currentScript.src), count=18;
window.AtlasFusionParts=new Array(count);
window.AtlasFusionReady=Promise.all(Array.from({length:count},(_,i)=>new Promise((ok,no)=>{
 const s=document.createElement('script');s.src=new URL('fusion-review2-part-'+String(i).padStart(2,'0')+'.js',base).href;
 s.onload=()=>{s.remove();ok()};s.onerror=()=>{s.remove();no(Error('Missing fusion asset part '+i))};document.head.append(s);
}))).then(async()=>{
 if(window.AtlasFusionParts.some(x=>typeof x!=='string'))throw Error('Incomplete fusion asset');
 const raw=atob(window.AtlasFusionParts.join(''));delete window.AtlasFusionParts;
 if(raw.length!==6604053||!raw.startsWith('window.AtlasFusionData=')||!raw.trimEnd().endsWith(';'))throw Error('Invalid fusion asset');
 if(window.crypto&&crypto.subtle){const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));const hex=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('');if(hex!=='3c97841998af41b8370e4f6f59a1c59aeb0c5a6535d3ed6317caf51613d59fba')throw Error('Fusion asset checksum mismatch');}
 window.AtlasFusionData=JSON.parse(raw.trimEnd().slice('window.AtlasFusionData='.length,-1));
});
})();
