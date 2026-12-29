# Writing scores

One line per icon says how it performs: `name: clause ; clause ; clause`

A clause is `[line|fill] <parts> <move> [amount] [@pivot] [from-to]`.

- **line / fill** (optional): the clause applies only to the outline, or only to the filled drawing. Leave it out for both.
- **Parts**: numbers from the sheet. `all` = the whole icon. `0,4` = together. `1/2/3` = one after another.
- **Pivot**: `x,y` in the 256 grid, or `top bottom left right mid` of those parts (default `mid`). A hinge sits where the drawing is hinged.
- **Time**: percent of the performance, default `0-100`. It lasts 0.9 s.
- Everything returns to where it began. Positive x is right, positive y is down, positive degrees are clockwise.

| Move | Amount | Reads as |
|---|---|---|
| swing | degrees | rings, wags, wobbles to rest |
| tilt | degrees | opens, holds, closes |
| strike | degrees | winds up, chops, returns |
| turn | multiple of 90 at which the part looks the same (usually 360) | rolls, spins |
| lean | degrees | bends in wind; put the pivot at the foot |
| slide | dx,dy | moves, holds, returns |
| jab | dx,dy | winds up, darts, returns |
| shake | dx,dy | rattles |
| stretch | dx,dy | grows along that direction; [thickens lines](#lines-keep-their-weight) |
| pop | percent | swells (negative shrinks) |
| dip | percent | flattens vertically toward the pivot (negative grows taller and [thickens lines](#lines-keep-their-weight)) |
| squash | percent | lands; weight goes down |
| pinch | percent | narrows sideways (negative widens and [thickens lines](#lines-keep-their-weight)) |
| blink | percent | dims |
| draw | none, or -1 | the line erases, then redraws from the dot (-1: from the far end) |
| flow | 1 or -1 | a gap travels along the line, away from the dot (1) or toward it (-1): current, wind, water, data |

## How to choose

Ask three things. What does this object **do** in life? Which part does it? What do the other parts feel because of it?

- One clear idea. A cause, then its effect a little later (overlap the times). Two or three clauses are usual; one is fine when the idea is strong.
- Parts that would stay still in life stay still.
- Joined parts stay joined. If a handle, letter stroke or stem touches something, move them together or pivot at the joint.
- Icons of one family (arrows, carets, numbers, text tools, currencies, files, folders, users) may share an idea, but each must show what is different about it: direction, count, symbol. Unrelated icons never share a recipe.
- Logos: one restrained idea. Never distort the mark.
- Warnings, locks, medical and legal icons: firm and short, not silly.
- Typical sizes: tilt 8 to 40, slide 8 to 34, pop 7 to 45, squash 5 to 9, swing 8 to 20.

## Why scores were rejected in blind review

Parts left detached or tipped; letters or digits bumping into the page around them; a wall or container stretching when only its content should move; a ghost of a digit left behind; faint fading as the only event; rubbery squashing of hard objects; a plain pop or wiggle of the whole icon that says nothing about it.

## Size: it must read at 24 px, and never lurch

`node tools/scan.mjs '' src/scores/<family>.txt` plays every icon as a passing pointer does, at 24 px, and counts the pixels that change.

- **Under 18 pixels** the eye sees nothing: the icon feels dead beside its neighbours. Common causes: only a small cut-out inside a solid shape moves, or one dot. Let the body answer the small part (a page lifts a little as its letters act), or give the part more travel. Do not add a generic wiggle.
- **Over 150 pixels** it lurches when the pointer merely passes: whole-icon turns, big jumps. Smaller, or turn one part.
- Both limits hold in outline and in filled. Exceptions need a reason and a place in `KNOWN` in `tools/scan.mjs`: `dot` and the weakest signals may stay under; `fan`, `windmill`, `recycle` may turn.

## Lines keep their weight

Stretching a part one way also stretches its lines. `dip`, `pinch` and `stretch` thicken every line that lies across the stretch: `dip -72` on a folder's tab made its top line 1.7 times as thick, and the tab read as a black wedge.

- **To make a part arrive, open or react**, use `slide`, `jab`, `tilt`, `draw` or `pop`. `pop` grows every way at once, so the drawing stays in proportion.
- **To show weight or a landing**, flatten the whole icon a little: `all dip 15` or `squash 5` to `9`.
- The scan fails when a line of the outline gets more than 1.25 times as thick. The icons it lets through are named in `KNOWN` in `tools/scan.mjs`, such as the rocket, whose flame is meant to swell.

## The way the fill travels

Changing from outline to filled, the fill crosses the icon once: a pale edge first, solid right behind it. The pale edge is the filled drawing itself, so it never shows a shape the icon does not have. Without a `pour` it rises from the bottom, 4 to 58% of the time. One `pour` per icon says otherwise:

    arrow-right: all jab 26,0 0-78 ; all pop 8 @216,128 28-85 ; pour right through on 1
    timer: 1 turn 360 @128,136 15-88 ; pour sweep @128,136 on 1

`pour <route> [@x,y] [wet] [through] [on <clause> | from-to]`

| Route | The fill |
|---|---|
| `up` `down` `left` `right` `up-right` ... or `dx,dy` | travels that way: `right` starts at the left edge |
| `out` / `in` | grows from a point / closes on it (default: the middle) |
| `sweep` / `unsweep` | runs round a point from the top, clockwise / the other way |

- `on 1`: the solid is complete when the first clause makes its mark (a jab lands, a lid is open, a turn ends). Prefer it to a time. Count clauses from 1, without the pour.
- `wet`: a liquid edge, for liquid, cloth and flame only. Every other edge is straight.
- `through`: going back to outline, the fill leaves the way it was going. For things that travel. Without it the fill retreats the way it came, which is right for levels, containers, light and marks. A sweep always goes through.
- It belongs on the regular line and applies to every weight.

The player does the rest: the way back runs at half size and three quarters of the time, and draws nothing anew; a pointer passing by plays at 0.7 size and a little faster.

### Which route: take the first row that fits

| The icon is or does | pour | On |
|---|---|---|
| A level: charge, signal, volume, temperature, progress, chart bars | from its zero end. Horizontal battery, cell signal, speaker, lying bars `right`; standing battery, thermometer, standing bars `up`; wifi, rss, broadcast `out @the dot` | the cells or waves, in the same order |
| Turns, or measures time with a hand | `sweep @the axis` (`unsweep` for counter-clockwise) | the turn |
| Points or travels: arrow, caret, play, skip, send, launch, sign in and out, up- and download, vehicle | the way it points or drives, `through`. In a circle or square: the arrow's way, through the whole tile. Bent or U: the way of the head. Elbow: the way of the head | the jab |
| Several arrows apart / together | `out through` / `in through` | the move |
| Radiates: sun, bulb, flash, ping, record, lens, target, heart, star | `out @the source` (target: `in`) | the pop |
| Speaks | `out @the tip of the tail` | the pop |
| Symbol that becomes a tile when filled: check, letters, numbers, maths | `right`, or `out` in a circle, early: 0-40. The tile lands first, then the symbol acts on it | |
| Holds liquid or goods (this beats direction) | `up wet`, `up` for goods | the pour, drop or closing |
| Lets something fall or rain; hourglass | `down`, `wet` for liquid and sand; hourglass after its flip | |
| Drops, is pinned, stamped or clicks shut: bookmark, pin, anchor, lock, box, lightning | from where the weight comes, usually `down` | the landing |
| Grows: plant, tree, leaf, feather | from the root or stem | |
| Cloth, flame | away from the pole `wet`; fire `up wet` | |
| Opens on a hinge or spine: door, book, curtain | from the hinge | |
| Writes or paints | the way the stroke runs | |
| Switch | toward its on side, behind the knob | |
| Eye | `out`, so that it fills while shut | |
| A half or a phase: moon, circle-half, star-half | across the dividing line | |
| Anything else: buildings, people, clothes, rigid objects, logos, warnings | no pour | |

A `-slash` or `-x` icon keeps the route of its base icon. A container with an arrow on it follows the arrow. When nothing in the picture causes a fill, leave `pour` out.

### Motion logic

- One story: action and fill share a cause, a direction and a rhythm. With two beats, the larger one comes second and the fill lands on it.
- Never say the opposite: a rising trend does not dive first, a switch does not visit the wrong side, a line is written from where a hand would start (`draw -1` draws from the far end).
- Opposites are mirrors: same clauses, times and sizes, signs and pivots flipped. The checker compares left/right, up/down and clockwise/counter-clockwise.
- States of one object use one verb; only count or amount changes. Write the fullest state first.
- Never `draw` the only symbol of an outline: it vanishes. Use `flow` or a move for `line`, and let `fill draw` write it on its tile. Draw at most a third of an outline's ink.
- Whole-icon `turn 360` only when turning is what it means. `blink` only for light, signal and cursors. `dip` and `pinch` under 40, unless something truly closes or turns side-on. Thin rows of text are the exception: 60 to 80, toward their margin, because less changes only a few pixels.
- A plus never turns through an x, nor an x through a plus: let it swell. `slide` or `jab` comes before a `turn` or `tilt` of the same part, or it slides in the turned frame.
- While both drawings are visible, `line` and `fill` must move the same way, by the same amount, at the same time. Split them only where the drawings differ.
- Seen fifty times a day: whole-icon slide or jab up to 26, tilt up to 18, pop up to 14, at most three clauses each for line and fill, still by 90%. Warnings, locks, medical, legal and logos: one firm or quiet clause.

## The filled drawing

It is often a different design: a solid shape with parts cut out, or the symbol smaller inside a tile. The sheet shows it on the right, and the text output says which outline parts are solid, ink line, cut out, or absent. Cut-outs move, draw and blink on their own like any other part (a gauge needle, a check mark in a tile, basketball seams), and a filled arrow moves apart from the line it points at. Try the same clauses first; do not fall back to moving `all` without looking at the filled strip. When a score reads badly in the filled strip, give the filled drawing its own idea with `fill`, and prefix the other clauses with `line`. When a cut-out belongs to several parts, give those parts the same clauses.

There is one filled drawing for every weight, and it always follows the regular line. A `name@bold` line only changes the bold outline, so it never needs `fill` clauses.

## Tools (run from the project root)

    node tools/sheet.mjs <out.png> <icon ...>                     numbered parts, a dot where each line begins, and the filled drawing
    node tools/check.mjs <scores.txt>                             must end with 0 remarks
    node tools/check.mjs --weight=bold <scores.txt>               same for bold; add "name@bold: ..." lines where it says so (sheet: --weight=bold)
    node tools/strip.mjs <out.png> outline|filled|select <scores.txt> [icon ...]    ten frames per icon

## Examples

    lock: 2 tilt -26 @88,88 0-60 ; all squash 6 @128,216 46-92 ; pour down 26-60
    bell: all swing 16 @128,32 ; 0 shake 15,0 8-100
    metronome: line 1 tilt -84 @128,168 0-55 ; fill all tilt -9 @128,216 0-55 ; all tilt 9 @128,216 46-92 ; pour up 42-64
    chart-line-up: 1 draw ; 0 slide -4,4 55-100
