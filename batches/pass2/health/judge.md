# Pass 2, judge: family `health` (27 icons)

Looked at every icon in `select`, `unselect`, `outline` and `filled`, and at the outline in bold, light and thin. Ten icons were looked at again at 110 to 120 px with `../design/judge-img/zoom.mjs`.

| | Icons |
|---|---|
| Kept | 23 |
| Fixed | 4 |

## Checks after the fixes

| Check | Result |
|---|---|
| `check.mjs` regular, bold, light, thin | 0 remarks each |
| `interrupt-check.mjs` | 1,080 interruptions, 0 over 2% |
| `scan.mjs` | 0 too small, 0 too much, outline and filled |
| `duotone-check.mjs` | 216 ends, 0 over 4% |
| `specks.mjs` | 0 icons with specks (was 2: heartbeat, microscope) |

## Fixes

| Icon | Fault | Now |
|---|---|---|
| asclepius | Filled: a hairline stayed behind to the right of the upper coil while the snake turned | The filled drawing turns as one piece about the staff (`fill all pinch 24`). The outline is unchanged |
| bandaids | Filled: turning one strip alone tore the crossing open, with white wedges round the pad | Outline: one strip turns as before, sooner. Filled: the whole cross turns a little, then both press. The ink arrives after the strip is back, so the two never show apart. `bandaids@bold` got the new times |
| heartbeat | Filled: ragged bites and 1 px seams at the left edge of the heart, where the trace leaves it, because the trace was erased and redrawn and the two parts were scaled separately | The trace is drawn in the outline only. The heart beats twice as one piece (`all pop`), small then large, and the ink lands on the large beat |
| microscope | Filled: the tube came down onto the stage and merged with it (pinholes of 1 to 3 px) | The tube darts down 12, which leaves a gap. The stage slides further so the filled icon still reads at 24 px (it fell to 15 pixels with the shorter travel alone) |

## Asked about

- **tooth**: no pinholes found when filled, by eye at 110 px or by `specks.mjs`. Kept.
- **heartbeat, microscope**: pinholes confirmed and removed, as above.

## Still weak

- **tooth**: the mark swells and the tooth rocks. Little to say; no pour, on purpose.
- **toilet**: the flush is a small sideways shake.
- **pill**: one swing of the whole.
- **bandaids** filled: the strips cannot move separately, so the cross only turns slightly and presses.
- **bed**: the ink runs left, toward the pillow. Nothing in the picture strongly causes that.

## Faults in the tools, with the line that shows each

1. **Welded parts tear and nothing reports it.** Both give 0 remarks from `check.mjs` and nothing from `specks.mjs`:
   - `bandaids: 0,2,3 tilt -24 @128,128 0-78 ; all pop -8 @128,128 30-86 ; pour down-right on 1` (sheet: "solid 0,2,3; ink line 1"). The crossing tears open when filled.
   - `asclepius: 1,2,3 pinch 30 @128,128 0-86 ; pour up on 1` (sheet: "solid 1,2,3; ink line 0"). A hairline is left beside the snake.
2. **Naming every part is not the same as `all`.** `heartbeat: 0 draw 0-75 ; 0,1 pop 6 @128,128 0-42 ; 0,1 pop 12 @128,128 32-84 ; pour out @128,128 on 3` gives `specks.mjs`: `heartbeat filled | 0.26 pieces 1 (still 1) ink  holes 1,1,1,1,1,1`. With `all pop` in place of `0,1 pop` it reports nothing. Parts 0 and 1 are all the parts there are.
3. **`scan.mjs` prints a value equal to its limit as a failure**: `too small to see at 24 px (under 18), filled: 1 of 1 | microscope 18` for `microscope: 2 jab 0,12 0-74 ; 1 slide -30,0 6-80 ; pour down on 1`.

## Would I ship it

Yes. Medical signs move once and firmly, hearts land their ink on the large beat, and nothing tears.

Images and trial lines are in `judge-img/`. `judge-img/health-before-judge.txt` is the file as I received it.
