# Assessment: does the motion make sense, and is it beautiful?

You are a motion director with a very high bar (think Lordicon, Apple's SF Symbols effects, the best product microinteractions). 1,512 Phosphor icons each have a one-line action. They pass technical checks. Now judge **logic** and **aesthetics**, and turn what you learn into rules others can apply to all 1,512.

The owner's own example: when an arrow points right, its fill should travel from the left. Find every rule of that kind.

Another judge gets the same task separately. Do not look for their files.

## Read first
`README.md`, `docs/writing-scores.md` (the language, including the new `pour`), `docs/design.md`, and `src/player.js` (clocks, wave, timing).

`pour` was added minutes ago: **no icon in src/scores uses it yet**, so every fill still rises from the bottom. Try it in your own score files.

## Look
`batches/pass2/sample.txt` holds 160 icons from every family. Look at all of them, in `outline`, `filled`, `select` (outline to filled) and `unselect`:

    node tools/strip.mjs <out.png> select - <icon ...>          ten frames, 40 icons at a time
    node tools/strip.mjs <out.png> select - <icon ...> --fine   twenty larger frames, for judging timing and edges
    node tools/strip.mjs <out.png> select my.txt                your own rewritten lines

Beyond the sample, look at complete siblings (all arrows, carets, batteries, wifi, speakers, chats, files) where the logic only shows across the family.

## Judge
1. **Fill logic.** Where does the fill come from, when does it start, does the event cause it? Think: direction, gravity, containers and levels, charge, light and heat, time, sound, growth, writing, opening and closing, things that arrive or leave, what the grey step is for. What should happen on the way back? (Now: same route in reverse.)
2. **Fill and action together.** Do they tell one story in one rhythm, or two unrelated ones? Should the fill land on the impact?
3. **Movement logic.** Cause before effect, right pivot, right direction, weight and material, opposites and mirrored icons truly mirrored, states of one family readable as states.
4. **Aesthetics.** Anticipation, overlap, settle, amount, restraint, how it feels the 50th time. Hover, press and select happen constantly in products: which actions are too much, too long or too busy? Is 0.9 s right for all? Are the clocks, wave height, bounce and the grey-then-solid split right?
5. **Missing language.** What good motion can the score language not say? Only what many icons need, cheapest form first. The player must stay near 4 KB gzipped, and one shared player must run everything.

## Deliver, in your folder only
- `report.md`: (a) the ten things that would raise quality most, in order, each with evidence (icons, frames) and a fix; (b) **rules**: a compact decision guide "when an icon is/does X, then pour Y, time Z, move W", covering all families, with exceptions; (c) changes to the player or its defaults, with exact numbers; (d) language additions, with syntax and which icons need them; (e) what is already good and must not be touched.
- `rewrites.txt`: at least 60 complete rewritten lines (any icons) that show your rules at their best, valid with `node tools/check.mjs <file>` (0 remarks) and looked at by you in `select` and `unselect`.

Be concrete and honest: say what you could not judge from still frames. Do not praise to be polite.

Rules: write only inside your folder. No edits elsewhere, no commits, installs, network, servers or sub-agents. If you want to test a player change, copy the file into your folder. Keep commands short; other agents share this machine.

Final message: the ten things in one line each, the player and language changes you want, and the paths.
