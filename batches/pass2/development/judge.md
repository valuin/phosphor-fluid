# development: judge

29 icons judged in `select`, `unselect`, `outline` and `filled`, with close-ups of the doubtful ones. **25 kept, 4 fixed.** No `@weight` line changed.

Checks after the fixes: 0 remarks in regular, bold, light and thin. Interrupt check: 1,160 interruptions, 0 over 2%. Size at 24 px: nothing over 150; under 18 only markdown-logo, 17 in both looks, kept as a logo.

Images are in `judge-img/`: `select-*`, `unselect-*`, `outline-*`, `filled-*` (whole family, before the fixes), `sheet-git.png`, `fine-git-*` and `z-*` (close-ups and trials), `after-*` (fixed icons). `before-judge.txt` is the file as the reviser left it.

## Fixes

| Icon | Was | Now | Why |
|---|---|---|---|
| git-merge | `2 pop 34 @208,144 0-42 ; 3 draw 6-86 ; 1 pop 34 @80,56 34-84 ; pour out @80,56 on 3` | `... ; 3 flow 1 6-80 ; ...` | `draw` erased the whole path, trunk included, so three nodes stood alone from 25% to 45%. With `flow` a gap runs from the merged branch into the top node and on down the trunk; the path is never gone. |
| git-branch | `4 pop 34 @80,192 0-42 ; 0 pinch 30 @80,128 4-66 ; 3 slide -36,0 4-66 ; 3 pop 34 @200,64 42-90 ; pour out @200,64 on 4` | `4 pop 34 @80,192 0-42 ; 0 flow 1 10-70 ; 3 pop 34 @200,64 40-92 ; pour out @200,64 on 3` | The branch was squeezed like rubber and its node dragged to the trunk and back. Now it is the same act as git-commit, git-fork, git-merge and tree-structure: source node, a gap runs along the branch, the new node swells and fills. The trunk stays whole. |
| graphics-card | `... ; pour up 2-36` | `all jab 0,14 0-60 ; line 5 turn 360 @176,120 0-90 ; line 7 turn 360 @80,120 0-90 ; pour down on 1` | The fill rose against the push and was complete before the card was seated. Now it comes down with the push and is solid when the card lands (guide: "drops, is pinned, stamped or clicks shut"). `@bold` needs no change. |
| webhooks-logo | `all tilt 22 @128,136 0-80` | `all tilt 18 @128,136 0-80` | A whole-icon tilt may be 18 at most, and a logo should be restrained. 126 px at 24 px before, 111 now. |

Both git lines are the reviser's own first versions; they were written around the `flow` jump.

## The points I was asked to look at

- **git-merge, git-branch**: `flow` restored, see above.
- **graphics-card**: fill route fixed. Its fans still spin only in the outline, see below.

## Still weak

- graphics-card: in the filled look only the push is left. The fans cannot turn there (two faults below).
- git-merge, git-branch: the gap of `flow` is long. For one frame git-merge has lost its whole diagonal. 24 and 25 px in outline, 19 in filled: over the limit, but the quietest of the git icons.
- git-diff: two arrows slide past each other; the fill is the default one.
- markdown-logo: 17 px, under the limit.
- binary: a hop. Nothing in it says "counting".
- robot: fills from the antenna (`pour down on 1`), where the guide's table gives people and rigid objects no pour. Kept, because the antenna is a cause one can see.
- terminal fills `right` and terminal-window `down`. Each is defensible (a symbol on a tile, a window from its title bar), but they are siblings.

## Faults in the player, compiler or guide

- **`flow` jump: fixed.** `git-branch: 4 pop 34 @80,192 0-42 ; 0 flow 1 10-70 ; 3 pop 34 @200,64 40-92 ; pour out @200,64 on 3` jumped 10.9% and `git-merge` with `3 flow 1 6-80` 6% in the reviser's run. Both are at 0 over 2% now.
- **Filled look, a turning hatch leaves a copy behind.** `graphics-card: all jab 0,14 0-60 ; 5 turn 180 @176,120 0-90 ; 7 turn 180 @80,120 0-90 ; pour down on 1`: each fan shows an X, the turning bar over one that stays (`judge-img/z-gc-try3-fill.png`). This is why the turn is `line` only.
- **Filled look, `flow` does nothing on that hatch.** `graphics-card: all jab 0,14 0-60 ; fill 5,7 flow 1 0-90` measures 77 px in filled at 24 px, against 78 without the clause (`judge-img/try5.json`, `try6.json`).
- **Player, length of the `flow` gap.** `git-merge: ... 3 flow 1 6-80 ...`: at about 35% the gap covers the whole diagonal (`judge-img/z-git-after.png`, frame 4).

Judged from still frames in Chromium. Speed and bounce were not watched live.
