# Pass 2, family `education` (19 icons)

| | Icons |
|---|---|
| Looked at (select, unselect, filled) | 19 |
| Given a `pour` | 18 |
| No `pour`, on purpose | 1: books (one leans on the other; nothing causes a fill) |
| Motion rewritten | 17 |
| Only times trimmed | 2: books, certificate |

Checks: `check.mjs` 0 remarks in all four weights. `interrupt-check.mjs` 760 interruptions, 0 over 2%. `duotone-check.mjs` 152 ends, 0 over 4%. `scan.mjs`: none under 18, none over 150. Bold, light and thin were only checked by the tool.

| Icons | Now | Why |
|---|---|---|
| book, book-open, book-open-text | pages turn at the spine, ink runs from it | line and fill had different sizes |
| book-open-user | reader looks left, then right, then a page turns | only 9 pixels moved once the tilt of the whole was gone |
| book-bookmark, bookmark, bookmark-simple, bookmarks, bookmarks-simple | drop in from above, ink lands with them | some rose first; line and fill differed |
| chalkboard, chalkboard-simple | the eraser wipes left and the ink follows it | filled board swung on a hinge or hopped |
| chalkboard-teacher | head turns to the board | line and fill differed |
| exam, lectern | A, then plus / text written after the ink | five clauses / fill rose from below |
| graduation-cap, student | cap is tossed, ink rises with it | cap was over 150 pixels; student had two stories |
| video | the progress bar runs out again and the picture fills with it | fill rose from below |

Still weak: chalkboard filled (the eraser is not a part of the filled drawing, so the whole board shifts), bookmarks filled (the two merge while together), books (kept, plain).

Tool fault: `chalkboard: 2 slide -48,0 0-80` moves nothing in the filled drawing, although the eraser is visible there as a cut-out (part 2 is reported absent).
