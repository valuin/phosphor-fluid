// The component behind every icon. Props, context, markup and ref are those of @phosphor-icons/react; trigger, motion, score, moves and progress are ours and optional.
import { createContext, createElement as h, forwardRef, useContext, useEffect, useState } from 'react';
import { drawing } from './art.js'; import { HOST, glyphs, listen, waits } from '../listen.js';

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
/** One icon on the page: what React wants it to be, and the player that gets it there. */
class Live {
  constructor(d, p) { this.d = d; this.p = p; this.weight = p.weight; this.ink = p.ink; this.live = this; this.box = g => g ? this.live.enter(g) : this.live.leave(); }
  get when() { return this.p.motion === false || this.p.progress !== undefined ? [] : [].concat(this.p.trigger).join(' '); }
  get held() { return this.player?.held; }
  /** On the page, or back on it after React took it off for a moment. was: the icon that stood here. */
  // WebKit drops a click when the shape under the finger is replaced before release, so the svg takes it.
  enter(g, was = leaving.length ? before(g.ownerSVGElement, g.ownerSVGElement.parentNode) : null) { g.style.pointerEvents = 'none';
    const svg = g.ownerSVGElement, back = this.svg; this.svg = svg; glyphs.set(svg, this); listen(); if (this.p.motion !== false) soon();
    if (back !== svg) { this.g = g; if (!was || was.g !== g) g.drawn = drawing(this.d, this.weight, this.ink).__html; if (this.p.dyed) { this.p = this.now(this.p); this.weight = this.p.weight; this.ink = this.p.ink; } if (was && /change|always/.test(this.when) && this.ready() && was.ready()) this.player.become(this.player.icon, was.player); else if (this.p.dyed || was?.g === g) this.still(); }
    this.set(this.p); if (this.when.includes('view')) { const eye = this.eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) { eye.disconnect(); load().then(() => svg.isConnected && this.play()); } }, { threshold: .5 }); eye.observe(svg); }
  }
  leave() { const { svg } = this; this.eye?.disconnect(); glyphs.delete(svg); this.at = svg.parentNode; this.next = svg.nextSibling; leaving.unshift(this); if (leaving.length === 1) queueMicrotask(() => { const gone = leaving; leaving = []; for (const l of gone) if (glyphs.get(l.svg) !== l) l.destroy(); }); }
  /** A class that sets the fill decides the ink, so it is read from the page. */
  now(p) { return p.dyed ? { ...p, ink: getComputedStyle(this.svg).fill } : p; }
  /** After every render: another drawing, or other wishes for the same one. */
  sync(d, p) { const { live } = this; if (live.d === d) return live.p === p || live.set(live.now(p)); live.leave(); this.live = new Live(d, p); this.live.enter(live.g, live); }
  ready(weight) { if (!stage) { load(); return false; } this.player ??= new stage.Player(this); const w = weight || this.weight; if (!filled(w)) this.outline = w; this.player.dress(this.outline || 'regular'); return true; }
  /** weight: change into it on the way. soft: smaller and quicker, for a pointer passing by. */
  play(weight, soft) { const now = weight || this.weight; if (!this.ready(now)) { if (weight) { this.weight = weight; this.still(); } return Promise.resolve(false); } this.weight = now; const { player } = this; player.over?.(false); return new Promise(f => { player.over = f; player.play(now, soft); }); }
  hold() { if (this.ready()) this.player.hold(); }
  drop() { this.player?.drop(); }
  busy() { this.set(this.p); }
  still() { if (this.player) return this.player.rest(); const { g } = this, now = drawing(this.d, this.weight, this.ink).__html; if (g.drawn !== now) g.innerHTML = g.drawn = now; }
  set(p) {
    const was = this.p, turned = p.weight !== this.weight, dyed = p.ink !== this.ink; this.p = p; this.ink = p.ink;
    if (turned && this.when.includes('change')) this.play(p.weight); else if (turned || dyed) { this.weight = p.weight; this.still(); }
    const wait = /always/.test(this.when) || this.when.includes('busy') && waits(this.svg); // from the first frame to the last, for as long as the prop says so
    if (p.progress === undefined && !wait) { if (was.progress !== undefined) this.still(); this.player?.busy(false); } else if (!this.ready()) load().then(() => stage && this.g.isConnected && this.set(this.p)); else if (wait) this.player.busy(true); else this.player.seek(p.progress);
  }
  destroy() { this.player?.over?.(false); this.player = this.player?.destroy(); }
}

function draw({ alt, color, size, weight, mirrored, children, weights: _, trigger, motion, score, moves, progress, ...rest }, ref, d) {
  const { color: c = 'currentColor', size: s, weight: w = 'regular', mirrored: m = false, trigger: t = ALL, motion: how, score: __, moves: more, progress: ___, ...shared } = useContext(IconContext);
  const p = { weight: weight ?? w, ink: rest.style?.fill ?? rest.fill ?? color ?? c, trigger: trigger ?? t, motion: motion ?? how, score, moves: moves ? more ? { ...more, ...moves } : moves : more, progress, dyed: DYE.test(rest.className) || DYE.test(shared.className) };
  const [live] = useState(() => new Live(d, p)), [first] = useState(() => drawing(d, p.weight, p.ink)); useEffect(() => { live.sync(d, p); }); // React writes the drawing once; the player owns it afterwards
  return h('svg', { ref, xmlns: 'http://www.w3.org/2000/svg', width: size ?? s, height: size ?? s, fill: color ?? c, viewBox: '0 0 256 256', transform: mirrored || m ? 'scale(-1, 1)' : undefined, 'data-fluid': '', ...shared, ...rest }, !!alt && h('title', null, alt), children, h('g', { ref: live.box, dangerouslySetInnerHTML: first }));
}
const Moving = forwardRef((p, ref) => draw(p, ref, p.weights));

const Plain = forwardRef(function IconBase({ alt, color, size, weight, mirrored, children, weights, trigger, motion, score, moves, progress, ...rest }, ref) {
  const { color: c = 'currentColor', size: s, weight: w = 'regular', mirrored: m = false, trigger: _, motion: __, moves: ___, ...shared } = useContext(IconContext);
  return h('svg', { ref, xmlns: 'http://www.w3.org/2000/svg', width: size ?? s, height: size ?? s, fill: color ?? c, viewBox: '0 0 256 256', transform: mirrored || m ? 'scale(-1, 1)' : undefined, ...shared, ...rest }, !!alt && h('title', null, alt), children, weights.get(weight ?? w));
});
/** Custom icons made for Phosphor hand over a Map of React elements. They work as they do there. */
export const IconBase = forwardRef((p, ref) => h(p.weights instanceof Map ? Plain : Moving, { ...p, ref })); IconBase.displayName = 'IconBase';

export function icon(name, d) { d.name = name; const C = forwardRef((p, ref) => draw(p, ref, d)); C.displayName = name + 'Icon'; C.score = d.score; return C; }
