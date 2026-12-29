# Batch 06 review

123 icons, outline and filled judged separately.

| Drawing | Kept | Rewritten |
| --- | --- | --- |
| Outline | 117 | 6 |
| Filled | 99 | 24 |

The `grains-slash@bold` override is gone, because the new shared line fits both weights. `tools/check.mjs` ends with 0 remarks in regular and in bold.

## Rewritten

| Icon | Drawing | Reason |
| --- | --- | --- |
| folder | both | Whole folder squashed like rubber. The front now drops and the tab stays joined to it |
| folder-simple | both | Plain tilt of the whole icon. The front now leans open |
| funnel | both | Hard funnel squeezed like rubber. It now sifts, then drops |
| google-cardboard-logo | both | Plain pop of the whole mark. The lenses now focus one after the other |
| grains-slash | both | Outline change too faint, filled tilted as one piece. The slash now draws itself |
| folder-simple-user | both | Outline lift too faint. In the filled drawing the folder moved instead of the user |
| floppy-disk | filled | Shutter now opens, as in the outline |
| folder-lock | filled | Whole folder shook. Only the padlock drops and rattles |
| folder-simple-lock | filled | Whole folder jolted. Only the padlock lifts and clamps |
| folder-simple-star | filled | The folder moved instead of the star. The star now moves cleanly, as in the outline |
| folder-user | filled | The folder moved instead of the user. The head now ducks |
| function | filled | Whole symbol leaned. It is now written, as in the outline |
| gauge | filled | Whole dial tilted. The needle now sweeps |
| gender-female | filled | Whole symbol squashed. Only the cross moves |
| gender-intersex | filled | Whole symbol tilted. The arrow, then the cross, moves |
| gender-neuter | filled | Only slid. The stem now shortens too |
| gender-nonbinary | filled | Whole symbol tilted. The star now turns |
| gif | filled | Whole tile flipped. The letters now take turns |
| gift | filled | Whole box hopped. The bow dips and the lid lifts |
| gps-slash | filled | Whole icon tilted. The slash draws and the ticks fade |
| grid-four | filled | Grid spun. The dividers now slide |
| grid-nine | filled | Grid spun. It now resizes in width, then height |
| hand-deposit | filled | Arrow now moves against the card |
| hand-withdraw | filled | Arrow now moves against the card |

## Still weak

| Icon | What stops it |
| --- | --- |
| garage (filled) | The panes do not move, so the door cannot roll up. Still a zoom |
| four-k (filled) | Only the K moves on its own. The 4 stays, so the whole tile still pops |
| graphics-card (filled) | Turning the fan bars leaves the original bars behind. The card still seats into its slot |
| gradient (filled) | Rows 0 to 4 are absent, and moving the others leaves scraps. The rows still compress together |
| folder-open, folders (filled) | Moving one folder leaves flecks at the corners. Both still move as one piece |
| globe (filled) | Pinching the meridian leaves a second one behind. It still rolls |
| flask (filled) | Liquid that sloshes pokes through the glass. It follows the vessel |
| flame (filled) | Dipping the inner flame leaves an arch above it. The whole flame dips |
| flag-banner-fold, hand-grabbing (filled) | Moving the outline's parts leaves a sliver or thins the fingers. Both keep their own line |
| flow-arrow (filled) | The gap takes a bite out of the dot as it leaves |
| gender-nonbinary (filled) | Small notches at the centre of the star when enlarged |
| floppy-disk-back | The hub narrows twice, which can read as a blink. Sliding the filled shutter leaves a white strip |
| globe-stand | The ball has no mark that could show a spin |

## Tool faults

Each line below shows the fault in the filled drawing.

- garage: `2 slide 0,-34 0-90` moves nothing, although the sheet says part 2 is "cut out, moves on its own".
- four-k: `5/2,3,4 pop 22 0-89` moves only the K. The sheet calls part 5, the digit 4, an "ink line", but it is cut out of the tile.
- graphics-card: `5 turn 360 @176,120 6-100 ; 7 turn 360 @80,120 0-95` leaves the original bars in place.
- gradient: `5,8 slide 0,14 0-90` splits the bottom row and leaves scraps.
- globe: `1 pinch 69 @128,128 0-82` leaves the original meridian in place.
- folder-simple-user: `0,1 slide 0,-16 0-72` leaves the foot of the user behind.
