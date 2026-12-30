// The movement of one icon as bars on a line of time, and the settings of the bar that is chosen.
import { useEffect, useState } from 'react';
import { MinusCircleIcon, PlusIcon } from 'phosphor-fluid'; import { format, PIVOTED } from 'phosphor-fluid/dist/lib/score.js'; import { useMediaQuery } from '@base-ui/react/unstable-use-media-query'; import { Slider } from '@base-ui/react/slider'; import { Button, Check, Pick, Seg, Slider as Dial, Toggle } from './ui.jsx';

// What each move does, a first amount for it, and how far its slider goes.
const deg = (d, a = 60) => ({ d, lo: -a, hi: a, step: 1, unit: '°' }), pct = (d, lo = -60, hi = 80) => ({ d, lo, hi, step: 1, unit: '%' }), xy = d => ({ d, lo: -60, hi: 60, step: 1, unit: '', two: true });
export const KIND = { swing: deg(16), tilt: deg(12), lean: deg(12), strike: deg(-18), turn: { ...deg(360, 720), step: 45 }, pop: pct(12), dip: pct(20), squash: pct(8), pinch: pct(16), blink: pct(80, 0, 100), slide: xy([0, -10]), jab: xy([14, 0]), shake: xy([8, 0]), stretch: xy([0, 20]), draw: { d: undefined }, flow: { d: 1, turn: true } };
// How far a move goes in the lists, where it is drawn small: more than in the icon, or it could not be told from its neighbours.
const BIG = { swing: 26, tilt: 22, lean: 20, strike: -32, turn: 360, pop: 28, dip: 34, squash: 24, pinch: 36, blink: 90, slide: [0, -44], jab: [44, 0], shake: [26, 0], stretch: [0, 48], flow: 1 };
const PIVOTS = ['mid', 'top', 'bottom', 'left', 'right'], ROUND = ['out', 'in', 'sweep', 'unsweep'], WAYS = ['up', 'down', 'left', 'right', 'up-left', 'up-right', 'down-left', 'down-right', ...ROUND];
const parts = c => c.parts ? c.parts.flat() : null, turns = c => Array.isArray(c.parts?.[0]);
export const title = c => c.move === 'pour' ? 'fill' : c.move;

/** When a move starts and ends: a slider with two handles. The bar between them carries both. */
function Bar({ from, to, onChange, name, fixed }) {
  const carry = e => { if (e.button) return; e.preventDefault(); const w = e.currentTarget.parentNode.getBoundingClientRect().width, x = e.clientX, t = e.currentTarget; t.setPointerCapture(e.pointerId);
    const move = e => { const k = Math.max(-from, Math.min(100 - to, Math.round((e.clientX - x) / w * 100))); onChange(from + k, to + k); }, up = () => { t.removeEventListener('pointermove', move); t.removeEventListener('pointerup', up); t.removeEventListener('pointercancel', up); }; t.addEventListener('pointermove', move); t.addEventListener('pointerup', up); t.addEventListener('pointercancel', up); };
  if (fixed) return <div className="bar" data-fixed="" style={{ left: from + '%', width: to - from + '%' }} />;
  return <><Slider.Root className="bar-root" value={[from, to]} min={0} max={100} minStepsBetweenValues={6} thumbCollisionBehavior="none" onValueChange={([a, b]) => onChange(a, b)}><Slider.Control className="bar-control"><Slider.Track className="bar-track"><Slider.Indicator className="bar" />{['starts', 'ends'].map((k, i) => <Slider.Thumb key={k} index={i} className="bar-end" getAriaLabel={() => `${name} ${k}`} getAriaValueText={(_, v) => v + '%'} />)}</Slider.Track></Slider.Control></Slider.Root>
    <div className="bar-carry" style={{ '--from': from + '%', '--to': to + '%' }} onPointerDown={carry} /></>;
}

/** The icon itself doing one move, over and over with a rest between. */
const Doing = ({ Icon, move, at, weight }) => <Icon size={26} weight={weight} trigger="always" motion={SLOW} score={format([{ move, at, amount: BIG[move], from: 0, to: 64 }])} />, SLOW = { tempo: .75 };
/** The icon filling and emptying, by the given moves. */
function Pouring({ Icon, acts }) { const [full, setFull] = useState(null), calm = useMediaQuery('(prefers-reduced-motion: reduce)', {}); useEffect(() => { if (calm) return; const t = setTimeout(() => setFull(!full), full === null ? 200 : 1500); return () => clearTimeout(t); }, [full, calm]); return <Icon size={26} weight={full ? 'fill' : 'regular'} trigger="change" score={format(acts)} />; }

/** One part of the drawing in colour, the rest pale. */
function Part({ strokes, on }) { return <svg viewBox="0 0 256 256" aria-hidden="true">{strokes.map((s, i) => <g key={i} className={on === null || on === i ? 'lit' : undefined} dangerouslySetInnerHTML={{ __html: s }} />)}</svg>; }

export function Moves({ Icon, acts, own, strokes, chosen, onChoose, onChange, at }) {
  const edit = (i, c) => onChange(acts.map((a, k) => k === i ? { ...a, ...c } : a)), strip = (c, ...ks) => Object.fromEntries(Object.entries(c).filter(([k]) => !ks.includes(k))), replace = (i, c) => onChange(acts.map((a, k) => k === i ? c : a));
  const moves = acts.filter(a => a.move !== 'pour'), c = acts[chosen], add = () => { const i = moves.length; onChange([...moves, { move: 'pop', amount: 12, from: 0, to: 70 }, ...acts.filter(a => a.move === 'pour')]); onChoose(i); };
  const remove = i => { const n = moves.indexOf(acts[i]) + 1, left = acts.filter((_, k) => k !== i).map(a => a.move === 'pour' && a.on ? a.on === n || acts[i].move === 'pour' ? strip(a, 'on') : a.on > n ? { ...a, on: a.on - 1 } : a : a); onChange(left); onChoose(-1); };
  const hit = c => { const m = moves[c.on - 1]; return m ? [m.from ?? 0, m.to ?? 100] : [4, 58]; };
  return <div className="moves">
    <ol>{acts.map((a, i) => { const p = parts(a), fill = a.move === 'pour', [from, to] = fill && a.on ? hit(a) : [a.from ?? (fill ? 4 : 0), a.to ?? (fill ? 58 : 100)]; return <li key={i} data-chosen={i === chosen || undefined} data-fill={fill || undefined}>
      <Button className="name" aria-expanded={i === chosen} onClick={() => onChoose(i === chosen ? -1 : i)}>{!fill && <Part strokes={strokes} on={p ? p.length === 1 ? p[0] : -1 : null} />}<b>{title(a)}</b></Button>
      <div className="track" data-base-ui-swipe-ignore=""><Bar name={title(a)} from={from} to={to} fixed={fill && !!a.on} onChange={(from, to) => { onChoose(i); edit(i, { from, to }); }} />{at !== null && <u style={{ left: at * 100 + '%' }} />}</div>
    </li>; })}</ol>
    <Button className="add" onClick={add}><PlusIcon size={16} />Add a move</Button>
    {c && <div className="move" key={chosen}>
      {c.move === 'pour' ? <>
        <Pick label="Fill comes from" value={Array.isArray(c.way) ? 'own' : c.way} options={[...(Array.isArray(c.way) ? [['own', 'as drawn']] : []), ...WAYS.map(w => [w, w.replace('-', ' ')])]} show={v => <Pouring Icon={Icon} acts={[{ move: 'pour', way: v === 'own' ? c.way : v, ...(v === 'own' && c.at ? { at: c.at } : {}), wet: c.wet, from: 0, to: 80 }]} />} onChange={v => { const o = own.find(a => a.move === 'pour'); replace(chosen, { ...strip(c, 'at'), way: v === 'own' ? o.way : v, ...(o && v === o.way && o.at ? { at: o.at } : {}) }); }} />
        <Pick label="Timing" value={c.on || 0} options={[[0, 'its own time'], ...moves.map((m, k) => [k + 1, `lands with ${m.move} ${k + 1}`])]} show={n => <Pouring Icon={Icon} acts={[...moves, n ? { ...strip(c, 'from', 'to'), on: n } : { ...strip(c, 'on'), from: 4, to: 58 }]} />} onChange={n => replace(chosen, n ? { ...strip(c, 'from', 'to'), on: n } : { ...strip(c, 'on'), from: 4, to: 58 })} />
        <div className="checks"><Check checked={!!c.wet} onChange={on => replace(chosen, on ? { ...c, wet: true } : strip(c, 'wet'))}>Liquid edge</Check>{!ROUND.slice(0, 2).includes(c.way) && <Check checked={!!c.through} onChange={on => replace(chosen, on ? { ...c, through: true } : strip(c, 'through'))}>Leaves the way it was going</Check>}</div>
      </> : <>
        <Pick label="Move" value={c.move} options={Object.keys(KIND).map(k => [k, k])} show={move => <Doing Icon={Icon} move={move} />} onChange={move => { const k = KIND[move]; replace(chosen, { ...strip(c, 'amount'), move, ...(k.d !== undefined ? { amount: k.d } : {}) }); }} />
        <Amount c={c} set={amount => edit(chosen, { amount })} />
        <fieldset><legend>Parts</legend><div className="parts"><Toggle pressed={!c.parts} onPressedChange={() => replace(chosen, { ...strip(c, 'parts'), ...(Array.isArray(c.at?.[0]) ? { at: 'mid' } : {}) })}><Part strokes={strokes} on={null} /><span>All</span></Toggle>{strokes.length > 1 && strokes.map((_, n) => { const p = parts(c) || [], on = p.includes(n), next = on ? p.filter(x => x !== n) : [...p, n].sort((a, b) => a - b); return <Toggle key={n} aria-label={`Part ${n}`} pressed={on} onPressedChange={() => replace(chosen, { ...(next.length ? { ...c, parts: turns(c) && next.length > 1 ? next.map(x => [x]) : next } : strip(c, 'parts')), ...(Array.isArray(c.at?.[0]) ? { at: 'mid' } : {}) })}><Part strokes={strokes} on={n} /><span>{n}</span></Toggle>; })}</div></fieldset>
        {parts(c)?.length > 1 && <Seg label="Order" value={turns(c)} options={[[false, 'Together'], [true, 'One after another']]} onChange={t => replace(chosen, { ...c, parts: t ? parts(c).map(x => [x]) : parts(c), ...(Array.isArray(c.at?.[0]) ? { at: 'mid' } : {}) })} />}
        {PIVOTED.includes(c.move) && <Pick label="Around" value={Array.isArray(c.at) ? 'own' : c.at || 'mid'} options={[...(Array.isArray(c.at) ? [['own', 'as drawn']] : []), ...PIVOTS.map(p => [p, p === 'mid' ? 'its middle' : p])]} show={v => <Doing Icon={Icon} move={c.move} at={v === 'own' ? Array.isArray(c.at[0]) ? c.at[0] : c.at : v} />} onChange={v => v !== 'own' && edit(chosen, { at: v })} />}
        <Pick label="Shows in" value={c.layer || 'all'} options={[['all', 'outline and filled'], ['line', 'outline only'], ['fill', 'filled only']]} show={v => [['line', 'regular'], ['fill', 'fill']].map(([k, weight]) => v === 'all' || v === k ? <Doing key={k} Icon={Icon} move={c.move} weight={weight} /> : <Icon key={k} size={26} weight={weight} trigger={false} className="off" />)} onChange={v => replace(chosen, v === 'all' ? strip(c, 'layer') : { ...c, layer: v })} />
      </>}
      <Button className="add" onClick={() => remove(chosen)}><MinusCircleIcon size={16} />Remove {title(c)}</Button>
    </div>}
  </div>;
}

function Amount({ c, set }) {
  const k = KIND[c.move] || {}, [x, y = 0] = [].concat(c.amount ?? 0); if (k.lo === undefined) return k.turn ? <Seg label="Direction" value={x < 0 ? -1 : 1} options={[[1, 'Forward'], [-1, 'Back']]} onChange={set} /> : null;
  const s = { min: Math.min(k.lo, x, y), max: Math.max(k.hi, x, y), step: k.step }, show = v => v + k.unit;
  return k.two ? <><Dial label="Left – right" {...s} value={x} show={show} onChange={v => set([v, y])} /><Dial label="Up – down" {...s} value={y} show={show} onChange={v => set([x, v])} /></> : <Dial label="Amount" {...s} value={x} show={show} onChange={set} />;
}
