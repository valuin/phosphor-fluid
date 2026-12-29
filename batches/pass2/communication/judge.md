# communication: judge

75 icons judged in `select`, `unselect`, `outline` and `filled`, with close-ups of the doubtful ones. **73 kept, 2 fixed.** No `@weight` line changed.

Checks after the fixes: 0 remarks in regular, bold, light and thin. Interrupt check: 3,000 interruptions, 0 over 2% (worst 0.3%, hash-straight). Size at 24 px: nothing under 18; over 150 only yin-yang filled, 195, kept because turning is what the symbol means.

Images are in `judge-img/`: `select-*`, `unselect-*`, `outline-*`, `filled-*` (whole family, before the fixes), `fine-*` and `zoom-*` (close-ups), `after-*` (the two fixed icons). `before-judge.txt` is the file as the reviser left it.

## Fixes

| Icon | Was | Now | Why |
|---|---|---|---|
| signature | `line 1 flow 1 0-90 ; fill 1 draw 0-84 ; pour right 0-34` | `1 flow 1 0-90 ; pour right 0-34` | The filled tile held only the underline from about 25% to 50%, and line and fill did different things while both were visible. The split existed only to avoid the `flow` jump, which is fixed. Now one clause: the name is rewritten from its start in both looks. |
| translate | `... ; 0,1 slide 0,-12 32-88 ; 0,1 pop 12 @184,216 32-88 ; ...` | `2,3,4,5 slide 0,-12 0-52 ; 0,1 slide 0,-12 32-88 ; pour down-right 0-40` | The A hopped and swelled at once, so its apex pushed about 25 units into 文, which it already crosses in the drawing. Without the swell it rises 12. The fill still runs from 文 to A, and A answers as the fill reaches it. |

Tried and dropped for translate: `0 flow 1 30-90` on the A (it loses a leg for a quarter of the time and leaves a dot under it) and `fill 0/1 draw` (the A is gone from the tile for a moment).

## The points I was asked to look at

- **Chat bubbles (15 icons): kept, all of them.** One story: the bubble swells from the tip of its tail and the fill spreads from that tip. Each variant has its own second beat, so they stay apart: the plain ones wag on the tail, `-dots` hop one after another, `-text` has its lines written, `-slash` is struck along the slash. The centered ones use the same clauses with the pivot on the centered tail. The three `chats` are a pair that speaks and answers.
- **signature**: fixed, see above.
- **translate**: fixed, see above, and still on the weak list.

## Still weak

- translate: two hops in turn. It says "one, then the other", not "translate". I found nothing better with the moves there are.
- signature: the gap of `flow` is about half the name, so between about 50% and 65% only "l -" is left. A shorter gap would read as writing.
- envelope-simple: the flap flattens to the top edge (`1 dip 75`), so at 24 px the envelope is a bare rectangle for about a fifth of the time. It is the right movement for a flap; envelope uses 50.
- hash-straight: the quarter turn crosses the incoming tile and is busy for three frames. hash spreads its strokes instead; the two are not one idea.
- megaphone and megaphone-simple: one tilts and shouts, the other shouts twice.
- peace: a pendant swing of the whole icon, 118 px in outline and 129 in filled, the largest move among the quiet symbols.
- thumbs-up, thumbs-down: 138 px, close to the limit, and 4% of the ink leaves the box.
- asterisk-simple: a full turn of the whole mark. Five arms return to themselves only at 360.
- phone-x: its fill goes `down` with the handset (a call that is ended), while the guide says an `-x` icon keeps the route of its base (`up`). Kept, because action and fill agree.

## Faults in the player, compiler or guide

- **`flow` jump: fixed.** `signature: 1 flow 1 0-90 ; pour right 0-34` is back and the interrupt check shows 0 over 2%.
- **Player, outline ink outside the filled shape.** It stays until the front has crossed the whole box, so the last of it shows as a speck beyond the tile. `translate: 2,3,4,5 slide 0,-12 0-52 ; 0,1 slide 0,-12 32-88 ; pour down-right 0-40`: at about 30% to 35% the foot of the outline A sits outside the bottom right corner of the tile (`judge-img/after-translate-select.png`, frames 5 and 6).
- **Player, length of the `flow` gap.** `signature: 1 flow 1 0-90`: about half of the path is missing at the middle (`judge-img/after-outline.png`).
- **Guide.** It does not say that the order of clauses on one part matters. `megaphone: all tilt 9 @200,150 0-80 ; all jab -16,0 8-88` and `share-fat: all tilt -9 @24,200 0-72 ; all jab 20,-6 8-86` have the jab after the tilt, so it runs in the tilted frame. The drift is under 3 units, so both are left as they are.

Own scripts in `judge-img/`: `zoom.mjs` (larger strips over a chosen span), `set.mjs` (replaces score lines), `scanview.mjs` (prints the numbers of `scan.mjs`). `zoom.mjs` cuts art that leaves the icon box; the player does not.

Judged from still frames in Chromium. Speed and bounce were not watched live.
