// phosphor-fluid next to six other icon sets, measured. The numbers are docs/bench/results.json; bench/compare makes them.
import { useMemo } from 'react'; import { logo } from './logo.js'; import { OneOf, Toggle } from './ui.jsx'; import results from '../docs/bench/results.json';
import { MARKS } from './marks.local.js';

const { sets, panels } = results;
export const RIVALS = ['lucide-animated', 'heroicons-animated', 'lordicon', 'phosphor', 'lucide', 'heroicons'];

const Ours = ({ id }) => { const html = useMemo(() => logo(id), [id]); return <i className="mark" dangerouslySetInnerHTML={{ __html: html }} />; };
const Mark = ({ set, id }) => set === 'fluid' ? <Ours id={id} /> : <i className="mark">{MARKS[set].map((src, i, { length }) => <img key={i} src={src} alt="" className={length < 2 ? undefined : i ? 'on-dark' : 'on-light'} />)}</i>;

const times = r => r.toFixed(r < 10 ? 1 : 0);
/** What ours is next to theirs, in words. Runs that overlap count as level. */
function verdict({ values, words: [better, worse] }, rival) {
  const theirs = values[rival], [ours, low, high] = values.fluid; if (!theirs) return ['', 'No motion to compare']; if (low <= theirs[2] && theirs[1] <= high) return ['', 'About level'];
  const r = theirs[0] / ours; if (r > 1) return ['good', better === 'faster' ? `${times(r)}× faster` : `${Math.round(100 - 100 / r)}% ${better}`]; return ['', r < .5 ? `${times(1 / r)}× as much` : `${Math.round(100 / r - 100)}% ${worse}`];
}

function Panel({ panel, rival, n }) {
  const { name, about, unit, digits = 0, end, values, first } = panel, [tone, says] = verdict(panel, rival), say = v => v.toFixed(v < 10 ? Math.max(1, digits) : digits);
  const rows = Object.entries(values).sort(([, a], [, b]) => (a?.[0] ?? Infinity) - (b?.[0] ?? Infinity) || 0);
  return <section className="measure" aria-label={name}><header><h2>{name}</h2><p>{about}</p></header><p className="verdict" data-tone={tone}>{says}<span className="sr"> next to {sets[rival].name}</span></p>
    <ul>{rows.map(([k, v]) => <li key={k} data-row data-ours={k === 'fluid' || undefined} data-rival={k === rival || undefined} data-still={!sets[k].moves || undefined} data-none={!v || undefined}><Mark set={k} id={'m' + n} /><span>{sets[k].name}</span><b>{v && <s data-cut={v[0] > end || undefined} style={{ width: Math.min(100, v[0] / end * 100) + '%', '--first': first && k === 'fluid' ? first / v[0] * 100 + '%' : undefined }} />}</b><em>{v ? <>{+say(v[0]) >= 1000 ? (+say(v[0])).toLocaleString('en') : say(v[0])}<small> {unit}</small></> : <><span aria-hidden="true">–</span><span className="sr">does not move</span></>}</em></li>)}</ul>
    {first && <p className="aside">{say(first)} KB of ours comes with the page. The rest, which moves the icons, comes once the page is idle.</p>}</section>;
}

export const Benchmark = ({ rival, onRival }) => <main className="benchmark">
  <header className="lead"><h1><b>Half the time</b> and <b>a fifth of the memory</b> of Lucide Animated</h1><p>That is the lightest animated set we tested. Pick any of the six to compare.</p></header>
  <div className="against"><OneOf label="Compare with" className="rivals" value={rival} onChange={onRival}>{RIVALS.map(k => <Toggle key={k} value={k}><Mark set={k} />{sets[k].name}</Toggle>)}</OneOf><p className="key"><span><i />Animated</span><span><i className="hollow" />Still</span><span>Shorter is better</span></p></div>
  <div className="measures">{panels.map((p, n) => <Panel key={p.name} panel={p} rival={rival} n={n} />)}
    <section className="measure how"><h2>How we measured</h2><ul><li>We ran this ourselves on 29 December 2026: the same 25 icons from every set, the middle result of 5 to 7 runs.</li><li>Chrome 161 on a laptop, slowed 4× to stand in for a weaker one. Not compared on phones, in Safari or in Firefox.</li><li>“About level” means the runs overlap. Every set moves its icons in its own way, so the two work tests compare what each does, not equal movement.</li><li>Phosphor 2.1.10, Lucide 1.96.0, Heroicons 2.2.0, Lucide Animated from its site, Heroicons Animated 1.4.0, Lordicon 2.0.0 with its example icons. Logos belong to their projects.</li></ul></section></div>
</main>;
