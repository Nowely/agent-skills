# CD1, critic of direction: return after iteration 1

Read-only. "review/" is `plugins/entrust/plugin/skills/review/` at 08ee1d4; run files are under the run folder.
Evidence levels as AGENTS.md: 1 the line resolves, 2 an independent reader would agree, 3 made to happen.

## Where the result came from

1. **The findings came from review working as a code review on the one script.** 12 of the 18 findings sit in
   `check.mjs` or its suite, and every `ran` finding is among them (review.json `findings`: 11 `ran`, all at
   `check.mjs` or `skill-check.test.mjs`). They were produced by v0's unchanged directions ("Run concrete values
   through changed branches", review/SKILL.md:57) on fixtures and mutants. On the pages, the owner's object, v0 gave
   6 findings: 3 are the design side of open ledger entries (E196, E197, E194), 1 collects ledger entries
   (ledger-open), 1 is a limit (sessions-missing), 1 (past-experience) came from tracing a quoted owner's word to no
   line. The one new page finding the checking agents added (steps-conditions) is the critic's. 67 of 81 Markdown
   blocks are `keep`; 0 of the 40 steps of the five routes that walk the pages carry a confirmation (3 of 32 on the three code routes do); 35 of 45 requirements are
   `met: read`.
2. **The page findings rest on inputs made outside review.** 43 of 45 requirements quote `task.md`, which T0 wrote
   from DECISIONS.md on P0's objection 2 (p0/return.md); the ledger entries were named as an "answer clue"
   (v0/run.md, "Material"). Without the task files, P0's prediction was "most blocks become questions".
3. **Nothing the owner asked to see is in the record.** The flow with waits, agents and scripts, and the links, in
   the mock-ups are G1's own reading of rnd ("чтение макета", iter1/g1/notes.md, "Notes for whoever builds this");
   the real page shows a skill route as a column of blocks, each "Прочитано" (shots/r03), under the masthead
   «Ревью кода» (review/scripts/labels.mjs:395).
4. **The gap list could not have come back otherwise.** The question to U1 named the four categories beforehand
   (v0/run.md:44-49: "units finer than a heading; flows of steps, agents and the user; scripts by meaning; links"),
   which are plan-v3's views. gaps.md is one author's self-report, each category "gap". It is level 2 for the
   places it cites and no evidence that these are the gaps that matter to the owner; the owner has seen nothing.
5. **The cost that moved nothing.** Dividing 58 blocks into 122 by hand was U1's turn 1: 249k of 2.81M tokens and
   712 s (metrics.md), under 9 % of the run, and it changed no finding.

In two lines: iteration 1's review value came from v0's code directions run on `check.mjs` and from a task file
and ledger supplied from outside; as a view of a skill v0 gave a description per block and nothing of the flow,
the agents, the sessions or the links, and the gap list that says so was shaped by the plan's own categories.

## Hypotheses, ranked (my top two: 1 and 2)

### 1. (top) Make iteration 2 the flow, held by the record, not the divider

- **Change.** v1 = the reference page for a skill plus one thing in the record and one view: a route step says who
  acts there (the user, the session, a named agent, a script command); the reference page says "one route per row
  of the skill's route table, a step per numbered step, a wait is a step whose actor is the user, a return or loop
  is a `links` entry". The page draws, from routes alone, the route-by-step matrix (a column per block that two or
  more routes share: 13 of 52 step blocks are shared in v0's record) and the lanes. K2.2 (divider) and K2.3
  (text/script mismatch in `ground`) move behind it or to iteration 3.
- **Result it would move.** The owner's first words: "to see visually how the skill works and what its flow is"
  (request.md item 1), "a large weight on the visual side" (item 5), scripts and links in the flows
  (item 7): T3, T4, T7. Evidence 3 that v0 lacks it (shots/r03, gaps.md §2, G1's badges); evidence 2 that one
  actor field and a derived matrix suffice (a1/return.md "Genuinely new: ... a lane (who acts) on a route step").
- **Why the skill misses it.** A step has `block`, `at`, `role`, `value`, `via` and nothing for an actor
  (review/references/report-data.md:220-226); `links` and `"kind": "states"` exist (:227-229) and nothing points a
  reviewer of Markdown at them, so U1 wrote loops and skips as prose (gaps.md §2); a route is defined for code
  ("where its data is produced, transformed and used", :220-221; review/SKILL.md:43). The divider, by contrast,
  buys under 9 % of the run and no finding, and A1 left open whether it belongs in scaffold at all (a1/return.md,
  "Open").
- **Partner change.** The Flags sentence for the actor field (who sets it: the reviewer; why no default: a
  Markdown step names no actor mechanically; what breaks: the lanes). For a script step the actor is derived from
  the step's path, not written.
- **Cheapest refuting test.** No agent: add the actor by hand to the 40 steps of the five page routes in a copy of
  iter1's review.json and regenerate mock-up (a) and (b) from that copy alone. Refuted if more than about a fifth
  of the cells G1 filled still need a value the copy does not hold (agent condition, model, exit's effect), which
  would mean an agent or a script contract object is needed, as gaps.md §2-3 claims.
- **Cost.** The test: one worker turn, about G1's (350k tokens) or less. The change: one field in
  `review.mjs`/`page.mjs`, one view in the page runtime, the reference page; the larger part is the view.

### 2. (top) Session evidence on a page step: try the field that exists before adding one

- **Change.** For a skill, a step or requirement confirmed by a recorded session cites it through `confirmedBy`:
  a `ran` coverage statement naming the session's record and the revision it ran on, and the mark's line in that
  record as the assertion. The reference page says so; no new evidence kind.
- **Result it would move.** "Прочитано" on all 40 page-route steps and 35 `met: read` rows become "in a session at
  revision X" or stay read; sessions-missing becomes what the page shows per step instead of one hand-kept finding.
  This is the owner's D2 (a paper reading is a hypothesis) made visible, T4 and T5. Evidence 2: the contract's
  words admit it ("A run at another revision than the passport's head is warned of and shown as tested on other
  code", report-data.md:235-236); nobody tried. The tests helper built the table "which session ran on which text"
  and the response lists it as "taken without repeating", so the data existed in the run and reached no field.
- **Why the skill misses it.** review/SKILL.md:43 says "A step or link that a test you ran asserts cites it as
  `confirmedBy`": "a test you ran" reads as excluding a recorded session; report-data.md:233-234 says "cites the
  test that asserts it". U1 concluded it could cite a session "only in prose" (gaps.md §2) without trying
  `check`. `EVIDENCE` is `ran`, `read`, `judgment` (review/scripts/review.mjs:77), which is why "the text says" and
  "an agent does" collapse (gaps.md §5).
- **Partner change.** None for the record. For the page: its label for a confirmation says "test"; a session
  needs its own word, a label only.
- **Cheapest refuting test.** No agent: in a copy of iter1's review.json add one `coverageStructured` `ran` row
  for a recorded Change session (`plugins/entrust/research/2026-11-28-rnd-dense/rounds.md`, the row the critic
  cites at :16) with its revision, cite it as `confirmedBy` on the Change route's step 7 with that line as `at` and
  `quote`, run `report.mjs check` and `render`. Refuted if `check` refuses it (review.mjs:579-592) or the page
  cannot show it apart from a test; then a field is earned and the test's output is its Flags sentence.
- **Cost.** Minutes of the coordinator's worker; the reference-page sentence; one label.

### 3. Reverse links found by script: who in the repository cites these lines

- **Change.** `ground` lists every place in a tracked file outside the diff that cites `path:line` of a file in
  the diff, and marks a citation whose line is beyond the file's end; `check` warns, as for entry points, of each
  listed place no finding, question or block names. Host-neutral: it reads citations, not this repository's
  DECISIONS or ISSUES format.
- **Result it would move.** T5 (more deterministic) and the links of T7. Evidence 3: 4 of 6 page findings are
  ledger entries the reviewer and a helper found by grep (gaps.md §4c); G1 found in passing ISSUES.md:131 citing
  `rnd/SKILL.md:191` in a file of 140 lines and E180's address off by one (iter1/g1/notes.md, last section); the
  critic found E188 missing from the draft (critic/return.md, point 5). A script would have listed all three.
- **Why the skill misses it.** `ground` reads "the entry points the changed production code makes"
  (report-data.md:31-34); all 25 places it found were in `check.mjs` and the adapter, none for a page
  (gaps.md §2). review/SKILL.md:39 asks the reviewer to read "consumers of changed outputs" by hand.
- **Partner change.** A way to mark a finding as already known to the project, or the page cannot separate them
  (gaps.md §4, last gap); without it the list adds warnings and no view. If that needs a field, it is a second
  decision and should be put to the owner apart.
- **Cheapest refuting test.** A 20-line script over 08ee1d4: grep `rnd/(SKILL|references/\w+)\.md:\d+` and
  `check.mjs:\d+` outside rnd. Refuted if it returns fewer than the 7 held ISSUES entries the review names, or so
  many research-record hits that the list is noise (the research folders cite rnd heavily; a path filter would
  then be a flag that needs its sentence).
- **Cost.** The test: minutes. The change: one reader in `ground.mjs`, one warning in `review.mjs`, two tests.

### 4. Freeze what "v1 against v0" measures before v1 is written, and add a mechanical check on a second skill

- **Change.** In `v0/run.md`'s reused metrics, add the measure the comparison will be read by: per mock-up frame,
  how many fields come from the review record, from G1's reading, or are empty (the badges G1 already put on every
  field: by grep of mockups.html, legends included, «запись ревью» 21, «чтение макета» 11, «пусто» 10); the count
  of page steps with a confirmation; the ledger citations placed by script against by hand; block ranges typed by
  hand. Finding, question and idea counts stay recorded and are named as not a comparison. Beside each version's
  one review run, run only the scripts (`scaffold`, `ground`, `check`, the new views) on a second skill, for
  example `review` itself: no review, no agents.
- **Result it would move.** K2.4 "сравнение с v0" (goal-3.md:43) gets an outcome that can come out against the
  change. Evidence 2: with n = 1 on the same material and the same task file, 18/9/12 will move by noise, and the
  12 script findings will be found again whatever v1 changes; evidence 1 that rnd "is both the material and a page
  the versions may be shaped on" (v0/run.md:5-6).
- **Why the run misses it.** v0/run.md:40 measures "block count; `check` exit and warning count; findings,
  questions and ideas counted"; none reads a view. research.md's rule P0 cited (measures chosen before the runs)
  holds for v0 and not yet for what v1 is built to move.
- **Partner change.** None; it must be written before iteration 2's first writer starts.
- **Cheapest refuting test.** Ask of each proposed v1 change: which of these numbers does it move? If the frozen
  list cannot tell hypothesis 1 done from not done, the list is wrong.
- **Cost.** A paragraph in run.md; the second-skill script run is seconds per version.

### 5. A blind walk of one route as the behaviour check for text (low confidence; disagrees with P0)

- **Change.** In a review of a skill, the behaviour helper does not read the map first: given the skill and one
  request, it writes the steps it would take, the agents it would start and where it would stop; the coordinator
  compares that with the route. Differences are candidates, marked as one reader's hypothesis.
- **Result it would move.** T8 and the only evidence above "read" a review can make for a page without running a
  session. Evidence 1 only: plan-v3 argues it; B1 was dropped before it ran ("no criterion reads it",
  card.md "Change after P0"), so the run has nothing on whether a blind walk finds what map readers miss.
- **Why the skill misses it.** The behaviour direction is written for code paths (review/SKILL.md:57); the helper
  "may share its working record" (review/references/agents.md, "Direction helpers"), so every helper read U1's map
  and leads first (helpers/coordinator-leads.md, 22+ leads).
- **Partner change.** Hypothesis 1 (a route to compare the walk with). Risk: it repeats rnd's fresh reader at
  step 5; if so it is a second owner and should not be built.
- **Cheapest refuting test.** One Opus agent, one open rnd entry from ISSUES.md as the request, route Change;
  refuted if its walk differs from v0's route in nothing a finding or question does not already name.
- **Cost.** One helper turn (about 300k tokens), outside the versions' runs.

## What I would not do next

- The divider and stable keys first (gaps.md, "Which of my working files..."): they are the reviewer's tooling,
  real but invisible to the owner, and with two iterations left they would make v1's page the same page as v0's.
- A script-card kind, a facts field, a comparison of revisions: A1's objections 3 and 4 stand and nothing in
  iteration 1 answers them.
- Reading the v1 run's finding list as progress.

## Evidence: read and ran

Read: reflection.md "Lenses"; request.md, card.md, goal-1.md, goal-3.md; plan-v3.md (headings and the first third,
cut at 700 characters a line); v0/run.md; iter1/v1o/ledger.md; iter1/review/response.md, gaps.md, critic/return.md
(whole), verifier/return.md (the refuted section), helpers/coordinator-leads.md (first 50 lines) and the four
returns' headings, STATE.md; iter1/g1/notes.md and shots m-a-light, r03; x1/sources.md (cut at 500 characters);
a1/return.md, p0/return.md; metrics.md; decisions.md; review's SKILL.md, references/agents.md,
report-data.md:10-50 and :216-240, report.mjs:148-160, greps of review.mjs and labels.mjs.

Ran (read-only): counts over iter1/review/review.json (findings by evidence and place, blocks by verdict and
file, routes and confirmations, shared step blocks, coverage rows); grep counts of badges in mockups.html.

## Open: not read

iter1/answers.md and iter1/au1/ (forbidden); review.html and printout files; the helpers' returns in full; the
verifier's confirmed list; most screenshots; plan-v3 past its first third in full width; no transcript of any
session (none is in the folder); review's page runtime and `ground.mjs`, so the cost of the views in hypotheses 1
and 3 is an estimate; none of the refuting tests was run (no write right beyond this file).
