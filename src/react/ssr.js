// As in Phosphor: no context, no client code, no motion.
import { createElement as h, forwardRef } from 'react'; import { art, complete } from './art.js';
const draw = ({ alt, color = 'currentColor', size = '1em', weight = 'regular', mirrored = false, children, weights: _, trigger, motion, score, moves, progress, from, onChangeEnd, ...rest }, ref, d) =>
  h('svg', { ref, xmlns: 'http://www.w3.org/2000/svg', width: size, height: size, fill: color, viewBox: '0 0 256 256', transform: mirrored ? 'scale(-1, 1)' : undefined, ...rest }, !!alt && h('title', null, alt), children, d instanceof Map ? d.get(weight) : h('g', { dangerouslySetInnerHTML: { __html: art(d, weight, rest.style?.fill ?? rest.fill ?? color) } }));
export const SSRBase = forwardRef((p, ref) => draw(p, ref, p.weights instanceof Map ? p.weights : complete(p.weights))); SSRBase.displayName = 'SSRBase';
export function still(name, d) { const C = forwardRef((p, ref) => draw(p, ref, d)); C.displayName = name + 'Icon'; return C; }
