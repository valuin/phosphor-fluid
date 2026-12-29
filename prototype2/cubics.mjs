// SVG shape markup -> [closed, x0,y0, (c1x,c1y,c2x,c2y,x,y)...] per subpath. Long pieces are split so they can bend.
const num = /[-+]?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/iy, SPLIT = 48;
const attrs = e => Object.fromEntries([...e.matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
function arc(x1, y1, rx, ry, phi, fa, fs, x2, y2) {
  if (!rx || !ry || (x1 === x2 && y1 === y2)) return [[x1, y1, x2, y2, x2, y2]];
  const s = Math.sin(phi), c = Math.cos(phi), dx = (x1 - x2) / 2, dy = (y1 - y2) / 2, X = c * dx + s * dy, Y = -s * dx + c * dy; rx = Math.abs(rx); ry = Math.abs(ry);
  const l = (X / rx) ** 2 + (Y / ry) ** 2; if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); }
  const k = (fa === fs ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * Y * Y - ry * ry * X * X) / (rx * rx * Y * Y + ry * ry * X * X))), CX = k * rx * Y / ry, CY = -k * ry * X / rx, cx = c * CX - s * CY + (x1 + x2) / 2, cy = s * CX + c * CY + (y1 + y2) / 2;
  const a0 = Math.atan2((Y - CY) / ry, (X - CX) / rx); let da = Math.atan2((-Y - CY) / ry, (-X - CX) / rx) - a0; if (fs && da < 0) da += 2 * Math.PI; if (!fs && da > 0) da -= 2 * Math.PI;
  const n = Math.max(1, Math.ceil(Math.abs(da) / (Math.PI / 2) - 1e-6)), h = da / n, t = 4 / 3 * Math.tan(h / 4), at = (u, v) => [cx + rx * c * u - ry * s * v, cy + rx * s * u + ry * c * v], out = [];
  for (let i = 0; i < n; i++) { const a = a0 + i * h, b = a + h, C = Math.cos, S = Math.sin; out.push([...at(C(a) - t * S(a), S(a) + t * C(a)), ...at(C(b) + t * S(b), S(b) - t * C(b)), ...at(C(b), S(b))]); }
  out[n - 1][4] = x2; out[n - 1][5] = y2; return out;
}
function pathOf(tag, a) {
  const v = k => +(a[k] || 0), ell = (cx, cy, rx, ry) => `M${cx + rx},${cy}A${rx},${ry},0,1,1,${cx - rx},${cy}A${rx},${ry},0,1,1,${cx + rx},${cy}Z`;
  if (tag === 'path') return a.d; if (tag === 'line') return `M${v('x1')},${v('y1')}L${v('x2')},${v('y2')}`; if (tag === 'circle') return ell(v('cx'), v('cy'), v('r'), v('r')); if (tag === 'ellipse') return ell(v('cx'), v('cy'), v('rx'), v('ry'));
  if (tag === 'polyline' || tag === 'polygon') return 'M' + a.points + (tag === 'polygon' ? 'Z' : '');
  const x = v('x'), y = v('y'), w = v('width'), h = v('height'), rx = Math.min(w / 2, a.rx != null ? v('rx') : v('ry')), ry = Math.min(h / 2, a.ry != null ? v('ry') : v('rx'));
  return rx ? `M${x + rx},${y}H${x + w - rx}A${rx},${ry},0,0,1,${x + w},${y + ry}V${y + h - ry}A${rx},${ry},0,0,1,${x + w - rx},${y + h}H${x + rx}A${rx},${ry},0,0,1,${x},${y + h - ry}V${y + ry}A${rx},${ry},0,0,1,${x + rx},${y}Z` : `M${x},${y}H${x + w}V${y + h}H${x}Z`;
}
export function cubics(el) {
  const tag = el.match(/<(\w+)/)[1], d = pathOf(tag, attrs(el)), subs = []; let i = 0, x = 0, y = 0, sx = 0, sy = 0, px, py, last = '', cur;
  const skip = () => { while (i < d.length && /[\s,]/.test(d[i])) i++; }, n = () => { skip(); num.lastIndex = i; const m = num.exec(d); if (!m) throw Error('number at ' + d.slice(i, i + 20)); i = num.lastIndex; return +m[0]; }, flag = () => { skip(); return +d[i++]; };
  const more = () => { skip(); return i < d.length && !/[a-z]/i.test(d[i]); };
  const lerp = (a, b, t) => a + (b - a) * t;
  const add = (a, b, c, e, X, Y) => { if (!cur) subs.push(cur = [0, x, y]); let k = Math.min(6, Math.ceil(Math.hypot(X - x, Y - y) / SPLIT)) || 1, P = [x, y, a, b, c, e, X, Y];
    for (; k > 1; k--) { const t = 1 / k, m = (u, v) => [lerp(P[u], P[v], t), lerp(P[u + 1], P[v + 1], t)], q = m(0, 2), r = m(2, 4), s = m(4, 6), L = (g, h) => [lerp(g[0], h[0], t), lerp(g[1], h[1], t)], u = L(q, r), w = L(r, s), z = L(u, w); cur.push(...q, ...u, ...z); P = [...z, ...w, ...s, P[6], P[7]]; }
    cur.push(...P.slice(2)); x = X; y = Y; };
  const line = (X, Y) => { if (X !== x || Y !== y || !cur) add(lerp(x, X, 1 / 3), lerp(y, Y, 1 / 3), lerp(x, X, 2 / 3), lerp(y, Y, 2 / 3), X, Y); };
  while (skip(), i < d.length) { const c = d[i++], r = c === c.toLowerCase(), C = c.toUpperCase(), ox = () => r ? x : 0, oy = () => r ? y : 0;
    if (C === 'Z') { if (cur) { line(sx, sy); cur[0] = 1; } x = sx; y = sy; cur = null; last = C; continue; }
    let first = true; do {
      if (C === 'M' && first) { x = ox() + n(); y = oy() + n(); sx = x; sy = y; cur = null; }
      else if (C === 'M' || C === 'L') { const a = ox() + n(), b = oy() + n(); line(a, b); } else if (C === 'H') line(ox() + n(), y); else if (C === 'V') line(x, oy() + n());
      else if (C === 'C') { const a = ox(), b = oy(), p = [n() + a, n() + b, n() + a, n() + b, n() + a, n() + b]; px = p[2]; py = p[3]; add(...p); }
      else if (C === 'S') { const a = ox(), b = oy(), q = /[CS]/.test(last) ? [2 * x - px, 2 * y - py] : [x, y], p = [n() + a, n() + b, n() + a, n() + b]; px = p[0]; py = p[1]; add(...q, ...p); }
      else if (C === 'Q' || C === 'T') { const a = ox(), b = oy(), q = C === 'Q' ? [n() + a, n() + b] : /[QT]/.test(last) ? [2 * x - px, 2 * y - py] : [x, y], X = n() + a, Y = n() + b; [px, py] = q; add(lerp(x, q[0], 2 / 3), lerp(y, q[1], 2 / 3), lerp(X, q[0], 2 / 3), lerp(Y, q[1], 2 / 3), X, Y); }
      else if (C === 'A') { const rx = n(), ry = n(), f = n() * Math.PI / 180, fa = flag(), fs = flag(), X = ox() + n(), Y = oy() + n(); for (const s of arc(x, y, rx, ry, f, fa, fs, X, Y)) add(...s); }
      else throw Error('command ' + c); first = false; last = C; } while (more()); }
  return subs.map(s => s.map((v, k) => k ? Math.round(v * 100) / 100 : v));
}
export const elements = svg => [...svg.matchAll(/<(?:path|circle|rect|line|polyline|polygon|ellipse)\b[^>]*\/>/g)].map(m => m[0]).filter(e => !/width="256" height="256"/.test(e));
