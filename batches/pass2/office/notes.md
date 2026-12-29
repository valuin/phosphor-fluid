# Pass 2, family `office` (131 icons)

| | Icons |
|---|---|
| Looked at (select, unselect, filled, outline) | 131 |
| Given a `pour` | 127 |
| No `pour`, on purpose | 4: briefcase, briefcase-metal, presentation (nothing in the picture causes a fill), file-cloud (a cloud simply fills up) |
| Motion rewritten (parts, moves or sizes) | 95 |
| Same motion, only times trimmed | 18 |
| Motion kept as it was | 18 |

Checks: `check.mjs` 0 remarks in regular, bold, light and thin. `interrupt-check.mjs` 5,240 interruptions, 0 over 2%.
Seen by eye in regular: all 131. In bold and thin: 14 icons, chosen for their own weight lines or for moving sheets. Light was only checked by the tool.

## Shared ideas

| Group | Idea | What tells the siblings apart |
|---|---|---|
| File types with letters (25) | The letters act left to right and the page inks along with them, `right` | The gesture, see below |
| Signs on files and folders | Plus fills `out` from the sign and the page rises (file); minus shrinks, everything sinks, and the fill closes `in` on it | The sign |
| Locks on files and folders | Shackle opens, lock lifts, snaps down; solid from above as it lands | Only the container |
| Dashed file and folder | The dashes swell one after another, clockwise; the fill sweeps the same way | Only the container |
| Stacks: copy, copy-simple, cards, files, folders | Sheets press together, then part; ink follows the front sheet down-left | Fan for cards, lean for folders, none for copy |
| Text align | Ink goes where the text goes: left, right, `in` for centre, `out` for justify | Direction |
| Headings h1 to h6 | The tile lands, then the digit swells. Higher level, bigger swell: 40, 34, 28, 23, 18, 14 | Amount |
| Sort, trays, boxes, file arrows | The arrow's way, `through` | Direction |

## Rewritten motions

| Icons | Now | Why |
|---|---|---|
| file-jpg | letters close like a shutter, open again | faded to nothing |
| file-doc / file-png | letters swell in turn, from the baseline / from their middles | faded |
| file-ppt | letters step right like slides | faded |
| file-xls | letters grow like chart columns, 10, 17, 24 | same idea as csv |
| file-csv | letters move apart, one by one | page hop removed |
| file-js, file-ts | js hops loosely, ts is stamped firmly | both were plain typing |
| file-jsx, file-tsx | same as js and ts, then the X tips | kin of js and ts |
| file-html | outer letters part like a pair of tags, the middle drops in | plain typing |
| file-rs / file-py | letters open like claws / sway against each other | plain typing |
| file-css, file-cpp, file-c-sharp, file-ini, file-sql, file-svg, file-vue, file-md, file-pdf, file-zip, file-c, file-txt | one gesture each (cascade, plus signs turn, sharp rises, sliders, Q looks, scales from its corner, V leads, steps down, one stamp, squeeze, one key, plain keys) | page hops and extra beats removed |
| file-arrow-down, file-arrow-up | true mirrors | they were two different moves |
| file-plus, file-minus, folder-minus, folder-simple-minus | opposites: swell and rise, shrink and sink | minus grew wider, slid or faded |
| file-lock, folder-lock, folder-simple-lock | one shared story | three different ones, line and fill apart |
| file-dashed, folder-dashed, folder-simple-dashed | clockwise swell | faded |
| file-archive | smaller zip teeth, page squashes a little | teeth looked like a fir tree, page narrowed |
| file-text | lines written in both looks | filled lines only narrowed |
| file-audio, file-video, file-code | no fade; brackets part evenly | fade as a second event |
| cards, copy, copy-simple, files, folders | see stacks; solid drawing moves as one with the front sheet | line and fill tore apart; `copy` lost its back sheet |
| folder-open, folder-simple | calmer lean, line and fill together | rubbery |
| folder-user, folder-simple-user | the person pops up from the bottom edge | one slid sideways, one rose and left a sliver |
| archive, box-arrow-up, tray-arrow-up, trash, trash-simple | one lid or arrow move, fewer beats | line and fill differed, extra settle |
| floppy-disk, floppy-disk-back | shutter works, hub grips the disc | label faded, hub collapsed twice |
| printer | paper in, paper out | body shook for no reason |
| projector-screen, projector-screen-chart | cord is pulled, the ink itself is the screen coming down | screen rolled up in outline while the solid one stayed |
| presentation-chart | board fills, then the bars grow on it | extra pop |
| funnel-x | contents shake and drop as in funnel, X turns | whole funnel tipped |
| funnel-simple, funnel-simple-x | gentler narrowing, X stamps after the tile | lines collapsed to half |
| kanban | the work passes from column to column | whole board popped |
| list, list-plus, list-checks | rows step right; plus acts after the tile | fade; plus doubled at the tile's edge |
| sort-ascending, sort-descending | gentler, exact mirrors | lines collapsed to half |
| text-h-one to text-h-six | see headings | four and six only popped as a whole |
| text-aa | A swells, then a | four beats |
| text-align-center, text-align-justify | short lines come home to the middle / reach both edges | extra pops, wrong anchor |
| text-columns | the columns part, rows follow | eight pops |
| text-subscript, text-superscript | X first, then the 2 drops or rises on the tile | the 2 doubled at the tile's edge |
| text-strikethrough, text-t-slash | the stroke is drawn, the letter feels it | letter faded |
| text-t, text-underline, text-outdent, notebook | one beat less; outdent mirrors indent | extra beats |
| textbox, cursor-text | shorter step, softer blink | the only symbol vanished |
| paperclip, paperclip-horizontal | wiggles on, then slips home; one idea for both | clip stuck out of the disc |

## Still weak

- **paperclip-horizontal, paperclip**: the outline clip is larger than the disc, so its ends show outside the disc for about two frames.
- **text-h-two to text-h-five**: the same with the digit, a thin sliver for one frame at about .34.
- **briefcase**: lifts and tips as a whole. Honest, but plain.
- **file-cloud**: a drift, not much of an idea, and no `pour`.
- **list-checks**: the filled drawing has two checks fused to the tile, so they cannot tick; the tile only bounces.
- **file-lock, folder-lock, folder-simple-lock**: when filled the shackle cannot open without a dark blob, so the whole lock hops.

## Tool faults

1. `pour ... on N` ignores sequences. For `file-txt: 4,5/2,3/6,7 jab 0,10 0-86`, `on 1` gives 8-46 as if all letters struck at once; the last one strikes at 34 + 24 = 58%. I wrote times for every icon whose letters or rows act in turn. (`src/compile/score.js`, `pour`: `end = a + (b - a) * hit + 6` does not look for `/`.)
2. Filled drawings of overlapping sheets are cut wrongly: in `cards`, `copy`, `files`, `folders` a corner of the front sheet belongs to the back one. `cards: 1 slide 16,-14 5-82 ; 0 slide -10,8 5-82` leaves a black wedge. Worked around with `fill all`.
3. `folder-user: 0,1 slide 0,-16 0-72` leaves a sliver of the shoulders at the bottom edge when filled: ink that belongs to no part.
4. The sheet's text calls parts 1 and 3 of `text-h-two` "absent", though both are cut out and move correctly.
5. `check.mjs` accepts a turn that ends on the wrong shape in regular: `file-jsx: 4,5 turn 180 @188,180` passes there and fails only in bold (9% off).

## Files

`before.txt` is the family as I found it. In `img/`: `b-sel-*` before, `sel-*`, `uns-*`, `f-*`, `o-*` after (select, unselect, filled, outline), `w-*` bold and thin, `sheet-*` part numbers. Groups `aa` to `af` follow `names.txt`, 24 icons each.
