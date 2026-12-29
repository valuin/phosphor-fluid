// The moments between two icons. The package plays a change; this holds it still at any moment, for the film strip and the slider.
import { Player } from 'phosphor-fluid/dist/lib/stage.js'; import { glyphOf } from 'phosphor-fluid/dist/lib/listen.js';
const NS = 'http://www.w3.org/2000/svg'; let n = 0;
const named = s => { const k = 'b' + ++n; return s.replace(/(id="|href="#|url\(&quot;#|url\(#)(a[gs]\w+)/g, `$1${k}$2`); };
const place = () => { const svg = document.createElementNS(NS, 'svg'), g = document.createElementNS(NS, 'g'); svg.setAttribute('viewBox', '0 0 256 256'); svg.setAttribute('fill', 'currentColor'); svg.style.cssText = 'position:fixed;left:-999px;top:0;width:240px;height:240px;overflow:visible'; svg.append(g); document.body.append(svg); return [svg, g]; };
/** The outline filling, or emptying again, held at any moment. */
export class Filling {
  constructor(d, p, back) { [this.svg, this.g] = place(); const live = { g: this.g, d, weight: back ? 'fill' : 'regular', ink: 'currentColor', p }; this.player = new Player(live); this.player.dress('regular'); this.player.rest(); live.weight = back ? 'regular' : 'fill'; this.player.look = back ? 0 : 1; this.player.begin('play'); }
  at(s) { this.player.paint(s * this.player.c.ms); return named(this.g.innerHTML); }
  end() { this.svg.remove(); }
}
export class Between {
  /** a, b: the <svg> of an icon on the page, for its drawing. a may also be a Between that is on its way: this one takes over from there. */
  constructor(a, b, weight, motion) {
    const [svg, g] = place(); this.svg = svg;
    const player = s => { const p = new Player({ g, d: glyphOf(s).d, weight, ink: 'currentColor', p: { motion } }); p.dress(weight === 'fill' || weight === 'duotone' ? 'regular' : weight); return p; }, caught = a instanceof Between, from = caught ? a.player : player(a); if (!caught) { from.rest(); this.start = g.innerHTML; } this.player = player(b); this.player.become(this.player.icon, from); cancelAnimationFrame(this.player.raf); this.g = g; this.swap = this.player.swap;
  }
  /** The drawing at a moment, 0 to 1, as markup with names of its own. */
  at(s) { if (s <= 0 && this.start) return this.start; if (s >= 1 || !this.swap) { const h = document.createElementNS(NS, 'g'); this.player.host = h; this.player.still(); this.player.host = this.g; return h.innerHTML; } this.swap.paint(s); return named(this.g.innerHTML); }
  end() { cancelAnimationFrame(this.player.raf); this.svg.remove(); }
}
