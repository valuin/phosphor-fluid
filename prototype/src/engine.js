// One icon = three stacked weights (outline, duotone tone, fill) sharing the same moving parts.
// Two waves cross the icon: the tone wave leads, the solid wave follows and erases the outline it covers.
const NS = 'http://www.w3.org/2000/svg';
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const inOut = t => (t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const out = t => 1 - (1 - t) ** 3;
const backOut = t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
const swing = (p, n) => Math.sin(2 * Math.PI * n * p) * (1 - p) ** 2;      // decaying wobble, 0 at both ends
const dip = (p, at = .3) => (p < at ? out(p / at) : 1 - backOut((p - at) / (1 - at))); // 0 -> 1 -> 0 with overshoot

// Part motion. p runs 0..1; every value must be back at rest when p = 1.
const MOTIONS = {
  pop:      { all: { o: [128, 128], f: p => ({ s: 1 - .12 * dip(p) }) } },
  image:    { sun: { o: [156, 100], f: p => ({ y: 62 * dip(seg(p, .1, 1), .28) }) },
              back: { o: [0, 0], f: p => ({ y: 74 * dip(seg(p, 0, .85)) }) },
              front: { o: [0, 0], f: p => ({ y: 74 * dip(seg(p, .06, 1)) }) } },
  bell:     { all: { o: [128, 28], f: p => ({ r: 17 * swing(p, 2.5) }) },
              clapper: { o: [128, 192], f: p => ({ x: -13 * swing(seg(p, .05, 1), 2.5) }) } },
  heart:    { all: { o: [128, 136], f: p => ({ s: 1 - .14 * dip(seg(p, 0, .55), .4) + .07 * Math.sin(Math.PI * seg(p, .5, .9)) }) } },
  star:     { all: { o: [128, 136], f: p => ({ r: -24 * dip(p), s: 1 - .16 * dip(p) }) } },
  trash:    { lid: { o: [216, 56], f: p => ({ r: 14 * dip(p, .35), y: -4 * dip(p, .35) }) },
              lines: { o: [128, 136], f: p => ({ y: -9 * dip(seg(p, .15, 1), .35) }) } },
  lock:     { shackle: { o: [128, 88], f: p => ({ y: -15 * dip(seg(p, 0, .7), .45) }) },
              all: { o: [128, 216], f: p => ({ y: 7 * Math.sin(Math.PI * seg(p, .42, .8)) }) } },
  eye:      { all: { o: [128, 128], f: p => ({ sy: 1 - .8 * Math.sin(Math.PI * seg(p, 0, .42)) }) },
              pupil: { o: [128, 128], f: p => ({ x: 20 * Math.sin(2 * Math.PI * inOut(seg(p, .3, 1))) }) } },
  gear:     { all: { o: [128, 128], f: p => ({ r: 90 * backOut(p) }) } },
  plane:    { all: { o: [128, 128], f: p => { const d = p < .42 ? 250 * (p / .42) ** 3 : -250 * (1 - backOut((p - .42) / .58)); return { x: d, y: -d }; } } },
  camera:   { lens: { o: [128, 132], f: p => ({ s: 1 - .62 * dip(p, .35) }) },
              all: { o: [128, 208], f: p => ({ sy: 1 - .07 * dip(p, .3) }) } },
  bookmark: { all: { o: [128, 40], f: p => ({ y: -12 * dip(p, .35), sy: 1 + .1 * dip(p, .35) }) } },
  folder:   { body: { o: [128, 208], f: p => ({ sy: 1 - .1 * dip(p, .35) }) } },
};
const REST = { x: 0, y: 0, r: 0, s: 1, sy: 1 };

// The region already covered by a wave at level t (0..1), and its complement.
const FULL = 'M-400-400H656V656H-400Z';
function wave(t, wipe, phase, inset = 0) {
  if (t <= 0) return ''; if (t >= 1) return FULL;
  if (wipe.kind === 'radial') {
    const r = Math.max(0, t * wipe.r - inset), pts = [];
    for (let i = 0; i <= 48; i++) { const a = i / 48 * 2 * Math.PI, k = r + 4 * Math.sin(Math.PI * t) * Math.sin(3 * a + phase);
      pts.push(`${(wipe.x + Math.max(0, k) * Math.cos(a)).toFixed(1)} ${(wipe.y + Math.max(0, k) * Math.sin(a)).toFixed(1)}`); }
    return 'M' + pts.join('L') + 'Z';
  }
  const a = (wipe.angle || 0) * Math.PI / 180, ext = wipe.angle ? 158 : 118, L = ext - 2 * ext * t + inset, amp = 11 * Math.sin(Math.PI * t);
  const at = (x, y) => `${(128 + x * Math.cos(a) - y * Math.sin(a)).toFixed(1)} ${(128 + x * Math.sin(a) + y * Math.cos(a)).toFixed(1)}`;
  const pts = []; for (let x = -200; x <= 200; x += 8) pts.push(at(x, L + amp * Math.sin(x / 34 + phase)));
  return 'M' + pts.join('L') + 'L' + at(200, 420) + 'L' + at(-200, 420) + 'Z';
}

let uid = 0;
function createIcon(def, { size = 48 } = {}) {
  const id = 'pm' + ++uid, moves = MOTIONS[def.motion || 'pop'];
  const part = ([m, markup]) => (moves[m] ? `<g data-m="${m}">${markup}</g>` : markup);
  const draw = list => list.map(part).join('');
  const cutMask = (key, list) => list ? `<mask id="${id}${key}" maskUnits="userSpaceOnUse" x="-300" y="-300" width="856" height="856"><rect x="-300" y="-300" width="856" height="856" fill="#fff"/><g color="#000" fill="#000" ${def.window ? `clip-path="url(#${id}w)"` : ''}>${draw(list)}</g></mask>` : '';
  const masked = (key, list, body) => list ? `<g mask="url(#${id}${key})">${body}</g>` : body;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 256 256'); svg.setAttribute('width', size); svg.setAttribute('height', size);
  svg.setAttribute('fill', 'currentColor');
  svg.style.overflow = def.motion === 'plane' ? 'hidden' : 'visible'; // only the plane leaves the frame
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `<defs>${['t', 's', 'k'].map(k => `<clipPath id="${id}${k}"><path clip-rule="evenodd"/></clipPath>`).join('')}
    ${def.window ? `<clipPath id="${id}w">${def.window}</clipPath>` : ''}${cutMask('c', def.cut)}${cutMask('d', def.toneCut)}</defs>
    <g clip-path="url(#${id}k)"><g clip-path="url(#${id}t)"><g data-m="all"><g opacity=".2">${masked('d', def.toneCut, draw(def.tone))}</g></g></g>
      <g data-m="all">${def.outlineWindow ? `<clipPath id="${id}o">${def.outlineWindow}</clipPath>` : ''}${def.outline.map(x => def.outlineWindow && x[2] ? `<g clip-path="url(#${id}o)">${part(x)}</g>` : part(x)).join('')}</g></g>
    <g clip-path="url(#${id}s)"><g data-m="all">${masked('c', def.cut, draw(def.solid))}</g></g>`;
  const clip = k => svg.querySelector(`#${id}${k} path`), [ct, cs, ck] = ['t', 's', 'k'].map(clip);
  const nodes = Object.keys(moves).map(m => ({ m, ...moves[m], els: svg.querySelectorAll(`[data-m="${m}"]`), now: { ...REST }, from: null }));
  const lv = { tone: 0, solid: 0 }; let raf = 0;

  function paint(p, phase) {
    ct.setAttribute('d', wave(lv.tone, def.wipe, phase));
    cs.setAttribute('d', wave(lv.solid, def.wipe, phase + 1));
    ck.setAttribute('d', FULL + wave(lv.solid, def.wipe, phase + 1, 1.5)); // 1.5 overlap hides the anti-aliasing seam
    for (const n of nodes) {
      const v = p === null || p >= 1 ? { ...REST } : { ...REST, ...n.f(p) };
      if (n.from && p !== null) for (const k in v) v[k] += (n.from[k] - REST[k]) * (1 - out(clamp(p * 2.5)));  // absorb an interrupted move
      n.now = v; const [ox, oy] = n.o;
      const t = `translate(${ox + v.x} ${oy + v.y}) rotate(${v.r}) scale(${v.s} ${v.s * v.sy}) translate(${-ox} ${-oy})`;
      n.els.forEach(e => e.setAttribute('transform', t));
    }
  }
  const TARGET = { outline: [0, 0], duotone: [1, 0], fill: [1, 1] };
  function run(state, ms) {
    cancelAnimationFrame(raf);
    const [t1, s1] = state ? TARGET[state] : api.state ? TARGET[api.state] : [0, 0]; if (state) api.state = state;
    const t0 = lv.tone, s0 = lv.solid, up = t1 + s1 >= t0 + s0, start = performance.now();
    nodes.forEach(n => n.from = { ...n.now });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { lv.tone = t1; lv.solid = s1; return paint(null, 0); }
    (function tick(now) {
      const p = clamp((now - start) / ms);
      lv.tone = t0 + (t1 - t0) * inOut(up ? seg(p, 0, .7) : seg(p, .25, 1));
      lv.solid = s0 + (s1 - s0) * inOut(up ? seg(p, .22, .95) : seg(p, 0, .75));
      paint(p, p * 7); if (p < 1) raf = requestAnimationFrame(tick); else nodes.forEach(n => n.from = null);
    })(start);
  }
  const api = { svg, state: 'outline',
    to: s => run(s, 800), play: () => run(null, 800),
    jump(s) { cancelAnimationFrame(raf); api.state = s; [lv.tone, lv.solid] = TARGET[s]; paint(null, 0); },
    seek(p) { cancelAnimationFrame(raf); nodes.forEach(n => n.from = null); lv.tone = inOut(seg(p, 0, .7)); lv.solid = inOut(seg(p, .22, .95)); api.state = p >= .5 ? 'fill' : 'outline'; paint(p, p * 7); } };
  api.jump('outline'); return api;
}
