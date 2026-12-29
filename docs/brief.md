# Design brief: animated Phosphor at library scale

You are one of two independent designers. The other one has this same brief and you will not see each other's work until later. Do not look for or wait for the other proposal.

## What exists
- Repo: `this folder` (working name). Read `prototype/src/engine.js`, `prototype/src/build.mjs`; view `prototype/sheet.png` (each row is an icon, columns are moments of the outline to fill transition); open `prototype/demo.html` if you can.
- `vendor/phosphor-core/raw/{regular,fill,duotone,thin,light,bold}`: official MIT art, 1,512 icons x 6 weights. In `raw`, outline icons keep live strokes with separate elements (1 to 6+ per icon; 117 icons have one element). `vendor/phosphor-core/src/icons.ts` has name, tags and categories for every icon.
- `vendor/pa` (phosphor-animated, 163 icons) and `vendor/iconimate` (220 icons): the free competitors. Lordicon is the paid quality bar: each icon has in / hover / loop / morph animations, authored by hand.
- The prototype moves an icon outline -> duotone -> fill with two waves and pixel-matches the official art at rest. 12 icons have hand-written part motion; all others share one generic bounce.
- Audit (`prototype/tools/audit.json`, silhouette overlap of outline vs fill): 937 icons >= .95, 316 in .6-.95, 259 below .6.

## The problem
The shared bounce feels robotic and lazy. The owner wants every animation to feel personal to the thing drawn, and every SET of icons (a category, a product, a brand) to have its own character that suits its use. Hand-writing 1,512 unique animations is impractical, probably slow, and horrible to maintain. Find the way out of that trade-off.

## What a winning design must do
1. Personal: two icons side by side should not read as the same animation with a different picture. A bell should behave like a bell. Say how this holds for all 1,512, including the long tail nobody will hand-tune.
2. Customizable at every level: whole app, set/brand, single icon, single use. State the actual API a React developer and a plain HTML user would write.
3. Extensible: adding a new motion, a new icon, a new set, or a new Phosphor release. State exactly what a contributor writes and in how many lines.
4. Maintainable: one owner per rule. Say what breaks when Phosphor updates its art and how that is caught automatically.
5. Fast: 200 to 1,000 icons idle on a page with a few animating, on a low-end Android phone, inside React apps. State bytes per icon, cost at rest, cost per frame, and what runs on the main thread.
6. Keeps: pixel-exact official art at rest; outline/duotone/fill transition; interruptible without jumps; works with currentColor and any size; reduced-motion; SSR; no design where only React works.

## How to work
- Be radical. Incremental tweaks to the prototype are not wanted. Implementation time is not a constraint. You may combine several theses.
- Research first: papers (character animation, motion semantics, rigging, retargeting, vibration, perception), shipped systems, open-source code, browser rendering internals. Cite only what you opened, with URL. Mark anything you could not check UNVERIFIED.
- Probe before you claim. If a claim is measurable (rig inference accuracy over the 1,512 icons, frame cost, bytes), write a small script and measure it. Put scratch work only under your own folder given in your task. Do not edit anything else in the repo. No git commits, no publishing, no dependency installs into the repo (your own folder is fine). A headless Chromium is at "$AGENT_BROWSER_EXECUTABLE_PATH".
- Do not start other agents.

## Deliverable: `proposal.md` in your folder, at most ~1,800 words
1. First-principles reframings (3 to 6), and the one you bet on.
2. The architecture: mechanism, data model, and a real worked example for `bell`, `trash`, `wifi-high`, and one obscure icon nobody would tune.
3. API sketches for each customization level.
4. Evidence: probes with numbers and how to rerun them, and sources.
5. The three strongest reasons this could fail, and the cheapest experiment that would kill it.
6. Ideas rejected, one line each.
