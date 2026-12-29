# Pass 2, judge: family `office` (131 icons)

| | Icons |
|---|---|
| Judged from rendered strips (select, unselect, outline, filled, and each at 24 px) | 131 |
| Kept as revised | 69 |
| Fixed | 62 (64 lines: `file-archive@bold` and `note@bold` follow their regular lines) |

Checks after the fixes:

- `check.mjs`: 0 remarks in regular, bold, light and thin.
- `interrupt-check.mjs`: 131 icons, 5,240 interruptions, 0 over 2%.
- `scan.mjs` (24 px, passing pointer): 0 under 18 pixels and 0 over 150, in outline and in filled. Before: 32 under in outline, 50 under in filled, 2 over (briefcase 169, copy-simple 153).
- Seen by eye: all 131 before, all 62 changed ones after, 14 of them also in bold and thin.

Lowest after the fixes (outline/filled): text-superscript 29/18, file-html 19/19, folder-user 25/19, folder-simple-user 25/19, kanban 19/25, text-aa 33/19, text-subscript 29/19, text-t-slash 31/19. Highest: copy 144/100, briefcase-metal 142/128, files 135/96.

## Why so many

Most rejected lines failed the same way: a thin row or a small letter moved along its own length, or inside a solid page, so at 24 px only a few pixels changed. `list: 1/0/2 slide 16,0` changed 5 pixels. Three shared repairs cover 32 of the 62 (13 row icons, 15 files, 4 signs):

1. **Rows of text shorten toward their margin and write out again** (`pinch` at the margin). A row that gets shorter changes its whole length; a row that slides sideways changes only its two ends. Lists write from the left, aligned text from the margin it is set to, centred text from the middle.
2. **The file lifts a little while its letters act** (`all slide 0,-8`), the guide's own remedy. The letters keep the gesture the reviser gave them.
3. **A sign never turns through its opposite.** A plus turned 90 degrees shows an x on the way (`file-plus` read as `file-x` for a frame); an x turned 90 degrees shows a plus (`funnel-x`). Both now swell in place.

## Fixes

| Icons | Now | Reason |
|---|---|---|
| list, list-bullets, list-dashes, list-numbers, list-plus | rows shorten to the left margin in turn and write out again; the list steps up a notch as a list scrolls | rows slid along their own length: 4 to 16 pixels at 24 px |
| list-checks | same rows; checks still drawn; filled tile lifts with the list | line and filled told two stories (ticks against a bouncing tile); outline at the limit |
| list-numbers | digits swell in turn as one clause | four clauses |
| list-plus, file-plus, folder-plus, folder-simple-plus | plus swells in place, container rises, fill pours out from the sign | plus turned through an x; `folder-plus` used a different move from its `-simple` twin; three of them under 18 pixels |
| funnel-x | x swells in place | x turned through a plus |
| funnel-simple-x | rows narrow and drop as in `funnel-simple` | 14/9 pixels; differed from its base icon |
| text-align-left, -right | long rows pull a little, short rows a lot, toward their margin (exact mirrors) | rows slid along their length: 11/8 pixels |
| text-align-center | same verb toward the middle | 7/5 pixels |
| text-align-justify | the two rows that would be short draw in and reach both edges again | 10/8 pixels |
| text-columns | both columns draw back to the gutter and grow out from it | 12/11 pixels |
| sort-ascending, sort-descending | stronger narrowing, longer arrow jab, the tile follows the arrow (mirrors) | filled 12 pixels |
| tray-arrow-down, tray-arrow-up | arrow jabs, tray follows; now true mirrors | filled 11 and 14 pixels; the pair used different moves |
| file-lock, folder-lock, folder-simple-lock | lock lifts with its shackle open, then lock and container click down together; fill lands on the click | filled 15 pixels: only the small lock hopped |
| file-c, file-css, file-doc, file-ini, file-js, file-md, file-png, file-ppt, file-py, file-rs, file-ts, file-txt, file-vue, file-xls | the file lifts 8 while the letters do what they did | 9 to 18 pixels: letters alone are too small |
| file-css, file-doc, file-png, file-md, file-ts, file-txt, file-xls, file-js | `pour right on 1` instead of written times | the corrected `on` ends the fill on the last letter; it looks right |
| file-ini | both I sliders move in one clause | room for the lift within three clauses |
| file-xls | letters grow in turn, one clause | room for the lift within three clauses |
| file-html | middle letters drop 15 instead of 11 | 17 pixels; already three clauses, so no lift |
| file-text | page lifts 8 while the lines are written | 11/11 pixels |
| file-video | camera tips further, page lifts 6 like `file-image` and `file-cloud` | filled 17 pixels |
| file-archive | the page squashes in outline too, not only filled | outline 7 pixels; line and filled differed |
| clipboard | the clip presses the same way in outline and filled | outline flattened it, filled narrowed it, both visible at once |
| clipboard-text | board swings a little from its clip, as `clipboard` does | filled 11 pixels |
| note | note peels a little from its corner, as `note-blank` does | 15/13 pixels |
| kanban | dividers travel 26 and overlap in time; the filled card hops 14 | 8/11 pixels |
| floppy-disk-back | shutter clause applies to both drawings | filled 14 pixels |
| folder-star | same tilt and swell as `folder-simple-star` | the star first shrank to 58%, and the twins told different stories |
| text-h-one to text-h-six | H swell 14 to 9, digit swell 40 to 20, and the filled tile swells 8 to 4 on the digit's beat | filled four, five and six changed 6 to 9 pixels because their digit cannot move there (tool fault 2) |
| text-strikethrough, text-t-slash | after the stroke is drawn the whole sign shakes, tile included | filled 13 and 15 pixels: a cut-out letter shaking inside a still tile |
| text-subscript, text-superscript | X swell 12, digit jab 18 (mirrors) | filled 15 pixels |
| text-t | lift 14, landing 9 | filled 14 pixels |
| text-underline | U swell 16 | filled 13 pixels |
| textbox | cursor steps 18 | filled 16 pixels |
| briefcase | lift 14, tip 6 | 169 pixels: lurched under a passing pointer |
| copy-simple | 13 instead of 14 | 153 pixels |

## Still weak

- **kanban** (19/25): the dividers are four pixels long at 24 px, so the move is only just visible. In the filled drawing part 3 is the whole top-right card, not the gap, so outline and filled cannot do the same thing.
- **file-html** (19/19), **file-csv** (20/20): letters only. Both already have three clauses, so they got no lift and sit just above the limit.
- **text-h-four, -five, -six** filled: the digit stays still (tool fault 2); the tile's swell stands in for it.
- **text-strikethrough, text-t-slash**: the stroke is absent for about 0.2 s while it is redrawn. Kept from the reviser because the letter stays.
- **list-checks** filled: the checks are fused to the tile and cannot tick; the tile only lifts.
- **floppy-disk-back** filled: the shutter is a hole in the solid, so mostly the hub moves.
- **file-xls**: lost the rising amounts (10, 17, 24) that made it a chart; the letters now grow in turn by the same amount.
- **briefcase-metal** (142/128): close to the upper limit, and the handle folds flat for three frames before the case hops. Kept.
- **box-arrow-up**: the arrow crosses the lid line at its peak. Kept: leaving the box is the meaning, and the checker lists the pair as different acts.
- **file-cpp**: four clauses, and its plus signs turn through an x. Kept: it is a label, not a sign.
- **trash** against **trash-simple**: one lid is hinged, the other lifts off. Both read well.
- **paperclip, paperclip-horizontal**: the clip's ends show outside the disc for two frames (the reviser's note; unchanged).
- Rows now use `pinch` 60 to 80, over the guide's "under 40". Deliberate: `draw` is the natural verb but the guide forbids drawing the only symbol, and a 38 pinch on a 1.5 px line changes 5 pixels.
- The 8-unit lift is one shared beat on 15 file icons. It is the guide's remedy, but it is the least personal thing in the family.

## Tool, compiler and guide faults

1. **A turned cut-out plus does not move when filled.** `list-plus: 3,4 turn 90 @208,192 0-90` gives "filled version hardly moves (0.0, want 7+)". The outline turns. It went unnoticed because the other clauses moved. (`judge/fault.txt`, `judge/fault.png`)
2. **Digits 4, 5 and 6 are not bound in the filled heading tiles.** `text-h-five: 3 pop 40 @216,208 0-90` gives 0.0 in filled. With `text-h-four: 3 pop 40 @216,208 0-90` only the triangle inside the 4 swells; with `text-h-six: 3,4 pop 40 @216,208 0-90` only the eye of the 6. The sheet says "cut out, moves on its own 0,1,2,3". Digits 1, 2 and 3 work.
3. **list-checks tears when its rows move in filled.** `list-checks: 1/0/2 pinch 60 @left 10-84 ; all slide 0,-8 24-90` leaves white blocks at the tile's right edge. Worked around with `line`.
4. **kanban, filled**: part 3 is bound to the top-right card and part 4 is absent. `kanban: 3 slide 0,-26 14-80` lifts the card out of the board.
5. **floppy-disk-back, filled**: part 2 is called "ink line", but the shutter is a hole in solid 0, and `2 slide 22,0` barely shows there.
6. **`check.mjs`, `TWINS_APART`**: `tray-arrow-down` is on the list of pairs that may differ. The pair is now a true mirror, so it can come off the list and be checked.
7. **Guide**: "at most three clauses" and "let the body answer the small part" pull against each other: a lift is a fourth clause on `file-html`, `file-csv`, `file-cpp`. Say which rule wins. And "pinch under 40" needs an exception for rows of text, or `list` and `text-align-*` cannot pass the 24 px rule.
8. **`strip.mjs`** has no row at the size in use. `judge/view.mjs` shows select, unselect, outline and filled at 60 px with a 24 px row under them; worth folding in.
9. The reviser's fault 1 (`pour ... on N` ignored parts acting in turn) is fixed: `file-txt: 4,5/2,3/6,7 jab 0,10 0-86 ; ... ; pour right on 1` now fills from 0 to 65% and ends on the last letter.

## Would I ship it

Yes. Every icon now shows its gesture at 24 px in both drawings, nothing lurches, opposites mirror, and no sign passes through its opposite. The weak ones above are plain rather than wrong; kanban is the one I would redraw if its filled parts could be bound properly.

## Files

In `judge/`: `before01` to `before19` and `after01` to `after19` (same groups, listed in `groups.txt`: per icon select and unselect, outline and filled, then a 24 px row), `w-bold.png`, `w-thin.png`, `scan-before.json`, `scan-after.json`, `office-before-judge.txt` (the family as I found it), `fix.txt` (every line I changed), `fault.txt` and `fault.png` (tool faults 1 and 2), `view.mjs`, `t.sh`, `apply.mjs` (my viewer and helpers; nothing outside this folder and `src/scores/office.txt` was edited).
