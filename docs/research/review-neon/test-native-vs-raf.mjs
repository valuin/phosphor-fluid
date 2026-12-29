// Test A: Browser-native WAAPI/CSS (zero JS per frame) vs current per-frame rAF player
// for acted motion + wavy outline->duotone->fill pour, for K=1 and K=5 icons on a 500-icon page,
// with visually matched output and 6 alternating repeats under 4x CPU throttle.
// Also records a Chrome trace pass to compare Main vs Compositor vs Raster thread CPU.
import fs from 'node:fs';
import os from 'node:os';
import { browser } from '../astra/browser.mjs';

const T = +(process.argv[2] || 4);
const REPS = +(process.argv[3] || 6); // 6 alternating repeats (3 forward, 3 reverse)
const DUR = 600; // ms per play (keeps full 6-rep benchmark + trace well under 60s)
const tStart = Date.now();
const loadBefore = os.loadavg().map(x => +x.toFixed(2));

const html = fs.readFileSync(new URL('../../../prototype2/demo.html', import.meta.url), 'utf8');
const code = html.slice(html.lastIndexOf('<script>') + 8, html.indexOf('const all=[]'));

const harness = `
const WAVY_REVEAL = (() => {
  let d = 'M0 ' + (256 + 10 * Math.sin(0)).toFixed(1);
  for (let x = 8; x <= 768; x += 8) d += 'L' + x + ' ' + (256 + 10 * Math.sin(x / 34)).toFixed(1);
  return d + 'L768 512L0 512Z';
})();
const WAVY_KNOCK = (() => {
  let d = 'M0 0L768 0';
  for (let x = 768; x >= 0; x -= 8) d += 'L' + x + ' ' + (258 + 10 * Math.sin(x / 34)).toFixed(1);
  return d + 'Z';
})();
const MASK_REVEAL_URI = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 768 512"><path fill="#fff" d="' + WAVY_REVEAL + '"/></svg>') + '")';
const MASK_KNOCK_URI = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 768 512"><path fill="#fff" d="' + WAVY_KNOCK + '"/></svg>') + '")';

// Precompute matched CSS transform keyframes from prototype2's exact READ + CURVE math
function buildTrackKeyframes(d, c, steps = 28) {
  const split = d.tracks.some(t => t[0] >= 0);
  const allKf = [], partKf = d.tracks.map(() => []);
  for (let s = 0; s <= steps; s++) {
    const p = s / steps;
    const act = split ? Math.min(1, p / 0.64) : p;
    const T = READ[d.reading](act);
    let allT = '';
    d.tracks.forEach(([i, x, y, dx = 0, dy = 0, a = 0, sx = 0, sy = 0, fade = 0, lag = 0, cv = 0], n) => {
      const l = Math.min(0.6, lag / 100 * c.lag);
      const v = c.gain * CURVE[cv](clamp((T - l) / (1 - l)));
      const tx = ((dx * v) / 2.56).toFixed(2), ty = ((dy * v) / 2.56).toFixed(2);
      const rot = (a * v).toFixed(2), scx = (1 + sx * v / 100).toFixed(3), scy = (1 + sy * v / 100).toFixed(3);
      if (i < 0) {
        allT += 'translate(' + tx + '%,' + ty + '%) rotate(' + rot + 'deg) scale(' + scx + ',' + scy + ') ';
      } else {
        partKf[n].push({
          offset: p,
          transform: 'translate(' + tx + '%,' + ty + '%) rotate(' + rot + 'deg) scale(' + scx + ',' + scy + ')',
          opacity: +(1 - fade * Math.min(1, Math.abs(v)) / 100).toFixed(3),
        });
      }
    });
    allKf.push({ offset: p, transform: allT.trim() || 'none' });
  }
  const allTrack = d.tracks.find(t => t[0] < 0);
  const allOrigin = allTrack ? (allTrack[1] / 2.56).toFixed(1) + '% ' + (allTrack[2] / 2.56).toFixed(1) + '%' : '50% 50%';
  const partOrigins = d.tracks.map(t => (t[1] / 2.56).toFixed(1) + '% ' + (t[2] / 2.56).toFixed(1) + '%');
  return { allKf, allOrigin, partKf, partOrigins, split };
}

function buildSvgTrackKeyframes(d, c, steps = 28) {
  const split = d.tracks.some(t => t[0] >= 0);
  const allKf = [], partKf = d.tracks.map(() => []);
  for (let s = 0; s <= steps; s++) {
    const p = s / steps;
    const act = split ? Math.min(1, p / 0.64) : p;
    const T = READ[d.reading](act);
    let allT = '';
    d.tracks.forEach(([i, x, y, dx = 0, dy = 0, a = 0, sx = 0, sy = 0, fade = 0, lag = 0, cv = 0], n) => {
      const l = Math.min(0.6, lag / 100 * c.lag);
      const v = c.gain * CURVE[cv](clamp((T - l) / (1 - l)));
      const tr = 'translate(' + (x + dx * v).toFixed(1) + 'px,' + (y + dy * v).toFixed(1) + 'px) rotate(' + (a * v).toFixed(2) + 'deg) scale(' + (1 + sx * v / 100).toFixed(3) + ',' + (1 + sy * v / 100).toFixed(3) + ') translate(' + (-x) + 'px,' + (-y) + 'px)';
      if (i < 0) allT += tr + ' ';
      else partKf[n].push({ offset: p, transform: tr, opacity: +(1 - fade * Math.min(1, Math.abs(v)) / 100).toFixed(3) });
    });
    allKf.push({ offset: p, transform: allT.trim() || 'none' });
  }
  return { allKf, partKf, split };
}

function buildWaveKeyframes(from, to, split, phaseOffset, steps = 24, pxScale = 24 / 256) {
  const kfT = [], kfS = [], kfTi = [], kfSi = [];
  for (let s = 0; s <= steps; s++) {
    const p = s / steps;
    const pour = split ? seg(p, 0.6, 1) : seg(p, 0.3, 0.95);
    const lv = from + (to - from) * smooth(pour);
    const tone = clamp(lv * 1.6), solid = clamp(lv * 1.6 - 0.6);
    const txT = -(p * 238), tyT = 12 - 280 * tone;
    const txS = -((p * 238 + phaseOffset) % 213.63), tyS = 12 - 280 * solid;
    kfT.push({ offset: p, transform: 'translate(' + (txT * pxScale).toFixed(2) + 'px,' + (tyT * pxScale).toFixed(2) + 'px)' });
    kfTi.push({ offset: p, transform: 'translate(' + (-txT * pxScale).toFixed(2) + 'px,' + (-tyT * pxScale).toFixed(2) + 'px)' });
    kfS.push({ offset: p, transform: 'translate(' + (txS * pxScale).toFixed(2) + 'px,' + (tyS * pxScale).toFixed(2) + 'px)' });
    kfSi.push({ offset: p, transform: 'translate(' + (-txS * pxScale).toFixed(2) + 'px,' + (-tyS * pxScale).toFixed(2) + 'px)' });
  }
  return { kfT, kfTi, kfS, kfSi };
}

function buildStraightKeyframes(from, to, split, steps = 16) {
  const kfT = [], kfTi = [], kfS = [], kfSi = [];
  for (let s = 0; s <= steps; s++) {
    const p = s / steps;
    const pour = split ? seg(p, 0.6, 1) : seg(p, 0.3, 0.95);
    const lv = from + (to - from) * smooth(pour);
    const tone = clamp(lv * 1.6), solid = clamp(lv * 1.6 - 0.6);
    const yT = (1 - tone) * 100, yS = (1 - solid) * 100;
    kfT.push({ offset: p, transform: 'translateY(' + yT.toFixed(2) + '%)' });
    kfTi.push({ offset: p, transform: 'translateY(' + (-yT).toFixed(2) + '%)' });
    kfS.push({ offset: p, transform: 'translateY(' + yS.toFixed(2) + '%)' });
    kfSi.push({ offset: p, transform: 'translateY(' + (-yS).toFixed(2) + '%)' });
  }
  return { kfT, kfTi, kfS, kfSi };
}

function splitOuter(svgStr) {
  return svgStr.replace(/<svg[^>]*>|<\\/svg>|<rect width="256" height="256" fill="none"\\/>/g, '');
}

// Native Player 1: SVG <clipPath> with static wavy <path> translated via WAAPI + SVG <g> WAAPI
class WaapiSvgWave {
  constructor(host, d, c, dur) { this.host = host; this.d = d; this.c = c; this.dur = dur; this.fill = 0; this.anims = []; this.rest(); }
  rest() { this.anims.forEach(a => a.cancel()); this.anims = []; this.host.innerHTML = this.d.svg[this.fill ? 2 : 0]; }
  play(toggle, holdAt = null) {
    this.anims.forEach(a => a.cancel()); this.anims = [];
    const from = this.fill; if (toggle) this.fill ^= 1; const to = this.fill;
    const id = 'ws' + ++uid, inner = this.d.svg.map(splitOuter);
    this.host.innerHTML = '<svg viewBox="0 0 256 256" fill="currentColor" style="overflow:visible"><defs>'
      + '<clipPath id="' + id + 't"><path class="wt" d="' + WAVY_REVEAL + '"/></clipPath>'
      + '<clipPath id="' + id + 's"><path class="ws" d="' + WAVY_REVEAL + '"/></clipPath>'
      + '<clipPath id="' + id + 'k"><path class="wk" d="' + WAVY_KNOCK + '"/></clipPath>'
      + '</defs><g clip-path="url(#' + id + 'k)"><g clip-path="url(#' + id + 't)"><g data-all data-tone>' + inner[1] + '</g></g><g data-all data-out>' + inner[0] + '</g></g>'
      + '<g clip-path="url(#' + id + 's)"><g data-all>' + inner[2] + '</g></g></svg>';
    const svg = this.host.firstElementChild, q = s => [...svg.querySelectorAll(s)];
    q('[data-tone]>*').forEach(e => { if (!e.hasAttribute('opacity')) e.remove(); });
    const out = svg.querySelector('[data-out]'), kids = [...out.children];
    const wrap = e => { const g = document.createElementNS(NS, 'g'); e.replaceWith(g); g.append(e); return g; };
    const trackNodes = this.d.tracks.map(([i]) => i < 0 ? null : wrap(kids[i]));
    const { allKf, partKf, split } = buildSvgTrackKeyframes(this.d, this.c);
    const { kfT, kfS } = buildWaveKeyframes(from, to, split, 34, 24, 1);
    const opt = { duration: this.dur, fill: 'forwards' };
    const anims = [];
    for (const g of q('[data-all]')) anims.push(g.animate(allKf, opt));
    this.d.tracks.forEach(([i], n) => { if (i >= 0) anims.push(trackNodes[n].animate(partKf[n], opt)); });
    anims.push(svg.querySelector('.wt').animate(kfT, opt));
    anims.push(svg.querySelector('.ws').animate(kfS, opt));
    anims.push(svg.querySelector('.wk').animate(kfS, opt));
    this.anims = anims;
    if (holdAt != null) { anims.forEach(a => { a.pause(); a.currentTime = holdAt * this.dur; }); }
  }
}

// Native Player 2: Contained HTML layers with counter-translating static wavy mask-image (100% transform WAAPI)
class WaapiHtmlWave {
  constructor(host, d, c, dur, px = 24) { this.host = host; this.d = d; this.c = c; this.dur = dur; this.px = px; this.fill = 0; this.anims = []; this.rest(); }
  rest() { this.anims.forEach(a => a.cancel()); this.anims = []; this.host.innerHTML = this.d.svg[this.fill ? 2 : 0]; }
  play(toggle, holdAt = null) {
    this.anims.forEach(a => a.cancel()); this.anims = [];
    const from = this.fill; if (toggle) this.fill ^= 1; const to = this.fill;
    const inner = this.d.svg.map(splitOuter);
    // Keep only opacity=0.2 tone shapes for duotone layer
    const toneTmp = document.createElementNS(NS, 'svg'); toneTmp.innerHTML = inner[1];
    [...toneTmp.children].forEach(e => { if (!e.hasAttribute('opacity')) e.remove(); });
    const toneSvg = '<svg viewBox="0 0 256 256" fill="currentColor" style="overflow:visible">' + toneTmp.innerHTML + '</svg>';
    // Split outline elements into static + moving part layers
    const outTmp = document.createElementNS(NS, 'svg'); outTmp.innerHTML = inner[0];
    const outKids = [...outTmp.children];
    const moveIdx = new Set(this.d.tracks.map(t => t[0]).filter(i => i >= 0));
    const staticOut = outKids.filter((_, i) => !moveIdx.has(i)).map(e => e.outerHTML).join('');
    const partHtml = this.d.tracks.map(([i], n) => i < 0 ? '' : '<span class="al p' + n + '"><svg viewBox="0 0 256 256" fill="currentColor" style="overflow:visible">' + outKids[i].outerHTML + '</svg></span>').join('');
    const outLayers = '<span class="al"><svg viewBox="0 0 256 256" fill="currentColor" style="overflow:visible">' + staticOut + '</svg></span>' + partHtml;
    const mk = 'width:' + (this.px * 3) + 'px;height:' + (this.px * 2) + 'px';
    const mi = 'width:' + this.px + 'px;height:' + this.px + 'px';
    this.host.innerHTML = '<span class="al stage">'
      + '<span class="wm wk" style="' + mk + '"><span class="wi wki" style="' + mi + '">'
      +   '<span class="wm wt" style="' + mk + '"><span class="wi wti" style="' + mi + '">' + toneSvg + '</span></span>'
      +   outLayers
      + '</span></span>'
      + '<span class="wm ws" style="' + mk + '"><span class="wi wsi" style="' + mi + '">' + this.d.svg[2] + '</span></span>'
      + '</span>';
    const stage = this.host.firstElementChild;
    const { allKf, allOrigin, partKf, partOrigins, split } = buildTrackKeyframes(this.d, this.c);
    const { kfT, kfTi, kfS, kfSi } = buildWaveKeyframes(from, to, split, 34, 24, this.px / 256);
    const opt = { duration: this.dur, fill: 'forwards' };
    stage.style.transformOrigin = allOrigin;
    const anims = [stage.animate(allKf, opt)];
    this.d.tracks.forEach(([i], n) => {
      if (i >= 0) {
        const el = stage.querySelector('.p' + n);
        el.style.transformOrigin = partOrigins[n];
        anims.push(el.animate(partKf[n], opt));
      }
    });
    anims.push(stage.querySelector('.wk').animate(kfS, opt));
    anims.push(stage.querySelector('.wki').animate(kfSi, opt));
    anims.push(stage.querySelector('.wt').animate(kfT, opt));
    anims.push(stage.querySelector('.wti').animate(kfTi, opt));
    anims.push(stage.querySelector('.ws').animate(kfS, opt));
    anims.push(stage.querySelector('.wsi').animate(kfSi, opt));
    this.anims = anims;
    if (holdAt != null) { anims.forEach(a => { a.pause(); a.currentTime = holdAt * this.dur; }); }
  }
}

// Native Player 3: Neon's straight overflow:hidden counter-translating curtain (reference without wavy mask)
class WaapiStraight {
  constructor(host, d, c, dur) { this.host = host; this.d = d; this.c = c; this.dur = dur; this.fill = 0; this.anims = []; this.rest(); }
  rest() { this.anims.forEach(a => a.cancel()); this.anims = []; this.host.innerHTML = this.d.svg[this.fill ? 2 : 0]; }
  play(toggle) {
    this.anims.forEach(a => a.cancel()); this.anims = [];
    const from = this.fill; if (toggle) this.fill ^= 1; const to = this.fill;
    const inner = this.d.svg.map(splitOuter);
    const outTmp = document.createElementNS(NS, 'svg'); outTmp.innerHTML = inner[0];
    const outKids = [...outTmp.children];
    const moveIdx = new Set(this.d.tracks.map(t => t[0]).filter(i => i >= 0));
    const staticOut = outKids.filter((_, i) => !moveIdx.has(i)).map(e => e.outerHTML).join('');
    const partHtml = this.d.tracks.map(([i], n) => i < 0 ? '' : '<span class="al p' + n + '"><svg viewBox="0 0 256 256" fill="currentColor" style="overflow:visible">' + outKids[i].outerHTML + '</svg></span>').join('');
    this.host.innerHTML = '<span class="al stage">'
      + '<span class="al"><svg viewBox="0 0 256 256" fill="currentColor" style="overflow:visible">' + staticOut + '</svg></span>' + partHtml
      + '<span class="cur ct"><span class="ci cti">' + this.d.svg[1] + '</span></span>'
      + '<span class="cur cs"><span class="ci csi">' + this.d.svg[2] + '</span></span>'
      + '</span>';
    const stage = this.host.firstElementChild;
    const { allKf, allOrigin, partKf, partOrigins, split } = buildTrackKeyframes(this.d, this.c);
    const { kfT, kfTi, kfS, kfSi } = buildStraightKeyframes(from, to, split);
    const opt = { duration: this.dur, fill: 'forwards' };
    stage.style.transformOrigin = allOrigin;
    const anims = [stage.animate(allKf, opt)];
    this.d.tracks.forEach(([i], n) => {
      if (i >= 0) { const el = stage.querySelector('.p' + n); el.style.transformOrigin = partOrigins[n]; anims.push(el.animate(partKf[n], opt)); }
    });
    anims.push(stage.querySelector('.ct').animate(kfT, opt), stage.querySelector('.cti').animate(kfTi, opt));
    anims.push(stage.querySelector('.cs').animate(kfS, opt), stage.querySelector('.csi').animate(kfSi, opt));
    this.anims = anims;
  }
}

window.WaapiSvgWave = WaapiSvgWave;
window.WaapiHtmlWave = WaapiHtmlWave;
window.WaapiStraight = WaapiStraight;
window.MASK_REVEAL_URI = MASK_REVEAL_URI;
window.MASK_KNOCK_URI = MASK_KNOCK_URI;
`;

await browser(async page => {
  await page.setContent(`<!doctype html><style>
    body{margin:8px;background:#fff;color:#111}
    .grid{display:grid;grid-template-columns:repeat(25,24px);gap:4px}
    .ic{display:block;width:24px;height:24px;position:relative;contain:layout style}
    .ic svg{display:block;width:100%;height:100%;overflow:visible}
    .al{position:absolute;inset:0;will-change:transform}
    .wm{position:absolute;left:0;top:0;will-change:transform;mask-size:100% 100%;-webkit-mask-size:100% 100%;mask-repeat:no-repeat;-webkit-mask-repeat:no-repeat}
    .wi{position:absolute;left:0;top:0;will-change:transform}
    .cur{position:absolute;inset:0;overflow:hidden;will-change:transform}
    .ci{position:absolute;inset:0;will-change:transform}
    #parity{display:flex;gap:16px;padding:12px;background:#fff}
    .pbox{width:64px;height:64px;position:relative}
    .pbox svg{display:block;width:64px;height:64px;overflow:visible}
  </style><div id="parity"></div><div id="r" class="grid"></div>`);
  await page.addScriptTag({ content: code + ';CHARACTER.plain.ms=' + DUR + ';window.Glyph=Glyph;window.D=D;window.CHARACTER=CHARACTER;' + harness });
  await page.evaluate(() => {
    const st = document.createElement('style');
    st.textContent = `.wt,.ws{mask-image:${MASK_REVEAL_URI};-webkit-mask-image:${MASK_REVEAL_URI}}.wk{mask-image:${MASK_KNOCK_URI};-webkit-mask-image:${MASK_KNOCK_URI}}`;
    document.head.append(st);
  });

  // 1. Visual parity capture at p=0.75 (mid-wavy-pour) for bell and rocket across raf-act, waapi-svg-wave, waapi-html-wave
  await page.evaluate(() => {
    const pdiv = document.getElementById('parity');
    for (const name of ['bell', 'rocket']) {
      for (const kind of ['raf-act', 'waapi-svg-wave', 'waapi-html-wave']) {
        const wrap = document.createElement('div');
        wrap.innerHTML = `<div style="font:10px system-ui;margin-bottom:4px">${name}<br>${kind}</div>`;
        const h = document.createElement('div'); h.className = 'pbox'; wrap.append(h); pdiv.append(wrap);
        if (kind === 'raf-act') { const g = new Glyph(h, D[name], 'plain'); g.mode = 'act'; g.still(0.75, 1); }
        else if (kind === 'waapi-svg-wave') { const g = new WaapiSvgWave(h, D[name], CHARACTER.plain, 600); g.play(true, 0.75); }
        else { const g = new WaapiHtmlWave(h, D[name], CHARACTER.plain, 600, 64); g.play(true, 0.75); }
      }
    }
  });
  await page.locator('#parity').screenshot({ path: new URL('parity.png', import.meta.url).pathname });
  await page.evaluate(() => { document.getElementById('parity').remove(); });

  // 2. Mount 500 icons on page; slots 0..4 are bell, metronome, windmill, heart, rocket
  await page.evaluate(dur => {
    const allNames = Object.keys(D);
    const activeNames = ['bell', 'metronome', 'windmill', 'heart', 'rocket'];
    window.HOSTS = [];
    for (let i = 0; i < 500; i++) {
      const name = i < 5 ? activeNames[i] : allNames[i % allNames.length];
      const h = document.createElement('span'); h.className = 'ic'; r.append(h);
      const d = D[name];
      const raf = new Glyph(h, d, 'plain');
      window.HOSTS.push({
        h, d, raf,
        svgW: new WaapiSvgWave(h, d, CHARACTER.plain, dur),
        htmlW: new WaapiHtmlWave(h, d, CHARACTER.plain, dur, 24),
        strW: new WaapiStraight(h, d, CHARACTER.plain, dur),
      });
    }
    window.HOSTS.forEach(x => x.raf.rest());
  }, DUR);

  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: T });
  const getM = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value]));

  const runArm = async (arm, K) => {
    // Ensure clean rest before starting
    await page.evaluate(() => { for (let i = 0; i < 5; i++) { cancelAnimationFrame(HOSTS[i].raf.raf); HOSTS[i].raf.rest(); HOSTS[i].svgW.rest(); HOSTS[i].htmlW.rest(); HOSTS[i].strW.rest(); } });
    const a = await getM();
    const res = await page.evaluate(async ([arm, K, dur]) => {
      const t0 = performance.now();
      const active = HOSTS.slice(0, K);
      if (arm === 'raf-act' || arm === 'raf-body') {
        active.forEach(x => { x.raf.mode = arm === 'raf-act' ? 'act' : 'body'; x.raf.play(true); });
      } else if (arm === 'waapi-svg-wave') {
        active.forEach(x => x.svgW.play(true));
      } else if (arm === 'waapi-html-wave') {
        active.forEach(x => x.htmlW.play(true));
      } else if (arm === 'waapi-straight') {
        active.forEach(x => x.strW.play(true));
      }
      const startMs = performance.now() - t0;
      const gaps = [];
      let prev = performance.now();
      await new Promise(resolve => {
        (function tick() {
          const now = performance.now();
          gaps.push(now - prev); prev = now;
          if (now - t0 < dur + 30) requestAnimationFrame(tick); else resolve();
        })();
      });
      // Clean up after run
      active.forEach(x => { cancelAnimationFrame(x.raf.raf); x.raf.rest(); x.svgW.rest(); x.htmlW.rest(); x.strW.rest(); });
      gaps.sort((x, y) => x - y);
      return { startMs, frames: gaps.length, p95Gap: gaps[Math.floor(gaps.length * 0.95)] };
    }, [arm, K, DUR]);
    const b = await getM();
    const n = Math.max(1, res.frames);
    return {
      startMs: res.startMs,
      mainPerFrame: ((b.TaskDuration - a.TaskDuration) * 1000) / n,
      scriptPerFrame: ((b.ScriptDuration - a.ScriptDuration) * 1000) / n,
      layoutPerFrame: ((b.LayoutDuration - a.LayoutDuration) * 1000) / n,
      stylePerFrame: ((b.RecalcStyleDuration - a.RecalcStyleDuration) * 1000) / n,
      p95Gap: res.p95Gap,
      frames: res.frames,
    };
  };

  // Warmup
  await runArm('raf-act', 1);
  await runArm('waapi-html-wave', 1);

  const arms = ['raf-act', 'raf-body', 'waapi-svg-wave', 'waapi-html-wave', 'waapi-straight'];
  const bucket = {};
  for (let rep = 0; rep < REPS; rep++) {
    const order = rep % 2 ? [...arms].reverse() : arms;
    (bucket['idle x0'] ??= []).push(await runArm('idle', 0));
    for (const K of rep % 2 ? [5, 1] : [1, 5]) {
      for (const arm of order) {
        (bucket[`${arm} x${K}`] ??= []).push(await runArm(arm, K));
      }
    }
  }

  // 3. Dedicated Chrome Trace pass (K=5, 1 rep each) to see Main vs Compositor vs Raster threads!
  const traceRes = {};
  for (const arm of ['idle', 'raf-act', 'waapi-svg-wave', 'waapi-html-wave', 'waapi-straight']) {
    const events = [];
    let doneResolve;
    const onData = d => events.push(...d.value);
    const onDone = () => doneResolve();
    cdp.on('Tracing.dataCollected', onData);
    cdp.on('Tracing.tracingComplete', onDone);
    await cdp.send('Tracing.start', { transferMode: 'ReportEvents', categories: 'toplevel,devtools.timeline' });
    await runArm(arm, arm === 'idle' ? 0 : 5);
    const doneP = new Promise(r => { doneResolve = r; });
    await cdp.send('Tracing.end');
    await doneP;
    cdp.off('Tracing.dataCollected', onData);
    cdp.off('Tracing.tracingComplete', onDone);
    const tnames = {};
    for (const e of events) if (e.name === 'thread_name') tnames[e.pid + ':' + e.tid] = e.args.name;
    const spans = {};
    for (const e of events) if (e.ph === 'X' && /RunTask/.test(e.name)) {
      const key = (tnames[e.pid + ':' + e.tid] || '?') + '#' + e.tid;
      (spans[key] ??= []).push([e.ts, e.ts + (e.dur || 0)]);
    }
    for (const k in spans) {
      let end = 0, tot = 0;
      for (const [s, e] of spans[k].sort((x, y) => x[0] - y[0])) { tot += Math.max(0, e - Math.max(s, end)); end = Math.max(end, e); }
      spans[k] = tot;
    }
    const sum = re => +(Object.entries(spans).filter(([k]) => re.test(k.split('#')[0])).reduce((a, [, v]) => a + v, 0) / 1000).toFixed(1);
    traceRes[arm] = {
      mainMs: sum(/CrRendererMain/),
      compositorMs: sum(/^Compositor$/),
      rasterMs: sum(/CompositorTileWorker|ThreadPoolForegroundWorker/),
    };
  }

  const med = arr => { const s = [...arr].sort((x, y) => x - y); return +s[s.length >> 1].toFixed(2); };
  const summary = {};
  for (const k of Object.keys(bucket)) {
    const rows = bucket[k];
    summary[k] = {
      startMs: med(rows.map(r => r.startMs)),
      mainMsPerFrame: med(rows.map(r => r.mainPerFrame)),
      scriptMsPerFrame: med(rows.map(r => r.scriptPerFrame)),
      layoutMsPerFrame: med(rows.map(r => r.layoutPerFrame)),
      styleMsPerFrame: med(rows.map(r => r.stylePerFrame)),
      p95GapMs: med(rows.map(r => r.p95Gap)),
      frames: med(rows.map(r => r.frames)),
    };
  }
  const report = {
    throttle: T,
    reps: REPS,
    durationMs: DUR,
    elapsedSec: +((Date.now() - tStart) / 1000).toFixed(1),
    loadAvgBefore: loadBefore,
    loadAvgAfter: os.loadavg().map(x => +x.toFixed(2)),
    summary,
    traceK5_totalCpuMs: traceRes,
  };
  fs.writeFileSync(new URL('native-vs-raf.json', import.meta.url), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
});
