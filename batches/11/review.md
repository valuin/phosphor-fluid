# Batch 11 review

122 icons, each judged twice.

| | kept | rewritten |
|---|---|---|
| outline | 111 | 11 |
| filled | 90 | 32 |

`tools/check.mjs`: 0 remarks in regular, 0 remarks with `--weight=bold`. The original file is in `review/original.txt`, the replaced lines in `review/final.txt`.

## Rewritten

| Icon | Drawing | Reason, and what it does now |
|---|---|---|
| speaker-none, speaker-simple-none | both | event was mostly fading; the speaker now droops and sits back up |
| speedometer | both | needle poked through the dome, black stick and white notch in filled; outline needle shortens as it sweeps, filled redraws the dial arc |
| sphere | both | meridian became a hairline sticking out of the poles; milder in outline, filled rolls |
| star-of-david | both | twisted triangles looked broken; outline triangles slide through each other, filled makes a half turn |
| stop | both | plain shrink; now moves, brakes and tips on its corner |
| strategy | both | arrowhead left its line; it now grows from its own tip |
| swap | both | the two halves crashed into a knot; they now trade places by half a turn |
| synagogue | both | building squashed like rubber; the towers rise one after another |
| thermometer-simple | both | filled was a whole-icon pulse; the mercury now rises in both |
| tipi | both | too faint; the door narrows (outline) or widens (filled), then the tent leans |
| split-horizontal, split-vertical | filled | arrowheads left specks |
| square-half, square-half-bottom | filled | whole tile nudged; the black half now grows into the white half |
| standard-definition | filled | plain pop; collapses and returns like an old TV picture |
| three-d | filled | the D filled in; the tile now turns about its upright axis |
| star-half | filled | grey scraps on the right edge; the star turns about its middle line |
| steam-logo | filled | lever blotted out its cut-outs; the mark rocks as one |
| steps | filled | steps tore apart; the staircase climbs twice |
| student | filled | cap left a ragged underside; the student hops and the tassel swings |
| subtract, subtract-square | filled | ragged edges; the front shape pulls away and shows the bite |
| table | filled | plain pop; a new column line slides across |
| tabs | filled | second and third tab tore; the front tab rises |
| text-h, text-h-one, -two, -three, -five | filled | the tile swelled or squashed; only the letters do now |
| thermometer-hot | filled | mercury stood still; it now rises in the window |
| tip-jar | filled | lid came off ragged; the coin drops and the jar rocks |

Bold lines changed: synagogue, thermometer-simple (new motion); square-half, square-half-bottom (unused `fill` clauses removed).

## The writer's "cannot move" claims

- Wrong: square-half, square-half-bottom, thermometer-simple. Black parts can grow over a white area.
- Half right: text-h-two. The H moves cleanly; the 2 does not pop on its own.
- Right: stairs (`draw` shows nothing; sliding the treads leaves copies), sticker (the flap does not move; in outline it bulges past the edge).

## Still weak

- stairs, filled: hops as a block; the treads cannot be shown one by one.
- sticker: the whole sticker peels, not the corner.
- speedometer, filled: the needle cannot sweep.
- thermometer-hot, filled: the window is tiny, so the rise is hard to see at 24 px.
- tabs, filled: only the front tab moves.
- text-h-two, filled: the 2 only joins the final settle.
- spray-bottle: the trigger is part of the cap, so the squeeze is only a nod.
- steps, outline: the whole icon is gone for a moment while it redraws.
- threads-logo: a large part of the mark is missing halfway.
- subtract, subtract-square, synagogue, filled: tiny nubs at the joins when enlarged; not visible at 24 px.

## Tool faults

- speedometer, `0 tilt -44 @120,160`: the filled needle's white cut-out stays; only a black end piece moves.
- standard-definition `0 blink 70` and three-d `1 pinch 24`: the black centre of the D does not follow the D.
- steps `0 jab 8,-12`: moving the only part of the icon tears the filled drawing. `all` works.
- text-h-two `3 slide 0,-40`: nothing moves in filled, although digits 1, 3 and 5 do.
- subway `1,2,3,4,5,6 pop 18`: the filled window turns black and a rail shows a grey edge from the first frame.
- table and stairs, `draw` on filled ink lines: no visible effect.
