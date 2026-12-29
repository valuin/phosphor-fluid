# Pass 3: the moments that have no motion yet

You are one of two judges working separately. Assess, then prove your answer with a working copy. Read `docs/writing-scores.md`, `docs/design.md`, `docs/sdk.md`, `src/player.js`, `src/listen.js`, `src/score.js`, `src/element.js` and `src/react/`. The React package in `src/react/` is the main product: a drop-in for `@phosphor-icons/react`.

## 1. One icon replaces another
Interfaces do this constantly: play to pause, eye to eye-slash, copy to check, list to x, sun to moon, speaker-high to speaker-x, lock to lock-open, bell to bell-slash, microphone to microphone-slash, plus to minus, caret-down to caret-up, heart to heart-break, folder to folder-open, wifi-high to wifi-slash. Today a new `name` (element) throws the old drawing away, and in React `{on ? <PauseIcon /> : <PlayIcon />}` removes one component and mounts another: a hard cut, in the one place where users look for confirmation.

Answer: what should happen, by kind of pair (same object with a slash; same object in another state; a result such as copy to check; opposites; unrelated)? What stays, what leaves, what arrives, in which direction, how fast? Can it be derived from the drawings and existing scores (shared strokes stay, a slash is drawn across, a caret turns over), so that nobody writes 1,512 x 1,512 lines? Where is a written line worth it?

And for React: how does a developer ask for it? The best answer needs no new code for the conditional people already write. If that cannot be done safely (two components, two refs, StrictMode, server rendering), propose the smallest addition that fits the five optional props in `docs/sdk.md`, and say what it costs.

## 2. Waiting
`spinner`, `spinner-gap`, `spinner-ball`, `circle-notch`, `arrows-clockwise`, `cloud-arrow-up`, `hourglass`, `download-simple` and others stand for something in progress, but every icon plays once and stops. What should "busy" look like, how does it start without a jerk, and how does it end: stop, or land on a result (spinner to check)? Which icons may loop, and which never?

## 3. The other two corners
- **Duotone**: look at 60 icons from different families in `strip.mjs` terms, outline to duotone to filled and back. Is it as good as outline and filled? 107 icons (arrows, carets, wifi, cell signal, halves) have a duotone line of their own, which now gives way along the edge of the fill: does that look right?
- **Slash icons** (36, `*-slash`): do they tell one story, that the thing is off? Propose one rule and lines for all 36.

## Limits
At rest the host still holds the untouched official SVG. An interruption never jumps. Reduced motion changes at once. No new dependency. At most 1 KB gzipped more, say what you use. Works in Chromium, WebKit and Firefox. The way in stays one line of data per icon.

## Deliver in `batches/pass3/<your folder>/`
`report.md` (rules first, then evidence, then what still frames cannot show), changed copies of the source files you needed, a demo page `demo.html` (self-contained, under 400 KB) with at least 14 pairs and 6 waiting icons, before and after side by side, with a slow-motion switch, and strips you looked at yourself. Test interruptions in the middle of a swap in both directions.

Edit nothing outside your folder. No commits, installs, network, servers or sub-agents. `AG_BROWSERS=2`, commands under two minutes.
