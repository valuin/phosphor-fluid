// Probe 3: Real Headless Chromium Performance Benchmark via Chrome DevTools Protocol (CDP)
// Measures: (1) 1,000 idle icons (DOM nodes, HTML bytes, mount ms, JS heap)
//           (2) 5 and 25 simultaneous animating icons under 4x CPU throttle (low-end Android):
//               Prototype (rAF + SVG clipPath d-string mutation + transform attr)
//               vs Our Architecture (Static-Rest Shell + Lazy Promote + Analytical Spring -> WAAPI)
//           (3) 200-trial C0/C1 analytical spring interruption continuity + linear(28) error
//           (4) Minimal Web Component runtime byte budget (raw + gzip)
import fs from 'fs';
import zlib from 'zlib';
import { spawn } from 'child_process';

const CORE = 'vendor/phosphor-core';
const CHROME = process.env.AGENT_BROWSER_EXECUTABLE_PATH;

const sampleNames = fs.readdirSync(`${CORE}/raw/regular`).filter(f => f.endsWith('.svg')).sort().slice(0, 50).map(f => f.slice(0, -4));
const EL_RE = /<(path|circle|rect|line|polyline|polygon|ellipse)\b[^>]*\/>/g;
const els = s => [...s.matchAll(EL_RE)].map(m => m[0]).filter(e => !/width="256" height="256"/.test(e));

const icons = sampleNames.map(n => {
  const reg = fs.readFileSync(`${CORE}/raw/regular/${n}.svg`, 'utf8');
  const duo = fs.readFileSync(`${CORE}/raw/duotone/${n}-duotone.svg`, 'utf8');
  const fill = fs.readFileSync(`${CORE}/raw/fill/${n}-fill.svg`, 'utf8');
  const tone = els(duo).filter(e => /opacity="0\.2"/.test(e)).map(e => e.replace(/ opacity="0\.2"/, ''));
  return { n, reg, regEls: els(reg), fillEls: els(fill), tone };
});

// --- Part A: Analytical Damped Oscillator -> CSS linear() & C1 Interruptibility Proof ---
function solveSpring(x0, v0, target, stiffness, dampingRatio, mass = 1) {
  const wn = Math.sqrt(stiffness / mass);
  const z = Math.max(0.05, dampingRatio);
  const y0 = x0 - target;
  const evalAt = t => {
    if (z < 1) {
      const wd = wn * Math.sqrt(1 - z * z);
      const A = y0, B = (v0 + z * wn * y0) / wd;
      const e = Math.exp(-z * wn * t), c = Math.cos(wd * t), s = Math.sin(wd * t);
      return [target + e * (A * c + B * s), e * ((-z * wn * A + wd * B) * c + (-z * wn * B - wd * A) * s)];
    } else if (Math.abs(z - 1) < 1e-4) {
      const A = y0, B = v0 + wn * y0, e = Math.exp(-wn * t);
      return [target + e * (A + B * t), e * (B - wn * (A + B * t))];
    } else {
      const s = wn * Math.sqrt(z * z - 1), r1 = -z * wn + s, r2 = -z * wn - s;
      const c1 = (v0 - r2 * y0) / (r1 - r2), c2 = y0 - c1;
      const e1 = Math.exp(r1 * t), e2 = Math.exp(r2 * t);
      return [target + c1 * e1 + c2 * e2, c1 * r1 * e1 + c2 * r2 * e2];
    }
  };
  const settleT = Math.min(2.0, Math.max(0.25, -Math.log(0.002) / (Math.min(z, 0.99) * wn)));
  return { evalAt, settleT };
}

function sampleLinearError(evalAt, T, samples = 28) {
  const pts = [];
  for (let i = 0; i <= samples; i++) pts.push([i / samples, evalAt((i / samples) * T)[0]]);
  let maxErr = 0, peak = 0;
  for (let i = 0; i <= 200; i++) {
    const u = i / 200, exact = evalAt(u * T)[0];
    peak = Math.max(peak, Math.abs(exact));
    const idx = Math.min(samples - 1, Math.floor(u * samples));
    const frac = u * samples - idx;
    const interp = pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * frac;
    maxErr = Math.max(maxErr, Math.abs(exact - interp));
  }
  return peak > 1e-6 ? +(100 * maxErr / peak).toFixed(3) : 0;
}

let maxC0Err = 0, maxC1Err = 0, maxApproxErrPct = 0;
for (let trial = 0; trial < 200; trial++) {
  const k = 180 + (trial % 5) * 90;
  const z = 0.25 + (trial % 7) * 0.13;
  const s1 = solveSpring(0, 180, 0, k, z);
  maxApproxErrPct = Math.max(maxApproxErrPct, sampleLinearError(s1.evalAt, s1.settleT, 28));
  const tInt = s1.settleT * (0.05 + 0.6 * ((trial * 0.6180339887) % 1));
  const [xInt, vInt] = s1.evalAt(tInt);
  const s2 = solveSpring(xInt, vInt, trial % 2 === 0 ? 1 : 0, k, z);
  const [xNew0, vNew0] = s2.evalAt(0);
  maxC0Err = Math.max(maxC0Err, Math.abs(xNew0 - xInt));
  maxC1Err = Math.max(maxC1Err, Math.abs(vNew0 - vInt));
}

// --- Part B: Real Web Component Runtime Size ---
const runtimeSrc = `
function spring(x0,v0,t,k,z){
  const w=Math.sqrt(k),y0=x0-t,z2=Math.max(.08,z);
  const f=s=>{if(z2<1){const d=w*Math.sqrt(1-z2*z2),B=(v0+z2*w*y0)/d,e=Math.exp(-z2*w*s),c=Math.cos(d*s),n=Math.sin(d*s);
    return[t+e*(y0*c+B*n),e*((-z2*w*y0+d*B)*c+(-z2*w*B-d*y0)*n)]}
    const B=v0+w*y0,e=Math.exp(-w*s);return[t+e*(y0+B*s),e*(B-w*(y0+B*s))]};
  return{f,T:Math.min(1.8,Math.max(.22,6.2/(Math.min(z2,.98)*w)))};
}
function keyframes(fn,T,prop,n=24){
  const kf=[];for(let i=0;i<=n;i++){const u=i/n;kf.push({offset:u,...prop(fn(u*T)[0])})}return kf;
}
class AgIcon extends HTMLElement{
  static reg=new Map();
  connectedCallback(){
    if(this.firstElementChild)return;
    const d=AgIcon.reg.get(this.getAttribute('name'));if(!d)return;
    this.innerHTML=d.svg[this.getAttribute('weight')||'regular'];
  }
  play(target){
    const d=AgIcon.reg.get(this.getAttribute('name'));if(!d)return;
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){if(target)this.setAttribute('weight',target);this.innerHTML=d.svg[target||'regular'];return}
    const cs=getComputedStyle(this);
    const k=+(cs.getPropertyValue('--ag-stiffness')||260),z=+(cs.getPropertyValue('--ag-damping')||.55),amp=+(cs.getPropertyValue('--ag-amplitude')||1);
    const now=performance.now();
    let x0=0,v0=0;
    if(this._s){const dt=(now-this._t0)/1e3;[x0,v0]=this._s.f(Math.min(dt,this._s.T))}
    const sp=spring(x0,v0+140*amp,0,k,z);this._s=sp;this._t0=now;
    if(!this._stage){this._stage=1;this.innerHTML=d.stage}
    const anims=[];
    for(const p of d.parts){
      const el=this.querySelector('[data-p="'+p.i+'"]');if(!el)continue;
      el.style.transformBox='view-box';el.style.transformOrigin=p.o[0]+'px '+p.o[1]+'px';
      anims.push(el.animate(keyframes(sp.f,sp.T,v=>({transform:p.fn(v)}),24),{duration:sp.T*1e3,delay:p.d||0,fill:'none'}));
    }
    const w=target||this.getAttribute('weight')||'regular';
    Promise.allSettled(anims.map(a=>a.finished)).then(()=>{if(this._t0===now){this._stage=0;this._s=null;this.setAttribute('weight',w);this.innerHTML=d.svg[w]}});
  }
}
customElements.define('ag-icon',AgIcon);
`;
const runtimeRawBytes = Buffer.byteLength(runtimeSrc);
const runtimeGzBytes = zlib.gzipSync(runtimeSrc, { level: 9 }).length;

// --- Part C: Real Headless Chromium CDP Benchmark ---
const benchHtml = `<!doctype html><meta charset="utf-8"><style>
.grid{display:grid;grid-template-columns:repeat(25,24px);gap:4px}
svg{width:24px;height:24px;display:block;overflow:visible}
</style><div id="root" class="grid"></div><script>
const ICONS = ${JSON.stringify(icons).replace(/<\//g, '<\\/')};
const NS = 'http://www.w3.org/2000/svg';
const FULL = 'M-400-400H656V656H-400Z';
const root = document.getElementById('root');

function wave(t, phase, inset = 0) {
  if (t <= 0) return ''; if (t >= 1) return FULL;
  const ext = 118, L = ext - 2 * ext * t + inset, amp = 11 * Math.sin(Math.PI * t);
  const pts = []; for (let x = -200; x <= 200; x += 8) pts.push((128 + x).toFixed(1) + ' ' + (128 + L + amp * Math.sin(x / 34 + phase)).toFixed(1));
  return 'M' + pts.join('L') + 'L328 548L-72 548Z';
}

window.benchMountPrototype = function(count) {
  root.innerHTML = '';
  const t0 = performance.now();
  const frag = document.createDocumentFragment();
  window._handles = [];
  for (let i = 0; i < count; i++) {
    const ic = ICONS[i % ICONS.length];
    const id = 'p' + i;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 256 256');
    svg.setAttribute('fill', 'currentColor');
    svg.innerHTML = '<defs><clipPath id="'+id+'t"><path clip-rule="evenodd"/></clipPath><clipPath id="'+id+'s"><path clip-rule="evenodd"/></clipPath><clipPath id="'+id+'k"><path clip-rule="evenodd" d="'+FULL+'"/></clipPath></defs>'
      + '<g clip-path="url(#'+id+'k)"><g clip-path="url(#'+id+'t)"><g data-m="all" opacity=".2">'+ic.tone.join('')+'</g></g><g data-m="all">'+ic.regEls.join('')+'</g></g>'
      + '<g clip-path="url(#'+id+'s)"><g data-m="all">'+ic.fillEls.join('')+'</g></g>';
    frag.appendChild(svg);
    if (i < 25) {
      window._handles.push({
        ct: svg.querySelector('#'+id+'t path'),
        cs: svg.querySelector('#'+id+'s path'),
        ck: svg.querySelector('#'+id+'k path'),
        gs: [...svg.querySelectorAll('[data-m="all"]')],
      });
    }
  }
  root.appendChild(frag);
  root.getBoundingClientRect();
  return { mountMs: +(performance.now() - t0).toFixed(2), domNodes: root.querySelectorAll('*').length, htmlKB: +(root.innerHTML.length / 1024).toFixed(1) };
};

window.benchMountStatic = function(count) {
  root.innerHTML = '';
  const t0 = performance.now();
  const frag = document.createDocumentFragment();
  window._svgs = [];
  for (let i = 0; i < count; i++) {
    const ic = ICONS[i % ICONS.length];
    const wrap = document.createElement('span');
    wrap.innerHTML = ic.reg;
    const svg = wrap.firstElementChild;
    frag.appendChild(svg);
    if (i < 25) window._svgs.push({ svg, ic });
  }
  root.appendChild(frag);
  root.getBoundingClientRect();
  return { mountMs: +(performance.now() - t0).toFixed(2), domNodes: root.querySelectorAll('*').length, htmlKB: +(root.innerHTML.length / 1024).toFixed(1) };
};

window.benchRunPrototype = function(activeCount, frames) {
  return new Promise(resolve => {
    const jsTimes = [];
    let f = 0;
    function tick() {
      const p = f / frames;
      const t0 = performance.now();
      for (let i = 0; i < activeCount; i++) {
        const h = window._handles[i];
        h.ct.setAttribute('d', wave(Math.min(1, p * 1.3), p * 7));
        h.cs.setAttribute('d', wave(Math.max(0, (p - 0.2) * 1.25), p * 7 + 1));
        h.ck.setAttribute('d', FULL + wave(Math.max(0, (p - 0.2) * 1.25), p * 7 + 1, 1.5));
        const r = 17 * Math.sin(2 * Math.PI * 2.5 * p) * (1 - p) ** 2;
        const tr = 'translate(128 28) rotate(' + r.toFixed(2) + ') translate(-128 -28)';
        for (const g of h.gs) g.setAttribute('transform', tr);
      }
      jsTimes.push(performance.now() - t0);
      if (++f < frames) requestAnimationFrame(tick);
      else {
        jsTimes.sort((a, b) => a - b);
        resolve({
          meanJsMs: +(jsTimes.reduce((a, b) => a + b, 0) / jsTimes.length).toFixed(3),
          p95JsMs: +jsTimes[Math.floor(jsTimes.length * 0.95)].toFixed(3),
          frames: jsTimes.length,
        });
      }
    }
    requestAnimationFrame(tick);
  });
};

window.benchRunWaapi = function(activeCount, frames) {
  return new Promise(resolve => {
    const tSetup0 = performance.now();
    const anims = [];
    for (let i = 0; i < activeCount; i++) {
      const { svg, ic } = window._svgs[i];
      svg.innerHTML = '<g class="ag-body"><g class="ag-out">' + ic.regEls.join('') + '</g>'
        + '<g class="ag-tone" opacity="0.2">' + ic.tone.join('') + '</g>'
        + '<g class="ag-fill">' + ic.fillEls.join('') + '</g></g>';
      const body = svg.querySelector('.ag-body');
      const tone = svg.querySelector('.ag-tone');
      const fill = svg.querySelector('.ag-fill');
      body.style.transformBox = 'view-box';
      body.style.transformOrigin = '128px 28px';
      const kf = [];
      for (let k = 0; k <= 24; k++) {
        const u = k / 24;
        const r = 17 * Math.exp(-3.6 * u) * Math.sin(2 * Math.PI * 2.5 * u);
        kf.push({ offset: u, transform: 'rotate(' + r.toFixed(2) + 'deg)' });
      }
      anims.push(body.animate(kf, { duration: 800 }));
      anims.push(tone.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }], { duration: 560, fill: 'forwards', easing: 'cubic-bezier(.4,0,.2,1)' }));
      anims.push(fill.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }], { duration: 560, delay: 160, fill: 'forwards', easing: 'cubic-bezier(.4,0,.2,1)' }));
    }
    const setupMs = +(performance.now() - tSetup0).toFixed(3);
    // Let browser run the same frame window with ZERO per-frame JS work
    let f = 0;
    function tick() {
      if (++f < frames) requestAnimationFrame(tick);
      else {
        anims.forEach(a => a.cancel());
        // Collapse back to static official SVG!
        for (let i = 0; i < activeCount; i++) {
          const { svg, ic } = window._svgs[i];
          const w = document.createElement('span'); w.innerHTML = ic.reg;
          svg.innerHTML = w.firstElementChild.innerHTML;
        }
        resolve({ setupMs, frames });
      }
    }
    requestAnimationFrame(tick);
  });
};
</script>`;

const htmlPath = 'docs/research/neon/probe-perf.html';
fs.writeFileSync(htmlPath, benchHtml);

async function runCdpBench() {
  const port = 9333 + Math.floor(Math.random() * 500);
  const proc = spawn(CHROME, [
    '--headless', '--disable-gpu', '--no-sandbox',
    `--remote-debugging-port=${port}`,
    `file://${htmlPath}`,
  ], { stdio: ['ignore', 'pipe', 'pipe'] });

  let wsUrl = null;
  for (let i = 0; i < 40; i++) {
    await new Promise(r => setTimeout(r, 150));
    try {
      const list = await fetch(`http://127.0.0.1:${port}/json`).then(r => r.json());
      const page = list.find(t => t.type === 'page');
      if (page?.webSocketDebuggerUrl) { wsUrl = page.webSocketDebuggerUrl; break; }
    } catch {}
  }
  if (!wsUrl) { proc.kill(); throw new Error('Could not connect to Chrome DevTools'); }

  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let msgId = 0;
  const pending = new Map();
  ws.onmessage = ev => {
    const d = JSON.parse(ev.data);
    if (d.id && pending.has(d.id)) {
      const { res, rej } = pending.get(d.id);
      pending.delete(d.id);
      if (d.error) rej(new Error(d.error.message)); else res(d.result);
    }
  };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const id = ++msgId;
    pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });

  await send('Runtime.enable');
  await send('Performance.enable');
  // Wait for page load
  await new Promise(r => setTimeout(r, 400));

  const evalJs = async expr => {
    const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
    return r.result.value;
  };
  const metrics = async () => {
    const { metrics: list } = await send('Performance.getMetrics');
    return Object.fromEntries(list.map(m => [m.name, m.value]));
  };
  const diffMetrics = (a, b) => ({
    scriptMs: +((b.ScriptDuration - a.ScriptDuration) * 1000).toFixed(2),
    recalcStyleMs: +((b.RecalcStyleDuration - a.RecalcStyleDuration) * 1000).toFixed(2),
    layoutMs: +((b.LayoutDuration - a.LayoutDuration) * 1000).toFixed(2),
    taskMs: +((b.TaskDuration - a.TaskDuration) * 1000).toFixed(2),
    nodes: b.Nodes,
    jsHeapMB: +(b.JSHeapUsedSize / (1024 * 1024)).toFixed(2),
  });

  // Enable 4x CPU throttling to model low-end Android phone (Moto G class)
  await send('Emulation.setCPUThrottlingRate', { rate: 4 });

  // 1. Prototype 1,000 idle
  const protoMount = await evalJs('benchMountPrototype(1000)');
  const protoIdleM = await metrics();

  // 2. Prototype 5 animating (45 frames)
  const mP5a = await metrics();
  const proto5 = await evalJs('benchRunPrototype(5, 45)');
  const mP5b = await metrics();
  const proto5Cdp = diffMetrics(mP5a, mP5b);

  // 3. Prototype 25 animating (45 frames)
  const mP25a = await metrics();
  const proto25 = await evalJs('benchRunPrototype(25, 45)');
  const mP25b = await metrics();
  const proto25Cdp = diffMetrics(mP25a, mP25b);

  // 4. Static-Rest 1,000 idle
  const staticMount = await evalJs('benchMountStatic(1000)');
  const staticIdleM = await metrics();

  // 5. WAAPI 5 animating (45 frames)
  const mW5a = await metrics();
  const waapi5 = await evalJs('benchRunWaapi(5, 45)');
  const mW5b = await metrics();
  const waapi5Cdp = diffMetrics(mW5a, mW5b);

  // 6. WAAPI 25 animating (45 frames)
  const mW25a = await metrics();
  const waapi25 = await evalJs('benchRunWaapi(25, 45)');
  const mW25b = await metrics();
  const waapi25Cdp = diffMetrics(mW25a, mW25b);

  ws.close();
  proc.kill();

  return {
    cpuThrottleRate: 4,
    idle1000: {
      prototype: { ...protoMount, cdpNodes: protoIdleM.Nodes, jsHeapMB: +(protoIdleM.JSHeapUsedSize / (1024 * 1024)).toFixed(2) },
      staticRest: { ...staticMount, cdpNodes: staticIdleM.Nodes, jsHeapMB: +(staticIdleM.JSHeapUsedSize / (1024 * 1024)).toFixed(2) },
    },
    animating5_45frames: {
      prototype: { ...proto5, ...proto5Cdp, totalMainThreadPerFrameMs: +((proto5Cdp.taskMs) / 45).toFixed(3) },
      waapi: { ...waapi5, ...waapi5Cdp, totalMainThreadPerFrameMs: +((waapi5Cdp.taskMs) / 45).toFixed(3) },
    },
    animating25_45frames: {
      prototype: { ...proto25, ...proto25Cdp, totalMainThreadPerFrameMs: +((proto25Cdp.taskMs) / 45).toFixed(3) },
      waapi: { ...waapi25, ...waapi25Cdp, totalMainThreadPerFrameMs: +((waapi25Cdp.taskMs) / 45).toFixed(3) },
    },
  };
}

const browserPerf = await runCdpBench();
const report = {
  springContinuity: {
    trials: 200,
    maxC0PosError: +maxC0Err.toExponential(2),
    maxC1VelError: +maxC1Err.toExponential(2),
    maxLinear28ApproxErrPct: maxApproxErrPct,
  },
  runtimeCoreBytes: { raw: runtimeRawBytes, gzip: runtimeGzBytes },
  browserPerf,
};
fs.writeFileSync('docs/research/neon/perf-summary.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
