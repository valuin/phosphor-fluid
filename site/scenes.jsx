// The sample product, every control working. While nobody points at it, a pointer goes round and presses one thing at a time; the clock that sends it is the sandbox's.
import { useEffect, useImperativeHandle, useRef } from 'react';
import { CursorIcon } from 'phosphor-fluid';
import { Choice } from './choice.jsx'; import { useWork, Work } from './tracker.jsx'; import { Mac } from './tracker-mac.jsx'; import { IPhone } from './tracker-phone.jsx';

/** Where the pointer goes, by data-hand. A name that is not on screen is passed over. */
const ROUND = { swap: ['state', 'choice', 'voice', 'copy', 'step', 'mute', 'chip', 'choice'], fill: ['figure', 'keep', 'star', 'tab', 'page', 'view', 'tab', 'save', 'sum', 'page'] };

/** ref: show(place) brings a place into view and sends the pointer there next; aim() sends the pointer to the next control and says whether there is one on screen; press() presses it; away() puts it out of sight. */
export function Scenes({ ref, fill, changes, weight, motion, color, follow, onHold }) {
  const round = ROUND[fill ? 'fill' : 'swap'], work = useWork();
  const root = useRef(null), dot = useRef(null), hand = useRef({ at: -1, el: null, want: null, pressing: false, t: 0 }).current;
  const away = () => { hand.el = null; dot.current.removeAttribute('data-on'); };
  const place = el => { if (hand.el !== el || !el.isConnected) return; const s = el.querySelector('svg').getBoundingClientRect(), o = root.current.getBoundingClientRect(), d = dot.current, touch = !!el.closest('.phone'), x = (touch ? (s.left + s.right) / 2 : s.right - 2) - o.left, y = (touch ? (s.top + s.bottom) / 2 : s.bottom - 2) - o.top;
    if (!d.hasAttribute('data-on') || touch !== d.hasAttribute('data-touch')) { d.style.transition = 'none'; d.removeAttribute('data-on'); d.toggleAttribute('data-touch', touch); d.style.translate = `${x + 34}px ${y + 44}px`; d.getBoundingClientRect(); d.style.transition = ''; } // it appears beside what it will press
    d.style.translate = `${x}px ${y}px`; d.setAttribute('data-on', ''); };
  const room = (el, low) => { const box = el.closest('.scroll,.m-scroll')?.getBoundingClientRect() ?? { top: 0, bottom: innerHeight + 20 }; return [Math.max(low, box.top - 1), Math.min(innerHeight, box.bottom - (el.closest('.phone') ? 20 : -1))]; }, seen = (el, low) => { const r = el.getBoundingClientRect(), [top, bottom] = room(el, low); return !el.closest('[inert]') && r.top >= top && r.bottom <= bottom; };
  const at = place => [...root.current.querySelectorAll(`[data-of="${place}"]:not([data-active])`)].filter(el => !el.closest('[inert]')).sort((a, b) => b.hasAttribute('data-hand') - a.hasAttribute('data-hand'));
  useImperativeHandle(ref, () => ({ away,
    show(place) { hand.want = place; const all = at(place), el = all[0]; if (!el || all.some(e => seen(e, 0))) return; const box = el.closest('.scroll,.m-scroll'), r = el.getBoundingClientRect(), o = box?.getBoundingClientRect(); box?.scrollBy({ top: r.top - o.top - (o.height - r.height) / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); },
    aim() {
      if (root.current.matches(':hover') && matchMedia('(hover: hover)').matches) { away(); return false; } // a mouse that was here before the samples were: no event says so
      const low = document.querySelector('.top').getBoundingClientRect().bottom;
      const want = hand.want && at(hand.want).find(el => seen(el, low)); hand.want = null; if (want) { const i = round.indexOf(want.dataset.hand); if (i >= 0) hand.at = i; hand.el = want; place(want); return true; }
      for (let k = 1; k <= round.length; k++) { const i = (hand.at + k) % round.length, el = root.current.querySelector(`[data-hand=${round[i]}]`); if (!el || !seen(el, low)) continue; hand.at = i; hand.el = el; place(el); return true; }
      away(); return false;
    },
    press() { const el = hand.el; hand.el = null; if (!el?.isConnected || el.closest('[inert]')) return; for (const e of [el, dot.current]) { e.setAttribute('data-press', ''); setTimeout(() => e.removeAttribute('data-press'), 170); } if (dot.current.hasAttribute('data-touch')) setTimeout(() => hand.el || dot.current.removeAttribute('data-on'), 170); // a finger lifts, so what it pressed can be seen
      hand.pressing = true; el.click(); hand.pressing = false; } }));
  const hold = () => { clearTimeout(hand.t); away(); onHold(true); }, free = ms => { clearTimeout(hand.t); hand.t = setTimeout(() => onHold(false), ms); }; useEffect(() => () => { clearTimeout(hand.t); }, []);
  return <Choice value={{ fill, changes, weight, motion, quiet: () => hand.pressing, follow: (...a) => hand.pressing || follow(...a) }}><Work value={work}>
    <div className="scenes" ref={root} style={color ? { '--hot': color } : undefined} onPointerEnter={e => e.pointerType === 'mouse' && hold()} onPointerLeave={e => e.pointerType === 'mouse' && free(900)} onPointerDown={e => { if (e.pointerType !== 'mouse') { hold(); free(5000); } }} onFocus={e => e.target.matches(':focus-visible') && hold()} onBlur={e => root.current.contains(e.relatedTarget) || root.current.matches(':hover') || free(900)}>
      <Mac fill={fill} /><IPhone fill={fill} />
      <i className="hand" ref={dot} aria-hidden="true"><CursorIcon size={26} weight="fill" trigger={false} /></i>
    </div></Work></Choice>;
}
