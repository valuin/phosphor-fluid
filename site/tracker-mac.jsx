// The work tracker in a Mac window: inbox, issues and an overview, with a page for each issue.
import { useContext, useEffect, useRef, useState } from 'react';
import { Collapsible } from '@base-ui/react/collapsible'; import { Toast } from '@base-ui/react/toast'; import { Tooltip } from '@base-ui/react/tooltip';
import { CaretRightIcon, MagnifyingGlassIcon, XIcon } from 'phosphor-fluid';
import { Places, Still, useTurn } from './choice.jsx'; import { Machine, Window } from './devices.jsx'; import { Button, Steady } from './ui.jsx';
import { Badge, byId, Chart, Face, Label, Mark, PAGES, Project, Rank, StatePick, Steps, Talk, Work } from './tracker.jsx'; import { CYCLES, FIGURES, ISSUES, NEWS, PROJECTS, RANKS, TEAM } from './tracker-data.js';

function CopyLink() {
  const t = useTurn(['link-simple', 'check']), timer = useRef(0); useEffect(() => () => clearTimeout(timer.current), []);
  return <Button className="outlined" data-of={t.place} data-hand="copy" onClick={() => { if (!t.on) t.step(); clearTimeout(timer.current); timer.current = setTimeout(() => t.to(0), 1700); }}>{t.icon(15, t.on ? 'bold' : 'regular')}<Steady texts={['Copy link', 'Copied']} now={+t.on} live="polite" /></Button>;
}
const Star = ({ of, hand }) => <Mark of={'star:' + of} icon="star" label={`${PROJECTS[of][1]} as a favourite`} className="tap star" hand={hand} tip={['Add to favourites', 'Remove from favourites']} />;
const Tabs = ({ own, ...rest }) => <Places className="tabs" label="Show" hand="view" size={16} own={own.map(([icon, name, n]) => [icon, name, <em key="n">{n}</em>])} {...rest} />;

const VIEWS = [['squares-four', 'All', () => true], ['circle-dashed', 'To do', s => s < 2], ['circle-half', 'In progress', s => s === 2], ['check-circle', 'Done', s => s === 3]];
const Row = ({ issue, onOpen, hand }) => <li><Rank of={issue.rank} /><button className="open" onClick={onOpen}><b>{issue.title}</b><small>{issue.id}<Label name={issue.label} /></small></button><StatePick issue={issue} hand={hand} className="pick-state">{s => <Badge of={s} />}</StatePick><time>{issue.due}</time><Face who={issue.who} /></li>;
function Issues({ find, onOpen }) {
  const { states } = useContext(Work), [view, setView] = useState(0), found = ISSUES.filter(i => (i.id + ' ' + i.title + ' ' + i.label).toLowerCase().includes(find.trim().toLowerCase())), seen = found.filter(i => VIEWS[view][2](states[i.id])), first = Math.max(0, seen.findIndex(i => states[i.id] < 3));
  return <><header className="head"><h4>Issues</h4><CopyLink /></header><Tabs at={view} set={setView} own={VIEWS.map(([icon, name, fits]) => [icon, name, found.filter(i => fits(states[i.id])).length])} />
    <div className="scroll"><div className="panel-card">{CYCLES.map(([name, when], c) => { const own = seen.filter(i => i.cycle === c), all = ISSUES.filter(i => i.cycle === c), done = all.filter(i => states[i.id] === 3).length; return own.length > 0 && <Collapsible.Root key={name} defaultOpen className="group"><Collapsible.Trigger className="group-head"><b>{name}</b><small>{when}</small><span className="meter"><i style={{ '--part': done / all.length, '--c': 'var(--green)' }} /><span>{done} of {all.length}</span></span><CaretRightIcon size={12} weight="bold" trigger={false} /></Collapsible.Trigger><Collapsible.Panel className="fold"><ul className="rows">{own.map(i => <Row key={i.id} issue={i} hand={i === seen[first] ? 'state' : undefined} onOpen={() => onOpen(i.id)} />)}</ul></Collapsible.Panel></Collapsible.Root>; })}
      {!seen.length && <p className="no-match">{find ? `Nothing matches “${find}”` : 'Nothing here'}</p>}</div></div></>;
}
function Issue({ issue }) {
  return <><header className="head"><h4>{issue.title}</h4><StatePick issue={issue} className="pick-state">{s => <Badge of={s} />}</StatePick></header><div className="scroll"><article className="issue"><div className="facts"><span><Rank of={issue.rank} />{RANKS[issue.rank][1]}</span><span><Project of={issue.project} />{PROJECTS[issue.project][1]}</span><span><Face who={issue.who} />{TEAM[issue.who][0]}</span><span><Still name="calendar-blank" trigger={false} />{issue.due}</span></div>
    <p className="about">{issue.about}</p><div className="acts"><Mark of={'follow:' + issue.id} icon="bell" label="Follow this issue" className="outlined square" tip={['Follow', 'Stop following']} /><CopyLink /></div><Steps issue={issue} /><Talk issue={issue} /></article></div></>;
}
const SIGNS = { 'chat-circle': '--blue', at: '--amber', check: '--green', 'user-plus': '--second', 'arrow-up': '--red' };
function Inbox({ onOpen }) {
  const [view, setView] = useState(0), { marks } = useContext(Work), fits = [() => true, i => NEWS[i][5], i => marks['save:' + i]], first = NEWS.findIndex((_, i) => !marks['save:' + i]);
  return <><header className="head"><h4>Inbox</h4></header><Tabs at={view} set={setView} own={[['tray', 'Everything'], ['envelope-simple', 'Unread'], ['bookmark-simple', 'Saved']].map(([icon, name], k) => [icon, name, NEWS.filter((_, i) => fits[k](i)).length])} />
    <div className="scroll"><ul className="panel-card news">{NEWS.map(([who, sign, id, did, when, fresh], i) => fits[view](i) && <li key={i} data-new={fresh || undefined}><Said who={who} sign={sign} /><button className="open" onClick={() => onOpen(id)}><b>{byId(id).title}</b><small>{did}</small></button><time>{when}</time><Mark of={'save:' + i} icon="bookmark-simple" label={`Save ${id}`} hand={i === first ? 'save' : undefined} tip={['Save', 'Remove']} /></li>)}</ul></div></>;
}
/** Who it was, with a sign for what they did. */
export const Said = ({ who, sign }) => <span className="who"><Face who={who} /><i style={{ '--c': `var(${SIGNS[sign]})` }}><Still name={sign} size={9} weight="bold" trigger={false} /></i></span>;
/** The figures as cards, the chosen one drawn below. */
export const Figures = ({ at, set, hand }) => <Places own={FIGURES.map(f => [f[0], f[1], f])} className="figures" label="Figure" at={at} set={set} hand={hand} size={17}>{([, word, [, , value, change]]) => <><span>{word}</span><b>{value}</b><small>{change}</small></>}</Places>;
function Overview() {
  const [at, set] = useState(0), { marks } = useContext(Work), first = Math.max(0, PROJECTS.findIndex((_, i) => !marks['star:' + i]));
  return <><header className="head"><h4>Overview</h4><span className="when"><Still name="calendar-blank" size={15} trigger={false} />Jun 1 to 12</span></header><div className="scroll overview"><Figures at={at} set={set} hand="figure" /><section className="panel-card chart-card"><Chart figure={FIGURES[at]} /></section>
    <section className="panel-card"><table><thead><tr><th>Project</th><th>Progress</th><th className="lead">Lead</th><th className="due">Due</th><th aria-label="Favourite" /></tr></thead><tbody>{PROJECTS.map(([, name, c, share, lead, due], i) => <tr key={name}><td><span className="named"><Project of={i} />{name}</span></td><td><span className="meter"><i style={{ '--part': share / 100, '--c': c }} />{share}%</span></td><td className="lead"><Face who={lead} /></td><td className="due"><time>{due}</time></td><td><Star of={i} hand={i === first ? 'star' : undefined} /></td></tr>)}</tbody></table></section></div></>;
}

/** Says what was just done, and takes it back. */
function Notes() { const { toasts } = Toast.useToastManager(), box = useContext(Machine); return <Toast.Portal container={box}><Toast.Viewport className="said-room">{toasts.map(t => <Toast.Root key={t.id} toast={t} className="said"><Toast.Content className="said-in"><Still name="check-circle" size={17} weight="fill" trigger={false} /><Toast.Title /><Toast.Action className="undo" /><Toast.Close className="tap small" aria-label="Close"><XIcon size={12} weight="bold" /></Toast.Close></Toast.Content></Toast.Root>)}</Toast.Viewport></Toast.Portal>; }

export function Mac({ fill }) {
  const [page, setPage] = useState(fill ? 2 : 1), [issue, setIssue] = useState(null), [find, setFind] = useState(''), { marks } = useContext(Work), go = p => { setPage(p); setIssue(null); setFind(''); }, fav = PROJECTS.map((_, i) => i).filter(i => marks['star:' + i]);
  return <Tooltip.Provider delay={350}><Toast.Provider limit={2} timeout={5000}><Window side={<>
    <div className="team"><i>N</i><b>Northside</b></div>
    <Places own={PAGES.map(([icon, name], i) => [icon, name, i === 0 && <em key="n">3</em>])} className="places" label="Pages" orientation="vertical" size={17} hand="page" at={page} set={go} again={() => setIssue(null)} />
    <div className="favourites"><small>Favourites</small>{fav.map(i => <span key={i} className="place"><Project of={i} size={17} /><span>{PROJECTS[i][1]}</span></span>)}{!fav.length && <p>Star a project to keep it here.</p>}</div>
    <div className="me"><Face who="mia" /><span><b>Mia Sand</b><small>Product</small></span></div></>}>
    <div className="top-line"><div className="crumbs" role="navigation" aria-label="Where you are"><span>Shop team</span><CaretRightIcon size={11} weight="bold" trigger={false} />{issue ? <><Button onClick={() => setIssue(null)}>{PAGES[page][1]}</Button><CaretRightIcon size={11} weight="bold" trigger={false} /><b>{issue}</b></> : <b>{PAGES[page][1]}</b>}</div>
      <label className="find-in"><MagnifyingGlassIcon size={15} trigger={false} /><input value={find} placeholder="Search issues" aria-label="Search issues" onChange={e => { setFind(e.target.value); setPage(1); setIssue(null); }} /></label></div>
    <div className="page" key={page + (issue ?? '')}>{issue ? <Issue issue={byId(issue)} /> : page === 0 ? <Inbox onOpen={setIssue} /> : page === 1 ? <Issues find={find} onOpen={setIssue} /> : <Overview />}</div><Notes /></Window></Toast.Provider></Tooltip.Provider>;
}
