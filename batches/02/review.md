# Batch 02 review

124 icons. `tools/check.mjs` ends with 0 remarks in regular and 0 in bold.

| Style | Keep | Rewrite |
| --- | ---: | ---: |
| Outline | 115 | 9 |
| Filled | 96 | 28 |

29 icons changed in all. Every row was viewed frame by frame in regular. In bold, only the 29 changed rows were viewed; the rest rely on the check. No `@bold` line was changed.

Strips: [regular](review/final-regular.png), [bold](review/final-bold.png), [24 px](review/final-24-regular.png). The state before the review is in `review/first-*.png` and `original-scores.txt`.

## Rewritten

| Icon | Outline | Filled | Reason |
| --- | --- | --- | --- |
| arrows-horizontal, arrows-vertical | rewrite | rewrite | Heads were squashed. Heads now travel at full size and only the shaft shortens. |
| arrows-merge | rewrite | rewrite | Squeezing thinned the lines by a third. In outline one lane now joins the other; filled squeezes less. |
| asclepius | rewrite | rewrite | Gaps cut the snake into specks and the filled head tipped off its neck. Coils tighten and the head reaches out. |
| backpack | keep | rewrite | A copy of the zip pull stayed behind. The bag is now lifted by its handle. |
| barn | keep | rewrite | Only the small vent moved. The door now clears to an open doorway. |
| bathtub | rewrite | rewrite | The sliding towel left a hole in the rim and the filled tap tipped into the tub. The tap turns, then the towel drops. |
| battery-empty, battery-vertical-empty | keep | rewrite | The whole battery faded. Uses the outline's idea. |
| battery-low, battery-vertical-low | keep | rewrite | The terminal vanished and the charge stood still. The charge now blinks twice. |
| battery-medium, battery-vertical-medium | keep | rewrite | Only the terminal moved. The two cells now dim in turn. |
| beer-stein | keep | rewrite | Plain tilt. The foam now rises. |
| bell-simple, bell-ringing, bell-simple-ringing | keep | rewrite | Bell, clapper and sound marks swung as one block. They now move separately. |
| belt | keep | rewrite | The whole belt squeezed. The buckle tongue now opens and closes. |
| bezier-curve | keep | rewrite | Round nodes stretched into ovals. The tangent handle now turns. |
| biohazard | rewrite | rewrite | Tilt and fade of the whole sign. Outline horns spread; filled makes one full turn. |
| bluetooth | rewrite | rewrite | Outline left specks, filled only faded. The two left arms pulse twice. |
| bookmarks, bookmarks-simple | keep | rewrite | Moved as one block. The rear bookmark now tucks behind the front one. |
| bounding-box | rewrite | rewrite | Handles shrank with the box. They now keep their size while the box is resized. |
| brain | keep | rewrite | Halves faded. The folds now redraw. |
| brandy | keep | rewrite | The drink tilted with the glass. Its surface now stays level. |
| bridge | rewrite | keep | Towers and hangers only faded. The cable now draws across and the hangers follow. |
| browsers | keep | rewrite | Both windows shrank. The rear window now slides behind the front one. |
| bug-beetle | keep | rewrite | Legs were still. They now kick as in the outline. |

## Still weak

| Icon | What stops it |
| --- | --- |
| battery-full, battery-high and both vertical versions, filled | The charge block cannot move or dim (fault 1), so only the terminal acts. |
| barcode, filled | Bars and corners tear the tile when moved (fault 2). Still slides and flashes as a whole. |
| bandaids, filled | Turning one strip leaves black pieces at the crossing. Still turns as a whole. |
| book-bookmark, filled | The ribbon hole opens the top edge of the cover when moved. The book only lifts and tips. |
| at, filled | The ring cannot redraw without chips in the disc. Still a plain tilt. |
| browser, filled | The title bar cannot travel because it is the edge of a hole. The window resizes instead. |
| bridge, filled | The openings close one after another; the cable cannot draw. |
| barn, filled | The door fades rather than slides, because sliding leaves slivers beside the doorway. |
| arrows-split, both | The heads widen a little as the branches spread. |

## Tool faults

All were seen in the regular filled strip. The check reported none of those it was run on (3 and 4).

1. Charge block stays black: `battery-high: fill 3/2/1 blink 90 0-90` shows no change, while `battery-medium: fill 2/1 blink 90 0-90` works. The same happens with battery-full and both vertical versions. With `pinch`, all of them leave slices behind.
2. Tile tears: `barcode: 4/7/6/5 dip 64 0-84 ; 3,1 slide 9,0 0-50 ; 0,2 slide -9,0 43-93`. The outline has four bars and the filled tile three. The corners drag pieces of the tile past its edge.
3. Pale ghost of the old edge at 24 px: `book: 0 pinch 45 @48,216 0-87`, which I took out again. A fainter one remains in bookmarks and browsers with `fill 1 slide -24,24`.
4. Thin outline left around a dimmed block: `battery-low: fill 1 blink 72 0-46`. Less visible at 72 than at 90.
