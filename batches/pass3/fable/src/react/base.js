// The component behind every icon. Props, context, markup and ref are those of @phosphor-icons/react; trigger, motion, score, moves and progress are ours and optional.
// Nothing new is asked for two things. An icon put where another stood, {on ? <PauseIcon /> : <PlayIcon />}, takes over from it and the drawing changes instead of being cut.
// And aria-busy="true" on the icon or the control around it keeps an icon going whose line allows it; a waiting sign (spinner) goes for as long as it is on the page.
import { createContext, createElement as h, forwardRef, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { art } from './art.js'; import { glyphs, listen, waits } from '../listen.js';

export const IconContext = createContext({ color: 'currentColor', size: '1em', weight: 'regular', mirrored: false });
const ALL = ['hover', 'press', 'focus', 'change'], filled = w => w === 'fill' || w === 'duotone';
let stage, coming; const load = () => coming ??= import('./stage.js').then(m => { stage = m; }, () => {}); // without it an icon is still a complete icon
const soon = f => (globalThis.requestIdleCallback || setTimeout)(f);
const useMount = typeof document === 'undefined' ? useEffect : useLayoutEffect; // before the browser paints: the icon that stood here is never seen to vanish
const left = []; // icons taken off the page in the commit under way. One put where another stood takes over from it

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
  /** Something is under way: keep going, if this icon's line allows it and the page does not already spin it with CSS. */
  busy(on) { if (this.when.includes('change') && !(on && getComputedStyle(this.g.ownerSVGElement).animationName !== 'none') && this.ready()) this.player.busy(on); }
  /** Take the place of the icon that stood here. When that undoes a change still under way, the earlier player carries on. */
  follow(old) { old.ready(); this.ready(); const p = stage.change(old.player, this.player); if (p !== this.player) { this.player = p; p.live = this; p.root = this.g.ownerSVGElement; } }
  destroy() { this.player?.swap?.stop(); this.still(); this.player = null; }
}

const Moving = forwardRef(function IconBase({ alt, color, size, weight, mirrored, children, weights: d, trigger, motion, score, moves, progress, ...rest }, ref) {
  const { color: c = 'currentColor', size: s, weight: w = 'regular', mirrored: m = false, trigger: t = ALL, motion: how, score: _, moves: more, progress: __, ...shared } = useContext(IconContext);
  const p = { weight: weight ?? w, ink: rest.style?.fill ?? rest.fill ?? color ?? c, when: [].concat(trigger ?? t).flatMap(x => x ? x.split(' ') : []), motion: motion ?? how, score, moves: moves ? more ? { ...more, ...moves } : moves : more, progress };
  const box = useRef(null), live = useRef(null), last = useRef(p), [first] = useState(() => ({ __html: art(d, p.weight, p.ink) })), dye = /\bfill-(?!opacity)/.test(`${rest.className ?? ''} ${shared.className ?? ''}`); last.current = p; // React writes the drawing once; the player owns it afterwards
  const now = () => dye ? { ...last.current, ink: getComputedStyle(box.current.ownerSVGElement).fill } : last.current;
  useMount(() => { // mounted, or another icon in the same place
    const g = box.current, svg = g.ownerSVGElement; g.style.pointerEvents = 'none'; // WebKit drops a click when the shape under the finger is replaced before release, so the svg takes it
    const at = [svg.parentNode, svg.previousSibling], k = left.findIndex(o => o.at[0] === at[0] && (o.at[1] === at[1] || o.at[1] && !o.at[1].isConnected)), old = k < 0 ? null : left.splice(k, 1)[0], // same parent, same neighbour before it
      l = live.current = old && old.g === g && old.d === d ? old : new Live(g, d, now()); l.at = at; // the very same icon again: React rehearsing an unmount (StrictMode). It simply carries on
    if (old !== l) { if (old && old.d !== d && stage && l.when.includes('change')) l.follow(old); else { old?.destroy(); if (live.shown && live.shown !== d) l.still(); } } // the same drawing under a new key is not a change
    live.shown = d; glyphs.set(svg, l); listen(); if (p.motion !== false) soon(load); if (/\bwait\b/.test(d.score) || waits(svg)) load().then(() => live.current === l && l.busy(true));
    let eye; if (l.when.includes('view')) { eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) { eye.disconnect(); load().then(() => svg.isConnected && l.play()); } }, { threshold: .5 }); eye.observe(svg); }
    return () => { eye?.disconnect(); glyphs.delete(svg); live.current = null; left.push(l); setTimeout(() => { const i = left.indexOf(l); if (i >= 0) { left.splice(i, 1); l.destroy(); } }); }; // nobody took over: it is simply gone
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
