# Batch 07 review

119 icons, each judged once as outline and once as filled.

| Style | Keep | Rewrite |
| --- | ---: | ---: |
| Outline | 116 | 3 |
| Filled | 81 | 38 |

`tools/check.mjs` on the final file: **0 remarks in regular, 0 remarks in bold** (Chromium). Every row was viewed in the first strips. The rewritten rows were viewed again, filled at large size and at [24 px](review/final-24-filled.png), and [outline](review/final-outline.png) at strip size.

Of the filled drawings the notes call immovable, these do move: `hash`, `infinity`, `lastfm-logo`, `intersection`, `letter-circle-*`, `layout`, `high-definition`, `intersect`, `intersect-square`, and the hourglass sand. The claim holds for `line-vertical`, `list-checks` and `lasso`.

## Rewritten

| Icon | Outline | Filled | Reason |
| --- | --- | --- | --- |
| `highlighter-circle` | rewrite | rewrite | Whole badge tilted. The marker now sweeps along the rim. |
| `ladder` | rewrite | rewrite | Rung pulse was too faint and smeared when filled. The back leg now folds in and opens. |
| `lockers` | rewrite | rewrite | Whole cabinet tipped. Outline doors swing open in turn; filled, the gap between the doors opens. |
| `hash` | keep | rewrite | Tile tilt. The slanted strokes straighten and lean back. |
| `hash-straight` | keep | rewrite | Tile bounce. The grid makes a quarter turn in its tile. |
| `head-circuit` | keep | rewrite | Faded node, and a hairline in the neck. The node now swells. |
| `high-definition` | keep | rewrite | Whole badge stretched. H grows, then D. |
| `hourglass-high`, `hourglass-simple-high` | keep | rewrite | Plain rock. It is turned over, sand at the top again. |
| `hourglass-low`, `hourglass-simple-low` | keep | rewrite | Only shook. The sand level now rises first. |
| `hourglass-medium`, `hourglass-simple-medium` | keep | rewrite | Plain rock. The trickle runs down twice. |
| `house-line` | keep | rewrite | Door left lines below the ground. The doorway now opens bright. |
| `identification-card` | keep | rewrite | Text only faded. It now writes itself, as in the outline. |
| `image`, `image-square` | keep | rewrite | Whole card tilted. The sun rises. |
| `images`, `images-square` | keep | rewrite | Cards tore apart; the square frame stayed behind its picture. Only the back card slides out. |
| `infinity`, `lastfm-logo` | keep | rewrite | Tile rocked. The gap runs along the line, as in the outline. |
| `intersect`, `intersect-square` | keep | rewrite | Whole icon spun. The two shapes slide together. |
| `intersection` | keep | rewrite | Tile slid. The arch draws. |
| `kanban` | keep | rewrite | A stray outline crossed the middle column. One card lifts and drops, and the board takes the hit. |
| `keyhole` | keep | rewrite | Left a ghost of the old hole. The lock face turns as one. |
| `layout` | keep | rewrite | Whole card squashed. Sidebar, then header, change size. |
| `lectern` | keep | rewrite | Text line popped. It now writes itself. |
| `less-than`, `less-than-or-equal` | keep | rewrite | Tile slid, or the bar popped. Uses the outline idea. |
| `letter-circle-h`, `-p`, `-v` | keep | rewrite | Generic pop. The letters draw stroke by stroke. |
| `lightbulb-filament` | keep | rewrite | Faded. The filament draws from the base up. |
| `lighthouse` | keep | rewrite | A second lamp appeared beside the first. The lamp flares twice in place. |
| `lightning-slash` | keep | rewrite | Whole icon popped. The slash strikes through. |
| `line-segments` | keep | rewrite | Two links only faded. All three draw. |
| `link-simple-break` | keep | rewrite | Halves reached the tile edge. Shorter travel. |

`lasso` lost one clause that had no effect; its motion is unchanged, so it counts as kept.

## Still weak

- `line-vertical` filled: line and tile move as one, so the tile only slides.
- `list-checks` filled: moving any part tears the tile, so it stays a whole-tile bounce.
- `lasso` filled: the rope cannot leave its tile, so the tile swings.
- `hourglass-medium`, `hourglass-simple-medium` filled: the trickle takes a sliver of the bulb with it and looks like an arrowhead when large.
- `images`, `images-square`, `intersect`, `intersect-square` filled: small square nubs where shapes overlap, visible when large.
- `intersect-three` filled: the middle turns nearly black when the circles close.
- `head-circuit` filled: only the upper node moves.
- `hexagon`, `house`: one shape with no inner part, so only a turn or a hop.

## Tool faults

| Icon | Score line that shows it (filled) | What happens |
| --- | --- | --- |
| `line-vertical` | `0 draw 0-76` | Sheet says "cut out, moves on its own", but the tile vanishes, even in the first frame. `0 stretch 0,30` and `0 slide 0,-14` move the tile too. |
| `list-checks` | `3,4,5 pop 20 0-60` or `0,1,2 slide 10,0 0-70` | Three outline rows are matched to a drawing with two. Pieces of tile move and the marks stay. |
| `lasso` | `0 flow 1 0-92` | Part 0 is matched to the tile, so a second loop appears. The rope end (1) is absent. |
| `kanban` | `1 slide 0,14 0-58` | A white pill with a thin outline crosses the middle column in the first and last frames. |
| `lockers` | `3,4 pinch 55 @40,88 0-58` | Thin lines cross the vents in the first and last frames. |
| `lighthouse` | `2 slide -26,0 0-48` | The original lamp stays and a copy moves. `2 blink 95` does nothing. |
| `keyhole` | `2 tilt 28 @128,128 0-64` | Listed as ink line, but it is a hole. Part of the old hole stays. |
| `head-circuit` | `1 pop 34 48-92` | The lower node is listed as absent although it is drawn, and does not move. `2 pop 4` leaves a hairline in the neck. |

`check.mjs` passed the original `kanban` and `lockers` scores, although their first frames differ from the drawing.
