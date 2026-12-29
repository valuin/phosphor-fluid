// Test B: Can official Phosphor fills be split into moving parts accurately enough that
// parts and pour can happen together, and for EXACTLY which icons?
// Evaluates BOTH:
//  (1) Neon's regular-primitive fill synthesis (solid / ink / cut) using honest foreground IoU (not total-canvas %)
//      and checking whether any MOVING part falls back to unsplit duotone or collides with welded solid geometry;
//  (2) Direct fill subpath + ink/cut classification: how many official fills have multiple elements/subpaths,
//      and which split-part icons have ONLY external ink / knockout cut movers (so official fill doesn't even need splitting).
import fs from 'node:fs';
import { browser, names, art } from '../astra/browser.mjs';
import { intent } from '../astra/verbs.mjs';
import { rig } from '../astra/action.mjs';
import { geometry } from '../astra/score.mjs';

const t0 = Date.now();
const AUDIT = JSON.parse(fs.readFileSync(new URL('../../../prototype/tools/audit.json', import.meta.url), 'utf8'));
const EL_RE = /<(path|circle|rect|line|polyline|polygon|ellipse)\b([^>]*)\/>/g;
const ATTR_RE = /([\w:-]+)="([^"]*)"/g;

function parseEls(svg) {
  const els = [];
  for (const m of svg.matchAll(EL_RE)) {
    const tag = m[1], attrs = {};
    for (const a of m[2].matchAll(ATTR_RE)) attrs[a[1]] = a[2];
    if (tag === 'rect' && attrs.width === '256' && attrs.height === '256' && attrs.fill === 'none') continue;
    els.push({ tag, attrs, raw: m[0] });
  }
  return els;
}

function countSubpaths(el) {
  if (el.tag !== 'path') return 1;
  const ms = el.attrs.d.match(/[Mm]/g);
  return ms ? ms.length : 1;
}

await browser(async page => {
  const parts = await geometry(page);
  const rigMeta = names.map((n, i) => {
    const v = intent(n), tr = rig(n, v, parts[i]);
    const movingIdx = [...new Set(tr.map(r => r[0]).filter(idx => idx >= 0))];
    const regEls = parseEls(art[i][1]);
    const duoTones = parseEls(art[i][2]).filter(e => e.attrs.opacity === '0.2').map(e => e.raw.replace(/\s*opacity="0\.2"/, ''));
    const fillEls = parseEls(art[i][3]);
    const fillSubpaths = fillEls.reduce((s, e) => s + countSubpaths(e), 0);
    return {
      n, v, ov: AUDIT[n] ?? 1,
      split: movingIdx.length > 0,
      movingIdx,
      regRaw: regEls.map(e => e.raw),
      duoTones,
      fillSvg: art[i][3],
      fillElCount: fillEls.length,
      fillSubpaths,
    };
  });

  // Batch-rasterize & classify all 1,512 icons inside Chromium (batched 24 per decode -> ~8s total!)
  const results = await page.evaluate(async items => {
    const S = 96, B = 24, NS = 'http://www.w3.org/2000/svg';
    const c = document.createElement('canvas'), ctx = c.getContext('2d', { willReadFrequently: true });
    const meas = document.createElementNS(NS, 'svg');
    meas.setAttribute('viewBox', '0 0 256 256'); meas.setAttribute('width', '256'); meas.setAttribute('height', '256');
    meas.style.cssText = 'position:fixed;left:-9999px'; document.body.append(meas);

    const rasterBatch = async innerList => {
      const n = innerList.length;
      c.width = S * n; c.height = S;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${S * n}" height="${S}">`
        + innerList.map((inn, k) => `<svg x="${k * S}" width="${S}" height="${S}" viewBox="0 0 256 256" fill="#000">${inn.replaceAll('currentColor', '#000')}</svg>`).join('')
        + '</svg>';
      const im = new Image(); im.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
      await im.decode(); ctx.clearRect(0, 0, c.width, S); ctx.drawImage(im, 0, 0);
      const d = ctx.getImageData(0, 0, c.width, S).data;
      return innerList.map((_, k) => {
        const a = new Uint8Array(S * S);
        for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) a[y * S + x] = d[(y * S * n + k * S + x) * 4 + 3];
        return a;
      });
    };
    const stripSvg = s => s.replace(/<svg[^>]*>|<\/svg>|<rect width="256" height="256" fill="none"\/>/g, '');
    const alphaAt = (buf, x, y) => {
      const ix = Math.max(0, Math.min(S - 1, Math.round(x * S / 256)));
      const iy = Math.max(0, Math.min(S - 1, Math.round(y * S / 256)));
      return buf[iy * S + ix] > 127 ? 1 : 0;
    };
    const solidify = raw => /fill="none"/.test(raw) ? raw.replace('fill="none"', 'fill="#000"') : raw;
    const closeIfU = raw => raw.replace(/d="([^"]+)"/, (_, d) => /[zZ]\s*$/.test(d) ? `d="${d}"` : `d="${d}Z"`);

    const out = [];
    for (let start = 0; start < items.length; start += B) {
      const batch = items.slice(start, start + B);
      const fillBufs = await rasterBatch(batch.map(it => stripSvg(it.fillSvg)));

      // Collect all candidate interior elements across batch for one batched raster pass
      const candJobs = [];
      const meta = batch.map((it, bi) => {
        meas.innerHTML = it.regRaw.join('');
        const kids = [...meas.children];
        const perEl = kids.map((el, ei) => {
          const raw = it.regRaw[ei], len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 0;
          let onLine = 0, near = 0;
          const samples = 20;
          for (let k = 0; k < samples; k++) {
            const l = len * (k + 0.5) / samples, p = el.getPointAtLength(l), p2 = el.getPointAtLength(Math.min(len, l + 1));
            const tx = p2.x - p.x, ty = p2.y - p.y, tl = Math.hypot(tx, ty) || 1, nx = -ty / tl, ny = tx / tl;
            onLine += alphaAt(fillBufs[bi], p.x, p.y);
            near += alphaAt(fillBufs[bi], p.x + nx * 14, p.y + ny * 14) + alphaAt(fillBufs[bi], p.x - nx * 14, p.y - ny * 14);
          }
          const bb = el.getBBox();
          const canInt = bb.width > 12 && bb.height > 12 && !/^<line\b/.test(raw);
          let jobIdx = -1;
          if (canInt) {
            jobIdx = candJobs.length;
            candJobs.push(solidify(closeIfU(raw)).replace(/stroke-width="[^"]*"/, 'stroke-width="0"').replace(/stroke="[^"]*"/, 'stroke="none"'));
          }
          return { raw, centerFrac: onLine / samples, surroundFrac: near / (samples * 2), jobIdx };
        });
        return perEl;
      });

      // Raster candidate interiors in chunks of 48
      const candBufs = [];
      for (let j = 0; j < candJobs.length; j += 48) {
        candBufs.push(...await rasterBatch(candJobs.slice(j, j + 48)));
      }

      const synthInners = [];
      const classifiedBatch = batch.map((it, bi) => {
        const fb = fillBufs[bi];
        const cls = meta[bi].map((m, ei) => {
          let intPx = 0, intFrac = 0;
          if (m.jobIdx >= 0) {
            const sb = candBufs[m.jobIdx];
            let inside = 0;
            for (let k = 0; k < S * S; k++) if (sb[k] > 127) { intPx++; if (fb[k] > 127) inside++; }
            if (intPx > 10) intFrac = inside / intPx;
          }
          let role = 'ink';
          if (m.centerFrac < 0.35 && m.surroundFrac > 0.52) role = 'cut';
          else if (intPx > 16 && intFrac > 0.72) role = 'solid';
          else if (m.centerFrac > 0.45) role = 'ink';
          else if (intPx > 10 && intFrac < 0.25 && m.surroundFrac > 0.55) role = 'cut';
          else role = 'omit';
          if (role !== 'cut' && intPx > 12 && intFrac < 0.25 && m.surroundFrac > 0.45 && /^<(?:circle|ellipse|rect|path)\b/.test(m.raw)) role = 'cut';
          return { ei, role, raw: m.raw };
        });
        const solids = cls.filter(x => x.role === 'solid').map(x => solidify(closeIfU(x.raw)));
        const inks = cls.filter(x => x.role === 'ink').map(x => x.raw);
        const cuts = cls.filter(x => x.role === 'cut').map(x => /^<(?:circle|ellipse|rect)\b/.test(x.raw)
          ? x.raw.replace('fill="none"', 'fill="#000"').replace('stroke="currentColor"', 'stroke="#000"')
          : x.raw.replaceAll('currentColor', '#000'));
        const usedDuoFallback = solids.length === 0;
        const body = solids.length ? solids.join('') : it.duoTones.join('');
        const mask = cuts.length ? `<defs><mask id="m${bi}" maskUnits="userSpaceOnUse" x="0" y="0" width="256" height="256"><rect width="256" height="256" fill="#fff"/><g fill="#000" stroke="#000">${cuts.join('')}</g></mask></defs>` : '';
        synthInners.push(`${mask}<g${cuts.length ? ` mask="url(#m${bi})"` : ''}>${body}</g>${inks.join('')}`);
        return { cls, usedDuoFallback };
      });

      const synthBufs = await rasterBatch(synthInners);
      batch.forEach((it, bi) => {
        const fb = fillBufs[bi], sb = synthBufs[bi];
        let inter = 0, union = 0, diff = 0, fillPx = 0;
        for (let k = 0; k < S * S; k++) {
          const f = fb[k] > 100, s = sb[k] > 100;
          if (f) fillPx++;
          if (f && s) inter++;
          if (f || s) union++;
          if (f !== s) diff++;
        }
        const iou = union ? inter / union : 1;
        const canvasErrPct = +(100 * diff / (S * S)).toFixed(2);
        const fgErrPct = +(100 * (1 - iou)).toFixed(2);
        const { cls, usedDuoFallback } = classifiedBatch[bi];
        const movingRoles = it.movingIdx.map(idx => cls[idx]?.role || 'none');
        const movingHasSolid = movingRoles.includes('solid');
        const movingHasCut = movingRoles.includes('cut');
        const movingHasInk = movingRoles.includes('ink');
        const movingHasOmit = movingRoles.includes('omit');
        const movingAllInkOrCut = movingRoles.length > 0 && movingRoles.every(r => r === 'ink' || r === 'cut');
        out.push({
          n: it.n, v: it.v, ov: it.ov, split: it.split,
          fillElCount: it.fillElCount, fillSubpaths: it.fillSubpaths,
          fillCoverPct: +(100 * fillPx / (S * S)).toFixed(1),
          canvasErrPct, fgErrPct, iou: +iou.toFixed(4),
          usedDuoFallback, movingRoles, movingHasSolid, movingHasCut, movingHasInk, movingHasOmit, movingAllInkOrCut,
          roles: cls.map(c => c.role),
        });
      });
    }
    return out;
  }, rigMeta);

  const all = results;
  const split = all.filter(r => r.split);
  const whole = all.filter(r => !r.split);
  const onePathFill = all.filter(r => r.fillElCount === 1).length;
  const oneSubpathFill = all.filter(r => r.fillElCount === 1 && r.fillSubpaths === 1).length;
  const splitOnePath = split.filter(r => r.fillElCount === 1).length;

  // Honest criteria for "parts and pour can happen together":
  // (a) High silhouette overlap (ov >= 0.62), (b) synthesized per-part fill has fgErrPct <= 5% (IoU >= 0.95)
  // OR moving parts are strictly external ink / cut while solid body stays static (and fgErrPct <= 5%),
  // AND NOT relying on unsplit duotone fallback when a moving part is solid/omit.
  const canTogetherStrict = split.filter(r => r.ov >= 0.62 && r.fgErrPct <= 5 && !(r.usedDuoFallback && r.movingHasSolid));
  const canTogetherLoose = split.filter(r => r.ov >= 0.62 && r.fgErrPct <= 10 && !(r.usedDuoFallback && r.movingHasSolid));
  const canTogetherCanvas5 = split.filter(r => r.ov >= 0.62 && r.canvasErrPct <= 5);
  const inkCutOnlyStrict = canTogetherStrict.filter(r => r.movingAllInkOrCut);
  const solidMoverStrict = canTogetherStrict.filter(r => r.movingHasSolid);

  const byVerb = {};
  for (const r of split) {
    byVerb[r.v] ??= { total: 0, okIoU95: 0, okIoU90: 0, lowOv: 0, inkCutOnlyOk: 0, solidMoverOk: 0, failSamples: [] };
    const b = byVerb[r.v];
    b.total++;
    if (r.ov < 0.62) b.lowOv++;
    if (r.ov >= 0.62 && r.fgErrPct <= 5 && !(r.usedDuoFallback && r.movingHasSolid)) {
      b.okIoU95++;
      if (r.movingAllInkOrCut) b.inkCutOnlyOk++;
      if (r.movingHasSolid) b.solidMoverOk++;
    } else if (b.failSamples.length < 4) {
      b.failSamples.push(`${r.n}(ov=${r.ov.toFixed(2)},fgErr=${r.fgErrPct}%,cErr=${r.canvasErrPct}%)`);
    }
    if (r.ov >= 0.62 && r.fgErrPct <= 10 && !(r.usedDuoFallback && r.movingHasSolid)) b.okIoU90++;
  }

  const spotNames = ['bell', 'trash', 'lock-simple', 'metronome', 'wifi-high', 'windmill', 'eye', 'camera', 'gear', 'file-pdf', 'calendar-check', 'folder-plus', 'battery-medium', 'battery-low', 'clock', 'chart-bar', 'scissors', 'acorn', 'gavel', 'image'];
  const spot = Object.fromEntries(spotNames.map(n => {
    const r = all.find(x => x.n === n);
    return [n, r ? { v: r.v, split: r.split, ov: r.ov, fillEl: r.fillElCount, fillSub: r.fillSubpaths, canvasErr: r.canvasErrPct, fgErr: r.fgErrPct, cover: r.fillCoverPct, duoFb: r.usedDuoFallback, mRoles: r.movingRoles } : null];
  }));

  // Check Neon's "canvas <= 5%" false positives (canvas <= 5% yet foreground error > 15%)
  const highOv = all.filter(r => r.ov >= 0.62);
  const neonClaimedOk = highOv.filter(r => r.canvasErrPct <= 5);
  const neonFalsePos15 = neonClaimedOk.filter(r => r.fgErrPct > 15);
  const neonFalsePos25 = neonClaimedOk.filter(r => r.fgErrPct > 25);

  const report = {
    elapsedSec: +((Date.now() - t0) / 1000).toFixed(1),
    officialFillStructure: {
      totalIcons: all.length,
      singleElementFill: onePathFill,
      singleSubpathFill: oneSubpathFill,
      multiElementFill: all.length - onePathFill,
      splitIcons: split.length,
      wholeBodyIcons: whole.length,
      splitWithSingleElementFill: splitOnePath,
    },
    neonMetricAudit_allHighOverlap: {
      highOverlapCount: highOv.length,
      canvasErrLe5: neonClaimedOk.length,
      fgErrLe5_IoU95: highOv.filter(r => r.fgErrPct <= 5).length,
      fgErrLe10_IoU90: highOv.filter(r => r.fgErrPct <= 10).length,
      canvasLe5_but_fgErrGt15: neonFalsePos15.length,
      canvasLe5_but_fgErrGt25: neonFalsePos25.length,
      worstFalsePositives: neonFalsePos15.sort((a, b) => b.fgErrPct - a.fgErrPct).slice(0, 8).map(r => ({ n: r.n, canvasErr: r.canvasErrPct, fgErr: r.fgErrPct, cover: r.fillCoverPct })),
    },
    splitIconsTogetherVerdict: {
      splitTotal: split.length,
      lowOverlapUnder62: split.filter(r => r.ov < 0.62).length,
      passStrict_IoU95: canTogetherStrict.length,
      passStrictPct: +(100 * canTogetherStrict.length / split.length).toFixed(1),
      passStrict_inkOrCutOnly: inkCutOnlyStrict.length,
      passStrict_solidMovers: solidMoverStrict.length,
      passLoose_IoU90: canTogetherLoose.length,
      passLoosePct: +(100 * canTogetherLoose.length / split.length).toFixed(1),
      passCanvas5Pct: +(100 * canTogetherCanvas5.length / split.length).toFixed(1),
      byVerb,
    },
    spot,
  };
  fs.writeFileSync(new URL('fill-split.json', import.meta.url), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
});
