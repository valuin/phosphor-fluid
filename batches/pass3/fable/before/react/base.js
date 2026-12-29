// The component behind every icon. Props, context, markup and ref are those of @phosphor-icons/react; trigger, motion, score, moves and progress are ours and optional.
import { createContext, createElement as h, forwardRef, useContext, useEffect, useRef, useState } from 'react';
import { art } from './art.js'; import { glyphs, listen } from '../listen.js';

export const IconContext = createContext({ color: 'currentColor', size: '1em', weight: 'regular', mirrored: false });
const ALL = ['hover', 'press', 'focus', 'change'], filled = w => w === 'fill' || w === 'duotone';
let stage, coming; const load = () => coming ??= import('./stage.js').then(m => { stage = m; }, () => {}); // without it an icon is still a complete icon
const soon = f => (globalThis.requestIdleCallback || setTimeout)(f);

/** One icon on the page: what React wants it to be, and the player that gets it there. */
class Live {
  constructor(g, d, p) { this.g = g; this.d = d; this.weight = p.weight; this.ink = p.ink; this.p = p; this.set(p, true); }
  get when() { return this.p.motion === false || this.p.progress !== undefined ? [] : this.p.when; }
  get held() { return this.player?.held; }
  ready(weight) { if (!stage) { load(); return false; } this.player ??= new stage.Player(this); const w = weight || this.weight; if (!filled(w)) this.outline = w; this.player.dress(this.outline || 'regular'); return true; }
  /** weight: change into it on the way. soft: smaller and quicker, for a pointer passing by. */
  play(weight, soft) { const now = weight || this.weight; if (!this.ready(now)) { if (weight) { this.weight = weight; this.still(); } return Promise.resolve(false); } this.weight = now; const { player } = this; player.over?.(false); return new Promise(f => { player.over = f; player.play(now === 'fill' ? 'fill' : now === 'duotone' ? 'duotone' : 'outline', soft); }); }
  hold() { if (this.ready()) this.player.hold(); }
  drop() { this.player?.drop(); }
  still() { if (this.player) { this.player.look = this.weight === 'fill' ? 1 : this.weight === 'duotone' ? .5 : 0; this.player.rest(); } else this.g.innerHTML = art(this.d, this.weight, this.ink); }
  set(p, first) {
    const was = this.p, turned = p.weight !== this.weight, dyed = p.ink !== this.ink; this.p = p; this.ink = p.ink;
    if (turned && this.when.includes('change')) this.play(p.weight); else if (turned || dyed) { this.weight = p.weight; this.still(); }
    if (p.progress !== undefined) { if (this.ready()) this.player.seek(p.progress); else load().then(() => this.g.isConnected && this.p.progress !== undefined && this.ready() && this.player.seek(this.p.progress)); } else if (!first && was.progress !== undefined) this.still();
  }
  destroy() { this.still(); this.player = null; }
}

const Moving = forwardRef(function IconBase({ alt, color, size, weight, mirrored, children, weights: d, trigger, motion, score, moves, progress, ...rest }, ref) {
  const { color: c = 'currentColor', size: s, weight: w = 'regular', mirrored: m = false, trigger: t = ALL, motion: how, score: _, moves: more, progress: __, ...shared } = useContext(IconContext);
  const p = { weight: weight ?? w, ink: rest.style?.fill ?? rest.fill ?? color ?? c, when: [].concat(trigger ?? t).flatMap(x => x ? x.split(' ') : []), motion: motion ?? how, score, moves: moves ? more ? { ...more, ...moves } : moves : more, progress };
  const box = useRef(null), live = useRef(null), last = useRef(p), [first] = useState(() => ({ __html: art(d, p.weight, p.ink) })), dye = /\bfill-(?!opacity)/.test(`${rest.className ?? ''} ${shared.className ?? ''}`); last.current = p; // React writes the drawing once; the player owns it afterwards
  const now = () => dye ? { ...last.current, ink: getComputedStyle(box.current.ownerSVGElement).fill } : last.current;
  useEffect(() => { // mounted, or another icon in the same place
    const g = box.current, svg = g.ownerSVGElement; g.style.pointerEvents = 'none'; // WebKit drops a click when the shape under the finger is replaced before release, so the svg takes it
    const l = live.current = new Live(g, d, now()); if (live.shown && live.shown !== d) l.still(); live.shown = d; glyphs.set(svg, l); listen(); if (p.motion !== false) soon(load);
    let eye; if (l.when.includes('view')) { eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) { eye.disconnect(); load().then(() => svg.isConnected && l.play()); } }, { threshold: .5 }); eye.observe(svg); }
    return () => { eye?.disconnect(); glyphs.delete(svg); l.destroy(); live.current = null; };
  }, [d]);
  useEffect(() => { live.current?.set(now()); });
  return h('svg', { ref, xmlns: 'http://www.w3.org/2000/svg', width: size ?? s, height: size ?? s, fill: color ?? c, viewBox: '0 0 256 256', transform: mirrored || m ? 'scale(-1, 1)' : undefined, 'data-ag': '', ...shared, ...rest }, !!alt && h('title', null, alt), children, h('g', { ref: box, dangerouslySetInnerHTML: first }));
});

const Plain = forwardRef(function IconBase({ alt, color, size, weight, mirrored, children, weights, trigger, motion, score, moves, progress, ...rest }, ref) {
  const { color: c = 'currentColor', size: s, weight: w = 'regular', mirrored: m = false, trigger: _, motion: __, moves: ___, ...shared } = useContext(IconContext);
  return h('svg', { ref, xmlns: 'http://www.w3.org/2000/svg', width: size ?? s, height: size ?? s, fill: color ?? c, viewBox: '0 0 256 256', transform: mirrored || m ? 'scale(-1, 1)' : undefined, ...shared, ...rest }, !!alt && h('title', null, alt), children, weights.get(weight ?? w));
});
/** Custom icons made for Phosphor hand over a Map of React elements. They work as they do there. */
export const IconBase = forwardRef((p, ref) => h(p.weights instanceof Map ? Plain : Moving, { ...p, ref })); IconBase.displayName = 'IconBase';

export function icon(name, d) { d.name = name; const C = forwardRef((p, ref) => h(Moving, { ...p, ref, weights: d })); C.displayName = name + 'Icon'; C.score = d.score; return C; }
