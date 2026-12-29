// Verb (what it does) + body (how its shape reacts) + character (how the set behaves) + liquid (outline -> duotone -> fill).
// Pose maths adapted from docs/research/astra/score.mjs. At rest the element holds the untouched official SVG.
const NS = 'http://www.w3.org/2000/svg', clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = t => t * t * (3 - 2 * t), back = t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
const CHARACTER = {
  plain:  { ms: 800, gain: 1,   body: 10, stiff: 2.2, damp: .16, lag: 1 },
  clinic: { ms: 620, gain: .55, body: 4,  stiff: 2.6, damp: .42, lag: .8 },
  arcade: { ms: 900, gain: 1.35, body: 22, stiff: 2.6, damp: .09, lag: 1.3 },
  bank:   { ms: 780, gain: .75, body: 5,  stiff: 1.5, damp: .3,  lag: 1.1 },
};
const READ = [p => p, p => 1 - (1 - p) ** 2, p => p * p, p => p < .55 ? p / .55 : 1 - .32 * Math.sin(Math.PI * (p - .55) / .45)];
const CURVE = [u => Math.sin(u * Math.PI) ** 2, u => Math.sin(4 * Math.PI * u) * (1 - u) ** 1.6 * 1.23, u => Math.sin(2 * Math.PI * u) ** 2 * (1 - .46 * u), u => Math.sin(8 * Math.PI * u) * (1 - u) ** 1.45];
const basis = (X, Y) => { const x = (X - 128) / 128, y = (Y - 128) / 128, b = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 4 - i; j++) b.push(x ** i * y ** j); return b; };
const field = (c, b) => { let u = 0, v = 0; for (let k = 0; k < 10; k++) { u += c[k][0] * b[k]; v += c[k][1] * b[k]; } return [u, v]; };
const SHAPES = 'path,line,circle,rect,polyline,polygon,ellipse', full = 'M-400-400H656V656H-400Z';
function wave(t, phase, inset = 0) { if (t <= 0) return ''; if (t >= 1) return full; const L = 246 - 236 * t + inset, A = 11 * Math.sin(Math.PI * t); let d = 'M'; for (let x = -72; x <= 328; x += 10) d += `${x} ${(L + A * Math.sin(x / 34 + phase)).toFixed(1)}L`; return d + '328 548L-72 548Z'; }
let uid = 0;
class Glyph {
  constructor(host, d, character) { this.host = host; this.d = d; this.c = CHARACTER[character]; this.mode = 'body'; this.fill = 0; this.level = 0; this.p = 1; this.rest(); }
  rest() { this.stage = null; this.host.innerHTML = this.d.svg[this.fill ? 2 : 0]; }
  mount() {
    const id = 'g' + ++uid, inner = this.d.svg.map(s => s.replace(/<svg[^>]*>|<\/svg>|<rect width="256" height="256" fill="none"\/>/g, ''));
    this.host.innerHTML = `<svg viewBox="0 0 256 256" fill="currentColor" style="overflow:visible"><defs>${['t', 's', 'k'].map(k => `<clipPath id="${id}${k}"><path clip-rule="evenodd"/></clipPath>`).join('')}</defs><g clip-path="url(#${id}k)"><g clip-path="url(#${id}t)"><g data-all data-tone>${inner[1]}</g></g><g data-all data-out>${inner[0]}</g></g><g clip-path="url(#${id}s)"><g data-all>${inner[2]}</g></g></svg>`;
    const svg = this.host.firstElementChild, q = s => [...svg.querySelectorAll(s)]; q(SHAPES).filter(e => !e.closest('defs')).forEach((e, k) => { e._k = k; }); // geo is compiled in document order: tone, outline, fill
    const out = svg.querySelector('[data-out]'), kids = [...out.children];
    // duotone art repeats the outline; keep only its tone so the outline is not drawn twice
    q('[data-tone]>*').forEach(e => { if (!e.hasAttribute('opacity')) e.remove(); });
    const wrap = e => { const g = document.createElementNS(NS, 'g'); e.replaceWith(g); g.append(e); return g; };
    this.stage = { all: q('[data-all]'), clips: ['t', 's', 'k'].map(k => svg.querySelector(`#${id}${k} path`)), tracks: this.d.tracks.map(([i]) => i < 0 ? null : wrap(kids[i])), bend: null };
    if (this.mode === 'body') this.rigBody(q(SHAPES).filter(e => !e.closest('defs')));
  }
  rigBody(shapes) {
    const { freq, c3 } = this.d.body, c = this.c, [, px, py, dx = 0, dy = 0, a = 0] = this.d.tracks[0] || [-1, 128, 128], h = Math.hypot(dx, dy);
    const dir = a ? [Math.sign(a), 0] : h ? [dx / h, dy / h] : [0, 1], pb = basis(px, py), g = c3.map(m => { const [u, v] = field(m, pb); return u * dir[0] + v * dir[1]; });
    const parts = shapes.map(e => { const subs = this.d.geo[e._k].map(s => { const P = []; for (let i = 1; i < s.length; i += 2) { const b = basis(s[i], s[i + 1]); P.push([s[i], s[i + 1], c3.map(m => field(m, b))]); } return [s[0], P]; });
      const o = document.createElementNS(NS, 'path'); for (const k of ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'transform']) if (e.hasAttribute(k)) o.setAttribute(k, e.getAttribute(k)); e.replaceWith(o); return [o, subs]; });
    const steps = 300, drive = t => Math.sin(Math.PI * Math.min(1, Math.max(0, t) / .6)) ** 2, H = 1 / steps;
    const Q = c3.map((_, m) => { const w = 2 * Math.PI * c.stiff * Math.min(3, freq[m] / freq[0]), o = [0]; let q = 0, v = 0; for (let i = 1; i <= steps; i++) { const t = i * H, acc = (drive(t + H) - 2 * drive(t) + drive(t - H)) / H / H; v += H * (-g[m] * acc - 2 * c.damp * w * v - w * w * q); q += H * v; o.push(q); } return o; });
    let peak = 1e-9; for (let i = 0; i <= steps; i += 6) for (const [, subs] of parts) for (const [, P] of subs) for (let k = 0; k < P.length; k += 3) { let X = 0, Y = 0; P[k][2].forEach(([u, v], m) => { X += Q[m][i] * u; Y += Q[m][i] * v; }); peak = Math.max(peak, Math.hypot(X, Y)); }
    this.stage.bend = p => { const i = Math.round(p * steps), s = c.body / peak * Math.min(1, (1 - p) / .18); const A = Q.map(q => s * q[i]); for (const [o, subs] of parts) { let d = ''; for (const [z, P] of subs) { for (let k = 0; k < P.length; k++) { let [x, y, f] = P[k]; for (let m = 0; m < A.length; m++) { x += A[m] * f[m][0]; y += A[m] * f[m][1]; } d += (k === 0 ? 'M' : k === 1 ? 'C' : ' ') + Math.round(x * 100) / 100 + ' ' + Math.round(y * 100) / 100; } if (z) d += 'Z'; } o.setAttribute('d', d); } };
  }
  paint(p) {
    const S = this.stage, from = this.from, to = this.fill, split = this.d.tracks.some(t => t[0] >= 0);
    // official fills are one welded shape, so when parts move on their own the pour waits until they are home
    const act = split ? Math.min(1, p / .64) : p, pour = this.mode === 'bounce' ? p : split ? seg(p, .6, 1) : seg(p, .3, .95), lv = from + (to - from) * smooth(pour), tone = clamp(lv * 1.6), solid = clamp(lv * 1.6 - .6);
    this.level = lv; const [t, s, k] = S.clips; t.setAttribute('d', wave(tone, p * 7)); s.setAttribute('d', wave(solid, p * 7 + 1)); k.setAttribute('d', full + wave(solid, p * 7 + 1, 1.5));
    if (this.mode === 'bounce') { const v = p < .3 ? 1 - (1 - p / .3) ** 3 : 1 - back((p - .3) / .7), z = 1 - .12 * v; S.all.forEach(g => g.setAttribute('transform', `translate(128 128) scale(${z}) translate(-128 -128)`)); return; }
    let all = ''; const T = READ[this.d.reading](act);
    this.d.tracks.forEach(([i, x, y, dx = 0, dy = 0, a = 0, sx = 0, sy = 0, fade = 0, lag = 0, cv = 0], n) => { const l = Math.min(.6, lag / 100 * this.c.lag), v = this.c.gain * CURVE[cv](clamp((T - l) / (1 - l))), tr = `translate(${x + dx * v} ${y + dy * v}) rotate(${a * v}) scale(${1 + sx * v / 100} ${1 + sy * v / 100}) translate(${-x} ${-y})`;
      if (i < 0) all += tr; else { S.tracks[n].setAttribute('transform', tr); S.tracks[n].setAttribute('opacity', 1 - fade * Math.min(1, Math.abs(v)) / 100); } });
    S.all.forEach(g => g.setAttribute('transform', all)); S.bend?.(p);
  }
  play(toggle) {
    cancelAnimationFrame(this.raf); this.from = this.level; if (toggle) this.fill ^= 1;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { this.level = this.fill; return this.rest(); }
    this.mount(); const s = performance.now(), ms = this.mode === 'bounce' ? 800 : this.c.ms; const tick = n => { const p = clamp((n - s) / ms); this.paint(p); if (p < 1) this.raf = requestAnimationFrame(tick); else this.rest(); }; tick(s);
  }
  still(p, fill) { this.from = 0; this.fill = fill; this.mount(); this.paint(p); }
}
