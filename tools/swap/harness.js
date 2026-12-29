// Test page: the changed player on a clock the test turns by hand. advance(ms) runs every frame that falls due, 20 ms apart, the same in every browser.
import { Player } from '../../src/react/stage.js'; import { art } from '../../src/react/art.js';
let T = 0, n = 0, Q = new Map(); performance.now = () => T; window.requestAnimationFrame = f => (Q.set(++n, f), n); window.cancelAnimationFrame = i => Q.delete(i);
window.frame = ms => { T += ms; const q = [...Q]; Q = new Map(); q.forEach(([, f]) => f(T)); }; window.advance = ms => { for (; ms > 0; ms -= 20) frame(Math.min(20, ms)); }; window.moving = () => Q.size;
let D; window.setup = d => { D = d; }; const LOOK = { fill: 'fill', duotone: 'duotone' }, look = w => LOOK[w] || 'outline', out = w => LOOK[w] ? 'regular' : w;
window.official = (name, weight) => art(D[name], weight, 'currentColor');
window.make = (name, weight = 'regular') => { const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); svg.setAttribute('viewBox', '0 0 256 256'); svg.append(g); g.innerHTML = official(name, weight); const x = { svg, g, weight }; x.player = player(x, name); return x; };
function player(x, name) { x.name = name; const p = new Player({ g: x.g, d: D[name], weight: x.weight, ink: 'currentColor', p: {} }); p.dress(out(x.weight)); return p; }
window.toIcon = (x, name) => { const was = x.player; cancelAnimationFrame(was.raf); x.player = player(x, name); x.player.become(x.player.icon, was); };
// A copy of what an icon shows now, with mask and clip names of its own.
let copies = 0; window.shot = x => { const c = x.svg.cloneNode(true), k = 'c' + ++copies; c.innerHTML = c.innerHTML.replace(/(id="|href="#|url\(&quot;#|url\(#)(a[gs]\d+)/g, `$1${k}$2`); return c; };
