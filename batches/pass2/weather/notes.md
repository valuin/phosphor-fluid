# Pass 2, family `weather` (62 icons)

| | Icons |
|---|---|
| Looked at (sheet, select, unselect, filled; outline in bold for 18) | 62 |
| Given a `pour` | 53 |
| No `pour`, on purpose | 9: bird, bone, cat, cow, dog, rabbit, log, mountains, planet (nothing in the picture fills them; the default rise) |
| Clauses changed: new idea, or trimmed, merged, resized | 55 |
| Same clauses, other amounts | 3 |
| Same clauses and amounts, only times trimmed | 4 |

Compared by script with `before.txt`. The 55 include small trims, so it is not 55 new ideas.

## Checks (final file)

| Check | Result |
|---|---|
| `check.mjs` regular, bold, light, thin | 0 remarks in each |
| `interrupt-check.mjs` | 2,480 interruptions, 0 over 2% (`atom` was checked again alone after its last change) |
| `duotone-check.mjs` | 496 ends, 0 over 4% |
| `scan.mjs` (24 px) | 0 under 18, 0 over 150, outline and filled |
| `specks.mjs` | 7 listed, none a tear: closing eyes (bird, cat, cow, dog, rabbit) and fading drops (cloud-rain, cloud-snow) |

Bold was seen by eye for 18 icons (`bold-*.png`). Light and thin were only checked by the tools.

## Shared ideas

| Group | Idea | What tells the siblings apart |
|---|---|---|
| Clouds | the weather acts, the cloud answers | cloud and fog drift right, ink the same way; rain, snow and bolt come from above, so does the ink; cloud-sun inks from the sun |
| Fire (4) | licks from the foot, wet ink rising | fire leans right first, fire-simple left; flame and campfire have an inner flame |
| Thermometers (4) | the mercury moves, ink from the bulb | plain and simple rise, hot shoots up from low with rising heat, cold sinks and shivers |
| Plants | bend at the foot, ink from the root | cactus stiff, tree moves its twigs, lotus opens from its base |
| Flower, clover | petals swell one after another, clockwise, ink sweeps with them | the flower adds its heart at the end |
| Sun, sun-dim | rays turn one step, light pours from the disc | sun grows, sun-dim shrinks |
| Fish, shrimp, meteor, shooting-star | travel the way they go, ink `through` | the shrimp darts backwards, as shrimps do |

## Rewritten because they were wrong

| Icons | Was | Now |
|---|---|---|
| rainbow, cloud-moon | the lines erased themselves | light runs along the arcs from left to right; the cloud drifts over the moon |
| moon-stars | a star turned through an x | the stars swell |
| moon, cloud-lightning, rainbow-cloud | the body faded for no reason | only the bolt still blinks |
| rainbow-cloud, drop and drop-simple | line and fill, or siblings, told different stories | one story each |
| atom, bone | the whole icon turned 180 degrees | a short tilt and a bright core; a toss |
| thermometers | the mercury fell, then came back; the filled one hardly moved | it rises, in both drawings |
| acorn | hopped up | falls, its cap jumps |

## Still weak

1. planet: a lift and a tilt. Moving the ring alone would need a gap that moves with it.
2. bone: a toss is all it can do.
3. mountains: only the sun moves.
4. snowflake: the flake turns inside a tile that arrives round it, a busy quarter of a second.
5. waves: rows moving along themselves; readable, but the quietest of the set.

## Tool faults

- `check.mjs` accepts `atom: all turn 90 @128,128 0-88`, but the turn swaps the two orbits, and the duotone drawing ends 10.7% different. Only `duotone-check.mjs` finds it.
- `specks.mjs` lists closing eyes and parts that `blink` fades, for example `cloud-rain: 0/1 blink 95 0-62`.
- The guide says to time a sweep `on` the turn. With `hurricane: all turn -180 @128,128 0-88` the ink then ends at 88%, long after the eye expects it, so it has a written time.
