# Reviewing a finished batch

Another writer scored batch NN (`src/scores/batch-NN.txt`). You are the second pair of eyes, and you fix what you reject. Read docs/writing-scores.md first.

1. Render the batch 40 icons at a time with tools/strip.mjs, once `outline` and once `filled`, into batches/NN/review/. Look at every row, frame by frame.
2. Give each icon a verdict, for outline and filled separately: **keep** or **rewrite**. Reject when: you could not tell which icon it is from the motion; the motion is generic (a plain pop, tilt, blink or wiggle of the whole icon) although the object has something it does; parts come apart, leave specks or slide out of their container; a hard object squashes like rubber; the event is too faint to see at 24 px; the family difference is missing (every arrow, file, folder or chat doing exactly the same thing regardless of its symbol or direction).
3. **Filled drawings need the most work.** After most of these were written, cut-outs became movable on their own: a needle in a dial, a check mark in a tile, a seam on a ball, an arrow in a circle. Filled arrows also move apart from the line or box beside them. Many scores still use `fill all ...` as a workaround. `node tools/sheet.mjs` now says "cut out, moves on its own". For every `fill all` clause, try the outline's own idea without the `line`/`fill` prefixes first, and keep the simpler shared line when it reads well.
4. Replace rejected lines in `src/scores/batch-NN.txt`. Leave good ones alone; do not restyle to taste. Then run tools/check.mjs on the file in regular and with --weight=bold until both say 0 remarks, and look at the rewritten rows again.
5. Write batches/NN/review.md: how many kept and rewritten (outline, filled), and a table of rewritten icons with the reason in a few words. Then a short list of icons that are still weak and what stops them.

Rules: change only src/scores/batch-NN.txt and files in batches/NN/. No edits to tools or src/*.js; report tool faults with the icon and the score line that shows it. No commits, installs, network, servers or sub-agents. Keep commands short; other agents share this machine.

Final message: counts, both check results, still-weak list, tool faults.
