// Tools for anyone who wants to open the motion up: read and write scores, make moves, play from code.
import { glyphOf } from '../listen.js';
export { parse, format, MOVES } from '../score.js'; export { duration } from '../time.js';
/** Play the icon behind an <svg> (your ref). Resolves true when it ends, false when something else took over. */
export const play = (svg, { weight, soft, enter } = {}) => glyphOf(svg)?.play(weight, soft, enter) ?? Promise.resolve(false);
const smooth = t => t * t * (3 - 2 * t);
/** A move of your own. clock: keyframes from 0 back to 0, or (u, bounce) => number. draw: (v, { amount, across, at }) => SVG transform. */
export function move(clock, draw) {
  if (typeof clock !== 'function') { const k = clock.map((v, i) => Array.isArray(v) ? v : [v, i / (clock.length - 1)]); if (k[0][0] || k[k.length - 1][0]) throw Error('A move starts and ends at 0, where the icon rests'); clock = u => { const i = Math.max(1, k.findIndex(f => f[1] >= u)), [a, s] = k[i - 1], [b, e] = k[i]; return a + (b - a) * smooth(Math.min(1, Math.max(0, (u - s) / (e - s)))); }; }
  return { clock, transform: draw };
}
