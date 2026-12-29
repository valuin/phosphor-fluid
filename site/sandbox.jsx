// The sandbox: icons at work in a sample product, and the change last pressed there close up. An icon chosen here goes to that same place. Either an icon turns into the next, or each one fills in.
import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { glyphOf } from 'phosphor-fluid/dist/lib/listen.js';
import { ArrowCounterClockwiseIcon, ArrowRightIcon, ArrowsLeftRightIcon, PauseIcon, PlayIcon, PlusIcon, ShuffleIcon, XIcon } from 'phosphor-fluid';
import { Between, Filling } from './between.js'; import { BY_NAME, ICONS, PAIRS, partner } from './icons.js'; import { TITLES, placeOf } from './choice.jsx'; import { Scenes } from './scenes.jsx'; import { Button, Copy, FILLS, One, OneOf, Picker, Playback, Range, Seg, Slider, TAP, Toggle, WEIGHTS } from './ui.jsx';
const MOST = 6, SINGLES = ['bookmark-simple', 'heart', 'star', 'bell', 'house', 'thumbs-up', 'push-pin', 'flag', 'lightbulb', 'fire', 'moon', 'camera', 'envelope-simple', 'shopping-cart', 'user', 'lock'];
export const START = { swap: ['play', 'pause'], fill: ['bookmark-simple'] };
/** The two changes: how many legs a list has, how long a leg takes, and which moments the strip holds. A filling icon has two legs, in and out. */
const SWAP = { legs: n => n, ms: () => 405, frames: [0, .1, .2, .3, .4, .5, .65, 1], icon: leg => leg }, FILL = { legs: n => 2 * n, ms: leg => leg % 2 ? 675 : 900, frames: [0, .1, .18, .26, .34, .42, .55, 1], icon: leg => leg >> 1 };

/** A drawing that follows the clock below. */
const Shot = memo(({ size, shots }) => <svg ref={e => { shots.add(e); return () => shots.delete(e); }} width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" style={{ overflow: 'visible' }} />);

/** The slider moves with the clock on its own, so the page around it is not drawn again for every frame. */
function Scrub({ move, ms, label, onChange }) { const [u, set] = useState(0); useLayoutEffect(() => { move.current = set; }, [move]); return <><Range label={label} min={0} max={1} step={.005} largeStep={.1} value={u} onValueChange={onChange} /><output>{(u * ms / 1000).toFixed(2)} s</output></>; }

/** open(list, weight) puts another choice in the address. */
export function Sandbox({ list, open, fill, weight, color, rate, onRate }) {
  const way = fill ? FILL : SWAP, FRAMES = way.frames;
  const [leg, setLeg] = useState(0), [begun, setBegun] = useState(false), [auto, setAuto] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches), [place, setPlace] = useState(() => placeOf(list, fill)), [changes, setChanges] = useState(() => place.home ? {} : { [place.key]: fill ? { 0: list[0] } : { ...list } }), [tempo, setTempo] = useState(1), [bounce, setBounce] = useState(.5), [frames, setFrames] = useState([]), [mark, setMark] = useState(-1), [pair, setPair] = useState(0);
  const slots = useRef([]), shots = useRef(null), scrub = useRef(null), turn = useRef(null), scenes = useRef(null), n = list.length, legs = way.legs(n), ms = way.ms(leg) / tempo; shots.current ??= new Set();
  // One clock for the picture, the slider and the pointer that presses the samples. leg: which change; u: how far it is, 0 to 1; wait: rest before the next; held: a visitor is at the samples, so nothing starts by itself.
  const clock = useRef({ leg: 0, u: 0, wait: 1300, held: false }).current, now = useRef(null); now.current = { n, legs, tempo: tempo * rate, auto, weight, bounce };
  const paint = () => { if (!turn.current) return; const html = turn.current.at(clock.u); shots.current.forEach(s => { s.innerHTML = html; }); scrub.current(clock.u); setBegun(clock.u > 0); };
  const make = (leg, from) => { const { n, weight, bounce } = now.current, A = slots.current[way.icon(leg)], B = slots.current[(leg + 1) % n]; return fill ? A && new Filling(glyphOf(A).d, { motion: { bounce } }, leg % 2 === 1) : A && B && new Between(from || A, B, weight, { bounce }); };
  const load = from => { const was = turn.current; turn.current = make(clock.leg %= now.current.legs, from); was?.end(); setLeg(clock.leg); paint(); };
  const rest = () => !clock.held && scenes.current.aim() ? 1500 : 850;
  const run = () => { cancelAnimationFrame(clock.raf); let last = performance.now(); const tick = t => { const d = Math.max(0, Math.min(50, t - last)), { tempo, auto } = now.current; last = t; if (clock.wait > 0) { if (!clock.held || !auto) clock.wait -= d; } else if (clock.u < 1) { if (clock.u === 0) scenes.current.press(); clock.u = Math.min(1, clock.u + d * tempo / way.ms(clock.leg)); if (clock.u === 1) { if (!auto) return paint(); clock.wait = rest(); } paint(); } else { clock.leg++; clock.u = 0; load(); } clock.raf = requestAnimationFrame(tick); }; clock.raf = requestAnimationFrame(tick); };
  const stop = () => { cancelAnimationFrame(clock.raf); now.current.auto = false; setAuto(false); scenes.current.away(); }, start = () => { clock.wait = 0; setMark(-1); now.current.auto = true; setAuto(true); run(); };
  const hold = (leg, u) => { stop(); clock.u = u; if (leg !== clock.leg) { clock.leg = leg; load(); } else paint(); }, from = (leg, wait = 0) => { clock.leg = leg; clock.u = 0; clock.wait = wait; setMark(-1); }; // hold: stand at a moment; from: be ready to start a change
  const go = () => { setMark(-1); clock.wait = 0; if (clock.u > 0) { const midway = !fill && clock.u < 1 && turn.current; clock.leg++; clock.u = 0; load(midway); } run(); }; // on to the next icon, from wherever the picture is
  useLayoutEffect(() => { load(); }, [list.join(), weight, bounce]); useEffect(() => { if (now.current.auto) { scenes.current.aim(); run(); } return () => { cancelAnimationFrame(clock.raf); turn.current?.end(); turn.current = null; }; }, []);
  // The pair in the strip is chosen, so it stands still while the icons go round. An icon that fills is the one in the picture.
  const a = fill ? way.icon(leg) % n : Math.min(pair, n - 1), b = (a + 1) % n; useLayoutEffect(() => { const x = make(fill ? 2 * a : a); if (!x) return; setFrames(FRAMES.map(s => x.at(s))); x.end(); }, [list[a], list[b], a, b, weight, bounce]); useLayoutEffect(() => setMark(-1), [list.join(), pair, weight, bounce]);
  const here = fill ? a : (leg + begun) % n, next = (here + 1) % n, full = (leg + begun) % 2 === 1, Here = BY_NAME.get(list[here]).Icon, show = (list, leg = 0, wait = 350) => { from(leg, wait); setPair(way.icon(leg)); open(list, weight); run(); }, put = (list, name = list[0]) => { const { key, which } = place; setChanges(all => ({ ...all, [key]: fill ? { 0: name } : which ? { ...all[key], ...Object.fromEntries(which.map((w, k) => [w, list[k]])) } : { ...list } })); scenes.current.show(key); }, choose = (list, leg, name) => { put(list, name); show(list, leg); }, set = (i, name) => choose(list.map((x, k) => k === i ? name : x), fill ? 2 * i : Math.max(0, i - 1), name);
  const home = place.key.split(','), changed = Object.keys(changes).length > 0, reset = () => { setChanges({}); show(place.which ? place.which.map(i => home[i]) : home); };
  // A sample was pressed: the picture shows the same change.
  const follow = (key, names, leg, which) => { const same = fill ? place.key === key && list.includes(names[0]) : names.join() === list.join(); setPlace({ key, which }); if (!same) return show(names, leg, 0); clock.leg = fill ? 2 * list.indexOf(names[0]) + leg : leg; clock.u = clock.wait = 0; setMark(-1); load(); run(); };
  const onHold = held => { clock.held = held; if (held || !now.current.auto) return; clock.wait = Math.max(clock.wait, scenes.current.aim() ? 1100 : 0); };
  const surprise = () => { const x = ICONS[Math.floor(Math.random() * ICONS.length)].name; if (fill) return choose([x]); const y = Math.random() < .5 ? partner(x) : ICONS[Math.floor(Math.random() * ICONS.length)].name; choose(x === y ? [x, partner(x)] : [x, y]); };
  const comps = list.map(x => BY_NAME.get(x).component), p = [fill ? ' ' + FILLS : weight !== 'regular' && ` weight="${weight}"`, (tempo !== 1 || bounce !== .5) && ` motion={{ ${[tempo !== 1 && `tempo: ${tempo}`, bounce !== .5 && `bounce: ${bounce}`].filter(Boolean).join(', ')} }}`].filter(Boolean).join('');
  const code = `import { ${[...new Set(comps)].join(', ')} } from "phosphor-fluid";\n\n` + (fill ? comps.map(c => `<${c}${p} />`).join('\n') : n === 2 ? `{on\n  ? <${comps[1]}${p} />\n  : <${comps[0]}${p} />}` : `${comps.map((c, i) => `{step === ${i} && <${c}${p} />}`).join('\n')}`);
  return <main className="sandbox">
    <div className="left">
      <Scenes ref={scenes} fill={fill} changes={changes} weight={weight} motion={tempo * rate !== 1 || bounce !== .5 ? { tempo: tempo * rate, bounce } : undefined} color={color} follow={follow} onHold={onHold} />
      <section className="pairs" data-two={!fill || undefined}><h3>{fill ? 'Try an icon' : 'Try a pair'}</h3><div>{(fill ? SINGLES.map(x => [x]) : PAIRS).map(pair => <Toggle key={pair.join()} pressed={list.join() === pair.join()} aria-label={pair.join(' to ')} onPressedChange={() => { now.current.auto = true; setAuto(true); choose(pair); scrollTo({ top: 0, behavior: 'smooth' }); }}>{pair.flatMap((x, i) => { const { Icon } = BY_NAME.get(x); return [i > 0 && <ArrowRightIcon key="to" className="to" size={12} trigger={false} />, <Icon key={x} size={22} weight={weight} trigger={false} />]; })}</Toggle>)}</div></section>
    </div>
    <section className="mine"><h3><b>Icons<small>{TITLES[place.key]}</small></b><span>{changed && <Button className="icon-button" aria-label="Put the first icons back" title="Put the first icons back" onClick={reset}><ArrowCounterClockwiseIcon size={18} /></Button>}{!fill && <Button className="icon-button" aria-label="Reverse the order" title="Reverse the order" onClick={() => choose([...list].reverse())}><ArrowsLeftRightIcon size={18} /></Button>}<Button className="icon-button" aria-label="Surprise me" title="Surprise me" onClick={surprise}><ShuffleIcon size={18} /></Button></span></h3>
      <div className="path">
        {list.map((name, i) => { const { Icon } = BY_NAME.get(name); return <div className="leg" key={i}>{i > 0 && !fill && <Toggle className="hop" aria-label={`Show ${list[i - 1]} to ${name}`} pressed={a === i - 1} onPressedChange={() => { setPair(i - 1); from(i - 1); load(); run(); }}><ArrowRightIcon size={16} weight="bold" /></Toggle>}
          <div className="slot" data-now={i === here || undefined}><Picker title={`Choose icon ${i + 1}`} label={`Icon ${i + 1}: ${name}. Choose another`} value={name} onPick={x => set(i, x)} className="choose"><Icon ref={e => { slots.current[i] = e; }} size={32} weight={weight} trigger={false} style={color ? { color } : undefined} /><span>{name}</span></Picker>{n > (fill ? 1 : 2) && <Button className="drop" aria-label={`Remove ${name}`} onClick={() => choose(list.filter((_, k) => k !== i))}><XIcon size={12} weight="bold" /></Button>}</div></div>; })}
        {n < MOST && <Picker title="Add an icon" label="Add an icon" onPick={x => choose([...list, x], fill ? 2 * n : n - 1, x)} className="more"><PlusIcon size={18} /></Picker>}
      </div></section>
    <div className="right">
      <section className="close-up"><h3>Close up</h3>
        <Button className="stage" onClick={go} aria-label={fill ? `${full ? 'Empty' : 'Fill'} ${list[here]}` : `Turn into ${list[next]}`} style={color ? { color } : undefined}>
          <Shot size={120} shots={shots.current} />
          <small>{fill ? `${TAP} to ${full ? 'empty' : 'fill'}` : `${TAP} for ${list[next]}`}</small></Button>
        <div className="transport"><Button className="icon-button solid" aria-label={auto ? 'Pause' : 'Play'} onClick={auto ? stop : start}>{auto ? <PauseIcon size={18} weight="fill" /> : <PlayIcon size={18} weight="fill" />}</Button><Scrub move={scrub} ms={ms} label={fill ? `Moment of ${list[here]} ${leg % 2 ? 'emptying' : 'filling'}` : `Moment between ${list[leg % n]} and ${list[(leg + 1) % n]}`} onChange={u => { setMark(-1); hold(clock.leg, u); }} /></div>
        <div className="transport"><Playback rate={rate} onRate={r => { onRate(r); if (!auto) start(); }} /></div>
        <ol className="strip" aria-label={`${fill ? `${list[a]} filling` : `${list[a]} to ${list[b]}`}, moment by moment`}>{frames.map((f, i) => <li key={i}><Toggle aria-label={`${Math.round(FRAMES[i] * 100)}%`} pressed={mark === i} onPressedChange={() => { hold(fill ? 2 * a : a, FRAMES[i]); setMark(i); }}><svg viewBox="0 0 256 256" fill="currentColor" style={color ? { color } : undefined} dangerouslySetInnerHTML={{ __html: f }} /></Toggle></li>)}</ol></section>
      {!fill && <section><h3>Weight</h3><OneOf className="states" label="Weight" value={weight} onChange={w => { put(list); open(list, w); }}>{WEIGHTS.map(([v, text]) => <One key={v} value={v}><Here size={24} weight={v} trigger={false} /><span>{text}</span></One>)}</OneOf></section>}
      <section><h3>Feel</h3><Slider label="Speed" min={.25} max={2.5} step={.05} value={tempo} show={v => v + '×'} reset={() => setTempo(1)} onChange={setTempo} /><Slider label="Bounce" min={0} max={1} step={.05} value={bounce} show={v => Math.round(v * 100) + '%'} reset={() => setBounce(.5)} onChange={setBounce} /></section>
      <section className="code"><h3>Code</h3><pre tabIndex={0}><code>{code}</code></pre><div className="take"><Copy text={code} className="button solid">Copy code</Copy></div></section>
    </div>
  </main>;
}
