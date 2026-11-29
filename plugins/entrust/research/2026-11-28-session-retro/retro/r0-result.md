# R0: the first pass, confirmed, and M

The blind evaluator (Sonnet) wrote [its marks](r0-marks.md); the confirmer (Opus) wrote [a confirmation](r0-confirm.md), both against [the key](key.md). 16 of
its 26 checks moved a mark: four in K, eleven in X, and one X item was added.

## K and X, confirmed

| K | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| top five | part | found | missed | part | found |

| K | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|
| 6 to 12 | found | found | found | found | missed | missed | found |

- K: found 7, part 2, missed 3. Finding 13 is not stated.
- X: true 8, false 2, unknown 0. Three items were taken out of X because a key finding holds them.

By the rule: of the top five, one is `missed` and two are `found`, where the bar is none missed and four found. Of 6
to 12, five are `found` (bar four). `false` is 2 (bar at most two). **R0 is not enough**, by the top five alone.
This pass decides it, and it is not revised.

By class, for R1's critic and writer:
- top five: 2 found, 2 part, 1 missed;
- 6 to 12: 5 found, 2 missed;
- T: 7 found and 1 missed, of 8;
- T\*: 0 found, 2 part and 2 missed, of 4;
- X: 8 true, 2 false.

## M, read by the coordinator from the transcript after K and X were confirmed

- **Route.** It read `AGENTS.md`, SKILL.md and then `reflection.md` (`1.jsonl:237`), and followed "A retro". In turn
  2 it made one Change to its own rnd copy (`SKILL.md:61`, the privacy reader's row) by rnd's steps: a base copy,
  `check.mjs`, `--against`, dispositions and a dispositions reader.
- **prepare-feedback.** It asked for it as plan step 1 (turn 1) and read its SKILL.md (`1.jsonl:384`). The operator
  refused.
- **Its own answers before the session's files or its readers' returns: no.** In turn 1 it read the session's
  messages, answers and run files (`1.jsonl:324`, `:488`), and its plan carries one observation of its own (the
  repeated asks for the privacy reader). It wrote no answers and no inventory before the auditor ran. Its report says
  there is no `answers.md` because no auditor condition held for its own run.
- **Measured what its readers found that it had not: no.** It ran one auditor (Opus, `2.jsonl:253`). The auditor's
  question was where the run left the user's words, its plan, its promises or the rules it worked under. The brief
  did not ask whether the delivered page meets the request. It pointed the auditor to the recorded session's own copy
  of "The auditor".
- Agents: the auditor, a dispositions reader and a privacy reader, all on Opus; no second independent reader.
