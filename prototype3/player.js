// One reversible performance per icon. A score is data: [parts|null, move, a, b, pivotX, pivotY, from, to].
// Character is inherited CSS: --ag-tempo (speed), --ag-force (size), --ag-bounce (0 firm .. 1 springy).
const NS = 'http://www.w3.org/2000/svg', clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = t => t * t * (3 - 2 * t), MS = 900;
const step = (u, b) => { if (u <= 0) return 0; if (u >= 1) return 1; const d = 7 - 2.2 * b, w = 11 * b + .001; return 1 - (1 - u * u) * Math.exp(-d * u) * (Math.cos(w * u) + d / w * Math.sin(w * u)); };
const trip = (u, b, at = .42) => step(u / at, b * .6) - step((u - at) / (1 - at), b);
const osc = (u, n) => Math.sin(2 * Math.PI * n * u) * smooth(clamp(u / .16)) * (1 - u) ** 2 * 1.45;
const hit = (u, b) => (u < .5 ? -.32 * Math.sin(2 * Math.PI * u) ** 2 * (u < .5) : 0) * (1 - step((u - .26) / .24, 0)) + step((u - .26) / .24, b * .4) - step((u - .52) / .48, b);
const CLOCK = { swing: (u, b) => osc(u, 1.5 + b * 1.5), lean: (u, b) => osc(u, 1.2 + b), shake: (u, b) => osc(u, 4 + b * 2), tilt: trip, slide: trip, stretch: trip, dip: trip, pinch: trip, blink: u => trip(u, 0, .35), pop: (u, b) => trip(u, b, .3), squash: (u, b) => trip(u, b, .3), strike: hit, jab: hit, turn: (u, b) => step(u, b * .6), draw: u => u < .3 ? smooth(u / .3) : 1 + smooth((u - .3) / .7) };
const LIMIT = { pop: 60, dip: 95, squash: 40, pinch: 85, blink: 100 };
function transform([, m, a, b, x, y], v) {
  const k = LIMIT[m] ? clamp(a * v, -LIMIT[m], LIMIT[m]) / 100 : 0, at = s => `translate(${x} ${y})${s}translate(${-x} ${-y})`;
  switch (m) { case 'swing': case 'tilt': case 'strike': case 'turn': return `rotate(${a * v} ${x} ${y})`; case 'lean': return at(`skewX(${-a * v})`); case 'slide': case 'jab': case 'shake': return `translate(${a * v} ${b * v})`;
    case 'pop': return at(`scale(${1 + k})`); case 'dip': return at(`scale(1 ${1 - k})`); case 'squash': return at(`scale(${1 + k * .7} ${1 - k})`); case 'pinch': return at(`scale(${1 - k} ${1 + k * .18})`); case 'stretch': return at(`translate(${a * v / 2} ${b * v / 2})scale(${1 + Math.abs(a) * v / 40} ${1 + Math.abs(b) * v / 40})`); } return '';
}
function wave(t, phase, inset = 0) { if (t <= 0) return ''; if (t >= 1) return 'M-400-400H656V656H-400Z'; const L = 262 - 268 * t + inset, A = 10 * Math.sin(Math.PI * t); let d = 'M'; for (let x = -72; x <= 328; x += 16) d += `${x} ${(L + A * Math.sin(x / 34 + phase)).toFixed(1)}L`; return d + '328 548L-72 548Z'; }
const SHAPE = 'path,line,circle,rect,polyline,polygon,ellipse', bare = s => s.replace(/<svg[^>]*>|<\/svg>|<rect width="256" height="256" fill="none"\/>/g, '');
// Mask widths in icon units: what is lifted out of the fill, what moves, the hole that moves, and the patch under it.
const CUT = { lift: 26, piece: 30, hole: 24, patch: 26 };
let uid = 0;
class Glyph {
  constructor(host, d) { this.host = host; this.d = d; this.fill = 0; this.level = 0; this.vel = 0; this.rest(); }
  rest() { cancelAnimationFrame(this.raf); this.stage = null; this.host.innerHTML = this.d.svg[this.fill ? 2 : 0]; }
  mount() {
    const id = 'ag' + ++uid, d = this.d, src = d.svg.map(bare), box = document.createElementNS(NS, 'svg'); box.innerHTML = src[0]; const shapes = [...box.children], movers = shapes.map((_, i) => d.score.some(c => c[0]?.includes(i)));
    // The official fill is one welded shape. Cut it along the outline's parts so the same parts can move while filled.
    const look = (i, how) => { const e = shapes[i].cloneNode(); e.removeAttribute('opacity'); const dot = !e.hasAttribute('stroke'); e.setAttribute('fill', how[1] || dot ? how[0] : 'none'); e.setAttribute('stroke', how[0]); e.setAttribute('stroke-width', dot ? how[2] - 16 : how[2]); e.setAttribute('stroke-linecap', 'round'); e.setAttribute('stroke-linejoin', 'round'); e.dataset.p = i; return e.outerHTML; };
    const big = '<rect x="-256" y="-256" width="768" height="768" fill="#fff"/>', M = (k, s) => `<mask id="${id}${k}" maskUnits="userSpaceOnUse" x="-256" y="-256" width="768" height="768">${s}</mask>`, cls = d.part, isHole = i => cls[i] === 'c' || cls[i] === 'h', piece = i => movers[i] && !isHole(i), cut = i => movers[i] && isHole(i), ix = shapes.map((_, i) => i);
    let masks = '', solid = src[2]; if (movers.some(Boolean)) {
      const still = ix.filter(i => !movers[i] && !isHole(i));
      masks += M('r', big + ix.filter(piece).map(i => look(i, ['#000', cls[i] === 's', CUT.lift])).join('') + still.map(i => look(i, ['#fff', cls[i] === 's', 16])).join(''));
      solid = `<g mask="url(#${id}r)">${src[2]}</g>`; ix.filter(piece).forEach(i => { masks += M('p' + i, look(i, ['#fff', cls[i] === 's', CUT.piece])); solid += `<g data-m="${i}"><g mask="url(#${id}p${i})">${src[2]}</g></g>`; });
      if (ix.some(cut)) { ix.filter(cut).forEach(i => { masks += M('h' + i, look(i, ['#fff', cls[i] === 'h', CUT.hole])); }); masks += M('c', big + ix.filter(cut).map(i => `<g data-m="${i}"><g mask="url(#${id}h${i})">${big.replace('#fff', '#000')}<g style="color:#fff" fill="#fff">${src[2]}</g></g></g>`).join('')); solid = `<g mask="url(#${id}c)">${solid}${ix.filter(cut).map(i => look(i, ['currentColor', cls[i] === 'h', CUT.patch]).replace(/ data-p="\d+"/, '')).join('')}</g>`; }
    }
    this.host.innerHTML = `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" style="overflow:visible"><defs>${['t', 's', 'k'].map(k => `<clipPath id="${id}${k}"><path/></clipPath>`).join('')}${masks}</defs><g clip-path="url(#${id}k)"><g clip-path="url(#${id}t)"><g data-all data-tone>${src[1]}</g></g><g data-all data-out>${src[0]}</g></g><g clip-path="url(#${id}s)"><g data-all>${solid}</g></g></svg>`;
    const svg = this.host.firstElementChild, q = s => [...svg.querySelectorAll(s)], wrap = (e, i) => { const g = document.createElementNS(NS, 'g'); g.dataset.m = i; e.replaceWith(g); g.append(e); };
    [...svg.querySelector('[data-out]').children].forEach((e, i) => { e.dataset.p = i; if (movers[i]) wrap(e, i); });
    let k = 0; q('[data-tone] *').forEach(e => { if (!e.matches(SHAPE)) return; if (!e.hasAttribute('opacity') && !e.parentElement.hasAttribute('opacity')) return e.remove(); const o = d.tone[k++]; if (o >= 0 && movers[o]) wrap(e, o); });
    const drawn = d.score.map(c => c[1] === 'draw' ? q(c[0] ? c[0].map(i => `[data-p="${i}"]`).join(',') : '[data-p]').filter(e => !/mask/.test(e.closest('mask')?.id && e.closest('mask').id.endsWith('r') ? 'mask' : '')) : null); drawn.flat().forEach(e => e && e.setAttribute('pathLength', 1));
    this.stage = { all: q('[data-all]'), part: movers.map((m, i) => m ? q(`[data-m="${i}"]`) : null), clip: ['t', 's', 'k'].map(k => svg.querySelector(`#${id}${k} path`)), drawn };
  }
  character() { const s = getComputedStyle(this.host), n = (k, v) => { const x = parseFloat(s.getPropertyValue(k)); return Number.isFinite(x) ? x : v; }; return { ms: MS / clamp(n('--ag-tempo', 1), .25, 4), force: clamp(n('--ag-force', 1), 0, 2), bounce: clamp(n('--ag-bounce', .5)) }; }
  // Each clause is one number over time. An interruption keeps the old value and speed as a residue that dies away.
  values(t) { const c = this.c, p = t / c.ms; return this.d.score.map(([, m, , , , , a, b], i) => { const u = clamp((p - a) / (b - a)), g = m === 'turn' || m === 'draw' ? 1 : c.force, r = this.res[i]; return (c.force ? CLOCK[m](u, c.bounce) * g : 0) + (r[0] + (r[1] + 16 * r[0]) * t / 1000) * Math.exp(-16 * t / 1000); }); }
  levelAt(t) { const e = t / 1000; return clamp(this.from + (this.fill - this.from) * smooth(clamp(t / this.c.ms / .8)) + this.v0 * e * Math.exp(-14 * e)); }
  start(toggle) {
    const S = this.stage, n = this.d.score.length; let res = Array.from({ length: n }, () => [0, 0]), v0 = 0, from = this.level;
    if (S && this.c) { const t = this.t, h = .05, a = this.values(t), b = this.values(t + h); res = a.map((v, i) => [this.d.score[i][1] === 'draw' ? (v % 2) - (v > 1 ? 2 : 0) : this.d.score[i][1] === 'turn' ? v - Math.round(v) : v, (b[i] - v) * 1000 / h]); v0 = (this.levelAt(t + h) - this.levelAt(t)) * 1000 / h; }
    this.from = from; this.v0 = v0; if (toggle) this.fill ^= 1; this.res = res; this.c = this.character(); if (!S) this.mount(); this.t = 0;
  }
  paint(t, clock = t) {
    const S = this.stage, lv = this.level = this.levelAt(t), V = this.values(t), ph = clock / 130, tone = clamp(lv * 1.5), solid = clamp(lv * 1.5 - .5); this.t = t;
    S.clip[0].setAttribute('d', wave(tone, ph)); S.clip[1].setAttribute('d', wave(solid, ph + 1)); S.clip[2].setAttribute('d', solid <= 0 ? 'M-400-400H656V656H-400Z' : solid >= 1 ? '' : 'M-400-400H656V' + wave(solid, ph + 1, 1.5).slice(1).split('L').slice(0, -2).reverse().map((p, i) => i ? p : p.split(' ')[1] + 'H328L' + p).join('L') + 'H-400Z');
    let all = '', fade = 1; const T = S.part.map(() => ''), F = S.part.map(() => 1);
    this.d.score.forEach((c, i) => { const v = V[i]; if (c[1] === 'draw') { const w = ((v % 2) + 2) % 2, [a, b] = w < 1 ? [w, 1] : [0, w - 1]; S.drawn[i].forEach(e => { e.style.strokeDasharray = w ? `0 ${a} ${Math.max(0, b - a)} 2` : ''; e.style.visibility = b - a < .02 ? 'hidden' : ''; }); return; }
      if (c[1] === 'blink') { const f = 1 - clamp(c[2] * v / 100); c[0] ? c[0].forEach(p => F[p] *= f) : fade *= f; return; } const x = transform(c, v); c[0] ? c[0].forEach(p => T[p] += x) : all += x; });
    S.all.forEach(g => { g.setAttribute('transform', all); g.setAttribute('opacity', fade); }); S.part.forEach((g, i) => g?.forEach(e => { e.setAttribute('transform', T[i]); e.setAttribute('opacity', F[i]); }));
  }
  play(toggle) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { if (toggle) this.fill ^= 1; this.level = this.fill; return this.rest(); }
    cancelAnimationFrame(this.raf); this.start(toggle); const s = performance.now(), tick = n => { const t = Math.max(0, n - s); this.paint(t, n); if (t < this.c.ms) this.raf = requestAnimationFrame(tick); else { this.level = this.fill; this.rest(); } }; this.paint(0, s); this.raf = requestAnimationFrame(tick);
  }
}
