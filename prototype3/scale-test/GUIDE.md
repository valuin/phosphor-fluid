# Writing a score

One line per icon: `name: clause ; clause`. A clause is `<parts> <move> <amount> [@pivot] [from-to]`.

- Parts: numbers from the sheet. `all` = whole icon. `0,4` = together. `1/2/3` = one after another.
- Pivot: `x,y` in the 256 grid, or `top bottom left right mid` of those parts (default `mid`). Hinges must sit where the drawing is hinged.
- Time: percent of the performance, default `0-100`. Overlap clauses so one thing causes the next.
- Everything returns to where it began.

| Move | Amount | Reads as |
|---|---|---|
| swing | degrees | rings, wags, wobbles to rest |
| tilt | degrees | opens, holds, closes |
| strike | degrees | winds up, chops, returns |
| turn | degrees, multiple of 90 the drawing repeats at | rolls, spins |
| lean | degrees | bends in wind, foot fixed (put pivot at the foot) |
| slide | dx,dy | moves, holds, returns |
| jab | dx,dy | winds up, darts, returns |
| shake | dx,dy | rattles |
| stretch | dx,dy | grows along that direction |
| pop | percent | swells |
| dip | percent | flattens vertically toward the pivot |
| squash | percent | lands, weight goes down |
| pinch | percent | narrows sideways |
| blink | percent | dims |
| draw | none | line erases, then redraws |

Ask first: what does this object DO in life, which part does it, and what does the rest feel? Keep still parts still. A shared recipe across unrelated icons is a failure. One-part icons still get a specific idea (heart: two beats; cactus: leans from the ground). Logos: one restrained idea, never distort the mark. Typical sizes: tilt 8 to 40, slide 8 to 34, pop 7 to 45, squash 5 to 9.

Examples:
    lock: 2 tilt 26 @160,88 0-65 ; 2 slide 0,-16 0-65 ; 0,1 squash 7 @128,216 45-95 ; 1 dip 50 45-90
    scissors: 0,4 tilt -24 @136,128 0-55 ; 1,2,3 tilt 24 @136,128 0-55 ; 0,4 tilt -24 @136,128 45-100 ; 1,2,3 tilt 24 @136,128 45-100
    bell: all swing 16 @128,32 ; 0 shake 15,0 8-100
