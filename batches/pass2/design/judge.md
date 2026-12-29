# Pass 2, judge: family `design` (133 icons)

Looked at every icon in `select`, `unselect`, `outline` and `filled`, and at the outline in bold, light and thin. Suspect groups were looked at again at 76 to 200 px with `judge-img/zoom.mjs` (the strip tool's own player calls, larger frames).

| | Icons |
|---|---|
| Kept | 119 |
| Fixed | 14 |

## Checks after the fixes

| Check | Result |
|---|---|
| `check.mjs` regular, bold, light, thin | 0 remarks each |
| `interrupt-check.mjs` | 5,320 interruptions, 0 over 2% |
| `scan.mjs` | 0 too small, 0 too much, outline and filled |
| `duotone-check.mjs` | 1,064 ends, 0 over 4% |
| `specks.mjs` | 9 icons reported, down from 11. See "Still weak" |

## Fixes

| Icon | Fault | Now |
|---|---|---|
| align-center-horizontal, align-center-vertical, and both `-simple` (4) | Filled: a stub of the axis line is welded to each box, so a box that slides sideways carries a notch off the axis | The boxes squeeze onto the axis and spring back (`pinch` / `dip` pivoted on the axis). The stub stays on the axis. Line and fill now make the same move, and the ink closes in on the axis as the squeeze lands |
| scissors | Line closed the blades by turning them; fill flattened the whole drawing. Both were visible together at the second snip, with blades at 10° and 26°. The second snip also pushed the handle rings through each other | One snip, then the scissors travel right and the ink runs with them. The fill appears only after the blades are open again. Rings now touch, not overlap |
| sidebar, sidebar-simple (2) | Divider goes left, filled drawing nudged right: opposite ways | Filled drawing nudges left, with the divider |
| layout | Filled: widening the divider left a white slit and a speck in the solid panel | The header divider moves first, in line and fill alike. The side divider then moves left in the outline only, where the filled panel hides it, and the ink follows it back |
| intersect | Filled: the two rings broke open around the lens | Fill shrinks as one piece, as `intersect-square` already did |
| subtract, subtract-square (2) | Filled: small steps where the ring meets the solid shape | Fill swells as one piece from the far corner, which moves the ring the same way as the outline |
| compass-tool | Filled: the leg tore a dent out of the hinge ball (pinhole of 28 px) | Leg opens 16° instead of 25°. No pinhole |
| magic-wand | The wand struck into the top-left sparkle, outline and filled | Strike of 9° instead of 16°. It clears the sparkle |
| rectangle-dashed | Filled: 18 pixels change at 24 px, on the limit | The cut-out dashes swell more when filled (60 against 46) |

The header comment in `src/scores/design.txt` now says that centred aligns squeeze.

## Groups asked about

- `align-*` edge versions: left/right and top/bottom are exact mirrors. Filled is clean, because the line is a separate piece there.
- `flip-horizontal` / `flip-vertical`: the same clause turned a quarter. The outlined shape folds first, the solid one second, and the ink travels to the solid one. Kept.
- `columns-plus-left/right`, `rows-plus-top/bottom`: exact mirrors in parts, signs, pivots and pour. Kept.
- `exclude*`, `unite*`, `intersect*`, `subtract*`: `exclude`, `unite`, `unite-square`, `intersect-square` and `intersect-three` are clean when filled. `intersect` and both `subtract` were not (fixed above).
- `*-dashed`: `circle-dashed` and `triangle-dashed` kept. `rectangle-dashed` fixed for size only.
- `sidebar*`, `layout`, `scissors`: fixed above.

## Still weak

- **align-center-\*** now squeeze. That is less telling in outline than boxes sliding off the axis, but sliding cannot be drawn clean when filled.
- **scissors** filled: the blades cannot turn separately, so the snip is a small vertical squeeze that makes the rings slightly oval.
- **sidebar, sidebar-simple, layout** filled: the solid panel is not a part, so it cannot collapse. Filled hover is a 10-unit nudge (sidebars) or the header alone (layout).
- **cube-transparent**: the outline collapses in perspective, the fill shrinks. They differ for two frames while both show.
- **compass-tool**: a tick of the arc still rides on the moving leg when filled. Under 1 px at 24 px.
- **swatches**: small nicks between the cards at the hinge while they fan (`specks`: holes 31).
- **line-segment**: the line is gone for three frames between the two dots.
- **pentagram, lasso, scribble, scribble-loop**: the travelling gap of `flow` hides about half the line midway.
- **paint-brush, paint-brush-household**: the tip leaves the icon's box by 3% at the far end of the swing (`scan` spill 0.03).
- **selection-background, selection-foreground**: line and fill shift by different amounts. The filled drawing is a different, smaller design in a tile, so they cannot coincide.
- The other `specks` reports (drop-slash, flow-arrow, line-segment, pencil-simple-line, pencil-simple-slash, pencil-slash, placeholder, paint-brush) are a mark being drawn or a gap travelling: intended pieces, not tears.

## Faults in the tools, with the line that shows each

1. **Welded parts tear and nothing reports it.** Each of these gives 0 remarks from `check.mjs` and nothing from `specks.mjs`, yet tears when filled:
   - `align-center-horizontal: 3 slide -22,0 0-70 ; 4 slide 22,0 8-78 ; pour in @128,128 26-64` (sheet: "solid 3,4; ink line 0,1,2"). A stub of the axis rides on each box.
   - `scissors: 0,4 tilt -9 @136,128 0-46 ; 1,2,3 tilt 9 @136,128 0-46 ; 0,4 tilt -12 @136,128 38-90 ; 1,2,3 tilt 12 @136,128 38-90 ; pour right on 3` (sheet: "solid 0,1,4; ink line 2,3"). Both blades split lengthwise.
   - `intersect: 0 slide 9,9 0-74 ; 1 slide -9,-9 0-74 ; line 2,3 pop 20 @128,128 16-78 ; pour out @128,128 on 1`. The rings break around the lens.
   - `subtract: 0 slide -14,-14 0-80 ; pour down-right on 1` and equally `subtract: 1,2,3,4 slide 12,12 0-80 ; pour down-right on 1`. Steps where ring and solid meet, whichever of the two moves.
   - `layout: line 0 slide 26,0 0-60 ; fill 0 pinch -36 @32,128 0-60 ; 1 slide 0,16 40-90 ; 0 dip 15 @104,208 40-90 ; pour right on 1`. White slit and a speck in the solid panel. `layout: 0 slide -26,0 0-60 ; ...` without `line` leaves a notch at the junction instead.
2. **A solid region that is not a part cannot be reached.** `sidebar-simple: line 0 slide -46,0 0-86 ; fill 0 stretch -46,0 0-86 ; pour right 34-70` gives `sidebar-simple: filled version hardly moves (0.0, want 7+): add a "fill" clause`. The sheet calls part 0 absent, but its edge is the edge of the solid panel. `square-half` can move that edge (`fill 1 stretch -40,0`), sidebar and layout cannot.
3. **`scan.mjs` prints a value equal to its limit as a failure.** `too small to see at 24 px (under 18), filled: 1 of 133 | rectangle-dashed 18`. The number is rounded before printing.
4. **`strip.mjs` frames are 44 px (54 with `--fine`)**, too small to tell a tear from a rounded cap. Every tear above was found at 100 px or more.
5. **Guide.** "The filled drawing" says the sheet tells which parts are solid, ink line or cut out. It does not warn that a part listed as separate can be welded to its neighbour, nor that `all` moves a filled drawing without seams where naming every part does not (see health, heartbeat).

## Would I ship it

Yes. The tears are gone, all checks pass, and the mirrors hold. The weak list is mostly limits of the filled drawings, not of the scores.

Images and trial lines are in `judge-img/`. `judge-img/design-before-judge.txt` is the file as I received it.
