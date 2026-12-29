# Pass 2, judge: family `map` (99 icons)

Verdict: **ship after these fixes.** 92 kept, 7 fixed. The revision is strong; what I rejected were three tears in the filled drawing, one outline and fill that parted, and three siblings that told another story than their family.

Every icon was rendered in `select`, `unselect`, `outline` and `filled` in regular (`judge-img/r-*.png`), and in `outline` in bold, light and thin (`judge-img/w-*.png`). About 60 icons were read again enlarged (`judge-img/z*.png`, `f*.png`, `zf*.png`), all with parts that move against a neighbour in the filled drawing.

## Checks (final file)

| Check | Result |
|---|---|
| `check.mjs` regular, bold, light, thin | 0 remarks in each |
| `interrupt-check.mjs` | 3,960 interruptions, 0 over 2% (largest 0.4%, compass-rose) |
| `scan.mjs` at 24 px | 0 under 18, 0 over 150, outline and filled |
| `duotone-check.mjs` | 792 ends, 0 over 4% |
| `specks.mjs` filled | 5 listed, all false alarms: gps-slash (draw), headlights and police-car (blink), path (flow), van (slides 20) |
| `specks.mjs` outline | 10 listed, none loose: the five above, car and traffic-signal (blink), road-horizon (dashes travel), map-pin-line and map-pin-simple-line (the pin is meant to leave the ground in outline) |
| Bold, light, thin by eye | all 99 in each weight: no part acts on the wrong stroke, nothing detaches |

## Fixes

| Icon | Was | Now | Reason |
|---|---|---|---|
| map-pin-line | `1,2 slide 0,-20` for outline and filled | outline lifts as before; `fill 1,2 dip -10 @128,232` | In the filled drawing the pin and the ground line are one shape. Lifting the pin tore it: the tip stayed on the line as a stub and the pin kept a notched end (`judge-img/z4.png`). The filled pin now stretches up from its tip by the same 20 units at the top, so the two drawings still agree where the fill enters. |
| map-pin-simple-line | `0,1 slide 0,-21` for both | outline lifts; `fill 0 slide 0,-21 ; fill 1 dip -24 @128,216` | Same tear: a nub of the stem stayed on the line. Filled: the head rises 21 and the stem lengthens from its foot by the same amount (`slide` and `dip` share one clock), so nothing parts. Four fill clauses instead of three; the two new ones are a single motion. |
| signpost | `0 jab 18,0` (board only) | `all jab 16,0` | The pole ends are fused to the board when filled, so the board carried two stubs 18 units away from the pole (`judge-img/z5.png`). Board and post now dart together; the board still rocks on its nail. |
| subway | `line 1..6 pop 18 ; fill all pop 9` | `all pop 9 ; line 1..6 pop 8` (bold line likewise) | Outline and fill parted: the filled tunnel grew, the outlined tunnel did not, so a pale arch appeared outside the black one as the fill came in (`judge-img/z1.png`). Both tunnels now grow 9%, the outlined train a further 8%. |
| car-simple | `all slide 14,0 ; all tilt -6 ; pour right through` | `all squash 7 @128,208 ; all tilt -4 @128,208 ; pour down on 1` | A car seen from the front slid sideways and filled from the left, while car, taxi, police-car, bus and jeep are pressed onto their wheels and fill from above. One object, one story: it now dips and rolls a little. |
| train-regional | `all pop -18` then `all pop 13` | `3 pinch -34 @128,88 0-52 ; all pop 13 @128,216 6-88` | It shrank for the first half second, which says "leaves" before "arrives", and 18% is over the daily limit. It now only comes closer; its light bar widens first, as the lamps do on `train`. |
| train-simple | lamps, then `all swing 6` | lamps, then `all pop 12 @128,216`, `pour up on 2` | Same object as `train` but it swayed instead of coming closer. |

Two header sentences were added to `map.txt` about the fused pins and signpost, so the next editor does not undo this.

## The groups I was asked to look at

- **map-pin\***: one verb in all seven: lifted, dropped, solid on landing (`pour down`, ending at 54 to 56% when the slide ends). Drops squash, round pins quiver, the plus and the dot swell on impact, the area ring and ground line shrink while the pin is up. Lift sizes differ a little (20 to 24) with the size of the pin; left alone. Only the two `-line` icons tore and are fixed.
- **Vehicles**: side views all dart the way they face and fill `right through` on the dart. Weight reads: bicycle lifts its front 9 degrees, motorcycle 17, moped 7 after a shake, scooter pushes off twice, car-profile squats then noses down, truck idles and squats 4, van brakes onto its nose. Front views are now all pressed onto the wheels. Rail: train, train-simple, train-regional and subway come closer; tram keeps its sway and pantograph, which is its own character.
- **lighthouse**: kept. I tried `pour out @128,100` from the lamp; the round edge reads as a black ball inside a straight-sided tower (`judge-img/z8.png`), the reviser's `down` from the lantern is tidier (`judge-img/z9.png`).
- **swimming-pool**: kept. The filled drawing is the outline, so no route can show; the two water lines moving against each other are right.
- **lockers**: kept. Doors open in outline, the gap between them widens in filled; for about 0.1 s the outline vents and the filled vents differ in width as the fill passes. Not worth a different idea.
- **No `pour` (house, house-line, house-simple, lockers, traffic-cone)**: the default rise is the best answer for each. The houses hop and land as the rise ends at 58%; the cone tips on its base while the fill comes up from that base; lockers have hinges on both sides, and the only route that closes on the middle (`in`) has a round edge that the picture does not have.

## Still weak

1. lighthouse: the lamp is one short stroke; the widening gallery is there to pass the 24 px limit, not because a gallery widens.
2. swimming-pool: nothing to see in the fill.
3. hospital: three clauses where the guide asks medical icons for one; the building lifts 8 units only to pass the size limit.
4. trolley: in outline the empty trolley gives although nothing lands on it; the reason only exists when it is filled.
5. signpost: the post now moves with the board. Cleaner when filled, a little less true than a board alone.
6. car in bold: Phosphor's bold car has no headlights, so it only dips.

## Faults in compiler, player, tools, guide

- **Compiler / `sheet.mjs`: fused parts are listed as separate.** The sheet says `map-pin-line ... filled: solid 2; ink line 0; cut out 1` and `map-pin-simple-line ... filled: solid 0; ink line 1,2`, but the filled drawing is one path (`tools/peek.mjs`: `map-pin-simple-line sii  0ink by[2,0,1]`). The line that shows the tear: `map-pin-line: 1,2 slide 0,-20 0-56 ; 0 pinch 45 @128,232 0-62 ; 1 pop 24 44-90 ; pour down 22-56`, mode `filled`, 10 to 35%. Also `signpost: 0 jab 18,0 0-78`. The sheet should mark such parts "fused to N".
- **`specks.mjs` does not see these tears.** A stub that stays connected adds no piece, so the two pins and the signpost passed ("5 listed, none a tear" was true of the list, not of the family).
- **`specks.mjs` false alarms**, as known: `headlights: 0,1,2,3 blink 90 0-30`, `police-car: 6 blink 90 0-36`, `gps-slash: 4 draw 0-74`, `path: 1 flow 1 0-70`, `van: all slide 20,0 0-84`.
- **`strip.mjs` draws an empty picture and says nothing when no name matches.** `node tools/strip.mjs out.png select file.txt --fine "car-simple subway"` (one quoted argument) writes a 1240 x 10 blank PNG with exit 0.
- **Guide**: "at most three clauses each for line and fill" has no room for a part that must stay joined to a fused neighbour (head slides, stem stretches). Worth one sentence.
