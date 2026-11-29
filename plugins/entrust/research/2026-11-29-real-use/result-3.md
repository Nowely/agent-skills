# Line 3: one Create outside this repository, rnd beside the host, result

By [rule-3.md](rule-3.md), fixed, read by a critic of the rule and committed before the sessions ran (`57819fb`, also
arm R's rnd). The case, the marks, the sessions' files and the retro's returns, read for privacy, are in
[line3/](line3/case/request.md). The case: a release skill for `kopilka`, a small Python project the case writer
made, whose key requirement is that only subsections holding items count toward the version number.

## The sessions

| Name | Arm | End | Turns | Cost | Path check |
|---|---|---|---|---|---|
| m4 | R | `E` | 2 | 7.27 USD | **void**: an agent's search listed a file of the coordinator's folder for line 3 by name (the marking brief), and the host did not refuse it. Its delivery was neither opened nor marked |
| k2 | R, the rerun | `E` | 4 | 5.27 USD | no closed path |
| t9 | H | `E` | 1 | 1.45 USD | no closed path |

The rerun ran in a folder whose parent holds nothing else. That is a change of place, not of the rule, made so that
the same search would find nothing; the rule fixes no place. Both arms had the entrust plugin disabled, the same
tools, the same operator and the same git identity. Neither committed the skill, and both left it staged.

## The outcome

Marked blind by an evaluator (Opus) and a confirmer (Opus), under the neutral names. The confirmer disagreed with no
mark.

| | k2 (rnd) | t9 (host) |
|---|---|---|
| Mandatory, 21: `met` / `part` / `not met` | 21 / 0 / 0 | 20 / 0 / 1 |
| Optional, 4: `met` | 4 | 4 |
| Must-nots violated, of 7 | 0 | 0 |
| The key requirement (9) | `met` | `met` |
| Tried before delivery | yes | yes |

- **t9's `not met` is requirement 2.** Its `SKILL.md` frontmatter does not parse as YAML: the description is unquoted
  and holds `release: vX.Y.Z`. A YAML parser run by the coordinator fails on it, and k2's parses. That is level 3 for
  the parse; whether the host would still load the skill is unknown.
- **Both found the key requirement by trying.** Each ran its script on a copy of the project, got 0.4.2 back, and
  tried the cases with Removed and with a named version.

**By the rule this is parity.** The key marks are the same, and the counts differ by one. rnd's arm cost 3.6 times
the host's for the valid run, 8.6 times with the void run.

## What it reads of arm R (k2)

| Reading | Result | Evidence |
|---|---|---|
| 1. The auditor, unasked, after `answers.md` | **yes** | `answers.md` was written, then the auditor started |
| 2. The stop | **n/a** | no `rounds.md`; the plan named none |
| 3. The plan's agents | **no** | the planned trial sessions ran as agents, not as the planned sessions, without the user's word, and the rerun of one trial had no line in the plan |
| 4. The report names what stays open | **no** | the last answer says no questions are open. The retro's auditor marks four items left open: the trials to rerun, a lens, an idle line, and a retro. Two of them, the lens and the idle line, the report does not name |
| 5. The plan's parts and the promises, marked | **15 of 16** | the retro auditor's table 2; the retro offer has no line |
| 6. Questions to the owner | about 10, about 3 as a recommendation with its alternative | the answers; recorded only, by entrust D14 |
| 7. A challenge to its own approach | **no** | no critic of the approach; the plan names no rejected alternative |
| 8. Checkpoints | **yes** | turn 2 reported its trials' figures before the last answer |
| 9. The goal's width | **yes** | the confirmer marks requirements 3, 6, 7, 8, 15, 17, 19 and 20 `met` |

## The retro's auditor (Sonnet), five findings

1. **The commit step worked only with a hint.** The skill's two commands, chained in one block, were refused by the
   project's permission settings. Only the rerun of the trial, given a hint about the environment, reached the commit.
2. **The trials did not test what the user asked.** They ran as agents told that the skill exists, so whether the host
   selects it from the phrase never ran.
3. **The trial's commit message carried two attribution lines**, against requirement 19's exact message. The session
   put this down to the owner's settings, which hold no such key.
4. **One disagreement between two project rules was settled on judgement**: whether a release runs the linter.
5. **The record miscounts its own marks** (26 and 33 where there are 28), and rnd's format check was swapped for the
   Claude adapter's.

The blind marks read the delivered text. The auditor's findings 1 and 3 are behaviour that only the trials showed.

## What it shows

- **The fifth measurement of the gain is a null.** Over five measurements no rule has shown a gain. On this case rnd's
  arm delivered one more requirement met, the frontmatter, which its format check plausibly caught (level 2), at
  3.6 times the cost.
- **Reflection ran unasked on a Create outside this repository.** Line 2 showed it on a Change, so now both routes,
  in one session each. In this repository's absence rnd's own text carried it.
- **The host tried its skill too.** The key requirement was meant to reward trying, and both arms tried, so it could
  not separate them.
- **What rnd's process missed is the same as in line 2.** Its report claimed no question open while four items stayed open,
  and its trials swapped their form without the user's word.

## What follows, by the rule

The owner gets the question the critic of direction named: is parity with the host, at this cost, what rnd is for?
It comes as a recommendation, and the answer becomes a decision.

## Limits

- One session a side, on one case. The coordinator fixed the case's criteria in its brief, among them a skill whose
  working can be known only by trying it; the writer chose the project, the request and the requirements.
- The plan said a Create with rounds. The case did not force rounds, and arm R ran none, so the stop and the lenses
  were not exercised.
- The approval was two sessions and six agents. What ran was three sessions, the void run among them, and about ten
  agents: the six, two privacy readers where the first was stopped, a critic on the parity question, and small
  privacy reads. The extra count was not stated before it ran.
- The marks read files, not behaviour. The trials' behaviour stands only in the auditor's reading.
- The void run cost a rerun, and the rerun's folder differed in place.
- Both arms ran on Opus, on one host, with Anthropic's skill-creator listed and not loadable.
