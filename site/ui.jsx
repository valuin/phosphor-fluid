// The controls of the gallery, on Base UI: it owns keys, focus and what a screen reader hears; site.css owns the looks. A plain button is Base UI's Button with a class.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@base-ui/react/button'; import { Checkbox } from '@base-ui/react/checkbox'; import { Combobox } from '@base-ui/react/combobox'; import { Select } from '@base-ui/react/select'; import { Slider as Base } from '@base-ui/react/slider'; import { Tabs } from '@base-ui/react/tabs'; import { Toggle } from '@base-ui/react/toggle'; import { ToggleGroup } from '@base-ui/react/toggle-group';
import { CaretDownIcon, CheckIcon, CopyIcon, HeartIcon, MagnifyingGlassIcon } from 'phosphor-fluid';
import { BY_NAME, ICONS, search } from './icons.js';
export { Button, Toggle };
export const { Tab } = Tabs;

/** The word for it on this device. */
export const TAP = matchMedia('(hover:none)').matches ? 'Tap' : 'Click';
export const WEIGHTS = [['regular', 'Regular'], ['thin', 'Thin'], ['light', 'Light'], ['bold', 'Bold'], ['duotone', 'Duotone'], ['fill', 'Filled']];
/** Not a weight but a way between two: outline at rest, filled when it is pointed at or chosen. */
export const BOTH = 'both', FILLS = 'weight={on ? "fill" : "regular"}';
const Half = () => <i className="half"><HeartIcon size={18} trigger={false} /><HeartIcon size={18} weight="fill" trigger={false} /></i>;

export function useMedia(query) { const q = useMemo(() => matchMedia(query), [query]), [yes, set] = useState(q.matches); useEffect(() => { const f = () => set(q.matches); q.addEventListener('change', f); return () => q.removeEventListener('change', f); }, [q]); return yes; }

/** Tabs with a mark behind the chosen one that travels to the next (.glide). Root and list are one element. */
export const TabRow = ({ value, onChange, orientation, children, ...list }) => <Tabs.Root value={value} onValueChange={onChange} orientation={orientation} render={<Tabs.List {...list} />}>{children}<Tabs.Indicator className="glide" /></Tabs.Root>;
/** A choice of which exactly one is on. It moves like tabs, but nothing opens, so a screen reader hears radio buttons and the arrow keys choose. */
export const OneOf = ({ label, ...rest }) => <TabRow role="radiogroup" aria-label={label} activateOnFocus {...rest} />;
export const One = props => <Tab render={(p, { active }) => <button {...p} role="radio" aria-checked={active} aria-selected={undefined} />} {...props} />;
/** One of a few words, side by side. options: [value, text, icon]; a value may be anything. */
export const Seg = ({ label, options, value, onChange, className = '' }) => <OneOf label={label} className={'seg ' + className} value={String(value)} onChange={v => onChange(options.find(o => String(o[0]) === v)[0])}>{options.map(([v, text, icon]) => <One key={String(v)} value={String(v)} aria-label={text}>{icon}<span>{text}</span></One>)}</OneOf>;
/** How fast the picture plays here, for a closer look. The icon itself stays as it is. */
export const Playback = ({ rate, onRate }) => <Seg label="Playback speed" className="rates" value={rate} onChange={onRate} options={[.25, .5, 1, 1.25].map(r => [r, r + '×'])} />;
export const WeightSeg = ({ value, onChange }) => <Seg label="Weight" className="weights" value={value} onChange={onChange} options={[...WEIGHTS.map(([w, text]) => [w, text, <HeartIcon key="i" size={18} weight={w} trigger="hover" />]), [BOTH, 'Regular to filled', <Half key="i" />]]} />;
export const Chips = ({ label, options, value, onChange }) => <ToggleGroup multiple className="chips" aria-label={label} value={value} onValueChange={onChange}>{options.map(([v, text]) => <Toggle key={v} value={v}>{text}</Toggle>)}</ToggleGroup>;

const Line = thumb => <Base.Control className="range-control"><Base.Track className="range-track" data-base-ui-swipe-ignore=""><Base.Indicator className="range-fill" /><Base.Thumb className="range-thumb" {...thumb} /></Base.Track></Base.Control>;
/** A line with a handle and no text of its own: a moment in time. */
export const Range = ({ label, ...rest }) => <Base.Root className="range" thumbAlignment="edge-client-only" {...rest}><Line getAriaLabel={() => label} /></Base.Root>;
export const Slider = ({ label, show = v => v, reset, onChange, ...rest }) => <Base.Root className="slider" thumbAlignment="edge-client-only" onValueChange={onChange} {...rest}><Base.Label>{label}</Base.Label><output onDoubleClick={reset}>{show(rest.value)}</output><Line getAriaValueText={(_, v) => String(show(v))} /></Base.Root>;

/** One of a list that opens downward. options: [value, text]. show(value) draws what an option does; only while the list is on screen. */
export function Pick({ label, options, value, onChange, show }) {
  const [live, setLive] = useState(false), trigger = useRef(null), items = options.map(([value, label]) => ({ value, label }));
  return <Select.Root items={items} value={value} onValueChange={onChange} modal={false} onOpenChange={o => { if (!o) return; setLive(true); const t = trigger.current, low = 300 - (innerHeight - t.getBoundingClientRect().bottom); if (low > 0) t.closest('.panel,.sheet-body').scrollTop += low; }} onOpenChangeComplete={o => o || setLive(false)}><div className="pick"><Select.Label>{label}</Select.Label><Select.Trigger ref={trigger} className="select"><Select.Value /><Select.Icon className="caret"><CaretDownIcon size={14} weight="bold" /></Select.Icon></Select.Trigger></div>
    <Select.Portal><Select.Positioner className="over" side="bottom" align="end" sideOffset={6} collisionPadding={8} alignItemWithTrigger={false} collisionAvoidance={{ side: 'none', align: 'shift', fallbackAxisSide: 'none' }}><Select.Popup className="pop menu"><Select.ScrollUpArrow className="more-up"><CaretDownIcon size={12} weight="bold" /></Select.ScrollUpArrow><Select.List className="menu-list">{items.map(({ value, label }) => <Select.Item key={String(value)} value={value} className="menu-item"><span className="menu-show" aria-hidden="true">{live && show(value)}</span><Select.ItemText>{label}</Select.ItemText><Select.ItemIndicator className="menu-check"><CheckIcon size={14} weight="bold" /></Select.ItemIndicator></Select.Item>)}</Select.List><Select.ScrollDownArrow className="more-down"><CaretDownIcon size={12} weight="bold" /></Select.ScrollDownArrow></Select.Popup></Select.Positioner></Select.Portal></Select.Root>;
}
export const Check = ({ checked, onChange, children }) => <label className="check"><Checkbox.Root checked={checked} onCheckedChange={onChange} className="box"><Checkbox.Indicator><CheckIcon size={12} weight="bold" /></Checkbox.Indicator></Checkbox.Root>{children}</label>;

/** A label that changes keeps the width of its longest text, so nothing beside it moves. */
export const Steady = ({ texts, now, live }) => <span className="steady" aria-live={live}>{texts.map((t, i) => <span key={i} data-on={i === now || undefined}>{t}</span>)}</span>;

/** Copies, and shows it by its own icon turning into a check. */
export function Copy({ text, children, className = 'button', label }) {
  const [done, set] = useState(false), t = useRef(0); useEffect(() => () => clearTimeout(t.current), []);
  const copy = async e => { e.stopPropagation(); const s = typeof text === 'function' ? text() : text; try { await navigator.clipboard.writeText(s); } catch { const a = Object.assign(document.createElement('textarea'), { value: s, style: 'position:fixed;opacity:0' }); document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); } set(true); clearTimeout(t.current); t.current = setTimeout(() => set(false), 1400); };
  return <Button className={className} aria-label={label} onClick={copy}>{done ? <CheckIcon size={16} weight="bold" /> : <CopyIcon size={16} />}<Steady texts={[children, 'Copied']} now={+done} live="polite" /></Button>;
}

const NAMES = ICONS.map(i => i.name), ROW = 7, ROOM = ROW * 14;
/** A button that opens a grid of every icon, with a search. More rows are made as they are reached. */
export function Picker({ title, value = null, onPick, className, children, label }) {
  const [open, setOpen] = useState(false), [q, setQ] = useState(''), [room, setRoom] = useState(ROOM), list = useRef(null), all = useMemo(() => open ? search(q).map(i => i.name) : [], [open, q]), shown = all.slice(0, room), rows = []; for (let i = 0; i < shown.length; i += ROW) rows.push(shown.slice(i, i + ROW));
  return <Combobox.Root grid items={NAMES} filteredItems={shown} filter={null} autoHighlight value={value} onValueChange={v => v && onPick(v)} inputValue={q} onInputValueChange={(v, { reason }) => { if (reason !== 'input-change' && reason !== 'input-clear') return; setQ(v); setRoom(ROOM); if (list.current) list.current.scrollTop = 0; }} open={open} onOpenChange={o => { setOpen(o); if (o) { setQ(''); setRoom(ROOM); } }}>
    <Combobox.Trigger className={className} aria-label={label}>{children}</Combobox.Trigger>
    <Combobox.Portal><Combobox.Positioner className="over" sideOffset={8} collisionPadding={8}><Combobox.Popup className="pop picker" aria-label={title}>
      <div className="field"><MagnifyingGlassIcon size={18} /><Combobox.Input placeholder={`Search ${ICONS.length.toLocaleString('en')} icons`} aria-label={title} /></div>
      <div className="picks" ref={list} onScroll={e => { const g = e.currentTarget; if (room < all.length && g.scrollTop + g.clientHeight > g.scrollHeight - 240) setRoom(room + ROOM); }}><Combobox.Empty className="picks-none">{q && `No icon matches “${q}”.`}</Combobox.Empty>
        <Combobox.List>{rows.map(r => <Combobox.Row key={r[0]} className="picks-row">{r.map(name => { const { Icon } = BY_NAME.get(name); return <Combobox.Item key={name} value={name} className="picks-item" title={name} aria-label={name} data-fluid-zone=""><Icon size={24} /></Combobox.Item>; })}</Combobox.Row>)}</Combobox.List></div>
    </Combobox.Popup></Combobox.Positioner></Combobox.Portal>
  </Combobox.Root>;
}
