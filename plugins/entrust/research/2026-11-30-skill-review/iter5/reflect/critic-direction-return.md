# Critic of direction: return after iteration 5

Read-only; no file changed, no agent started. `review/` is `plugins/entrust/plugin/skills/review/`, `rnd/` is
`plugins/entrust/plugin/skills/rnd/`, both at the branch head (`1436bbb`); `<run>` is the run folder; `R/` is the
research folder. Evidence levels as the brief: 1 the text says so, 2 an independent reader would agree, 3 it was seen.
Not opened: `iter5/reflect/answers.md`, the request reader's and the auditor's returns. Not read whole:
`design-v3b.md` (headings, parts 3–4, acceptance, "leaves out", questions), `final.txt`, `review.html`, the four
helper returns (grepped), iter2's folder.

## Where the result came from

1. **The loop closed through the questions, not through the meanings.** The owner's answers (items 36–37) became
   eight edits of rnd (`iter5/loop/rnd-change-plan.md`), checked by rnd's own gate and dispositions reader (16 of 16
   hold). That path is an ordinary review's question cards plus rnd steps 6–7. Nothing in it read a meaning:
   outside `blocks`, `review.json` holds 0 references to a meaning (`B<n>.<m>`); findings, questions and requirements
   cite lines.
2. **The findings came, as in iteration 1, from code review of the one script.** 11 of 20 findings sit in
   `check.mjs`, 7 of the 9 `ran` ones among them; of the 9 page findings 6 are `read`, 2 `ran`, 1 `judgment`; 0 of 111 route steps carry a
   confirmation (`review.json`, counted). CD1 said the same of v0 (`R/iter1/cd1/return.md`, point 1).
3. **The 351 meanings were made and checked by nobody.** The necessity helper: «не проверил по отдельности все 351
   смысл» (`return-necessity.md:132`); the critic read them «выборочно» (`return-critic.md:7`); the direction texts
   the helpers are briefed from never name meanings (`review/SKILL.md:57-63`, `references/agents.md`: no occurrence).
   Their one independent check is the determinism pass, and their one use, fates after an edit, did not run.
4. **The determinism result says the readers agree on content and the record's reader did not follow the cutting
   rule that already exists.** Lenient 0.992 / 1.000; strict 0.689 / 0.522; |A| 119, |B| 157 (`result.md`). Of B's 75
   leniently-only units 28 are table cells, where A gave one meaning per row; the rule already says "a table row
   gives one for each cell after the first that holds a rule" (`report-data.md:344-345`), and "a sentence with two
   conditions gives two" (`:343-344`) covers most of the rest. B, blind, with only the two reference pages, followed
   it (0 invalid, 0 uncovered, 448 s, 161k tokens for two files).
5. **The owner did not use the page as the answer channel.** The loop's criterion "answers made on the page" is
   recorded as not met (`rnd-change-plan.md`, Checks). He took six recommendations in one line and asked for the rest
   in another form: by the recommendations, and those without one shown again with variants (item 36, paraphrased). The
   five without a recommendation were all `kind: fact` cards (`review.json`, questions 4–7, 9). The nine questions of
   the v0 page stayed open from 11-30 to 12-03 (`R/PLAN.md`, "Open for the owner").
6. **What the owner asked last of the mechanism was not measured.** Item 32: if a full report takes an hour, its update would take about fifteen minutes (paraphrased).
   `carry` of meanings landed with tests (`394531e`, `10eab2f`); no continuation ran.
   "Final quality" (item 25, RR row 19) was assigned to "the owner's answers on the run's page" (`design-v3b.md:629`)
   and so is still unknown.

In two lines: iteration 5 proved that a review's questions can drive an rnd Change with the owner's word, and built
a meaning inventory two readers agree on in content. It did not show the inventory doing any work: no finding, no
fate, no saved time.

## Hypotheses, ranked (my top two: 1 and 2)

### 1. (top) Run the continuation on the loop's own edit, timed, and read its fates against the dispositions

- **Change.** Iteration 6's first act is a measurement, not a writer: a continuation review of rnd at the head
  (`b627fcc`, `2e966bc` over `9d2c878`) with `previous` = `iter5/review/`, timed per agent, with a `skillComparison`
  whose rows are the previous record's meanings at the changed lines. Fix only what stops it.
- **Result it would move.** Item 32 (an update in a quarter of the whole run's time), RR rows 2 and 8 (the process as
  one route; meaning-preserving rewrites of texts (item 1)). Evidence: 1 for the mechanism (`review/references/skill.md:13-18`,
  `report-data.md:545-551`); 3 only for `carry`'s unit cases. The edit has an independent key already:
  `iter5/loop/dispositions.txt`, 17 dispositions (6 `retired`, 11 `moved`; the reader's 16 items), each naming the exact fact, read by a fresh reader.
- **Why the skill as it stands misses it.** (a) `report-data.md:531-533`: a next revision "starts from three inputs
  ... the owner's export of it ... Without them the review is a fresh one" — this loop has no export, so by the text
  the continuation cannot start. (b) `report-data.md:567-568` names the comparison pass, critic and verifier for
  "the change since" and says nothing of the four direction helpers in multi mode; if they run whole, the hour
  stays. (c) `rnd/SKILL.md:65` prices the offer at "several agents, about an hour" for a whole review and a
  continuation alike, so rnd's plan cannot offer the cheap one. (d) `skill.md:73-75` puts meanings into
  `skillComparison` only "of a route's steps": a meaning of a block on no route has no row (`design-v3b.md:636`).
- **Partner change.** Hypothesis 2's second half (answers taken off the page become the export); otherwise the
  plan must state the deviation from `:531-533`.
- **Cheapest test that could refute it.** The run itself, one reviewer and no helpers: wall time above 30 min, or
  its fates missing any of the 6 retired facts of `dispositions.txt`, or naming as lost a fact the dispositions
  reader found standing, refutes "a continuation is a cheap, correct update" for this version.
- **Cost.** One reviewer (strongest) plus critic and verifier on the change since: about 0.5–0.8M tokens, under an
  hour; the comparison against `dispositions.txt` is a script or one ordinary agent.

### 2. (top) Every question to the owner carries variants and a recommendation, and answers given in the chat become the export

- **Change.** In review: a card whose resolver is the owner and whose answer is his intent takes variants and a
  recommendation whatever its kind; the response ends with the questions answerable in one line ("all as
  recommended", or a variant id each); the session writes the owner's chat answers into the export's format with his
  words quoted and the record's digest, so rnd's step 6 and the next revision read one thing.
- **Result it would move.** RR row 2 and item 26 (a managed process): the decision step of the loop at the cost
  the owner actually pays. Evidence: 3 — item 36's words above; 5 of 11 questions were `fact` cards with neither
  variants nor recommendation and all five came back for a second round (item 37); he then picked the coordinator's
  recommended variant in 3 of 5 (Q4, Q5, Q7).
- **Why the skill misses it.** `report-data.md:472` "variants: the choices of a decision"; `:479-480`
  "recommendation ... a decision needs one"; a `fact` card needs neither (`:460-461`), though questions 4–7 and 9
  asked what the owner wants, not a fact the scope could supply. `review/SKILL.md:100`: "they answer there" names the
  page as the only channel; `report-data.md:531-533` and `rnd/SKILL.md:120-121` accept only its export. The loop
  therefore ran with "no export to verify" (`rnd-change-plan.md:6`), and the dispositions reader noted quotes
  joined from two lines of a private file (`dr-return.md`, caveat).
- **Partner change.** rnd step 6's sentence on an export (`rnd/SKILL.md:120-121`) must accept the session-written
  one, attributed; without it the gate's `retired` lines keep citing the private messages file.
- **Cheapest test that could refute it.** At the next review give the page alone, with no question dialog. If the
  owner answers on it and exports within the session, the page is his channel and only the first half stands. For
  the first half: reclassify the 11 cards of `iter5/review/review.json` by the proposed rule and see whether exactly
  the five returned ones change; if others would, the rule is too wide.
- **Cost.** Two paragraphs in `report-data.md`, one sentence in `SKILL.md`, one `check` rule and its cases; an rnd
  Change of review with its gate. Small beside any page work.

### 3. Give step 7's reader the last record's meanings at each line the gate lists, before building a fates page

- **Change.** Decide the owner of a fact's fate (the design's deferred question, `design-v3b.md:637`) for the gate:
  rnd keeps the gate; where a review record of `<base>` exists, the dispositions reader's list for a lost line is
  that record's meanings witnessing it. Review's fates page waits for hypothesis 1's result.
- **Result it would move.** Item 1's wish to influence the skill's development more deterministically at every Change, not only when
  an hour-long review is accepted. The review's own two leading findings on rnd are this gap: `retired-whole-line`
  (`check.mjs:423`, one `retired` answers a line of two facts) and step 6's patch "the dispositions reader checks its
  other duties" (`rnd/SKILL.md:119-120`), which leaves the splitting to the reader. Evidence: 2.
- **Why the skill misses it.** `rnd/SKILL.md:124-125`: the reader's question is "each fact and condition of a listed
  line" with no list; `rnd/SKILL.md:65` knows review only as a whole run after step 7.
- **Partner change.** A committed place where a skill's last review record lives, so rnd can name it; today it is in
  the private run folder.
- **Cheapest test that could refute it.** A script over `iter5/review/review.json`: the meanings witnessing the 8
  base lines the gate listed, set beside `dr-return.md`'s 16 items. If the meanings name no fact the reader did not
  already check, the list adds nothing here. Minutes, no agent.
- **Cost.** One sentence in step 7, one in the row; a small reader of the record or a `report.mjs` subcommand.

### 4. Do not start iteration 6 by rewording the rule of one meaning; make the cut checkable and match by lines

- **Change.** `R/PLAN.md` says iteration 6 "starts with the rule of one meaning in `report-data.md`". Instead:
  `check` warns where a table row with rule cells or a line with a list of conditions has fewer meanings than the
  rule gives, and fates are matched by witness lines with containment (row 2's second half), so a different cut
  cannot change a fate. Consider a dedicated inventory reader on pass B's conditions.
- **Result it would move.** RR row 7 (determinism). Evidence: 3 for the pattern (point 4 above: 28 of 75 are table
  cells the text already decides), 2 for the cause; n = 1, and model, context and load are not told apart
  (`determinism-rule-b.md`, row 3's wording applies to the cause).
- **Why the skill misses it.** `report-data.md:375-376`: `check` "cannot see ... that a passage was cut into the right
  number of meanings"; the reviewer makes 351 meanings inside its mapping turn (U5 t1, 1085 s) beside blocks and
  routes.
- **Partner change.** None.
- **Cheapest test that could refute it.** Take the A-side leniently-only units of `result.md` and mark each "the
  present rule decides it" or "the rule is silent". If most are silent, the text is the gap and PLAN.md's order is
  right. One ordinary agent or the coordinator's own count.
- **Cost.** One `check` warning with cases; no rule text. The dedicated reader, if taken, is one agent a review.

### 5. Put the meanings to work in the review itself, or stop paying for them on pages nobody compares

- **Change.** One direction reads the meaning list as its material: the same fact stated in two places, a meaning
  no requirement asks for, two meanings that contradict, words per meaning by page (the terse reference, RR row 9).
- **Result it would move.** Item 1's opening complaint, that judging the quality of a text is hard: findings on the text
  that come from the mapping. Evidence: 1; nothing of the kind was produced (points 1–3).
- **Why the skill misses it.** `review/SKILL.md:57-63` and `references/agents.md` brief the helpers by code
  directions; `SKILL.md:82` hands the meanings to the critic and verifier only as part of a printout.
- **Partner change.** Hypothesis 4's check, so the list read is cut by the rule.
- **Cheapest test that could refute it.** One agent on the 351 meanings of `review.json` alone, blind to the 20
  findings: if it returns nothing the findings lack, meanings are a view and a base, not an instrument.
- **Cost.** One agent, about 150k tokens; a paragraph in `agents.md` if it pays.

## What I would not do next

More page work before the owner has said anything about the page (VQ 5, VQ 10, a fates page, a Diff filter): no
owner word on any page exists in the record, and the one observed behaviour went around it. A second whole review
of rnd: item 14 bounds it, and it would repeat point 2.

## Not established

Whether the owner opened `review.html` at all. Whether a continuation needs the direction helpers. Costs are
estimates from `metrics.md` rows of like agents.
