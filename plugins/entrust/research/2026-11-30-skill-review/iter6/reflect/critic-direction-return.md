# Critic of direction: return after iteration 6

Read-only; no file changed but this one, no agent started. `review/` is `plugins/entrust/plugin/skills/review/`,
`rnd/` is `plugins/entrust/plugin/skills/rnd/`, both at the branch head (`e7576fc`); `<run>` is the run folder; `R/` is
the research folder. Evidence levels as the brief: 1 the text says so, 2 an independent reader would agree, 3 it was
seen. Not opened: `iter6/reflect/answers.md`, iteration 6's request reader's and auditor's returns. Not read whole:
`<run>/metrics.md` (the last 45 rows), `<run>/decisions.md` (items 81-87), T1's unit table (head, tail and counts),
`report-data.md` (lines 320-380 and 525-620), `review/SKILL.md` (the diff and greps), `skill-comparison.mjs` (greps).
Iteration 5's reflection files in `R/iter5/reflect/` were read, as the brief's order names them.

## Where the result came from

1. **From two tests on artifacts that already existed, not from a run.** T1 (Sonnet, 221 s, 114k tokens) and T2
   (Opus, 622 s, 205k) each took one of iteration 5's critic's refuting tests and decided the writer's brief before a
   line was written. T1 turned "reword the rule of one meaning" (`R/PLAN.md` before plan 8) into "warn in `check`":
   81 of 111 disputed units sit where the rule already decides, and the record followed it in 2 of 15 such places.
2. **T2 is the first evidence in the whole run that the mapping judges a text.** One reader of the 351 meanings,
   blind to the review, returned 20 findings; 8 share no line with any of the review's 20, and by issue at most two
   repeat one (`<run>/decisions.md` 84). The v3 review cost 2.25M tokens for its 20, 11 of them in the one script;
   the map turn that made the meanings cost 311k and T2 205k. But none of T2's 20 was checked: E220 says so itself
   ("level 2: one fresh reader", "not checked against the current text"). Two were corroborated by other routes
   (finding 1 by the owner's Q5, finding 2 by the item-39 conflict).
3. **The writer pass delivered text, and the checks around it caught real things.** The dispositions reader found one
   dropped condition among 10 in-place edits (`skill.md:50`); the verifier found the fenced-row false warning, the
   unnamed export file and the card-kind conflict. One fix round closed them.
4. **Three of plan 8's five goal rows were moved by text alone, with no run behind them.** Chat answers as the export
   (no export has been written by that rule; no command writes or validates one, writer's "chosen not to do");
   `multi` as the default (no review has run with the five helpers); the item-39 rule in rnd (no reflection has run
   under it but this one). Determinism was not re-measured: the two warnings reach 11 of the 24 units where the
   record did not follow a deciding clause, 2 of 13 places (T1: G1 and G9); the sentence and list-item cuts and the 30
   silent units stand as they were.
5. **What a turn of the cycle costs was seen for the first time, by accident.** Iteration 6 is an rnd-style Change of
   two skills: +142/−14 lines in 12 files. Writer 2383 s + 662 s, readers and rechecks about 810 s; 1.35M tokens
   before the reflection (`<run>/metrics.md`, rows T1 to V7 t2). Iteration 5's loop Change took about 19 min and 0.77M.
   The owner's hour-against-fifteen-minutes (item 32) speaks of the review; the Change and the reflection around it
   are already larger than fifteen minutes.

In two lines: iteration 6 showed that meanings find defects of a text cheaply, and wrote down the join of the loop.
Nothing of the loop has turned yet, and the text now makes the update dearer by default than it was.

## Hypotheses, ranked (my top two: 1 and 2)

### 1. (top) Make the cheap update the one the text selects, before timing it

- **The change.** For a skill with a previous whole record, after an rnd Change: the plan's default Result is the
  continuation and its default Mode one reviewer on the change since, with the meanings helper only over meanings new
  or written again; rnd's offer row prices that, not "about an hour"; `check`'s two cut warnings do not ask for an
  answer on a carried block. Then run it, timed, on rnd at the head against `R/iter5/review/` (rnd changed by
  37+/26− lines in four files since `9d2c878`), with the export written from items 36-37 by the new rule.
- **The result it would move.** Request-reader row 26 (item 32), row 1 (the cycle turning once), row 6 (a rewrite shown
  by a run). Evidence: 1 for the conflict, nothing seen for the run.
- **Why the skill as it stands misses it.** Iteration 6 moved the defaults the wrong way for an update.
  `review/SKILL.md:23` "the default first": Result's first is "the full record and its page", and Mode's default for
  "an agent skill reviewed whole" is now the coordinator with helpers. `references/skill.md:13-15` calls the review
  after an rnd Change "a skill reviewed whole", so `skill.md:50-52` gives it four helpers and the meanings helper.
  `references/plan.md:23-24` keeps the continuation as the non-default. `report-data.md:578-579` names only the
  comparison pass, critic and verifier for the change since and is silent on helpers. `rnd/SKILL.md:65` still says
  "several agents, about an hour" for the next revision too. `report-data.md:561` says a carried block is "not read
  again", while `skill-comparison.mjs:262` warns over every page with meanings, carried blocks included, and
  `review/SKILL.md:98` asks that warnings be answered: iteration 5's record brings 16 such warnings (V7).
  `report-data.md:556-558` withholds the continuation when an "answer changed a requirement the previous analysis
  rested on", which an rnd Change made from answers may be read to do.
- **The partner change.** A command, or three lines of script, that writes `decisions-<key>.json` from given answers
  through `exportOf` (`scripts/decisions.mjs:189`); hand-written digests are the likeliest first stop
  (`report-data.md:528-532`).
- **The cheapest test that could refute it.** A plan-only dry run: one fresh agent with `review/`, the request "review
  rnd's next revision after its Change", and the paths of the previous record; it returns the plan and stops, as
  `review/SKILL.md:23` already allows. If it plans a continuation with one reviewer and no helper, the text is
  enough and only the timed run is owed. Then the run: above 30 minutes, or fates that miss any of the 6 `retired`
  facts of `R/iter5/loop/dispositions.txt`, refutes "a cheap, correct update" for this version.
- **Its cost.** The dry run about 100k tokens, minutes. Text: four clauses and one `check` condition with a case. The
  timed run 0.5-0.8M tokens.

### 2. (top) Check T2's twenty at the head, then offer "the text by its meanings" as a review of its own, first on a skill that is not rnd

- **The change.** A third Mode for a skill's text: the map, the meanings helper, the verifier; no code directions
  when no script is in the diff. Its first real use is on another skill of the repository, chosen by the owner.
- **The result it would move.** Item 1's opening, that the quality of a text is hard to judge (row 1 of plan 8's
  list); and whether anything of the run holds off rnd. Evidence: 3 for the cost (map 1085 s and 311k, T2 622 s and
  205k, against 58 min and 2.25M); 2 for the value, since no finding of T2 was verified.
- **Why the skill as it stands misses it.** `references/agents.md:84` gives the meanings helper only "in a multi
  review of an agent skill", the dearest mode; `review/SKILL.md:23` knows one reviewer or the coordinator.
  Everything measured is n = 1 on rnd: four reviews, the determinism pair, T1, T2. `references/skill.md:37-39` says
  `ground` "reads only the option loop of `rnd`'s `check.mjs` and `rnd`'s ... sentence". The one fenced table row that
  the new warning tripped on is in terse (`<run>/iter6/v/return.md`, part 2). Request-reader row 7 (the terse
  precursor) is still `part`.
- **The partner change.** None for the test. For the Mode: hypothesis 1's rule that a meanings helper may run without
  the four.
- **The cheapest test that could refute it.** One ordinary verifier on T2's 20 against rnd at the head, each
  `confirmed`, `refuted` or already answered, with the place. Fewer than half confirmed: the helper is a lead
  generator, not a review, and the Mode is not worth a line. Second, the map turn alone on another skill, then
  `check`: an error the text cannot answer for a skill unlike rnd refutes "it generalizes".
- **Its cost.** Verifier about 150k tokens. Map and meanings helper on a second skill about 0.5M, under half an hour.

### 3. Time the whole turn, and test whether rnd's request reader and the next revision's review do one job

- **The change.** The real-use PR freezes its measure before the turn: wall time from the owner's answer to the next
  page, by part (the Change, its gate and readers, the reflection, the review), and what each part found that no
  other did. Where the Change came from an export and the skill reviewer follows, compare the request reader's rows
  on the answers with the review's `discussion` requirements; propose dropping one only on that count, as a
  question to the owner, since it retires a fact of rnd.
- **The result it would move.** Item 26 (a managed process) at the cost the owner pays; item 39's thought that the rituals themselves may need fixing, as ineffective (paraphrased).
  Evidence: 3 for the cost (point 5 above); 1 for the overlap.
- **Why the skill as it stands misses it.** `rnd/SKILL.md:62` starts the request reader, strongest, on every Change;
  `:61` the auditor on every route but Repair; `:65` then offers a review whose `report-data.md:590-594` turns each
  answer in effect into a requirement marked `met` or broken. Two strongest-model readers ask whether the change did
  what the user's words ask. `rnd/SKILL.md:102` asks the plan for "how many agents ... and about how long", never
  compared afterwards with what ran. Iteration 6 fixed one ritual (`reflection.md:72-75`) by reading; none by count.
- **The partner change.** Hypothesis 1, so there is a next revision's review to compare with.
- **The cheapest test that could refute it.** Free in the first real turn: both run anyway. If the request reader
  returns a `part` or `not met` on an answer that the review's requirements mark `met`, they do not overlap.
- **Its cost.** A table in the plan and one count by the coordinator; no agent.

### 4. One act for "as recommended", and count where the owner departs from it

- **The change.** The response and the page offer one answer that takes every recommendation, written into the export
  as each item's recommended variant with that act named as its source; the real-use measure counts the questions
  put, those answered as recommended, and those left open.
- **The result it would move.** The decision step of the loop. Evidence: 3. Item 36: by the coordinator's recommendations (paraphrased); of 11
  questions, 9 ended as the recommendation said (six at once, then Q4, Q5, Q7), two by his own pick (Q6, Q9). The v0
  page's nine questions stood unanswered for three days (`R/PLAN.md`).
- **Why the skill as it stands misses it.** `review/SKILL.md:100` now gives every question variants and a
  recommendation, and `report-data.md:531-532` says unanswered items "stand as the page would leave them";
  `report-data.md:601` then asks each open question again at the next revision. Nothing bounds how many questions a
  review puts (`review/SKILL.md:96` settles only what reading supplies).
- **The partner change.** None.
- **The cheapest test that could refute it.** The first real page given alone, with no dialog: if the owner answers
  item by item on it and departs from the recommendation in a third or more, the one act would hide real choices.
- **Its cost.** Two sentences, one control on the page with its case; small.

### 5. Measure determinism where the owner meets it: two readers' fates of one edit, not two readers' cuts

- **The change.** No second blind pass of the cut. In hypothesis 1's run, start the second reader that
  `references/skill.md:83-86` already describes, and report agreement of fates, with the dispositions files as a third
  reading. Say in `skill.md` that a meaning of a block on no route gets its fate too.
- **The result it would move.** Request-reader row 5 (item 1, to influence development more deterministically).
  Evidence: 1 that the cut is inherited in a continuation (`carry`, and `skill.md:73-76` "none is listed afresh"), so
  a second reader's different cut touches only changed blocks; 3 that the cut itself stays unmeasured after the
  warnings (point 4).
- **Why the skill as it stands misses it.** `skill.md:73-74` makes the previous meanings the list only for "the blocks
  of a route's steps". In `R/iter5/review/review.json` 20 of the 55 Markdown blocks, with 124 of the 351 meanings,
  are on no route (counted): the description, the route table, Facts, the Agents table, block 15 of step 6, most of
  writing.md, which are the places iterations 5 and 6 edited. Their only path is `carry`'s leftover list
  (`report-data.md:356-358`). `report-data.md:375-378`: `check` warns of two cuts only.
- **The partner change.** Hypothesis 1.
- **The cheapest test that could refute it.** A script: the meanings of the previous record that witness the lines
  changed between `9d2c878` and the head, split by on-route and off-route. If the off-route ones are few, or `carry`
  lists them all, the sentence is not needed; if two readers' fates then differ on more than a fifth, meanings are
  not yet a base for steering.
- **Its cost.** The script: minutes. The second reader: one agent, about 200k tokens.

## What I would not do next

Open the real-use PR with E220's 18 findings and the gate's six gaps as its agenda: unverified wording points on
rnd, each needing the owner's word under `rnd/SKILL.md:40-42`, are what item 39 called petty and getting stuck on what is unimportant (paraphrased).
Add page work: the record still holds no word of the owner on any page. Run a whole five-helper review
to see the new default work: it repeats iteration 5 at a higher price.

## Not established

Whether iteration 5's record, made by review at `10eab2f`, is accepted as `previous` by the head's `check` and
`carry`. Whether `skillComparison` takes a row for a meaning on no route. Whether the owner opened any page. The
reflection's own cost in iteration 6 (the auditor, this read and the privacy read are not yet in `metrics.md`). All
costs are estimates from `metrics.md` rows of like agents.
