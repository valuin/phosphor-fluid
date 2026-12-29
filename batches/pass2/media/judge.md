# media: judge

111 icons looked at in select, unselect, outline and filled. **87 kept, 24 fixed.**

Checks on the final file: `check.mjs` 0 remarks in regular, bold, light and thin. `interrupt-check.mjs` 0 of 4440 over 2%. `scan.mjs` 0 too small, 0 too much, in outline and filled. When I started, 2 were too small in outline and 14 in filled, and the reviser's notes gave no reason for them.

Changed icons were looked at again in regular; most also as bold outlines. Light and thin were checked by tool only.

## Fixes

| Icon | Now | Why |
|---|---|---|
| metronome | arm ticks across, then the case rocks back and fills; filled: the case rocks both ways | in filled the arm tore: a stump stayed on the right while a ragged copy swung left |
| film-strip | the whole strip steps left twice; the middle divider steps extra in outline | moving sprockets over fixed ones made a comb |
| skip-forward, skip-back, both circles | pull-back is outline only and over by 34%, before the fill arrives; then triangle and bar go together | in filled the tip of the triangle stayed behind as a speck on the bar |
| queue | lines move up one after another, play swells, fill goes up | it had the same action as playlist. Queue now says "next one up" |
| playlist | lines come in, the note hops toward them | too small in filled; the note now joins the list |
| copyright, copyleft | the C swells once toward its open side | drawing it left an empty ring for several frames. Still mirrors |
| image, image-square | picture lifts, sun rises, fill from the sun | drawing the mountains emptied the frame; too small in filled |
| speaker-none, speaker-simple-none | one push of the cone, no waves | the sag was a different verb and read as tipping. High, low and none now differ in waves and strength only |
| waveform-slash (new bold line) | all bars flatten to the middle line | bars shrank around their own centres and left scattered specks |
| waveform | tile swells 6% on the second beat in filled | too small in filled |
| cassette-tape | one reel grows while the other shrinks | in filled the window slid about inside the cassette |
| panorama | the picture pans left with the sun | only a dot moved (10 pixels) |
| piano-keys (and bold) | longer key press from the true top edge, keyboard gives a little | 8 pixels in outline; keys poked out above the frame |
| faders-horizontal | filled: both rows also shift 10 right, with the fill | 4 pixels in filled |
| newspaper-clipping | clipping lifts as its picture swells | too small in filled |
| article-medium, article-ny-times (and bold), music-notes-plus | same idea, larger | just under the limit in filled |

## Points asked about

- **playlist / queue:** they did say the same thing. Fixed.
- **faders, faders-horizontal, sliders:** knobs and tracks stay joined. No `pour` on faders and sliders is fine: the default rises, as a standing level should.
- **speakers:** one story now: push, then as many waves as the icon has. Slash and x keep their own.
- **skip, rewind, fast-forward:** exact mirrors, same times and sizes.

## Still weak

- **faders-horizontal (filled):** the shift is a stand-in; the knobs should move by themselves (fault 2).
- **metronome (filled):** the arm cannot swing, so the case rocks (fault 1).
- **headset (filled):** a tiny nub shows at the hinge while the microphone arm is lifted.
- **playlist:** the outline note reaches past the tile, so a dot of it shows for one or two frames until the fill gets there.
- **four waves (filled, hover):** the tile is empty for a moment. The guide's rule, but visible.

## Tool faults

1. **A fused "ink line" tears and no tool reports it.** `metronome: 1 tilt -84 @128,168 0-55 ; 1 tilt -84 @128,168 45-100 ; pour up on 1` gives 0 remarks. The sheet calls part 1 an ink line, but a piece of it stays with the case. This is also the guide's own metronome example; it should change.
2. **Same fault, knob and track.** `faders-horizontal: fill 0,1,4 slide -16,0 0-74 ; fill 2,3,5 slide 16,0 16-90` moves each row as one piece, yet leaves slivers beside both knobs.
3. **Same fault, touching parts.** `skip-forward: 1 slide -20,0 0-55 ; all jab 20,0 18-86 ; pour right through on 2` leaves the triangle's tip on the bar.

## Ship?

Yes.
