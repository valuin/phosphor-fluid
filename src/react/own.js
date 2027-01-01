// Reads a drawing of somebody's own, for define.js in the browser and ssr.js on a server.
import { WIDTH, count, full } from './art.js'; import { follow, sized } from './value.js';
const own = new WeakMap(), OUTLINES = ['thin', 'light', 'bold'];
/** Somebody's own drawing with everything the player reads. Only name and line are asked for; a field that cannot be used is named. */
export function complete(d) {
  const known = own.get(d); if (known) return known;
  const no = (field, why) => { throw Error(`Icon ${d?.name ? `"${d.name}"` : 'without a name'}: \`${field}\` ${why}`); };
  for (const k of ['name', 'line']) if (typeof d?.[k] !== 'string' || !d[k].trim()) no(k, 'is missing');
  for (const k of ['score', 'value', 'tone', ...OUTLINES]) if (d[k] !== undefined && typeof d[k] !== 'string') no(k, 'has to be text');
  const all = { ...d }, parts = count(d.line); if (!parts) no('line', 'has no shapes in it, such as <path d="…"/>');
  for (const k of ['line', 'tone', ...OUTLINES]) if (d[k]) all[k] = d[k].replace(/\s*><\/\w+>/g, '/>');
  for (const k of OUTLINES) if (d[k] && !d.map && count(d[k]) !== parts) no(k, `has ${count(d[k])} parts and \`line\` has ${parts}`);
  if (all.tone && !all.tone.includes('opacity=')) all.tone = `<g opacity="0.2">${all.tone}</g>`;
  if (d.value) {
    try { all.value = follow(d.name, d.value); } catch (e) { no('value', e.message); }
    const near = (s, what, i) => { if (/ (style|transform)=/.test(s)) no(what, 'has a part that follows `value` with a `style` or `transform` of its own'); for (const k of all.value.sizes(what === 'fill' ? 'fill' : 'line', +i)) if (!/^<?rect/.test(s) || !sized(' ' + s, k)) no('value', `grows part ${i}, and in \`${what}\` that is not a <rect> with a \`${k}\``); return s; }, follows = all.value.parts('line'), far = follows.find(i => i >= parts); if (far !== undefined) no('value', `has part ${far}, and \`line\` has parts 0 to ${parts - 1}`);
    // In a group of its own, so that the score can move a part while the number holds it.
    for (const k of ['line', ...OUTLINES]) { let i = 0; if (all[k]) all[k] = all[k].replace(/<(?!g\b)(\w[^>]*>)/g, (e, rest) => follows.includes(i++) ? `<g><${near(rest, k, i - 1).replace(/^\w+/, `$& pathLength="1" data-part="line ${i - 1}"`)}</g>` : e); }
    const inFill = all.value.parts('fill'); if (!d.fill && inFill.some(i => !follows.includes(i))) no('value', 'moves a part of the filled drawing, and `fill` is missing');
    if (d.fill) { const lost = inFill.find(i => !d.fill.includes(`data-part="${i}"`)); if (lost !== undefined) no('fill', `does not show the value: mark the shape that follows with data-part="${lost}"`); all.fill = d.fill.replace(/<[^>]*data-part="(\d+)"[^>]*>/g, (e, i) => near(e, 'fill', i).replace(`data-part="${i}"`, `pathLength="1" data-part="fill ${i}"`)); }
  }
  Object.assign(all, { score: d.score ?? '', tone: all.tone ?? '', fill: all.fill || full(all.line, WIDTH.regular, 'currentColor'), look: d.look ?? '-'.repeat(parts) }); own.set(d, all); return all;
}
