// Which pieces of the filled drawing have to come loose for a score. Used by the build and, for a user's own score, in the browser.
/** Keep only what this score needs: the art under moving loops, the loops that move [path, part, nesting depth, shared], and the look of welded moving parts. */
export function specialise(read, score) {
  const moves = i => JSON.stringify(score.filter(c => c[8] !== 1 && (c[0] ? c[0].includes(i) : i >= 0 && (c[1] === 'draw' || c[1] === 'flow'))).map(c => c.slice(1))), still = moves(-1), own = [], gone = new Set(), done = new Set(), { loops, look } = read;
  const alike = p => p.every(i => moves(i) === moves(p[0])), idle = L => L.by.every(i => moves(i) === still), mark = p => p.forEach(i => done.add(i));
  // Holes first. One drawn by a single part, or by parts moving alike, moves whole; a thin line crossing several parts is shared out. Anything else stays part of the ink around it.
  loops.forEach((L, k) => {
    if (!L.hole || !L.has.length && !L.redrawn || idle(L) || !alike(L.by) && !(L.thin && !L.redrawn)) return;
    gone.add(k); mark(L.by); (alike(L.by) ? L.by.slice(0, 1) : L.by).forEach((i, _, a) => own.push([L.d, i, L.in.length, +(a.length > 1)]));
    loops.forEach((I, j) => { if (!I.hole && I.in.includes(k) && I.in.length === L.in.length + 1 && !gone.has(j)) { gone.add(j); own.push([I.d, I.by.find(i => moves(i) !== still) ?? L.by[0], I.in.length, 0]); } });
  });
  // Then whole islands, taking along every hole nobody claimed.
  loops.forEach((L, k) => {
    if (L.hole || gone.has(k) || idle(L) || L.lost >= .3 && L.in.length < 2 || !alike([...L.by, ...L.has.filter(i => look[i] !== '-')])) return;
    gone.add(k); mark([...L.by, ...L.has]); let d = L.d; loops.forEach((I, j) => { if (I.hole && I.in.includes(k) && I.in.length === L.in.length + 1 && !gone.has(j)) { gone.add(j); d += I.d; } }); own.push([d, L.by[0], L.in.length, 0]);
  });
  const gap = Object.entries(read.gap).map(([i, j]) => [+i, j]).filter(([i]) => !done.has(i) && moves(i) !== still);
  const cut = { look: look.map((l, i) => done.has(i) ? '-' : l).join('') };
  if (own.length) { cut.base = loops.filter((_, k) => !gone.has(k)).map(L => L.d).join(''); cut.own = own; if (read.badge) cut.badge = read.badge; }
  const open = Object.entries(read.open || {}).filter(([i]) => cut.look[i] !== '-' && moves(+i) !== still).map(([, d]) => d).join('');
  if (gap.length) cut.gap = gap;
  if (open) cut.open = open;
  return cut;
}
