// Scores name parts by the numbers on the sheet. parts.json remembers where each numbered part was, so a score attaches
// to another weight, or to redrawn or reordered art, by position, size and slant instead of by order.
export const measure = (page, svgs) => page.evaluate(list => {
  const h = document.createElement('div'); h.style.cssText = 'position:absolute;width:256px;visibility:hidden'; document.body.append(h);
  const out = list.map(s => { h.innerHTML = s; return [...h.querySelectorAll('path,line,circle,rect,polyline,polygon,ellipse')].filter(e => !(e.tagName === 'rect' && e.getAttribute('width') === '256' && e.getAttribute('fill') === 'none')).map(e => {
    const M = e.transform.baseVal.consolidate()?.matrix, b = e.getBBox(), q = [0, 1].flatMap(i => [0, 1].map(j => new DOMPoint(b.x + i * b.width, b.y + j * b.height).matrixTransform(M || {}))), X = q.map(p => p.x), Y = q.map(p => p.y);
    const L = e.getTotalLength(), P = Array.from({ length: 25 }, (_, i) => e.getPointAtLength(L * i / 24)), mean = f => P.reduce((a, p) => a + f(p), 0) / 25, mx = mean(p => p.x), my = mean(p => p.y), dx = p => p.x - mx, dy = p => p.y - my;
    return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y), mean(p => dx(p) * dy(p)) / (Math.sqrt(mean(p => dx(p) ** 2) * mean(p => dy(p) ** 2)) || 1)].map(v => +v.toFixed(2)); }); });
  h.remove(); return out;
}, svgs);

const SIDES = [0, 1, 2, 3], REACH = 16, gap = (a, b) => Math.max(...SIDES.map(i => Math.abs(a[i] - b[i])));
/** Index in `now` for every remembered part, or null where nothing matches convincingly. */
export function bind(was, now) {
  const to = was.map(() => null), used = new Set();
  const pairs = was.flatMap((a, i) => now.map((b, j) => [gap(a, b) + 6 * Math.abs(a[4] - b[4]) + (i === j ? 0 : .01), i, j])).sort((x, y) => x[0] - y[0]);
  for (const [, i, j] of pairs) if (to[i] === null && !used.has(j) && gap(was[i], now[j]) <= REACH) { to[i] = j; used.add(j); }
  return to;
}
