# Afterglow: combined design, draft 2

Draft 1 is kept in `design-draft-1.md`. Two independent reviews (`research/review-astra`, `research/review-neon`) broke it, and the main breaks were reproduced here.

**Every icon gets its own animation, stored as one line of data. No icon gets its own code.**

    scissors: 0,4 tilt -24 @136,128 0-55 ; 1,2,3 tilt 24 @136,128 0-55 ; (again 45-100)
    lock:     2 tilt 26 @160,88 0-65 ; 2 slide 0,-16 0-65 ; 0,1 squash 7 @128,216 45-95 ; 1 dip 50 45-90

| Layer | Owner | Written by |
|---|---|---|
| Score: which part does what, around which point, when | `scores.txt`, one line per icon | drafted by a model from a numbered parts sheet, reviewed by a person as frame strips |
| Moves: 15 of them (tilt, swing, strike, slide, draw...) | `player.js` | a person, once |
| Character: how a set behaves | inherited CSS: `--ag-tempo`, `--ag-force`, `--ag-bounce` | the brand or app |
| Fill: outline to duotone to solid, while moving | `player.js`, same for all icons | nobody |

Rest is the untouched official SVG. The performance stage exists only while playing.

## What draft 1 got wrong (reproduced in `bench/audit-plan.mjs`)
- 832 of 1,512 icons only moved as one block; 451 more gave every part the same recipe; 20 recipes covered 690 icons.
- 629 filled icons did not visibly move on hover.
- Interrupting snapped the pose. `high-heel` crashed (compiler and player counted shapes differently).
- The shape-bending body made rigid things rubbery.

## What draft 2 does instead (`prototype3/`)
- Fills move. The official fill is cut with masks along the outline's parts, so no redrawing. `seams.mjs`, all 1,512 icons with every part loose, 48px: median 0.5 to 0.7% of ink differs at the first frame, 1,503 under 5%, one above 10% (`atom`). Ghost lines left behind by moving parts: median 6.9% of ink before widening the cut, 1.3% after, at 24px.
- Interruptions keep position and speed: each clause is one number over time, and the old value and speed carry over as a residue that dies away. 1,216 interruptions while also changing character: no pose or fill jump, largest speed mismatch 0.39 units/s (`check.mjs`).
- Pour and movement run together.
- Size: player 3.2 KB gz, 36 bytes per icon for score and part data on the 32 written so far.
- Cost against draft 1 without body, 500 icons, 4x throttle, 6 alternating runs, load about 2, control artifact UNRESOLVED (uncommitted), choreography differs so directional only: 1 icon 6.0 vs 6.9 ms/frame, 5 icons 8.3 vs 7.1, 24 icons 14.2 vs 8.8. Start 1.6 / 6.6 / 20.3 ms vs 1.0 / 2.4 / 5.5.

- Blind test: 40 random icons, scores by Gemini Neon, judged by Astra 6.3 from shuffled A/B frame sheets. New preferred on 35, old on 5 (sign test p = 7e-7). Judge would ship 32 new and 5 old. Frames, not live motion. The judge mistyped one icon name, mapped in `blind/unblind.mjs`.
- Weights: a score names parts by number, and `parts.json` remembers where each part was, so `bind.mjs` attaches it by position, size and slant. Of 72 scored icons: thin 72, light 72, bold 66 (`stethoscope thermometer vault thermometer-cold buildings moped` need their own bold line). Same start-frame and interruption checks pass in all four. The same step should absorb Phosphor reordering its shapes; that case is not tested.

## Removed
Body solver, runtime curve converter, geometry-guessed verbs, wait-for-parts pour. Neighbour casting is dropped from core: it mostly separated rhythm, and written scores differ by meaning. Re-measure once more icons are scored.

## Open
- People have not judged this yet, and the 8 rewritten lines have not been judged by anyone but their author.
- 104 of 1,512 icons leave more than 15% of their filled ink behind when every part moves (`seams.mjs`, 48px; checked on the 938 icons whose fill has no holes), because the filled drawing is a different design (`tilde`, `checks`, `number-eight`). Flag at build time and give them a separate score for the filled state.
- A hole that moves near the edge of a filled badge can leave a sliver outside it. Avoided in `text-h-four` and `text-h-six` by moving the whole icon; not fixed in the player.
- Missing from the language, from Neon's notes: moving along a curve, growing on one axis, splitting joined shapes (`ticket` stub, `box-arrow-up` lid).
- Browser-native playback through HTML layers was 2.0 to 2.9 times cheaper per frame in Neon's test but slower to start. Revisit after a physical phone test.
- Not built: custom element, React, SSR, press-and-hold phases, state pairs (lock and lock-open). No physical phone or Safari/Firefox run.
- 175 split icons whose outline and fill differ a lot (Neon's count, not rechecked), such as `wifi-high`, may suit a fade or bloom better than the rising wave.
