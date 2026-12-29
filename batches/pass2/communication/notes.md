# communication: pass 2

75 icons looked at. `before.txt` holds the old scores, `old-sel-*` shows them. `v2-select-*` and `small-*` (24 px: outline, filled, unselect) show the new ones; `star-and-crescent` changed afterwards and is in `../development/last-*`.

| | |
|---|---|
| Given a `pour` | 75 |
| Motion rewritten | 67 |
| Same clauses, retimed or resized | 8: asterisk, envelope-simple, matrix-logo, paper-plane, -right, -tilt, share-fat, thumbs-up |
| Left exactly as it was | 0 |
| `@bold` lines | 6, as before |

Checks: 0 remarks in regular, bold, light and thin. Interrupt check: 3,000 interruptions, 0 over 2% (worst 0.3%).
Size at 24 px: nothing under 18. Over 150: yin-yang filled, 195. Kept: turning is what the symbol means, and it is the only part that can turn.

## Rewritten motions

| Icons | Now | Why |
|---|---|---|
| chat, -centered, -circle, -teardrop | bubble swells and wags from the tip of its tail, fill spreads from there | four versions of one act, some rising off the tail |
| all `-dots` | bubble speaks, then the dots hop in turn | dots moved apart from their bubble |
| all `-text` | bubble speaks, then the lines are written | lines collapsed to stubs |
| all chat `-slash`, phone-slash | object starts its own act, slash strikes along its own line | bubble and slash slid apart |
| chats, -circle, -teardrop | first speaks from its tail, second steps aside, then answers | second one shrank |
| address-book, -tabs | cover turns on its spine and fills from it; a tab is chosen and fills the page | plain tilt |
| envelope, envelope-simple / the open pair | flap lifts and seals, fill comes down with it / letter opens, fill goes up | envelope tore between line and fill |
| phone family | handset lifts or rings; the arrow's direction is the fill's; hang-up lands on the line | phone faded in -pause and -x |
| megaphone, -simple | shouts to the left, out of the horn, fill follows | it moved to the right, away from its mouth |
| broadcast, cell-tower, rss, rss-simple | source first, waves in order; fill from the dot | heavy fading; mast filled without a cause |
| radio | second beat is the larger, fill spreads from the speaker | larger beat came first |
| share-network | signal runs from the one node to the two | one of its two lines ran backwards |
| export, share | arrow leads, tray follows; fill through | tray moved the other way in the outline only |
| hash / hash-straight | strokes spread apart / quarter turn | all four strokes were erased |
| letter-circle-h, -p, -v | H opens at its bar, P tips on its foot, V rocks on its point | letters disappeared |
| numpad | keys pressed in order, tile fills with them | four of ten keys, and the tile shrank |
| asterisk-simple, at | tile early, then one turn; small tilt | shrink; whole-icon turn |
| star, star-half | one swell with a twinkle; half fills up to its line | second beat added nothing; dashes faded |
| star-of-david, star-and-crescent, cross, peace | one quiet move each, same in line and fill | whole-icon turn, tearing |
| sticker | corner peels, then it is pressed on from the far corner | plain tilt |
| mailbox, quotes, signature, translate, voicemail, yin-yang, thumbs-down | same object, simpler; line and fill together where possible | split or crowded |

## Still weak

- signature: the filled tile holds only the underline from about .25 to .5, before the name is written on it.
- phone-pause: the bars move little at 24 px; the handset carries it.
- translate: two characters hop in turn. It says "one, then the other", not "translate".
- radio: the round front crosses the round speaker, so one frame is crowded.
- share: the outline arrowhead is visible beside the solid one for two frames.

## Tool faults

- `flow` jumps when it is interrupted past its middle. See `../development/notes.md`. Here it hit `signature: 1 flow 1 0-90` (3.3%), avoided with `line` flow and `fill` draw.

Own scripts: `small.mjs` (strips at 24 px), `set.mjs` (replaces score lines), `go.sh` (whole-family strips).
Judged from still frames in Chromium. Speed and bounce were not watched live.
