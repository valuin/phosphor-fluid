# arrows: second judge

File: `src/scores/arrows.txt`, 121 icons. **Kept 90, fixed 31.** The scores as I received them are in `judge-received.txt`.

I looked at all 121 in `select`, `unselect`, `outline` and `filled` at 44 px, and at 62 of them (at least one of every group) at 100 to 260 px. I read the reviser's notes after deciding on the fixes.

## Fixes

| Icons | Seen in the strips | Now |
|---|---|---|
| `vector-two`, `vector-three` | The heads popped apart from their shafts: notches torn in the base of every solid head, and only 7 to 12 pixels of change at 24 px (18 is the least the eye sees) | The axes grow from the origin, one direction after the other (`dip`, then `pinch`, both negative, pivot on the origin). Heads stay whole |
| `arrow-elbow-*` (10) | The fill crossed the head diagonally: one barb turned solid before the other, with a white sliver at the last one. The head was moving straight | The fill goes the way the head points, as on bends and U arrows. **This departs from the guide**, see below |
| `arrow-fat-line-*`, `arrow-fat-lines-*` (8) | The arrow winds up backwards into its own trail lines: fused in bold at 18%, nearly touching when filled | The lines wind up with it (`jab`, not `slide`), and trail by distance |
| `caret-circle-double-*` (4) | The rear caret ran into the front one: a blob when filled, an X in bold | Small nudge, then the larger dart (7, then 19). A gap stays open in every weight |
| `arrow-fat-up`, `arrow-fat-down` | Crouched with `squash`, which also widens; left and right only shorten | `dip`, the same crouch as left and right |
| `arrow-clockwise`, `arrow-counter-clockwise` | `on 1` ends the sweep with the turn, but the head sits at one eighth of the circle, so it went solid at 35%, in mid-spin | `34-98`: the head turns solid as it arrives, with the swell |
| `arrow-square-in` | In bold the head hit both ends of the box | 20 to 15 |
| `arrows-in`, `arrows-in-cardinal` | In bold the heads closed up into one shape | 9 to 7 (as `arrows-in-simple`) and 11 to 8 |

The amounts are the same in every weight on purpose. A smaller `@bold` amount would pull the bold line away from the fill, which always follows the regular line.

## Checks

| Check | Result |
|---|---|
| `check.mjs`, regular, bold, light, thin | 0 remarks each |
| `interrupt-check.mjs` | 4,840 interruptions, 0 over 2% (largest 1.7%) |
| `scan.mjs`, under 18 pixels | 0, was 2 |
| `scan.mjs`, over 150 pixels | `recycle` only (163 and 168). The guide allows it: turning is what it means |
| `judge/specks.mjs`, filled, 18 moments | 0 icons, was 2. It catches all four known-bad lines from the notes. Bold outline: 0 |
| `judge/mirror.mjs`, pictures flipped and compared | No left/right, up/down or clockwise pair differs by more than 7.5%. The largest involve `arrow-elbow-up-left`, whose shaft Phosphor draws twice, so its edges are darker |

## Still weak

| Icon | Why |
|---|---|
| `arrows-merge`, `arrows-split` | Branches and stem are one part. The whole icon narrows or widens, so the merge is suggested, not shown |
| `arrows-horizontal`, `arrows-vertical`, `vector-*` | The heads stretch 12 to 14% with the shaft |
| `arrows-in-simple`, `arrows-in-cardinal` | Little room before the heads touch, so the move is small (27 pixels for the cardinal one) |
| `recycle` | One plain turn, and the largest movement in the family |

## For the owner of the guide

- The table says "Elbow: the diagonal of its legs". Only the head of an elbow fills, so the diagonal is never seen as a path, only as a lopsided head. Suggested: "Bent, U or elbow: the way of the head". Elbow arrows in other families, if any, still follow the old row; I did not check.

## Tool faults

1. **Player or compiler: a solid head leaves a piece behind when it moves apart from its line.** Still there: `caret-line-right: 0 jab 26,0 0-72 ; 1 slide 8,0 28-76`, filled, 30 to 40% (`judge/zz-ctl.png`). No icon in this family triggers it now.
2. **`check.mjs` does not see that.** `judge/specks.mjs` does: it reports small islands, pinholes, and any icon that breaks into more pieces than it has at rest. Worth running on the other families.
3. **`check.mjs` compares opposites as text and drops the pivots**, so a wrong pivot passes. `judge/mirror.mjs` compares pictures.
4. **`pour sweep ... on <clause>`** times the end of the full circle, not the moment the visible part turns solid: `arrow-clockwise: all turn 360 @128,128 0-88 ; pour sweep @128,128 on 1`. A start angle would fix it.

## Not judged

Stills only: no speed, bounce, or hover on a real page. Chromium only. Light and thin: the checker on all, by eye only the 31 changed icons.

Pictures in `judge/`: `select-*`, `unselect-*`, `outline-*`, `filled-*` (as received), `after-*` (the 31 now), `zz-final.png` (12 of them, large).
