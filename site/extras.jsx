// The icons that are ours and not Phosphor's. All of them show a number, so each card has one to drag.
import { useState } from 'react'; import { HeartIcon } from 'phosphor-fluid'; import * as icons from 'phosphor-fluid/extras';
import { BOTH, Copy, Seg, Slider, WEIGHTS } from './ui.jsx';

const ABOUT = { PieIcon: ['Pie', 'Steps done, an upload, a quota.'], PieDashedIcon: ['Dashed pie', 'For something planned or not yet started.'], BatteryLevelIcon: ['Battery level', 'Each bar is a quarter.'], GaugeLevelIcon: ['Gauge level', 'Speed, load, a score.'] };
const percent = v => `${Math.round(v * 100)}%`, code = (name, value, weight) => `<${name} value={${value}}${weight === 'regular' ? '' : ` weight="${weight}"`} />`;

function Card({ name, weight, color, first }) {
  const [value, setValue] = useState(first), Icon = icons[name], [title, about] = ABOUT[name] || [name, ''];
  return <section className="extra"><header><h2>{title}</h2><p>{about}</p></header>
    <div className="extra-sizes" style={{ color: color || undefined }}><Icon size={112} value={value} weight={weight} />{[48, 24, 16].map(s => <Icon key={s} size={s} value={value} weight={weight} />)}</div>
    <Slider label="Value" min={0} max={1} step={.01} value={value} show={percent} reset={() => setValue(first)} onChange={setValue} />
    <div className="extra-jump" role="group" aria-label={`Move ${title} to`}>{[0, .25, .5, .75, 1].map(v => <button key={v} type="button" className="button" aria-pressed={v === value} onClick={() => setValue(v)}>{percent(v)}</button>)}</div>
    <pre tabIndex={0}><code>{code(name, value, weight)}</code></pre><Copy text={`import { ${name} } from "phosphor-fluid/extras";\n\n${code(name, value, weight)}`} className="button solid" label={`Copy the code of ${title}`}>Copy code</Copy>
  </section>;
}

export function Extras({ weight, onWeight, color }) {
  const w = weight === BOTH ? 'regular' : weight;
  return <div className="extras"><div className="extras-head"><div><h1>Extras</h1><p>Icons Phosphor doesn’t have, drawn by us to match. They come from <code>phosphor-fluid/extras</code> and show any number from 0 to 1.</p></div><Seg label="Weight" className="weights" value={w} onChange={onWeight} options={WEIGHTS.map(([v, text]) => [v, text, <HeartIcon key="i" size={18} weight={v} trigger="hover" />])} /></div>
    <div className="extras-cards">{Object.keys(icons).map((name, i) => <Card key={name} name={name} weight={w} color={color} first={[.65, .4, .75, .25][i % 4]} />)}</div></div>;
}
