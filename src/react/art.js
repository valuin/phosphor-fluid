// The drawing at rest. d = one icon as written by tools/sdk.mjs:
// { score, line, bold?, light?, thin?, duo?: strokes (duo: a duotone with a line of its own), tone: shade, fill: [loop…] | markup, look, box, … }. A weight that is missing is the regular drawing with a thinner or thicker line.
export const WIDTH = { regular: 16, bold: 24, light: 12, thin: 8 };
/** How many parts a drawing has. */
export const count = s => (s.match(/<(?!g\b)\w/g) || []).length;
export const esc = s => String(s).replace(/[&"<>]/g, c => `&#${c.charCodeAt()};`);
export const fill = (d, ink) => typeof d.fill === 'string' ? d.fill.replaceAll('currentColor', ink) : `<path d="${d.fill.map(l => l[0]).join('')}"/>`;
// The player tells dots from strokes by their own attributes, so they are written out in full while something moves.
export const full = (s, width, ink) => s.replace(/<(?!g\b)(\w[^>]*?)\/>/g, (_, a) => a.includes(' stroke="none"') ? `<${a.replace(' stroke="none"', '')}/>` : `<${a} stroke="${ink}" stroke-width="${width}"${a.includes('linecap') ? '' : ' stroke-linecap="round" stroke-linejoin="round"'}/>`);
export function art(d, weight, color) {
  const ink = esc(color), line = (w, s = d[w] || d.line) => `<g stroke="${ink}" stroke-width="${WIDTH[w]}" stroke-linecap="round" stroke-linejoin="round">${s}</g>`;
  return weight === 'fill' ? fill(d, ink) : weight === 'duotone' ? d.tone + line('regular', d.duo || d.line) : line(WIDTH[weight] ? weight : 'regular');
}
const kept = new WeakMap();
/** The same as React takes it. Icons that look alike share one string. */
export function drawing(d, weight, color) { let all = kept.get(d); if (!all) kept.set(d, all = new Map()); const key = weight + color; let s = all.get(key); if (!s) { if (all.size > 12) all.clear(); all.set(key, s = { __html: art(d, weight, color) }); } return s; }

const own = new WeakMap(), OUTLINES = ['thin', 'light', 'bold'];
/** Somebody's own drawing with everything the player reads. Only name and line are asked for; a field that cannot be used is named. */
export function complete(d) {
  const known = own.get(d); if (known) return known;
  const no = (field, why) => { throw Error(`Icon ${d?.name ? `"${d.name}"` : 'without a name'}: \`${field}\` ${why}`); };
  for (const k of ['name', 'line']) if (typeof d?.[k] !== 'string' || !d[k].trim()) no(k, 'is missing');
  for (const k of ['score', 'tone', ...OUTLINES]) if (d[k] !== undefined && typeof d[k] !== 'string') no(k, 'has to be text');
  const all = { ...d }, parts = count(d.line); if (!parts) no('line', 'has no shapes in it, such as <path d="…"/>');
  for (const k of ['line', 'tone', ...OUTLINES]) if (d[k]) all[k] = d[k].replace(/\s*><\/\w+>/g, '/>');
  for (const k of OUTLINES) if (d[k] && !d.map && count(d[k]) !== parts) no(k, `has ${count(d[k])} parts and \`line\` has ${parts}`);
  if (all.tone && !all.tone.includes('opacity=')) all.tone = `<g opacity="0.2">${all.tone}</g>`;
  Object.assign(all, { score: d.score ?? '', tone: all.tone ?? '', fill: d.fill || full(all.line, WIDTH.regular, 'currentColor'), look: d.look ?? '-'.repeat(parts) }); own.set(d, all); return all;
}
