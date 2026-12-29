# security: judge

45 icons judged in `select`, `unselect`, `outline` and `filled`, with close-ups of the doubtful ones. **40 kept, 5 fixed** (plus the `@bold` line of one of them).

Checks after the fixes: 0 remarks in regular, bold, light and thin. Interrupt check: 1,800 interruptions, 0 over 2%. Size at 24 px: nothing over 150; under 18 only exclamation-mark outline, 13, kept as the reviser explains (the whole mark is about 21 pixels).

Images are in `judge-img/`: `select-*`, `unselect-*`, `outline-*`, `filled-*` (whole family, before the fixes), `fine-locks-*` and `z-*` (close-ups), `after-*` (fixed icons, also bold and thin). `before-judge.txt` is the file as the reviser left it.

## Fixes

| Icon | Was | Now | Why |
|---|---|---|---|
| lock | `2 tilt 26 @160,88 0-60 ; 2 slide 0,-14 0-60 ; ...` | `2 tilt -26 @88,88 0-60 ; all squash 6 @128,216 46-92 ; pour down 26-60` | The shackle opened on its right leg. The open locks draw the right end free and keep the left leg seated at 88,88, so the closed lock and the open lock told different stories. The slide also came after the tilt and ran in the tilted frame. |
| lock-simple | `1 slide 0,-14 0-60 ; ...` | `1 tilt -26 @88,88 0-60 ; ...` | Same object as lock with another verb: it lifted straight, 1.3 px at 24 px, with both legs leaving the body. Now the same swing. |
| lock-key | `... ; 3 slide 0,-14 0-60 ; ...` | `0,1 tilt 30 @128,140 0-60 ; 3 tilt -26 @88,88 0-60 ; ...` | Same. The key still turns the locking way. |
| lock-laminated, `@bold` | `4 slide 0,-14 0-60 ; ...` (`3` in bold) | `4 tilt -26 @88,88 0-60 ; 0/1/2 slide 0,6 30-88 ; ...` (`3`, `0/1` in bold) | Same. The plates still settle as it shuts. |
| exclamation-mark | `... ; pour down 0-36` | `... ; pour right 0-36` | The dark band above the stroke drew a clear T for three frames of twenty. From the left there is no letter, it is the guide's route for a symbol on a tile, and it matches question-mark. Motion unchanged. |

## Open against closed locks

All eight locks now use one verb on one joint: the shackle turns on its left leg.

- Closed (lock, -simple, -key, -laminated): it swings up 26 degrees, drops, the body takes the click (`squash 6`), and the fill comes down and lands as it shuts (`pour down 26-60`).
- Open (the four `-open`): it swings 22 degrees wider and comes back, and the fill goes up with the swing (`pour up on 1`).

The four open ones are unchanged. Times differ a little between the two groups (0-60 against 0-66, squash 6 against 5); I left that, because the closed ones need the click to land with the fill.

## Still weak

- The closed locks in the filled look: the lifted leg carries a wedge of the body (player fault below). One leg now, two before.
- exclamation-mark: 13 px in outline at 24 px.
- password: the outline stars are larger than the stars on the tile, so black and white stars overlap for about three frames around 30% to 40%. A faster fill (`0-30`) did not help.
- question-mark: the tile tilts with the mark (`all tilt 8`). In keeping with exclamation-mark, whose tile jabs, but a container that tips.
- shield-check, seal-check: the check is gone for a moment before it is written.
- radioactive: 132 px in outline, near the limit.
- biohazard, fingerprint-simple, detective: as in the reviser's notes.

## Faults in the player, compiler or guide

- **Player, a line welded to a solid takes a wedge of the solid along when it lifts** (`src/player.js:57`, `LIFT = 26, PIECE = 30`, and the masks at `:75`). Old line `lock-simple: 1 slide 0,-14 0-60 ; all squash 6 @128,216 46-92` shows flared feet on both legs in the filled look (`judge-img/z-lock-filled-before.png`). New line `lock: 2 tilt -26 @88,88 0-60 ; all squash 6 @128,216 46-92` shows one on the free leg (`judge-img/z-lock-filled.png`). It cannot be avoided in the scores.
- **Guide, line 129.** The example `lock: 2 tilt 26 @160,88 0-65 ; 2 slide 0,-16 0-65 ; 0,1 squash 7 @128,216 45-95 ; 1 dip 50 45-90` hinges the shackle on the leg that `lock-open` draws free, puts the slide after the tilt, and has four clauses although line 112 asks for one firm or quiet clause on locks.
- **Guide.** It does not say that the order of clauses on one part matters. `question: 1 tilt 18 @128,144 0-70 ; 1 slide 0,-12 0-70` and `detective: 0,4 tilt -8 @128,120 0-80 ; 0,4 slide 0,-10 0-80` slide after the tilt, in the tilted frame. The drift is under 4 units, so both are left as they are.
- The three faults in the reviser's notes (seal-percent, wall, warning-diamond) were not checked again.

Judged from still frames in Chromium. Speed and bounce were not watched live.
