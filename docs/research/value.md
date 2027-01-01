# Icons that show a number

Notes from January 2027, on how one icon should follow a number such as progress, a battery level or a score.

**Who has the problem.** Someone with a row per task or file, an icon of 16 to 32 px in each, on a phone as often as not. The number changes once in a while (steps done) or many times a second (an upload).

**What a good answer has to do.** Show the right amount in the first paint, also from a server. Never show more than is true. Keep a steady speed while updates stream in. Work in all six weights, turn into other icons, and need no code for each icon.

## Ways to see it

| Framing | Leads to |
| --- | --- |
| A progress component (the usual one) | Drawing code, timing and props for each icon. The first `PieIcon` was this |
| A set of drawings, one for each level | Phosphor's batteries. Nothing between the steps |
| A meter with a needle | What matters is how the needle follows: quick, steady, never past the mark |
| A drawing with a dimension | One line says which part follows and how, and any drawing can have it |
| A score played over a number instead of over time | The notation exists already: parts, moves, ranges, parts in turn |

The last two are one answer, and the one that was built: `value: "1 draw"`.

## What was looked at

| Source | Taken | Left |
| --- | --- | --- |
| [SF Symbols 7, Variable Draw](https://developer.apple.com/videos/play/wwdc2025/337/) | One value for every symbol that is marked for it | The faint track under the undrawn part: Phosphor's outlines have no second tone |
| [Rive, number inputs](https://rive.app/docs/runtimes/web/inputs) | A number as an input of the drawing | A runtime and a file format |
| Critically damped springs, as in meters and game cameras | Speed carries over when the number changes on the way | Overshoot. The speed is capped so that the icon never passes the number |
| CSS transitions on the dash | Nothing to load | They start from a standstill at every update, see below |
| [Arcs, Angles, or Areas](https://doi.org/10.1111/cgf.12888) (Skau and Kosara, 2016) | A lead on how pies are read; only its record was checked | |
| [Faster progress bars](https://doi.org/10.1145/1753326.1753556) (Harrison et al., 2010) | A lead on making waits feel shorter; only its record was checked | Any trick of that kind: the icon shows the number it is given |

## Measured

Control artifact: commit `de260e7`, whose `PieIcon` used CSS transitions. Ten updates a second for three seconds, three rounds, same machine. Headless engines on a Mac, not a phone.

| | Before | After |
| --- | --- | --- |
| Behind the number, Chromium | 545 to 549 ms | 160 to 161 ms |
| Behind the number, WebKit | 525 to 547 ms | 159 to 161 ms |
| Behind the number, Firefox | 526 to 529 ms | 152 to 153 ms |
| Speed, slowest to fastest twentieth, Chromium (1 is right) | 0.48 to 1.37 | 0.92 to 1.08 |

About 50 ms of that is the update itself, which comes in steps of 100 ms.

An app with one Phosphor icon loads 45 bytes more, gzipped. The code for `value` comes along only with a drawing that is not Phosphor's.

## Considered, not adopted

- **A component for each kind** (`Pie`, `Meter`): a second renderer, and every prop has to be built again.
- **Moves such as `pop` or `swing` in a value line.** They go out and come back, and a number has no way back. `draw`, `wide`, `tall`, `turn` and `slide` cover the icons we have.
- **Cutting a shape out of a filled one.** It needs a mask with its own id for each icon on the page. The filled gauge shows the sweep instead.
- **Setting `role` by itself.** An icon next to "3 of 4" would be read out twice. With a role given, the numbers for it are filled in.
