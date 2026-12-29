// The same work tracker on an iPhone: three tabs, and an issue that slides in over them.
import { useContext, useState } from 'react';
import { Toast } from '@base-ui/react/toast';
import { CaretLeftIcon } from 'phosphor-fluid';
import { Places, useTurn } from './choice.jsx'; import { Phone as Frame } from './devices.jsx'; import { Button } from './ui.jsx';
import { Badge, byId, Chart, Face, Label, Mark, PAGES, Project, Rank, StatePick, Steps, Talk, Work } from './tracker.jsx'; import { CYCLES, FIGURES, ISSUES, NEWS, PROJECTS, RANKS, TEAM } from './tracker-data.js'; import { Figures, Said } from './tracker-mac.jsx';

const Inbox = ({ onOpen }) => { const { marks } = useContext(Work), first = NEWS.findIndex((_, i) => !marks['save:' + i]); return <><h4>Inbox</h4><ul className="m-news">{NEWS.slice(0, 8).map(([who, sign, id, did, when, fresh], i) => <li key={i} data-new={fresh || undefined}><Said who={who} sign={sign} /><button className="open" onClick={() => onOpen(id)}><b>{byId(id).title}</b><small><span>{did}</span><time>{when}</time></small></button><Mark of={'save:' + i} icon="bookmark-simple" label={`Save ${id}`} size={19} hand={i === first ? 'keep' : undefined} /></li>)}</ul></>; };
const Issues = ({ onOpen }) => <><h4>Issues</h4>{CYCLES.map(([name, when], c) => <section key={name}><h5>{name}<small>{when}</small></h5><ul className="m-rows">{ISSUES.filter(i => i.cycle === c).map(i => <li key={i.id}><StatePick sheet issue={i} className="tap">{s => s.mark(21)}</StatePick><button className="open" onClick={() => onOpen(i.id)}><b>{i.title}</b><small>{i.id}<Label name={i.label} /></small></button><Face who={i.who} /></li>)}</ul></section>)}</>;
function Overview() { const [at, set] = useState(0); return <><h4>Overview</h4><section className="m-card"><Figures at={at} set={set} hand="sum" /><Chart figure={FIGURES[at]} /></section><h5>Projects</h5><ul className="m-card m-projects">{PROJECTS.map(([, name, c, share, , due], i) => <li key={name}><Project of={i} size={19} /><span><b>{name}</b><span className="meter"><i style={{ '--part': share / 100, '--c': c }} /></span></span><small>{due}</small><Mark of={'star:' + i} icon="star" label={`${name} as a favourite`} size={19} className="tap star" /></li>)}</ul></>; }

function Issue({ issue, back }) {
  const mute = useTurn(['bell', 'bell-slash']);
  return <><header className="m-bar"><Button className="glass" aria-label="Back" onClick={back}><CaretLeftIcon size={18} weight="bold" /></Button><b>{issue.id}</b><Button className="glass" data-of={mute.place} data-hand="mute" aria-label={mute.on ? 'Turn notifications on' : 'Turn notifications off'} onClick={mute.step}>{mute.icon(19, 'regular')}</Button></header>
    <div className="m-scroll issue"><h4>{issue.title}</h4><div className="facts"><span><Rank of={issue.rank} />{RANKS[issue.rank][1]}</span><span><Face who={issue.who} />{TEAM[issue.who][0].split(' ')[0]}</span><StatePick sheet issue={issue} className="pick-state" hand="chip">{s => <Badge of={s} size={15} />}</StatePick></div><p className="about">{issue.about}</p><Steps issue={issue} hand="step" /><Talk issue={issue} hand="voice" like="like" /></div></>;
}
export function IPhone({ fill }) {
  const [tab, setTab] = useState(fill ? 0 : 1), [open, setOpen] = useState(!fill), [id, setId] = useState('POS-214'), Tab = [Inbox, Issues, Overview][tab], show = id => { setId(id); setOpen(true); };
  return <Toast.Provider><Frame><div className="stack" data-open={open || undefined}>
    <div className="layer" inert={open}><div className="m-scroll tabbed" key={tab}><Tab onOpen={show} /></div><Places own={PAGES} className="tab-bar" label="Tabs" hand="tab" size={22} at={tab} set={setTab} /></div>
    <div className="layer front" inert={!open}><Issue key={id} issue={byId(id)} back={() => setOpen(false)} /></div></div></Frame></Toast.Provider>;
}
