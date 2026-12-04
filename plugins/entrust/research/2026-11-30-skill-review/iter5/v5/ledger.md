# V5 ledger: review v3 at c2c77a0 (parts 1-2)

All runs below on `git archive c2c77a0` copies in mktemp dirs. NOTE: the repo working tree gained uncommitted edits to
review.mjs, report.mjs, skill-comparison.mjs and review-report.test.mjs at about 22:05 UTC while I worked (not mine;
read-only). The first suite run and the first render ran on the tree before/around it, so everything was re-run on the archive.

Suites (archive, exit): review-report 0 (99), review-page 0 (21 pass, 0 skipped), review-page-browser 0 (158 passed, run, not NOT RUN),
review-eval 0 (27), review-decisions 0 (14), scripts/skills.test.mjs 0 (12 of 12), rnd check.mjs review --installed 0 (8 of 8),
gate --against base/review --dispositions t/dispositions.txt --installed 0 (0 lost, 19 answered).

Mutations (review-report unless noted; each exit 1, case named fails): rule 5 cover line removed; quote check off; first-line owner off;
other-file witness off; non-Markdown off; meaning shape off; no-meanings warning off; exit range off; exit-from-script lane off; no-unit warning off;
exit-no-link warning off (m2); structural delimiter off (6 cases); exitCode literal off; large-block skip off.
Browser: Diff opens «Весь» off -> 3 fail (by-meaning case, VQ 4, VQ 8); FATE_ORDER reversed -> VQ 1 + two comparison cases fail.
Old page (9d2c878 page.mjs, page/) with current tests: 12/158 fail, among them VQ 1,2,3,4,6,7,8,9 and the two P1 page cases.
Own P1 mutations on meaningsFixture via check(): one char of quote -> 1 error naming block, meaning, line; meaning removed -> "no meaning covers added 8";
first line in another block -> error; witness in other file -> error; meanings on script -> error; exit 300 / exit on session step -> error.
Render+check of copies of iter4/change-graph and iter4/map: exit 0 both; warnings new = meanings/exit/unit ones only (map: 1; change-graph: 12 incl.
2 pre-existing ground ones, same at 9d2c878). Opened in Chromium 1440x900, light and dark, hash tabs: 0 page errors, 0 console errors.

# Addendum: branch head c2a010f (394531e carry + meanings; c2a010f texts), git archive copy
Suites exit 0: review-report 100, review-page 21, review-page-browser 158 (run), review-eval 27, review-decisions 14, skills.test 12/12;
rnd check review --installed 0; gate with t/dispositions.txt 0 (0 lost, 20 answered).
Mutations on review-report (the continuation case): re-addressing off -> fails; moved-lines map off -> fails; dropped list silent -> fails;
carried lines skipped again in checkMeanings -> 2 cases fail; previous-meaning warning off -> fails; comparison-row answer off -> fails.
SURVIVES: witness contiguity test (`lines.every(...)` -> `every(Boolean)`): no case has a witness whose moved lines split.
Texts vs code: report-data/skill.md/CHANGELOG match, with two looseness: "at the lines its block's lines moved to" - code moves a witness onto
any carried block's moved lines (a neighbour's too); the check warning fires only when the new block's lines read identically to a previous
block's (content, not number), not for a reread block. Neither is wrong, both are narrower than the prose.

# Addendum 2: head 10eab2f (4ba7f68 prose, 10eab2f case), git archive copy
Suites exit 0: review-report 101, review-page 21, review-page-browser 158 (run), review-eval 27, review-decisions 14, skills.test 12/12;
rnd check --installed 0; gate 0 (0 lost, 20 answered).
Claim 1: `lines.every(line===lines[0]+k)` -> `every(Boolean)` now fails exactly one case, "a meaning whose witness spans two carried blocks ..." (confirmed: only that FAIL line). Holds.
Claim 2: report-data "Meanings" carry paragraph read against carry (moved map over every carried run, any carried block; split witness -> null -> dropped and listed)
and check's warning (key = path + changed-line text of identical block; reread block gets none). Holds.
