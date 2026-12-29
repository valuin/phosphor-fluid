# system: pass 2

157 icons looked at. `before.txt` holds the old scores; `img/old-sel-*` shows them, `img/final-*` the new ones (select and unselect).

| | |
|---|---|
| Given a `pour` | 150 |
| No `pour`, on purpose | 7: battery-empty, battery-vertical-empty, cell-signal-none, wifi-none (nothing arrives), cloud-warning, cloud-x, mouse (nothing in the picture causes a fill) |
| Motion rewritten | 110 |
| Same idea, retimed or calmer | 47 |
| Left exactly as it was | 0 |
| `@bold` lines | 27 before, 12 now: the regular line fits the rest |

Checks: 0 remarks in regular, bold, light and thin. Interrupt check: 6,280 interruptions, 0 over 2% (worst 0.7%, gear).

## Rewritten motions

| Icons | Now | Why |
|---|---|---|
| battery levels, both ways | cells ripple from the closed end, the level grows with the pour; low adds one blink | cells collapsed to dots, which read as draining |
| battery-empty, -vertical-empty | cap presses in, body shudders | the cap faded for no reason |
| battery-charging, -plus, -warning | symbol lands, cap answers; one firm move for warning | bolt faded out; warning had three moves |
| cell-signal levels, wifi levels | bars and waves in order; filled drawing swells from its zero end or dot | filled bands left holes while the fill passed |
| cell-signal-none, wifi-none | the dot tries to rise and falls back | it leapt across the icon |
| all `-slash` | the object starts its own act, the slash strikes along its own line | slash was drawn, popped or shaken, different each time |
| bluetooth-x, cell-signal-x, cloud-x, network-x, wifi-x | the x turns and lands, the object reacts | five different ideas for one modifier |
| bluetooth, -connected | left arms, then right leaves; dots close in together | double fold; dots took turns |
| check, checks | tile first, then the stroke is written on it; `flow` in outline | the only symbol disappeared |
| check-circle, -square, -square-offset, cloud-check | tile early, stroke, small landing | blank tile halfway |
| browser, app-window | page loads down from the bar | shrank to nearly half |
| cloud-arrow-*, download*, upload*, monitor-arrow-up | arrow, then the container follows it; simple pair are true mirrors | line and fill moved in opposite directions |
| computer-tower, desktop-tower | button pressed, then lines light up; the tower fills from the button | too many separate events |
| desktop, monitor, laptop | screen turns on its stand and fills while side-on; lid opens and fills from the hinge | collapse to a strip, screen lines flying |
| device-mobile, -camera, -tablet-camera, devices | lifted and unlocked upward; shutter closes and opens; monitor hands to phone | shaking like `vibrate`; whole object faded |
| hand-swipe-left/right, mouse-left/right-click | true mirrors | they were not |
| hand-tap | finger presses, ring spreads from the tip | the hand rose instead of pressing |
| lightning, -a | strikes down along the bolt | whole icon faded twice |
| lightbulb, -filament | filament dark, then lit, bulb fills from it | filament was redrawn |
| link-break, link-simple-break, -horizontal-break | halves pull apart, line and fill together | line and fill tore |
| list-heart, list-star, list-magnifying-glass | symbol acts, rows give way; second heartbeat larger | rows faded; larger beat came first |
| magnifying-glass | smaller sweep, fill from the lens | three moves of the whole icon |
| memory, sim-card | pushed into the slot, then contacts answer | sixteen blinks; redrawn contacts |
| monitor-play, power, plug-charging, plugs-connected | one act, no fading of the body | grey for no reason |
| network, qr-code, usb | signal runs through in order | large pops |
| scan | corners focus, the beam is the fill | the square collapsed |
| speedometer | outline needle sweeps; filled arc is written again | filled needle broke into pieces |
| spinner | spokes fade round in turn, no rotation | jumped up to 15% when interrupted |
| tabs, vibrate, dots-six(-vertical), dots in a circle, dot, keyboard, key-return, hard-drive(s), circuitry, backspace, control | same object, simpler | too many clauses, or symbols touching the tile edge |

## Still weak

- mouse: slides about; nothing in the drawing does more.
- command: a quarter turn of the symbol says "rotate" more than "key".
- circuitry: line and filled drawing differ so much that .16 to .25 is crowded.
- cell-signal-none: a single dot; hardly visible in thin.
- speedometer: outline moves its needle, filled its arc, so they are two ideas.
- mouse-scroll, vibrate: the round front is visible as a blob for one or two frames.

## Tool faults

- Filled drawing, clause on a needle that is part of the edge: `speedometer: 0 tilt -40 @120,160 0-64` leaves needle fragments outside the dial. Avoided with `line` and `fill`.
- Filled drawing, outline bars on a solid wedge: `cell-signal-slash: 1/0/6/3,4/5 dip 24 @bottom 0-64` tears bits out of it. Avoided with `fill all`.
- Filled wifi, separate parts: `wifi-high: fill 0/3/2/1 blink 50 0-64` shows hairlines between the bands for the whole performance. Avoided with `fill all`.
- `check.mjs` passes `spinner: all turn 90 @128,128 0-90 ; 0/1/2/3/4/5/6/7 blink 60 0-90` with 0 remarks although it jumps 14.8% in `interrupt-check.mjs`: a quarter turn is treated as identical, but unevenly faded spokes are not.

Judged from still frames in Chromium. Speed and bounce were not watched live.
