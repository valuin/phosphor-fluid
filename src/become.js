// One icon becomes another. Ink both drawings share stays where it is, a stroke that has moved goes there, one that is gone draws back, a new one is drawn. Filled shapes do the same by their edges.
// What is left over is crossed once by the edge of the fill. A drawing that is the old one turned, turns. Everything is read from the page, so a change can start in the middle of anything, and nothing here is written per icon.
import { NS, SHAPE, UP, bare, clamp, edge, settled, smooth, step } from './player.js';
const GAP = 3, NEAR = 3.2, C = 128; // icon units between two points; how close counts as the same ink; the middle
const mix = (a, b, t) => a + (b - a) * t, last = p => p.length / 2 - 1, spin = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const at = (p, k) => { const i = Math.min(last(p) - 1, k | 0), t = k - i; return [mix(p[2 * i], p[2 * i + 2], t), mix(p[2 * i + 1], p[2 * i + 3], t)]; };
const part = (p, a, b, n) => Array.from({ length: n + 1 }, (_, i) => at(p, mix(a, b, i / n))).flat();
const span = ls => { const P = ls.flatMap(l => l.p), X = P.filter((_, i) => i % 2 < 1), Y = P.filter((_, i) => i % 2); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; };
const middle = p => { let x = 0, y = 0; for (let i = 0; i < p.length; i += 2) { x += p[i]; y += p[i + 1]; } return [2 * x / p.length, 2 * y / p.length]; };
const make = (n, a = {}) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };

// --- Reading. A stroke is { p: where it belongs, q: where it is now, w: its width, cap: how its ends look, e: the element it came from, hole: how many shapes it lies in, core: the middle of the line it is an edge of }.
/** The lines of a drawn shape as points close together, one list for each piece. The browser can do this too, but measures the whole path again for every point. */
export function trace(e) {
  const v = k => +(e.getAttribute(k) || 0), oval = (x, y, a, b) => `M${x - a} ${y}A${a} ${b} 0 1 1 ${x + a} ${y}A${a} ${b} 0 1 1 ${x - a} ${y}Z`, box = (x, y, w, h, q) => { const a = Math.min(q, w / 2), b = Math.min(q, h / 2), c = `A${a} ${b} 0 0 1 `; return q ? `M${x + a} ${y}H${x + w - a}${c}${x + w} ${y + b}V${y + h - b}${c}${x + w - a} ${y + h}H${x + a}${c}${x} ${y + h - b}V${y + b}${c}${x + a} ${y}Z` : `M${x} ${y}H${x + w}V${y + h}H${x}Z`; }, size = k => parseFloat(e.style[k]) || v(k); // a size in the style is one that shows a number
  const d = { path: () => e.getAttribute('d'), line: () => `M${v('x1')} ${v('y1')}L${v('x2')} ${v('y2')}`, circle: () => oval(v('cx'), v('cy'), v('r'), v('r')), ellipse: () => oval(v('cx'), v('cy'), v('rx'), v('ry')), rect: () => box(v('x'), v('y'), size('width'), size('height'), v('rx') || v('ry')), polyline: () => 'M' + e.getAttribute('points'), polygon: () => `M${e.getAttribute('points')}Z` }[e.localName]();
  const out = []; let p, x = 0, y = 0, x0 = 0, y0 = 0, cx, cy; const to = (a, b) => { p.push(x = a, y = b); }, curve = (a, b, c, d, X, Y) => { const n = Math.ceil((Math.hypot(a - x, b - y) + Math.hypot(c - a, d - b) + Math.hypot(X - c, Y - d)) / 4) + 2, sx = x, sy = y; for (let i = 1; i <= n; i++) { const t = i / n, u = 1 - t, A = u * u * u, B = 3 * u * u * t, C = 3 * u * t * t, D = t * t * t; to(A * sx + B * a + C * c + D * X, A * sy + B * b + C * d + D * Y); } cx = c; cy = d; };
  const arc = (r, q, tilt, large, sweep, X, Y) => { if (!r || !q || X === x && Y === y) return to(X, Y); const f = tilt * Math.PI / 180, [a, b] = spin((x - X) / 2, (y - Y) / 2, -f), k = Math.max(1, Math.hypot(a / r, b / q)), R = r * k, Q = q * k, m = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (R * Q) ** 2 / ((R * b) ** 2 + (Q * a) ** 2) - 1)), g = m * R * b / Q, h = -m * Q * a / R, [ox, oy] = spin(g, h, f), mx = ox + (x + X) / 2, my = oy + (y + Y) / 2, s = Math.atan2((b - h) / Q, (a - g) / R); let w = Math.atan2((-b - h) / Q, (-a - g) / R) - s; if (sweep && w < 0) w += 2 * Math.PI; if (!sweep && w > 0) w -= 2 * Math.PI; const n = Math.ceil(Math.abs(w) * Math.max(R, Q) / 3) + 1; for (let i = 1; i < n; i++) { const [u, v] = spin(R * Math.cos(s + w * i / n), Q * Math.sin(s + w * i / n), f); p.push(mx + u, my + v); } to(X, Y); };
  for (const [, c, rest] of d.matchAll(/([a-z])([^a-z]*)/gi)) {
    const N = (rest.match(/-?(?:\d*\.\d+|\d+)/g) || []).map(Number), k = c.toLowerCase(), size = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, a: 7, z: 0 }[k]; if (k === 'z') { to(x0, y0); continue; }
    for (let i = 0; i < N.length; i += size) { const a = N.slice(i, i + size), X = c === k ? x : 0, Y = c === k ? y : 0, b = a.map((v, j) => v + (j % 2 ? Y : X)); if (k !== 'c' && k !== 's') cx = cy = undefined;
      if (k === 'm' && !i) { out.push(p = []); to(...b); x0 = x; y0 = y; } else { if (!p || !p.length) out.push(p = [x, y]); if (k === 'm' || k === 'l') to(...b); else if (k === 'h') to(b[0], y); else if (k === 'v') to(x, a[0] + Y); else if (k === 'c') curve(...b); else if (k === 's') curve(cx === undefined ? x : 2 * x - cx, cx === undefined ? y : 2 * y - cy, ...b); else if (k === 'q') curve(x + (b[0] - x) * 2 / 3, y + (b[1] - y) * 2 / 3, b[2] + (b[0] - b[2]) * 2 / 3, b[3] + (b[1] - b[3]) * 2 / 3, b[2], b[3]); else arc(a[0], a[1], a[2], a[3], a[4], a[5] + X, a[6] + Y); } }
  }
  return out;
}
/** The stretch a..b (0..1) of a list of points, evenly spaced. */
export function walk(p, a = 0, b = 1) {
  const S = [0]; for (let i = 2; i < p.length; i += 2) S.push(S[i / 2 - 1] + Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1])); const L = S[S.length - 1], n = Math.max(2, Math.ceil(L * (b - a) / GAP)); let k = 0;
  return Array.from({ length: n + 1 }, (_, i) => { const s = L * mix(a, b, i / n); while (k < S.length - 2 && S[k + 1] < s) k++; const t = clamp((s - S[k]) / (S[k + 1] - S[k] || 1)); return { x: mix(p[2 * k], p[2 * k + 2] ?? p[2 * k], t), y: mix(p[2 * k + 1], p[2 * k + 3] ?? p[2 * k + 1], t) }; });
}
/** A filled shape is closed, whether its path says so or not. */
const shut = L => Math.hypot(L[0] - L[L.length - 2], L[1] - L[L.length - 1]) < .01 ? L : [...L, L[0], L[1]];
const put = (m, P) => P.flatMap(p => [m.a * p.x + m.c * p.y + m.e, m.b * p.x + m.d * p.y + m.f]), ONE = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
/** The stretches of a line that are drawn, 0..1. */
const inked = e => { const D = e.style.strokeDasharray.match(/[\d.]+/g)?.map(Number), z = -parseFloat(e.style.strokeDashoffset) || 0; return D ? [[z, z + D[0]], ...(D[2] ? [[z + D[0] + D[1], z + D[0] + D[1] + D[2]]] : [])] : [[0, 1]]; };
/** The edges of a line w wide: one around it, or an outer and an inner one if the line is closed. Nothing if it bends too sharply to be followed. */
function around(P, w, round) {
  const n = P.length - 1, ring = Math.hypot(P[0].x - P[n].x, P[0].y - P[n].y) < .01, way = i => Math.atan2(P[i + 1].y - P[i].y, P[i + 1].x - P[i].x), bend = [], A = [way(0)]; for (let i = 1; i < n; i++) { const b = way(i) - way(i - 1); bend.push(b - 2 * Math.PI * Math.round(b / 2 / Math.PI)); A.push(way(i - 1) + bend[i - 1] / 2); } if (bend.some(b => Math.abs(b) > .6)) return;
  A.push(way(n - 1) + (bend[n - 2] || 0) / 2); if (!ring) A[0] -= (bend[0] || 0) / 2; else { const b = way(0) - way(n - 1); A[0] = A[n] = way(n - 1) + (b - 2 * Math.PI * Math.round(b / 2 / Math.PI)) / 2; }
  const by = (i, a) => [P[i].x + w / 2 * Math.cos(a), P[i].y + w / 2 * Math.sin(a)], side = s => P.flatMap((_, i) => by(i, A[i] + s * Math.PI / 2)), end = i => round ? Array.from({ length: 7 }, (_, k) => by(i, A[i] + (i ? 1 : -1) * Math.PI / 2 - Math.PI * (k + 1) / 8)).flat() : [], back = p => p.reduce((o, _, i) => i % 2 ? o : [p[i], p[i + 1], ...o], []);
  if (ring) return [side(1), side(-1)].map(p => [p, span([{ p }])]).sort(([, a], [, b]) => b[2] - b[0] - a[2] + a[0]).filter(([, b]) => b[2] - b[0] > 1).map(([p]) => p);
  return [shut([...side(1), ...end(n), ...back(side(-1)), ...(round ? end(0) : [])])];
}
const PALE = '[opacity="0.2"],[opacity="0.3"]', shade = e => !!e.closest(PALE), seen = (g, pale) => [...g.querySelectorAll(SHAPE)].filter(e => shade(e) === pale && !e.closest('defs,clipPath,mask,[data-fill],[style*="y: none"],[style*="hidden"]'));
const read = (top, list) => list.map(e => {
  const own = e.transform.baseVal.consolidate()?.matrix || ONE, M = top.getScreenCTM().inverse().multiply(e.getScreenCTM()), s = getComputedStyle(e), k = Math.hypot(M.a, M.b), pale = shade(e), o = pale ? 1 : +(e.closest('[data-line]')?.getAttribute('opacity') ?? 1) * (e.closest('[data-ml]')?.getAttribute('opacity') ?? 1);
  if (!pale && s.stroke === 'none') { if (e.localName !== 'circle') return []; const b = e.getBBox(), c = { x: b.x + b.width / 2, y: b.y + b.height / 2 }; return [{ p: put(own, [c, c]), q: put(M, [c, c]), w: b.width * k, o, e }]; } // a dot is a line without length; anything else without a line is not ink, like the empty square every official file starts with
  const [l] = trace(e), L = pale ? shut(l) : l, cap = shut(l) === l && parseFloat(s.strokeWidth) < 32 ? 'round' : s.strokeLinecap; // cap: a closed line has no ends, but is drawn here as if it had; one as wide as a pie is deep would bulge
  return inked(e).map(([a, b]) => { const P = walk(L, a, b); return { p: put(own, P), q: put(M, P), w: pale ? 0 : parseFloat(s.strokeWidth) * k, cap, o, e, hole: 0 }; });
}).flat();
const inside = ([x, y], p) => { let v = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if (p[i + 1] > y !== p[j + 1] > y && x < (p[j] - p[i]) * (y - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) v = !v; return v; };
/** The edges of a filled drawing, one closed line each. value: the number it shows. at(part): where a part of it is now. */
function loops(top, icon, value, at) {
  const { base, own, badge } = icon.cut, g = make('g'), whole = base === undefined || badge, shows = icon.of?.value; g.innerHTML = whole ? bare(shows ? shows.write(icon.fill, value) : icon.fill) : (base && `<path d="${base}"/>`) + [...new Map(own.map(([d, i, , shared]) => [d, shared ? -1 : i]))].map(([d, i]) => `<path d="${d}" data-i="${i}"/>`).join(''); top.append(g);
  const now = p => { const s = []; for (let i = 0; i < p.length; i += 2) s.push({ x: p[i], y: p[i + 1] }); return s; }, plain = [], lines = [];
  for (const e of g.querySelectorAll(SHAPE)) if (e.style.visibility !== 'hidden') { const m = e.transform.baseVal.consolidate()?.matrix || ONE, part = e.dataset.i ?? -1, w = e.getAttribute('fill') === 'none' && +e.getAttribute('stroke-width'), even = p => put(m, walk(p));
    for (const L of trace(e)) if (!w) plain.push({ p: even(shut(L)), part, w: 0 }); else for (const [a, b] of inked(e)) { const P = walk(L, a, b), cap = e.getAttribute('stroke-linecap'); lines.push({ p: put(m, [...P, ...[...P].reverse()]), part, w, edges: cap !== 'square' && around(P, w, cap === 'round')?.map(even) }); } } // a line in a filled drawing is a shape that goes there and back, or has edges of its own
  g.remove(); const all = plain.filter(l => l.p.length > 6), list = [], within = (p, o) => now(p).every(({ x, y }) => inside([x, y], o)), wide = l => l.w >= 32 && l.edges?.length === 1; for (const l of all) l.hole = all.filter(o => o !== l && inside(l.p, o.p)).length;
  const size = ({ edges: [p] }) => { const [x, y, X, Y] = span([{ p }]); return (X - x) * (Y - y); }, frame = lines.filter(l => l.edges?.length === 2 && !wide(l)).sort((a, b) => size(b) - size(a)).slice(0, 1).find(({ edges: [p] }) => all.every(l => !l.hole && within(l.p, p))), rim = frame?.edges[0]; // a closed line around everything else is ink with a hole in it, as in Phosphor's own drawings
  if (frame) list.push(...frame.edges.map((p, hole) => ({ ...frame, core: frame.p, p, hole, w: 0 }))); for (const l of all) list.push(rim ? { ...l, hole: 2 } : l);
  for (const l of lines) if (l !== frame && !lines.some(o => o !== l && wide(o) && within(l.p, o.edges[0]))) { if (wide(l)) list.push({ ...l, p: l.edges[0], w: 0, hole: 2 }); else if (l.edges?.length === 1 && rim && !now(l.edges[0]).some(({ x, y }) => inside([x, y], rim))) list.push({ ...l, p: l.edges[0], w: 0, hole: 0 }); else list.push({ ...l, hole: 2 }); }
  return list.map(({ p, part, w, hole, core }) => ({ p, core, q: at ? put(at(part), now(p)) : p, w, o: 1, hole }));
}

// --- Planning.
/** The closest place on a set of strokes: [distance, stroke, how far along]. max: further away does not matter. */
function near(x, y, set, w, max = 1e9) {
  let best = [max]; for (const l of set) { if (w && Math.abs(l.w - w) > 6) continue; const { p } = l, n = p.length - 2, g = l.g ??= p.reduce((m, v, i) => i > 1 && !(i % 2) ? Math.max(m, Math.hypot(v - p[i - 2], p[i + 1] - p[i - 1])) : m, .01); // the longest step along it
    for (let i = 0; i < n; i += 2) { const a = p[i], b = p[i + 1], far = Math.hypot(x - a, y - b) - g - best[0]; if (far > 0) { i += 2 * Math.floor(far / g); continue; } const c = p[i + 2] - a, d = p[i + 3] - b, u = clamp(((x - a) * c + (y - b) * d) / (c * c + d * d || 1)), r = Math.hypot(x - a - c * u, y - b - d * u); if (r < best[0]) best = [r, l, i / 2 + u]; } }
  return best;
}
/** Cut a stroke where it enters or leaves the ink of the others. kept: this stretch is in both drawings. a, b: something of it goes on at that end. */
function runs(l, set) {
  let { p, q } = l, n = last(p); const ring = n > 2 && Math.hypot(p[0] - p[2 * n], p[1] - p[2 * n + 1]) < 2, on = Array.from({ length: n + 1 }, (_, i) => near(p[2 * i], p[2 * i + 1], set, l.w, NEAR)[0] < NEAR);
  const groups = () => { const g = []; on.forEach((v, i) => { if (!i || v !== on[i - 1]) g.push([i, i, v]); else g[g.length - 1][1] = i; }); return g; };
  if (n > 2) for (const [a, b, v] of groups()) if (b - a < (v ? 7 : 3) && b - a < n) for (let i = a; i <= b; i++) on[i] = !v; // crossing a line is not lying on it
  if (ring && on.includes(true) && on.includes(false)) { const k = on.findIndex((v, i) => i && v !== on[i - 1]), turn = a => [...a.slice(2 * k, 2 * n), ...a.slice(0, 2 * k + 2)]; p = turn(p); q = turn(q); on.pop(); on.push(...on.splice(0, k)); on.push(on[0]); on[n] = !on[0]; }
  const g = groups(), cutUp = g.length > 1; return g.map(([a, b, kept], i) => { a = Math.max(0, a - (!kept && i > 0)); b = Math.min(n, b + (!kept && i < g.length - 1)); const cut = s => s.slice(2 * a, 2 * b + 2); return { ...l, p: cut(p), q: cut(q), kept, ring: ring && !cutUp, a: i > 0 || ring && cutUp, b: i < g.length - 1 || ring && cutUp }; });
}
/** The best way for stroke a to become stroke b, or nothing if they have little to do with each other. */
function fit(a, b) {
  const la = last(a.p) || 1, lb = last(b.p) || 1, short = Math.min(la, lb) * GAP; if (a.ring !== b.ring || a.hole !== b.hole || short / Math.max(la, lb) / GAP < .3) return;
  const n = 48, P = part(a.q, 0, last(a.q), n), R = part(a.p, 0, last(a.p), n), Q = part(b.p, 0, last(b.p), n), ca = middle(R), cb = middle(Q), tied = a.a || a.b || b.a || b.b, far = Math.hypot(ca[0] - cb[0], ca[1] - cb[1]); let best;
  for (const way of [1, -1]) for (let s = 0; s < (a.ring ? n : 1); s += 2) {
    const j = i => a.ring ? ((way * i + s) % n + n) % n : way > 0 ? i : n - i; let x = 0, y = 0, off = 0; const X = [], Y = [];
    for (let i = 0; i <= n; i++) { const u = R[2 * j(i)] - ca[0], v = R[2 * j(i) + 1] - ca[1], c = Q[2 * i] - cb[0], d = Q[2 * i + 1] - cb[1]; x += u * c + v * d; y += u * d - v * c; X.push(u, v); Y.push(c, d); }
    const turn = tied || a.ring ? 0 : Math.atan2(y, x); for (let i = 0; i <= n; i++) { const [u, v] = spin(X[2 * i], X[2 * i + 1], turn); off += Math.hypot(u - Y[2 * i], v - Y[2 * i + 1]) / (n + 1); }
    const cost = off + Math.abs(turn) * 14 + far * .3; if (!best || cost < best.cost) best = { cost, off, go: [Array.from({ length: n + 1 }, (_, i) => [P[2 * j(i)], P[2 * j(i) + 1]]).flat(), Q, turn, ca, cb] };
  }
  return best.off < short * (tied ? .2 : a.ring && !(a.hole % 2) ? .22 : .06) && far < 100 ? best : undefined;
}
const act = ([a, b, c, d], x, y) => [C + a * (x - C) + b * (y - C), C + c * (x - C) + d * (y - C)];
const covers = (A, B, m) => A.every(({ p }) => { let miss = 0; for (let i = 0; i < p.length && miss < p.length / 40; i += 2) miss += near(...act(m, p[i], p[i + 1]), B, 0, 5)[0] > 4; return miss < p.length / 40; });
const TURNS = [[-1, 0, 0, -1], [0, -1, 1, 0], [0, 1, -1, 0]], FLIPS = [[1, 0, 0, -1], [-1, 0, 0, 1]];
/** The strokes that hang together with something that changes. */
const astir = (all, by) => { const sets = []; for (const l of all) { const hit = sets.filter(s => s.some(o => [0, last(l.p)].some(k => near(...at(l.p, k), [o], 0, 6)[0] < 6) || [0, last(o.p)].some(k => near(...at(o.p, k), [l], 0, 6)[0] < 6))); hit.forEach(s => sets.splice(sets.indexOf(s), 1)); sets.push([l, ...hit.flat()]); } return sets.filter(s => s.some(l => runs(l, by).some(r => !r.kept))).flat(); };
/** Is what changes the old thing turned about the middle, or mirrored? [matrix, old strokes, new strokes] */
function turned(A, B, alike, led) {
  const a = astir(A, B), b = astir(B, A), mid = s => { const [x, y, X, Y] = span(s); return Math.hypot((x + X) / 2 - C, (y + Y) / 2 - C) < 18; }, is = (a, b) => m => covers(a, b, m) && covers(b, a, [m[0], m[2], m[1], m[3]]);
  if (!a.length || !b.length) return; const t = led ? is(a, b)(led.turn) && led.turn : mid(a) && mid(b) && TURNS.find(is(a, b)); if (t) return [t, a, b]; const f = !alike && FLIPS.find(is(A, B)); return f && [f, A, B];
}
/** What each stroke does. A: strokes of the old drawing, B: of the new one. area: they are the edges of filled shapes; 'shade': of the pale kind; 'live': caught on their way, so there is no old drawing left to cross. rest: how far the old drawing is still turned from where it belongs. led: the turn its lines make, for the shades behind them. same: one icon in two outline weights, which is never a turn. */
function plan(A, B, area, rest = 0, led, same) {
  const share = r => r.reduce((v, l) => v + l.kept * last(l.p), 0) / r.reduce((v, l) => v + last(l.p), 1), all = (of, by) => of.flatMap(l => runs(l, by)), out = []; let old = all(A, B), now = all(B, A);
  const alike = share(old) >= .35 && share(now) >= .35, turn = !same && turned(A, B, alike || area === 'shade', led), free = r => r.filter(l => !l.kept), one = free(now)[0], two = free(old)[0];
  const stay = l => { const from = []; let off = 0, o = 1; for (let i = 0; i < l.p.length; i += 2) { const [, m, k] = near(l.p[i], l.p[i + 1], A, l.w), [x, y] = at(m.q, k); o = Math.min(o, m.o); off = Math.max(off, Math.hypot(x - l.p[i], y - l.p[i + 1])); from.push(x, y); } out.push({ ...l, still: off < NEAR && o > .95, o: [o, 1], w: [l.w, l.w], z: [0, .7], go: [from, l.p, 0, [0, 0], [0, 0]] }); };
  if (turn) {
    const [m, a, b] = turn, [k, l, n, o] = m, flat = k + o === 0 && !l; let angle = led ? led.angle : flat ? 0 : Math.atan2(n, k) - rest; const P = b.flatMap(l => l.p), [x0, y0, x1, y1] = span(b), lean = (x0 + y0 + x1 + y1) / 2 - 2 * C, [x, y] = middle(P), side = Math.abs(lean) > 2 ? lean : x + y - 2 * C; if (!flat && !led) { if (!l && !rest) angle = side < 0 ? Math.PI : -Math.PI; if (Math.abs(angle) > Math.PI + .01) angle -= Math.sign(angle) * 2 * Math.PI; } // half a turn goes back the way it came
    for (const s of b) { const from = []; for (let i = 0; i < s.p.length; i += 2) { const [, r, j] = near(...act([k, n, l, o], s.p[i], s.p[i + 1]), a); from.push(...at(r.q, j)); } out.push({ ...s, o: [1, 1], flat: area && flat, w: [s.w, s.w], z: [0, 1], go: [from, s.p, angle, [C, C], [C, C]] }); }
    now.filter(l => !b.some(s => s.e === l.e && s.p.length >= l.p.length && near(l.p[0], l.p[1], [s])[0] < 1)).forEach(stay); return { list: out, turn: m, angle };
  }
  const ring = l => ({ ...l, ring: true }), twins = area && A.length === B.length && B.every(b => A.some(a => fit(ring(a), ring(b))?.off < (area === 'shade' ? 99 : 8))); // the same shapes, a little different
  if (area && area !== 'live' && alike && !twins && !(free(old).length === 1 && free(now).length === 1 && one.ring && two.ring && fit(two, one))) { const d = [...free(old), ...free(now)]; return d.length ? { box: span(d).map((v, i) => v + (i < 2 ? -8 : 8)) } : { list: [], same: true }; } // only the difference has to be crossed
  if (!alike || area) { old = all(A, []); now = all(B, []); } // a third in common, or it is another thing
  const size = l => last(l.p) + Math.hypot(middle(l.p)[0] - C, middle(l.p)[1] - C) / 60, big = (a, b) => size(b) - size(a), used = []; let gone = free(old).sort(big), fresh = free(now).sort(big); const kept = now.filter(l => l.kept); kept.forEach(stay);
  const go = (a, b, f) => out.push({ e: b.e, hole: b.hole, cap: a.cap === b.cap ? b.cap : 'round', w: [a.w, b.w], o: [a.o, 1], z: [0, .85], go: f.go });
  for (const a of gone) { let top; for (const b of fresh) { const f = fit(a, b); if (f && (!top || f.cost < top[1].cost - .5)) top = [b, f]; } if (top) { go(a, ...top); fresh = fresh.filter(b => b !== top[0]); used.push([a, top[0]]); } }
  gone = gone.filter(a => !used.some(u => u[0] === a)); // then one closed shape may come apart into several, and several may close into one
  fresh = fresh.filter(b => { const u = b.ring && used.find(u => u[0].ring && fit(u[0], b)); if (u) go(u[0], b, fit(u[0], b)); return !u; }); gone = gone.filter(a => { const u = a.ring && used.find(u => u[1].ring && fit(a, u[1])); if (u) go(a, { ...u[1], e: null }, fit(a, u[1])); return !u; });
  // What is left withdraws into what stays, or is drawn out of it; a long one, or one with nothing to hold on to, along itself the way it is written.
  const loose = (l, come) => { const n = last(l.p), p = come ? l.p : l.q, touch = k => near(...at(l.p, k), kept, 0, 9)[0] < 9, ends = l.a && l.b ? [[0, n / 2, 0], [n, n / 2, n]] : [[0, n, l.a || l.cap === 'butt' ? 0 : l.b ? n : n * GAP > 215 ? 0 : n > 2 && touch(n / 2) ? n / 2 : touch(0) ? 0 : touch(n) ? n : 0]], both = l.core && (come ? fresh : gone).some(o => o !== l && o.core === l.core), mid = both ? p.flatMap((_, i) => { if (i % 2) return []; const [, m, k] = near(p[i], p[i + 1], [{ p: l.core }]); return at(m.p, k); }) : middle(p); // a ring that comes or goes as a whole does so by its width
    for (const [a, b, c] of ends) out.push({ e: come && l.e, hole: l.hole, cap: l.cap, ring: l.ring, w: come ? [0, l.w] : [l.w, 0], o: [l.o, l.o], z: come ? [.15, .95] : [0, .6], come, ...(n < 3 || area ? { grow: [p, mid] } : { cut: [p, Math.min(a, b), Math.max(a, b), c] }) }); };
  gone.forEach(l => loose(l, false)); fresh.forEach(l => loose(l, true)); return { list: out };
}

/** The points and width of one stroke at moment s of the change, 0..1. */
function pose({ w, z, go, cut, grow, come, flat }, s, b) {
  const u = clamp((s - z[0]) / (z[1] - z[0]));
  if (go) { const [from, to, turn, ca, cb] = go, m = step(u ** 1.3, b), d = []; if (u === 1) return [to, w[1]]; const cx = mix(ca[0], cb[0], m), cy = mix(ca[1], cb[1], m); for (let i = 0; i < to.length; i += 2) { if (turn) { const [x, y] = spin(from[i] - ca[0], from[i + 1] - ca[1], turn), [X, Y] = spin(mix(x, to[i] - cb[0], m), mix(y, to[i + 1] - cb[1], m), turn * (m - 1)); d.push(cx + X, cy + Y); } else d.push(mix(from[i], to[i], m), mix(from[i + 1], to[i + 1], m)); } return [d, flat ? 14 * Math.sin(Math.PI * clamp(m)) : mix(...w, clamp(m))]; } // a filled shape turning over never gets thinner than a line
  const m = smooth(u), v = come ? m : 1 - m, W = Math.max(...w) * clamp(v * 8 - .3); if (grow) return [grow[0].map((x, i) => mix(grow[1][i % grow[1].length], x, v)), W];
  const [p, a, e, c] = cut; return [part(p, mix(c, a, v), mix(c, e, v), Math.max(2, Math.ceil((e - a) * v))), W];
}
const text = p => { let s = 'M'; for (let i = 0; i < p.length; i += 2) s += `${i ? 'L' : ''}${p[i].toFixed(1)} ${p[i + 1].toFixed(1)}`; return s; };
let uid = 0;

/** The change itself. g: the player, already holding the new icon. was: what the place shows now, from now(). */
export class Swap {
  constructor(g, was) {
    const { icon, look } = g, art = g.host.innerHTML, top = this.top = g.open(''), old = make('g'), now = make('g'), solid = this.solid = look === 1; this.look = look; now.innerHTML = art; top.append(old, now); old.append(...was.nodes); this.now = now; this.ink = icon.ink || 'currentColor'; this.strokes = []; this.edges = []; this.bounce = g.c.bounce * .55;
    const more = i => i.line.split('<').length, leaves = more(was.icon) > more(icon), [r, x, y] = (leaves ? was.icon : icon).pour || UP; this.route = !leaves ? [r, x, y] : r === 'go' ? [r, -x, -y] : [{ out: 'in', in: 'out', sweep: 'unsweep', unsweep: 'sweep' }[r], x, y]; // the drawing that has more leaves the way it came
    this.unit = 1.5 * 256 / (top.getBoundingClientRect().width || 256); const plain = !was.mixed && was.solid === solid; let from = [old], to = [now]; this.box = [0, 0, 256, 256];
    if (plain && solid) { const A = was.edges || loops(top, was.icon, was.value, was.at); if (this.area(plan(A, loops(top, icon, g.live?.shown), was.edges ? 'live' : true, was.angle), now)) from = to = []; }
    if (plain && !solid) {
      const A = [...(was.strokes || []), ...read(top, seen(old, false))], B = read(top, seen(now, false)), lines = plan(A, B, false, was.angle, undefined, icon.of && icon.of === was.icon.of); this.angle = lines.angle; seen(old, false).forEach(e => e.remove());
      const kept = new Set(B.filter(b => { const l = lines.list.filter(l => l.e === b.e); return l.length === 1 && l[0].still && l[0].p.length === b.p.length; }).map(b => b.e)), pen = make('g', { fill: 'none', stroke: this.ink, 'stroke-linejoin': 'round' }); // a stroke that stays as it is remains the official one
      for (const l of lines.list) if (!kept.has(l.e)) { l.path = make('path', { 'stroke-linecap': l.cap ?? 'round' }); pen.append(l.path); this.strokes.push(l); } B.forEach(b => kept.has(b.e) || b.e.remove()); top.append(pen); this.pen = pen;
      const one = es => es.every(e => !/m.*m/is.test(e.getAttribute('d'))), a = seen(old, true), b = seen(now, true); to = b;
      if (was.edges ? one(b) : a.length && b.length && !was.crossing && one([...a, ...b])) { const g = make('g', { opacity: b[0]?.closest(PALE).getAttribute('opacity') ?? .2 }); if (this.area(plan(was.edges || read(top, a), read(top, b), was.edges ? 'live' : 'shade', was.angle, lines.turn && lines), g, b)) { from = to = []; } } else if (!a.length && !b.length && !was.crossing) from = to = [];
    }
    if (from.length) { // both drawings side by side, one giving way to the other
      this.clips = [0, 1].map(i => { const c = make('clipPath', { id: `as${++uid}` }), p = make('path', { 'clip-rule': 'evenodd' }); c.append(p); top.append(c); const s = i ? to : from; if (s.length) { const g = make('g', { 'clip-path': `url(#as${uid})` }); s[0].before(g); g.append(...s); } return p; });
    } else old.remove();
  }
  /** Shapes that change by their edges: ink, holes in it, ink in those. False if an edge has to cross them. */
  area({ list, box, same, angle }, host, gone) {
    if (box) this.box = box; if (!list) return false; if (same || list.every(l => l.still)) return true; this.angle ??= angle; if (gone) { this.now.prepend(host); gone.forEach(e => e.remove()); } else host.replaceChildren();
    const ink = make('g'), id = `as${++uid}`, mask = make('mask', { id, maskUnits: 'userSpaceOnUse', x: -256, y: -256, width: 768, height: 768 }); mask.append(make('path', { fill: '#fff', d: 'M-256-256H512V512H-256Z' })); if (list.some(l => l.hole % 2)) { host.append(mask); ink.setAttribute('mask', `url(#${id})`); } host.append(ink);
    for (const l of list) { const c = l.hole % 2 ? '#000' : this.ink; l.path = make('path', { fill: c, stroke: c, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }); (l.hole % 2 ? mask : l.hole ? host : ink).append(l.path); this.edges.push(l); } return true;
  }
  /** s: 0..1. */
  paint(s) {
    this.s = s; for (const l of [...this.strokes, ...this.edges]) { const [p, w] = l.at = pose(l, s, this.bounce); l.path.setAttribute('d', text(p)); l.path.setAttribute('stroke-width', w.toFixed(1)); l.path.style.display = w > .1 || l.go || l.ring ? '' : 'none'; if (l.o[0] < 1) l.path.setAttribute('opacity', mix(...l.o, s)); }
    this.clips?.forEach((p, i) => p.setAttribute('d', edge(this.route, this.box, [0, smooth(clamp(s / .85))], 0, i ? 0 : this.solid ? this.unit : 1)));
  }
  /** What shows at this moment, for the change that takes over. */
  state(host) {
    const live = list => list.filter(l => l.path.style.display !== 'none').map(({ at: [q, w], go, hole = 0, o, cap }) => ({ p: go ? go[1] : q, q, w, cap, o: mix(...o, this.s), hole })), crossing = !!this.clips, left = this.angle ? this.angle * (step(clamp(this.s) ** 1.3, this.bounce) - 1) : 0; this.pen?.remove(); this.edges.forEach(l => l.path.remove()); // handed over as strokes, so not as drawings too
    return { nodes: [...host.childNodes], solid: this.solid, mixed: this.solid && crossing, crossing, angle: left, strokes: live(this.strokes), edges: this.edges.length ? live(this.edges) : undefined };
  }
}
/** What a player's place shows now. */
export function shown(g) {
  const { icon, stage, look } = g; if (g.swap) return { icon, value: g.live?.shown, ...g.swap.state(g.host) };
  return { nodes: [...g.host.childNodes], icon, value: g.live?.shown, solid: look === 1, mixed: !!stage && '' + g.level !== '' + settled(look), at: stage && look === 1 ? i => { const m = e => e?.transform.baseVal.consolidate()?.matrix || new DOMMatrix(); return DOMMatrix.fromMatrix(m(stage.layer[2][0])).multiply(m(stage.part[2][i]?.[0])); } : undefined };
}
