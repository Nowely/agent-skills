# Dispositions reader, iteration 7 (review, carry rule, commit 1ff22e1, HEAD 7a7c9d9)

Gate: `check.mjs` refuses a bare SHA for `--against` (it wants a directory snapshot), so I extracted review at 788bbe3 with
`git archive` into a scratch folder
and ran the gate against it. Result: "0 line(s) lost, 31 answered by a disposition", exit 0. No file changed.

Read: dispositions-review.txt, base and current report-data.md (base 480-492, now 574-592), `git show 1ff22e1`, skill.md, scripts/report.mjs
(carry, lines 316-330), plan-9.md and messages items 46-48 (item 46, all of it in this PR: the rule here; item 48: scripts keep the code rule).
Authority for the narrowing: plan 9 step 1 ("for a skill's record, a carried block goes stale by its own lines and the lines its meanings cite,
not by its unit's `uses` ... Code keeps the unit rule"), approved at item 47.

## Added or changed this iteration

1. report-data.md:485 -> 580 ("block is carried only while what it was kept for stands, in `carry` and `check` alike. In code, a skill's scripts
   included, that is the code around it: a block of a unit that changed ..."): holds. Base said every block "is kept for the code around it". That
   stays for code and scripts (item 48; "a skill's scripts included" is at 580) and is replaced for a skill's Markdown page by the lines rule
   (580-585). Narrowing covered by plan 9 step 1, items 46-47.
2. report-data.md:487 -> 582 ("at any remove through `uses`, is read again; so is a block with no unit in a file that holds a block read again"):
   holds. Stands in full at 581-583 for code. For a Markdown page "what its unit uses does not count" (585): the removal the plan names.
3. report-data.md:487 -> 586 ("a unit with a block read again, changed or gone is judged again with its reason"): holds. Base "its unit judged
   again with its reason" stands at 585-586, now "Either way", so it covers both rules.
4. report-data.md:488 -> 582 ("Give a unit to code another file depends on, or it is carried by its own file alone"): holds. Stands at 583-584
   (the place named is the line before; the text is at 582-584), still scoped to code.
5. report-data.md:488 -> 587 ("A carried requirement's source that pointed into the previous record by `ref` ..."): holds. Stands unchanged at 587-588.
   The new clause beside it, "one whose blocks all stand keeps its verdict", only adds; it matches report.mjs:325-326 (a unit whose blocks all
   stand keeps its verdict). Note, not a failure: report-data.md:575 still says "a unit's verdict [is] this review's to give again" for the
   units the previous record did not keep; the two read consistently only with that scope, which a reader could miss.
6. scripts/page/README.md note (":53's 'links' is no longer named among what a prose block draws"): holds. The base clause "with their explanations,
   links and inline answer cards" is not worded that way now (README.md:57-59 names head, explanation and answer card), but the behaviour stands at
   README.md:119-122 ("A Markdown link in the prose is resolved ..."). This rewrite dates from the v3 page commits, not 1ff22e1 (the commit
   did not touch README); the disposition's place and the note are accurate. Not a lost fact.
7. skill.md (what carry brings; the writer says no base line lost): holds. The sentence added at skill.md:15-17 ("a kept block of a page stays
   carried while the lines its meanings cite stand ... a script's block, as code, while its unit stands") only adds; every base sentence of that
   bullet stands, with the default Mode/Result sentence unchanged in meaning.

## The rest

None no longer holds at this head. The gate lists no lost line, and I checked each named place against the text: every quoted text stands within
a line or two of the place named. Off-by-one place numbers (not lost facts): report-data.md:465 (`text` and `at` sentence), skill.md:28, skill.md:54.
First-round dispositions for review (SKILL.md:23, :82, :100, agents.md:73-74, report-data.md:9, 61, 79, 81, 251, 463, 542, 570, skill.md:26, 46-47,
53, 59, 62, 75, page/README.md 57-71, 115-116) are unchanged from the earlier marks.

Result: all holds.
