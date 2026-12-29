# Afterglow: combined design, draft 1

One sentence: an icon's animation is not a file, it is the product of four small things with separate owners, plus one shared player.

| Layer | Question | Owner | Written by | Size |
|---|---|---|---|---|
| Verb | What does this object do? | `vocabulary` (688 name families -> 42 verbs) | a person, one word per family | 0 at runtime |
| Rig | Which parts do it, around what pivot? | rig compiler, one function per verb, plus a per-icon override file | generated, reviewed as strips | 44 B/icon gz |
| Body | How does its shape react while doing it? | vibration-mode solver | generated from the outline only | about 51 B/icon gz |
| Character | How does this SET behave? | CSS custom properties (tempo, force, softness, stiffness, damping, lag) | brand or app | 6 numbers |
| Cast | Do neighbours look alike? | set solver, choosing 1 of 4 readings | generated per set, frozen in a file | 1 digit/icon |
| Liquid | outline -> duotone -> fill | the player | nobody, same rule for all | 0 per icon |

Pipeline: official SVG -> verb + rig + body (build) -> cast (build, default for the library, optional CLI for your own sets) -> player reads character from the CSS cascade at play time.

At rest an icon is the untouched official SVG: no listeners per icon, no rig, no masks. On play, the player mounts a stage, performs, pours the fill, then puts the official SVG of the new weight back. When parts move independently the pour waits for them, because official fills are one welded shape.

## API
```html
<ag-icon name="bell" weight="outline"></ag-icon>      <!-- SSR prints the official svg inside -->
```
```css
:root { --ag-tempo: 1; --ag-force: 1; --ag-soft: .4 }          /* app */
.clinic { --ag-force: .55; --ag-soft: .15; --ag-damp: .42 }    /* set or brand */
.clinic [name=heartbeat] { --ag-force: 1 }                     /* one icon */
```
```tsx
<Icon name="bell" weight={on ? 'fill' : 'outline'} style={{'--ag-tempo': 1.4}} />   // one use
```
New icon in a known family: nothing. New family: one word. New verb: one function. New set: one CSS rule, optionally `afterglow cast bell,phone,trash`. Hand-made hero motion: one override file with tracks.

## Evidence (scripts in `bench/`; desktop Chromium with CPU throttling is a proxy, not a phone)
- Astra's metric reproduced exactly: near-identical neighbour pairs 842 -> 13 by casting; ignoring rhythm 1,185 -> 1,160.
- FALSIFIED: "the shape's own physics makes icons distinct." With body: 601 before casting, 45 after, 1,325 ignoring rhythm. Similar drawings have similar physics. Another icon's modes score better (365, 9, 1,155). Body stays only for realism, which so far has only been judged by one reviewer looking at strips (`prototype2/strip-*.png`).
- Neon's automatic verbs reproduce but fail by eye (jar plunges, tennis ball and engine ring, cactus draws). Use the written vocabulary instead.
- Neon's 9.6x speedup did not reproduce under load on this machine (2.3x, 1.2x). Treat as unproven.
- Curve sampling in the browser cost 408 ms to start one body play at 4x throttle. Moving control points instead: 5 to 9 ms. 4,536 drawings convert; differences are edge anti-aliasing (7 drawings exceed 96/255 on more than 0.1% of pixels) and exist only mid-motion.
- Main thread per frame at 4x throttle, 500 icons, load average about 20: idle 1.4 to 2.3 ms, 1 icon 8 to 12, 5 icons 13 to 16 with body, 24 icons 24 to 34. p95 frame gap 17 to 22 ms up to 5 icons. Isolation (`contain`, `will-change`) made no measurable difference.
- Player 2.7 KB gz. Runtime curve converter 1.9 KB gz (or ship converted curves, about 900 B/icon).

## Known gaps
Interruption mid-play restarts the action (fill level is continuous, pose is not). No SSR, custom element or React binding built. Reduced motion written, not tested. No physical phone. Support (hang, stand, held by a pole) is guessed from geometry only. Verbs were judged by one model, not people. Weights thin/light/bold untested.
