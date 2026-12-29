// The library: tiles in a grid that only holds the rows near the screen.
import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { say } from './icons.js'; import { BOTH, Button, Copy, FILLS } from './ui.jsx';
const GAP = 8;

const Tile = memo(function Tile({ item, order, size, weight, color, chosen, onChoose, tab, index }) {
  const { name, component, Icon } = item, both = weight === BOTH, still = both ? 'regular' : weight, [shown, setShown] = useState(still), [hot, setHot] = useState(false);
  useEffect(() => { if (shown === still) return; const t = setTimeout(() => setShown(still), Math.min(order, 60) * 12); return () => clearTimeout(t); }, [still]); // a new weight runs over the page as a wave
  return <div className="tile" data-chosen={chosen || undefined}>
    <Button data-i={index} tabIndex={tab ? 0 : -1} aria-label={say(name)} aria-pressed={chosen} onClick={() => onChoose(name)} onPointerEnter={e => e.pointerType === 'mouse' && setHot(true)} onPointerLeave={() => setHot(false)} onFocus={e => setHot(e.currentTarget.matches(':focus-visible'))} onBlur={() => setHot(false)}><Icon size={size} weight={both && (hot || chosen) ? 'fill' : shown} style={color ? { color } : undefined} /><span>{name}</span></Button>
    <Copy className="quick" label={`Copy ${component}`} text={`<${component}${both ? ' ' + FILLS : weight === 'regular' ? '' : ` weight="${weight}"`} />`}>Copy</Copy>
  </div>;
});

export function Grid({ items, size, weight, color, chosen, onChoose }) {
  const box = useRef(null), [m, setM] = useState({ cols: 8, cell: 88, from: 0, to: 14 }), [focus, setFocus] = useState(0), least = Math.max(84, size + 48);
  useLayoutEffect(() => {
    let raf = 0; const read = () => { raf = 0; const e = box.current; if (!e) return; const r = e.getBoundingClientRect(), cols = Math.max(3, Math.floor((r.width + GAP) / (least + GAP))), cell = (r.width - GAP * (cols - 1)) / cols, row = cell + GAP, from = Math.max(0, Math.floor(-r.top / row) - 2), to = Math.ceil((innerHeight - r.top) / row) + 2; setM(o => o.cols === cols && o.cell === cell && o.from === from && o.to === to ? o : { cols, cell, from, to }); };
    const soon = () => { raf ||= requestAnimationFrame(read); }; read(); const ro = new ResizeObserver(read); ro.observe(box.current); addEventListener('scroll', soon, { passive: true }); addEventListener('resize', soon); return () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('scroll', soon); removeEventListener('resize', soon); };
  }, [least, items]);
  useEffect(() => setFocus(0), [items]);
  const { cols, cell } = m, row = cell + GAP, rows = Math.ceil(items.length / cols), from = Math.min(m.from, Math.max(0, rows - 1)), first = from * cols, view = items.slice(first, m.to * cols), tab = focus >= first && focus < first + view.length ? focus : first;
  const key = e => { const i = +e.target.dataset.i, step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols, Home: -i, End: items.length - 1 - i }[e.key]; if (!step || Number.isNaN(i)) return; const to = i + step; if (to < 0 || to >= items.length) return; e.preventDefault(); setFocus(to);
    const y = box.current.getBoundingClientRect().top + Math.floor(to / cols) * row; if (y < 130 || y + row > innerHeight - 16) scrollBy(0, y < 130 ? y - 130 : y + row - innerHeight + 16); const go = n => { const b = box.current?.querySelector(`[data-i="${to}"]`); if (b) b.focus({ preventScroll: true }); else if (n) requestAnimationFrame(() => go(n - 1)); }; go(8); };
  return <div ref={box} className="grid-space" style={{ height: rows * row - GAP }} onKeyDown={key}><div className="grid" style={{ transform: `translateY(${from * row}px)`, gridTemplateColumns: `repeat(${cols},${cell}px)`, gridAutoRows: cell + 'px' }}>
    {view.map((item, k) => <Tile key={item.name} item={item} index={first + k} order={k} size={size} weight={weight} color={color} chosen={chosen === item.name} onChoose={onChoose} tab={first + k === tab} />)}
  </div></div>;
}
