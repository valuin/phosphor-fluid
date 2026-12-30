// Everything about one icon: play it, step through it, change when, how and what it plays, and take it along.
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRightIcon, ArrowSquareOutIcon, ArrowCounterClockwiseIcon, DownloadSimpleIcon, PauseIcon, PlayIcon, RepeatIcon, XIcon } from 'phosphor-fluid'; import { format, parse } from 'phosphor-fluid/motion'; import { glyphOf } from 'phosphor-fluid/dist/lib/listen.js';
import { BY_NAME, CATEGORIES, partner } from './icons.js'; import { Filling } from './between.js'; import { Moves } from './moves.jsx'; import { BOTH, Button, Chips, Copy, FILLS, One, OneOf, Playback, Range, Seg, Slider, TAP, Toggle, WEIGHTS } from './ui.jsx';

const FEEL = { normal: { tempo: 1, force: 1, bounce: .5 }, calm: { tempo: .85, force: .6, bounce: 0 }, lively: { tempo: 1.1, force: 1.3, bounce: 1 } }, WHEN = [['hover', 'Hover'], ['press', 'Press'], ['focus', 'Focus'], ['change', 'Change'], ['busy', 'Busy'], ['view', 'In view'], ['always', 'Always']], USUAL = ['hover', 'press', 'focus', 'change', 'busy'];
/** When an icon plays and how it feels, at first. The gallery holds the choice, so it stays from one icon to the next; the moves belong to one icon. */
export const PLAY = { when: USUAL, motion: FEEL.normal };
const same = (a, b) => Object.keys(a).every(k => a[k] === b[k]);
/** While the settings scroll, the picture and its controls stay on top and the picture gets smaller. --s says how far: 0 whole, 1 small. */
function useHold() { const ref = useRef(null); useEffect(() => { const e = ref.current, room = e.closest('.panel,.sheet-body'), fit = () => e.style.setProperty('--s', Math.max(0, Math.min(1, (room.getBoundingClientRect().top + 10 - e.getBoundingClientRect().top) / 112))); fit(); room.addEventListener('scroll', fit, { passive: true }); return () => room.removeEventListener('scroll', fit); }, []); return ref; }
/** The strokes of the outline, one string each. */
const pieces = html => { const t = document.createElementNS('http://www.w3.org/2000/svg', 'g'); t.innerHTML = html; return [...t.children].map(e => e.outerHTML); };
export const still = (svg, size, color) => { const c = svg.cloneNode(true); for (const a of ['data-fluid', 'style', 'class', 'aria-hidden']) c.removeAttribute(a); c.querySelectorAll('[style]').forEach(e => e.removeAttribute('style')); c.setAttribute('width', size); c.setAttribute('height', size); return color ? c.outerHTML.replaceAll('currentColor', color) : c.outerHTML; };
export const save = (name, blob) => { const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };

export function Inspector({ name, weight, size, color, play, onPlay, rate, onRate, onClose, onTurn }) {
  const { component, Icon, category } = BY_NAME.get(name), own = useMemo(() => parse(Icon.score), [Icon]), { when, motion: m } = play, setM = motion => onPlay({ ...play, motion });
  const [both, setBoth] = useState(weight === BOTH), [w, setW] = useState(both ? 'regular' : weight), [acts, setActs] = useState(own), [pick, setPick] = useState(-1), [at, setAt] = useState(null), [playing, setPlaying] = useState(false), [back, setBack] = useState(false), [loop, setLoop] = useState(false), [strokes, setStrokes] = useState([]);
  const hold = useHold(), pace = useMemo(() => rate === 1 ? m : { ...m, tempo: m.tempo * rate }, [m, rate]), rest = useRef(null), clock = useRef({ u: 0, wait: 0 }).current, now = useRef(null), base = useRef(weight === 'fill' || both ? 'regular' : weight), shown = useRef(w), filling = useRef(null), first = useRef(true), ms = 900 / m.tempo, score = format(acts), changed = score !== format(own);
  useEffect(() => setStrokes(pieces(glyphOf(rest.current).d.line)), [Icon]);
  shown.current = w; useEffect(() => { const b = weight === BOTH, v = b ? 'regular' : weight; setBoth(b); setW(v); setPlaying(false); setAt(null); if (v !== 'fill') base.current = v; }, [weight]);
  useEffect(() => { if (!both) return; filling.current = [false, true].map(back => new Filling(glyphOf(rest.current).d, { motion: m, score: changed ? score : undefined }, back)); return () => { filling.current.forEach(f => f.end()); filling.current = null; }; }, [both, Icon, score, m]);
  // One clock for the picture, the slider and the line over the moves.
  const span = both && back ? ms * .75 : ms; now.current = { span, loop, both, rate };
  const halt = () => { setPlaying(false); setAt(null); clock.u = clock.wait = 0; }, begin = () => { clock.u = clock.wait = 0; if (now.current.both) { const empty = shown.current === 'fill'; setBack(empty); setW(shown.current = empty ? 'regular' : 'fill'); } setAt(0); }, go = () => { begin(); setPlaying(true); }, resume = () => at === null ? go() : setPlaying(true);
  useEffect(() => { if (!playing) return; let raf, last = performance.now(); const tick = t => { const d = Math.max(0, Math.min(50, t - last)), { span, loop, rate } = now.current; last = t; if (clock.wait > 0) { clock.wait -= d; if (clock.wait <= 0) loop ? begin() : halt(); } else if (clock.u >= 1) begin(); else if ((clock.u += d * rate / span) < 1) setAt(clock.u); else if (loop) { clock.wait = 450; setAt(null); } else return halt(); raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf); }, [playing]);
  useEffect(() => { if (first.current) { first.current = false; return; } if (playing) return; const t = setTimeout(go, 260); return () => clearTimeout(t); }, [score, m.tempo, m.force, m.bounce]); // a change shows itself
  const turn = v => { halt(); if (v !== 'fill') base.current = v; setW(v); }, only = v => { setBoth(false); turn(v); };
  const feel = Object.keys(FEEL).find(k => same(FEEL[k], m)), touched = changed || feel !== 'normal' || String(when) !== String(USUAL);
  const how = feel === 'normal' ? '' : feel ? `motion="${feel}"` : `motion={{ ${Object.entries(m).filter(([k, v]) => v !== FEEL.normal[k]).map(([k, v]) => `${k}: ${v}`).join(', ')} }}`, sorted = WHEN.map(x => x[0]).filter(x => when.includes(x));
  const props = [size !== 24 && `size={${size}}`, both ? FILLS : w !== 'regular' && `weight="${w}"`, color && `color="${color}"`, String(when) !== String(USUAL) && (when.length ? when.length === 1 ? `trigger="${when[0]}"` : `trigger={[${sorted.map(x => `"${x}"`).join(', ')}]}` : 'trigger={false}'), how, changed && `score="${score}"`].filter(Boolean);
  const code = `import { ${component} } from "phosphor-fluid";\n\n<${component}${props.length > 1 ? props.map(p => '\n  ' + p).join('') + '\n' : props.length ? ' ' + props[0] + ' ' : ' '}/>`, to = partner(name), To = BY_NAME.get(to).Icon;
  const svg = () => still(rest.current, size, color), png = () => { const px = Math.max(512, size), im = new Image(); im.onload = () => { const c = Object.assign(document.createElement('canvas'), { width: px, height: px }); c.getContext('2d').drawImage(im, 0, 0, px, px); c.toBlob(b => save(`${name}-${w}.png`, b)); }; im.src = 'data:image/svg+xml,' + encodeURIComponent(still(rest.current, px, color || '#000')); };
  const held = both && at !== null && filling.current ? filling.current[+back].at(at) : null;
  return <div className="inspector">
    <header><div><h2>{name}</h2><p>{CATEGORIES.find(c => c.id === category)?.label}</p></div><a className="icon-button" href={`/icons/${name}`} aria-label={`Page of ${name}`} title="Open its page"><ArrowSquareOutIcon size={20} /></a>{onClose && <Button className="icon-button" aria-label="Close" onClick={onClose}><XIcon size={20} /></Button>}</header>
    <div className="hold" ref={hold}><Button className="stage" aria-label={w === 'fill' ? 'Empty the icon' : 'Fill the icon'} onClick={() => both ? go() : turn(w === 'fill' ? base.current : 'fill')} style={color ? { color } : undefined}>
      <Icon key={name} size={148} weight={w} trigger={when.length && !held ? when : false} motion={pace} score={changed ? score : undefined} progress={both ? undefined : at ?? undefined} style={held ? { visibility: 'hidden' } : undefined} />{held && <svg width="148" height="148" viewBox="0 0 256 256" fill="currentColor" style={{ overflow: 'visible' }} dangerouslySetInnerHTML={{ __html: held }} />}
      <small>{w === 'fill' ? `${TAP} to empty` : `${TAP} to fill`}</small>
    </Button>
    <span hidden><Icon ref={rest} size={24} weight={w} trigger={false} motion={false} /></span>
    <div className="transport"><Button className="icon-button solid" aria-label={playing ? 'Pause' : 'Play'} onClick={() => playing ? setPlaying(false) : resume()}>{playing ? <PauseIcon size={18} weight="fill" /> : <PlayIcon size={18} weight="fill" />}</Button>
      <Range label="Moment" min={0} max={1} step={.005} largeStep={.1} value={at ?? 0} onValueChange={v => { setPlaying(false); if (both) { setBack(false); setW('fill'); } clock.wait = 0; setAt(clock.u = v); }} />
      <output>{((at ?? 1) * span / 1000).toFixed(2)} s</output></div>
    <div className="transport"><Playback rate={rate} onRate={r => { onRate(r); if (!playing) resume(); }} /><Toggle className="icon-button" aria-label="Repeat" pressed={loop} onPressedChange={on => { setLoop(on); if (on && !playing) resume(); }}><RepeatIcon size={18} /></Toggle></div></div>
    <OneOf className="states" label="Weight" value={both ? BOTH : w} onChange={v => { if (v !== BOTH) return only(v); setBoth(true); turn('regular'); }}>{WEIGHTS.map(([v, text]) => <One key={v} value={v}><Icon size={26} weight={v} /><span>{text}</span></One>)}<One value={BOTH} className="both"><Icon size={26} /><ArrowRightIcon size={14} trigger={false} /><Icon size={26} weight="fill" /><span>Regular to filled</span></One></OneOf>

    <section><h3>Moves{changed && <Button className="link" onClick={() => { setActs(own); setPick(-1); }}><ArrowCounterClockwiseIcon size={14} />Reset</Button>}</h3>
      <Moves Icon={Icon} acts={acts} own={own} strokes={strokes} chosen={pick} onChoose={setPick} onChange={a => { halt(); setActs(a); }} at={at} /></section>
    <section><h3>Feel</h3><Seg label="Feel" value={feel} options={[['calm', 'Calm'], ['normal', 'Normal'], ['lively', 'Lively']]} onChange={k => setM(FEEL[k])} />
      <Slider label="Speed" min={.25} max={2.5} step={.05} value={m.tempo} show={v => v + '×'} reset={() => setM({ ...m, tempo: 1 })} onChange={tempo => setM({ ...m, tempo })} />
      <Slider label="Force" min={0} max={2} step={.05} value={m.force} show={v => Math.round(v * 100) + '%'} reset={() => setM({ ...m, force: 1 })} onChange={force => setM({ ...m, force })} />
      <Slider label="Bounce" min={0} max={1} step={.05} value={m.bounce} show={v => Math.round(v * 100) + '%'} reset={() => setM({ ...m, bounce: .5 })} onChange={bounce => setM({ ...m, bounce })} /></section>
    <section><h3>Plays on</h3><Chips label="Plays on" options={WHEN} value={when} onChange={v => onPlay({ ...play, when: WHEN.map(x => x[0]).filter(x => v.includes(x)) })} /></section>
    <section><h3>Turns into</h3><Button className="turns" onClick={() => onTurn([name, to], both ? 'regular' : w)}><Icon size={22} weight={w} /><ArrowRightIcon size={16} /><To size={22} weight={w} /><span>{to}</span><em>Open sandbox</em></Button></section>
    <section className="code"><h3>Code{touched && <Button className="link" onClick={() => { setActs(own); setPick(-1); onPlay(PLAY); }}><ArrowCounterClockwiseIcon size={14} />Reset all</Button>}</h3><pre tabIndex={0}><code>{code}</code></pre>
      <div className="take"><Copy text={code} className="button solid">Copy code</Copy><Copy text={svg}>Copy SVG</Copy><Button className="button" onClick={() => save(`${name}-${w}.svg`, new Blob([svg()], { type: 'image/svg+xml' }))}><DownloadSimpleIcon size={16} />SVG</Button><Button className="button" onClick={png}><DownloadSimpleIcon size={16} />PNG</Button></div></section>
  </div>;
}
