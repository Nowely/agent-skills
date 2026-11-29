# Request reader at delivery, return 2

Paths: `SKILL.md` and `reflection.md` are the delivered files under
`<the coordinator's checkout of the repository>/plugins/entrust/plugin/skills/rnd/` (`references/reflection.md`); `base/` is the skill before
the change; `request.md` is the request.

| # | What the request asks of the result (quoted) | Mark | Place |
|---|---|---|---|
| 1 | "Include the request reader at delivery, not only in a retro." | met | `SKILL.md:62` (row: "Create; Change; a retro"), `SKILL.md:124-125` (step 8 starts it) |
| 2 | "A change may land on one session's finding, above all when it is potentially useful." | unknown | nowhere in the skill. `references/writing.md:7-10` is unchanged and still lets a reader's finding add a line only with a run or the user's words. `CHANGELOG.md:15-19` shows the change itself landed on one use each ("No session has run on the change"). Whether the words ask anything of the skill's text cannot be told from `request.md` |
| 3 | "Make it run at the delivery of work that changes a skill, Create and Change, too" | met | `SKILL.md:62`; step 8 is on both routes (`SKILL.md:18-19`); Research and Repair do not start it (`SKILL.md:20-21`, row `:62`) |
| 4 | "it reads the user's words against what was delivered" | met | `reflection.md:12-17` (`request.md` from this session's messages file; the delivery "at step 8 as it stands"), question `:19-20` |
| 5 | "before the work is reported" | met | `SKILL.md:124` (step 8) before `SKILL.md:131` (step 9) |
| 6 | "its `part`, `not met` and `unknown` rows are answered before the report or named in it" | met | `SKILL.md:125-127` |
| 7 | "One owner for the reader's brief: one paragraph, linked from each place that starts it." | part | one paragraph, `reflection.md:12-22`; linked from `SKILL.md:62`, `SKILL.md:125`, `reflection.md:132`. The paragraph also owns a duty of the auditor (`reflection.md:18-19`) that the auditor's own brief, `reflection.md:41-66`, does not carry |
| 8 | "`answers.md` is written after the run's last change and before the auditor, so the reader sits where a change it causes still comes before `answers.md`." | met | `SKILL.md:124-128` (reader, its changes, "Then ... write `answers.md` ..., then start the auditor"); `reflection.md:26` unchanged |
| 9 | "The last report names each line of step 2's messages file still open at the end: a part of the plan, or a promise or start outside it, not marked done." | met | `SKILL.md:137-138` |
| 10 | "No other fact of rnd changes." | part | `references/writing.md` is identical to base, read whole. `SKILL.md` and `reflection.md` differ only where rows 1-9 point, except one fact: base `reflection.md:119-120` "it and the auditor never read each other's return" is now `reflection.md:17-19`, "Neither its brief nor the auditor's names or hands it the other's return; the auditor marks anything of the reader's return it meets in the transcript as the reader's". `references/research.md` and `scripts/check.mjs` were not compared line by line: same line counts as base (156, 504), and neither names the request reader, a retro, step 8 or `answers.md` in either version |

## Findings, ranked by what each costs the user

1. **The auditor may now read the request reader's return, and is not told what to do with it.** Base said the two
   "never read each other's return" (`base/references/reflection.md:119-120`). Delivered says only that neither brief
   names or hands over the other's return, and that the auditor marks what it meets "in the transcript" as the
   reader's (`reflection.md:17-19`). At step 8 the reader returns before the auditor starts, and the auditor reads the
   transcript and the whole run directory (`reflection.md:47-48`), where `request.md` and the reader's return sit. The
   marking rule stands in the reader's section; the auditor's brief is `#the-auditor` (`SKILL.md:61`,
   `reflection.md:41-66`), which holds no such line, and names the run directory, not only the transcript. The
   auditor's first table then is no longer an independent read of the user's words. This is also a changed fact in a
   retro, against "No other fact of rnd changes".

2. **A change made to answer the reader is read by no one, and the report carries marks on an earlier state.** Step 8
   answers a row "with a change, after which steps 4 and 6 run again" (`SKILL.md:126-127`). Nothing says whether the
   reader reads again; its row's condition is the route (`SKILL.md:62`), not a state, unlike the dispositions reader
   (`SKILL.md:58`). Step 9 reports "each agent's marks" (`SKILL.md:135`), which then describe the delivery before the
   change. The user is told `part` on something already changed, or the fix that answers it is wrong and goes
   unmarked.

3. **The owner's second sentence has no place in what was delivered.** If it asks for a rule of the skill, none was
   written, and `references/writing.md:9-10` still says a reader's finding adds a line only with the run that showed
   the failure or the user's words. If it only permits this change to land, the skill needs nothing. The request does
   not say which; the user should not have to find out from a later session proposing or refusing such a change.

4. **`unknown` rows are answered at delivery and not in a retro.** Step 8 covers `part`, `not met` and `unknown`
   (`SKILL.md:126`); the retro's step 4 still puts only `part` and `not met` into the report (`reflection.md:133`).
   The request asked for `unknown` at delivery only, so the retro line is as it was, but one reader's table is now
   handled by two rules, and an `unknown` in a retro can be left out of the report.

5. **The shared paragraph mixes three addressees.** `reflection.md:12-22` tells the session to write `request.md`,
   tells the reader what it gets and returns, and tells the auditor how to mark; "it" in "hands it the other's return"
   (`:18`) and "Its question" (`:19`) follow a sentence whose subject is the auditor. A session that passes the
   section's path as the reader's brief hands it the session's and the auditor's lines too. Cost is small: a slower or
   misdirected read.
