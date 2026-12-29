# development: pass 2

29 icons looked at. `before.txt` holds the old scores, `old-sel-1` shows them. `v2-select-*` and `small-*` (24 px) show the new ones; binary, code-block, git-branch and graphics-card changed afterwards, see `last-select` and `last-unselect`.

| | |
|---|---|
| Given a `pour` | 26 |
| No `pour`, on purpose | 3: git-diff (two opposite arrows, no single direction), markdown-logo, webhooks-logo (logos) |
| Motion rewritten | 25 |
| Same clauses, retimed or resized | 4: bug-droid, git-branch, git-diff, markdown-logo |
| Left exactly as it was | 0 |
| `@bold` lines | 2, was 3 |

Checks: 0 remarks in regular, bold, light and thin. Interrupt check: 1,160 interruptions, 0 over 2% (worst 0.8%, tree-structure).
Size at 24 px: nothing over 150. Under 18: markdown-logo, 17 in both looks. A logo; its arrow already drops as far as the tile allows.

## Rewritten motions

| Icons | Now | Why |
|---|---|---|
| brackets-*, code-simple, code | tile early, brackets close in on their content; the slash leans | brackets squeezed out of shape; slash erased |
| code-block | brackets open, the block behind gives way | frame erased; line and fill apart |
| binary | digits jump in two columns | digits shrank and faded |
| terminal, terminal-window | prompt darts, cursor blinks | too small to see |
| cpu | core first, then the pins signal in two sets, fill from the core | pins came before their cause |
| git-commit | line runs in, commit lands, line runs on | fill had no direction |
| git-fork, git-merge, git-pull-request, tree-structure | source, path, then the node that fills | order or direction of the path was missing |
| graphics-card | pushed into the slot, fans spin | fans too small to see; filled card shook |
| head-circuit | a thought runs down two wires, the head answers | wires erased |
| magnet, magnet-straight | pull toward the poles, fill the same way | fill rose whatever the direction |
| database | layers lift and settle | crowded |
| robot | head cocks, antenna wags, eyes blink; fill comes from the antenna | mouth and eyes too small to see |
| bug, bug-beetle | crawl up, legs working | fill was late |
| webhooks-logo | one small tilt | full turn of a three-part mark |

## Still weak

- git-merge: the three nodes stand alone while the path is redrawn (.25 to .45).
- graphics-card: fans spin only in the outline; the filled hatch cannot turn.
- git-diff: two arrows slide past each other; the fill is the default one.
- markdown-logo: under the size limit.
- binary: a hop. Nothing in it says "counting".

## Tool faults

- **`flow` jumps when it is interrupted after its middle.** `git-branch: 4 pop 34 @80,192 0-42 ; 0 flow 1 10-70 ; 3 pop 34 @200,64 40-92` jumps 10.9% at 10/24; `git-merge: ... 3 flow 1 6-80` 6%. Likely cause, from reading `src/player.js`: the leftover is measured to the nearest end, so it turns negative, and `dashes` wraps `draw` but clamps `flow`, which closes the gap at once. Not fixed here, since tools and player are out of bounds. `check.mjs` does not report it.
  The same jump, measured in other families, all left as they are: path 34%, threads-logo 12%, lastfm-logo 8.5%, meta-logo 7.9%, flow-arrow 7.9%, infinity 6%, wind 3.4%, globe-x 2.4%.
- `git-branch: 0 draw 6-74` leaves a thin sliver of the erased branch in the filled drawing. Avoided with `pinch` and `slide`.
- `graphics-card: 5 turn 360 @176,120 0-90` in filled turns one hatch over another that stays, an X. Avoided with `line`.

Judged from still frames in Chromium. Speed and bounce were not watched live.
