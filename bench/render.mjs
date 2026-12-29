// Cost of animating icons by different mechanisms. node bench/render.mjs [throttle] [reps]
// 500 icons on the page, 24 animate. CPU time per thread comes from a Chrome trace.
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const root = new URL('..', import.meta.url).pathname, throttle = +(process.argv[2] || 4), reps = +(process.argv[3] || 3);
const html = fs.readFileSync(root + 'prototype/demo.html', 'utf8'); const code = html.slice(html.indexOf('<script>') + 8, html.indexOf('const $=i=>'));
const only = process.argv[4]?.split(',');
const page = `<!doctype html><style>body{margin:0;width:1200px}svg,.w{width:24px;height:24px;display:inline-block;vertical-align:top;fill:currentColor}
@keyframes sw{0%,100%{transform:rotate(0)}25%{transform:rotate(14deg)}75%{transform:rotate(-14deg)}}
@keyframes bendcss{0%,100%{d:var(--a)}50%{d:var(--b)}}
.sw{animation:sw .8s linear infinite;transform-origin:50% 12%}.gsw{animation:sw .8s linear infinite;transform-origin:128px 30px}</style><div id=r></div><script>${code}
const NAMES=Object.keys(TUNED),plain=n=>'<svg viewBox="0 0 256 256">'+TUNED[n].outline.map(x=>x[1]).join('')+'</svg>';
const bell=TUNED.bell.outline[1][1].match(/ d="([^"]+)"/)[1];
// absolute cubic body so path points can be displaced
const P0=[[56,104],[56,64.2,88.2,32,128,32],[167.8,32,200,64.2,200,104],[200,139.8,208.3,168.6,214.9,180],[218,185.3,214.2,192,208,192],[208,192,48,192,48,192],[41.8,192,38,185.3,41.1,180],[47.7,168.6,56,139.8,56,104]];
const bend=a=>P0.map((s,i)=>(i?'C':'M')+s.map((v,k)=>k%2?v:v+a*((s[k+1]-128)/128)**2*20).map(v=>v.toFixed(1)).join(' ')).join('')+'Z';
const cubic=d=>'<svg viewBox="0 0 256 256"><path d="'+d+'" fill="none" stroke="currentColor" stroke-width="16"/></svg>';
const STAY=476;let stop=false;
const loop=f=>{const s=performance.now();(function t(n){f((n-s)/800);if(!stop)requestAnimationFrame(t)})(s)};
const arms={
 idle(){r.innerHTML=Array.from({length:500},(_,i)=>plain(NAMES[i%12])).join('')},
 prototype(){r.innerHTML=Array.from({length:STAY},(_,i)=>plain(NAMES[i%12])).join('');const A=Array.from({length:24},(_,i)=>{const c=createIcon(TUNED[NAMES[i%12]],{size:24});r.prepend(c.svg);return c});loop(p=>A.forEach(c=>c.seek(p%1)))},
 js_transform(){arms.idle();const g=[...r.children].slice(0,24).map(s=>{const e=document.createElementNS(NS,'g');e.append(...s.childNodes);s.append(e);return e});loop(p=>g.forEach(e=>e.setAttribute('transform','rotate('+14*Math.sin(p*6.28)+' 128 30)')))},
 css_inner_g(){arms.js_wrap();[...r.children].slice(0,24).forEach(s=>s.firstChild.classList.add('gsw'))},
 js_wrap(){arms.idle();[...r.children].slice(0,24).forEach(s=>{const e=document.createElementNS(NS,'g');e.append(...s.childNodes);s.append(e)})},
 css_svg_root(){arms.idle();[...r.children].slice(0,24).forEach(s=>s.classList.add('sw'))},
 css_svg_wc(){arms.css_svg_root();[...r.children].slice(0,24).forEach(s=>s.style.willChange='transform')},
 css_wrapper(){arms.idle();[...r.children].slice(0,24).forEach(s=>{const d=document.createElement('div');d.className='w sw';s.replaceWith(d);d.append(s)})},
 js_path_d(){arms.idle();[...r.children].slice(0,24).forEach(s=>s.outerHTML=cubic(bend(0)));const e=[...r.children].slice(0,24).map(s=>s.firstChild);loop(p=>{const d=bend(Math.sin(p*6.28));e.forEach(x=>x.setAttribute('d',d))})},
 css_path_d(){arms.idle();[...r.children].slice(0,24).forEach(s=>s.outerHTML=cubic(bend(0)));[...r.children].slice(0,24).forEach(s=>s.firstChild.animate([{d:'path("'+bend(-1)+'")'},{d:'path("'+bend(1)+'")'}],{duration:400,iterations:Infinity,direction:'alternate'}))},
 canvas_each(){arms.idle();const c=[...r.children].slice(0,24).map(s=>{const k=document.createElement('canvas');k.width=k.height=48;k.className='w';s.replaceWith(k);return k.getContext('2d')});loop(p=>{const d=new Path2D(bend(Math.sin(p*6.28)));c.forEach(x=>{x.setTransform(48/256,0,0,48/256,0,0);x.clearRect(0,0,256,256);x.lineWidth=16;x.stroke(d)})})},
};
function mount(kind){const t=performance.now();const f=document.createElement('div');document.body.append(f);
 if(kind==='plain')f.innerHTML=Array.from({length:1000},(_,i)=>plain(NAMES[i%12])).join('');
 else for(let i=0;i<1000;i++)f.append(createIcon(TUNED[NAMES[i%12]],{size:24}).svg);
 f.getBoundingClientRect();const ms=performance.now()-t,nodes=f.querySelectorAll('*').length;f.remove();return{ms:+ms.toFixed(1),nodes}}
</script>`;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ag-')); fs.writeFileSync(dir + '/p.html', page);
const chrome = spawn(process.env.AGENT_BROWSER_EXECUTABLE_PATH, ['--headless', '--remote-debugging-port=0', '--user-data-dir=' + dir + '/u', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const wsUrl = await new Promise(r => chrome.stderr.on('data', d => { const m = String(d).match(/ws:\S+/); if (m) r(m[0]); }));
const list = async () => (await (await fetch(`http://${new URL(wsUrl).host}/json`)).json()).find(t => t.type === 'page');
const ws = new WebSocket((await list()).webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0; const wait = new Map(), events = []; let traceDone;
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { wait.get(d.id)(d.result ?? d); wait.delete(d.id); } else if (d.method === 'Tracing.dataCollected') events.push(...d.params.value); else if (d.method === 'Tracing.tracingComplete') traceDone(); };
const send = (method, params = {}) => new Promise(r => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw Error(JSON.stringify(r.exceptionDetails.exception?.description)); return r.result.value; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
await send('Page.enable'); await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 800, deviceScaleFactor: 2, mobile: false });
const load = async () => { await send('Page.navigate', { url: 'file://' + dir + '/p.html' }); await sleep(250); await send('Emulation.setCPUThrottlingRate', { rate: throttle }); };
const out = {}; const armNames = only || ['idle', 'prototype', 'js_transform', 'css_inner_g', 'css_svg_root', 'css_svg_wc', 'css_wrapper', 'js_path_d', 'css_path_d', 'canvas_each'];
for (let k = 0; k < reps; k++) for (const arm of k % 2 ? [...armNames].reverse() : armNames) {
  await load(); await ev(`arms.${arm}()`); await sleep(400); events.length = 0;
  await send('Tracing.start', { transferMode: 'ReportEvents', categories: 'toplevel,devtools.timeline,disabled-by-default-devtools.timeline' });
  const frames = ev('new Promise(r=>{let n=0,s=performance.now();(function t(){n++;performance.now()-s<1200?requestAnimationFrame(t):r(n/(performance.now()-s)*1000)})()})'); const fps = await frames;
  const done = new Promise(r => traceDone = r); await send('Tracing.end'); await done;
  const names = {}; for (const e of events) if (e.name === 'thread_name') names[e.pid + ':' + e.tid] = e.args.name;
  const cpu = {}; for (const e of events) if (e.ph === 'X' && /RunTask|ThreadControllerImpl::RunTask|ThreadPool_RunTask/.test(e.name)) (cpu[(names[e.pid + ':' + e.tid] || '?') + '#' + e.tid] ??= []).push([e.ts, e.ts + (e.dur || 0)]);
  for (const t in cpu) { let end = 0, tot = 0; for (const [a, b] of cpu[t].sort((x, y) => x[0] - y[0])) { tot += Math.max(0, b - Math.max(a, end)); end = Math.max(end, b); } cpu[t] = tot; } // union: tasks nest
  const sum = re => Object.entries(cpu).filter(([t]) => re.test(t.split('#')[0])).reduce((a, [, v]) => a + v, 0) / 1000 / 1.2;
  (out[arm] ??= []).push({ main: sum(/CrRendererMain/), comp: sum(/^Compositor$/), raster: sum(/CompositorTileWorker|ThreadPoolForegroundWorker/), fps });
}
const med = a => a.sort((x, y) => x - y)[a.length >> 1];
console.log(`throttle ${throttle}x, 500 icons, 24 animating, ms of thread time per second (median of ${reps})`);
console.log('arm'.padEnd(14), 'main'.padStart(7), 'compositor'.padStart(11), 'raster'.padStart(8), 'fps'.padStart(6));
for (const a in out) console.log(a.padEnd(14), ...['main', 'comp', 'raster', 'fps'].map((k, i) => med(out[a].map(o => o[k])).toFixed(1).padStart([7, 11, 8, 6][i])));
const mounts = { plain: [], full: [] }; for (let k = 0; k < 5; k++) for (const m of ['plain', 'full']) { await load(); mounts[m].push(await ev(`mount('${m}')`)); }
for (const m in mounts) console.log('mount 1000', m, med(mounts[m].map(x => x.ms)) + 'ms', mounts[m][0].nodes + ' nodes');
ws.close(); chrome.kill();
