// The places in the sample product where an icon changes. Each has icons of its own, until the visitor puts others there.
import { createContext, useContext, useState } from 'react';
import { BY_NAME } from './icons.js'; import { One, OneOf } from './ui.jsx'; import { STATES } from './tracker-data.js';

/** fill: icons fill in; otherwise one turns into the next. changes: the visitor's icons by place, { [place]: { [which]: name } }. follow(place, names, leg, which): the visitor pressed this change, so the panel shows it. quiet(): the pointer is pressing, not a person, so nothing may take the focus. */
export const Choice = createContext(null);
/** An icon that is part of the product and never changes. */
export const Still = ({ name, size = 16, ...rest }) => { const { Icon } = BY_NAME.get(name); return <Icon size={size} {...rest} />; };

const STATE = STATES.map(s => s[0]).join();
/** What each place is called. A place goes by its own icons. */
export const TITLES = { [STATE]: 'Status', 'play,pause': 'Voice note', 'link-simple,check': 'Copy link', 'circle,check-circle': 'Steps', 'bell,bell-slash': 'Notifications',
  'bookmark-simple': 'Save', star: 'Favourite', bell: 'Follow', 'thumbs-up': 'Thumbs up', heart: 'Heart', eyes: 'Eyes', tray: 'Inbox', 'check-square': 'Issues', 'chart-pie-slice': 'Overview', 'squares-four': 'All', 'circle-dashed': 'To do', 'circle-half': 'In progress', 'check-circle': 'Done', 'envelope-simple': 'Unread', folder: 'Open', timer: 'Cycle time' };
/** Out of sight when the sandbox opens. */
const LATER = ['bell', 'thumbs-up', 'heart', 'eyes'];
/** Where a list of icons goes when the sandbox opens with it: to the place it comes from, or to one in plain sight. */
export function placeOf(list, fill) {
  const key = list.join(), which = list.map(n => STATES.findIndex(s => s[0] === n));
  if (key in TITLES && key !== STATE && !LATER.includes(key)) return { key, home: true };
  return !fill && list.length === 2 && !which.includes(-1) ? { key: STATE, which, home: true } : { key: fill ? 'bookmark-simple' : 'bell,bell-slash' };
}

/** One place where an icon becomes the next. held: [at, set] when something else keeps the state. */
export function useTurn(own, held) {
  const c = useContext(Choice), place = own.join(), mine = c.changes[place], names = mine && !held ? Object.values(mine) : own.map((n, i) => mine?.[i] ?? n), key = names.join(), [s, set] = useState({}), at = (held ? held[0] : s.key === key ? s.at : 0) % names.length;
  const to = at => held ? held[1](at) : set({ key, at }), { Icon } = BY_NAME.get(names[at]);
  const go = next => { if (next === at) return; if (!c.fill) own.length > 2 ? c.follow(place, [names[at], names[next]], 0, [at, next]) : c.follow(place, names, (next + names.length - 1) % names.length); to(next); };
  return { at, names, place, on: at > 0, to, go, step: () => go((at + 1) % names.length), icon: (size, weight) => <Icon size={size} weight={mine?.[at] ? c.weight : weight} motion={c.motion} /> };
}
/** The icons of a sample that fill in. */
export function useFill(own) {
  const c = useContext(Choice);
  return { tell: (i, on) => { if (c.fill) c.follow(own[i], [c.changes[own[i]]?.[0] ?? own[i]], on ? 0 : 1); }, icon: (i, on, size = 22) => { const { Icon } = BY_NAME.get(c.changes[own[i]]?.[0] ?? own[i]); return <Icon size={size} weight={on ? 'fill' : 'regular'} motion={c.motion} />; } };
}
/** A row of places where one is chosen, and its icon is the filled one. own: [icon, word, extra]. */
export function Places({ own, className, label, orientation, at, set, again, hand, size, children = o => <><span>{o[1]}</span>{o[2]}</> }) {
  const f = useFill(own.map(o => o[0])); return <OneOf className={className} label={label} orientation={orientation} value={String(at)} onChange={v => { f.tell(+v, true); set(+v); }}>{own.map((o, i) => <One key={i} value={String(i)} onClick={i === at ? again : undefined} data-of={o[0]} data-hand={i === (at + 1) % own.length ? hand : undefined}>{f.icon(i, i === at, size)}{children(o)}</One>)}</OneOf>;
}
