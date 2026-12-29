// One icon becomes another. Nothing here is written per icon.
// Every shape is a row of points with a home, where it is drawn, and an away, where it is while it is not there. The old drawing goes from home to away, the new one from away to home.
// A shape with ink in common with the other drawing has its away on the nearest ink there: what both share stands still, a gap opens and closes at its ends. Any other shape turns into one of the same bend.
// With no partner either, it draws back along itself into the point where it starts, or out of it. Filled drawings do the same when they are plain shapes; otherwise the edge of the new one crosses the old one once.
import { edge } from './player.js';
const N = 80, far = ([a, b], [c, d]) => (a - c) ** 2 + (b - d) ** 2, mix = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t), clamp = v => Math.min(1, Math.max(0, v)); let uid = 0;

/** Shapes as points in the coordinates of top. */
export const read = (top, shapes) => shapes.map(e => {
  const M = top.getScreenCTM().inverse().multiply(e.getScreenCTM()), S = getComputedStyle(e), L = e.getTotalLength(), part = parseFloat(e.style.strokeDasharray) || 1, from = -parseFloat(e.style.strokeDashoffset) || 0, solid = S.stroke === 'none';
  const p = Array.from({ length: N + 1 }, (_, i) => { const r = e.getPointAtLength(L * (from + part * i / N)).matrixTransform(M); return [r.x, r.y]; });
  return { e, p, L, q: p, w: solid ? 0 : parseFloat(S.strokeWidth), bend: solid * 9 + (4.01 * Math.sqrt(far(p[0], p[N])) / L | 0) }; // bend: 0 closed .. 4 straight, 9 a closed shape that is filled
}).reverse().sort((a, b) => b.L - a.L); // the longest find a partner first, the middle one of three last
/** p: home at rest, q: home at this moment. */
function meet(X, Y) {
  for (const [a, b] of [[X, Y], [Y, X]]) { const all = b.flatMap(y => y.p); for (const x of a) { x.at = x.p.map(p => all.reduce((k, v, i) => far(p, v) < far(p, all[k]) ? i : k, 0)); x.on = x.p.map((p, i) => all[0] && far(p, all[x.at[i]]) < 36); x.near = x.on.filter(Boolean).length; x.lone = x.near < N * (x.w ? .3 : .6); } }
  for (const [a, b] of [[X, Y], [Y, X]]) { const now = b.flatMap(y => y.q), seen = {}; for (const x of a) {
    if (!x.lone) { x.away = x.at.map(i => now[i]); continue; }
    const { bend } = x, ring = !(bend % 9), same = b.filter(y => y.lone && y.bend === bend), k = seen[bend] = (seen[bend] ?? -1) + 1, z = same[ring ? k % same.length : k], y = z && z.L < 3 * x.L && x.L < 3 * z.L && z; let best = 1e9;
    x.mid = x.q[x.on[N / 2] && !x.on[0] ? N / 2 : 0]; x.c = x.q.indexOf(x.mid); if (y) for (const r of [y.q, [...y.q].reverse()]) for (let s = 0; s < (ring ? N : 1); s += 2) { const t = ring ? r.map((_, i) => r[(i + s) % N]) : r, d = t.reduce((v, p, i) => v + far(p, x.q[i]), 0); if (d < best) { best = d; x.away = t; } }
  } }
}
/** old, now: { lines, area?: shapes, or nothing when an edge has to cross; on: the elements they are }. under: the old drawing, for the edge to cross. */
export function change(top, old, now, under, route, box, ink, faint) {
  const id = 'as' + ++uid, G = under.cloneNode(), { lines: A, area: a } = old, { lines: B, area: b } = now; let cut = !a || !b; meet(A, B); if (!cut) { meet(a, b); cut = [...a, ...b].some(x => !x.lone && x.near < N - 3); }
  const hide = cut ? B.map(x => x.e) : [...B.map(x => x.e), ...now.on]; hide.forEach(e => { e.style.opacity = 0; }); top.append(G); if (cut) { top.prepend(under); [under, ...now.on].forEach((e, i) => e.setAttribute('clip-path', `url(#${id}${+!!i})`)); }
  return { s: 0, to: 1, rate: 1,
    draw(all, t) {
      const z = (a, b) => { const u = clamp((this.s - a) / (b - a)); return u * u * (3 - 2 * u); };
      const shapes = (X, came) => X.map(x => { let v = x.away ? z(0, x.lone ? .8 : .55) : came ? z(.25, 1) : z(0, .45); if (!came) v = 1 - v; const { q, c, w } = x; return v > .02 ? `<path fill="${w ? 'none' : ink}" stroke-width="${x.away ? w : w * clamp(v * 8)}" d="M${(x.away ? q.map((p, i) => (w && i && far(x.away[i - 1], x.away[i]) > 500 ? 'M' : '') + mix(x.away[i], p, v)) : w ? q.map((_, i) => q[c + (i - c) * v | 0]) : q.map(p => mix(mix(q[0], q[N / 2], .5), p, v))).join('L').replaceAll('LM', 'M')}"/>` : ''; }).join('');
      G.innerHTML = (cut ? [0, 1].map(i => `<clipPath id="${id}${i}"><path clip-rule="evenodd" d="${edge(route, box, [0, z(0, .9)], t / 130, !i)}"/></clipPath>`).join('') : `<g opacity="${faint ? .2 : 1}">${shapes(a) + shapes(b, 1)}</g>`) + `<g stroke="${ink}" stroke-linecap="round" stroke-linejoin="round">${shapes(A) + shapes(B, 1)}</g>`;
      G.setAttribute('transform', all); under.setAttribute('transform', all);
    },
    end() { G.remove(); under.remove(); hide.forEach(e => { e.style.opacity = ''; }); now.on.forEach(e => e.removeAttribute('clip-path')); } };
}
