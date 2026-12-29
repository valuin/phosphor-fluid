# Pass 2: revise a family

Two judges assessed the motion. The player and the language now do what they asked for. You bring one or two families (`src/scores/<family>.txt`) up to that standard. You own those files; nobody else edits them.

The owner's bar: "an arrow pointing right should have its fill transition from the left: those kind of logic and microinteraction aesthetics that we need to hammer down". Motion must feel personal to the object, never robotic or lazy, and still pleasant the 50th time.

## Read first
1. `docs/writing-scores.md`, all of it. The section on the fill and "Motion logic" are new and are the law here.
2. `batches/pass2/opus/report.md` and `batches/pass2/fable/report.md`, sections (a), (b) and (e): why. Where they differ from the guide, the guide wins (there is no `flat` any more; straight is the default).
3. `batches/pass2/examples.txt`: both judges' own lines for 141 icons. Use the better one when an icon of yours is in it, or beat it. They were written before `on`, `through` and `unsweep` existed: add those.

## Do
Look at **every** icon of your family, siblings next to each other, about 30 at a time:

    node tools/strip.mjs <out.png> select src/scores/<family>.txt <icon ...>     outline to filled
    node tools/strip.mjs <out.png> unselect src/scores/<family>.txt <icon ...>   the way back
    ... outline | filled                                                          hover and press in each look
    ... --fine                                                                    twenty larger frames, one row per icon
    node tools/sheet.mjs <out.png> <icon ...>                                     part numbers and the filled drawing

For each icon ask, in this order:
1. What is it, what does it do, what would cause it to fill? Give it a `pour` by the table, or decide that it needs none. A missing `pour` is a decision, not an oversight.
2. Do fill and action tell one story, in one direction and rhythm? Does the solid land on the impact?
3. Is the movement right: cause first, true pivot, true direction, true weight, mirrored against its opposite, readable as a state among its siblings? Does anything say the opposite of the icon?
4. Is it beautiful and calm enough for daily use? Is it generic (plain pop, tilt or wiggle of the whole) although the object does something? Then give it its own idea. Are line and fill apart while both are visible? Merge them.
5. Leave what is already good. Do not restyle to taste.

Plan family by family before writing: the fullest state or the plainest member first, the rest derived from it.

`name@bold` / `@light` / `@thin` lines change only that weight's outline. When you give the regular outline a new idea, bring them along.

## Finish
- `node tools/check.mjs <file>` with 0 remarks, then the same with `--weight=bold`, `--weight=light`, `--weight=thin`. Do not weaken an idea only to please the checker; if a remark is wrong, say so.
- `node tools/interrupt-check.mjs <file>` ends with 0 over 2%.
- `node tools/scan.mjs '' <file>`: nothing too small or too much at 24 px, or a reason in the notes (guide, "Size").
- Look at every changed icon once more in `select` and `unselect`.
- Write `batches/pass2/<family>/notes.md`: counts (looked at, given a pour, motion rewritten, kept), a table of rewritten motions with the reason in a few words, icons still weak and why, tool faults with the exact line. Put images in the same folder.

Rules: edit only your `src/scores/` files and your notes folder. No edits to tools, docs or `src/*.js`. No commits, installs, network, servers or sub-agents. Set `AG_BROWSERS=2`; other agents share this machine. Keep commands under two minutes.

Final message: counts, check results, the best five and the weakest five, tool faults.
