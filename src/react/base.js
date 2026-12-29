// The component behind every icon. Props, context, markup and ref are those of @phosphor-icons/react; trigger, motion, score, moves and progress are ours and optional.
import { createContext, createElement as h, forwardRef, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { art } from './art.js'; import { HOST, glyphs, listen, waits } from '../listen.js';

export const IconContext = createContext({ color: 'currentColor', size: '1em', weight: 'regular', mirrored: false });
const ALL = ['hover', 'press', 'focus', 'change', 'busy'], filled = w => w === 'fill' || w === 'duotone';
let stage, coming; const load = () => coming ??= import('./stage.js').then(m => { stage = m; }, () => {}); // without it an icon is still a complete icon
const soon = f => (globalThis.requestIdleCallback || setTimeout)(f);
const useSync = globalThis.document ? useLayoutEffect : useEffect; let leaving = []; // icons React took off the page in this commit: one mounting in the same place carries on from the drawing it left

/** The icon that stood where svg stands now. Neighbours that came or went in the same commit are counted, not compared. */
function before(svg, at) {
  let to = svg.nextSibling, n = 0; while (to?.matches?.(HOST) && !glyphs.has(to)) { to = to.nextSibling; n++; }
  return leaving.find(o => { let x, t = o.next, k = 0; while (x = leaving.find(l => l.svg === t)) { t = x.next; k++; } return o.at === at && t === to && k === n && (o.svg === svg || !o.svg.isConnected); });
}
/** One icon on the page: what React wants it to be, and the player that gets it there. */
class Live {
  constructor(g, d, p, was) { Object.assign(this, { g, d, p, weight: p.weight, ink: p.ink }); if (was && /change|always/.test(this.when) && this.ready() && was.ready()) this.player.become(this.player.icon, was.player); this.set(p); }
  get when() { return this.p.motion === false || this.p.progress !== undefined ? [] : this.p.when; }
  get held() { return this.player?.held; }
  ready(weight) { if (!stage) { load(); return false; } this.player ??= new stage.Player(this); const w = weight || this.weight; if (!filled(w)) this.outline = w; this.player.dress(this.outline || 'regular'); return true; }
  /** weight: change into it on the way. soft: smaller and quicker, for a pointer passing by. */
  play(weight, soft) { const now = weight || this.weight; if (!this.ready(now)) { if (weight) { this.weight = weight; this.still(); } return Promise.resolve(false); } this.weight = now; const { player } = this; player.over?.(false); return new Promise(f => { player.over = f; player.play(now, soft); }); }
  hold() { if (this.ready()) this.player.hold(); }
  drop() { this.player?.drop(); }
  busy() { this.set(this.p); }
  still() { if (this.player) this.player.rest(); else this.g.innerHTML = art(this.d, this.weight, this.ink); }
  set(p) {
    const was = this.p, turned = p.weight !== this.weight, dyed = p.ink !== this.ink; this.p = p; this.ink = p.ink;
    if (turned && this.when.includes('change')) this.play(p.weight); else if (turned || dyed) { this.weight = p.weight; this.still(); }
    const wait = /always/.test(this.when) || this.when.includes('busy') && waits(this.g.ownerSVGElement); // from the first frame to the last, for as long as the prop says so
    if (p.progress === undefined && !wait) { if (was.progress !== undefined) this.still(); this.player?.busy(false); } else if (!this.ready()) load().then(() => stage && this.g.isConnected && this.set(this.p)); else if (wait) this.player.busy(true); else this.player.seek(p.progress);
  }
  destroy() { this.player?.over?.(false); this.player = this.player?.destroy(); }
}

const Moving = forwardRef(function IconBase({ alt, color, size, weight, mirrored, children, weights: d, trigger, motion, score, moves, progress, ...rest }, ref) {
  const { color: c = 'currentColor', size: s, weight: w = 'regular', mirrored: m = false, trigger: t = ALL, motion: how, score: _, moves: more, progress: __, ...shared } = useContext(IconContext);
  const p = { weight: weight ?? w, ink: rest.style?.fill ?? rest.fill ?? color ?? c, when: [].concat(trigger ?? t).join(' '), motion: motion ?? how, score, moves: moves ? more ? { ...more, ...moves } : moves : more, progress };
  const box = useRef(null), live = useRef(null), last = useRef(p), [first] = useState(() => ({ __html: art(d, p.weight, p.ink) })), dye = /\bfill-(?!opacity)/.test(`${rest.className ?? ''} ${shared.className ?? ''}`); last.current = p; // React writes the drawing once; the player owns it afterwards
  const now = () => dye ? { ...last.current, ink: getComputedStyle(box.current.ownerSVGElement).fill } : last.current;
  useSync(() => { // mounted, or another icon in the same place
    const g = box.current, svg = g.ownerSVGElement; g.style.pointerEvents = 'none'; // WebKit drops a click when the shape under the finger is replaced before release, so the svg takes it
    const at = svg.parentNode, old = before(svg, at);
    const l = live.current = old?.g === g && old.d === d ? old : new Live(g, d, now(), old); if (live.shown && !old || dye) l.still(); live.shown = d; glyphs.set(svg, l); listen(); if (p.motion !== false) soon(load);
    let eye; if (l.when.includes('view')) { eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) { eye.disconnect(); load().then(() => svg.isConnected && l.play()); } }, { threshold: .5 }); eye.observe(svg); }
    return () => { eye?.disconnect(); glyphs.delete(svg); live.current = null; Object.assign(l, { svg, at, next: svg.nextSibling }); leaving.unshift(l); queueMicrotask(() => { leaving = []; if (live.current !== l) l.destroy(); }); };
  }, [d]);
  useEffect(() => { live.current?.set(now()); });
  return h('svg', { ref, xmlns: 'http://www.w3.org/2000/svg', width: size ?? s, height: size ?? s, fill: color ?? c, viewBox: '0 0 256 256', transform: mirrored || m ? 'scale(-1, 1)' : undefined, 'data-fluid': '', ...shared, ...rest }, !!alt && h('title', null, alt), children, h('g', { ref: box, dangerouslySetInnerHTML: first }));
});

const Plain = forwardRef(function IconBase({ alt, color, size, weight, mirrored, children, weights, trigger, motion, score, moves, progress, ...rest }, ref) {
  const { color: c = 'currentColor', size: s, weight: w = 'regular', mirrored: m = false, trigger: _, motion: __, moves: ___, ...shared } = useContext(IconContext);
  return h('svg', { ref, xmlns: 'http://www.w3.org/2000/svg', width: size ?? s, height: size ?? s, fill: color ?? c, viewBox: '0 0 256 256', transform: mirrored || m ? 'scale(-1, 1)' : undefined, ...shared, ...rest }, !!alt && h('title', null, alt), children, weights.get(weight ?? w));
});
/** Custom icons made for Phosphor hand over a Map of React elements. They work as they do there. */
export const IconBase = forwardRef((p, ref) => h(p.weights instanceof Map ? Plain : Moving, { ...p, ref })); IconBase.displayName = 'IconBase';

export function icon(name, d) { d.name = name; const C = forwardRef((p, ref) => h(Moving, { ...p, ref, weights: d })); C.displayName = name + 'Icon'; C.score = d.score; return C; }
