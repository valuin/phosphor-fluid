# Pass 2: judge a revised family

Another model revised `src/scores/<family>.txt`. You are the second pair of eyes with a very high bar, and you fix what you reject. Read `docs/writing-scores.md` (all) and `batches/pass2/revise-brief.md` (the questions). Do not read their notes until you have formed your own view.

1. Render every icon of the family, about 30 at a time, in `select` and `unselect`, then `outline` and `filled`. Look frame by frame, siblings side by side.
2. Verdict per icon: **keep** or **fix**. Fix when: the fill comes from a place the picture does not explain, or lands before or after the impact; fill and action pull different ways; the motion says the opposite of the icon; opposites are not mirrors; states of one object tell different stories; line and fill part while both are visible; something tears, leaves specks or vanishes; it is generic although the object does something; it is too much for daily use; or a `pour` is missing where there is a cause.
3. Fix the line yourself in the same file. Leave good ones alone; do not restyle to taste.
4. Same finish as in the revise brief: check in regular, bold, light and thin, interrupt-check, `node tools/scan.mjs '' <file>` (guide, "Size": nothing too small to see or too much at 24 px without a reason), `node tools/specks.mjs <file>` (loose bits left in the filled drawing), and look again at what you changed.
5. Write `batches/pass2/<family>/judge.md`: counts kept and fixed, a table of fixes with reasons, icons still weak, faults in the player, compiler or guide with the exact line that shows them.

Same rules as the revise brief. Final message: counts, check results, still weak, tool faults, and whether you would ship this family.
