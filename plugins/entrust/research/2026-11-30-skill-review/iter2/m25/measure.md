# M2-M5 for review v1, against v0

Script `iter2/measure/measure.mjs` (sha256 3d420718...383ba, as frozen); v1 run: `node iter2/measure/measure.mjs iter2/review wt-08ee1d4 08ee1d4` -> `iter2/m25/v1.json`; v0 rerun on `iter1/review` prints `iter2/measure/v0.json` unchanged.

| figure | v0 | v1 | source |
|---|---|---|---|
| M2 steps at a block of a page file | 39 | 47 | v1.json M2.pageSteps |
| of them with `confirmedBy` | 0 | 4 | M2.pageConfirmed |
| steps in code | 33 | 40 | M2.codeSteps |
| of them with `confirmedBy` | 3 | 2 | M2.codeConfirmed |
| steps with `actor` | 0 | 54 | M2.stepsWithActor |
| routes with `links` | 0 | 3 | M2.routesWithLinks |
| M3 citations by the reference search | 1,167 in 76 files | 1,167 in 76 files | M3.citations, citingFiles |
| of them in `plugins/entrust/ISSUES.md` / in `research/` | 12 / 1,155 | 12 / 1,155 | M3.byFile |
| past the end of the cited file | 33 | 33 | M3.pastEnd |
| listed by the version's `ground.json` | 0 | 1,699 (`citations_more` 0) | M3.listedByScript |
| record places (`at`) in a citing file | 3 | 11 | M3.recordPlacesInCitingFiles |
| M4 blocks `scaffold` writes / in the record | 58 / 126 | 58 / 264 | M4 |
| typed by hand / in page files | 123 / 79 | 247 / 206 | M4.typedByHand, typedByHandPages |
| M5 `scaffold` (review skill, all-added, vendor left out) | exit 0, 179 blocks, 24 files | exit 0, 179 blocks, 24 files | m25/second/scaffold.out |
| M5 `ground` | exit 1 (9 unfilled fields), 717 candidates (42 function, 29 listener, 87 case, 1 call, 558 inner) | exit 1 (same 9 fields), 717 candidates (same split) | m25/second/ground.err, ground.json |
| M5 `citations` in `ground.json` | absent | 9 (`citations_more` 0) | m25/second/ground.json |
| M5 `check` | exit 1, the same nine fields | exit 1, the same nine fields | m25/second/check.err |
| Also: wall time | 59 min | 60 min | v0/run.md; metrics.md "v1 run log" |
| Also: tokens (agent turns) | 2,813,848 (9) | 2,734,271 (9) | metrics.md "v0 run total", "v1 run total" (rows "2 (run)") |
| Also: agent-minutes | 107.5 | 110.2 | same |
| Also: `check` | exit 0, 1 warning | exit 0, 5 answered warnings | design-v1.md; run log |
| Also: findings / questions / ideas | 18 / 9 / 12 | 25 / 10 / 13 | design-v1.md; run log (not part of the comparison, n = 1) |

M5 diff: `review.diff` is byte-identical to v0's (`cmp`). The only failures are the nine unfilled fields.

Where C3's rule lists more than M3's reference search (decisions.md item 31): 1,699 listed against 1,167 found (37 against 33 past the end). C3's token takes a bare basename for every diff file, pages included, and a line range; M3's takes a page only by its last two path segments. 635 of the 1,699 quotes cite a page by its bare basename. C3 also lists nothing in three folders where M3 found 4 (`2026-09-27-field-audit-triage`, `2026-09-29-ledger-options`, `2026-11-22-coordinator-rework`). ISSUES.md: 16 against 12.

Moved: M2 steps rose (page 39 to 47, code 33 to 40), `confirmedBy` on page steps 0 to 4, `actor` 0 to 54, routes with `links` 0 to 3; `ground.json` lists citations (0 to 1,699), and record places in citing files 3 to 11; blocks in the record 126 to 264, typed by hand 123 to 247.
Did not move: M3's search result (1,167 / 76 / 33), `scaffold`'s 58 blocks, M5's `scaffold` and `ground` figures and exits, and `check`'s exit; code `confirmedBy` 3 to 2; wall time 59 to 60 min, tokens within 3 %.
