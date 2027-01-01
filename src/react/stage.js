// Everything that moves. Loaded after the page: an icon is complete without it.
import { Glyph, LOOKS, NS, SHAPE, join, settled } from '../player.js'; import { LENGTH, calm, manner, pace } from '../time.js'; import { specialise } from '../compile/cut.js'; import { art, count, esc, fill, full, WIDTH } from './art.js'; import { build, parse } from '../score.js';
export { PRESET } from '../time.js';
const measure = (d, weight) => { let boxes; return parts => { // only asked for when a clause names no pivot, or a drawing does not say how far it reaches
  if (!boxes) { const s = document.createElementNS(NS, 'svg'); s.style.cssText = 'position:absolute;width:256px;height:256px;visibility:hidden;pointer-events:none'; s.setAttribute('viewBox', '0 0 256 256'); s.innerHTML = d[weight] || d.line; document.body.append(s);
    boxes = [...s.querySelectorAll(SHAPE)].map(e => { const M = e.transform.baseVal.consolidate()?.matrix, b = e.getBBox(), q = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => new DOMPoint(b.x + i * b.width, b.y + j * b.height).matrixTransform(M || {})); return [Math.min(...q.map(p => p.x)), Math.min(...q.map(p => p.y)), Math.max(...q.map(p => p.x)), Math.max(...q.map(p => p.y))]; }); s.remove(); }
  const b = parts ? parts.map(i => boxes[i]).filter(Boolean) : boxes; return b.length ? [0, 1, 2, 3].map(i => Math[i < 2 ? 'min' : 'max'](...b.map(p => p[i]))) : [128, 128, 128, 128]; }; };

const made = new WeakMap();
/** One icon in one outline weight, with the score to be played, as the player reads it. Icons of a kind share one, unless they bring a score or moves of their own. */
export function stage(d, weight, color, own, moves) {
  if (own || moves) return make(d, weight, color, own, moves); const key = weight + color; let all = made.get(d); if (!all) made.set(d, all = new Map()); let s = all.get(key); if (!s) { if (all.size > 8) all.clear(); all.set(key, s = make(d, weight, color)); } return s;
}
function make(d, weight, color, own, moves) {
  const ink = esc(color), line = (d[weight] || d.line), other = weight !== 'regular', to = d.map?.[weight], put = i => to ? to[i] : i, mine = typeof own === 'function' ? own(parse(d.score)) : own, parts = count(d.line), box = d.box ?? measure(d, 'regular')(null).map((v, i) => i < 2 ? v - 8 : v + 8); // half a line further
  const score = (s, w) => build(Array.isArray(s) ? s : parse(s), { boxOf: measure(d, w), ink: box, moves }), { score: base, pour } = score(mine ?? d.score, 'regular'), alt = mine === undefined && d.alt?.[weight];
  if (base.some(c => c[0]?.some(i => i >= parts))) throw Error(`This icon has parts 0 to ${parts - 1}`);
  const only = (s, l) => s.filter(c => c[8] !== 3 - l).map(c => Object.assign([...c], { 8: l })), moved = other && (alt ? score(alt, weight).score : base.map(c => [c[0] && c[0].map(put).filter(i => i >= 0), ...c.slice(1)]).filter(c => !c[0] || c[0].length));
  const loops = typeof d.fill === 'string' ? [] : d.fill.map(([p, f = 0, by = [], has = [], inside = []]) => ({ d: p, hole: f & 1, thin: f & 2, redrawn: f & 4, lost: f & 8 ? 1 : 0, by, has, in: inside }));
  return { of: d, ink, line: full(line, WIDTH[weight], ink), under: other ? full(d.line, 16, ink) : '', tone: d.tone + full(d.duo || d.line, 16, ink), duo: d.duo ? d.duoOf.map(i => i < 0 ? -1 : put(i)) : other ? Array.from({ length: parts }, (_, i) => put(i)) : undefined, fill: fill(d, ink), box, pour, score: other ? [...only(moved, 1), ...only(base, 2)] : base,
    toneOf: (d.toneOf || []).map(i => i < 0 ? -1 : put(i)), cut: specialise({ loops, look: [...d.look], gap: d.gap || {}, open: d.open, badge: d.badge }, base) };
}

export class Player extends Glyph {
  constructor(live) { super(live.g, null, live.weight, true); this.live = live; this.root = live.g.ownerSVGElement; }
  rest() { this.look = LOOKS[(this.live.old || this.live).weight] || 0; super.rest(); this.seeking = false; this.root.style.overflow = this.kept ?? ''; this.over?.(true); this.over = null; this.arrived?.(); }
  settle() { super.settle(); this.arrived?.(); }
  loose() { this.kept ??= this.root.style.overflow; this.root.style.overflow = 'visible'; }
  art() { const l = this.live, { d, weight } = l.old || l; return art(d, weight, l.ink, l.shown); }
  mount() { super.mount(); const { d, shown } = this.live; d.value?.put(this.host, shown); }
  open(inner) { this.loose(); this.host.drawn = ''; this.host.innerHTML = inner; return this.host; }
  cast(l) {
    this.loose(); const { host, look, icon: { duo, toneOf } } = this, line = host.lastElementChild, lines = [], put = (list, i, e) => i >= 0 && (list[i] ??= []).push(e); if (l === 1) [...line.children].forEach((e, j) => put(lines, look && duo ? duo[j] : j, e));
    const parts = Array.from(lines, l => [...l || []]); let k = 0; if (look === .5) for (const e of host.querySelectorAll(SHAPE)) if (!line.contains(e)) { const o = toneOf[k++]; if (!this.shaded(o)) put(parts, o, e); }
    return { all: host, lines, parts: Array.from(parts, p => p || []) };
  }
  character() { const c = super.character(), o = manner(this.live.p.motion); if (o.tempo) c.ms = pace(o.tempo); c.force = o.force ?? c.force; c.bounce = o.bounce ?? c.bounce; return c; }
  /** Take the outline weight and the score from the props; only what changed is made again. */
  dress(weight) {
    const { d, ink, p } = this.live, key = weight + ink; if (this.icon && this.key === key && this.was === p.score && this.moves === p.moves) return;
    const tries = [[undefined, undefined, 'It stays still'], [[]]]; if (p.score || p.moves) tries.unshift([p.score || undefined, p.moves, 'Playing its own score']); // the last one has nothing in it that can fail
    for (const [score, moves, instead] of tries) try { this.icon = stage(d, weight, ink, score, moves); break; } catch (e) { if (!instead) throw e; console.error(`${d.name}: ${e.message}. ${instead}.`); }
    this.key = key; this.was = p.score; this.moves = p.moves; this.destroy();
  }
  /** Stand at one moment of the action, 0 to 1, or of the change from another drawing. */
  seek(at, from) { if (!(at > 0 && at < 1) || calm()) return this.rest(); if (from) return this.between(at, from); if (!this.playing || !this.seeking) { this.soft = false; this.begin('play', true); this.stop(); this.seeking = true; } this.paint(at * this.c.ms, 0); }
  /** from: { d, weight }. A change that pours is a performance; any other drawing turns into this one. */
  between(at, from) {
    const { live } = this, before = LOOKS[from.weight] || 0, after = LOOKS[live.weight] || 0, pours = from.d === live.d && before !== after; live.old = undefined; // the new drawing is laid out underneath
    if (!this.seeking || this.from?.d !== from.d || this.from.weight !== from.weight) {
      this.rest(); if (pours) { this.level = settled(before); this.soft = false; this.begin('play', true); }
      else { const { icon } = this; this.icon = stage(from.d, WIDTH[from.weight] ? from.weight : 'regular', live.ink); this.look = before; this.host.drawn = ''; this.host.innerHTML = art(from.d, from.weight, live.ink, live.shown); this.become(icon); if (!this.swap) return; }
      this.stop(); this.seeking = true; this.from = from;
    }
    pours ? this.paint(at * this.c.ms, 0) : this.swap.paint(at);
  }
}

/** Carries the number an icon shows to a new one, like the needle of a good meter: it keeps its speed when the number changes on the way, never passes it, and is there within the length of a change. */
export class Needle {
  constructor(live) { this.live = live; this.speed = 0; }
  go(to) {
    const { live } = this; if (calm() || !live.g.getClientRects().length) { this.rest(); return this.end(to); }
    if (this.to === undefined) this.last = performance.now(); this.to = to; this.pull = 8400 / (live.player.character().ms * LENGTH); // leaves .002 of the way
    const far = to - live.shown, most = this.pull * far; this.speed = Math.min(Math.max(this.speed, Math.min(0, most)), Math.max(0, most)); join(this); // any faster and it would pass the number
  }
  step(now) {
    const { live, to, pull } = this, t = Math.max(0, now - this.last) / 1000; this.last = Math.max(now, this.last); if (live.player?.swap) return; // one icon is turning into another, drawn for this number
    const off = live.shown - to, c = this.speed + pull * off, fade = Math.exp(-pull * t), left = (off + c * t) * fade; this.speed = (this.speed - pull * c * t) * fade;
    if (Math.abs(left) < .002) { this.rest(); this.end(to); } else live.show(to + left);
  }
  end(to) { const { live } = this; live.show(to); live.moving = false; live.tell(); }
  rest() { join(this, false); this.to = undefined; this.speed = 0; }
}
