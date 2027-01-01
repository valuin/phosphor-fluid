// The component behind every icon. Props, context, markup and ref are those of @phosphor-icons/react; trigger, motion, score, moves, progress, from and onChangeEnd are ours and optional.
import { createContext, createElement as h, forwardRef, useContext, useEffect, useState } from 'react';
import { complete, drawing } from './art.js'; import { HOST, glyphs, listen, waits } from '../listen.js';

export const IconContext = createContext({ color: 'currentColor', size: '1em', weight: 'regular', mirrored: false });
const ALL = ['hover', 'press', 'focus', 'change', 'busy'], filled = w => w === 'fill' || w === 'duotone', DYE = /\bfill-(?!opacity)/;
let stage, coming; const load = () => coming ??= import('./stage.js').then(m => { stage = m; }, () => {}); // without it an icon is still a complete icon
let asked; const soon = () => { asked ??= (globalThis.requestIdleCallback || setTimeout)(load); };
let leaving = []; // icons React took off the page in this commit: one mounting in the same place carries on from the drawing it left

/** The icon that stood where svg stands now. Neighbours that came or went in the same commit are counted, not compared. */
function before(svg, at) {
  let to = svg.nextSibling, n = 0; while (to?.matches?.(HOST) && !glyphs.has(to)) { to = to.nextSibling; n++; }
  return leaving.find(o => { let x, t = o.next, k = 0; while (x = leaving.find(l => l.svg === t)) { t = x.next; k++; } return o.at === at && t === to && k === n && (o.svg === svg || !o.svg.isConnected); });
}
const drawings = new WeakMap(), told = new Set(); // what each icon component draws; what cannot be changed from, said once
/** The drawing a held change starts at: { d, weight }. Without a clock to hold there is none. */
function origin(d, { from, progress, weight }) {
  if (from == null || progress === undefined) return; if (typeof from === 'string') return { d, weight: from };
  if (drawings.has(from)) return { d: drawings.get(from), weight }; if (!told.has(from)) { told.add(from); console.error(`${d.name}: \`from\` takes a weight or another moving icon. Without one, \`progress\` holds the score.`); }
}
/** What stands in for the new drawing while nothing can move: the old one, for the first half of the way. */
const standin = (d, p) => p.progress < .5 ? origin(d, p) : undefined;
/** One icon on the page: what React wants it to be, and the player that gets it there. */
class Live {
  constructor(d, p) { this.d = d; this.p = p; this.weight = p.weight; this.ink = p.ink; this.live = this; this.old = standin(d, p); this.box = g => g ? this.live.enter(g) : this.live.leave(); }
  get when() { return this.p.motion === false || this.p.progress !== undefined ? [] : [].concat(this.p.trigger).join(' '); }
  /** What is on the page when nothing moves. */
  get rests() { const { d, weight } = this.old || this; return drawing(d, weight, this.ink).__html; }
  get held() { return this.player?.held; }
  /** On the page, or back on it after React took it off for a moment. was: the icon that stood here. */
  // WebKit drops a click when the shape under the finger is replaced before release, so the svg takes it.
  enter(g, was = leaving.length ? before(g.ownerSVGElement, g.ownerSVGElement.parentNode) : null) { g.style.pointerEvents = 'none';
    const svg = g.ownerSVGElement, back = this.svg; this.svg = svg; glyphs.set(svg, this); listen(); if (this.p.motion !== false) soon();
    if (back !== svg) { this.g = g; if (!was || was.g !== g) g.drawn = this.rests; if (this.p.dyed) { this.p = this.now(this.p); this.weight = this.p.weight; this.ink = this.p.ink; } const same = was?.old && !was.player?.seeking && was.old.d === this.d && was.old.weight === this.weight; if (was && !same && /change|always/.test(this.when) && this.ready() && was.ready()) this.change(() => this.player.become(this.player.icon, was.player)); else { if (this.p.dyed || was?.g === g) this.still(); if (was) this.change(); } }
    this.set(this.p); if (this.when.includes('view')) { const eye = this.eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) { eye.disconnect(); load().then(() => svg.isConnected && this.play()); } }, { threshold: .5 }); eye.observe(svg); }
  }
  leave() { const { svg } = this; this.eye?.disconnect(); glyphs.delete(svg); this.at = svg.parentNode; this.next = svg.nextSibling; leaving.unshift(this); if (leaving.length === 1) queueMicrotask(() => { const gone = leaving; leaving = []; for (const l of gone) if (glyphs.get(l.svg) !== l) l.destroy(); }); }
  /** A class that sets the fill decides the ink, so it is read from the page. */
  now(p) { return p.dyed ? { ...p, ink: getComputedStyle(this.svg).fill } : p; }
  /** After every render: another drawing, or other wishes for the same one. */
  sync(d, p) { const { live } = this; if (live.d === d) return live.p === p || live.set(live.now(p)); live.leave(); this.live = new Live(d, p); this.live.enter(live.g, live); }
  ready(weight) { if (!stage) { load(); return false; } if (!this.player) { this.player = new stage.Player(this); this.player.arrived = () => this.arrive(); } const w = weight || this.weight; if (!filled(w)) this.outline = w; this.player.dress(this.outline || 'regular'); return true; }
  /** weight: change into it on the way. soft: smaller and quicker, for a pointer passing by. enter: the icon has only just appeared, so it draws itself in. */
  play(weight, soft, enter) { const now = weight || this.weight; if (!this.ready(now)) { if (weight) { this.weight = weight; this.still(); } return Promise.resolve(false); } this.weight = now; const { player } = this; if (player.seeking && player.swap) player.rest(); player.over?.(false); return new Promise(f => { player.over = f; player.play(now, soft, enter); }); }
  /** A prop brought another drawing. go: what moves it there; without it, or when nothing moves, the change is over at once. */
  change(go) { this.changing = false; go?.(); this.changing = !origin(this.d, this.p); if (!(this.player?.playing || this.player?.swap)) this.arrive(); }
  arrive() { if (!this.changing) return; this.changing = false; queueMicrotask(() => this.p.onChangeEnd?.()); }
  hold() { if (this.ready()) this.player.hold(); }
  drop() { this.player?.drop(); }
  busy() { this.set(this.p); }
  still() { if (this.player) return this.player.rest(); const { g, rests: now } = this; if (g.drawn !== now) g.innerHTML = g.drawn = now; }
  set(p) {
    const was = this.p, from = origin(this.d, p); if (!from && this.old && !this.player?.seeking && this.old.d === this.d) this.weight = this.old.weight; // let go before it began
    const turned = p.weight !== this.weight, dyed = p.ink !== this.ink; this.old = standin(this.d, p); this.p = p; this.ink = p.ink;
    if (turned && this.when.includes('change')) this.change(() => this.play(p.weight)); else if (turned || dyed) { this.weight = p.weight; this.still(); if (turned) this.change(); }
    if (from && from.d === this.d) this.outline = [p.weight, from.weight].find(w => !filled(w)); // the same outline whatever was here before
    const wait = /always/.test(this.when) || this.when.includes('busy') && waits(this.svg); // from the first frame to the last, for as long as the prop says so
    if (p.progress === undefined && !wait) { if (was.progress !== undefined) this.still(); this.player?.busy(false); } else if (!this.ready()) { this.still(); load().then(() => stage && this.g.isConnected && this.set(this.p)); } else if (wait) this.player.busy(true); else this.player.seek(p.progress, from);
  }
  destroy() { this.player?.over?.(false); this.player = this.player?.destroy(); }
}

function draw({ alt, color, size, weight, mirrored, children, weights: _, trigger, motion, score, moves, progress, from, onChangeEnd, ...rest }, ref, d) {
  const { color: c = 'currentColor', size: s, weight: w = 'regular', mirrored: m = false, trigger: t = ALL, motion: how, score: __, moves: more, progress: ___, ...shared } = useContext(IconContext);
  const p = { weight: weight ?? w, ink: rest.style?.fill ?? rest.fill ?? color ?? c, trigger: trigger ?? t, motion: motion ?? how, score, moves: moves ? more ? { ...more, ...moves } : moves : more, progress, from, onChangeEnd, dyed: DYE.test(rest.className) || DYE.test(shared.className) };
  const [live] = useState(() => new Live(d, p)), [first] = useState(() => { const o = standin(d, p); return drawing(o?.d || d, o?.weight || p.weight, p.ink); }); useEffect(() => { live.sync(d, p); }); // React writes the drawing once; the player owns it afterwards
  return h('svg', { ref, xmlns: 'http://www.w3.org/2000/svg', width: size ?? s, height: size ?? s, fill: color ?? c, viewBox: '0 0 256 256', transform: mirrored || m ? 'scale(-1, 1)' : undefined, 'data-fluid': '', ...shared, ...rest }, !!alt && h('title', null, alt), children, h('g', { ref: live.box, dangerouslySetInnerHTML: first }));
}
const Moving = forwardRef((p, ref) => draw(p, ref, complete(p.weights)));

const Plain = forwardRef(function IconBase({ alt, color, size, weight, mirrored, children, weights, trigger, motion, score, moves, progress, from, onChangeEnd, ...rest }, ref) {
  const { color: c = 'currentColor', size: s, weight: w = 'regular', mirrored: m = false, trigger: _, motion: __, moves: ___, ...shared } = useContext(IconContext);
  return h('svg', { ref, xmlns: 'http://www.w3.org/2000/svg', width: size ?? s, height: size ?? s, fill: color ?? c, viewBox: '0 0 256 256', transform: mirrored || m ? 'scale(-1, 1)' : undefined, ...shared, ...rest }, !!alt && h('title', null, alt), children, weights.get(weight ?? w));
});
/** Custom icons made for Phosphor hand over a Map of React elements. They work as they do there. Anything else is a drawing, as defineIcon takes it. */
export const IconBase = forwardRef((p, ref) => h(p.weights instanceof Map ? Plain : Moving, { ...p, ref })); IconBase.displayName = 'IconBase';

export function icon(name, d) { d.name = name; const C = forwardRef((p, ref) => draw(p, ref, d)); C.displayName = name + 'Icon'; C.score = d.score || undefined; drawings.set(C, d); return C; }
/** An icon from your own drawing. Only name and line are needed. */
export const defineIcon = d => icon(d?.name, complete(d));
