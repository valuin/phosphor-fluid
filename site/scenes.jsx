// Samples of real products with the chosen icons in them, each one working. One set has an icon turning into another, one an outline filling in.
// While nobody points at them a pointer goes round and presses one at a time; the clock that sends it is the sandbox's.
import { createContext, useContext, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { CursorIcon, SkipBackIcon, SkipForwardIcon } from 'phosphor-fluid';
import { BY_NAME } from './icons.js'; import { Button, OneOf, Steady, Toggle } from './ui.jsx';

/** own: show the icons that suit each sample, not the visitor's. follow(names, leg): the visitor pressed this change, so the close-up plays it. */
const Choice = createContext(null);
const LABELS = { house: 'Home', 'magnifying-glass': 'Search', bell: 'Alerts', user: 'Profile', tray: 'Inbox', star: 'Starred', 'paper-plane-tilt': 'Sent', archive: 'Archive' };
const label = n => LABELS[n] || n[0].toUpperCase() + n.slice(1).replace(/-/g, ' ');
const Line = ({ w }) => <i className="line" style={{ width: w }} />;
const Face = ({ name, hue }) => <i className="face" style={{ '--hue': hue }}>{name[0]}</i>;
const View = ({ n = 0, children }) => <i className="view" data-n={n}>{children}</i>;

/** One place where an icon becomes the next. side: a place that keeps its own icons whatever is chosen. */
function useTurn(own, side) {
  const c = useContext(Choice), names = c.own || side ? own : c.list, key = names.join(), [s, set] = useState({}), at = s.key === key ? s.at : 0, to = at => set({ key, at });
  const { Icon } = BY_NAME.get(names[at]);
  return { on: at > 0, to, step: () => { if (c.own || !side) c.follow(names, at); to((at + 1) % names.length); }, icon: size => <Icon size={size} weight={c.weight} motion={c.motion} /> };
}
/** The icons of a sample that fill in: the visitor's first, then its own. */
function useFill(own) {
  const c = useContext(Choice), names = c.own ? own : [...c.list, ...own.filter(n => !c.list.includes(n))].slice(0, own.length);
  return { names, tell: (n, on) => c.follow([n], on ? 0 : 1), icon: (n, on, size = 22) => { const { Icon } = BY_NAME.get(n); return <Icon size={size} weight={on ? 'fill' : 'regular'} motion={c.motion} />; } };
}

const TRACKS = [['Slow Morning', 'Nara Ito'], ['Harbour Lights', 'The Low Tide']];
function Player() {
  const play = useTurn(['play', 'pause']), loud = useTurn(['speaker-high', 'speaker-x'], true), [n, setN] = useState(0), skip = () => setN(n + 1), t = n % 2;
  return <div className="surface player"><View n={t} /><div className="about"><b>{TRACKS[t][0]}</b><span>{TRACKS[t][1]}</span><div className="played"><i key={n} data-run={play.on || undefined} /></div>
    <div className="keys"><Button className="quiet" aria-label="Previous song" onClick={skip}><SkipBackIcon size={22} weight="fill" /></Button><Button className="main" data-hand="" aria-label={play.on ? 'Pause' : 'Play'} onClick={play.step}>{play.icon(26)}</Button><Button className="quiet" aria-label="Next song" onClick={skip}><SkipForwardIcon size={22} weight="fill" /></Button><Button className="quiet end" aria-label={loud.on ? 'Sound on' : 'Sound off'} onClick={loud.step}>{loud.icon(22)}</Button></div></div></div>;
}
function Share() {
  const copy = useTurn(['copy', 'check']), t = useRef(0); useEffect(() => () => clearTimeout(t.current), []);
  const press = () => { if (!copy.on) copy.step(); clearTimeout(t.current); t.current = setTimeout(() => copy.to(0), 1700); };
  return <div className="surface share"><b>Share this playlist</b><span>Anyone with the link can listen.</span><div className="link-field"><span>fluid.fm/dawn</span><Button className="button solid snug" style={{ '--slack': '7px' }} data-hand="" data-done={copy.on || undefined} onClick={press}>{copy.icon(18)}<Steady texts={['Copy', 'Copied']} now={+copy.on} live="polite" /></Button></div></div>;
}
function SignIn() {
  const eye = useTurn(['eye', 'eye-slash']);
  return <div className="surface sign-in"><span>Email</span><div className="box-field">nara@fluid.fm</div><span>Password</span><div className="box-field"><span className="secret"><i data-on={!eye.on || undefined}>••••••••••••</i><i data-on={eye.on || undefined}>slow-morning</i></span><Button className="quiet" data-hand="" aria-label={eye.on ? 'Hide password' : 'Show password'} onClick={eye.step}>{eye.icon(20)}</Button></div></div>;
}
function Call() {
  const mic = useTurn(['microphone', 'microphone-slash']), cam = useTurn(['video-camera', 'video-camera-slash'], true), loud = useTurn(['speaker-high', 'speaker-x'], true);
  return <div className="call"><div className="seats"><View n={2}><em>Nara</em></View><View n={3}><u data-on={cam.on || undefined}><Face name="You" hue={255} /></u><em>{mic.icon(14)}You</em></View></div>
    <div className="keys">{[[mic, 'Mute', 'Unmute', true], [cam, 'Camera off', 'Camera on'], [loud, 'Sound off', 'Sound on']].map(([k, off, on, hand]) => <Button key={off} className="round" data-hand={hand ? '' : undefined} data-off={k.on || undefined} aria-label={k.on ? on : off} onClick={k.step}>{k.icon(22)}</Button>)}</div></div>;
}
const PEOPLE = [['Nara Ito', 28, '46%'], ['Theo Moss', 150, '62%'], ['Ines Dao', 255, '52%']];
function Person({ name, hue, w, hand, onTurn }) {
  const button = useTurn(['plus', 'check']);
  return <li><Face name={name} hue={hue} /><span><b>{name}</b><Line w={w} /></span><Button className="button snug" style={{ '--slack': '13px' }} data-hand={hand ? '' : undefined} data-done={button.on || undefined} aria-label={`${button.on ? 'Following' : 'Follow'} ${name}`} onClick={() => { button.step(); onTurn(); }}>{button.icon(16)}<Steady texts={['Follow', 'Following']} now={+button.on} /></Button></li>;
}
function People() { const [next, setNext] = useState(0); return <ul className="surface people">{PEOPLE.map(([name, hue, w], i) => <Person key={name} {...{ name, hue, w }} hand={i === next} onTurn={() => setNext((i + 1) % 3)} />)}</ul>; }
function Menu() {
  const menu = useTurn(['list', 'x']);
  return <div className="surface app"><header><b>Library</b><Button className="quiet" data-hand="" aria-label={menu.on ? 'Close menu' : 'Open menu'} aria-expanded={menu.on} onClick={menu.step}>{menu.icon(24)}</Button></header>
    <div className="under"><div className="shelf"><View n={0} /><View n={1} /><View n={4} /></div><Line w="58%" /><Line w="40%" /><div className="drop-menu" data-on={menu.on || undefined}><span>Playlists</span><span>Albums</span><span>Recently played</span></div></div></div>;
}

function Post() {
  const f = useFill(['heart', 'bookmark-simple']), [on, set] = useState([false, false]), press = i => { f.tell(f.names[i], !on[i]); set(on.map((x, k) => k === i ? !x : x)); };
  return <div className="surface post"><View n={2} /><div><header><Face name="Nara" hue={28} /><b>Nara Ito</b></header><p>First light over the harbour.</p><footer><Toggle className="react" data-hand={on[0] === on[1] ? '' : undefined} aria-label={label(f.names[0])} pressed={on[0]} onPressedChange={() => press(0)}>{f.icon(f.names[0], on[0], 24)}<Steady texts={['128', '129']} now={+on[0]} /></Toggle><Toggle className="react" data-hand={on[0] !== on[1] ? '' : undefined} aria-label={label(f.names[1])} pressed={on[1]} onPressedChange={() => press(1)}>{f.icon(f.names[1], on[1], 24)}</Toggle></footer></div></div>;
}
/** A row of places where one is chosen, and its icon is the filled one. */
function Places({ own, className, label: name, orientation, at, set }) {
  const f = useFill(own); return <OneOf className={className} label={name} orientation={orientation} value={String(at)} onChange={v => { f.tell(f.names[v], true); set(+v); }}>{f.names.map((n, i) => <Toggle key={i} value={String(i)} data-hand={i === (at + 1) % own.length ? '' : undefined}>{f.icon(n, i === at, 24)}<span>{label(n)}</span></Toggle>)}</OneOf>;
}
function Tabs() { const [at, set] = useState(0); return <div className="phone"><div className="feed" key={at}><View n={(at + 3) % 5} /><View n={(at + 1) % 5} /></div><Places own={['house', 'magnifying-glass', 'bell', 'user']} className="tab-bar" label="Tabs" at={at} set={set} /></div>; }
const WORDS = ['Poor', 'Fair', 'Good', 'Great', 'Perfect'];
function Rate() {
  const f = useFill(['star']), [at, set] = useState(3), [lit, setLit] = useState(3), next = { 3: 5, 5: 2, 2: 4, 4: 1, 1: 3 }[at];
  useEffect(() => { if (lit === at) return; const t = setTimeout(() => setLit(lit + Math.sign(at - lit)), 55); return () => clearTimeout(t); }, [lit, at]);
  return <div className="surface rate"><b>How was your stay?</b><OneOf className="stars" label="Rating" value={String(at)} onChange={v => { f.tell(f.names[0], +v > at); set(+v); }}>{WORDS.map((w, i) => <Toggle key={w} value={String(i + 1)} aria-label={`${i + 1} of 5, ${w}`} data-lit={i < lit || undefined} data-hand={i + 1 === next ? '' : undefined}>{f.icon(f.names[0], i < lit, 32)}</Toggle>)}</OneOf><Steady texts={WORDS} now={at - 1} /></div>;
}
const MAIL = [['Theo Moss', 'Tickets for Friday'], ['Ines Dao', 'The harbour photos'], ['Nara Ito', 'New song, first mix']], HUES = { T: 150, I: 255, N: 28 };
function Mail() {
  const [at, set] = useState(0), f = useFill(['star']), [stars, setStars] = useState([false, true, false]), rows = MAIL.map((_, i) => (i + at) % 3);
  return <div className="surface mail"><Places own={['tray', 'star', 'paper-plane-tilt', 'archive']} className="folders" label="Folders" orientation="vertical" at={at} set={set} /><ul key={at}>{rows.map(i => <li key={i}><Face name={MAIL[i][0]} hue={HUES[MAIL[i][0][0]]} /><span><b>{MAIL[i][0]}</b><small>{MAIL[i][1]}</small></span><Toggle className="react" aria-label={`Star ${MAIL[i][1]}`} pressed={stars[i]} onPressedChange={v => { f.tell(f.names[0], v); setStars(stars.map((x, k) => k === i ? v : x)); }}>{f.icon(f.names[0], stars[i], 20)}</Toggle></li>)}</ul></div>;
}
const HOMES = [['Harbour loft', 0], ['Pine cabin', 4], ['Lake house', 3]];
function Homes() {
  const f = useFill(['heart']), [on, set] = useState([true, false, false]), [next, setNext] = useState(1);
  return <ul className="homes">{HOMES.map(([name, n], i) => <li key={name}><View n={n} /><Toggle className="react" aria-label={`Save ${name}`} data-hand={i === next ? '' : undefined} pressed={on[i]} onPressedChange={v => { f.tell(f.names[0], v); set(on.map((x, k) => k === i ? v : x)); setNext((i + 1) % 3); }}>{f.icon(f.names[0], on[i], 22)}</Toggle><b>{name}</b></li>)}</ul>;
}
function Helpful() {
  const f = useFill(['thumbs-up', 'thumbs-down']), [at, set] = useState(null);
  return <div className="surface helpful"><p>Water the fern when the top of the soil feels dry.</p><div><Steady texts={['Did this help?', 'Thanks, noted.']} now={+(at !== null)} live="polite" />{f.names.map((n, i) => <Toggle key={i} className="react" aria-label={label(n)} data-hand={i === (at === 0 ? 1 : 0) ? '' : undefined} pressed={at === i} onPressedChange={v => { f.tell(n, v); set(v ? i : null); }}>{f.icon(n, at === i, 24)}</Toggle>)}</div></div>;
}

const SWAPS = [['Music player', Player, 'wide'], ['Copy button', Share], ['Password field', SignIn], ['Call controls', Call, 'wide'], ['People to follow', People, 'wide'], ['Menu', Menu]];
const FILLED = [['Post', Post, 'wide'], ['Tab bar', Tabs], ['Rating', Rate], ['Mail', Mail, 'wide'], ['Saved places', Homes, 'wide'], ['Feedback', Helpful]];

/** ref: aim() sends the pointer to the next sample and says whether there is one on screen; press() presses it; away() puts it out of sight. */
export function Scenes({ ref, fill, own, list, weight, motion, color, follow, onHold }) {
  const root = useRef(null), dot = useRef(null), hand = useRef({ at: -1, el: null, pressing: false, t: 0 }).current;
  const away = () => { hand.el = null; dot.current.removeAttribute('data-on'); };
  useImperativeHandle(ref, () => ({ away,
    aim() {
      const all = root.current.querySelectorAll('.scene'), low = document.querySelector('.top').getBoundingClientRect().bottom;
      for (let k = 1; k <= all.length; k++) { const i = (hand.at + k) % all.length, el = all[i].querySelector('[data-hand]'), r = el.getBoundingClientRect(); if (r.top < low || r.bottom > innerHeight || r.left < 0 || r.right > innerWidth) continue;
        const s = el.querySelector('svg').getBoundingClientRect(), o = root.current.getBoundingClientRect(), left = o.left - root.current.scrollLeft, d = dot.current; hand.at = i; hand.el = el;
        const x = Math.min(s.right - 2, r.right - 6) - left, y = Math.min(s.bottom - 2, r.bottom - 6) - o.top;
        if (!d.hasAttribute('data-on')) { d.style.transition = 'none'; d.style.translate = `${x + 34}px ${y + 44}px`; d.getBoundingClientRect(); d.style.transition = ''; } // it appears beside what it will press
        d.style.translate = `${x}px ${y}px`; d.setAttribute('data-on', ''); return true; }
      away(); return false;
    },
    press() { const el = hand.el; hand.el = null; if (!el?.isConnected) return; for (const e of [el, dot.current]) { e.setAttribute('data-press', ''); setTimeout(() => e.removeAttribute('data-press'), 170); } hand.pressing = true; el.click(); hand.pressing = false; } }));
  const hold = () => { clearTimeout(hand.t); away(); onHold(true); }, free = ms => { clearTimeout(hand.t); hand.t = setTimeout(() => onHold(false), ms); }; useEffect(() => () => clearTimeout(hand.t), []);
  return <Choice value={{ own, list, weight, motion, follow: (...a) => hand.pressing || follow(...a) }}>
    <div className="scenes" ref={root} style={color ? { '--hot': color } : undefined} onPointerEnter={e => e.pointerType === 'mouse' && hold()} onPointerLeave={e => e.pointerType === 'mouse' && free(900)} onPointerDown={e => { if (e.pointerType !== 'mouse') { hold(); free(5000); } }} onFocus={e => e.target.matches(':focus-visible') && hold()} onBlur={e => root.current.contains(e.relatedTarget) || root.current.matches(':hover') || free(900)}>
      {(fill ? FILLED : SWAPS).map(([name, Scene, wide]) => <div key={name} className="scene" data-wide={wide} role="group" aria-label={name}><Scene /></div>)}
      <i className="hand" ref={dot} aria-hidden="true"><CursorIcon size={26} weight="fill" trigger={false} /></i>
    </div></Choice>;
}
