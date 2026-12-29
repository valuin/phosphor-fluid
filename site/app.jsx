// The gallery: the library with a panel for the chosen icon, and the sandbox. The address holds the icons: #bell, #sandbox/play,pause/fill (from one to the next, filled), #sandbox/heart/both (from outline to filled), #benchmark/lucide (measured next to that set).
import { useCallback, useDeferredValue, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'; import { createRoot } from 'react-dom/client'; import { Drawer } from '@base-ui/react/drawer'; import { Input } from '@base-ui/react/input';
import { ChartBarHorizontalIcon, MagnifyingGlassIcon, MoonIcon, SquaresFourIcon, SunIcon, SwapIcon, XIcon } from 'phosphor-fluid';
import { Benchmark, RIVALS } from './benchmark.jsx'; import { Grid } from './grid.jsx'; import { ARRIVE, LEVEL, WAVES, logo } from './logo.js'; import { BY_NAME, CATEGORIES, ICONS, search } from './icons.js'; import { Inspector } from './inspector.jsx'; import { Sandbox, START } from './sandbox.jsx'; import { BOTH, Button, One, OneOf, Seg, Slider, Tab, TabRow, WEIGHTS, WeightSeg, useMedia } from './ui.jsx';

const SIZES = [16, 20, 24, 32, 40, 48, 64], COLOR_NAMES = { '': 'Text color', '#e5484d': 'Red', '#e2570c': 'Orange', '#2f9e52': 'Green', '#0d86c9': 'Blue', '#3e63dd': 'Indigo', '#8e4ec6': 'Purple' }, COLORS = Object.keys(COLOR_NAMES), known = w => WEIGHTS.some(x => x[0] === w);
const keep = (k, v) => { try { localStorage.setItem(k, v); } catch {} }, kept = (k, or) => { try { return localStorage.getItem(k) ?? or; } catch { return or; } };
const read = (h = location.hash) => { const [a = '', b = '', c = ''] = decodeURIComponent(h.slice(1)).split('/'); if (a === 'benchmark') return { page: a, rival: RIVALS.includes(b) ? b : RIVALS[0] }; if (a === 'sandbox') { const list = b.split(',').filter(n => BY_NAME.has(n)).slice(0, 6); const both = c === BOTH; return { page: 'sandbox', list: list.length > +!both ? list : START[both ? 'fill' : 'swap'], weight: known(c) || both ? c : 'regular' }; } return { page: 'library', name: BY_NAME.has(a) ? a : null }; };

function Theme() {
  const dark = matchMedia('(prefers-color-scheme:dark)').matches, [t, set] = useState(() => document.documentElement.dataset.theme || (dark ? 'dark' : 'light')); const flip = () => { const n = t === 'dark' ? 'light' : 'dark', root = document.documentElement; set(n); root.dataset.flip = ''; root.dataset.theme = n; getComputedStyle(root).color; delete root.dataset.flip; keep('theme', n); }; // all at once: no control fades from one theme to the other
  return <Button className="icon-button ring" aria-label={t === 'dark' ? 'Light theme' : 'Dark theme'} onClick={flip}>{t === 'dark' ? <MoonIcon size={20} weight="fill" /> : <SunIcon size={20} weight="fill" />}</Button>;
}

/** The logo. It fills when the page opens, and again when asked. */
function Logo({ ref }) {
  const at = useRef(null), html = useMemo(() => logo('logo', '', 'aria-hidden="true"'), []);
  const run = (keys, ms) => { const e = at.current, now = e.querySelector('.level'); if (matchMedia('(prefers-reduced-motion: reduce)').matches || now.getAnimations().length) return; now.animate(keys.map(([offset, y]) => ({ offset, transform: `translateY(${y}px)`, easing: 'ease-in-out' })), ms); e.querySelector('.wave').animate([{ transform: 'none' }, { transform: `translateX(${WAVES}px)` }], { duration: ms, easing: 'ease-out' }); };
  useImperativeHandle(ref, () => ({ play: () => run(LEVEL, 1900) })); useEffect(() => run(ARRIVE, 1700), []);
  return <i ref={at} dangerouslySetInnerHTML={{ __html: html }} />;
}
/** On a narrow screen the panel comes up from below and goes with a swipe down, a tap beside it or Escape. */
const Sheet = ({ open, onClose, name, children }) => <Drawer.Root open={open} onOpenChange={o => o || onClose()}><Drawer.Portal><Drawer.Backdrop className="sheet-back" /><Drawer.Viewport className="sheet-room" onClick={e => open && e.target === e.currentTarget && onClose() /* Firefox: Base UI misses a tap here */}><Drawer.Popup className="sheet" aria-label={name}><i className="sheet-grip" /><Drawer.Content className="sheet-body">{children}</Drawer.Content></Drawer.Popup></Drawer.Viewport></Drawer.Portal></Drawer.Root>;

function App() {
  const mark = useRef(null), [at, setAt] = useState(read), [q, setQ] = useState(''), [cat, setCat] = useState(null), [weight, setWeight] = useState(() => at.weight || (known(kept('weight')) || kept('weight') === BOTH ? kept('weight') : 'regular')), [size, setSize] = useState(() => SIZES.includes(+kept('size')) ? +kept('size') : 32), [color, setColor] = useState(() => kept('color', '')), field = useRef(null), wide = useMedia('(min-width:1180px)'), phone = useMedia('(max-width:820px)'), last = useRef(null);
  const sandbox = at.page === 'sandbox', benchmark = at.page === 'benchmark', library = at.page === 'library', text = useDeferredValue(q), items = useMemo(() => search(text, cat), [text, cat]), name = at.name || (wide ? 'bell' : null);
  const arrive = at => { setAt(at); if (at.weight) setWeight(at.weight); };
  useEffect(() => { const f = () => arrive(read()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  useEffect(() => { keep('weight', weight); keep('size', size); keep('color', color); }, [weight, size, color]);
  useEffect(() => { const f = e => { const typing = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName); if (library && (e.key === '/' && !typing || e.key === 'k' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); field.current?.focus(); field.current?.select(); } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f); }, [library]);
  const address = (h, push) => { try { history[push ? 'pushState' : 'replaceState'](null, '', h || location.pathname + location.search); } catch {} arrive(read(h)); }; // a page shown inside another has no address to write to
  const choose = useCallback(n => address('#' + n), []), both = weight === BOTH, open = (list, w, push) => address(`#sandbox/${list.join(',')}${w === 'regular' ? '' : '/' + w}`, push), turn = (list, w) => { open(list, w, true); scrollTo(0, 0); }, left = useRef({}).current, way = v => { left[both ? 'fill' : 'swap'] = [at.list, weight]; const [list, w] = left[v] || [START[v], v === 'fill' ? BOTH : 'regular']; open(list, w); };
  const seek = v => { setQ(v); if (scrollY > 140) scrollTo(0, 0); }, section = c => { setCat(c); if (scrollY > 140) scrollTo(0, 0); }, shown = last.current = name || last.current, panel = shown && <Inspector key={shown} name={shown} weight={weight} size={size} color={color} onTurn={(l, w) => turn(l, w || (both ? 'regular' : weight))} onClose={wide ? null : () => address('')} />;
  return <>
    <header className="top">
      <a className="brand" href="#" onClick={e => { e.preventDefault(); address('', true); }} onPointerEnter={() => mark.current.play()} onFocus={() => mark.current.play()}><Logo ref={mark} /><span>phosphor-fluid<small>Community project</small></span></a>
      {sandbox ? <><h1 className="sr">Sandbox</h1><Seg label="What changes" className="ways" value={both ? 'fill' : 'swap'} onChange={way} options={[['swap', 'Icon to icon'], ['fill', 'Regular to filled']]} /></> : benchmark ? <i className="gap" /> : <div className="find"><div className="field"><MagnifyingGlassIcon size={20} /><Input ref={field} type="search" placeholder="Search icons" aria-label="Search icons" value={q} onChange={e => seek(e.target.value)} onKeyDown={e => { if (e.key === 'Escape') seek(''); if (e.key === 'ArrowDown') { e.preventDefault(); document.querySelector('.tile>button[tabindex="0"]')?.focus(); } }} />{q ? <Button className="icon-button" aria-label="Clear search" onClick={() => { seek(''); field.current.focus(); }}><XIcon size={16} /></Button> : <kbd>/</kbd>}</div><WeightSeg value={weight} onChange={setWeight} /></div>}
      <TabRow render={<nav />} aria-label="Pages" value={at.page}>{[['library', 'Icons', SquaresFourIcon, () => address('', true)], ['sandbox', 'Sandbox', SwapIcon, () => sandbox || turn(START[both ? 'fill' : 'swap'], weight)], ['benchmark', 'Benchmark', ChartBarHorizontalIcon, () => { benchmark || address('#benchmark', true); scrollTo(0, 0); }]].map(([page, text, I, go]) => <Tab key={page} value={page} aria-label={text} onClick={go}><I size={20} weight={at.page === page ? 'fill' : 'regular'} /><span>{text}</span></Tab>)}</TabRow>
      <Theme />
    </header>
    {sandbox ? <Sandbox key={both} list={at.list} open={(l, w) => open(l, both ? BOTH : w)} fill={both} weight={both ? 'regular' : weight} color={color} /> : benchmark ? <Benchmark rival={at.rival} onRival={k => address('#benchmark/' + k)} /> : <div className="library">
      <aside className="side">
        <div className="card"><Slider label="Size" min={0} max={SIZES.length - 1} step={1} value={SIZES.indexOf(size)} show={i => SIZES[i] + ' px'} onChange={i => setSize(SIZES[i])} />
          <div className="colors"><OneOf label="Color" className="swatches" value={color || 'ink'} onChange={c => setColor(c === 'ink' ? '' : c)}>{COLORS.map(c => <One key={c} value={c || 'ink'} aria-label={COLOR_NAMES[c]} style={{ '--c': c || 'var(--ink)' }} />)}</OneOf><label data-on={color && !COLORS.includes(color) || undefined} style={{ '--c': color && !COLORS.includes(color) ? color : 'transparent' }}><input type="color" aria-label="Another color" value={color || '#1c1c1f'} onChange={e => setColor(e.target.value)} /></label></div></div>
        <OneOf className="cats" label="Category" orientation={phone ? 'horizontal' : 'vertical'} value={cat || 'all'} onChange={c => section(c === 'all' ? null : c)}><One value="all"><SquaresFourIcon size={18} weight={cat ? 'regular' : 'fill'} /><span>All icons</span><small>{ICONS.length.toLocaleString('en')}</small></One>{CATEGORIES.map(({ id, label, icon: I, count }) => <One key={id} value={id}><I size={18} weight={cat === id ? 'fill' : 'regular'} /><span>{label}</span><small>{count}</small></One>)}</OneOf>
      </aside>
      <main><p className="sr" role="status">{items.length} icons</p>
        {items.length ? <Grid items={items} size={size} weight={weight} color={color} chosen={name} onChoose={choose} /> : <div className="none"><MagnifyingGlassIcon size={40} weight="duotone" /><h2>No icon matches “{q}”</h2>{cat ? <Button className="button" onClick={() => section(null)}>Search all categories</Button> : <Button className="button" onClick={() => { seek(''); field.current.focus(); }}>Clear search</Button>}</div>}</main>
      {wide ? <aside className="panel" aria-label="Chosen icon">{panel}</aside> : <Sheet open={!!name} name={shown} onClose={() => address('')}>{panel}</Sheet>}
    </div>}
  </>;
}
createRoot(document.getElementById('app')).render(<App />);
