// A pie that grows and shrinks. It has one angle and only that changes, so the browser moves it: a new value carries on from where the end is now, and it can never open a gap or turn the other way.
import { createElement as h, forwardRef, useContext, useEffect, useRef, useState } from 'react';
import { IconContext } from './base.js'; import { WIDTH } from './art.js'; import { LENGTH, MS, calm, manner, pace } from '../time.js';

const TURN = 2 * Math.PI, R = 32, LAP = 1.02; // the slice is a line as wide as the pie is deep; a full one overlaps itself, or a hairline shows where its ends touch
const circle = r => `M128 ${128 - r}a${r} ${r} 0 1 1 0 ${2 * r}a${r} ${r} 0 1 1 0 ${-2 * r}`, SLICE = circle(R) + `a${R} ${R} 0 0 1 ${R * Math.sin(TURN * .1)} ${R * (1 - Math.cos(TURN * .1))}`, LONG = TURN * R * 1.1;
const DASH = TURN * 96 / 8;
/** Tempo from the motion prop, or else from CSS as every icon reads it. */
const time = motion => { const { tempo } = manner(motion); return motion === false || calm() ? '0s' : tempo ? `${pace(tempo) * LENGTH}ms` : `calc(${MS * LENGTH}ms / clamp(.25, var(--fluid-tempo, 1), 4))`; };

export const PieIcon = forwardRef(function PieIcon({ value, ring = 'solid', alt, color, size, weight, mirrored, children, motion, ...rest }, ref) {
  const { color: c = 'currentColor', size: s, weight: w = 'regular', mirrored: m = false, motion: how, trigger: _, moves: __, ...shared } = useContext(IconContext), box = useRef(null), ink = rest.style?.fill ?? rest.fill ?? color ?? c;
  const now = motion ?? how, v = Math.min(1, Math.max(0, +value || 0)), shown = v === 1 ? LAP : v, dash = ring === 'dashed' ? [DASH / 2, DASH / 2] : [DASH, 0];
  const [first] = useState(+(v === 1)); // React writes the dot once; after that it waits here for the slice to close
  useEffect(() => {
    const t = time(now), [line, slice, { style: dot }] = box.current.children; for (const { style } of [line, slice]) style.transition = ['stroke-dasharray', 'stroke-dashoffset'].map(k => `${k} ${t} cubic-bezier(.45, 0, .2, 1)`).join();
    dot.transition = `opacity 0s ${v === 1 ? t : '0s'}`; dot.opacity = +(v === 1);
  });
  return h('svg', { ref, xmlns: 'http://www.w3.org/2000/svg', width: size ?? s, height: size ?? s, fill: color ?? c, viewBox: '0 0 256 256', transform: mirrored || m ? 'scale(-1, 1)' : undefined, ...shared, ...rest }, !!alt && h('title', null, alt), children, h('g', { ref: box, fill: 'none', stroke: ink },
    h('path', { d: circle(96), strokeWidth: WIDTH[weight ?? w] || WIDTH.regular, strokeLinecap: 'round', style: { strokeDasharray: dash.join(' ') } }),
    h('path', { d: SLICE, strokeWidth: 2 * R, style: { strokeDasharray: `${LONG} ${2 * LONG}`, strokeDashoffset: LONG - shown * TURN * R } }),
    h('circle', { cx: 128, cy: 128, r: 16, fill: ink, stroke: 'none', style: { opacity: first } }))); // Safari leaves a pixel open in the middle of a full pie
});
