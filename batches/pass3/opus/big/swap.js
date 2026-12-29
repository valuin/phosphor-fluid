// One icon becomes another. Lines travel: ink in both drawings stays, a stroke that has moved goes there, one that is gone draws back into what stays, a new one is drawn.
// Areas (fills, shades) are crossed once by the new drawing's edge. A drawing that is the old one turned or mirrored turns as a whole. Nothing here is written per icon.
import { edge } from './player.js';
const SHAPE = 'path,line,circle,rect,polyline,polygon,ellipse', STEP = 5, NEAR = 3.2, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = t => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t;
const at = (p, k) => { const i = Math.min(p.length / 2 - 2, k | 0), t = k - i; return [mix(p[2 * i], p[2 * i + 2], t), mix(p[2 * i + 1], p[2 * i + 3], t)]; };
const part = (p, a, b, n) => Array.from({ length: n + 1 }, (_, i) => at(p, mix(a, b, i / n))).flat(), last = p => p.length / 2 - 1, spin = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const middle = p => { let x = 0, y = 0; for (let i = 0; i < p.length; i += 2) { x += p[i]; y += p[i + 1]; } return [2 * x / p.length, 2 * y / p.length]; };

/** Shapes as points. top: whose coordinates to use. p: as drawn, q: where they are now, w: width, o: opacity, e: the element. area: closed shapes, by their edge. */
export function read(top, shapes, area) {
  return shapes.flatMap(e => {
    let M = new DOMMatrix(), own, o = 1; for (let n = e; n !== top; n = n.parentNode) { if (n.style.display === 'none' || n.style.visibility) return []; const m = n.transform.baseVal.consolidate()?.matrix; if (m) M = DOMMatrix.fromMatrix(m).multiply(M); own ??= M; o *= n.getAttribute('opacity') ?? 1; }
    const s = getComputedStyle(e), k = Math.sqrt(Math.abs(M.a * M.d - M.b * M.c)), put = (m, a) => a.flatMap(p => [m.a * p.x + m.c * p.y + m.e, m.b * p.x + m.d * p.y + m.f]), hole = +(e.dataset.hole || 0);
    if (!area && s.stroke === 'none') { const b = e.getBBox(), c = { x: b.x + b.width / 2, y: b.y + b.height / 2 }; return [{ p: put(own, [c, c]), q: put(M, [c, c]), w: b.width * k, o, e }]; } // a dot is a line without length
    const L = e.getTotalLength(), D = e.style.strokeDasharray.match(/[\d.]+/g)?.map(Number), z = -parseFloat(e.style.strokeDashoffset) || 0;
    return (D ? [[z, z + D[0]], ...(D[2] ? [[z + D[0] + D[1], z + D[0] + D[1] + D[2]]] : [])] : [[0, 1]]).map(([a, b]) => { const n = Math.max(2, Math.ceil(L * (b - a) / STEP)), P = Array.from({ length: n + 1 }, (_, i) => e.getPointAtLength(L * mix(a, b, i / n))); return { p: put(own, P), q: put(M, P), w: area ? 0 : parseFloat(s.strokeWidth) * k, o: area ? 1 : o, e, hole }; });
  });
}
/** The shapes under root that are drawn as lines, or as shade. */
/** Shades in one piece, or nothing. */
export const shades = root => { const e = drawn(root, true); return e.some(e => /m.*m/is.test(e.getAttribute('d'))) ? undefined : e; };
export const drawn = (root, shade) => [...root.querySelectorAll(SHAPE)].filter(e => !e.closest('defs,[data-fill]') && !!e.closest('[opacity="0.2"]') === !!shade);
/** The closest place on a set of lines: [distance, line, how far along]. */
function near(x, y, set, w) { let best = [1e9]; for (const l of set) { if (w && Math.abs(l.w - w) > 6) continue; const { p } = l; for (let i = 0; i < p.length - 2; i += 2) { const a = p[i], b = p[i + 1], c = p[i + 2] - a, d = p[i + 3] - b, u = clamp(((x - a) * c + (y - b) * d) / (c * c + d * d || 1)), r = Math.hypot(x - a - c * u, y - b - d * u); if (r < best[0]) best = [r, l, i / 2 + u]; } } return best; }
/** Cut a line where it enters or leaves the ink of the others. kept: this stretch is in both drawings. */
function runs(l, set) {
  let { p, q } = l, n = last(p); const ring = n > 2 && Math.hypot(p[0] - p[2 * n], p[1] - p[2 * n + 1]) < 2, on = Array.from({ length: n + 1 }, (_, i) => near(p[2 * i], p[2 * i + 1], set, l.w)[0] < NEAR);
  const groups = () => { const g = []; on.forEach((v, i) => { if (!i || v !== on[i - 1]) g.push([i, i, v]); else g[g.length - 1][1] = i; }); return g; };
  if (n > 2) for (const [a, b, v] of groups()) if (b - a < (v ? 4 : 2) && b - a < n) for (let i = a; i <= b; i++) on[i] = !v; // crossing a line is not lying on it
  if (ring && on.includes(true) && on.includes(false)) { const k = on.findIndex((v, i) => i && v !== on[i - 1]), turn = a => [...a.slice(2 * k, 2 * n), ...a.slice(0, 2 * k + 2)]; p = turn(p); q = turn(q); on.pop(); on.push(...on.splice(0, k)); on.push(on[0]); on[n] = !on[0]; }
  const g = groups(); return g.map(([a, b, kept], i) => { a = Math.max(0, a - (!kept && i > 0)); b = Math.min(n, b + (!kept && i < g.length - 1)); const cut = s => s.slice(2 * a, 2 * b + 2); return { ...l, p: cut(p), q: cut(q), kept, ring: ring && g.length === 1, a: i > 0 || (ring && g.length > 1), b: i < g.length - 1 || (ring && g.length > 1) }; });
}
/** The best way for stroke a to become stroke b, or nothing if they have little to do with each other. */
function fit(a, b) {
  const la = last(a.p) || 1, lb = last(b.p) || 1, same = Math.min(la, lb) / Math.max(la, lb); if (a.ring !== b.ring || a.hole !== b.hole || same < .3) return;
  const n = 48, P = part(a.q, 0, last(a.q), n), ca = middle(part(a.p, 0, last(a.p), n)), cb = middle(part(b.p, 0, last(b.p), n)), tied = a.a || a.b || b.a || b.b; let best;
  const R = part(a.p, 0, last(a.p), n), far = Math.hypot(ca[0] - cb[0], ca[1] - cb[1]);
  for (const way of [1, -1]) for (let s = 0; s < (a.ring ? n : 1); s += 2) {
    const j = i => a.ring ? ((way * i + s) % n + n) % n : way > 0 ? i : n - i, Q = part(b.p, 0, last(b.p), n); let x = 0, y = 0; const X = [], Y = [];
    for (let i = 0; i <= n; i++) { const u = R[2 * j(i)] - ca[0], v = R[2 * j(i) + 1] - ca[1], c = Q[2 * i] - cb[0], d = Q[2 * i + 1] - cb[1]; x += u * c + v * d; y += u * d - v * c; X.push(u, v); Y.push(c, d); }
    const turn = tied || a.ring ? 0 : Math.atan2(y, x); let off = 0; for (let i = 0; i <= n; i++) { const [u, v] = spin(X[2 * i], X[2 * i + 1], turn); off += Math.hypot(u - Y[2 * i], v - Y[2 * i + 1]) / (n + 1); }
    const cost = off + Math.abs(turn) * 14 + far * .3; if (!best || cost < best.cost) best = { cost, off, turn, ca, cb, to: Q, from: Array.from({ length: n + 1 }, (_, i) => [P[2 * j(i)], P[2 * j(i) + 1]]).flat() };
  }
  return best.off < 5 * Math.min(la, lb) * (tied ? .2 : a.ring && !(a.hole % 2) ? .22 : .06) && far < 100 ? best : undefined;
}
const TURNS = [[0, -1, 1, 0], [0, 1, -1, 0], [1, 0, 0, -1], [-1, 0, 0, 1]], act = ([a, b, c, d], x, y) => [128 + a * (x - 128) + b * (y - 128), 128 + c * (x - 128) + d * (y - 128)];
const covers = (A, B, m) => A.every(({ p }) => { let miss = 0; for (let i = 0; i < p.length; i += 2) miss += near(...act(m, p[i], p[i + 1]), B)[0] > 4; return miss < p.length / 40; });
/** Is b simply a, turned a quarter or mirrored? */
const whole = (A, B, alike) => A.length && B.length && !(covers(A, B, [1, 0, 0, 1]) && covers(B, A, [1, 0, 0, 1])) ? TURNS.find(m => !(alike && m[0] + m[3] === 0 && !m[1]) && covers(A, B, m) && covers(B, A, [m[0], m[2], m[1], m[3]])) : undefined;

/** What each stroke does. A: lines of the old drawing, B: of the new one. */
export function plan(A, B, area) {
  const out = [], share = r => r.reduce((v, l) => v + l.kept * last(l.p), 0) / r.reduce((v, l) => v + last(l.p), 1), all = (of, by) => of.flatMap(l => runs(l, by)); let old = all(A, B), now = all(B, A);
  const alike = share(old) >= .35 && share(now) >= .35, turned = whole(A, B, alike); if (!alike) { old = all(A, []); now = all(B, []); } // a third in common, or it is another thing
  const free = r => r.filter(l => !l.kept), one = free(now)[0], two = free(old)[0];
  if (area && alike && !turned && !(free(old).length === 1 && free(now).length === 1 && one.ring && two.ring && fit(two, one))) { const P = [...old, ...now].flatMap(l => l.kept ? [] : l.p), X = P.filter((_, i) => i % 2 < 1), Y = P.filter((_, i) => i % 2); return { list: P.length ? undefined : [], box: P.length && [Math.min(...X) - 8, Math.min(...Y) - 8, Math.max(...X) + 8, Math.max(...Y) + 8] }; } // only the difference has to be crossed
  if (turned) { const [a, b, c, d] = turned, back = [a, c, b, d], turn = b ? c * Math.PI / 2 : 0, o = [128, 128]; for (const l of B) { const from = []; for (let i = 0; i < l.p.length; i += 2) { const [, m, k] = near(...act(back, l.p[i], l.p[i + 1]), A); from.push(...at(m.q, k)); } out.push({ ...l, w: [l.w, l.w], flat: area && !turn, o: 1, z: [0, .8], go: [from, l.p, turn, o, o] }); } return { list: out }; }
  const size = l => last(l.p) + (Math.hypot(middle(l.p)[0] - 128, middle(l.p)[1] - 128)) / 60; let gone = old.filter(l => !l.kept).sort((a, b) => size(b) - size(a)), fresh = now.filter(l => !l.kept).sort((a, b) => size(b) - size(a)); const used = [];
  for (const l of now) if (l.kept) { const from = []; for (let i = 0; i < l.p.length; i += 2) { const [, m, k] = near(l.p[i], l.p[i + 1], A, l.w); from.push(...at(m.q, k)); } out.push({ e: l.e, kept: 1, w: [l.w, l.w], o: 1, z: [0, .6], go: [from, l.p, 0, [0, 0], [0, 0]] }); }
  const go = (a, b, f) => out.push({ e: b.e, hole: b.hole, w: [a.w, b.w], o: a.o, z: [0, .8], go: [f.from, f.to, f.turn, f.ca, f.cb] });
  for (const a of gone) { let top; for (const b of fresh) { const f = fit(a, b); if (f && (!top || f.cost < top[1].cost - .5)) top = [b, f]; } if (top) { go(a, ...top); fresh = fresh.filter(b => b !== top[0]); used.push([a, top[0]]); } }
  gone = gone.filter(a => !used.some(u => u[0] === a));
  // One closed shape may come apart into several, and several may close into one.
  fresh = fresh.filter(b => { if (!b.ring) return true; const u = used.find(u => u[0].ring && fit(u[0], b)); if (u) go(u[0], b, fit(u[0], b)); return !u; }); gone = gone.filter(a => { if (!a.ring) return true; const u = used.find(u => u[1].ring && fit(a, u[1])); if (u) { go(a, u[1], fit(a, u[1])); out[out.length - 1].extra = 1; } return !u; });
  // What is left withdraws into what stays, or is drawn out of it; with nothing to hold on to, along itself the way it is written.
  const loose = (l, others, come) => { const n = last(l.p), p = come ? l.p : l.q, touch = k => near(...at(l.p, k), others)[0] < 9, both = l.a && l.b, ends = both ? [[0, n / 2, 0], [n, n / 2, n]] : [[0, n, l.a ? 0 : l.b ? n : n > 2 && touch(n / 2) ? n / 2 : touch(0) ? 0 : touch(n) ? n : 0]]; const mid = middle(p);
    for (const [a, b, c] of ends) out.push({ e: come && l.e, hole: l.hole, w: come ? [0, l.w] : [l.w, 0], o: l.o, z: come ? [.25, 1] : [0, .45], ...(n < 3 || area ? { grow: [p, mid], come, ring: l.ring } : { cut: [p, Math.min(a, b), Math.max(a, b), c], come }) }); };
  const stay = now.filter(l => l.kept); gone.forEach(l => loose(l, stay, false)); fresh.forEach(l => loose(l, stay, true)); return { list: out };
}

/** The points and width of one stroke at moment s of the change. */
function pose({ w, z, go, cut, grow, come, flat }, s) {
  const u = clamp((s - z[0]) / (z[1] - z[0])), m = smooth(u); let d;
  if (go) { const [from, to, turn, ca, cb] = go; if (m === 1) d = to; else { const cx = mix(ca[0], cb[0], m), cy = mix(ca[1], cb[1], m); d = []; for (let i = 0; i < to.length; i += 2) { if (turn) { const [x, y] = spin(from[i] - ca[0], from[i + 1] - ca[1], turn), [X, Y] = spin(mix(x, to[i] - cb[0], m), mix(y, to[i + 1] - cb[1], m), turn * (m - 1)); d.push(cx + X, cy + Y); } else d.push(mix(from[i], to[i], m), mix(from[i + 1], to[i + 1], m)); } } return [d, flat ? 14 * Math.sin(Math.PI * m) : mix(...w, m)]; } // a filled shape turning over never gets thinner than a line
  const v = come ? m : 1 - m, W = Math.max(...w) * clamp(v * 8 - .3); if (grow) return [grow[0].map((x, i) => mix(grow[1][i % 2], x, v)), W];
  const [p, a, b, c] = cut; return [part(p, mix(c, a, v), mix(c, b, v), Math.max(2, Math.ceil((b - a) * v))), W];
}
const text = p => { let s = 'M'; for (let i = 0; i < p.length; i += 2) s += `${i ? 'L' : ''}${p[i].toFixed(1)} ${p[i + 1].toFixed(1)}`; return s; };
const NS = 'http://www.w3.org/2000/svg', make = (n, a = {}) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; }; let uid = 0;

/** The change itself. s runs 0..1 (to: where it is heading); turning round in the middle slows down, then runs back. */
export class Swap {
  /** top: where the new drawing has been laid out. A, B: old and new lines. was, now: old and new areas. under: the old drawing without its lines, kept for as long as an edge has to cross it; old: its player, if it was moving. */
  constructor({ top, A, B, was, now, under, old, look, route, ink, box }) {
    const solid = look === 1; Object.assign(this, { old, route, box, s: 0, to: 1, rate: 1, list: [], swaps: [] }); const id = `as${++uid}`, put = (a, b) => { a.replaceWith(b); this.swaps.push([b, a]); return b; }, add = e => { top.prepend(e); this.swaps.push([e]); return e; };
    const host = B[0]?.e.closest('[data-line]') || top.querySelector('[data-out]'), groups = new Map(), stroke = l => { this.list.push(l); return l.path = make('path', { stroke: ink, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: l.o ?? 1 }); };
    for (const l of plan(A, B).list) { const e = stroke(l); e.setAttribute('fill', 'none'); if (!l.e) { host.append(e); this.swaps.push([e]); continue; } if (!groups.has(l.e)) groups.set(l.e, put(l.e, make('g'))); groups.get(l.e).append(e); }
    const { list, box: part } = was && now ? plan(was, now, true) : {}, area = solid ? [top.querySelector('[data-c="s"]')] : look ? drawn(top, true) : [], key = r => r && drawn(r, true).map(e => e.getAttribute('d') || e.outerHTML).join(); if (part) this.box = part;
    if (list && !list.length || !area.length && !under || !solid && key(top) === key(under)) return; // nothing to cross
    if (list) {
      const g = make('g', solid ? {} : { opacity: .2 }), ink0 = make('g'), holes = list.filter(l => l.hole % 2); g.append(ink0); for (const l of list) if (!(l.hole % 2)) { const e = stroke(l); e.setAttribute('fill', ink); (l.hole ? g : ink0).append(e); } if (holes.length) { const m = add(make('mask', { id: id + 'm', maskUnits: 'userSpaceOnUse', x: -256, y: -256, width: 768, height: 768 })); m.append(make('path', { fill: '#fff', d: 'M-256-256H512V512H-256Z' }), ...holes.map(l => { const e = stroke(l); e.setAttribute('fill', '#000'); e.setAttribute('stroke', '#000'); return e; })); ink0.setAttribute('mask', `url(#${id}m)`); }
      area.forEach(e => put(e, make('g'))); this.beneath = add(g); return; }
    this.clips = [0, 1].map(i => { const c = add(make('clipPath', { id: id + i })), p = make('path', { 'clip-rule': 'evenodd' }); c.append(p); return p; });
    area.forEach(e => put(e, make('g', { 'clip-path': `url(#${id}1)` })).append(e)); if (under) { const g = add(make('g', { 'clip-path': `url(#${id}0)` })); g.append(this.beneath = under); }
  }
  /** ms: how long the whole change takes. all: the movement of the whole new icon, which the old one shares. */
  paint(dt, ms, all, t) {
    this.rate += (2 * this.to - 1 - this.rate) * (1 - Math.exp(-dt / 45)); this.s = clamp(this.s + this.rate * dt / ms); const { s } = this; this.old?.paint(t);
    for (const l of this.list) { const [p, w] = pose(l, s); l.path.setAttribute('d', text(p)); l.path.setAttribute('stroke-width', w.toFixed(1)); l.path.style.display = w > .1 || l.go || l.ring ? '' : 'none'; }
    this.beneath?.setAttribute('transform', all); this.clips?.forEach((p, i) => p.setAttribute('d', edge(this.route, this.box, [0, smooth(clamp(s / .85))], t / 130, !i)));
  }
  get done() { return this.to ? this.s >= 1 : this.s <= 0; }
  /** The new drawing is there: leave nothing behind. */
  finish() { this.swaps.reverse().forEach(([a, b]) => b ? a.replaceWith(b) : a.remove()); }
}
/** Which way an edge crosses: along the slash when there is one to draw, backwards when it goes; otherwise the way this icon fills. */
export const routeOf = (was, now, pour) => { const a = /slash/i.test(now), b = /slash/i.test(was); return a === b ? pour || ['go', 0, -1] : ['go', ...[.673, .74].map(v => a ? v : -v)]; };
