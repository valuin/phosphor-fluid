# Pass 2, judge: family `weather` (62 icons)

Verdict: **ship after these fixes.** 59 kept, 3 fixed. Fill routes, mirrors and sibling states are sound; the three rejections are two small tears in the filled drawing and one outline that parted from its fill.

Every icon was rendered in `select`, `unselect`, `outline` and `filled` in regular (`judge-img/r-*.png`), and in `outline` in bold, light and thin (`judge-img/w-*.png`). 29 icons with parts that move against a neighbour were read again enlarged in filled (`judge-img/zf*.png`, `z*.png`).

## Checks (final file)

| Check | Result |
|---|---|
| `check.mjs` regular, bold, light, thin | 0 remarks in each |
| `interrupt-check.mjs` | 2,480 interruptions, 0 over 2% (largest 0.5%, snowflake) |
| `scan.mjs` at 24 px | 0 under 18, 0 over 150, outline and filled |
| `duotone-check.mjs` | 496 ends, 0 over 4% |
| `specks.mjs` filled | 7 listed, all false alarms: bird, cat, cow, dog, rabbit (eyes closing), cloud-rain and cloud-snow (blink) |
| `specks.mjs` outline | 10 listed, none loose: the seven above, rainbow, rainbow-cloud and wind (flow gaps) |
| Bold, light, thin by eye | all 62 in each weight: no part acts on the wrong stroke, nothing detaches |

## Fixes

| Icon | Was | Now | Reason |
|---|---|---|---|
| cloud-moon | `0 swing 12 @128,128 ; 1 slide 10,0` | `all slide 12,0 ; all dip -6 @128,216 ; line 0 swing 10 @128,128 24-92 ; pour right through on 1` | When filled, moon and cloud are one shape. The moon rocking against the cloud left both its ends on the cloud as stubs (`judge-img/z1.png`). The pair now drifts together and the cloud swells as `cloud` does; only the outline moon rocks, and it starts after the fill has passed it, so outline and fill never disagree. |
| cloud-sun | `4 slide 12,0` (cloud alone) | `all slide 12,0` | Same fusion: the cloud slid off the sun's ring and left the ring ends hanging, in outline as well (`judge-img/z3.png`, `z1.png`). Sun and cloud drift together; the rays still burst in turn and the fill still pours out of the sun. |
| snowflake | `line all slide 0,16 0-88` | `line all slide 0,16 34-92` | The outline fell 16 units while the filled tile stayed, so for a quarter of a second a black flake sat below a white one (`judge-img/z4.png`). The fall now begins as the tile closes at 40%. The flake cannot fall inside the tile instead: `all` does not move the tile, and the cut-out reaches the rim (`judge-img/z6.png`). |

One header sentence was added to `weather.txt` about the fused clouds.

## The groups I was asked to look at

- **cloud-\***: one cloud in all seven: it drifts right (8 to 18 units by how much else is in the picture) and fills `right through`, except where something falls from it (rain, snow, lightning: `down`, from the cloud) or shines behind it (sun: `out` of the sun). That is the guide's table in order, and it reads as one family side by side.
- **Sun and moon states**: sun swells and sun-dim shrinks with the same clauses and the same quarter turn; sun-horizon sinks and rises with the fill coming up from the horizon. Moon and moon-stars rise and rock the same way and fill across the crescent; the stars are the only difference.
- **Animals (bird, cat, cow, dog, rabbit)**: the blink reads as a blink in every weight. The eyes are shut for roughly 0.1 s inside a 0.3 s window, the head is already tilting when they close, and nose, stripes, ears or beak stay put, so the face never empties. In thin the dog's eyes are too small to leave a slit for two frames; that is what a blink is.
- **No `pour` (bird, bone, cat, cow, dog, rabbit, log, mountains, planet)**: the default rise is the best answer for each. Nothing in these pictures causes a fill. Bone and planet travel upward while the fill rises, so action and fill agree; the others stay on the ground the fill comes from. For planet I weighed `right through` as on `globe`, but the planet lifts, it does not turn, and a sideways fill would pull against it.
- **bone, planet**: kept. Both are a lift with a tilt, plain but true.

## Still weak

1. planet: a lift and a tilt; the ring cannot move alone when filled.
2. bone, log, mountains: one small event each.
3. snowflake: the outline now falls late; the tile arriving round a turning flake is still a busy quarter second.
4. cloud-moon when filled: a drift and a swell, the moon cannot rock.
5. fish: it blinks, and fish have no eyelids. Left, because it was there before and reads as alive.
6. rainbow in bold: for two frames the travelling gaps take nearly half the ink.

## Faults in compiler, player, tools, guide

- **Compiler / `sheet.mjs`: fused parts are listed as separate.** The sheet says `cloud-moon ... filled: solid 1; ink line 0` and `cloud-sun ... filled: solid 4; ink line 0,1,2,3,5`, but the moon's ends and the sun's ring are joined to the cloud. The lines that show the tear, in mode `filled`: `cloud-moon: 0 swing 12 @128,128 0-90 ; 1 slide 10,0 0-84` and `cloud-sun: 4 slide 12,0 0-84`.
- **`specks.mjs` does not see these tears**: a stub that stays connected adds no piece.
- **Guide and compiler: `all` leaves the tile behind.** In `snowflake: all slide 0,16 0-88 ; fill 0,1,2,3,4,5,6,7,8 turn 180 @128,128 0-88` the nine cut-outs slide inside a still disc. The guide's "The filled drawing" section should say that a tile cannot be moved.
- **Player: `flow` leaves a dot at the end of a stroke** while the gap passes it: `rainbow: line 2/1/0 flow -1 0-88` at 10 to 33% (`judge-img/z5.png`); `specks.mjs` counts it as a fourth piece.
- **`specks.mjs` false alarms**, as known: closing eyes (`dog: 5,6 dip 90 18-54`) and `cloud-rain: 0/1 blink 95 0-62`.
