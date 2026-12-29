// Contact sheet: long-tail icons "struck" at a point; motion comes only from their own vibration modes.
import fs from 'node:fs'; const root = new URL('..', import.meta.url).pathname;
const M = JSON.parse(fs.readFileSync(root + 'bench/' + (process.argv[3] || 'modes2.json'))); const names = (process.argv[2] || 'umbrella,fork-knife,cactus,ladder,shrimp,wifi-high,scissors,guitar,tree-palm,snowflake,barbell,hand-waving').split(',');
const D = Object.fromEntries(names.map(n => [n, { m: M[n], svg: fs.readFileSync(`${root}vendor/phosphor-core/raw/regular/${n}.svg`, 'utf8').replace(/<svg[^>]*>|<\/svg>|<rect width="256" height="256" fill="none"\/>/g, '') }]));
const js = `const D=${JSON.stringify(D)};const NS='http://www.w3.org/2000/svg';
const phi=(c,X,Y)=>{const x=(X-128)/128,y=(Y-128)/128;let k=0,u=0,v=0;for(let i=0;i<4;i++)for(let j=0;j<4-i;j++){const b=x**i*y**j;u+=c[k][0]*b;v+=c[k][1]*b;k++}return[u,v]};
function strike(m,sx,sy,dx,dy,amp){const w0=m.freq[0];const a=m.c3.map((c,i)=>{const[u,v]=phi(c,sx,sy);return(u*dx+v*dy)/Math.sqrt(m.freq[i]/w0)});const s=amp/Math.hypot(...a);
 return t=>a.map((q,i)=>s*q*Math.sin(2*Math.PI*2.2*Math.min(3,m.freq[i]/w0)*t)*Math.exp(-3.2*Math.sqrt(m.freq[i]/w0)*t))}
function cell(n,A){const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','-10 -10 276 276');s.setAttribute('width',74);s.innerHTML=D[n].svg;document.body.append(s);
 for(const e of [...s.children]){const L=e.getTotalLength(),N=Math.ceil(L/2.5),p=[];for(let i=0;i<=N;i++){const q=e.getPointAtLength(L*i/N);let X=q.x,Y=q.y;A&&D[n].m.c3.forEach((c,i)=>{const[u,v]=phi(c,q.x,q.y);X+=A[i]*u;Y+=A[i]*v});p.push(X.toFixed(1)+' '+Y.toFixed(1))}
 const o=document.createElementNS(NS,'path');o.setAttribute('d','M'+p.join('L'));for(const k of['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin'])if(e.hasAttribute(k))o.setAttribute(k,e.getAttribute(k));e.replaceWith(o)}return s}
for(const n in D){const r=document.createElement('div');r.style.cssText='display:flex;gap:4px;align-items:center;font:11px system-ui;height:76px';r.append(cell(n));
 for(const[sx,sy,dx,dy]of[[30,40,1,.3],[128,240,0,-1]]){const f=strike(D[n].m,sx,sy,dx,dy,26);for(const t of[.08,.18,.3,.42])r.append(cell(n,f(t)));const g=document.createElement('b');g.style.width='14px';r.append(g)}document.body.append(r)}`;
fs.writeFileSync(root + 'bench/strike.html', `<body style="margin:8px;background:#fff;color:#111"><script>${js.replace(/<\//g, '<\\/')}</script>`);
