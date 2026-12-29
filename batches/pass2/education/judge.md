# Pass 2, judge: family `education` (19 icons)

Looked at every icon in `select`, `unselect`, `outline` and `filled`, and at the outline in bold, light and thin. Twelve icons were looked at again at 100 to 170 px with `../design/judge-img/zoom.mjs`.

| | Icons |
|---|---|
| Kept | 17 |
| Fixed | 2 |

## Checks after the fixes

| Check | Result |
|---|---|
| `check.mjs` regular, bold, light, thin | 0 remarks each |
| `interrupt-check.mjs` | 760 interruptions, 0 over 2% |
| `scan.mjs` | 0 too small, 0 too much, outline and filled |
| `duotone-check.mjs` | 152 ends, 0 over 4% |
| `specks.mjs` | 2 icons reported, down from 4. See "Still weak" |

## Fixes

| Icon | Fault | Now |
|---|---|---|
| bookmarks | The back bookmark tucked behind the front one before both dropped. Filled, the two merged into one shape with slivers along its edge (pinholes of 21 and 35 px) | Outline: the front one drops, the back one follows. Filled: both drop together, because the back one's tail is welded to the front one. The ink lands with the first drop |
| bookmarks-simple | Same merging (pinholes of 1 and 16 px) | The front one drops, the back one follows, in outline and filled alike |

## Still weak

- **chalkboard, chalkboard-simple** filled: the eraser is not a part of the filled drawing, so the whole board nudges 10 units left. The outline, where the eraser wipes and the ink follows it, is good.
- **chalkboard-teacher**: the filled teacher cannot move at all (fault 1 below), so the filled board nudges right while the outline stays put. A pale strip shows at the right edge for two frames.
- **books**: one leans, one straightens. Plain; no pour, on purpose.
- **student**: a pinhole of 7 px under the cap for one moment as it lifts (`specks`: `0.11 ... holes 7,1`). Not visible below about 150 px.
- **certificate**: three things at once (text is written, ribbon swings, the sheet drops). Within the limit, but busy.
- The `specks` report for **books** is the two books coming apart as one tilts: intended.

## Faults in the tools, with the line that shows each

1. **A cut-out that the sheet says moves on its own does not move.** `chalkboard-teacher: 0 tilt 22 @104,176 0-72 ; line 2 flow 1 8-88 ; fill 0 pop 24 0-72 ; pour right on 1` gives `chalkboard-teacher: filled version hardly moves (0.0, want 7+): add a "fill" clause`. The sheet says "solid 1,2; cut out, moves on its own 0".
2. **A welded part tears.** `bookmarks: 0 jab 0,22 0-72 ; 1 jab 0,22 12-86 ; pour down on 2` passes `check.mjs` with 0 remarks, but fragments of the back bookmark's tail break off when filled (`specks`: `0.26 ... holes 17 | 0.32 ... holes 44`). The sheet says "solid 0,1". The same line is clean for `bookmarks-simple`, whose back bookmark has no tail showing.
3. The reviser's fault stands: `chalkboard: 2 slide -48,0 0-80` moves nothing when filled, although the eraser is visible there as a cut-out (part 2 is reported absent).

## Would I ship it

Yes. Books turn at the spine, bookmarks drop, the ink follows the cause in each. The filled chalkboards are the weak spot and need the compiler, not the scores.

Images and trial lines are in `judge-img/`. `judge-img/education-before-judge.txt` is the file as I received it.
