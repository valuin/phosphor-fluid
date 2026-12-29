# Pass 2, family `map` (99 icons)

| | Icons |
|---|---|
| Looked at (sheet, select, unselect, filled; outline for the ones in doubt) | 99 |
| Given a `pour` | 94 |
| No `pour`, on purpose | 5: house, house-simple, house-line, lockers, traffic-cone (nothing in the picture fills them; the default rise) |
| Clauses changed: new idea, or trimmed, merged, resized | 84 |
| Same clauses, other amounts | 5 |
| Same clauses and amounts, only times trimmed | 10 |

Compared by script with `before.txt`. The 84 include small trims, so it is not 84 new ideas.

## Checks (final file)

| Check | Result |
|---|---|
| `check.mjs` regular, bold, light, thin | 0 remarks in each |
| `interrupt-check.mjs` | 3,960 interruptions, 0 over 2% |
| `duotone-check.mjs` | 792 ends, 0 over 4% |
| `scan.mjs` (24 px) | 0 under 18, 0 over 150, outline and filled (before: 5 and 8 under, 6 and 1 over) |
| `specks.mjs` | 5 listed, none a tear: see Tool faults |

Bold was seen by eye for 18 icons (`bold-*.png`). Light and thin were only checked by the tools.

## Shared ideas

| Group | Idea | What tells the siblings apart |
|---|---|---|
| Side-on vehicles, aircraft, boats | dart the way they face, ink `through` the same way | bicycle and moped lift the front a little, motorcycle a lot, scooter pushes off twice, truck idles first, van brakes |
| Road vehicles from the front | pressed onto the wheels, ink from above with the weight | car flashes its lights, taxi its sign, police-car its beacon, bus kneels, jeep rocks both ways; car-simple steers instead |
| Trains from the front | come closer along the rails, ink from the foot of the track | train: lamps first; regional: from far away; simple: sways; tram: pantograph dips; subway: tunnel closes in round it |
| Pins | lifted, dropped, solid as they land | drops squash, round pins quiver; area ring shrinks; ground line shortens; plus swells |
| Aiming marks | close in on the middle, `in` | crosshairs start off target; gps turns; gps-fix locks its dot; slash is drawn |
| Flags | flutter from the pole, wet edge away from it | banner flies left, the rest right; checkered is waved |
| Bags | picked up by the handle, ink from the bottom | rolling: handle comes out, then it tips |
| Church, mosque, synagogue | rise once, quietly, at the same size | the cross, the dome, the two finials |

## Rewritten because they were wrong

| Icons | Was | Now |
|---|---|---|
| van, trolley-suitcase | moved left, faces right | right |
| steps | the only line erased itself (5% ink left) | climbs two steps, the second larger |
| globe, globe-simple | the filled globe spun 360 or 72 degrees | tips on its axis while the meridian turns |
| globe-simple-x | the x turned through a plus | swells, the globe shakes its head |
| map-pin-line, map-pin-simple-line | line and fill moved differently and parted | one drop for both |
| house-line | the doorway faded | the door opens on its hinge (outline) |
| train-regional | shrank to a third | comes from a little further away |
| trolley | tipped its empty bed | the box is set down, the trolley gives, then rolls |
| suitcase, suitcase-simple, map-pin-line, flag-checkered, gas-can | over 150 pixels at 24 px | smaller |
| air-traffic-control, church, hospital, lighthouse, road-horizon | under 18 pixels | the body answers, or more travel |

## Still weak

1. lighthouse: the lamp is one small stroke and there is no beam to move. Just over the lower limit.
2. swimming-pool: its filled drawing is almost the outline, so the fill is hardly seen.
3. lockers: different motion in outline and filled, because the vents are fused in the filled drawing.
4. house-line: the door opens only in outline; moving it in the filled drawing left scraps in the doorway.
5. engine: shaking is honest but plain, and the rising ink has only a loose cause.

## Tool faults

- `specks.mjs` lists parts that are only faded by `blink`: `headlights: 0,1,2,3 blink 90 0-30`, `police-car: 6 blink 90 0-36`. The gap that `path: 1 flow 1 0-70` makes, and the slash that `gps-slash: 4 draw 0-74` draws, are listed as broken pieces.
- `van: all slide 20,0 0-84` is listed too, but nothing is loose. The frames sit side by side with 20 units of padding (`P = 20` in `specks.mjs`); the van reaches 256, so 20 units plus the overshoot spill into the next frame. With `slide 4,0` the finding is gone. Any icon that reaches the edge and travels 20 or more can be listed wrongly.
- Not a fault but a trap: `on` a `turn` completes the ink at the end of the turn. For `gps` and `compass-rose` (turn 0-88) that was much too late, so they have written times.
