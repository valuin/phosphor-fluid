// Everything that moves. Loaded after the page: an icon is complete without it.
import { Glyph, LOOKS, NS, SHAPE, calm, clamp } from '../player.js'; import { specialise } from '../compile/cut.js'; import { art, esc, fill, WIDTH } from './art.js'; import { build, parse } from '../score.js';
export const PRESET = { calm: { tempo: .85, force: .6, bounce: 0 }, lively: { tempo: 1.1, force: 1.3, bounce: 1 } };
// The player tells dots from strokes by their own attributes, so they are written out in full while something moves.
const full = (s, width, ink) => s.replace(/<(?!g\b)(\w[^>]*?)\/>/g, (_, a) => a.includes(' stroke="none"') ? `<${a.replace(' stroke="none"', '')}/>` : `<${a} stroke="${ink}" stroke-width="${width}"${a.includes('linecap') ? '' : ' stroke-linecap="round" stroke-linejoin="round"'}/>`);
const measure = (d, weight) => { let boxes; return parts => { // only asked for when a user's clause names no pivot
  if (!boxes) { const s = document.createElementNS(NS, 'svg'); s.style.cssText = 'position:absolute;width:256px;height:256px;visibility:hidden;pointer-events:none'; s.setAttribute('viewBox', '0 0 256 256'); s.innerHTML = d[weight] || d.line; document.body.append(s);
    boxes = [...s.querySelectorAll(SHAPE)].map(e => { const M = e.transform.baseVal.consolidate()?.matrix, b = e.getBBox(), q = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => new DOMPoint(b.x + i * b.width, b.y + j * b.height).matrixTransform(M || {})); return [Math.min(...q.map(p => p.x)), Math.min(...q.map(p => p.y)), Math.max(...q.map(p => p.x)), Math.max(...q.map(p => p.y))]; }); s.remove(); }
  const b = parts ? parts.map(i => boxes[i]).filter(Boolean) : boxes; return b.length ? [0, 1, 2, 3].map(i => Math[i < 2 ? 'min' : 'max'](...b.map(p => p[i]))) : [128, 128, 128, 128]; }; };

const made = new WeakMap();
/** One icon in one outline weight, with the score to be played, as the player reads it. Icons of a kind share one, unless they bring a score or moves of their own. */
export function stage(d, weight, color, own, moves) {
  if (own || moves) return make(d, weight, color, own, moves); const key = weight + color; let all = made.get(d); if (!all) made.set(d, all = new Map()); let s = all.get(key); if (!s) { if (all.size > 8) all.clear(); all.set(key, s = make(d, weight, color)); } return s;
}
function make(d, weight, color, own, moves) {
  const ink = esc(color), line = (d[weight] || d.line), other = weight !== 'regular', to = d.map?.[weight], put = i => to ? to[i] : i, mine = typeof own === 'function' ? own(parse(d.score)) : own, count = (d.line.match(/<(?!g\b)\w/g) || []).length;
  const score = (s, w) => build(Array.isArray(s) ? s : parse(s), { boxOf: measure(d, w), ink: d.box, moves }), { score: base, pour } = score(mine ?? d.score, 'regular'), alt = mine === undefined && d.alt?.[weight];
  if (base.some(c => c[0]?.some(i => i >= count))) throw Error(`This icon has parts 0 to ${count - 1}`);
  const only = (s, l) => s.filter(c => c[8] !== 3 - l).map(c => Object.assign([...c], { 8: l })), moved = other && (alt ? score(alt, weight).score : base.map(c => [c[0] && c[0].map(put).filter(i => i >= 0), ...c.slice(1)]).filter(c => !c[0] || c[0].length));
  const loops = typeof d.fill === 'string' ? [] : d.fill.map(([p, f = 0, by = [], has = [], inside = []]) => ({ d: p, hole: f & 1, thin: f & 2, redrawn: f & 4, lost: f & 8 ? 1 : 0, by, has, in: inside }));
  return { ink, line: full(line, WIDTH[weight], ink), under: other ? full(d.line, 16, ink) : '', tone: d.tone + full(d.duo || d.line, 16, ink), duo: d.duo ? d.duoOf.map(i => i < 0 ? -1 : put(i)) : other ? Array.from({ length: count }, (_, i) => put(i)) : undefined, fill: fill(d, ink), box: d.box, pour, score: other ? [...only(moved, 1), ...only(base, 2)] : base,
    toneOf: (d.toneOf || []).map(i => i < 0 ? -1 : put(i)), cut: specialise({ loops, look: [...d.look], gap: d.gap || {}, open: d.open, badge: d.badge }, base) };
}

export class Player extends Glyph {
  constructor(live) { super(live.g, null, live.weight, true); this.live = live; this.root = live.g.ownerSVGElement; }
  rest() { this.look = LOOKS[this.live.weight] || 0; super.rest(); this.seeking = false; this.root.style.overflow = this.kept ?? ''; this.over?.(true); this.over = null; }
  loose() { this.kept ??= this.root.style.overflow; this.root.style.overflow = 'visible'; }
  art() { const l = this.live; return art(l.d, l.weight, l.ink); }
  open(inner) { this.loose(); this.host.drawn = ''; this.host.innerHTML = inner; return this.host; }
  cast(l) {
    this.loose(); const { host, look, icon: { duo, toneOf } } = this, line = host.lastElementChild, lines = [], put = (list, i, e) => i >= 0 && (list[i] ??= []).push(e); if (l === 1) [...line.children].forEach((e, j) => put(lines, look && duo ? duo[j] : j, e));
    const parts = Array.from(lines, l => [...l || []]); let k = 0; if (look === .5) for (const e of host.querySelectorAll(SHAPE)) if (!line.contains(e)) { const o = toneOf[k++]; if (!this.shaded(o)) put(parts, o, e); }
    return { all: host, lines, parts: Array.from(parts, p => p || []) };
  }
  character() { const m = this.live.p.motion, c = super.character(), o = PRESET[m] || m || {}; if (o.tempo) c.ms = 900 / clamp(o.tempo, .25, 4); c.force = o.force ?? c.force; c.bounce = o.bounce ?? c.bounce; return c; }
  /** Take the outline weight and the score from the props; only what changed is made again. */
  dress(weight) {
    const { d, ink, p } = this.live, key = weight + ink; if (this.icon && this.key === key && this.was === p.score && this.moves === p.moves) return;
    try { this.icon = stage(d, weight, ink, p.score || undefined, p.moves); } catch (e) { console.error(`${d.name}: ${e.message}. Playing its own score.`); this.icon = stage(d, weight, ink); }
    this.key = key; this.was = p.score; this.moves = p.moves; this.destroy();
  }
  /** Stand at one moment of the action, 0 to 1. */
  seek(at) { if (!(at > 0 && at < 1) || calm()) return this.rest(); if (!this.playing || !this.seeking) { this.soft = false; this.begin('play', true); this.stop(); this.seeking = true; } this.paint(at * this.c.ms, 0); }
}
