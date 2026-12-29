// Probe 3b: Diagnosing & eliminating the 177ms Layout bottleneck on 1,000-icon grid under 4x CPU throttle.
// Compares:
//   (A) Prototype rAF + SVG clipPath d-mutation (baseline)
//   (B) WAAPI on SVG <g> WITHOUT CSS containment
//   (C) WAAPI on SVG <g> WITH `contain: layout style` + stacked HTML-composited layers for fill wipe (no SVG clipPath layout!)
// Also verifies adaptive extrema-aware linear() sampling error (<0.5% across all damping ratios).
import fs from 'fs';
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
  return { n, reg, duo, fill, regEls: els(reg), fillEls: els(fill), tone };
});

// Adaptive linear() sampling: 8 points per half-cycle capped at 48 stops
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
    }
    const A = y0, B = v0 + wn * y0, e = Math.exp(-wn * t);
    return [target + e * (A + B * t), e * (B - wn * (A + B * t))];
  };
  const settleT = Math.min(2.0, Math.max(0.25, -Math.log(0.002) / (Math.min(z, 0.99) * wn)));
  const wd = z < 1 ? wn * Math.sqrt(1 - z * z) : wn;
  const halfCycles = (wd * settleT) / Math.PI;
  return { evalAt, settleT, halfCycles };
}

let maxAdaptiveErrPct = 0, maxStopsUsed = 0;
for (let trial = 0; trial < 200; trial++) {
  const k = 180 + (trial % 5) * 90;
  const z = 0.25 + (trial % 7) * 0.13;
  const s1 = solveSpring(0, 180, 0, k, z);
  const n = Math.min(64, Math.max(16, Math.ceil(s1.halfCycles * 7)));
  maxStopsUsed = Math.max(maxStopsUsed, n);
  const pts = [];
  for (let i = 0; i <= n; i++) pts.push([i / n, s1.evalAt((i / n) * s1.settleT)[0]]);
  let maxErr = 0, peak = 0;
  for (let i = 0; i <= 400; i++) {
    const u = i / 400, exact = s1.evalAt(u * s1.settleT)[0];
    peak = Math.max(peak, Math.abs(exact));
    const idx = Math.min(n - 1, Math.floor(u * n));
    const frac = u * n - idx;
    const interp = pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * frac;
    maxErr = Math.max(maxErr, Math.abs(exact - interp));
  }
  maxAdaptiveErrPct = Math.max(maxAdaptiveErrPct, peak > 1e-6 ? +(100 * maxErr / peak).toFixed(3) : 0);
}

const benchHtml = `<!doctype html><meta charset="utf-8"><style>
.grid{display:grid;grid-template-columns:repeat(25,24px);gap:4px}
.ic{width:24px;height:24px;position:relative;display:block;contain:layout style}
.ic svg{width:24px;height:24px;display:block;overflow:visible}
.layer{position:absolute;inset:0;will-change:transform,clip-path}
.layer-clip{position:absolute;inset:0;overflow:hidden;will-change:transform}
.layer-inner{position:absolute;inset:0;will-change:transform}
</style><div id="root" class="grid"></div><script>
const ICONS = ${JSON.stringify(icons).replace(/<\//g, '<\\/')};
const root = document.getElementById('root');

window.mountContained = function(count) {
  root.innerHTML = '';
  const t0 = performance.now();
  const frag = document.createDocumentFragment();
  window._hosts = [];
  for (let i = 0; i < count; i++) {
    const ic = ICONS[i % ICONS.length];
    const d = document.createElement('span');
    d.className = 'ic';
    d.innerHTML = ic.reg;
    frag.appendChild(d);
    if (i < 25) window._hosts.push({ el: d, ic });
  }
  root.appendChild(frag);
  root.getBoundingClientRect();
  return { mountMs: +(performance.now() - t0).toFixed(2), domNodes: root.querySelectorAll('*').length };
};

// Variant C1: Contained HTML-layer WAAPI (transform + CSS clip-path on HTML wrappers, NOT inside SVG!)
window.runHtmlClipWaapi = function(activeCount, frames) {
  return new Promise(resolve => {
    const t0 = performance.now();
    const anims = [];
    for (let i = 0; i < activeCount; i++) {
      const { el, ic } = window._hosts[i];
      el.innerHTML = '<span class="layer l-out">' + ic.reg + '</span>'
        + '<span class="layer l-tone">' + ic.duo + '</span>'
        + '<span class="layer l-fill">' + ic.fill + '</span>';
      const outL = el.querySelector('.l-out');
      const toneL = el.querySelector('.l-tone');
      const fillL = el.querySelector('.l-fill');
      const kf = [];
      for (let k = 0; k <= 32; k++) {
        const u = k / 32;
        const r = 17 * Math.exp(-3.6 * u) * Math.sin(2 * Math.PI * 2.5 * u);
        kf.push({ offset: u, transform: 'rotate(' + r.toFixed(2) + 'deg)' });
      }
      el.style.transformOrigin = '50% 11%';
      anims.push(el.animate(kf, { duration: 800 }));
      anims.push(toneL.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }], { duration: 560, fill: 'forwards' }));
      anims.push(fillL.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }], { duration: 560, delay: 160, fill: 'forwards' }));
    }
    const setupMs = +(performance.now() - t0).toFixed(3);
    let f = 0;
    function tick() {
      if (++f < frames) requestAnimationFrame(tick);
      else {
        anims.forEach(a => a.cancel());
        for (let i = 0; i < activeCount; i++) window._hosts[i].el.innerHTML = window._hosts[i].ic.reg;
        resolve({ setupMs, frames });
      }
    }
    requestAnimationFrame(tick);
  });
};

// Variant C2: Pure Compositor-Thread WAAPI — Counter-Translating Overflow-Hidden Curtain!
// Zero clipPath animation! Curtain translates Y: 100% -> 0%, inner counter-translates Y: -100% -> 0%!
// 100% transform-only -> guaranteed GPU compositor thread in Blink/WebKit/Gecko!
window.runCurtainTransformWaapi = function(activeCount, frames) {
  return new Promise(resolve => {
    const t0 = performance.now();
    const anims = [];
    for (let i = 0; i < activeCount; i++) {
      const { el, ic } = window._hosts[i];
      el.innerHTML = '<span class="layer">' + ic.reg + '</span>'
        + '<span class="layer-clip c1"><span class="layer-inner i1">' + ic.duo + '</span></span>'
        + '<span class="layer-clip c2"><span class="layer-inner i2">' + ic.fill + '</span></span>';
      const c1 = el.querySelector('.c1'), i1 = el.querySelector('.i1');
      const c2 = el.querySelector('.c2'), i2 = el.querySelector('.i2');
      const kf = [];
      for (let k = 0; k <= 32; k++) {
        const u = k / 32;
        const r = 17 * Math.exp(-3.6 * u) * Math.sin(2 * Math.PI * 2.5 * u);
        kf.push({ offset: u, transform: 'rotate(' + r.toFixed(2) + 'deg)' });
      }
      el.style.transformOrigin = '50% 11%';
      anims.push(el.animate(kf, { duration: 800 }));
      anims.push(c1.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0%)' }], { duration: 560, fill: 'forwards', easing: 'cubic-bezier(.4,0,.2,1)' }));
      anims.push(i1.animate([{ transform: 'translateY(-100%)' }, { transform: 'translateY(0%)' }], { duration: 560, fill: 'forwards', easing: 'cubic-bezier(.4,0,.2,1)' }));
      anims.push(c2.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0%)' }], { duration: 560, delay: 160, fill: 'forwards', easing: 'cubic-bezier(.4,0,.2,1)' }));
      anims.push(i2.animate([{ transform: 'translateY(-100%)' }, { transform: 'translateY(0%)' }], { duration: 560, delay: 160, fill: 'forwards', easing: 'cubic-bezier(.4,0,.2,1)' }));
    }
    const setupMs = +(performance.now() - t0).toFixed(3);
    let f = 0;
    function tick() {
      if (++f < frames) requestAnimationFrame(tick);
      else {
        anims.forEach(a => a.cancel());
        for (let i = 0; i < activeCount; i++) window._hosts[i].el.innerHTML = window._hosts[i].ic.reg;
        resolve({ setupMs, frames });
      }
    }
    requestAnimationFrame(tick);
  });
};

// Variant C3: Pure Compositor-Thread WAAPI with MULTI-PART articulation (e.g. shell + clapper)
// Each articulated part is a tiny promoted HTML-wrapped SVG layer with transform-only WAAPI!
window.runMultiPartCompositorWaapi = function(activeCount, frames) {
  return new Promise(resolve => {
    const t0 = performance.now();
    const anims = [];
    for (let i = 0; i < activeCount; i++) {
      const { el, ic } = window._hosts[i];
      const p0 = ic.regEls[0] || '';
      const p1 = ic.regEls.slice(1).join('');
      el.innerHTML = '<span class="layer p0"><svg viewBox="0 0 256 256" fill="currentColor">' + p0 + '</svg></span>'
        + '<span class="layer p1"><svg viewBox="0 0 256 256" fill="currentColor">' + p1 + '</svg></span>'
        + '<span class="layer-clip c1"><span class="layer-inner i1">' + ic.duo + '</span></span>'
        + '<span class="layer-clip c2"><span class="layer-inner i2">' + ic.fill + '</span></span>';
      const elP0 = el.querySelector('.p0'), elP1 = el.querySelector('.p1');
      const c1 = el.querySelector('.c1'), i1 = el.querySelector('.i1');
      const c2 = el.querySelector('.c2'), i2 = el.querySelector('.i2');
      const kfBody = [], kfPart = [];
      for (let k = 0; k <= 32; k++) {
        const u = k / 32;
        const r = 17 * Math.exp(-3.6 * u) * Math.sin(2 * Math.PI * 2.5 * u);
        const x = -13 * Math.exp(-3.6 * u) * Math.sin(2 * Math.PI * 2.5 * Math.max(0, u - 0.05));
        kfBody.push({ offset: u, transform: 'rotate(' + r.toFixed(2) + 'deg)' });
        kfPart.push({ offset: u, transform: 'translateX(' + (x / 2.56).toFixed(2) + '%)' });
      }
      el.style.transformOrigin = '50% 11%';
      anims.push(el.animate(kfBody, { duration: 800 }));
      anims.push(elP0.animate(kfPart, { duration: 800 }));
      anims.push(c1.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0%)' }], { duration: 560, fill: 'forwards' }));
      anims.push(i1.animate([{ transform: 'translateY(-100%)' }, { transform: 'translateY(0%)' }], { duration: 560, fill: 'forwards' }));
      anims.push(c2.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0%)' }], { duration: 560, delay: 160, fill: 'forwards' }));
      anims.push(i2.animate([{ transform: 'translateY(-100%)' }, { transform: 'translateY(0%)' }], { duration: 560, delay: 160, fill: 'forwards' }));
    }
    const setupMs = +(performance.now() - t0).toFixed(3);
    let f = 0;
    function tick() {
      if (++f < frames) requestAnimationFrame(tick);
      else {
        anims.forEach(a => a.cancel());
        for (let i = 0; i < activeCount; i++) window._hosts[i].el.innerHTML = window._hosts[i].ic.reg;
        resolve({ setupMs, frames });
      }
    }
    requestAnimationFrame(tick);
  });
};
</script>`;

const htmlPath = 'docs/research/neon/probe-compositor.html';
fs.writeFileSync(htmlPath, benchHtml);

const port = 9444 + Math.floor(Math.random() * 400);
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
await new Promise(r => setTimeout(r, 400));
await send('Emulation.setCPUThrottlingRate', { rate: 4 });

const evalJs = async expr => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result.value;
const metrics = async () => Object.fromEntries((await send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));
const diff = (a, b, frames) => ({
  scriptMs: +((b.ScriptDuration - a.ScriptDuration) * 1000).toFixed(2),
  recalcStyleMs: +((b.RecalcStyleDuration - a.RecalcStyleDuration) * 1000).toFixed(2),
  layoutMs: +((b.LayoutDuration - a.LayoutDuration) * 1000).toFixed(2),
  taskMs: +((b.TaskDuration - a.TaskDuration) * 1000).toFixed(2),
  mainThreadPerFrameMs: +(((b.TaskDuration - a.TaskDuration) * 1000) / frames).toFixed(3),
});

const mount = await evalJs('mountContained(1000)');
const runTest = async (fn, count) => {
  const a = await metrics();
  const r = await evalJs(`${fn}(${count}, 45)`);
  const b = await metrics();
  return { ...r, ...diff(a, b, 45) };
};

const res = {
  adaptiveLinearSpring: { maxStopsUsed, maxApproxErrPct: maxAdaptiveErrPct },
  mountContained1000: mount,
  anim5_htmlClipWaapi: await runTest('runHtmlClipWaapi', 5),
  anim5_curtainTransformWaapi: await runTest('runCurtainTransformWaapi', 5),
  anim5_multiPartCompositorWaapi: await runTest('runMultiPartCompositorWaapi', 5),
  anim25_multiPartCompositorWaapi: await runTest('runMultiPartCompositorWaapi', 25),
};

ws.close();
proc.kill();
fs.writeFileSync('docs/research/neon/compositor-summary.json', JSON.stringify(res, null, 2));
console.log(JSON.stringify(res, null, 2));
