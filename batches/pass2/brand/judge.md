# brand: judge

74 logos judged in `select`, `unselect`, `outline` and `filled`, frame by frame, then by eye in bold, light and thin. **39 kept, 35 fixed.** 34 of the fixes change the main line; `dev-to-logo` only gained a bold line. Three existing bold lines changed with their main line (`microsoft-outlook-logo`, `microsoft-teams-logo`, `soundcloud-logo`).

The file as I received it is `judge-img/before.txt`. Pictures: `su*`, `of*` as received; `f1`-`f4` the fixed logos in select and unselect from the final file; `w1`-`w15` all 74 in bold, light and thin; `z-*` close-ups.

## Checks on the final file

| check | result |
|---|---|
| `check.mjs` regular, bold, light, thin | 74 icons, 0 remarks, in each weight |
| `interrupt-check.mjs` | 2960 interruptions, 0 over 2% |
| `scan.mjs ''` | 0 under 18, 0 over 150, outline and filled; no ink outside the box (as received: 6 logos spilled) |
| `specks.mjs` filled | 4 listed, down from 9; none is a tear (below) |
| `specks.mjs` outline | 1 listed (`linux-logo`, the blink) |
| `duotone-check.mjs` regular, bold | 592 ends, 0 over 4% |

Specks still listed, and why they stay:

- `dropbox-logo`: the two top boxes lift 15 units, so the mark is in three pieces for a moment. That is the motion, not a speck.
- `linux-logo`: the eyes blink. Known false alarm.
- `microsoft-powerpoint-logo`: the slice line swings up and opens a wedge next to the fixed line. The wedge is the idea.
- `tidal-logo`: 2 to 4 pixel pinholes at 256 px where the diamonds touch corner to corner while they ride the wave. Far below one pixel at 24 px. Left.

## Fixes

| logo | what was wrong | what it does now |
|---|---|---|
| `amazon-logo` | Arrow tip left the frame (x about 259) and stood outside the disc until the fill had passed. | Smile flicks 6 degrees, the `a` hops, and the fill travels up-right, the way the arrow points, so the tip is covered last and at once. |
| `behance-logo` | Bar over the `e` stood outside the tile at the end of a rightward fill. | Same hop; fill rises from below. |
| `codesandbox-logo` | Box squashed 6% on landing. A logo should not bend. | Lands with a small rigid dip. |
| `dev-to-logo` (bold only) | In bold the hopping letters ran into the badge border. | Bold line hops 8 instead of 14. |
| `facebook-logo` | No fill route although the `f` leans from its foot. | `pour out`. |
| `figma-logo` | Two blobs slid sideways and tore the filled drawing into steps. | The circle pops in place, the mark lifts. No tear. |
| `framer-logo` | Jab of 18 left the frame. | Jab of 8. |
| `github-logo` | Tail back-swing left the box. | Tail tilts and returns, no back-swing. |
| `goodreads-logo` | Travelling gap turned the `g` into an `a`. | Tail drops, bowl pops. |
| `google-play-logo` | Jab of 20 left the frame. | Jab of 8. |
| `google-podcasts-logo` | Outer bars grew 20% and left the frame. | Inner bars 20%, outer bars 6%, later. |
| `lastfm-logo` | Travelling gap erased up to 42% of the one-stroke mark; it read as another letter. End of the stroke stood outside the tile. | The mark hops; fill rises on landing. |
| `linktree-logo` | Crown slid up and grew 17%: top arm left the frame, and a stub stood above the tile. | Stem nudges up, crown bursts 16% from its hub with a 10 degree twist; fill spreads from the hub. |
| `mastodon-logo` | The two halves of the `m` hopped one after the other and split the filled letter. | The `m` hops as one. |
| `meta-logo` | Travelling gap broke the loop; unreadable mid-way. | The loop see-saws 9 degrees; fill rises. |
| `microsoft-excel-logo` | No fill route. | `pour right`, plate first. |
| `microsoft-outlook-logo` (+bold) | Envelope flap slid alone and left a tab on top of the plate. | The `O` pops, the mark lifts; `pour right`. |
| `microsoft-powerpoint-logo` | No fill route. | `pour right`. |
| `microsoft-teams-logo` (+bold) | Heads slid alone: jagged tears in the fill, and the top head reached the frame edge. | The `T` pops, the mark lifts; `pour right`. |
| `microsoft-word-logo` | Travelling gap turned the `W` into `N` and `V`. | The `W` pops, the two text lines are written left to right; `pour right`. |
| `notion-logo` | Lift and lean, the same move as patreon, nothing to do with the mark. | A letterpress stamp: the `N` presses down, the ink arrives from above on impact. |
| `patreon-logo` | Lift and lean again. | The blob wobbles on its foot like jelly. |
| `paypal-logo` | Front `P` slid alone: a hairline nick at its foot when filled. | Both letters step forward together. No nick. |
| `phosphor-logo` | Two parts slid apart: jogs and gaps in the filled mark. | The mark pops from its hub; fill spreads from the hub. |
| `reddit-logo` | Antenna ball swung into the ear. | Swing 12 instead of 20. |
| `skype-logo` | Travelling gap turned the `S` into a `3`. | The `S` pops while the bubble rocks. |
| `soundcloud-logo` (+bold) | Cloud grew out of the right edge. | Grows from its right foot, towards the bars. |
| `spotify-logo` | Fill started inside the disc and drew a fourth arc under the three. | Fill starts at the bottom edge. |
| `square-logo` | Slow left-to-right wipe showed a stepped frame. | Fill spreads from the centre when the inner square lands. |
| `stack-overflow-logo` | Top sheet stood above the tile at the end of a rising fill. | Fill runs left to right. |
| `steam-logo` | No fill route although the crank turns. | `pour unsweep` around the hub. |
| `threads-logo` | Travelling gap plus pop: unrecognisable mid-way. | The coil winds 14 degrees and springs back. |
| `wechat-logo` | Back bubble popped alone: ragged edge where the bubbles overlap. | Both bubbles pop from the front tail, the front one's eyes glance at the other. |
| `windows-logo` | Panes pinched 28%: distortion. | Panes slide 8 apart and close. |
| `x-logo` | The two strokes scissored 9 degrees each way: the letter changed shape. No fill route. | Rigid 10 degree strike; fill runs down-right along the thick stroke. |

## The same fault elsewhere

- **Travelling gap (`flow`) on a mark.** Fixed: lastfm, meta, threads, skype, goodreads, word. No `flow` is left in the file.
- **Fused filled parts moved alone.** Fixed: paypal, figma, phosphor, teams, outlook, wechat, mastodon. Left: tidal (pinholes only), codepen (whole-mark move already chosen by the reviser for this reason).
- **Ink leaves the frame.** Fixed: amazon, framer, google-play, google-podcasts, linktree, github, soundcloud (regular and bold), teams. None left: scan spill is 0 for all 74.
- **Outline outside the filled tile at the far end of the fill.** Fixed: amazon, linktree, lastfm, meta, behance, stack-overflow. Left: pinterest (the stub is the 4 to 8 unit round cap of the pin; the only stub-free routes contradict the pin dropping) and app-store (mid-travel, brief).
- **Distortion.** Fixed: windows, x, codesandbox. Left: sketch (`pinch 42` on the facet reads as the gem turning; the outline of the gem does not change).
- **No `pour` where there is a cause.** Added: facebook, excel, outlook, powerpoint, teams, word, steam, notion, x. Default rise kept on purpose: discord, github, gitlab, gitlab-simple, linux, ny-times, patreon, reddit, tiktok, tumblr. These are creatures or free-standing glyphs with no direction of their own, and rising from the ground matches how they stand.

## Answers to the points raised

- `codepen-logo`: kept (lift and tilt). Moving the inner bars alone leaves stray bars in the fill. Still weak.
- `threads-logo`, `meta-logo`, `lastfm-logo`: yes, the gap turned each into something else. All three replaced.
- `paypal-logo`: nick removed by moving both letters together.
- `coda-logo`: kept. I found no better idea; it shares "jab right, fill right" with replit and google-play.
- `patreon-logo`, `notion-logo`: better ideas found (wobble, stamp).
- `amazon-logo`: fixed as above.
- `google-logo`: kept. The G rocks back and the fill sweeps the way a G is written. The thin line at the end is the closing wedge of the sweep, not a tear.
- `windows-logo`, `x-logo`: both distorted the mark; both fixed.

## Still weak

- `coda-logo`, `replit-logo`, `google-play-logo`: three unrelated marks with the same jab-right recipe.
- `codepen-logo`: generic lift and tilt.
- `stripe-logo` and `youtube-logo`: same recipe.
- `microsoft-teams-logo`, `microsoft-outlook-logo`: now tear-free, but "letter pops, mark lifts" says nothing about people or mail. Blocked by the fused parts (below).
- `phosphor-logo`: plain pop.
- `pinterest-logo`: short stub outside the tile during the fill.
- `dev-to-logo` in bold: the filled letters still hop 14 while the bold outline hops 8, because a bold line changes only the outline. The two differ by up to 6 units for the few frames both are visible.
- `tidal-logo`: pinholes at the corners.

## Faults in the tools, player and guide

1. **Parts the sheet calls separate are fused in the filled drawing.** `tools/sheet.mjs` prints "filled: cut out, moves on its own" (or lists the part as solid), yet moving the part alone tears it. Lines that show it: `paypal-logo: 1 slide 10,8 0-78`, `figma-logo: 1 slide 11,0 0-68`, `phosphor-logo: 3 slide 12,0 0-76 ; 1 slide 0,12 12-86`, `microsoft-teams-logo: 5/6 slide 0,-12 0-76`, `microsoft-outlook-logo: 3 slide 0,-13 0-76`, `wechat-logo: 3 pop 12 @40,176 0-60`, `mastodon-logo: 1/2 jab 0,-14 0-78`, and, from my own trial, `amazon-logo: fill 0,2 strike -6 @128,89 0-78` (the smile's mask takes the foot of the `a`). The lifting is at `src/player.js:57` (`LIFT = 26, PIECE = 30, SHARE = 48`).
2. **`specks.mjs` misses attached tears.** It listed none of figma, phosphor, mastodon, wechat or outlook as received, although each shows a step, tab or ragged edge at 150 px. It only counts islands and pinholes.
3. **`check.mjs` passed lines that leave the frame**: `framer-logo: all jab 0,18 0-78`, `google-play-logo: all jab 20,0 0-78`, `google-podcasts-logo: 3/1,4,5,7/0,2,6,8 pop 20 @128,128 0-88`, `amazon-logo: line 0,2 tilt -11 @132,72 10-86`. Only `scan.mjs` showed them, as spill.
4. **`flow` has no gap size.** `src/player.js:56` has `g = .42 * Math.sin(Math.PI * w)`: up to 42% of the path is missing mid-way. On a one-stroke mark that destroys the letter (`lastfm-logo: 0 flow 1 0-90`). A gap parameter would make `flow` usable on logos. The guide should say not to use it on a single-path mark.
5. **The fill front eases out across the box of all ink**, `src/player.js:46` (`(half + 10) * (2 * t - 1)`). Outline that stands outside the filled tile at the far end of the route stays visible through the slow tail (`amazon-logo: ... pour right 0-34`, `linktree-logo: ... pour up on 1`).
6. **`blink` on a welded solid shows the mask seams** as a grey square. Seen in my own trial `phosphor-logo: 0 blink 55`, not in the received file.
7. **A `@bold` line cannot change the filled moves**, so a bold-only amount leaves line and fill apart (dev-to above). Either let it, or say so in `docs/writing-scores.md`.

## Ship?

Yes. Every check passes in four weights, nothing tears or leaves the frame, and no logo loses its shape. The weak ones above are dull rather than wrong.
