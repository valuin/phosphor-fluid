# Batch 04 review

120 icons, outline and filled judged separately.

| | Kept | Rewritten |
| --- | --- | --- |
| Outline | 111 | 9 |
| Filled | 101 | 19 |

21 icons changed in total; 7 of them changed in both drawings. The `fill` clauses were removed from the `@bold` lines, because the filled drawing now always follows the regular line. No bold outline score changed.

Checks: regular 120 icons, 0 remarks. Bold 120 icons, 0 remarks. Chromium only.

## Rewritten

| Icon | Drawing | Why | Now |
| --- | --- | --- | --- |
| circuitry | filled | contacts swelled into notched blobs | contacts light up twice |
| clipboard | filled | whole board jabbed down | clip squeezes, then the board tilts |
| cloud-moon | both | whole icon tilted while the moon faded | outline: moon redraws; filled: moon sinks behind the cloud and rises |
| cloud-slash | both | fading was the main event | outline: slash redraws, cloud jolts; filled: slash strikes along its own line |
| club | both | plain wiggle | flips over like a card |
| code-block | filled | whole icon tilted and jabbed | a gap runs round the page behind |
| copy-simple | filled | needless second score | same move as the outline |
| corners-in, corners-out | filled | whole icon shrank or swelled | each corner darts in its own direction |
| couch | both | the whole couch flattened like rubber | outline: back and seam sink; filled: smaller sink, seam dips |
| court-basketball | both | whole court shrank and spun | court lines are repainted; only the centre line in the filled drawing |
| currency-dollar | filled | symbol only slid up | symbol rises and turns edge-on |
| currency-dollar-simple | filled | symbol only tilted | same move as the outline |
| currency-eur | both | outline too faint; filled slid as a whole | outline: bars redraw in turn; filled: bars slide out |
| currency-inr | outline | too faint | curve and leg redraw, bars answer |
| currency-rub | outline | too faint | lower bar drops further |
| database | filled | fading was the only event | the stack lifts apart, as in the outline |
| desktop | filled | screen faded to grey | monitor tilts on its stand |
| dna | both | plain spin of the whole icon | outline: rungs rebuild in turn; filled: helix turns about its long axis |
| door-open | filled | whole doorway swelled | door narrows from its left edge |
| dot | filled | disc squashed like rubber | same bounce, smaller squash |

## Still weak

| Icon | What stops it |
| --- | --- |
| cloud-arrow-up (filled) | The arrow head does not move on its own, so the whole cloud still lifts. |
| code-block (filled) | The brackets cannot move without shredding their tile. The gap also takes a small bite out of the tile edge for a frame or two. |
| door-open (filled) | The dark strip belongs to two parts and splits, so the floor line narrows along with the door. |
| cube-transparent (filled) | The panels break up under the outline's move. It still turns as a whole. |
| court-basketball (filled) | The two arcs are not addressable, so only the centre line moves. |
| copyleft, copyright (filled) | Redrawing the C damages the disc around it, so it still turns full circle. |
| currency-inr, -jpy, -krw, -ngn, -rub, -gbp (filled) | Moving single strokes leaves steps or stubs where they cross. The symbol moves as one. |
| disco-ball (filled) | The pattern differs after a half turn, so the ball swings and does not spin. |

## Tool faults

All lines below are for the filled drawing. The first six pass `check.mjs`, which does not see the damage in between.

- `cloud-arrow-up: 1,2 jab 0,-17 0-85`: the arrow stays and a white crescent opens beside its shaft. The sheet lists the head (1) as solid although it is cut out.
- `code-block: 0 slide -10,0 0-64 ; 1 slide 10,0 0-64`: brackets listed as solid; moving them tears the tile.
- `currency-inr: 2 draw 0-90 ; 1/0 slide 12,0 45-100`: the leg end and the join look clipped even in the first frame.
- `currency-ngn: 1 slide 0,-25 0-86 ; 0 slide 0,25 0-86`: the bars look wrong in the first frame and leave stubs while moving.
- `door-open: 2,3 slide -38,0 0-94`: a second edge stays behind.
- `cloud-slash: 0 draw 0-84`: the cloud's cut edge changes shape while the slash is away.
- `disco-ball: 1,2,3 turn 180 @112,152 0-98`: the checker catches this one (does not end on the official art).
