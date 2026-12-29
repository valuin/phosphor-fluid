// Stands in for motion/react while motion.mjs counts. It draws every icon at rest, and writes down what an icon asks for when it plays: which properties, from what, to what, how long and with which curve. Not the part of the drawing, nor the point it turns around.
import * as React from 'react';
export { cubicBezier, easeIn, easeInOut, easeOut, interpolate } from 'motion';
export const PresenceContext = React.createContext(null);
const PIVOT = /^(transformOrigin|transformBox|origin[XYZ]|transition|transitionEnd)$/, REST = { opacity: 1, scale: 1, scaleX: 1, scaleY: 1, pathLength: 1, pathOffset: 0, rotate: 0, rotateX: 0, rotateY: 0, skewX: 0, skewY: 0, x: 0, y: 0 }, Scope = React.createContext({}), Icon = React.createContext(null); let playing = null;
const tidy = v => typeof v === 'number' ? isFinite(v) ? +v.toFixed(4) : String(v) : typeof v === 'function' ? String(v) : Array.isArray(v) ? v.map(tidy) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, tidy(v[k])])) : v ?? null;
const note = (icon, what) => icon?.moves.add(JSON.stringify(tidy(what)));
const resolve = (what, { variants, custom }) => { for (let i = 0; i < 5 && what; i++) { if (Array.isArray(what)) return Object.assign({}, ...what.map(w => resolve(w, { variants, custom }))); if (typeof what === 'string') what = variants?.[what]; else if (typeof what === 'function') what = what(custom, {}, {}); else return what; } };
/** One element of the drawing is told to go to `to`. */
function go(el, to, transition) { const target = resolve(to, el.props), rest = { ...REST, ...resolve(el.initial ?? 'normal', el.props) }, keys = Object.keys(target || {}).filter(k => !PIVOT.test(k)); if (!keys.some(k => JSON.stringify(tidy(target[k])) !== JSON.stringify(tidy(rest[k])))) return;
  note(el.icon, { to: Object.fromEntries(keys.map(k => [k, target[k]])), from: Object.fromEntries(keys.map(k => [k, rest[k]])), transition: target.transition ?? transition ?? el.props.transition }); }
const tags = {};
export const motion = new Proxy({}, { get: (_, tag) => tags[tag] ??= React.forwardRef(function Moving({ variants, custom, initial, animate, transition, style, whileHover, whileTap, children, ...rest }, ref) {
  const icon = React.useContext(Icon), up = React.useContext(Scope), el = React.useRef({}).current, own = animate !== undefined; Object.assign(el, { icon, props: { variants, custom, transition }, initial: initial ?? (typeof up.initial === 'string' ? up.initial : undefined), own });
  const lead = own ? animate : up.lead, before = React.useRef(icon?.on ? undefined : lead); // a part that arrives while the icon plays, plays
  React.useEffect(() => { if (lead?.members) { lead.members.add(el); return () => lead.members.delete(el); } }, [lead]);
  React.useEffect(() => { if (before.current !== lead && !lead?.members && icon?.on) go(el, lead); before.current = lead; });
  const still = (o, css) => Object.fromEntries(Object.entries(o || {}).map(([k, v]) => { if (v?.uses) { v.uses.add(k); v = v.get(); } return [k, v]; }).filter(([k, v]) => css || !['pathLength', 'pathOffset', 'pathSpacing', 'layout'].includes(k) && typeof v !== 'object'));
  const { x, y, z, scale, scaleX, scaleY, rotate, originX, originY, pathLength, pathOffset, skewX, skewY, ...css } = still(style, true);
  return React.createElement(Scope.Provider, { value: { lead, initial: el.initial } }, React.createElement(tag, { ref, style: css, ...still(rest) }, children)); }) });
export function useAnimation() { return React.useState(() => { const members = new Set(); return { members, start: (to, transition) => { for (const el of [...members]) if (el.own || typeof to === 'string') go(el, to, transition); return new Promise(r => setTimeout(r)); }, set() {}, stop() {}, mount: () => () => {}, subscribe: () => () => {} }; })[0]; }
export const useAnimationControls = useAnimation, useReducedMotion = () => false, AnimatePresence = ({ children }) => children, MotionConfig = AnimatePresence;
// Values an icon drives itself, often with code of its own. That code is written down too, so two icons are only the same when the code is.
const value = (icon, now) => { const heard = new Set(); return { icon, uses: new Set(), code: new Set(), get: () => now, getVelocity: () => 0, set(v) { now = v; heard.forEach(f => f(v)); }, jump(v) { this.set(v); }, stop() {}, isAnimating: () => false, on(_, f) { heard.add(f); this.code.add(String(f)); return () => heard.delete(f); } }; };
export const useMotionValue = now => { const icon = React.useContext(Icon); return React.useState(() => value(icon, now))[0]; };
export const useMotionValueEvent = (v, name, f) => React.useEffect(() => v.on(name, f), [v, name, f]);
export const useTransform = (v, ...map) => { const f = typeof map[0] === 'function' ? map[0] : x => x, out = useMotionValue(typeof v === 'function' ? 0 : f(v.get())); React.useEffect(() => { v.code?.add(JSON.stringify(map.map(String))); }, []); return out; };
export function animate(v, to, options = {}) { const { onUpdate, onComplete, onPlay, onStop, ...transition } = options, end = Array.isArray(to) ? to.at(-1) : to, own = v?.uses; note(v?.icon ?? playing, { to, from: own ? v.get() : v, transition, uses: own ? [...v.uses].sort() : [], code: [...(own ? v.code : []), ...(onUpdate ? [String(onUpdate)] : [])].sort() }); own ? v.set(end) : onUpdate?.(end);
  const done = new Promise(r => setTimeout(() => { onComplete?.(); r(); })); return { stop() {}, cancel() {}, pause() {}, play() {}, complete() {}, time: 0, speed: 1, finished: done, then: (a, b) => done.then(a, b) }; }

/** Draws the icons, plays each the way a pointer does (or from code when it does not react), and returns what each asked for. */
export async function record(icons, { createRoot, flushSync }) { const all = Object.entries(icons).map(([name, Drawing]) => { const icon = { name, moves: new Set(), on: false, handle: React.createRef(), errors: [] }, box = document.body.appendChild(document.createElement('div'));
    class Guard extends React.Component { state = {}; static getDerivedStateFromError() { return { failed: true }; } componentDidCatch(e) { icon.errors.push(e.message); } render() { return this.state.failed ? null : this.props.children; } }
    flushSync(() => createRoot(box).render(React.createElement(Guard, null, React.createElement(Icon.Provider, { value: icon }, React.createElement(Drawing, { ref: icon.handle }))))); return Object.assign(icon, { box }); });
  const wait = ms => new Promise(r => setTimeout(r, ms)); await wait(100);
  for (const icon of all) { icon.moves.clear(); icon.on = true; playing = icon; icon.box.querySelector('svg')?.dispatchEvent(new MouseEvent('mouseover', { bubbles: true })); playing = null; } await wait(1500);
  for (const icon of all) if (!icon.moves.size) { playing = icon; const h = icon.handle.current; (h?.startAnimation ?? h?.play)?.(); playing = null; } await wait(1500);
  return all.map(({ name, moves, errors }) => ({ name, moves: [...moves].sort(), errors })); }
