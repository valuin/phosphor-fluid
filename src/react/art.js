// The drawing at rest. d = one icon as written by tools/sdk.mjs:
// { score, line, bold?, light?, thin?, duo?: strokes (duo: a duotone with a line of its own), tone: shade, fill: [loop…] | markup, look, box, … }. A weight that is missing is the regular drawing with a thinner or thicker line.
export const WIDTH = { regular: 16, bold: 24, light: 12, thin: 8 };
export const esc = s => String(s).replace(/[&"<>]/g, c => `&#${c.charCodeAt()};`);
export const fill = (d, ink) => typeof d.fill === 'string' ? d.fill.replaceAll('currentColor', ink) : `<path d="${d.fill.map(l => l[0]).join('')}"/>`;
export function art(d, weight, color) {
  const ink = esc(color), line = (w, s = d[w] || d.line) => `<g stroke="${ink}" stroke-width="${WIDTH[w]}" stroke-linecap="round" stroke-linejoin="round">${s}</g>`;
  return weight === 'fill' ? fill(d, ink) : weight === 'duotone' ? d.tone + line('regular', d.duo || d.line) : line(WIDTH[weight] ? weight : 'regular');
}
const kept = new WeakMap();
/** The same as React takes it. Icons that look alike share one string. */
export function drawing(d, weight, color) { let all = kept.get(d); if (!all) kept.set(d, all = new Map()); const key = weight + color; let s = all.get(key); if (!s) { if (all.size > 12) all.clear(); all.set(key, s = { __html: art(d, weight, color) }); } return s; }
