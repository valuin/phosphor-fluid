// Plays one icon. At rest the host holds the official SVG and nothing else; a stage exists only while something moves.
// icon = { line, tone, fill: svg strings, score, toneOf, cut, box: extent of the ink, pour?: route of the fill } as written by tools/build.mjs. Clause: [parts|null, move, a, b, pivotX, pivotY, from, to, layer?]
// Character is inherited CSS: --ag-tempo (speed), --ag-force (size), --ag-bounce (0 firm .. 1 springy).
const NS = 'http://www.w3.org/2000/svg', MS = 900;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = t => t * t * (3 - 2 * t);
export const LOOKS = { outline: 0, duotone: .5, fill: 1 }, LEAD = 12;

// Clocks: progress 0..1 and bounce in, one number out. All start and end still.
const step = (u, b) => { if (u <= 0) return 0; if (u >= 1) return 1; const d = 7 - 2.2 * b, w = 11 * b + .001; return 1 - (1 - u * u) * Math.exp(-d * u) * (Math.cos(w * u) + d / w * Math.sin(w * u)); };
const trip = (u, b, at = .42) => step(u / at, b * .6) - step((u - at) / (1 - at), b);
const ring = (u, n) => Math.sin(2 * Math.PI * n * u) * smooth(clamp(u / .16)) * (1 - u) ** 2 * 1.45;
const hit = (u, b) => (u < .5 ? -.32 * Math.sin(2 * Math.PI * u) ** 2 : 0) * (1 - step((u - .26) / .24, 0)) + step((u - .26) / .24, b * .4) - step((u - .52) / .48, b);
const quick = (u, b) => trip(u, b, .3);
export const CLOCK = {
  swing: (u, b) => ring(u, 1.5 + b * 1.5), lean: (u, b) => ring(u, 1.2 + b), shake: (u, b) => ring(u, 4 + b),
  tilt: trip, slide: trip, stretch: trip, dip: trip, pinch: trip, pop: quick, squash: quick, blink: u => trip(u, 0, .35),
  strike: hit, jab: hit, turn: (u, b) => step(u, b * .6), flow: u => smooth(u), pass: u => u < .4 ? .5 * (u / .4) ** 2 : 1 - .5 * (1 - step((u - .4) / .6, .3)), draw: u => u < .3 ? smooth(u / .3) : 1 + smooth((u - .3) / .7),
};
// draw runs 0..2 and turn/flow run 0..1; both ends look the same, so a leftover is measured to the nearest end.
const LAPS = { draw: 2, turn: 1, flow: 1, pass: 1 }, LIMIT = { pop: 60, dip: 95, squash: 40, pinch: 85 }, WIND = { swing: -.3, tilt: -.16, strike: -.2, lean: -.4, slide: -.16, jab: -.2, stretch: -.16, turn: -.04 };

function matrix([, m, a, b, x, y], v) {
  const k = LIMIT[m] ? clamp(a * v, -LIMIT[m], LIMIT[m]) / 100 : 0, at = s => `translate(${x} ${y})${s}translate(${-x} ${-y})`;
  switch (m) {
    case 'swing': case 'tilt': case 'strike': case 'turn': return `rotate(${a * v} ${x} ${y})`;
    case 'pass': v -= Math.round(v); return `translate(${2 * a * v} ${2 * b * v})`;
    case 'slide': case 'jab': case 'shake': return `translate(${a * v} ${b * v})`;
    case 'lean': return at(`skewX(${-a * v})`);
    case 'pop': return at(`scale(${1 + k})`);
    case 'dip': return at(`scale(1 ${1 - k})`);
    case 'squash': return at(`scale(${1 + k * .7} ${1 - k})`);
    case 'pinch': return at(`scale(${1 - k} ${1 + k * .18})`);
    case 'stretch': return at(`translate(${a * v / 2} ${b * v / 2})scale(${1 + Math.abs(a) * v / 40} ${1 + Math.abs(b) * v / 40})`);
  }
  return '';
}
// The edge of the fill on its way through the icon. pour = [route, x, y, from, to, flat]: 'go' travels along the direction x,y; 'out' and 'in' grow from or
// close on the point x,y; 'sweep' runs clockwise round it. `dry` returns the side the fill has not reached. The way back is the same route in reverse.
const UP = ['go', 0, -1, 6, 62];
function edge([kind, x, y, , , flat], [x0, y0, x1, y1], t, phase, dry) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, P = [], ALL = 'M-600-600H856V856H-600Z', lap = dry ? 1.5 : 0, end = () => 'M' + P.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
  if (kind === 'go') {
    const half = (Math.abs(x) * (x1 - x0) + Math.abs(y) * (y1 - y0)) / 2, s = (half + 10) * (2 * t - 1) - lap, A = flat ? 0 : half * .08 * Math.sin(Math.PI * t), add = (u, v) => P.push([cx + x * v - y * u, cy + y * v + x * u]), far = dry ? 600 : -600;
    add(-400, far); for (let u = -400; u <= 400; u += 16) add(u, s + A * Math.sin(u / 34 + phase)); add(400, far); return end();
  }
  if (kind === 'sweep') { const a = t * 2 * Math.PI, [p, q] = dry ? [a - .01, 2 * Math.PI] : [0, a], n = 24; P.push([x, y]); for (let i = 0; i <= n; i++) { const w = p + (q - p) * i / n; P.push([x + 500 * Math.sin(w), y - 500 * Math.cos(w)]); } return end(); }
  const R = 6 + Math.max(...[x0, x1].flatMap(p => [y0, y1].map(q => Math.hypot(p - x, q - y)))), out = kind === 'out', r = Math.max(0, R * (out ? t : 1 - t) + (out ? -lap : lap)), A = flat ? 0 : R * .03 * Math.sin(Math.PI * t);
  for (let i = 0; i < 48; i++) { const w = i * Math.PI / 24, k = Math.max(0, r + A * Math.sin(w * 5 + phase)); P.push([x + k * Math.sin(w), y - k * Math.cos(w)]); }
  return out === !dry ? end() : ALL + end();
}

const SHAPE = 'path,line,circle,rect,polyline,polygon,ellipse', bare = s => s.replace(/<svg[^>]*>|<\/svg>|<rect width="256" height="256" fill="none"\/>/g, '');
const dashes = (m, a, v) => { if (m === 'draw') { const w = ((v % 2) + 2) % 2, [p, q] = w < 1 ? [w, 1] : [0, w - 1]; return [a < 0 ? [1 - q, 1 - p] : [p, q]]; } const p = a > 0 ? v : 1 - v, g = .42 * Math.sin(Math.PI * clamp(v)); return [[0, clamp(p * 1.42 - .42)], [clamp(p * 1.42 - .42 + g), 1]]; };
const LIFT = 26, PIECE = 30, SHARE = 48; // mask widths in icon units: ink lifted out of the fill, ink that moves, hole a line claims (wide, because a symbol in a tile is smaller and rarely sits exactly on the outline)
let uid = 0;

export class Glyph {
  constructor(host, icon, look = 'outline', adopt = false) { this.host = host; this.icon = icon; this.look = LOOKS[look]; this.level = this.goal(); this.held = false; if (!adopt) this.rest(); }
  rest() { cancelAnimationFrame(this.raf); this.stage = null; this.held = false; this.level = this.goal(); this.host.innerHTML = this.look === 1 ? this.icon.fill : this.look ? this.icon.tone : this.icon.line; }
  destroy() { cancelAnimationFrame(this.raf); this.stage = null; }

  mount() {
    const id = 'ag' + ++uid, { score, cut, toneOf } = this.icon, box = document.createElementNS(NS, 'svg'); box.innerHTML = bare(this.icon.under || this.icon.line); // the outline the filled art was drawn over; it only differs for other weights
    const shapes = [...box.children], ix = shapes.map((_, i) => i), on = (layer, list = ix) => list.map(i => score.some(c => c[0]?.includes(i) && c[8] !== 3 - layer)), inFill = on(2), traced = i => score.some(c => (c[1] === 'draw' || c[1] === 'flow') && c[8] !== 1 && (!c[0] || c[0].includes(i)));
    const look = (i, color, solid, width) => { const e = shapes[i].cloneNode(), dot = !e.hasAttribute('stroke'); e.removeAttribute('opacity'); for (const [k, v] of Object.entries({ fill: solid || dot ? color : 'none', stroke: color, 'stroke-width': dot ? width - 16 : width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })) e.setAttribute(k, v); e.dataset.f = i; return e.outerHTML; };
    const area = 'x="-256" y="-256" width="768" height="768"', white = `<rect ${area} fill="#fff"/>`; let masks = ''; const mask = (k, s) => { masks += `<mask id="${id}${k}" maskUnits="userSpaceOnUse" ${area}>${s}</mask>`; return `mask="url(#${id}${k})"`; };
    // Filled art: what stays, welded ink that moves (lifted out with masks), then loops that move exactly.
    const art = cut.base === undefined ? bare(this.icon.fill) : `<path d="${cut.base}"/>`, solid = i => cut.look[i] === 's', welded = ix.filter(i => inFill[i] && cut.look[i] !== '-'), [sx, sy, tx, ty] = cut.badge || []; let fill = art;
    if (welded.length) fill = `<g ${mask('r', white + welded.map(i => look(i, '#000', solid(i), LIFT)).join('') + ix.filter(i => !inFill[i] && cut.look[i] !== '-').map(i => look(i, '#fff', solid(i), 16)).join(''))}>${art}</g>` + welded.map(i => `<g data-mf="${i}"><g ${mask('p' + i, look(i, '#fff', solid(i), PIECE))}>${art}</g></g>`).join('');
    const loop = ([d, i, depth, shared], k) => { const hole = depth % 2; let s = `<path d="${d}"${hole ? ' fill="#000"' : ''}/>`; if (cut.badge) s = `<g transform="scale(${1 / sx} ${1 / sy})translate(${-tx} ${-ty})">${s}</g>`; if (shared || traced(i)) s = `<g ${mask('l' + k, look(i, '#fff', !hole, SHARE))}>${s}</g>`; s = `<g data-mf="${i}">${s}</g>`; return cut.badge ? `<g transform="translate(${tx} ${ty})scale(${sx} ${sy})">${s}</g>` : s; };
    const own = (cut.own || []).map((o, k) => [o[2], loop(o, k)]), at = d => own.filter(o => o[0] === d).map(o => o[1]).join('');
    for (let d = 0, deep = Math.max(-1, ...own.map(o => o[0])); d <= deep; d++) { const s = at(d); if (s) fill = d % 2 ? `<g ${mask('h' + d, white + s)}>${fill}</g>` : fill + s; } // even depths are ink, odd depths cut everything under them
    if (cut.gap) fill = `<g ${mask('g', white + cut.gap.map(([i]) => `<g data-mf="${i}">${look(i, '#000', false, 16)}</g>`).join(''))}>${fill}${cut.gap.map(([i, j]) => `<g data-mf="${j}"><g ${mask('b' + i, look(j, '#fff', true, 16))}>${look(i, 'currentColor', false, 24)}</g></g>`).join('')}</g>`; // a gap in a solid part: fill it in, cut it where the part is now
    fill = fill.replace(/<g mask="[^"]*">/g, '$&<path d="M-9,-9H265V265H-9Z" fill-opacity="0"/>'); // Firefox also cuts masked ink to its own box and thins the outer edge; a clear, larger box keeps it whole
    this.host.innerHTML = `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" style="overflow:visible"><defs>${['k', 't', 's'].map(k => `<clipPath id="${id}${k}"><path clip-rule="evenodd"/></clipPath>`).join('')}${masks}</defs><g data-c><g data-c><g data-line data-tone>${bare(this.icon.tone)}</g></g><g data-line data-out>${bare(this.icon.line)}</g></g><g data-c><g data-fill>${fill}</g></g></svg>`;
    const svg = this.host.firstElementChild, all = s => [...svg.querySelectorAll(s)], wrap = (e, i) => { const g = document.createElementNS(NS, 'g'); g.dataset.ml = i; e.replaceWith(g); g.append(e); };
    const strokes = [...svg.querySelector('[data-out]').children], il = strokes.map((_, i) => i), inLine = on(1, il); strokes.forEach((e, i) => { e.dataset.l = i; if (inLine[i]) wrap(e, i); });
    let k = 0; all('[data-tone] *').forEach(e => { if (!e.matches(SHAPE)) return; if (!e.hasAttribute('opacity') && !e.parentElement.hasAttribute('opacity')) return e.remove(); const o = toneOf[k++]; if (o >= 0 && inLine[o]) wrap(e, o); }); // the outline already draws the duotone's strokes
    const part = (l, live) => live.map((m, i) => m ? all(`[data-m${l}="${i}"]`) : []);
    const traces = score.map(([g, m, , , , , , , layer]) => m === 'draw' || m === 'flow' ? (g || (il.length > ix.length ? il : ix)).flatMap(i => [layer !== 2 && `[data-l="${i}"]`, layer !== 1 && `mask:not([id$="r"]) [data-f="${i}"]`].filter(Boolean).flatMap(all)) : []); traces.flat().forEach(e => e.setAttribute('pathLength', 1));
    this.stage = { clip: all('[data-c]').map((g, i) => [g, svg.querySelector(`#${id}${'kts'[i]} path`), `url(#${id}${'kts'[i]})`]), layer: [null, all('[data-line]'), all('[data-fill]')], part: [null, part('l', inLine), part('f', inFill)], traces };
  }

  character() { const s = getComputedStyle(this.host), n = (k, v) => { const x = parseFloat(s.getPropertyValue(k)); return Number.isFinite(x) ? x : v; }; return { ms: MS / clamp(n('--ag-tempo', 1), .25, 4), force: clamp(n('--ag-force', 1), 0, 2), bounce: clamp(n('--ag-bounce', .5)) }; }
  // One number per clause, plus one for the press. An interruption keeps the old value and speed as a leftover that dies away.
  values(t) {
    const { ms, force, bounce } = this.c, p = t / ms, target = i => { const [, m, , , , , a, b] = this.icon.score[i] || []; if (!m) return this.mode === 'hold' ? 1 : 0; const back = this.mode === 'play' && this.to[1] < this.from[1], g = LAPS[m] ? (force > 0 ? back ? { turn: -1 }[m] || 0 : 1 : 0) : back ? force * .5 : force; return this.mode === 'play' ? CLOCK[m](clamp((p - a) / (b - a)), bounce) * g : this.mode === 'hold' ? (WIND[m] || 0) * g : 0; };
    return this.left.map(([x, v], i) => target(i) + (x + (v + 16 * x) * t / 1000) * Math.exp(-16 * t / 1000));
  }
  goal() { return [this.look && !(this.icon.bare && this.look === 1) ? 1 : 0, this.look === 1 ? 1 : 0]; } // how far grey and solid have come
  levelAt(t) { const e = t / 1000, [, , , a, b] = this.mode === 'play' && this.icon.pour || UP, up = this.to[1] >= this.from[1], both = this.to[0] !== this.from[0] && this.to[1] !== this.from[1] ? LEAD : 0;
    return this.to.map((to, k) => clamp(this.from[k] + (to - this.from[k]) * (this.icon.pour?.[0] === 'sweep' ? u => step(u, 0) : smooth)(clamp((t / this.c.ms * 100 - a - (!k === up ? 0 : both)) / (b - a - both))) + this.drift[k] * e * Math.exp(-14 * e))); }
  begin(mode) {
    const n = this.icon.score.length + 1, h = .05; let now = Array.from({ length: n }, () => [0, 0]), drift = [0, 0];
    if (this.stage && this.c) { const a = this.values(this.t), b = this.values(this.t + h); now = a.map((v, i) => { const lap = LAPS[this.icon.score[i]?.[1]]; return [lap ? v - lap * Math.round(v / lap) : v, (b[i] - v) * 1000 / h]; }); const p = this.levelAt(this.t), q = this.levelAt(this.t + h); drift = q.map((v, k) => (v - p[k]) * 1000 / h); }
    this.mode = mode; this.from = this.level; this.to = this.goal(); this.drift = drift; this.c = this.character(); if (!this.stage) this.mount();
    this.left = Array.from({ length: n }, () => [0, 0]); const start = this.values(0); this.left = now.map(([x, v], i) => [x - start[i], v]); this.t = 0;
  }
  paint(t, clock = t) {
    const S = this.stage, V = this.values(t), [tone, solid] = this.level = this.levelAt(t), ph = clock / 130; this.t = t;
    // Clip only while a wave is crossing: Firefox places rectangles differently under a clip, and it costs time everywhere.
    [[solid, 1, true], [tone, 0], [solid, 1]].forEach(([v, o, above], i) => { const [g, path, url] = S.clip[i], shown = above ? 1 - v : v, part = shown > 0 && shown < 1; g.style.display = shown > 0 ? '' : 'none'; if (part) path.setAttribute('d', edge(this.icon.pour || UP, this.icon.box, v, ph + o, above)); part ? g.setAttribute('clip-path', url) : g.removeAttribute('clip-path'); });
   
    const press = matrix([0, 'pop', -7, 0, 128, 128], V[V.length - 1]);
    for (const l of [1, 2]) {
      if (l === 2 && solid <= 0 || l === 1 && solid >= 1) continue;
      let all = press, fade = 1; const T = S.part[l].map(() => ''), F = S.part[l].map(() => 1);
      this.icon.score.forEach((c, i) => { if (c[8] === 3 - l || c[1] === 'draw' || c[1] === 'flow') return; if (c[1] === 'blink') { const f = 1 - clamp(c[2] * V[i] / 100); c[0] ? c[0].forEach(p => { F[p] *= f; }) : fade *= f; return; } if (c[1] === 'pass') { const f = 1 - clamp(Math.abs(V[i] - Math.round(V[i])) * 2) ** 2; c[0] ? c[0].forEach(p => { F[p] *= f; }) : fade *= f; } const x = matrix(c, V[i]); c[0] ? c[0].forEach(p => { T[p] += x; }) : all += x; });
      S.layer[l].forEach(g => { g.setAttribute('transform', all); g.setAttribute('opacity', fade); }); S.part[l].forEach((g, i) => g.forEach(e => { e.setAttribute('transform', T[i]); e.setAttribute('opacity', F[i]); }));
    }
    S.traces.forEach((list, i) => { if (!list.length) return; const v = V[i], whole = !v, D = dashes(this.icon.score[i][1], this.icon.score[i][2], v).filter(([a, b]) => b - a > .012); const off = D[0]?.[0] || 0, s = D.map(([a, b], k) => `${b - a} ${D[k + 1] ? D[k + 1][0] - b : 2}`).join(' '); list.forEach(e => { e.style.strokeDasharray = whole ? '' : s; e.style.strokeDashoffset = whole ? '' : -off; e.style.visibility = whole || D.length ? '' : 'hidden'; }); });
  }

  /** Perform the action. Pass a look ('outline' | 'duotone' | 'fill') to change into it on the way. */
  play(look) { if (look !== undefined) this.look = LOOKS[look]; this.run('play'); }
  /** Finger down: wind up and wait. */
  hold() { this.held = true; this.run('hold'); }
  /** Finger left without choosing: relax. */
  drop() { if (this.held) { this.held = false; this.run('drop'); } }
  run(mode) {
    cancelAnimationFrame(this.raf); if (matchMedia('(prefers-reduced-motion: reduce)').matches) { return this.rest(); }
    if (mode === 'play') this.held = false; this.begin(mode); const s = performance.now(), end = mode === 'play' ? this.c.ms : Math.max(500, this.level + '' === this.goal() + '' ? 0 : this.c.ms);
    const tick = n => { const t = Math.max(0, n - s); this.paint(t, n); if (t < end) this.raf = requestAnimationFrame(tick); else if (mode !== 'hold') this.rest(); }; this.paint(0, s); this.raf = requestAnimationFrame(tick);
  }
}
