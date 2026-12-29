# time: judge

28 icons looked at in select, unselect, outline and filled. **19 kept, 9 fixed.**

Checks on the final file: `check.mjs` 0 remarks in regular, bold, light and thin. `interrupt-check.mjs` 0 of 1120 over 2%. `scan.mjs` 0 too small (5 in outline and 5 in filled when I started); hourglass (filled 244) and hourglass-simple (outline 167, filled 243) are over 150. Kept: turning over is what an hourglass does, and a smaller turn would not say it.

Changed icons were looked at again in regular and as bold outlines. Light and thin were checked by tool only.

## Fixes

| Icon | Now | Why |
|---|---|---|
| clock-afternoon | hands go round once, fill follows | the hands ticked forward and ran back twice while the fill made a full circle |
| clock-countdown (and bold) | hands go once round backward with the fill | they went a quarter back, then forward again: a countdown must not count up |
| calendar-blank | rings lift, the calendar swings on its nail | the whole calendar was squashed like rubber |
| calendar-check | outline: the check swells; filled: it is written on the page | drawing it turned the outline into calendar-blank for a moment |
| calendar-minus | rings lift, minus shrinks, page settles; fill early | it sank as a whole and filled late, unlike plus, dot and check |
| calendar-dots | dots swell more, page settles as in calendar-dot | 7 pixels in outline, 8 in filled |
| calendar-plus | same idea, slightly larger | 17 pixels |
| hourglass-medium, hourglass-simple-medium | the glass tips first, as in high and low; the stream lengthens in outline only | three states, one verb; the stretched stream was ragged in filled |

## Points asked about

- **calendars:** the page fills downward from the binding, then the mark acts. `calendar` flips its number, `calendar-heart` beats and `calendar-slash` splits: good, kept.
- **hourglasses:** the two plain ones turn over and fill with sand. In the states the glass tips and the sand level moves the way sand goes: down in high and medium, up in low.

## Still weak

- **hourglass states (filled):** the sand level is part of the solid and hardly moves; the tip carries them.
- **clock-clockwise, clock-counter-clockwise:** the filled drawing only adds an arrowhead, so the sweep is hardly seen.
- **calendar-blank:** calm and honest, but there is little to say.

## Tool faults

1. **Ragged stretch in filled, not reported.** `hourglass-medium: 2 stretch 0,24 @top 0-70 ; 3 slide 0,14 10-80 ; 3 pinch 30 @128,88 10-80 ; pour down wet on 2` gives 0 remarks, but the filled stream carries pieces of the glass with it. Same cause as faults 1 to 3 in `../media/judge.md`.

## Ship?

Yes.
