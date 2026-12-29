// How one drawing relates to another, from two ink signatures (n x n cells of the regular outline, 1 = ink).
// Returns ['flip', sx, sy] | ['turn', degrees] | ['go', dx, dy] (shared ink stays, the difference crosses that way) | null (unrelated).
export function relate(A, B, n = 16, T = [.7, .45, .35, 6.4]) {
  const N = n * n, m = n - 1, at = [(x, y) => [m - x, y], (x, y) => [x, m - y], (x, y) => [m - y, x], (x, y) => [y, m - x], (x, y) => [m - x, m - y]], how = [['flip', -1, 1], ['flip', 1, -1], ['turn', 90], ['turn', -90], ['turn', 180]];
  let a = 0, b = 0, s = 0; for (let i = 0; i < N; i++) { a += A[i]; b += B[i]; s += A[i] & B[i]; }
  if (s < .7 * Math.min(a, b)) for (let k = 0; k < 5; k++) { let miss = 0; for (let i = 0; i < N; i++) { const [x, y] = at[k](i % n, i / n | 0); miss += A[i] ^ B[x + y * n]; } if (miss <= .1 * (a + b)) return how[k]; }
  if (!(s >= T[0] * Math.min(a, b) && s >= T[1] * Math.max(a, b) || s >= .93 * Math.min(a, b) && s >= .15 * Math.max(a, b))) return null; // most of both, or one inside the other
  // centroids of what leaves (0), what arrives (1) and what stays (2)
  const c = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; for (let i = 0; i < N; i++) { const k = A[i] ? B[i] ? 2 : 0 : B[i] ? 1 : -1; if (k >= 0) { c[k][0]++; c[k][1] += i % n; c[k][2] += i / n | 0; } }
  const mid = k => [c[k][1] / c[k][0], c[k][2] / c[k][0]], more = +(c[1][0] >= c[0][0]), one = c[1 - more][0] < T[2] * c[more][0], from = mid(one ? more ? 2 : 0 : 0), to = mid(one ? more ? 1 : 2 : 1); let dx = to[0] - from[0], dy = to[1] - from[1];
  if (!(Math.hypot(dx, dy) >= n / T[3])) { // the difference sits on what stays: along its long axis, the way a hand writes; what is taken away goes back the way it came
    const [cx, cy] = mid(more); let xx = 0, yy = 0, xy = 0;
    for (let i = 0; i < N; i++) if (more ? B[i] > A[i] : A[i] > B[i]) { const u = i % n - cx, v = (i / n | 0) - cy; xx += u * u; yy += v * v; xy += u * v; }
    const t = Math.atan2(2 * xy, xx - yy) / 2, w = (Math.cos(t) + Math.sin(t) > 0 ? 1 : -1) * (more ? 1 : -1); dx = Math.cos(t) * w; dy = Math.sin(t) * w; }
  const l = Math.hypot(dx, dy) || 1; return ['go', +(dx / l).toFixed(2), +(dy / l).toFixed(2), +(s / Math.min(a, b)).toFixed(2), +(s / Math.max(a, b)).toFixed(2)];
}
/** Signature from 64 x 64 coverage (0..255): a cell is ink when at least `cut` of it is covered. */
export function sign(cov, n = 16, cut = .4, S = 64) { const k = S / n, out = new Uint8Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let t = 0; for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) t += cov[(y * k + j) * S + x * k + i]; out[y * n + x] = +(t >= cut * 255 * k * k); } return out; }
