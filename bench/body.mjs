// Does a shape-derived body response separate look-alike neighbours that a shared verb cannot?
// node bench/body.mjs <none|own|generic|shuffled> [amp]   Reuses Astra's verbs, rigs, films metric and solver unchanged.
import fs from 'node:fs'; import { browser, names, art } from '../docs/research/astra/browser.mjs';
import { intent } from '../docs/research/astra/verbs.mjs'; import { rig } from '../docs/research/astra/action.mjs';
import { geometry, films, graph, choose, similarity, makePlayer } from '../docs/research/astra/score.mjs';
const arm = process.argv[2] || 'none', AMP = +(process.argv[3] || 12), t0 = Date.now();
const M = JSON.parse(fs.readFileSync(new URL('modes2.json', import.meta.url)));
const generic = { freq: [1, 1.6], c3: [[[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]].map((c, k) => k === 2 ? [1, 0] : c), [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 1], [0, 0], [0, 0]]] };
const bodyOf = i => arm === 'none' ? null : arm === 'generic' ? generic : M[names[arm === 'shuffled' ? (i * 607 + 311) % names.length : i]];
// runs in the page: wraps Astra's player so each gesture also bends the drawing
const patched = `(()=>{const base=(${makePlayer.toString()})();const act=base.activate;
const basis=(X,Y)=>{const x=(X-128)/128,y=(Y-128)/128,b=[];for(let i=0;i<4;i++)for(let j=0;j<4-i;j++)b.push(x**i*y**j);return b};
const at=(c,b)=>{let u=0,v=0;for(let k=0;k<10;k++){u+=c[k][0]*b[k];v+=c[k][1]*b[k]}return[u,v]};
base.activate=(host,svgs,plan)=>{if(!host.isConnected){host.style.cssText='position:absolute;width:24px;height:24px';document.body.append(host)}const ic=act(host,svgs,plan),body=plan.body||plan[1].body;if(!body)return ic;
 const tr=plan[1][0]||[-1,128,128],[,px,py,dx=0,dy=0,a=0]=tr;const dir=a?[Math.sign(a),0]:(dx||dy)?[dx/Math.hypot(dx,dy),dy/Math.hypot(dx,dy)]:[0,1];
 const pts=[];for(const e of host.firstElementChild.querySelectorAll('path,line,circle,rect,polyline,polygon,ellipse')){if(e.getAttribute('width')==='256'&&e.getAttribute('height')==='256')continue;
  const L=e.getTotalLength(),N=Math.max(8,Math.ceil(L/6)),p=[];for(let i=0;i<=N;i++){const q=e.getPointAtLength(L*i/N);p.push([q.x,q.y,basis(q.x,q.y)])}
  const o=document.createElementNS(e.namespaceURI,'path');for(const k of['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','transform'])if(e.hasAttribute(k))o.setAttribute(k,e.getAttribute(k));e.replaceWith(o);pts.push([o,p,/z\\s*$/i.test(e.getAttribute('d')||'')||/circle|rect|ellipse|polygon/.test(e.tagName)])}
 const pb=basis(px,py),n=body.c3.length,g=body.c3.map(c=>{const[u,v]=at(c,pb);return u*dir[0]+v*dir[1]});
 // integrate each mode as a damped spring dragged by the verb's own clock
 const Q=body.c3.map((c,m)=>{const w=2*Math.PI*2.2*Math.min(3,Math.sqrt(1)*body.freq[m]/body.freq[0]),z=.16;let q=0,v=0,out=[0],h=1/440;const d=t=>Math.sin(Math.PI*Math.min(1,t/.6))**2;
  for(let i=1;i<=440;i++){const t=i*h,acc=(d(t+h)-2*d(t)+d(Math.max(0,t-h)))/h/h;v+=h*(-g[m]*acc-2*z*w*v-w*w*q);q+=h*v;out.push(q)}return out});
 let peak=1e-9;for(let i=0;i<=440;i+=8)for(const[,p]of pts)for(let k=0;k<p.length;k+=6){let X=0,Y=0;for(let m=0;m<n;m++){const[u,v]=at(body.c3[m],p[k][2]);X+=Q[m][i]*u;Y+=Q[m][i]*v}peak=Math.max(peak,Math.hypot(X,Y))}
 const s=${AMP}/peak,ges=ic.gesture;
 ic.gesture=(p,gain=1)=>{ges(p,gain);const i=Math.round(p*440),e=Math.min(1,(1-p)/.2)*s*gain;for(const[o,P,z]of pts)o.setAttribute('d','M'+P.map(([x,y,b])=>{for(let m=0;m<n;m++){const[u,v]=at(body.c3[m],b);x+=e*Q[m][i]*u;y+=e*Q[m][i]*v}return x.toFixed(1)+' '+y.toFixed(1)}).join('L')+(z?'Z':''))};return ic};return base})`;
await browser(async page => {
  const parts = await geometry(page), rows = names.map((n, i) => [0, rig(n, intent(n), parts[i])]);
  rows.forEach((r, i) => { const b = bodyOf(i); if (b) r[1] = Object.assign([...r[1]], { body: b }); });
  // arrays lose extra props over the wire, so carry bodies separately and re-attach inside the page
  const src = arm === 'none' ? null : patched; const bodies = Object.fromEntries(rows.map((r, i) => [JSON.stringify([...r[1]]) + '|' + art[i][1].length, r[1].body]));
  const real = page.evaluate.bind(page);
  const proxy = { evaluate: (f, a) => { if (src) { a.src = `()=>{const pl=(${src})();const A=pl.activate,B=window.__b;pl.activate=(h,s,p)=>{p.body=B[JSON.stringify(p[1])+'|'+s[0].length];return A(h,s,p)};return pl}`; } return real(f, a); } };
  if (src) await real(b => { window.__b = b; }, bodies);
  const samples = await films(proxy, rows), nb = graph(samples), choice = choose(samples, nb), zero = choice.map(() => 0);
  const edges = nb.flatMap((l, i) => l.filter(j => j > i).map(j => [i, j]));
  const spatial = v => { const o = Array(9).fill(0); v.forEach((x, k) => o[k % 9] += x); const n = Math.hypot(...o) || 1; return o.map(x => x / n); };
  const cnt = (f, th = .95) => edges.filter(([i, j]) => f(i, j) >= th).length, V = (i, a) => samples[i].vectors[a[i]].v;
  const st = a => cnt((i, j) => similarity(V(i, a), V(j, a))), sp = a => cnt((i, j) => similarity(spatial(V(i, a)), spatial(V(j, a))));
  const S = 24; const med = [...samples.map(s => s.vectors[0].peak)].sort((a, b) => a - b)[756];
  console.log(`RESULT ${arm.padEnd(9)} amp ${AMP} | pairs ${edges.length} | near-identical: one timing ${st(zero)}, cast ${st(choice)} | where-only: ${sp(zero)}, cast ${sp(choice)} | median peak change ${med.toFixed(1)}px² | ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  fs.writeFileSync(new URL(`body-${arm}.json`, import.meta.url), JSON.stringify({ choice, edges }));
});
