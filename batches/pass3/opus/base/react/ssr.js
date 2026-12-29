// As in Phosphor: no context, no client code, no motion.
import { createElement as h, forwardRef } from 'react'; import { art } from './art.js';
export const SSRBase = forwardRef(({ alt, color = 'currentColor', size = '1em', weight = 'regular', mirrored = false, children, weights: d, trigger, motion, score, moves, progress, ...rest }, ref) =>
  h('svg', { ref, xmlns: 'http://www.w3.org/2000/svg', width: size, height: size, fill: color, viewBox: '0 0 256 256', transform: mirrored ? 'scale(-1, 1)' : undefined, ...rest }, !!alt && h('title', null, alt), children, d instanceof Map ? d.get(weight) : h('g', { dangerouslySetInnerHTML: { __html: art(d, weight, rest.style?.fill ?? rest.fill ?? color) } }))); SSRBase.displayName = 'SSRBase';
export function still(name, d) { const C = forwardRef((p, ref) => h(SSRBase, { ...p, ref, weights: d })); C.displayName = name + 'Icon'; return C; }
