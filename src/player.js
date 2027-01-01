// Plays one icon. At rest the host holds the official SVG and nothing else; a stage exists only while something moves.
// icon = { line, tone, fill: svg strings, score, toneOf, cut, box: extent of the ink, duo?: for a duotone with a line of its own, the outline part behind each of its strokes (-1 none), pour?: route of the fill } as written by tools/build.mjs. Clause: [parts|null, move, a, b, pivotX, pivotY, from, to, layer?, transform?, clock?]; the last two are a move of the user's own
// Character is inherited CSS: --fluid-tempo (speed), --fluid-force (size), --fluid-bounce (0 firm .. 1 springy).
import { Swap, shown } from './become.js'; import { LENGTH, calm, pace } from './time.js';
export const NS = 'http://www.w3.org/2000/svg';
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = t => t * t * (3 - 2 * t);
export const LOOKS = { duotone: .5, fill: 1 };

// Clocks: progress 0..1 and bounce in, one number out. All start and end still.
export const step = (u, b) => { if (u <= 0) return 0; if (u >= 1) return 1; const d = 7 - 2.2 * b, w = 11 * b + .001; return 1 - (1 - u * u) * Math.exp(-d * u) * (Math.cos(w * u) + d / w * Math.sin(w * u)); };
const trip = (u, b, at = .42) => step(u / at, b * .6) - step((u - at) / (1 - at), b);
const ring = (u, n) => Math.sin(2 * Math.PI * n * u) * smooth(clamp(u / .16)) * (1 - u) ** 2 * 1.45;
const hit = (u, b) => (u < .5 ? -.32 * Math.sin(2 * Math.PI * u) ** 2 : 0) * (1 - step((u - .26) / .24, 0)) + step((u - .26) / .24, b * .4) - step((u - .52) / .48, b);
const quick = (u, b) => trip(u, b, .3);
export const CLOCK = {
  swing: (u, b) => ring(u, 1.5 + b * 1.5), lean: (u, b) => ring(u, 1.2 + b), shake: (u, b) => ring(u, 4 + b),
  tilt: trip, slide: trip, stretch: trip, dip: trip, pinch: trip, pop: quick, squash: quick, blink: u => trip(u, 0, .35),
  strike: hit, jab: hit, turn: (u, b) => step(u, b * .6), flow: u => smooth(u), draw: u => u < .3 ? smooth(u / .3) : 1 + smooth((u - .3) / .7),
};
const ENTER = u => 1 + smooth(u); // draw for an icon that was not there: nothing to erase, so it starts at the empty line
// draw runs 0..2 and turn/flow run 0..1; both ends look the same, so a leftover is measured to the nearest end.
const LAPS = { draw: 2, turn: 1, flow: 1 }, SCALE = { pop: [60, 1], dip: [95, 0, -1], squash: [40, .7, -1], pinch: [85, -1, .18] }, WIND = { swing: -.3, tilt: -.16, strike: -.2, lean: -.4, slide: -.16, jab: -.2, stretch: -.16, turn: -.04 };

function matrix([, m, a, b, x, y, , , , own], v) {
  if (!v) return '';
  if (own) return own(v, { amount: a, across: b, at: [x, y] });
  const at = s => `translate(${x} ${y})${s}translate(${-x} ${-y})`, amount = a * v;
  if (m === 'swing' || m === 'tilt' || m === 'strike' || m === 'turn') return `rotate(${amount} ${x} ${y})`;
  if (m === 'slide' || m === 'jab' || m === 'shake') return `translate(${amount} ${b * v})`;
  if (m === 'lean') return at(`skewX(${-amount})`);
  if (m === 'stretch') return at(`translate(${amount / 2} ${b * v / 2})scale(${1 + Math.abs(a) * v / 40} ${1 + Math.abs(b) * v / 40})`);
  if (!Object.hasOwn(SCALE, m)) return '';
  // Maximum movement in percent and the effect on each axis. A single axis means uniform scale.
  const [limit, horizontal, vertical] = SCALE[m], k = clamp(amount, -limit, limit) / 100;
  return at(`scale(${1 + horizontal * k}${vertical === undefined ? '' : ' ' + (1 + vertical * k)})`);
}
// How the fill crosses the icon. pour = [route, x, y, from, to, wet, through]: 'go' travels along the direction x,y; 'out' grows from the point x,y, 'in' closes on it;
// 'sweep' runs round it clockwise, 'unsweep' the other way. wet: a liquid edge. through: on the way back the fill leaves the way it was going instead of retreating.
// A fill is a band [tail, head] along that route, each 0..1. A pale lip of the filled drawing runs LEAD ahead of the solid.
export const UP = ['go', 0, -1, 4, 58], LEAD = .25, OFF = [0, 0], ON = [0, 1], shows = ([a, b]) => b - a > .001, whole = ([a, b]) => a <= 0 && b >= 1;
export const settled = look => [look === 1 ? ON : OFF, look === .5 ? ON : OFF, look === 1 ? ON : OFF]; // lip, duotone, solid
export function edge([kind, x, y, , , wet], [x0, y0, x1, y1], [q, h], phase, dry) {
  const lap = dry && Math.max(1.5, +dry), P = [], add = (a, b) => P.push(`${a.toFixed(1)} ${b.toFixed(1)}`); let d;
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

export const SHAPE = 'path,line,circle,rect,polyline,polygon,ellipse', bare = s => s.replace(/<svg[^>]*>|<\/svg>|<rect width="256" height="256" fill="none"\/>/g, '');
const dashes = (m, a, v) => { if (m === 'draw') { const w = ((v % 2) + 2) % 2, [p, q] = w < 1 ? [w, 1] : [0, w - 1]; return [a < 0 ? [1 - q, 1 - p] : [p, q]]; } const w = ((v % 1) + 1) % 1, p = a > 0 ? w : 1 - w, g = .42 * Math.sin(Math.PI * w); return [[0, clamp(p * 1.42 - .42)], [clamp(p * 1.42 - .42 + g), 1]]; };
/** How a line is dashed at one moment of a draw or flow: pattern, offset, visibility, and how many pieces show (-1: all of it). */
const dash = ([, m, a], v) => { if (!v) return [null, 0, '', -1]; const D = dashes(m, a, v).filter(([a, b]) => b - a > .012), [p, q] = D; return p ? [q ? [p[1] - p[0], q[0] - p[1], q[1] - q[0], 2] : [p[1] - p[0], 2, 0, 2], -p[0], '', D.length] : [null, 0, 'hidden', 0]; };
const ink = (list, [d, off, seen]) => list.forEach(({ style }) => { style.strokeDasharray = d?.join(' ') ?? ''; style.strokeDashoffset = d ? off : ''; style.visibility = seen; });
const LIFT = 26, PIECE = 30, SHARE = 48, KEEP = 17, SPARE = 17.5; // mask widths in icon units: ink lifted out of the fill, ink that moves, hole a line claims (wide, because a symbol in a tile is smaller and rarely sits exactly on the outline)
let uid = 0;
const traced = c => c[1] === 'draw' || c[1] === 'flow', PRESS = [null, 'pop', -7, 0, 128, 128];
// Icons at work take their steps in one frame. Styles are read when an icon is asked to move and the page is written here, so starting many costs one restyle.
const work = new Set(); let raf;
/** One more, or one less, that takes its steps with them: { step(now), rest() }. */
export const join = (o, on = true) => { if (!on) return work.delete(o); work.add(o); raf ||= requestAnimationFrame(frame); };
const frame = n => { raf = 0; for (const g of [...work]) try { g.step(n); } catch (e) { g.rest(); reportError(e); } if (work.size) raf ||= requestAnimationFrame(frame); };
/** Write only the parts of a pose that changed. */
const put = (e, transform, opacity) => { const was = e.was ??= { transform: '', opacity: 1 }; if (transform !== was.transform) e.setAttribute('transform', was.transform = transform); if (opacity !== was.opacity) e.setAttribute('opacity', was.opacity = opacity); };

export class Glyph {
  constructor(host, icon, look = 'outline', adopt = false) { this.host = host; this.icon = icon; this.look = LOOKS[look] || 0; this.level = settled(this.look); this.held = false; if (!adopt) this.rest(); }
  rest() { this.destroy(); this.swap = this.loop = this.held = false; this.level = settled(this.look); this.still(); }
  // Where the drawing lives. A subclass may keep it somewhere other than in an <svg> of its own.
  art() { return this.look === 1 ? this.icon.fill : this.look ? this.icon.tone : this.icon.line; }
  still() { const { host } = this, art = this.art(); if (host.drawn !== art) { host.innerHTML = host.drawn = art; return; } const svg = host.firstElementChild, all = svg?.lastElementChild; if (all?.all) { all.replaceWith(...all.children); svg.removeAttribute('style'); } }
  open(art) { const { host } = this; host.drawn = ''; host.innerHTML = `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" style="overflow:visible">${art}</svg>`; return host.firstElementChild; }
  destroy() { work.delete(this); this.halt(); this.stage = null; this.playing = false; }
  /** Leave the drawing as it is; someone else says which moment it shows. */
  stop() { work.delete(this); this.fresh = false; }
  halt() {
    if (!this.slid) return; for (const e of this.slid.touched) { if (e.own === undefined) e.removeAttribute('opacity'); else e.setAttribute('opacity', e.own); e.removeAttribute('transform'); if (e.hasAttribute('pathLength')) { e.removeAttribute('pathLength'); e.removeAttribute('style'); } e.was = e.own = undefined; } this.slid = null;
  }

  /** Take the drawing apart, but only the layers this action shows: 1 the filled drawing, 2 the shade, 4 the line. */
  mount() {
    const id = 'ag' + ++uid, has = this.need, { score, toneOf, duo } = this.icon, on = (layer, list) => list.map(i => score.some(c => c[0]?.includes(i) && c[8] !== 3 - layer)), [filled, masks, inFill] = has & 1 ? this.ink(id, on) : ['', '', []];
    const back = !(has & 4) ? '' : `<g data-c="k">${has & 1 ? `<g data-c="l"><use href="#${id}f" opacity=".2"/></g>` : ''}${has & 2 ? `<g data-c="t"><g data-line data-tone>${bare(this.icon.tone)}</g></g>` : ''}<g data-c="o"><g data-line data-out>${bare(this.icon.line)}</g></g></g>`;
    const svg = this.open(`<defs>${[...'kltso'].map(k => `<clipPath id="${id}${k}"><path clip-rule="evenodd"/></clipPath>`).join('')}${masks}</defs>${back}${has & 1 ? `<g data-c="s"><g data-fill id="${id}f">${filled}</g></g>` : ''}`), all = s => [...svg.querySelectorAll(s)];
    const strokes = [...svg.querySelector('[data-out]')?.children || []], inLine = on(1, strokes.map((_, i) => i)), wrap = (e, i) => { const g = document.createElementNS(NS, 'g'); g.dataset.ml = i; e.replaceWith(g); g.append(e); }; strokes.forEach((e, i) => { e.dataset.l = i; if (inLine[i]) wrap(e, i); });
    let k = 0, j = 0; all('[data-tone] *').forEach(e => { if (!e.matches(SHAPE)) return; const line = !e.hasAttribute('opacity') && !e.parentElement.hasAttribute('opacity'); if (line && !duo) return e.remove(); const o = line ? duo[j++] : toneOf[k++]; if (line && o >= 0) e.dataset.l = o; if (o >= 0 && inLine[o] && (line || !this.shaded(o))) wrap(e, o); });
    // the outline already draws the duotone's strokes
    const part = (l, live) => live.map((m, i) => m ? all(`[data-m${l}="${i}"]`) : []), traces = score.map(c => traced(c) ? all([c[8] !== 2 && '[data-l', c[8] !== 1 && 'mask:not([id$="r"]) [data-f'].filter(Boolean).flatMap(s => c[0] ? c[0].map(i => `${s}="${i}"]`) : s + ']').join()) : []); traces.flat().forEach(e => e.setAttribute('pathLength', 1));
    this.stage = { has, clip: [...(duo ? 'kltso' : 'klts')].map(c => [svg.querySelector(`[data-c="${c}"]`), svg.querySelector(`#${id}${c} path`), `url(#${id}${c})`]), layer: [null, all('[data-line]'), all('[data-fill]')], part: [null, part('l', inLine), part('f', inFill)], own: this.strays() && svg.querySelector('[data-tone]'), traces, outer: traces.flat().length ? all('mask').filter(m => m.querySelector('[mask]')) : [] };
  }
  /** The filled drawing in parts that can move, the masks they are cut with, and which parts those are. */
  ink(id, on) {
    const { score, cut } = this.icon, box = document.createElementNS(NS, 'svg'); box.innerHTML = bare(this.icon.under || this.icon.line); // the outline the filled art was drawn over; it only differs for other weights
    const shapes = [...box.children], ix = shapes.map((_, i) => i), inFill = on(2, ix), trace = i => score.some(c => traced(c) && c[8] !== 1 && (!c[0] || c[0].includes(i)));
    const look = (i, color, solid, width) => { const e = shapes[i].cloneNode(), dot = !e.hasAttribute('stroke'); e.removeAttribute('opacity'); for (const [k, v] of Object.entries({ fill: solid || dot ? color : 'none', stroke: color, 'stroke-width': dot ? width - 16 : width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })) e.setAttribute(k, v); e.dataset.f = i; return e.outerHTML; };
    const area = 'x="-256" y="-256" width="768" height="768"', white = `<rect ${area} fill="#fff"/>`; let masks = ''; const mask = (k, s) => { masks += `<mask id="${id}${k}" maskUnits="userSpaceOnUse" ${area}>${s}</mask>`; return `mask="url(#${id}${k})"`; };
    // Filled art: what stays, welded ink that moves (lifted out with masks), then loops that move exactly.
    const art = cut.base === undefined ? bare(this.icon.fill) : `<path d="${cut.base}"/>`, solid = i => cut.look[i] === 's' || cut.look[i] === 'h', welded = ix.filter(i => inFill[i] && cut.look[i] !== '-'), [sx, sy, tx, ty] = cut.badge || []; let fill = art;
    const way = i => JSON.stringify(score.filter(c => c[8] !== 1 && (!c[0] || c[0].includes(i))).map(c => c.slice(1))), ways = ix.map(way), inked = ix.filter(i => !'-b'.includes(cut.look[i]));
    const still = inked.filter(i => !inFill[i]), sheet = (list, color, width, full = true) => list.map(i => look(i, color, full && solid(i), width)).join('');
    if (welded.length) fill = `<g ${mask('r', white + sheet(welded, '#000', LIFT) + sheet(still, '#fff', KEEP) + (cut.open ? `<path d="${cut.open}" fill="none" stroke="#000" stroke-width="17.5" stroke-linejoin="round"/>` + sheet(still, '#fff', KEEP, false) : ''))}>${art}</g>` + welded.map(i => { const near = inked.filter(j => ways[j] !== ways[i]); return `<g data-mf="${i}"><g ${mask('p' + i, sheet([i], '#fff', PIECE) + (near.length ? sheet(near, '#000', SPARE, cut.look[i] !== 'e') + (cut.look[i] === 'h' ? look(i, '#fff', true, 0) + sheet(near, '#000', SPARE - .5, false) + look(i, '#fff', false, 17) : look(i, '#fff', solid(i) || cut.look[i] === 'f', 17)) : ''))}>${art}</g></g>`; }).join('');
    const layers = [];
    cut.own?.forEach(([d, i, depth, shared], k) => { const hole = depth % 2, w = 16.5 / (sx || 1), near = shared ? cut.own.filter(o => o[0] === d && ways[o[1]] !== ways[i]).map(o => o[1]) : []; let s = `<path d="${d}"${hole ? ' fill="#000"' : ''}/>`; if (cut.badge) s = `<g transform="scale(${1 / sx} ${1 / sy})translate(${-tx} ${-ty})">${s}</g>`; if (shared || trace(i)) s = `<g ${mask('l' + k, look(i, '#fff', !hole, near.length && sx ? w * 2.2 : SHARE) + (near.length ? near.map(j => look(j, '#000', false, sx ? w * 1.1 : w)).join('') + look(i, '#fff', false, w) : ''))}>${s}</g>`; s = `<g data-mf="${i}">${s}</g>`;
      layers[depth] = (layers[depth] || '') + (cut.badge ? `<g transform="translate(${tx} ${ty})scale(${sx} ${sy})">${s}</g>` : s); });
    layers.forEach((s, d) => { fill = d % 2 ? `<g ${mask('h' + d, white + s)}>${fill}</g>` : fill + s; }); // even depths are ink, odd depths cut everything under them
    if (cut.gap) fill = `<g ${mask('g', white + cut.gap.map(([i]) => `<g data-mf="${i}">${look(i, '#000', false, 16)}</g>`).join(''))}>${fill}${cut.gap.map(([i, j]) => `<g data-mf="${j}"><g ${mask('b' + i, look(j, '#fff', true, 16))}>${look(i, this.icon.ink || 'currentColor', false, 24)}</g></g>`).join('')}</g>`; // a gap in a solid part: fill it in, cut it where the part is now
    fill = fill.replace(/<g mask="[^"]*">/g, '$&<path d="M-9,-9H265V265H-9Z" fill-opacity="0"/>'); // Firefox also cuts masked ink to its own box and thins the outer edge; a clear, larger box keeps it whole
    return [fill, masks, inFill];
  }

  character() { const s = getComputedStyle(this.host), n = (k, v) => { const x = parseFloat(s.getPropertyValue(k)); return Number.isFinite(x) ? x : v; }; return { ms: pace(n('--fluid-tempo', 1)), force: clamp(n('--fluid-force', 1), 0, 2), bounce: clamp(n('--fluid-bounce', .5)) }; }
  // One number per clause, plus one for the press. An interruption keeps the old value and speed as a leftover that dies away.
  values(t) {
    const { act } = this, { ms, force, bounce } = act?.c || this.c, p = act && (act.at + t) / ms, target = i => { const [, m, , , , , a, b, , , clock] = this.icon.score[i] || []; if (!m) return this.mode === 'hold' ? 1 : 0; const g = LAPS[m] ? +(force > 0) : force; return act ? (act.back && (m === 'draw' || m === 'flow') ? 0 : this.loop && m === 'turn' && b - a > .8 ? p : (clock || (act.enter && m === 'draw' ? ENTER : CLOCK[m]))(clamp((p - a) / (b - a)), bounce) * g) : this.mode === 'hold' ? (WIND[m] || 0) * g : 0; };
    return this.left.map(([x, v], i) => target(i) + (x + (v + 16 * x) * t / 1000) * Math.exp(-16 * t / 1000));
  }
  // Lip, duotone and solid, each on its own way from where it was to where it belongs.
  levelAt(t) {
    const { from, to, drift, led, back, ms, skip, at } = this.flow, e = (at + t) / 1000, route = this.icon.pour || UP, [, , , a, b] = route, lead = (b - a) * LEAD * led, ease = route[0].endsWith('sweep') ? u => step(u, 0) : smooth;
    return from.map((band, k) => { const late = (k === 2) === !back ? lead : 0, m = ease(clamp(((skip + at + t) / ms * 100 - a - late) / (b - a - lead))), [q, h] = band.map((v, i) => clamp(v + (to[k][i] - v) * m + drift[k][i] * e * Math.exp(-14 * e))); return [Math.min(q, h), h]; });
  }
  // The movement (act) and the change of look (flow) each keep their own clock; at = how long it had been under way when this mode began, end = how long it takes. What is under way goes on: a press or another pointer passing by does not start it over. anew: start both over. enter: the icon has only just appeared, so what it draws was not there before.
  begin(mode, anew, enter) {
    const n = this.icon.score.length + 1, h = .05, gone = this.t, goes = o => !anew && this.playing && o && o.at + gone < o.end, act = goes(this.act) && this.act, flow = this.moving && goes(this.flow) && this.flow.look === this.look && this.flow; let now = Array.from({ length: n }, () => [0, 0]), drift = settled(0);
    if (this.playing) { const a = this.values(this.t), b = this.values(this.t + h); now = a.map((v, i) => [v, (b[i] - v) * 1000 / h]); const p = this.levelAt(this.t), q = this.levelAt(this.t + h); drift = q.map((band, k) => band.map((v, i) => (v - p[k][i]) * 1000 / h)); }
    this.mode = mode; this.loop = this.wait; const now3 = this.level.map(v => shows(v) ? v : OFF), [lip, duo, solid] = now3, { look } = this, through = this.icon.pour?.[6], off = ([q, h]) => through ? [h, h] : [q, q];
    if (look === .5 && whole(solid)) now3[1] = ON; // already there, under the solid
    const back = mode === 'play' && look < (shows(solid) || shows(lip) ? 1 : shows(duo) ? .5 : 0), to = look === 1 ? [ON, duo, ON] : [off(lip), look ? ON : off(duo), off(solid)]; this.c = this.character(); this.playing = this.fresh = true;
    if (mode === 'play' && (back || this.soft)) { this.c.force *= back ? .5 : .7; this.c.ms *= back ? .75 : .8; } // leaving a look and passing over are quieter than choosing
    const skip = act ? Math.min((act.at + gone) / act.end, (this.icon.pour || UP)[3] / 100) * this.c.ms : 0; // a fill joins a movement where it is, and does not wait for a moment that has gone by
    this.flow = flow ? { ...flow, at: flow.at + gone } : { from: now3, to, drift, led: +(shows(lip) || look === 1), back, look, ms: this.c.ms, skip, at: 0, end: this.c.ms - skip }; if (flow) ({ drift } = flow); this.moving = !!flow || '' + now3 !== '' + to;
    this.act = act ? { ...act, at: act.at + gone } : mode === 'play' ? { c: this.c, back, enter, at: 0, end: this.c.ms } : null;
    const any = i => shows(this.flow.from[i]) || shows(this.flow.to[i]) || drift[i].some(Boolean); this.steady = !this.moving && !drift.flat().some(Boolean); this.need = (any(0) || any(2)) | any(1) << 1 | !(this.steady && look === 1) << 2;
    this.left = Array.from({ length: n }, () => [0, 0]); const start = this.values(0), next = this.values(h); this.left = now.map(([x, v], i) => { if (enter && this.icon.score[i]?.[1] === 'draw') return [0, 0]; const d = x - start[i], lap = LAPS[this.icon.score[i]?.[1]]; return [lap ? d - lap * Math.round(d / lap) : d, v - (next[i] - start[i]) * 1000 / h]; }); this.t = 0;
  }
  /** Where everything in one layer stands: the whole and how much of it shows, then the same for each part. Without n, just the whole. */
  pose(V, l, n) {
    let all = matrix(PRESS, V[V.length - 1]), fade = 1; const T = Array(n ?? 0).fill(''), F = Array(n ?? 0).fill(1);
    this.icon.score.forEach((c, i) => { if (c[8] === 3 - l || traced(c) || c[0] && n === undefined) return; if (c[1] === 'blink') { const f = 1 - clamp(c[2] * V[i] / 100); c[0] ? c[0].forEach(p => { F[p] *= f; }) : fade *= f; return; } const x = matrix(c, V[i]); c[0] ? c[0].forEach(p => { T[p] += x; }) : all += x; });
    return [all, fade, T, F];
  }
  paint(t, clock = t) {
    if (!this.stage || this.need & ~this.stage.has) this.mount(); this.halt();
    const S = this.stage, V = this.values(t), [lip, duo, solid] = this.level = this.levelAt(t), ph = clock / 130, over = whole(solid), bands = [solid, lip, duo, solid, duo]; this.t = t;
    // Clip only while a wave is crossing: Firefox places rectangles differently under a clip, and it costs time everywhere.
    S.clip.forEach(([g, path, url], i) => { if (!g) return; const band = bands[i], dry = !(i % 4), on = dry ? !whole(band) : shows(band), // the outline gives way to the solid, and to a duotone with a line of its own
      part = on && (dry ? shows(band) : !whole(band)); if (g.on !== on) g.style.display = (g.on = on) ? '' : 'none'; if (part) path.setAttribute('d', edge(this.icon.pour || UP, this.icon.box, band, ph + (i !== 1), dry)); if (!g.cut !== !part) (g.cut = part) ? g.setAttribute('clip-path', url) : g.removeAttribute('clip-path'); });
    for (const l of [1, 2]) {
      if (l === 2 ? !shows(solid) && !shows(lip) : over) continue;
      const [all, fade, T, F] = this.pose(V, l, S.part[l].length); S.layer[l].forEach(g => put(g, all, fade));
      if (l === 1 && S.own) { const [x, f] = this.pose(V, 2); put(S.own, x, f); } // a duotone with a stroke the outline does not have, and no word on the whole outline: it goes the way the filled drawing goes
      S.part[l].forEach((g, i) => g.forEach(e => put(e, T[i], F[i])));
    }
    S.traces.forEach((list, i) => { if (list.length) ink(list, dash(this.icon.score[i], V[i])); });
    S.outer.forEach(m => m.setAttribute('x', (S.odd = !S.odd) ? -257 : -256)); // Chrome does not redraw a mask when a line in a mask inside it changes, so the outer one has to change too
  }
  /** A duotone with a stroke the outline does not have, and no word on the whole outline. */
  strays() { return this.icon.duo?.includes(-1) && !this.icon.score.some(c => !c[0] && c[8] !== 2); }
  /** After half a turn a line looks as before, its shade may not. */
  shaded(o) { return this.icon.score.some(c => c[1] === 'turn' && c[2] % 360 && c[0]?.includes(o)); }

  /** While the look stays as it is, the drawing at rest can do the whole action: nothing is taken apart and nothing has to be put together again. */
  glide() {
    const { icon, look } = this, l = look === 1 ? 2 : 1; this.halt(); if (!this.steady || look === .5 && this.strays() || l === 2 && icon.score.some(c => c[8] !== 1 && (c[0] || traced(c)))) return;
    this.stage = null; this.still(); const { all, parts, lines } = this.cast(l); if (!parts.flat().some(e => e.hasAttribute('transform'))) this.slid = { l, all, parts, lines, touched: new Set() };
  }
  slide(t) {
    const { l, all, parts, lines, touched } = this.slid, V = this.values(t), [T, F, P, Q] = this.pose(V, l, parts.length); this.t = t;
    const set = (e, x, f) => { if (!touched.has(e)) { touched.add(e); if (e.hasAttribute('opacity')) e.own = +e.getAttribute('opacity'); } put(e, x, f * (e.own ?? 1)); };
    set(all, T, F); parts.forEach((p, i) => { if (P[i] || Q[i] !== 1 || p[0]?.was) p.forEach(e => set(e, P[i], Q[i])); });
    this.icon.score.forEach((c, i) => { if (traced(c) && c[8] !== 3 - l) (c[0] || lines.keys()).forEach(k => { if (!lines[k]) return; for (const e of lines[k]) if (!touched.has(e) || !e.hasAttribute('pathLength')) { touched.add(e); e.setAttribute('pathLength', 1); } ink(lines[k], dash(c, V[i])); }); });
  }
  /** The whole and the parts of the drawing at rest. */
  cast(l) {
    const svg = this.host.firstElementChild; let all = svg.lastElementChild; if (!all.all) { all = document.createElementNS(NS, 'g'); all.all = true; all.append(...svg.children); svg.append(all); svg.setAttribute('style', 'overflow:visible'); }
    const lines = l === 2 || this.look ? [] : [...all.children].filter(e => !e.matches('rect[width="256"]')).map(e => [e]); return { all, lines, parts: lines };
  }

  /** Perform the action. Pass a look ('outline' | 'duotone' | 'fill') to change into it on the way. soft: smaller and quicker, for a pointer passing by. enter: the icon has only just appeared. */
  play(look, soft = false, enter = false) { if (look !== undefined) this.look = LOOKS[look] || 0; this.soft = soft; this.run('play', enter); }
  /** Go round until told to stop; the round under way is finished first. */
  busy(on) { this.wait = on; if (on && !this.loop) this.run('play', this.soft = false); }
  /** Finger down: wind up and wait. */
  hold() { this.held = true; this.run('hold'); }
  /** Finger left without choosing: relax. */
  drop() { if (this.held) { this.held = false; this.run('drop'); } }
  run(mode, enter = false) {
    if (this.swap) return (!work.has(this) || mode === 'play' && this.swap.look !== this.look) && this.become(this.icon); /* not at work: another outline weight or score came in the middle */ if (calm()) return this.rest();
    if (mode === 'play') this.held = false; this.begin(mode, enter, enter); const { act, flow } = this; this.go(Math.max(act ? act.end - act.at : 0, this.moving ? flow.end - flow.at : 0, act && !act.at ? 0 : 500)); // a leftover needs half a second to die away
    if (enter) this.step(this.start); // the page may be painted before the next frame, and must not show the finished line
  }
  go(ms) { this.start = performance.now(); this.end = ms; join(this); }
  step(n) {
    const t = Math.max(0, n - this.start); if (this.swap) { if (t < this.end) return this.swap.paint(t / this.end); this.rest(); return this.wait && this.run('play'); }
    if (this.fresh && !(this.fresh = false)) this.glide();
    this.slid ? this.slide(t) : this.paint(t, n); if (t >= this.end) this.settle();
  }
  settle() { if (this.loop) this.run(this.wait ? 'play' : 'drop'); else if (this.mode === 'hold') work.delete(this); else this.rest(); }
  /** Another icon takes this place. from: the player that held it, at rest or in the middle of anything. */
  become(icon, from = this) {
    if (from.playing && !from.swap && !from.stage) from.paint(from.t); // hand over a drawing taken apart
    const was = shown(from); this.icon = icon; this.rest(); if (calm() || !this.host.getClientRects().length) return;
    this.c = this.character(); this.swap = new Swap(this, was); this.swap.paint(0); this.go(this.c.ms * LENGTH);
  }
}
