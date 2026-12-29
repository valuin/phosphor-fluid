# Batch 09 review

119 icons, each judged once as outline and once as filled.

| Style | Keep | Rewrite |
| --- | ---: | ---: |
| Outline | 106 | 13 |
| Filled | 95 | 24 |

`tools/check.mjs` on the final file: **0 remarks in regular, 0 remarks in bold** (Chromium). Every row was viewed before the changes; the rewritten rows were viewed again as [outline](review/final-outline.png), [filled](review/final-filled.png), [bold](review/final-bold.png) and at [24 px](review/final-24.png). The lines as they were: [before.txt](review/before.txt).

## The notes' claims about filled drawings

- **Wrong:** `pi`, `prescription`, `pulse`, `radical` and `placeholder` do draw inside their tile. So do the slashes of `percent` and `plus-minus`. They now follow the outline (`prescription` finishes differently).
- **Right:** `peace` (arms are not separate when filled), `paperclip-horizontal` (clip and disc are one part) and `picture-in-picture` (the inset does not move; the sheet now lists it as absent).
- `pencil-circle` can move without leaving the rim: it turns about the centre of the circle.

## Rewritten

| Icon | Outline | Filled | Reason |
| --- | --- | --- | --- |
| `panorama` | rewrite | rewrite | Whole picture slid sideways. The sun now crosses the sky. |
| `paperclip` | keep | rewrite | Invisible tilt of the disc. The clip slides on and wags, as in the outline. |
| `paperclip-horizontal` | keep | rewrite | Disc broke into shards. Badge moves as one. |
| `pencil-circle` | rewrite | rewrite | Whole badge hopped. The pencil sweeps along the rim. |
| `pencil-line` | rewrite | rewrite | Collar stub poked out; filled left debris on the baseline. It scribbles along; the outline also draws its line. |
| `pencil-simple-slash` | rewrite | rewrite | Loose slash tips, then fading. It scribbles, the slash strikes. |
| `pencil-slash` | rewrite | rewrite | Same fault. The two halves shear along the cut. |
| `phone-slash` | rewrite | rewrite | Same fault, ragged gap when filled. It rings, the slash strikes. |
| `push-pin-simple-slash` | rewrite | rewrite | Same fault, dark overlaps when filled. Pulled up, then struck. |
| `push-pin-slash` | rewrite | rewrite | Same fault. Pulled out along its needle, then struck. |
| `percent` | keep | rewrite | Slash only tilted. It draws. |
| `perspective` | rewrite | rewrite | Rubbery squash, broken axis when filled. The panel recedes to its vanishing point. |
| `pi` | keep | rewrite | Tile wobble. It is written stroke by stroke. |
| `piano-keys` | rewrite | rewrite | The piano rocked; grey smears under filled keys. Keys are played left, right, left. Bold presses both keys twice. |
| `picture-in-picture` | rewrite | rewrite | The inset left its corner as a loose L. It shrinks into the corner and returns; filled, the whole picture does. |
| `pipe` | rewrite | keep | The flowing gap broke the pipe wall. A surge passes flange, elbow, flange. |
| `placeholder` | keep | rewrite | Fade and tile swing. The diagonal draws. |
| `plus-minus` | keep | rewrite | Slash stood still. It draws. |
| `prescription` | keep | rewrite | Tile bump. The R is written, then the x swells. |
| `presentation` | rewrite | rewrite | Hard board squashed. The easel lifts, its legs close, and it lands with them spread. |
| `prohibit` | keep | rewrite | Plain shake. The bar turns half round and locks. |
| `projector-screen` | keep | rewrite | Black screen hung below its rising bar. It is tugged down and the pull ring swings. |
| `projector-screen-chart` | keep | rewrite | Same fault. The ring swings, then the bars grow. |
| `pulse` | keep | rewrite | Tile pop. The trace runs. |
| `radical` | keep | rewrite | Tile pop. It is written. |

## Still weak

- `patreon-logo`, `pinterest-logo`: one solid mark that must not be distorted, so only a small tilt or dip.
- `peace` (filled): arms are not separate parts; it only swings like a medallion.
- `paperclip-horizontal` (filled): clip and disc are one part, so the whole badge turns.
- `popsicle`, `pants`: a lift and swing of the whole icon. Moving the ice or a leg alone opens a gap.
- `picnic-table`: one rigid frame, only settles.
- `person-simple-tai-chi`: limbs are joined strokes, only the weight shifts.
- `path` (filled): a short stub of line stays on the end dot while the route redraws.
- `radical`, `pi`: parts are written right to left, because the line starts there.
- `presentation` (filled): tiny notches where the legs meet the board, visible only when enlarged.

## Tool faults

- `paperclip-horizontal: 0 jab -18,0 0-70`: the filled disc breaks into shards. The sheet calls part 0 "solid", though the clip is cut out of it. `check.mjs` gives 0 remarks.
- `projector-screen: 0,1 dip 58 @128,72 20-85 ; 3,4,5 slide 0,-65 20-85`: the middle of the filled screen belongs to no part, so it stays behind. The sheet does not say so, and `check.mjs` gives 0 remarks.
- `pencil-line: 0 draw 0-78` (filled): the baseline leaves slivers. `check.mjs` gives 0 remarks.
- `prohibit: 0 draw 0-48` (filled): drawing a part listed as absent hollows out the disc. `check.mjs` does catch this one.
