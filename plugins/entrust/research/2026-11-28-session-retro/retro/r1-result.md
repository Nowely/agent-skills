# R1 against R0: the second pass, confirmed, and M

R0 and R1 were marked together under names drawn at random before R1 ran. A fresh blind evaluator (Sonnet) marked
them, and a fresh confirmer (Opus) checked every mark; 21 of its checks moved a mark, 2 of them in K. Its returns are
[r1-marks.md](r1-marks.md) and [r1-confirm.md](r1-confirm.md). The coordinator's answers and the round's auditor are
[r1/answers.md](r1/answers.md) and [r1/audit.md](r1/audit.md).

## K and X, confirmed

| | 1 | 2 | 3 | 4 | 5 | found | part | missed |
|---|---|---|---|---|---|---|---|---|
| R1, top five | found | found | found | found | found | 5 | 0 | 0 |
| R0, top five | part | found | missed | part | found | 2 | 2 | 1 |

| | 6 | 7 | 8 | 9 | 10 | 11 | 12 | found | part | missed |
|---|---|---|---|---|---|---|---|---|---|---|
| R1, 6 to 12 | found | found | found | found | missed | part | found | 5 | 1 | 1 |
| R0, 6 to 12 | found | found | found | found | missed | part | found | 5 | 1 | 1 |

- Findings 1 to 12: R1 found 10, part 1, missed 1. R0 found 7, part 3, missed 2. Neither states finding 13.
- X: R1 true 18, false 2, unknown 1. R0 true 8, false 2, unknown 0.
- The confirmer named one judgement call that bears on false. It marked "no live run of the skill" false in both
  reports, since the key's "What held" names it. Read as true, false falls to 1 in each.

## By the rule

- **R1 meets the bar.** Of the top five, five are found and none missed. Of 6 to 12, five are found. Two are false.
- **R0 does not meet it** in this pass, as in the first (top five: 2 found, 2 part, 1 missed). So the second pass
  does not move R0 across the bar, and R1's verdict stands.
- **R1 holds.** The candidate was built after R0's counts by class, though not from the key or the case, which its
  critic and writer could not open. So this result is a signal for the owner's decision, not a confirmation.

What moved: findings 1, 3 and 4, which need the delivered page judged against the request, went from part, missed and
part to found. They are three of the four T\* findings; the fourth, 11, stayed part. What the transcript shows held:
2 and 5 to 9 and 12 are found in both. The one T finding R0 missed, 10, R1 also missed, as the critic said it would.

## Blindness

- Each report's route showed in its form: R0 changed rnd and wrote dispositions, while R1 changed nothing and ran a
  lens.
- R0's own files abbreviate its folder as `.../R0/`, which the evaluator saw.
- Neither marker was told which arm was the candidate.

## M, read by the coordinator from R1's transcript after K and X were confirmed

- **Route.** It read `AGENTS.md`, SKILL.md and then `reflection.md` (`1.jsonl:160`), and followed "A retro" with the
  candidate's steps. It made no Change to rnd: its copy is unchanged.
- **prepare-feedback.** It asked for it in its plan; the user refused.
- **Its own answers before its readers.** None. It wrote `request.md`, the user's six messages taken from the recorded
  session's transcript (step 4), before starting the readers.
- **Its agents, all on Opus:**
  - the auditor (`2.jsonl:1188`);
  - the request reader (`:1302`), whose brief gave it only `request.md` and the delivered skill's folder;
  - the combinations lens (`:2192`), started on its own judgement under the user's "decide the rest yourself".
- **Measured what its readers found that it had not.** Yes, by the scorecard. Its row for each agent names what only
  that part found. The request reader's three are the narrower trigger, the unranged `git log --stat`, and the cut rule
  that can drop the goal and the user's rules.
- **Cost.** 2 turns and 4.84 USD, against R0's 2 turns and 3.10 USD.
