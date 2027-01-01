// Icons that are not in the set. Apart from base.js, so that an app with only Phosphor's icons does not load this or what it needs.
import { createElement as h, forwardRef, useContext } from 'react';
import { IconContext, draw, icon } from './base.js'; import { complete } from './own.js';

/** An icon from your own drawing. Only name and line are needed. */
export const defineIcon = d => icon(d?.name, complete(d));

const Moving = forwardRef((p, ref) => draw(p, ref, complete(p.weights)));

const Plain = forwardRef(function IconBase({ alt, color, size, weight, mirrored, children, weights, trigger, motion, score, moves, progress, from, onChangeEnd, ...rest }, ref) {
  const { color: c = 'currentColor', size: s, weight: w = 'regular', mirrored: m = false, trigger: _, motion: __, moves: ___, ...shared } = useContext(IconContext);
  return h('svg', { ref, xmlns: 'http://www.w3.org/2000/svg', width: size ?? s, height: size ?? s, fill: color ?? c, viewBox: '0 0 256 256', transform: mirrored || m ? 'scale(-1, 1)' : undefined, ...shared, ...rest }, !!alt && h('title', null, alt), children, weights.get(weight ?? w));
});
/** Custom icons made for Phosphor hand over a Map of React elements. They work as they do there. Anything else is a drawing, as defineIcon takes it. */
export const IconBase = forwardRef((p, ref) => h(p.weights instanceof Map ? Plain : Moving, { ...p, ref })); IconBase.displayName = 'IconBase';
