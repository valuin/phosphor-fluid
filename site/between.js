// The gallery and films can hold an action or a change of icon at any moment. Each copy needs its own clip and mask ids.
import { Player } from 'phosphor-fluid/dist/lib/stage.js'; import { LOOKS, NS } from 'phosphor-fluid/dist/lib/player.js';
let n = 0;
const named = s => { const k = 'b' + ++n; return s.replace(/(id="|href="#|url\(&quot;#|url\(#)(a[gs]\w+)/g, `$1${k}$2`); };
// Measure on the page, then paint off it. Only setup needs computed styles and screen coordinates.
const player = (d, weight, p, g) => { if (!g) { const svg = document.createElementNS(NS, 'svg'); g = document.createElementNS(NS, 'g'); svg.setAttribute('viewBox', '0 0 256 256'); svg.setAttribute('fill', 'currentColor'); svg.style.cssText = 'position:fixed;left:-999px;top:0;width:240px;height:240px;overflow:visible'; svg.append(g); document.body.append(svg); }
  const actor = new Player({ g, d, weight, ink: 'currentColor', p }); actor.dress(LOOKS[weight] ? 'regular' : weight); return actor; };
/** One score, within a weight or changing into another. */
export function action(d, from, to, props = {}) {
  const p = player(d, from, props); p.rest(); p.live.weight = to; p.look = LOOKS[to] || 0; p.begin('play'); p.root.remove();
  return { at(s) { p.paint(s * p.c.ms); return named(p.host.innerHTML); } };
}
/** A change from one drawing to another. An interrupted change hands over its current player. */
export function between(a, b, weight, props = {}, caught) {
  const from = caught?.player || player(a, weight, props); if (!caught) from.rest();
  const start = !caught && from.host.innerHTML, p = player(b, weight, props, !caught && from.host);
  p.become(p.icon, from); p.stop(); p.root.remove();
  return { player: p, at(s) { if (s <= 0 && start) return start; if (s >= 1 || !p.swap) return p.art(); p.swap.paint(s); return named(p.host.innerHTML); } };
}
