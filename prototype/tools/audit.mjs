// Measures, for every Phosphor icon, how closely the outline's silhouette matches the fill's.
// usage: node audit.mjs <phosphor-core dir> > page.html ; open headless and dump DOM
import fs from 'fs';import path from 'path';
const d=process.argv[2];const r={};
for(const f of fs.readdirSync(d+'/raw/regular')){const n=f.slice(0,-4);const p=`${d}/raw/fill/${n}-fill.svg`;if(fs.existsSync(p))r[n]=[fs.readFileSync(`${d}/raw/regular/${f}`,'utf8'),fs.readFileSync(p,'utf8')]}
console.log(`<pre id=o>pending</pre><script>const D=${JSON.stringify(r).replace(/<\//g,'<\\/')};
const S=128;const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d',{willReadFrequently:true});
async function sil(s){const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(s.replace('<svg ','<svg width="128" height="128" ').replaceAll('currentColor','#000'));await i.decode();x.clearRect(0,0,S,S);x.drawImage(i,0,0,S,S);const a=x.getImageData(0,0,S,S).data;const ink=new Uint8Array(S*S);for(let k=0;k<S*S;k++)ink[k]=a[k*4+3]>127;
const out=new Uint8Array(S*S),q=[];for(let k=0;k<S;k++)for(const p of [k,(S-1)*S+k,k*S,k*S+S-1])if(!ink[p]&&!out[p]){out[p]=1;q.push(p)}
while(q.length){const p=q.pop(),X=p%S;for(const n of [X?p-1:-1,X<S-1?p+1:-1,p-S,p+S])if(n>=0&&n<S*S&&!ink[n]&&!out[n]){out[n]=1;q.push(n)}}
return out.map(v=>1-v)}
(async()=>{const R=[];for(const n in D){try{const A=await sil(D[n][0]),B=await sil(D[n][1]);let i=0,u=0;for(let k=0;k<S*S;k++){i+=A[k]&B[k];u+=A[k]|B[k]}R.push([n,+(i/u).toFixed(3)])}catch(e){R.push([n,-1])}}o.textContent='DONE'+JSON.stringify(R)})()</script>`)
