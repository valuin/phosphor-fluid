# Pass 2, family `design` (133 icons)

| | Icons |
|---|---|
| Looked at (select, unselect, filled) | 133 |
| Given a `pour` | 130 |
| No `pour`, on purpose | 3: compass-tool, cube, swatches (rigid objects, nothing in the picture causes a fill) |
| Motion rewritten (parts, moves or sizes) | 102 |
| Same motion, only times trimmed | 25 |
| Motion kept as it was | 6: bounding-box, cylinder, eyedropper-sample, pencil, pencil-simple, rows |

Checks: `check.mjs` 0 remarks in regular, bold, light and thin. `interrupt-check.mjs` 5,320 interruptions, 0 over 2% (run as two halves, 66 and 67 icons). `duotone-check.mjs` 1,064 ends, 0 over 4%.
`scan.mjs`: nothing over 150. One on the limit, `rectangle-dashed` filled (18): only thin cut-outs move, and bigger ones break the tile's edge.
Seen by eye: regular, all 133. Bold: the 15 icons with their own bold line, and pencil-line. The outline-only hover was judged through the select strips. Light and thin were only checked by the tool.

## Shared ideas

| Group | Idea | What tells the siblings apart |
|---|---|---|
| Align (12) | Shapes come loose and snap back; ink runs to the edge they snap to, `in` for centred | Direction; true mirrors in clause, time and size |
| Unite, intersect, exclude, subtract (9) | Two shapes move together or apart; no spinning | Unite closes `in`, intersect grows `out` from the overlap, exclude opens, subtract takes the front shape away |
| Plus and minus (columns, rows, circles, selection, stack) | Plus swells and pushes its neighbours, ink runs from the sign; minus shrinks and the pile sinks | Direction |
| Plain shapes | Square, hexagon, octagon roll and the fill sweeps with them; triangle and pentagon rock on a corner and land; circle breathes from its centre | Number of sides |
| Dashed | Dashes swell clockwise, fill sweeps. circle-dashed turns instead | Shape |
| Slashed | The slash is drawn, then the object reacts once | Pencils jolt, drop sinks, eye narrows, selection shrinks |
| Pens and brushes | Ink runs down to the point; with a line under them, along that line | Tool |
| Pen, marker, highlighter in a circle | Writes to one side, then the other, turning about the circle's centre | Amount |
| Rows and columns, halves, grid, layout, sidebar | One divider is dragged and comes back | Which divider, which way |

## Rewritten motions

| Icons | Now | Why |
|---|---|---|
| align-center-* | filled boxes move as the outline does | line and fill told two stories |
| exclude, exclude-square, unite, unite-square, intersect-three | see above | filled spun 180 or 360 for no reason, over 150 pixels |
| subtract, subtract-square | front shape lifts away | hatch lines were rubbed out and redrawn |
| circle, scribble, scribble-loop, line-vertical, pentagram | breathes / a gap travels / slides / swells | outline erased itself completely |
| triangle, pentagon | rock on a corner, then land | erased itself / tipped too far |
| columns-plus-*, circles-three-plus, selection-plus, stack-plus, rows-plus-* | plus swells | plus turned through an x, or shrank |
| stack-minus, pencil-ruler, exclude | no fading | fade as an event |
| columns | mirror of `rows` | two moves for one divider |
| circles-four, circles-three, polygon, line-segments | dots swell in turn, fill follows them | whole-icon turn; every link was redrawn |
| diamonds-four, squares-four | tiles part and close, `out` | turn plus shrink; five clauses |
| selection-inverse | the two halves part across the diagonal | whole icon tilted 180 (267 pixels) |
| selection-background, selection-foreground | mirrors: goes back up-right / comes forward down-left | unrelated moves |
| drop-slash, eye-slash, pencil-slash, pencil-simple-slash, selection-slash | slash drawn first | faded, or parts slid apart |
| square-half, square-half-bottom | shade is pulled across the middle line and back | hatch redrawn, fill did something else |
| square-split-* | tile lands, then the cut runs through it | the container stretched |
| flip-horizontal, flip-vertical | open side folds first, solid side opens filled | same clauses, but the fill ignored the flip |
| gradient, grid-nine, cube-transparent, sphere, layout, perspective, lasso | outline and filled share one move | split stories |
| vignette | opening shrinks, dark closes `in` | fill rose from below |
| pencil-simple-line | line is written left to right (`draw -1`) | it was written from the far end |
| shapes, stamp, notches, ruler, blueprint, angle, line-segment, flow-arrow, magic-wand, split-* and the rest | fewer clauses or a clearer size | over the clause limit, or under 18 pixels |

## Still weak

- align-center-* filled: a stub of the axis line rides on the edge of the moving box. Visible from about 44 px, not at 24.
- scissors filled: a flatten stands in for closing blades, because turning them splits the upper blade.
- triangle-dashed and rectangle-dashed filled: the cut-outs are too thin to act clearly.
- sidebar, sidebar-simple filled: the panel cannot be widened, so the whole icon slides a little.
- unite-square: one outline, so its two squares cannot meet as in `unite`; it only draws together.

## Tool faults

Lines that show them (in the filled strip):

    align-center-horizontal: 3 slide -22,0 0-70 ; 4 slide 22,0 8-78      stub of the axis stays on the box edge; specks.mjs does not report it
    scissors: 0,4 tilt -24 @136,128 0-55 ; 1,2,3 tilt 24 @136,128 0-55   upper blade splits in two pieces
    exclude-square: 0,3,6,7 slide -12,-12 0-80 ; 1,2,4,5 slide 12,12 0-80   hatch ends make the solid's edges bumpy, also at rest
    layout: 0 stretch 26,0 0-60 or 0 slide 26,0 0-60                       white slit between panel and divider
    sidebar-simple: 0 slide -46,0 0-86                                     divider is absent in the filled drawing, so the panel has no part to move

Working files, safe to delete: `half-1.txt`, `half-2.txt`, `names.txt`, `changes.txt`, `set.mjs`.
