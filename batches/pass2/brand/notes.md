# brand: pass 2

74 logos looked at. `before.txt` holds the old scores; `img/b1-b3` show them in select, `img/final-*` the new ones (select and unselect), `img/h1`, `h2` filled (before the last fixes to amazon, codepen, discord, dropbox, figma, paypal, tidal and wechat: see `f5`-`f7`), `img/bold.png` the bold outlines with a line of their own.

| | |
|---|---|
| Given a `pour` | 55 |
| No `pour` line, on purpose (default rise) | 19: discord, facebook, github, gitlab, gitlab-simple, linux, the five microsoft logos, notion, ny-times, patreon, reddit, steam, tiktok, tumblr, x |
| Motion clauses changed | 63 (some keep the old idea, made larger or simpler) |
| Same clauses, retimed or resized | 10: dribbble, github, google-play, lastfm, medium, pinterest, read-cv, square, telegram, whatsapp |
| Motion unchanged | 1: facebook |
| `@bold` lines | 9 before, 10 now |

## Checks

| Check | Result |
|---|---|
| check, regular / bold / light / thin | 0 remarks each |
| interrupt-check | 2,960 interruptions, 0 over 2% |
| scan at 24 px | none under 18, none over 150, outline and filled (before: 14 and 19 too small, 3 and 3 too much) |
| duotone-check | 0 over 4% |
| specks, regular filled | 9 listed, see below |

## Rewritten motions

| Logos | Now | Why |
|---|---|---|
| amazon | the smile swings from a to z, the a lifts | a gap ran through a thin arc: 8 px |
| android, reddit, snapchat | the body moves, antennae or arms lag behind | only the small parts moved, or a plain float |
| discord, twitch, wechat | head tilts, or bubbles pop from their tail; eyes or bars narrow with it | the blink alone was 3 to 10 px |
| wechat | back bubble speaks, front one answers | as above |
| angular, youtube, stripe | symbol pushes, tile follows | letter or play sign moved alone, or the tile only tipped |
| apple | hangs and swings from its stalk, leaf flicks | leaf alone: 7 px |
| app-store | sticks part and assemble in the outline; swell together in the filled drawing | faded in turn |
| apple-podcasts, google-podcasts, spotify | sound goes outward from its source | fading as the event |
| behance, dev-to, linkedin, mastodon | letters rise in reading order | only an accent moved, or five clauses |
| codesandbox | box hops and lands | plain slide |
| dropbox | lid lifts, box sinks a little | five separate clauses |
| fediverse | nodes swell in clockwise order, fill follows | blinking links |
| figma, phosphor | parts slide apart and join | faded in turn; three parts were erased at once |
| google | G turns counter-clockwise, fill runs with it | plain tilt, fill rose from the floor |
| google-photos, open-ai, slack | a push and back to rest; slack's drops swell in turn | full turns: 185 to 201 px |
| coda, framer, replit, google-drive, twitter | move the way the mark points; drive goes up | tilts, or slides against the shape |
| excel, word, powerpoint, outlook, teams | rows spread; text scrolls; pie slice turns; letter rises from envelope; people bob; the plate letter answers | x turned through a plus, W and P's surroundings were still or erased |
| ny-times | the T leans like a pen, its flourish lifts | flourish was erased |
| sketch | inner facet narrows, as when a gem turns | plain tilt |
| soundcloud | bars ripple, cloud answers | bars alone: 12 px |
| stack-overflow | sheets lift in turn, tray settles | 9 px |
| steam | crank turns in its ring, same in line and fill | line and fill moved apart |
| tumblr | tips on its foot and recovers | plain slide |
| windows | casements open toward their hinges | blinked |
| x | the two strokes open like scissors about the crossing | plain tilt |
| goodreads, skype | a gap runs along the letter; the body moves a little | plain tilt; the S was erased |

## Still weak

- **codepen**: lifts and tilts as a whole. Opening it into two halves was better in outline, but left stray bars in the filled drawing.
- **coda, patreon, notion**: one shape, so only the whole can move.
- **meta, lastfm, threads**: the travelling gap is wide; for a few frames the letter is incomplete (threads looks like a c).
- **paypal**: a hairline nick at the foot of the front P in the filled drawing.
- **amazon, stack-overflow, behance, lastfm**: the outline is larger than the filled tile, so line ends stand outside the tile until the fill has passed.

`specks` list: discord, linux and powerpoint show single frames of a blink or moving slice; dropbox is the lid leaving the box; lastfm, meta, threads are the travelling gap; tidal and teams are 1 to 8 px; paypal is the nick above.

## Tool faults

The sheet lists these filled parts as solid or "cut out, moves on its own", but they are fused with a neighbour, and moving them alone leaves a remnant. `check.mjs` reported only the first.

    amazon-logo: fill 1,3 slide 0,-9 0-70
    app-store-logo: 2,3 slide -9,-6 0-80 ; 0,1 slide 9,-6 0-80 ; 4,5 slide 0,10 0-80
    codepen-logo: 2,5 slide 0,-11 0-78 ; 3,4 slide 0,11 0-78 ; 0,1 dip -34 0-78
    dropbox-logo: 0,1 slide 0,-12 0-74 ; 2,3,4 slide 0,8 0-74
    figma-logo: 4 slide 0,13 16-86
    paypal-logo: 1 slide 10,8 0-78
