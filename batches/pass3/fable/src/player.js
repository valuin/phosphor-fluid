// Plays one icon. At rest the host holds the official SVG and nothing else; a stage exists only while something moves.
// icon = { line, tone, fill: svg strings, score, toneOf, cut, box: extent of the ink, duo?: for a duotone with a line of its own, the outline part behind each of its strokes (-1 none), pour?: route of the fill } as written by tools/build.mjs. Clause: [parts|null, move, a, b, pivotX, pivotY, from, to, layer?, transform?, clock?]; the last two are a move of the user's own
// icon.loop: 1 = may go on while its control is busy, 2 = a waiting sign that runs whenever it is on the page. icon.name: what one drawing is to another is read from the two names and the two drawings.
// Character is inherited CSS: --ag-tempo (speed), --ag-force (size), --ag-bounce (0 firm .. 1 springy).
const NS = 'http://www.w3.org/2000/svg', MS = 900, calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = t => t * t * (3 - 2 * t);
export const LOOKS = { outline: 0, duotone: .5, fill: 1 };

// Clocks: progress 0..1 and bounce in, one number out. All start and end still.
const step = (u, b) => { if (u <= 0) return 0; if (u >= 1) return 1; const d = 7 - 2.2 * b, w = 11 * b + .001; return 1 - (1 - u * u) * Math.exp(-d * u) * (Math.cos(w * u) + d / w * Math.sin(w * u)); };
const trip = (u, b, at = .42) => step(u / at, b * .6) - step((u - at) / (1 - at), b);
const ring = (u, n) => Math.sin(2 * Math.PI * n * u) * smooth(clamp(u / .16)) * (1 - u) ** 2 * 1.45;
const hit = (u, b) => (u < .5 ? -.32 * Math.sin(2 * Math.PI * u) ** 2 : 0) * (1 - step((u - .26) / .24, 0)) + step((u - .26) / .24, b * .4) - step((u - .52) / .48, b);
const quick = (u, b) => trip(u, b, .3);
export const CLOCK = {
  swing: (u, b) => ring(u, 1.5 + b * 1.5), lean: (u, b) => ring(u, 1.2 + b), shake: (u, b) => ring(u, 4 + b),
  tilt: trip, slide: trip, stretch: trip, dip: trip, pinch: trip, pop: quick, squash: quick, blink: u => trip(u, 0, .35),
  strike: hit, jab: hit, turn: (u, b) => step(u, b * .6), flow: u => smooth(u), draw: u => u < .3 ? smooth(u / .3) : 1 + smooth((u - .3) / .7),
};
// Going on without end: up to speed in the first .4 of a round, then one lap a round. An icon that does not turn takes a breath between rounds.
const roll = p => p < .4 ? p ** 3 / .16 - p ** 4 / .128 : p - .2, REST = 1.4;
// draw runs 0..2 and turn/flow run 0..1; both ends look the same, so a leftover is measured to the nearest end.
const LAPS = { draw: 2, turn: 1, flow: 1 }, LIMIT = { pop: 60, dip: 95, squash: 40, pinch: 85 }, WIND = { swing: -.3, tilt: -.16, strike: -.2, lean: -.4, slide: -.16, jab: -.2, stretch: -.16, turn: -.04 };

function matrix([, m, a, b, x, y, , , , own], v) {
  if (own) return own(v, { amount: a, across: b, at: [x, y] });
  const k = LIMIT[m] ? clamp(a * v, -LIMIT[m], LIMIT[m]) / 100 : 0, at = s => `translate(${x} ${y})${s}translate(${-x} ${-y})`;
  switch (m) {
    case 'swing': case 'tilt': case 'strike': case 'turn': return `rotate(${a * v} ${x} ${y})`;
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
// How the fill crosses the icon. pour = [route, x, y, from, to, wet, through]: 'go' travels along the direction x,y; 'out' grows from the point x,y, 'in' closes on it;
// 'sweep' runs round it clockwise, 'unsweep' the other way. wet: a liquid edge. through: on the way back the fill leaves the way it was going instead of retreating.
// A fill is a band [tail, head] along that route, each 0..1. A pale lip of the filled drawing runs LEAD ahead of the solid.
const UP = ['go', 0, -1, 4, 58], LEAD = .25, OFF = [0, 0], ON = [0, 1], shows = ([a, b]) => b - a > .001, whole = ([a, b]) => a <= 0 && b >= 1;
const settled = look => [look === 1 ? ON : OFF, look === .5 ? ON : OFF, look === 1 ? ON : OFF]; // lip, duotone, solid
function edge([kind, x, y, , , wet], [x0, y0, x1, y1], [q, h], phase, dry) {
  const lap = dry ? 1.5 : 0, P = [], add = (a, b) => P.push(`${a.toFixed(1)} ${b.toFixed(1)}`); let d;
  if (kind === 'go') {
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, half = (Math.abs(x) * (x1 - x0) + Math.abs(y) * (y1 - y0)) / 2, at = (u, v) => add(cx + x * v - y * u, cy + y * v + x * u);
    const line = (t, off, way) => { const far = t <= 0 ? -900 : t >= 1 ? 900 : 0, A = wet && !far ? half * .08 * Math.sin(Math.PI * t) : 0; for (let u = -400; u <= 400; u += A ? 16 : 800) at(u * way, far || (half + 10) * (2 * t - 1) + off + A * Math.sin(u * way / 34 + phase)); };
    line(h, -lap, 1); line(q, lap, -1); d = `M${P.join('L')}Z`;
  } else if (kind === 'out' || kind === 'in') {
    const R = 10 + Math.max(...[x0, x1].flatMap(p => [y0, y1].map(r => Math.hypot(p - x, r - y)))), ring = (t, off) => { const r = Math.max(.01, kind === 'out' ? R * t - off : t <= 0 ? 900 : R * (1 - t) + off); return `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`; };
    d = ring(h, lap) + ring(q, -lap * (q > 0));
  } else { const w = (kind === 'sweep' ? 2 : -2) * Math.PI; add(x, y); for (let i = 0; i <= 24; i++) { const a = w * (q + (h - q) * i / 24); add(x + 500 * Math.sin(a), y - 500 * Math.cos(a)); } d = `M${P.join('L')}Z`; }
  return dry ? 'M-900-900H1156V1156H-900Z' + d : d;
}

const SHAPE = 'path,line,circle,rect,polyline,polygon,ellipse', bare = s => s.replace(/<svg[^>]*>|<\/svg>|<rect width="256" height="256" fill="none"\/>/g, '');
const dashes = (m, a, v) => { if (m === 'draw') { const w = ((v % 2) + 2) % 2, [p, q] = w < 1 ? [w, 1] : [0, w - 1]; return [a < 0 ? [1 - q, 1 - p] : [p, q]]; } const w = ((v % 1) + 1) % 1, p = a > 0 ? w : 1 - w, g = .42 * Math.sin(Math.PI * w); return [[0, clamp(p * 1.42 - .42)], [clamp(p * 1.42 - .42 + g), 1]]; };
const LIFT = 26, PIECE = 30, SHARE = 48, KEEP = 17, SPARE = 17.5; // mask widths in icon units: ink lifted out of the fill, ink that moves, hole a line claims (wide, because a symbol in a tile is smaller and rarely sits exactly on the outline)
const AREA = 'maskUnits="userSpaceOnUse" x="-256" y="-256" width="768" height="768"', WHITE = `<rect ${AREA} fill="#fff"/>`, CLEAR = '<path d="M-9,-9H265V265H-9Z" fill-opacity="0"/>'; // Firefox cuts masked ink to its own box and thins the outer edge; a clear, larger box keeps it whole
let uid = 0;

export class Glyph {
  constructor(host, icon, look = 'outline', adopt = false) { this.host = host; this.icon = icon; this.look = LOOKS[look]; this.level = settled(this.look); this.held = false; if (!adopt) this.rest(); }
  rest() { cancelAnimationFrame(this.raf); this.back = false; this.stage = null; this.held = false; this.level = settled(this.look); this.still(); }
  // Where the drawing lives. A subclass may keep it somewhere other than in an <svg> of its own.
  still() { this.host.innerHTML = this.look === 1 ? this.icon.fill : this.look ? this.icon.tone : this.icon.line; }
  open(art) { this.host.innerHTML = `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" style="overflow:visible">${art}</svg>`; return this.host.firstElementChild; }
  destroy() { cancelAnimationFrame(this.raf); this.stage = null; }

  mount() {
    const id = 'ag' + ++uid, { score, cut, toneOf } = this.icon, box = document.createElementNS(NS, 'svg'); box.innerHTML = bare(this.icon.under || this.icon.line); // the outline the filled art was drawn over; it only differs for other weights
    const shapes = [...box.children], ix = shapes.map((_, i) => i), on = (layer, list = ix) => list.map(i => score.some(c => c[0]?.includes(i) && c[8] !== 3 - layer)), inFill = on(2), traced = i => score.some(c => LAPS[c[1]] && c[1] !== 'turn' && c[8] !== 1 && (!c[0] || c[0].includes(i)));
    const look = (i, color, solid, width) => { const e = shapes[i].cloneNode(), dot = !e.hasAttribute('stroke'); e.removeAttribute('opacity'); for (const [k, v] of Object.entries({ fill: solid || dot ? color : 'none', stroke: color, 'stroke-width': dot ? width - 16 : width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })) e.setAttribute(k, v); e.dataset.f = i; return e.outerHTML; };
    const white = WHITE; let masks = ''; const mask = (k, s) => { masks += `<mask id="${id}${k}" ${AREA}>${s}</mask>`; return `mask="url(#${id}${k})"`; };
    // Filled art: what stays, welded ink that moves (lifted out with masks), then loops that move exactly.
    const art = cut.base === undefined ? bare(this.icon.fill) : `<path d="${cut.base}"/>`, solid = i => cut.look[i] === 's' || cut.look[i] === 'h', welded = ix.filter(i => inFill[i] && cut.look[i] !== '-'), [sx, sy, tx, ty] = cut.badge || []; let fill = art;
    const way = i => JSON.stringify(score.filter(c => c[8] !== 1 && (!c[0] || c[0].includes(i))).map(c => c.slice(1))), ways = ix.map(way), inked = ix.filter(i => !'-b'.includes(cut.look[i]));
    const still = inked.filter(i => !inFill[i]), sheet = (list, color, width, full = true) => list.map(i => look(i, color, full && solid(i), width)).join('');
    if (welded.length) fill = `<g ${mask('r', white + sheet(welded, '#000', LIFT) + sheet(still, '#fff', KEEP) + (cut.open ? `<path d="${cut.open}" fill="none" stroke="#000" stroke-width="17.5" stroke-linejoin="round"/>` + sheet(still, '#fff', KEEP, false) : ''))}>${art}</g>` + welded.map(i => { const near = inked.filter(j => ways[j] !== ways[i]); return `<g data-mf="${i}"><g ${mask('p' + i, sheet([i], '#fff', PIECE) + (near.length ? sheet(near, '#000', SPARE, cut.look[i] !== 'e') + (cut.look[i] === 'h' ? look(i, '#fff', true, 0) + sheet(near, '#000', SPARE - .5, false) + look(i, '#fff', false, 17) : look(i, '#fff', solid(i) || cut.look[i] === 'f', 17)) : ''))}>${art}</g></g>`; }).join('');
    const loop = ([d, i, depth, shared], k) => { const hole = depth % 2, w = 16.5 / (sx || 1), near = shared ? cut.own.filter(o => o[0] === d && ways[o[1]] !== ways[i]).map(o => o[1]) : []; let s = `<path d="${d}"${hole ? ' fill="#000"' : ''}/>`; if (cut.badge) s = `<g transform="scale(${1 / sx} ${1 / sy})translate(${-tx} ${-ty})">${s}</g>`; if (shared || traced(i)) s = `<g ${mask('l' + k, look(i, '#fff', !hole, near.length && sx ? w * 2.2 : SHARE) + (near.length ? near.map(j => look(j, '#000', false, sx ? w * 1.1 : w)).join('') + look(i, '#fff', false, w) : ''))}>${s}</g>`; s = `<g data-mf="${i}">${s}</g>`; return cut.badge ? `<g transform="translate(${tx} ${ty})scale(${sx} ${sy})">${s}</g>` : s; };
    const own = (cut.own || []).map((o, k) => [o[2], loop(o, k)]), at = d => own.filter(o => o[0] === d).map(o => o[1]).join('');
    for (let d = 0, deep = Math.max(-1, ...own.map(o => o[0])); d <= deep; d++) { const s = at(d); if (s) fill = d % 2 ? `<g ${mask('h' + d, white + s)}>${fill}</g>` : fill + s; } // even depths are ink, odd depths cut everything under them
    if (cut.gap) fill = `<g ${mask('g', white + cut.gap.map(([i]) => `<g data-mf="${i}">${look(i, '#000', false, 16)}</g>`).join(''))}>${fill}${cut.gap.map(([i, j]) => `<g data-mf="${j}"><g ${mask('b' + i, look(j, '#fff', true, 16))}>${look(i, this.icon.ink || 'currentColor', false, 24)}</g></g>`).join('')}</g>`; // a gap in a solid part: fill it in, cut it where the part is now
    fill = fill.replace(/<g mask="[^"]*">/g, '$&' + CLEAR);
    const svg = this.open(`<defs>${[...'kltso'].map(k => `<clipPath id="${id}${k}"><path clip-rule="evenodd"/></clipPath>`).join('')}${masks}</defs><g data-c="k"><g data-c="l"><use href="#${id}f" opacity=".2"/></g><g data-c="t"><g data-line data-tone>${bare(this.icon.tone)}</g></g><g data-c="o"><g data-line data-out>${bare(this.icon.line)}</g></g></g><g data-c="s"><g data-fill id="${id}f">${fill}</g></g>`);
    const all = s => [...svg.querySelectorAll(s)], wrap = (e, i) => { const g = document.createElementNS(NS, 'g'); g.dataset.ml = i; e.replaceWith(g); g.append(e); };
    const strokes = [...svg.querySelector('[data-out]').children], il = strokes.map((_, i) => i), inLine = on(1, il); strokes.forEach((e, i) => { e.dataset.l = i; if (inLine[i]) wrap(e, i); });
    let k = 0, j = 0; const { duo } = this.icon; all('[data-tone] *').forEach(e => { if (!e.matches(SHAPE)) return; const line = !e.hasAttribute('opacity') && !e.parentElement.hasAttribute('opacity'); if (line && !duo) return e.remove(); const o = line ? duo[j++] : toneOf[k++]; if (line && o >= 0) e.dataset.l = o; if (o >= 0 && inLine[o] && (line || !score.some(c => c[1] === 'turn' && c[2] % 360 && c[0]?.includes(o)))) wrap(e, o); }); // after half a turn a line looks as before, its shade may not
    // the outline already draws the duotone's strokes
    const part = (l, live) => live.map((m, i) => m ? all(`[data-m${l}="${i}"]`) : []);
    const traces = score.map(([g, m, , , , , , , layer]) => m === 'draw' || m === 'flow' ? (g || (il.length > ix.length ? il : ix)).flatMap(i => [layer !== 2 && `[data-l="${i}"]`, layer !== 1 && `mask:not([id$="r"]) [data-f="${i}"]`].filter(Boolean).flatMap(all)) : []); traces.flat().forEach(e => e.setAttribute('pathLength', 1));
    this.stage = { clip: [...(duo ? 'kltso' : 'klts')].map(c => [svg.querySelector(`[data-c="${c}"]`), svg.querySelector(`#${id}${c} path`), `url(#${id}${c})`]), layer: [null, all('[data-line]'), all('[data-fill]')], part: [null, part('l', inLine), part('f', inFill)], traces };
  }

  character() { const s = getComputedStyle(this.host), n = (k, v) => { const x = parseFloat(s.getPropertyValue(k)); return Number.isFinite(x) ? x : v; }; return { ms: MS / clamp(n('--ag-tempo', 1), .25, 4), force: clamp(n('--ag-force', 1), 0, 2), bounce: clamp(n('--ag-bounce', .5)) }; }
  // One number per clause, plus one for the press. An interruption keeps the old value and speed as a leftover that dies away.
  values(t) {
    const { ms, force, bounce } = this.c, loop = this.mode === 'loop', rolls = LAPS[this.icon.score[0][1]] === 1, p = loop ? t / ms % (rolls ? 1 : REST) : t / ms, k = this.slow ? 5 : 16, // a turn that comes first in the line keeps turning
      target = i => { const [, m, , , , , a, b, , , clock] = this.icon.score[i] || []; if (!m) return this.mode === 'hold' ? 1 : 0; const g = LAPS[m] ? +(force > 0) : force; return loop && rolls && LAPS[m] === 1 ? roll(t / ms) * g : this.mode === 'play' || loop ? (this.back && (m === 'draw' || m === 'flow') ? 0 : (clock || CLOCK[m])(clamp((p - a) / (b - a)), bounce) * g) : this.mode === 'hold' ? (WIND[m] || 0) * g : 0; };
    return this.left.map(([x, v], i) => target(i) + (x + (v + k * x) * t / 1000) * Math.exp(-k * t / 1000));
  }
  // Lip, duotone and solid, each on its own way from where it was to where it belongs.
  levelAt(t) {
    const e = t / 1000, route = this.icon.pour || UP, [, , , a, b] = this.mode === 'play' ? route : UP, lead = (b - a) * LEAD * this.led, ease = route[0].endsWith('sweep') ? u => step(u, 0) : smooth;
    return this.from.map((band, k) => { const late = (k === 2) === !this.back ? lead : 0, m = ease(clamp((t / this.c.ms * 100 - a - late) / (b - a - lead))), [q, h] = band.map((v, i) => clamp(v + (this.to[k][i] - v) * m + this.drift[k][i] * e * Math.exp(-14 * e))); return [Math.min(q, h), h]; });
  }
  begin(mode) {
    const n = this.icon.score.length + 1, h = .05; let now = Array.from({ length: n }, () => [0, 0]), drift = settled(0);
    if (this.stage && this.c) { const a = this.values(this.t), b = this.values(this.t + h); now = a.map((v, i) => { const lap = LAPS[this.icon.score[i]?.[1]]; return [lap ? v - lap * Math[this.going ? 'ceil' : 'round'](v / lap) : v, (b[i] - v) * 1000 / h]; }); const p = this.levelAt(this.t), q = this.levelAt(this.t + h); drift = q.map((band, k) => band.map((v, i) => (v - p[k][i]) * 1000 / h)); }
    this.slow = this.going; this.mode = mode; const now3 = this.level.map(v => shows(v) ? v : OFF), [lip, duo, solid] = now3, { look } = this, through = this.icon.pour?.[6], off = ([q, h]) => through ? [h, h] : [q, q];
    if (look === .5 && whole(solid)) now3[1] = ON; // already there, under the solid
    this.from = now3; this.to = look === 1 ? [ON, duo, ON] : [off(lip), look ? ON : off(duo), off(solid)]; this.drift = drift; this.led = +(shows(lip) || look === 1); this.moving = '' + this.from !== '' + this.to;
    this.back = mode === 'play' && look < (shows(solid) || shows(lip) ? 1 : shows(duo) ? .5 : 0); this.c = this.character(); if (!this.stage) this.mount();
    if (mode === 'play' && (this.back || this.soft)) { this.c.force *= this.back ? .5 : .7; this.c.ms *= this.back ? .75 : .8; } // leaving a look and passing over are quieter than choosing
    this.left = Array.from({ length: n }, () => [0, 0]); const start = this.values(0); this.left = now.map(([x, v], i) => [x - start[i], v]); this.t = 0;
  }
  paint(t, clock = t) {
    const S = this.stage, V = this.values(t), [lip, duo, solid] = this.level = this.levelAt(t), ph = clock / 130, over = whole(solid), bands = [solid, lip, duo, solid, duo]; this.t = t;
    // Clip only while a wave is crossing: Firefox places rectangles differently under a clip, and it costs time everywhere.
    S.clip.forEach(([g, path, url], i) => { const band = bands[i], dry = !(i % 4), on = dry ? !whole(band) : shows(band), // the outline gives way to the solid, and to a duotone with a line of its own
      part = on && (dry ? shows(band) : !whole(band)); g.style.display = on ? '' : 'none'; if (part) path.setAttribute('d', edge(this.icon.pour || UP, this.icon.box, band, ph + (i !== 1), dry)); part ? g.setAttribute('clip-path', url) : g.removeAttribute('clip-path'); });
   
    const press = matrix([0, 'pop', -7, 0, 128, 128], V[V.length - 1]);
    for (const l of [1, 2]) {
      if (l === 2 ? !shows(solid) && !shows(lip) : over) continue;
      let all = press, fade = 1; const T = S.part[l].map(() => ''), F = S.part[l].map(() => 1);
      this.icon.score.forEach((c, i) => { if (c[8] === 3 - l || c[1] === 'draw' || c[1] === 'flow') return; if (c[1] === 'blink') { const f = 1 - clamp(c[2] * V[i] / 100); c[0] ? c[0].forEach(p => { F[p] *= f; }) : fade *= f; return; } const x = matrix(c, V[i]); c[0] ? c[0].forEach(p => { T[p] += x; }) : all += x; });
      S.layer[l].forEach(g => { g.setAttribute('transform', all); g.setAttribute('opacity', fade); }); S.part[l].forEach((g, i) => g.forEach(e => { e.setAttribute('transform', T[i]); e.setAttribute('opacity', F[i]); }));
    }
    S.traces.forEach((list, i) => { if (!list.length) return; const v = V[i], whole = !v, D = dashes(this.icon.score[i][1], this.icon.score[i][2], v).filter(([a, b]) => b - a > .012); const off = D[0]?.[0] || 0, s = D.map(([a, b], k) => `${b - a} ${D[k + 1] ? D[k + 1][0] - b : 2}`).join(' '); list.forEach(e => { e.style.strokeDasharray = whole ? '' : s; e.style.strokeDashoffset = whole ? '' : -off; e.style.visibility = whole || D.length ? '' : 'hidden'; }); });
  }

  /** Perform the action. Pass a look ('outline' | 'duotone' | 'fill') to change into it on the way. soft: smaller and quicker, for a pointer passing by. */
  play(look, soft = false) { if (look !== undefined) this.look = LOOKS[look]; else if (this.going) return; this.soft = soft; this.run('play'); }
  /** Finger down: wind up and wait. */
  hold() { if (this.going) return; this.held = true; this.run('hold'); }
  /** Something is under way: go on performing, round after round. When it is over, carry on to the next place where the drawing is at rest, and stop. Only icons whose line says loop or wait do this. */
  busy(on) { const { loop } = this.icon; if (loop && (on || loop > 1) !== !!this.going) this.run(this.going ? 'drop' : 'loop'); } // a waiting sign does not stop when something else's wait is over
  get going() { return this.stage && this.mode === 'loop'; }
  /** Finger left without choosing: relax. */
  drop() { if (this.held) { this.held = false; this.run('drop'); } }
  run(mode) {
    cancelAnimationFrame(this.raf); if (calm()) return this.rest();
    if (mode === 'play') this.held = false; this.begin(mode); const s = performance.now(), end = mode === 'loop' ? 1 / 0 : mode === 'play' ? this.c.ms : Math.max(this.slow ? 1400 : 500, this.moving ? this.c.ms : 0);
    const tick = n => { const t = Math.max(0, n - s); this.paint(t, n); if (t < end) this.raf = requestAnimationFrame(tick); else if (mode !== 'hold') this.rest(); }; this.paint(0, s); this.raf = requestAnimationFrame(tick);
  }
}

// ---- One drawing takes another's place ----
// How: what th// ---- One drawing takes another's place ----
// What two drawings are to each other is read from their names and their strokes; nothing is stored about pairs.
// 1. A thing and the same thing struck out (eye, eye-slash, wifi-high, wifi-slash: the same first word): the thing stays and the slash is written across it, top left to bottom right; taken off, it goes back the way it came.
// 2. Strokes in common, a third of the smaller drawing or more (speaker-high, speaker-x): those stay and the rest is written across the same way, or goes back that way when the new drawing has less in it. With more than half of both in common the change is too small to see as a crossing, so the new drawing does its own action instead.
// 3. The same name but for left, up, right or down (caret-right, caret-down): the drawing turns, or turns over.
// 4. Strangers (play, pause): the sign turns round to show its other side.
const strokes = i => bare(i.under || i.line).split('<'), TURN = { left: 0, up: 1, right: 2, down: 3 }, struck = i => /-slash/.test(i.name), ACROSS = ['go', .67, .74]; // top left to bottom right: the way a hand writes, and the way every slash in the set is drawn
/** [how, backwards, too small to see]. how is a route for a crossing, [x, y] for turning over (-1 = that axis) or [degrees] for turning. */
export function relate(A, B) {
  const p = strokes(A), q = strokes(B), a = A.name.split('-'), b = B.name.split('-'), n = p.filter(s => q.includes(s)).length - 1, less = p.length > q.length, i = a.findIndex((w, k) => w !== b[k]), r = !a[i + 1] && !b[i + 1] && (2 - (TURN[b[i]] - TURN[a[i]] + 4) % 4) * 90; // the last word of both names, and nothing else, differs
  return struck(A) !== struck(B) && a[0] === b[0] ? [ACROSS, struck(A)] : n * 3 > Math.min(p.length, q.length) - 2 ? [ACROSS, less, n * 2 >= Math.max(p.length, q.length)] : [r ? [r] : r === 0 && TURN[a[i]] % 2 ? [1, -1] : [-1, 1]];
}
/** The drawing of `neu` takes the place of `old`'s. Both are performers: a host, an icon and destroy(). Returns the performer now in charge: `neu`, or the earlier one when this undoes a change that is still under way.
 * Two layers, each seen through one of two masks that share a single hard-edged shape: every pixel belongs to exactly one drawing, and where the drawings are alike nothing is seen to happen. */
export function change(old, neu) {
  let S = old.swap, [how, back, small] = relate(old.icon, neu.icon), { host } = neu, x = 0, v = 0, to = 0, s = 0, raf;
  if (calm()) { S?.stop(); old.destroy(); neu.rest(); return neu; }
  if (S) { const other = S.a === old ? S.b : S.a;
    if (other.icon.name === neu.icon.name && other.run) { if (S.host !== host) { host.replaceChildren(...S.host.childNodes); S.host = host; } S.go(+(other === S.b)); return other; } // back again: the same change, the other way
    S.stop(); S.a.destroy(); S.b.destroy(); old = { host: S.host, icon: old.icon, destroy() {} }; } // a third drawing: what is showing stands still and gives way as one picture
  else if (small && !old.stage) { old.destroy(); neu.play(undefined, true); return neu; }
  old.drop?.();
  const kids = [...old.host.childNodes], id = 'ag' + ++uid, layer = k => `<mask id="${id}${k}" ${AREA}>${k ? '' : WHITE}<path shape-rendering="crispEdges" fill="${k ? '#fff' : '#000'}"/></mask><g mask="url(#${id}${k ^ !!back})">${CLEAR}<g></g></g>`, svg = neu.open(layer(0) + layer(1)), g = svg.querySelectorAll('[mask]>g'), cut = svg.querySelectorAll('mask>path'), w = 11.7 / neu.character().ms, turn = !how[0].length,
    at = n => { const t = (n - s) * w; return to + (x + (v / w + x) * t) * Math.exp(-t); }, // 0 = the old drawing, 1 = the new one. It is pulled to where it should be, so turning back in the middle carries on from here at the speed it had
    stop = () => { cancelAnimationFrame(raf); old.swap = neu.swap = null; },
    go = aim => { const n = performance.now(), p = at(n); v = p - at(n - 1); x = p - aim; to = aim; s = n; cancelAnimationFrame(raf); tick(n); },
    tick = n => {
      const p = at(n), q = clamp(p), k = Math.max(.01, Math.abs(Math.cos(Math.PI * q))), d = edge(turn ? UP : how, [16, 16, 240, 240], [0, turn ? Math.round(q) : back ? 1 - q : q], 0); // a turning sign is edge-on in the middle, where one drawing hands over to the other
      cut.forEach(c => c.setAttribute('d', d)); if (turn) g.forEach((e, i) => e.setAttribute('transform', how[1] ? `translate(128 128)scale(${how[0] < 0 ? k : 1} ${how[1] < 0 ? k : 1})translate(-128 -128)` : `rotate(${how[0] * (q - i)} 128 128)`));
      if (Math.abs(p - to) > .002 || n - s < 99) return raf = requestAnimationFrame(tick);
      const [win, lose] = to ? [neu, old] : [old, neu], kids = [...win.host.childNodes]; stop(); lose.destroy(); win.host = S.host; win.stage ? S.host.replaceChildren(...kids) : win.rest();
    };
  S = neu.swap = old.swap = { a: old, b: neu, host, go, stop }; old.host = g[0]; neu.host = g[1]; g[0].append(...kids); neu.rest(); go(1); return neu;
}
