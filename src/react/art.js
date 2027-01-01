// The drawing at rest. d = one icon as written by tools/sdk.mjs:
// { score, line, bold?, light?, thin?, duo?: strokes (duo: a duotone with a line of its own), tone: shade, fill: [loop…] | markup, look, box, … }. A weight that is missing is the regular drawing with a thinner or thicker line.
export const WIDTH = { regular: 16, bold: 24, light: 12, thin: 8 };
/** How many parts a drawing has. */
export const count = s => (s.match(/<(?!g\b)\w/g) || []).length;
export const esc = s => String(s).replace(/[&"<>]/g, c => `&#${c.charCodeAt()};`);
export const fill = (d, ink) => typeof d.fill === 'string' ? d.fill.replaceAll('currentColor', ink) : `<path d="${d.fill.map(l => l[0]).join('')}"/>`;
// The player tells dots from strokes by their own attributes, so they are written out in full while something moves.
export const full = (s, width, ink) => s.replace(/<(?!g\b)(\w[^>]*?)\/>/g, (_, a) => a.includes(' stroke="none"') ? `<${a.replace(' stroke="none"', '')}/>` : `<${a} stroke="${ink}"${a.includes('stroke-width') ? '' : ` stroke-width="${width}"`}${a.includes('linecap') ? '' : ' stroke-linecap="round" stroke-linejoin="round"'}/>`);
/** value: what the icon shows, 0 to 1, for a drawing that follows one. */
export function art(d, weight, color, value) {
  if (d.value) return d.value.write(art({ ...d, value: null }, weight, color), value);
  const ink = esc(color), line = (w, s = d[w] || d.line) => `<g stroke="${ink}" stroke-width="${WIDTH[w]}" stroke-linecap="round" stroke-linejoin="round">${s}</g>`;
  return weight === 'fill' ? fill(d, ink) : weight === 'duotone' ? d.tone + line('regular', d.duo || d.line) : line(WIDTH[weight] ? weight : 'regular');
}
const kept = new WeakMap();
/** The same as React takes it. Icons that look alike share one string. */
export function drawing(d, weight, color, value) { if (d.value) return { __html: art(d, weight, color, value) }; let all = kept.get(d); if (!all) kept.set(d, all = new Map()); const key = weight + color; let s = all.get(key); if (!s) { if (all.size > 12) all.clear(); all.set(key, s = { __html: art(d, weight, color) }); } return s; }
