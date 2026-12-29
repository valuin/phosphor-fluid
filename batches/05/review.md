# Batch 05 review

| Drawing | Kept | Rewritten | Total |
| --- | ---: | ---: | ---: |
| Outline | 73 | 43 | 116 |
| Filled | 62 | 54 | 116 |

I compared ten frames per row in groups of 40, 40 and 36, then checked the final motion at 24 px. The [review folder](review/) contains the original strips, [shared-motion trials](review/shared-regular.png), final strips and 24 px sheets. The 24 px rows show outline on the left and filled on the right.

Both direct local Chromium checks performed 116 icons with **0 remarks** in regular and **0 remarks** in bold. Each icon counts once per drawing. The renderer changed during review and now uses the regular score for filled art at both weights. I repeated the affected comparisons and removed the extra bold workarounds. The early `bold-before` filled strips show the previous renderer.

## Rewrites

| Icon | Outline | Filled | Reason |
| --- | --- | --- | --- |
| `dots-three` | keep | rewrite | Use the center cutout and keep the bar still |
| `dots-three-vertical` | keep | rewrite | Shift the cutouts across the bar |
| `download` | rewrite | rewrite | Keep the tray rigid and the arrow visible |
| `download-simple` | rewrite | rewrite | Split arrowhead and soft landing tray |
| `dresser` | rewrite | rewrite | Handles crossed dividers as the case bent |
| `drone` | rewrite | rewrite | Solid body flattened on landing |
| `drop-slash` | rewrite | rewrite | Slash redraw left isolated tips |
| `dropbox-logo` | keep | rewrite | Bottom diamond split when lifted |
| `ear-slash` | rewrite | rewrite | Slash tips lingered after the stroke |
| `egg-crack` | rewrite | rewrite | Crack floated free during redraw |
| `eject-simple` | rewrite | rewrite | Rigid eject triangle flattened |
| `elevator` | rewrite | rewrite | Car compressed on arrival |
| `empty` | rewrite | rewrite | Stray slash tip and weak filled shake |
| `envelope` | rewrite | rewrite | Lower folds lost contact with flap |
| `envelope-open` | rewrite | rewrite | Inside seams broke away from flap |
| `eraser` | rewrite | rewrite | Squashed body and faint scrub |
| `exclamation-mark` | rewrite | rewrite | Keep the tile rigid and punch the stem |
| `export` | rewrite | rewrite | Tray flexed and shaft left a cross |
| `eye-slash` | rewrite | rewrite | Isolated slash tips during redraw |
| `eyedropper-sample` | keep | rewrite | Shared sample stroke replaces whole tilt |
| `eyes` | keep | rewrite | Moving pupils left ragged edges |
| `facebook-logo` | rewrite | rewrite | Pivot the letter at the rim |
| `factory` | rewrite | rewrite | Walls buckled and left a diagonal seam |
| `faders` | keep | rewrite | Knobs broke away from stems |
| `faders-horizontal` | keep | rewrite | Knob outlines stayed on the rails |
| `farm` | keep | rewrite | Moving the barn tore the field edge |
| `fast-forward` | rewrite | rewrite | Triangles collided and crossed |
| `fast-forward-circle` | rewrite | rewrite | Leading arrow merged into its partner |
| `figma-logo` | rewrite | rewrite | Lobes separated and distorted the mark |
| `file-archive` | rewrite | rewrite | Keep zipper joined and give filled page a pull |
| `file-arrow-down` | rewrite | rewrite | Head touched the bottom border in bold |
| `file-arrow-up` | rewrite | rewrite | Split cutout and flexing page |
| `file-audio` | rewrite | rewrite | Fold moved independently of the page |
| `file-code` | rewrite | rewrite | Brackets struck the side borders |
| `file-cpp` | rewrite | rewrite | Turn each plus around its own center |
| `file-css` | rewrite | rewrite | Give CSS its own italic motion |
| `file-doc` | rewrite | rewrite | Replace generic wave with a line of print |
| `file-ini` | rewrite | rewrite | Move the two I strokes like paired controls |
| `file-jpg` | rewrite | rewrite | Replace repeated wave with shutter flash |
| `file-jsx` | rewrite | rewrite | Distinguish the X from the JS wave |
| `file-lock` | rewrite | rewrite | Shackle lifted off both hinges |
| `file-md` | rewrite | rewrite | Fold broke away from page |
| `file-pdf` | rewrite | rewrite | Stamp the label as a unit |
| `file-png` | rewrite | rewrite | Expand the label and fade its center |
| `file-ppt` | rewrite | rewrite | Advance the whole label like a slide |
| `file-sql` | rewrite | rewrite | Turn the Q with its tail attached |
| `file-xls` | rewrite | rewrite | Space columns before aligning the letters |
| `film-reel` | rewrite | rewrite | Loose film tip and torn filled rim |
| `film-slate` | rewrite | rewrite | Rigid clapboard bent at impact |
| `film-strip` | rewrite | rewrite | Frame compressed and filled advance barely showed |
| `fingerprint` | keep | rewrite | Scan individual gaps with the outer ridge intact |
| `fingerprint-simple` | keep | rewrite | Scaling ridges tore the filled print |
| `fire-extinguisher` | keep | rewrite | Lever left a floating tip |
| `first-aid-kit` | rewrite | rewrite | Case flattened under the cross |

The other 62 icons are **keep** in both drawings. [All 116 verdicts](review/verdicts.tsv) follow the batch order.

## Still weak

- **dots-three** moves only the middle hole in the filled bar. The vertical version can move all three.
- **dresser** can move the handles and outline dividers. The cabinet has no separate drawer fronts to pull out.
- **faders-horizontal** uses a small lean and changing rail lengths in filled mode. Sliding the knobs independently leaves slivers.
- **file-archive** has a visible zipper in the filled page, but the teeth have no independent motion. The page tightens on the pull.
- **film-strip** advances in two steps in filled mode. Its perforations break up when the divider strokes move.

## Renderer observations

The exact reproductions are in [before.txt](review/before.txt) and [shared.txt](review/shared.txt). Run the named file through `node tools/strip.mjs` in filled mode. The final scores avoid these artifacts. No tool or player edits were made in this review.

| Icon | Score file and line | Observed behavior |
| --- | --- | --- |
| dots-three | shared.txt 1 · `2/0/1 slide 0,-22 0-95` | The sheet labels three movable holes. Only the center loop binds. |
| exclamation-mark | shared.txt 6 · `0 pop 32 @128,200 22-72` | The dot lifts a patch of tile and leaves a fleck. The stem works alone. |
| exclude, exclude-square | shared.txt 7 and 9 · `0,5,6,7 slide -10,-10 0-75` and `0,3,6,7 jab -10,-10 0-72` | The edge of the overlap stays behind as a thin ring or square. |
| film-strip | shared.txt 11 · `1,4,5,6,7 slide -20,0 10-82` | The perforations narrow into fragments instead of tracking the dividers. |
| fingerprint | shared.txt 12 · `4/6/1/0/2/5/3 flow 1 0-95` | Including the outer ridge in the scan leaves a horizontal split. The five inner gaps work independently. |
| eyes | before.txt 60 · `0,1 slide 38,0 0-68` | The filled pupil masks leave rough edges. |
| faders, faders-horizontal | before.txt 64–65 · `7 slide 0,24 0-70` and `4 slide -32,0 0-78` | The wider filled knobs leave ink at the old position. |
| film-reel | before.txt 115 · `0,2,3,4,5 turn 180 @128,128 0-100` | Rotating the rim takes part of the film tail with it. Moving only the four holes works. |
