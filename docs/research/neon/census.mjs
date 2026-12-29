// Census of all 1,512 Phosphor icons: elements, open/closed, duotone opacity=0.2,
// contact/containment structure, naming families, and silhouette overlap buckets.
import fs from 'fs';

const CORE = 'vendor/phosphor-core';
const AUDIT = JSON.parse(fs.readFileSync('prototype/tools/audit.json', 'utf8'));

const EL_RE = /<(path|circle|rect|line|polyline|polygon|ellipse)\b([^>]*)\/>/g;
const ATTR_RE = /([a-zA-Z0-9:-]+)="([^"]*)"/g;

function parseSvg(svg) {
  const els = [];
  for (const m of svg.matchAll(EL_RE)) {
    const tag = m[1];
    const attrs = {};
    for (const a of m[2].matchAll(ATTR_RE)) attrs[a[1]] = a[2];
    if (tag === 'rect' && attrs.width === '256' && attrs.height === '256' && attrs.fill === 'none') continue;
    els.push({ tag, attrs, raw: m[0] });
  }
  return els;
}

function isClosed(el) {
  if (['circle', 'rect', 'polygon', 'ellipse'].includes(el.tag)) return true;
  if (el.tag === 'line' || el.tag === 'polyline') return false;
  if (el.tag === 'path') return /[zZ]\s*$/.test(el.attrs.d || '') || /[zZ]/.test(el.attrs.d || '');
  return false;
}

const files = fs.readdirSync(`${CORE}/raw/regular`).filter(f => f.endsWith('.svg')).sort();
const stats = {
  total: files.length,
  regCountHist: {},
  fillCountHist: {},
  duoToneCountHist: {},
  regHasFilledDot: 0,
  regAllOpen: 0,
  regAllClosed: 0,
  regMixed: 0,
  duoSameStrokesAsReg: 0,
  thinSameGeomAsReg: 0,
  boldSameGeomAsReg: 0,
  lowOverlapAllOpen: 0,
  lowOverlapTotal: 0,
  lowOverlapExamples: [],
  singleElIcons: [],
  tagCounts: {},
  prefixFamilies: {},
};

// Parse icons.ts metadata roughly
const iconsTs = fs.readFileSync(`${CORE}/src/icons.ts`, 'utf8');
const metaMap = new Map();
for (const block of iconsTs.split(/\n  \{\n/).slice(1)) {
  const name = block.match(/name:\s*"([^"]+)"/)?.[1];
  if (!name) continue;
  const cats = [...block.matchAll(/IconCategory\.([A-Z_]+)/g)].map(m => m[1]);
  const figma = block.match(/FigmaCategory\.([A-Z_]+)/)?.[1] || '';
  const tagsMatch = block.match(/tags:\s*\[([\s\S]*?)\]/);
  const tags = tagsMatch ? [...tagsMatch[1].matchAll(/"([^"]+)"/g)].map(m => m[1]) : [];
  metaMap.set(name, { cats, figma, tags });
}

const regStrokeStrip = s => s.replace(/stroke-width="\d+"/g, '');

for (const f of files) {
  const name = f.slice(0, -4);
  const regSvg = fs.readFileSync(`${CORE}/raw/regular/${name}.svg`, 'utf8');
  const duoSvg = fs.readFileSync(`${CORE}/raw/duotone/${name}-duotone.svg`, 'utf8');
  const fillSvg = fs.readFileSync(`${CORE}/raw/fill/${name}-fill.svg`, 'utf8');
  const thinSvg = fs.readFileSync(`${CORE}/raw/thin/${name}-thin.svg`, 'utf8');
  const boldSvg = fs.readFileSync(`${CORE}/raw/bold/${name}-bold.svg`, 'utf8');

  const reg = parseSvg(regSvg);
  const duo = parseSvg(duoSvg);
  const fill = parseSvg(fillSvg);

  const rc = reg.length;
  stats.regCountHist[rc >= 8 ? '8+' : rc] = (stats.regCountHist[rc >= 8 ? '8+' : rc] || 0) + 1;
  const fc = fill.length;
  stats.fillCountHist[fc >= 5 ? '5+' : fc] = (stats.fillCountHist[fc >= 5 ? '5+' : fc] || 0) + 1;

  const duoTones = duo.filter(e => e.attrs.opacity === '0.2');
  const duoStrokes = duo.filter(e => e.attrs.opacity !== '0.2');
  const dtc = duoTones.length;
  stats.duoToneCountHist[dtc >= 4 ? '4+' : dtc] = (stats.duoToneCountHist[dtc >= 4 ? '4+' : dtc] || 0) + 1;

  const regRawStr = reg.map(e => e.raw).join('');
  const duoStrokeStr = duoStrokes.map(e => e.raw).join('');
  if (regRawStr === duoStrokeStr) stats.duoSameStrokesAsReg++;

  if (regStrokeStrip(regSvg) === regStrokeStrip(thinSvg)) stats.thinSameGeomAsReg++;
  if (regStrokeStrip(regSvg) === regStrokeStrip(boldSvg)) stats.boldSameGeomAsReg++;

  let closedN = 0, openN = 0, filledDot = false;
  for (const e of reg) {
    stats.tagCounts[e.tag] = (stats.tagCounts[e.tag] || 0) + 1;
    if (e.attrs.fill !== 'none' && !e.attrs.stroke) filledDot = true;
    if (isClosed(e)) closedN++; else openN++;
  }
  if (filledDot) stats.regHasFilledDot++;
  if (openN === reg.length) stats.regAllOpen++;
  else if (closedN === reg.length) stats.regAllClosed++;
  else stats.regMixed++;

  if (reg.length === 1) stats.singleElIcons.push(name);

  const ov = AUDIT[name];
  if (ov < 0.6) {
    stats.lowOverlapTotal++;
    if (closedN === 0 || (closedN === 1 && filledDot && openN > 0)) stats.lowOverlapAllOpen++;
    if (stats.lowOverlapExamples.length < 30) {
      stats.lowOverlapExamples.push({ name, ov, regN: reg.length, openN, closedN, duoToneN: duoTones.length, fillN: fill.length });
    }
  }

  const prefix = name.split('-')[0];
  stats.prefixFamilies[prefix] = (stats.prefixFamilies[prefix] || 0) + 1;
}

const topPrefixes = Object.entries(stats.prefixFamilies)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 30);

const catCounts = {};
for (const m of metaMap.values()) {
  for (const c of m.cats) catCounts[c] = (catCounts[c] || 0) + 1;
}

console.log(JSON.stringify({
  total: stats.total,
  metaParsed: metaMap.size,
  regCountHist: stats.regCountHist,
  fillCountHist: stats.fillCountHist,
  duoToneCountHist: stats.duoToneCountHist,
  regAllOpen: stats.regAllOpen,
  regAllClosed: stats.regAllClosed,
  regMixed: stats.regMixed,
  regHasFilledDot: stats.regHasFilledDot,
  duoSameStrokesAsReg: stats.duoSameStrokesAsReg,
  thinSameGeomAsReg: stats.thinSameGeomAsReg,
  boldSameGeomAsReg: stats.boldSameGeomAsReg,
  lowOverlapTotal: stats.lowOverlapTotal,
  lowOverlapAllOpenOrDot: stats.lowOverlapAllOpen,
  singleElCount: stats.singleElIcons.length,
  singleElSample: stats.singleElIcons.slice(0, 25),
  tagCounts: stats.tagCounts,
  topPrefixes,
  catCounts,
}, null, 2));
