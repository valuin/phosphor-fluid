// What the launch film is made of: icons held at a moment, words, drawing guides, a pointer.
import { Player } from '../../dist/package/dist/lib/stage.js'; import { COLORS } from '../../site/logo.js';
const NS = 'http://www.w3.org/2000/svg'; export const { red: RED } = COLORS, INK = '#1b1b19', PAGE = '#fcfbf9', SOFT = '#8d8980', TINT = '#fdeee0';
export const stage = document.querySelector('#stage'), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, u) => a + (b - a) * u, at = (t, a, d) => clamp((t - a) / d);
export const out = u => 1 - (1 - u) ** 4, inout = u => u < .5 ? 8 * u ** 4 : 1 - 8 * (1 - u) ** 4, spring = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 - Math.exp(-6.5 * u) * Math.cos(9 * u) * (1 - u ** 6);
export const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), blend = (a, b, u) => { const p = rgb(a), q = rgb(b); return `rgb(${p.map((x, i) => Math.round(mix(x, q[i], clamp(u)))).join()})`; };
export const el = (parent, css = '', html = '', cls = '') => { const e = document.createElement('div'); e.style.cssText = css; e.innerHTML = html; if (cls) e.className = cls; parent.append(e); return e; };

/* icons held at a moment */
let count = 0; const named = s => { const k = 'b' + ++count; return s.replace(/(id="|href="#|url\(&quot;#|url\(#)(a[gs]\w+)/g, `$1${k}$2`); };
const place = () => { const svg = document.createElementNS(NS, 'svg'), g = document.createElementNS(NS, 'g'); svg.setAttribute('viewBox', '0 0 256 256'); svg.style.cssText = 'position:fixed;left:-999px;top:0;width:240px;height:240px'; svg.append(g); document.body.append(svg); return g; };
const drawn = w => w === 'fill' || w === 'duotone' ? 'regular' : w;
/** An icon doing its own action on the way from one weight to another, or within one. */
const act = (n, from, to) => { const g = place(), live = { g, d: defs[n], weight: from, ink: 'currentColor', p: {} }, p = new Player(live); p.dress(drawn(from)); p.rest(); if (from !== to) { live.weight = to; p.look = to === 'fill' ? 1 : 0; } p.begin('play'); return s => { p.paint(clamp(s) * p.c.ms); return named(g.innerHTML); }; };
/** One icon on its way to another. */
const turn = (a, b, weight) => { const g = place(), make = n => { const p = new Player({ g, d: defs[n], weight, ink: 'currentColor', p: {} }); p.dress(drawn(weight)); return p; }, from = make(a); from.rest(); const start = g.innerHTML, p = make(b); p.become(p.icon, from); p.stop(); const swap = p.swap; return s => { if (s <= 0) return named(start); if (s >= 1 || !swap) return named(p.art()); swap.paint(s); return named(g.innerHTML); }; };
const made = new Map(), kept = (k, f) => made.get(k) ?? made.set(k, f()).get(k);
/** An icon on the page. show(cue, moment): the cue is made the first time it is needed. */
export const icon = (parent, size, css = '') => { const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 256 256'); svg.setAttribute('width', size); svg.setAttribute('height', size); svg.setAttribute('fill', 'currentColor'); svg.style.cssText = 'display:block;overflow:visible;flex:none;' + css; parent.append(svg); let was;
  svg.show = (n, from, to, s) => { const k = `${n} ${from} ${to} ${s = clamp(s)}`; if (k !== was) svg.innerHTML = kept(`${n} ${from} ${to}`, () => act(n, from, to))(s), was = k; };
  svg.turn = (a, b, w, s) => { const k = `${a}>${b} ${w} ${s = clamp(s)}`; if (k !== was) svg.innerHTML = kept(`${a}>${b} ${w}`, () => turn(a, b, w))(s), was = k; };
  /** plays: moments at which it changes over, outline first. */
  svg.beat = (n, t, plays, len = 1.8) => { const i = plays.findLastIndex(p => t >= p); if (i < 0) return svg.show(n, 'regular', 'fill', 0); const s = at(t, plays[i], len); i % 2 ? svg.show(n, 'fill', 'regular', s) : svg.show(n, 'regular', 'fill', s); };
  return svg; };

/* words that come up out of the page, one after another */
export const W = 1920, H = 1080;
export const words = (parent, text, css) => { const e = el(parent, 'position:absolute;white-space:nowrap;font-weight:500;letter-spacing:-.035em;line-height:1.18;font-size:72px;' + css, text.split('\n').map(l => `<div>${l.split(' ').map(w => `<span style="display:inline-block">${w}</span>`).join(' ')}</div>`).join('')), is = [...e.querySelectorAll('span')];
  e.play = (t, a, b = 1e9) => is.forEach((w, i) => { const u = inout(at(t, a + i * .16, .75)), v = at(t, b, .3); w.style.opacity = u * (1 - v); w.style.transform = `translateY(${(1 - out(at(t, a + i * .16, 1.1))) * 10}px)`; w.style.filter = u < 1 ? `blur(${(1 - u) * 5}px)` : 'none'; }); return e; };

/** The lines a drawing is lined up on: a square of side s round (x, y), its edges carried on across the page. set(grown, shift down) */
export const guides = (parent, x, y, s, corners = true) => { const e = el(parent, 'position:absolute;inset:0;pointer-events:none'), h = s / 2, dash = d => `repeating-linear-gradient(${d},#e3b48f 0 7px,transparent 7px 13px)`, line = (css, d, m) => el(e, `position:absolute;${css};background:${dash(d)};-webkit-mask:linear-gradient(${m},transparent,#000 30%,#000 70%,transparent)`);
  const ls = [...[-h, h].map(o => line(`left:${x + o - 1}px;top:0;width:1.5px;height:${H}px`, '180deg', '180deg')), ...[-h, h].map(o => line(`top:${y + o - 1}px;left:0;height:1.5px;width:${W}px`, '90deg', '90deg'))];
  const cs = corners ? [[-h, -h], [h, -h], [-h, h], [h, h]].map(([a, b]) => el(e, `position:absolute;left:${x + a - 13}px;top:${y + b - 13}px;width:26px;height:26px;background:linear-gradient(${RED},${RED}) center/1.5px 14px no-repeat,linear-gradient(${RED},${RED}) center/14px 1.5px no-repeat,${TINT}`)) : [];
  e.set = (u, dy = 0) => { ls.forEach((l, i) => { const k = 50 * (1 - inout(clamp(u))); l.style.clipPath = i < 2 ? `inset(${k}% 0)` : `inset(0 ${k}%)`; if (i > 1) l.style.transform = `translateY(${dy}px)`; }); cs.forEach(c => { c.style.opacity = clamp(u * 3); c.style.transform = `translateY(${dy}px)`; }); }; return e; };

/* scenes share one page: what was there goes, then the next thing comes */
/** joined: starts on the picture the scene before it ended with. joins: ends on the one the next scene starts with. Neither fades. */
export const scenes = [], scene = (from, to, draw, { joined, joins } = {}) => { const box = el(stage, 'position:absolute;inset:0;overflow:hidden'); scenes.push({ from, to, joined, joins, box, make: () => draw(box) }); };

/** A curve like the one a hand makes: it leaves gently, travels, and settles. */
export const travel = u => { let a = 0, b = 1; for (let i = 0; i < 18; i++) { const m = (a + b) / 2, x = 3 * (1 - m) ** 2 * m * .45 + 3 * (1 - m) * m * m * .1 + m ** 3; x < u ? a = m : b = m; } return 3 * (1 - a) * a * a + a ** 3; };
/** A pointer. stops: [beat it gets there, x, y, beats it takes]; presses: beats. */
export const pointer = (parent, stops, presses = []) => { const e = el(parent, 'position:absolute;left:0;top:0;width:64px;height:72px;transform-origin:8px 6px;filter:drop-shadow(0 3px 5px rgb(27 27 25/.22))', `<svg viewBox="0 0 32 36" width="64" height="72"><path d="M4 3v24.5l6.3-5.6 4.1 9.4 4.9-2.1-4.1-9.3H24z" fill="${INK}" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg>`);
  const go = t => { let [, x, y] = stops[0]; for (const [when, X, Y, take = 1] of stops.slice(1)) { const u = travel(at(t, when - take, take)); x = mix(x, X, u); y = mix(y, Y, u) - Math.sin(Math.PI * u) * Math.min(26, Math.abs(X - x) * .1); } const p = presses.reduce((m, b) => Math.max(m, at(t, b - .16, .16) * (1 - at(t, b + .04, .3))), 0); e.style.transform = `translate(${x - 8}px,${y - 6}px) scale(${1 - .16 * p})`; }; go.e = e; return go; };
/** How far a button is pushed in, around the beat it is pressed. */
export const push = (t, ...beats) => 1 - .07 * beats.reduce((m, b) => Math.max(m, at(t, b - .14, .14) * (1 - spring(at(t, b + .04, .9)))), 0);
