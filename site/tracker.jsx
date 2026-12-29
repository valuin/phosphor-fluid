// The sample product: a work tracker, open on a Mac and on an iPhone. Both show one set of data, so a change on one is a change on the other. What the two share is here.
import { createContext, useContext, useId, useMemo, useRef, useState } from 'react';
import { Drawer } from '@base-ui/react/drawer'; import { ListboxPreview as Listbox } from '@base-ui/react/listbox'; import { Popover } from '@base-ui/react/popover'; import { Toast } from '@base-ui/react/toast'; import { Tooltip } from '@base-ui/react/tooltip';
import { CheckIcon } from 'phosphor-fluid';
import { Choice, Still, useFill, useTurn } from './choice.jsx'; import { Machine } from './devices.jsx'; import { Button, Toggle } from './ui.jsx'; import { ISSUES, LABELS, PROJECTS, RANKS, STATES, TEAM } from './tracker-data.js';

export const Work = createContext(null);
export const PAGES = [['tray', 'Inbox'], ['check-square', 'Issues'], ['chart-pie-slice', 'Overview']];
/** Everything both machines know. marks: what is switched on, by name: 'star:0', 'step:POS-214:1'. */
export function useWork() {
  const [states, setStates] = useState(() => Object.fromEntries(ISSUES.map(i => [i.id, i.state]))), [marks, setMarks] = useState({ 'star:0': true, 'step:POS-214:0': true, 'save:1': true });
  return { states, marks, flip: k => setMarks(m => ({ ...m, [k]: !m[k] })), move: (id, to) => setStates(s => ({ ...s, [id]: to })) };
}
export const byId = id => ISSUES.find(i => i.id === id);

export const Face = ({ who }) => { const [name, hue] = TEAM[who]; return <i className="face" style={{ '--hue': hue }} title={name}>{name.split(' ').map(w => w[0]).join('')}</i>; };
export const Label = ({ name }) => <span className="label"><i style={{ background: LABELS[name] }} />{name}</span>;
export const Rank = ({ of, size = 16 }) => <Still name={RANKS[of][0]} size={size} weight="fill" className="rank" data-urgent={of === 3 || undefined} aria-label={RANKS[of][1] + ' priority'} trigger={false} />;
export const Project = ({ of, size = 16 }) => <Still name={PROJECTS[of][0]} size={size} weight="fill" className="project" style={{ '--c': PROJECTS[of][2] }} trigger={false} />;

/** The state of an issue: its icon, its name, and every state it could go to. */
function useIssueState(id) {
  const { states, move } = useContext(Work), t = useTurn(STATES.map(s => s[0]), [states[id], to => move(id, to)]), tint = i => ({ color: `var(${STATES[i][2]})` });
  return { ...t, hue: STATES[t.at][2], name: STATES[t.at][1], mark: size => <span className="state" style={tint(t.at)}>{t.icon(size, STATES[t.at][3])}</span>, all: t.names.map((icon, i) => ({ name: STATES[i][1], mark: <span className="state" style={tint(i)}><Still name={icon} weight={STATES[i][3]} trigger={false} /></span> })) };
}
function StateList({ state, onPick }) {
  const pick = i => { onPick(); state.go(i); };
  return <Listbox.Root value={String(state.at)} onValueChange={v => pick(v === null ? state.at : +v)}><Listbox.List className="options" aria-label="Status" onKeyDown={e => { const i = e.key - 1; if (state.all[i]) pick(i); }}>{state.all.map((s, i) => <Listbox.Item key={i} value={String(i)} className="option" data-hand={i === (state.at + 1) % state.all.length ? 'choice' : undefined}>{s.mark}<span>{s.name}</span><Listbox.ItemIndicator className="tick"><CheckIcon size={14} weight="bold" trigger={false} /></Listbox.ItemIndicator><kbd>{i + 1}</kbd></Listbox.Item>)}</Listbox.List></Listbox.Root>;
}
/** A state as a tinted pill: its icon and its name. */
export const Badge = ({ of, size = 14 }) => <span className="badge" style={{ '--c': `var(${of.hue})` }}>{of.mark(size)}<span>{of.name}</span></span>;
/** Changes the state of an issue: a menu on the Mac, a sheet that comes up on the iPhone. */
export function StatePick({ issue, hand, sheet, className, children }) {
  const state = useIssueState(issue.id), box = useContext(Machine), { quiet } = useContext(Choice), [open, setOpen] = useState(false), still = useRef(false), popup = useRef(null), toast = Toast.useToastManager(), was = state.at;
  const root = { open, onOpenChange: o => { still.current = quiet(); setOpen(o); }, modal: false };
  // The list opens with the keys on it. A sheet starts below the edge, so nothing may be scrolled to show what takes focus.
  const land = () => { if (!still.current) requestAnimationFrame(() => popup.current?.querySelector('[role=option][tabindex="0"]')?.focus({ preventScroll: true })); return false; }, floats = { ref: popup, initialFocus: land, finalFocus: () => !still.current };
  const done = () => { still.current = quiet(); setOpen(false); }, list = <StateList onPick={done} state={{ ...state, go: to => { state.go(to); if (to !== was && !sheet && !quiet()) toast.add({ title: `${issue.id} moved to ${state.all[to].name}`, actionProps: { children: 'Undo', onClick: () => state.to(was) } }); } }} />;
  const press = { className, 'data-of': state.place, 'data-hand': open ? undefined : hand, 'aria-label': `${issue.id}, status: ${state.name}` }, inside = children(state);
  return sheet ? <Drawer.Root {...root} swipeDirection="down"><Drawer.Trigger {...press}>{inside}</Drawer.Trigger><Drawer.Portal container={box}><Drawer.Backdrop className="dim" /><Drawer.Viewport className="rise"><Drawer.Popup className="ios-sheet" {...floats}><i className="grab" /><Drawer.Content><Drawer.Title className="sheet-title">Status</Drawer.Title>{list}</Drawer.Content></Drawer.Popup></Drawer.Viewport></Drawer.Portal></Drawer.Root>
    : <Popover.Root {...root}><Popover.Trigger {...press}>{inside}</Popover.Trigger><Popover.Portal container={box}><Popover.Positioner className="floats" side="bottom" align="start" sideOffset={5} collisionBoundary={box ?? undefined} collisionPadding={8}><Popover.Popup className="card-menu" aria-label="Change status" {...floats}>{list}</Popover.Popup></Popover.Positioner></Popover.Portal></Popover.Root>;
}

/** A button that is only an icon says its name when it is pointed at. */
function Tip({ text, children }) {
  const box = useContext(Machine);
  return <Tooltip.Root><Tooltip.Trigger render={children} /><Tooltip.Portal container={box}><Tooltip.Positioner className="floats" sideOffset={6} collisionBoundary={box ?? undefined} collisionPadding={8}><Tooltip.Popup className="tip">{text}</Tooltip.Popup></Tooltip.Positioner></Tooltip.Portal></Tooltip.Root>;
}
/** Something that can be kept, liked or followed: outline when it is off, filled when it is on. */
export function Mark({ of, icon, label, size = 16, className = 'tap', hand, tip, children }) {
  const { marks, flip } = useContext(Work), f = useFill([icon]), on = !!marks[of], button = <Toggle className={className} data-hand={hand} data-of={icon} data-kind={icon} pressed={on} onPressedChange={() => { f.tell(0, !on); flip(of); }} aria-label={label}>{f.icon(0, on, size)}{children?.(on)}</Toggle>;
  return tip ? <Tip text={on ? tip[1] : tip[0]}>{button}</Tip> : button;
}
function Step({ of, text, hand }) {
  const { marks, flip } = useContext(Work), t = useTurn(['circle', 'check-circle'], [marks[of] ? 1 : 0, () => flip(of)]);
  return <li><Toggle className="step" data-of={t.place} pressed={t.on} onPressedChange={t.step} data-hand={hand}><span className="state">{t.icon(17, t.on ? 'fill' : 'bold')}</span><span>{text}</span></Toggle></li>;
}
export function Steps({ issue, hand }) {
  const { marks } = useContext(Work), key = i => `step:${issue.id}:${i}`, done = issue.steps.map((_, i) => !!marks[key(i)]), next = done.indexOf(false);
  return <div className="steps"><h5>Steps<small>{done.filter(Boolean).length} of {done.length}</small></h5><ul>{issue.steps.map((text, i) => <Step key={i} of={key(i)} text={text} hand={i === (next < 0 ? 0 : next) ? hand : undefined} />)}</ul></div>;
}

const WAVE = [5, 9, 14, 8, 12, 18, 11, 6, 9, 15, 20, 13, 7, 10, 16, 12, 8, 5, 11, 17, 14, 9, 6, 12, 8, 15, 10, 6, 4];
function Voice({ hand }) {
  const t = useTurn(['play', 'pause']);
  return <div className="voice" data-on={t.on || undefined}><Button className="voice-play" data-of={t.place} data-hand={hand} aria-label={t.on ? 'Pause voice note' : 'Play voice note'} onClick={t.step}>{t.icon(15, 'fill')}</Button><span className="wave" aria-hidden="true">{[0, 1].map(k => <span key={k}>{WAVE.map((h, i) => <i key={i} style={{ height: h }} />)}</span>)}</span><small>0:24</small></div>;
}
/** What people said about an issue, and three ways to answer without words. */
export function Talk({ issue, hand, like }) {
  const id = issue.id, [name] = TEAM[issue.who];
  return <div className="talk"><h5>Activity</h5><div className="thread">
    <p className="event"><Face who={issue.who} /><span><b>{name}</b> took this on</span><small>2 d</small></p>
    {id === 'POS-214' && <div className="note"><p><Face who="ines" /><b>Ines Moreau</b><small>4 min</small></p><Voice hand={hand} /><span>The bank sends code 54 for this, so we can catch it early.</span>
      <div className="likes">{[['thumbs-up', 'Thumbs up', 3], ['heart', 'Heart', 1], ['eyes', 'Eyes', 2]].map(([icon, label, n], i) => <Mark key={icon} of={`like:${id}:${i}`} icon={icon} label={label} className="like" size={15} hand={like && i === 0 ? like : undefined}>{on => <span>{n + on}</span>}</Mark>)}</div></div>}</div></div>;
}

/** A line through points that never swings past them. */
function curve(p) {
  const n = p.length, d = p.slice(1).map((q, i) => (q[1] - p[i][1]) / (q[0] - p[i][0])), m = p.map((_, i) => i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])), f = v => v.toFixed(2);
  return 'M' + p[0].map(f) + p.slice(1).map((q, i) => { const w = (q[0] - p[i][0]) / 3; return `C${f(p[i][0] + w)},${f(p[i][1] + m[i] * w)} ${f(q[0] - w)},${f(q[1] - m[i + 1] * w)} ${f(q[0])},${f(q[1])}`; }).join('');
}
const DAY = i => 'Jun ' + (i + 1);
/** One figure over time, with the same days before it behind. */
export function Chart({ figure: [, name, , , , now, before], marks = 4 }) {
  const id = useId(), [at, setAt] = useState(null), last = now.length - 1, most = Math.max(...now, ...before), step = [1, 2, 5, 10].find(s => most / s <= marks) ?? 20, top = Math.ceil(most / step) * step, x = i => i / last * 100, y = v => 100 - v / top * 100;
  const [line, old] = useMemo(() => [now, before].map(v => curve(v.map((n, i) => [x(i), y(n)]))), [now]), see = e => { const r = e.currentTarget.getBoundingClientRect(); setAt(Math.max(0, Math.min(last, Math.round((e.clientX - r.left) / r.width * last)))); };
  return <div className="chart" role="img" aria-label={`${name} from ${DAY(0)} to ${DAY(last)}: from ${now[0]} to ${now[last]}`}>
    <div className="scale">{Array.from({ length: top / step + 1 }, (_, i) => <span key={i} style={{ top: y(i * step) + '%' }}>{i * step}</span>)}</div>
    <div className="plot" onPointerMove={see} onPointerDown={see} onPointerLeave={() => setAt(null)}>{Array.from({ length: top / step + 1 }, (_, i) => <i key={i} className="rule" style={{ top: y(i * step) + '%' }} />)}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--line-ink)" stopOpacity=".18" /><stop offset="1" stopColor="var(--line-ink)" stopOpacity="0" /></linearGradient></defs><path d={line + 'L100,100L0,100Z'} fill={`url(#${id})`} /><path className="old" d={old} /><path className="now" d={line} /></svg>
      {at !== null && <><i className="hair" style={{ left: x(at) + '%' }} /><i className="dot" style={{ left: x(at) + '%', top: y(now[at]) + '%' }} /><div className="read" data-left={at > last / 2 || undefined} style={{ left: x(at) + '%' }}><b>{DAY(at)}</b><span><i />This cycle<em>{now[at]}</em></span><span><i />Last cycle<em>{before[at]}</em></span></div></>}</div>
    <div className="days">{[0, 3, 7, last].map(i => <span key={i} style={{ left: x(i) + '%' }}>{DAY(i)}</span>)}</div></div>;
}
