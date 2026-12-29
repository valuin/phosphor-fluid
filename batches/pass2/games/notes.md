# Pass 2, family `games` (73 icons)

| | Icons |
|---|---|
| Looked at (select, unselect, filled, outline, 24 px) | 73 |
| Given a `pour` | 64 |
| No `pour`, on purpose | 9, listed below |
| Motion rewritten (parts, moves or order) | 56 |
| Same motion, sizes and times trimmed | 14: baseball-helmet, boxing-glove, diamond, football-helmet, hockey, horse, lego-smiley, person-simple-ski, pinwheel, scroll, spade, treasure-chest, tree-palm, virtual-reality |
| Motion kept as it was | 3: alien, bomb, skull |

## Checks on the final file

| Check | Result | Before |
|---|---|---|
| `check.mjs` regular, bold, light, thin | 0 remarks in each | |
| `interrupt-check.mjs` | 2,920 interruptions, 0 over 2% | 188 over 2% |
| `scan.mjs` at 24 px, outline | 0 under 18, 1 over 150 (pinwheel 168) | 0 under, 19 over |
| `scan.mjs` at 24 px, filled | 0 under 18, 1 over 150 (pinwheel 157) | 2 under, 12 over |
| `duotone-check.mjs` | 584 ends, 0 over 4% | |
| `specks.mjs` filled and outline | 17 rows listed, all looked at, see "Still weak" | |

Seen by eye in regular: all 73 in select, unselect, outline, filled and at 24 px (`v1.png` to `v6.png`, changed ones again in `r1.png`). Bold, light and thin: only the checker.

**The one exception to the size limit: pinwheel.** Its four blades are not the same shape, so only a full turn ends on the official drawing. `pinwheel: 0,1,2,3 turn 180 @120,120 0-88` gives 9 interrupt jumps of 3%, `turn 90` gives 44%. A pinwheel that does not turn is not a pinwheel, so it keeps `turn 360` at 168 / 157 px.

## Shared ideas

| Group | Idea | What tells the siblings apart |
|---|---|---|
| Balls (10) | Each does its sport, and the ink goes the way the ball goes. Travel is always written before the turn | Thrown up-right (baseball, football, golf), bounced down (basketball), rolled right (boules, bowling-ball), tossed up (soccer, tennis, volleyball, beach-ball) |
| Dice one to six | One toss for all six: up 10, tilt 16, then the pips swell in turn | Number of pips, and a smaller swell the more there are: 56, 46, 40, 32, 30, 26 |
| Hearts (5) | A small beat, then a large one, and the ink lands on the large one. The broken two swell, shudder and sink, ink `down` | Whole, straight, half, broken |
| Crowns (3), medal, lego | Set down from above: `jab` down, ink `down` on the landing, then one small answer | Jewels swell in turn, the cross tips, the plain crown sways, the ribbon swings |
| Masks | Opposites: happy rises and the mouth curls, sad sinks and the mouth curls the other way | Direction |
| Cards (club, spade, diamond) | One gesture each, no fading | Club sways on its stem, spade thrusts up, diamond turns a quarter |
| Cloth (ghost, parachute) | A drift with a sway, and a `wet` edge to the ink | Up for the ghost, down for the parachute |
| Helmets | Put on and shaken into place, no pour: nothing in the picture pours | Down for baseball, forward for football |

## No pour, on purpose (9)

baseball-helmet, club, football-helmet, game-controller, google-cardboard-logo, horse, joystick, lego-smiley, skull.

In each the motion is a sway, a nod or a button press inside a still body. No moment and no direction belongs to the ink, so the standard rise from below is used.

## Rewritten motions

| Icons | Now | Why |
|---|---|---|
| baseball, boules, bowling-ball, football, golf | travel written first, then the turn; travel of 12 to 22 | `turn` stood before the `jab` or `slide`; travel of 24 to 57 left the box |
| basketball | one bounce down with a squash, only the seams turn | 4 clauses, whole ball turned, 22 px each way |
| beach-ball, volleyball | drift up with a part turn (16 and 40 degrees) | full turn plus 26 to 29 px, over 150 px changed |
| soccer-ball, tennis-ball | toss up 10 and 14, seams turn, tennis squashes on landing | 30 px toss, turn first |
| dice-one to dice-six | see shared ideas | six different turns (90, -90, 180, -180) before a 24 to 34 px slide, 151 to 169 px changed |
| heart, heart-straight | small beat then large, ink `out` on the large | large beat first, so the fill landed on the weak one |
| heart-half | same beat, the dashes swell in turn | dashes faded; line and fill had different clauses |
| heart-break, heart-straight-break | one story for both: swell, shudder, sink | they tilted opposite ways for no reason |
| crown, crown-cross, crown-simple | all three are set down | one rose 21, one fell 18, one tilted and rose 22 |
| medal | set down, the ribbon swings | rose 13 |
| medal-military | one swing of 16 in both looks | outline swung 31 while the filled one swung 16 |
| lego | lifted, then pressed down hard | extra tilt, lift of 24 |
| mask-happy, mask-sad | exact opposites | different sizes (58 against 70), a tilt on one only |
| castle-turret | the gate closes the same in both looks, then the tower lands | gate went 58 in outline and -32 in filled; a shake for no reason |
| checkerboard | nudged across and swells | half turn of a square board |
| club | sways once on its stem | collapsed to a line (`pinch 88`) and slid |
| confetti | the popper recoils, the pieces burst, three flutter in turn | 7 clauses, one piece turned a full turn |
| court-basketball | centre line is drawn, the circles swell, the court answers | one long draw of everything, ending at 100 |
| cricket | the bat strikes, the ball flies; ball written before the strike | 4 clauses, ball slid back first |
| cube-focus | corners close in as in user-focus, the cube answers | four separate slides |
| disco-ball | the ball sways on its cord, sparkles swell in turn; ink `out` on the sparkle | sparkles (plus shapes) turned through an x; outline and filled moved differently |
| drone | rotors pulse in turn, then it lifts and tips | rotors faded twice; lift of 22 |
| finn-the-human | blinks, lifts, tips | extra squash, lift of 18 |
| flying-saucer | lifts, the dome tips, the beams reach down in turn; ink `down` on the beams | beams faded as well; lift of 22 |
| game-controller | the pad rocks, a button is pressed, the controller sways | shook sideways, ended at 100 |
| ghost | floats up 14 leaning, blinks; ink `up wet` | 21 px, lean had no times |
| google-cardboard-logo | the lenses swell in turn, the whole lifts a little | filled peak was under 18 |
| joystick | one swing of the stick, one press of the button | two of each |
| parachute | drifts down with a sway; ink `down wet` | went up 16 and then down 14 |
| person-simple-snowboard | crouch, jump, tip | second squash, jump of 18 |
| ping-pong | one stroke of 18 | stroke of 32 plus a jab |
| poker-chip | lifts and turns a quarter as a whole | half turn; edge marks doubled in the filled look when turned alone |
| puzzle-piece | tips, then clicks in; travel written first | `tilt` before `jab`, extra swell |
| racquet | steps in, swings 10, the strings ring | `strike` 20 before the `jab` |
| ranking | bars rise in turn in both looks, the star swells; ink `up` | outline and filled had separate clauses |
| spiral | winds 60 degrees and tightens; ink `out` from the middle | full turn was 174 px |
| strategy | the route is drawn, its arrow head swells, the marks swell in two groups | 5 clauses |
| sword | one cut of 16 with a swell from the hilt | cut of 40 with no times; `1 draw` split the filled sword in two |
| target | the arrow strikes, the rings answer inward; ink `in` | arrow also swung, 4 clauses |
| trophy | lifted 14 and swayed | handles swung on their own and lift was 20 |

Trimmed only: travel of 19 to 27 px cut to 12 to 16 (boxing-glove, baseball-helmet, spade, treasure-chest, person-simple-ski), strikes and tilts cut by about a fifth (hockey, horse, football-helmet), end times pulled in from 92-100 to under 92 (diamond, pinwheel, scroll, tree-palm, virtual-reality), one of four clauses dropped (lego-smiley).

## Still weak

| Icon | Why |
|---|---|
| pinwheel | 168 / 157 px at 24 px, over the limit, see the exception above. A pinhole (33 to 39 px) opens at the hub for one frame |
| checkerboard | A plain nudge and swell. A board has no act of its own once the half turn is gone |
| disco-ball | The ball's own spin (the meridian narrowing) shows in outline only. In the filled look it left hairlines, so there it only sways |
| medal-military | One swing, 20 / 19 px, just over the floor |
| club | Sways and nothing else; the quietest card |
| basketball | 133 / 146 px, near the top. The filled seams show a 2 px speck for one frame |
| racquet | In the filled look the strings part from the frame for one frame at 256 px (`specks.mjs`: pieces 2 at 0.47). Not visible at 60 or 24 px (`z2.png`) |
| strategy | Low in filled (24 / 20 px). `specks.mjs` lists it because the route is drawn in pieces, which is intended |
| tennis-ball | 2 px speck in the filled look for one frame |
| alien, finn-the-human, ghost, horse, lego-smiley, castle-turret | Listed by `specks.mjs` only because a blinking eye or a closing gate is a small island or hole. Intended |

Also high but inside the limit: boules 135 / 138, boxing-glove 139 / 99, volleyball 137 / 120. Low but inside: bomb 21 / 21.

## Tool and guide faults

For scale: `check.mjs` on the file as received (`before.txt`) gave 1 remark in regular, `club: outline nearly disappears on the way (17% of its ink left, want 40% or more)`. Everything in points 3 and 5, and the 19 icons over 150 px, passed it.

1. **`check.mjs` does not see tears in fused filled parts.** These lines gave 0 remarks but tore or doubled in the filled look:
   - `poker-chip: all slide 0,-10 0-60 ; 2,3,4,5,6,7,8,9 turn 90 @128,128 0-76` doubles the edge marks.
   - `disco-ball: 2 pinch 80 @112,152 0-80 ; 0,1,2,3 swing 7 @112,16 0-90 ; 6,7/4,5 pop 34 10-90` leaves hairlines on the ball.
   - `drone: all slide 0,-14 14-84 ; all tilt -7 @128,128 22-80 ; 4/5/6/7 turn 360 @181,75/181,181/75,181/75,75 0-84` swings the arms with the rotor arcs.
   - `sword: all strike 16 @62,194 0-76 ; 1 draw 30-88` splits the sword: part 1 is the blade's body, not a detail.
2. **Guide, on `turn`: "a multiple of 90 at which the part looks the same".** Nothing tells the writer when a part does not look the same. `pinwheel: 0,1,2,3 turn 180 @120,120 0-88` passes `check.mjs` and fails `interrupt-check.mjs` at 3%; `turn 90` fails at 44.4%. Only 360 is clean, and 360 breaks the 150 px limit.
3. **`check.mjs` does not flag a `turn` written before a `slide` or `jab` on the same part.** As received: `bowling-ball: all turn 360 @128,128 0-96 ; all jab 29,0 0-90`, and the same in baseball, basketball, boules, checkerboard, dice-one to dice-six, football, poker-chip, soccer-ball, volleyball. All fixed here. A search of every file in `src/scores/` for the same part list finds none left.
4. **The scan gives no hint for partial turns.** `spiral: all swing 20 @136,136 0-90` scans at 30 / 28 px, `spiral: 0 turn 360 @136,136 0-100` at 155 / 166. The peak of a turn comes at the half turn, not at the end, and the guide does not say so.
5. **No check for a clause with no times or one ending at 100.** As received: `sword: all strike 40 @62,194`, `ghost: ... all lean -9 @128,112`, `tree-palm: all lean 8 @128,224`, `soccer-ball: all turn 360 @128,128`. The brief asks for stillness by about 90%; I trimmed these by hand.

## Same fault in other families (not mine, left untouched)

A plus that turns a quarter turn, passing through an x: `finance.txt` plus, plus-circle, plus-minus, plus-square; `communication.txt` phone-plus; `media.txt` camera-plus; `security.txt` shield-plus; `system.txt` battery-plus, battery-plus-vertical; `time.txt` calendar-plus. The reverse: `communication.txt` phone-x; `system.txt` bluetooth-x, cell-signal-x, cloud-x, network-x, wifi-x. In this family disco-ball's sparkles are fixed.

## Files in this folder

| File | What |
|---|---|
| `before.txt`, `scan-before.json` | games.txt as received and its scan |
| `sel-1.png` to `sel-3.png`, `un-1.png` to `un-3.png` | final strips, select and unselect |
| `v1.png` to `v6.png`, `r1.png` | viewer sheets: select, unselect, outline, filled, 24 px |
| `z1.png`, `z2.png` | close looks (fused parts; racquet strings) |
| `sheet-1.png` to `sheet-3.png` (+ `.txt`) | first-look sheets |
| `scan.json`, `names.txt` | final scan numbers, icon list |
