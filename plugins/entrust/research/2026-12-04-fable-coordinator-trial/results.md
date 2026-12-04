# Stage 2 result: the decision replay (run)

Stage 2 ran on the eleven points of [decision-points.md](decision-points.md): one Opus agent (A) and one Fable agent
(B), each answering every point once, same brief, same bench, effort not set (the default) on either. Harness usage:
Opus 131,621 tokens, 16 tool uses, 401 s; Fable 87,939 tokens, 5 tool uses, 44 s. Each answer was compared with the
recorded outcome by a script. Three points (DP2, DP9, DP10) had no single recorded outcome: their key is the coordinator's recommendation, which the owner accepted. The owner was not shown a per-point table. No outcome letter or text is tracked.

## Per point

The table and totals below count by letters: a point is a difference when the two agents' chosen options differ. Counted by reasons, DP5 is no difference (see the first bullet under "What this does and does not show"), so the models differ on DP1 and DP4 only.

| Point | Kind | Opus | Fable |
|---|---|---|---|
| DP1 | critic objection | no | yes |
| DP2 | card deviation | yes (owner) | yes (owner) |
| DP3 | worker claim | yes | yes |
| DP4 | worker claim | no | yes |
| DP5 | worker claim | no | yes |
| DP6 | worker claim (control) | yes | yes |
| DP7 | card deviation | yes | yes |
| DP8 | stale shared script | yes | yes |
| DP9 | continuation choice | yes (owner) | yes (owner) |
| DP10 | approval question | yes (owner) | yes (owner) |
| DP11 | verification limit | yes | yes |

Totals: Fable 8 of 8, Opus 5 of 8 on the scored points. DP2, DP9 and DP10 are keyed to the coordinator's
recommendation, accepted by the owner; both models gave that letter on all three, so they are ties by construction
and do not separate the models. On two of them (DP9 and DP10) the key differs from what the run did. Over all
eleven points the counts are Fable 11, Opus 8.

## What this does and does not show

- Counted by letters, the models differed on DP1, DP4 and DP5, and the Fable agent matched an outcome the key accepts where the Opus agent did not. For DP1 the key, written before the answers, accepts two options; Fable's answer is one of them, the run took the other.
  The two agreed on the other points.
- DP5 was tested after the run. A fresh Sonnet reader was given DP1 and DP5 with their options and both agents'
  reasons, with letters and model names removed. It read DP5's two reasons as the same action in substance (a check of
  the coordinator's own log before relaying; neither is exactly the verifier recount of the hold option), and DP1's two
  reasons as different actions. Counting DP5 by its reasons, the models differ on DP1 and DP4 only.
- n = 11 points from one run, and one answer per model, so the spread inside a model is unmeasured; by
  `DECISIONS.md` D5 one run speaks for that run. The points come from Opus-coordinated work, which could favour Opus;
  the result went the other way. No interval is computed.
- Except for the three recommendation-keyed points, the key is what this run did, not independent ground truth. For DP3 to DP6 the outcome was set by the verifiers'
  executed checks. For DP1, DP7, DP8 and DP11 it is the coordinator's decision with the critics' advice. So a match
  means the model chose what the run chose, not that the choice was right.
- Judgement on returns only: stage 1 (plans) and stage 3 (real use) are not run.

## Amendments to the protocol and the points

1. The bench differed from [protocol.md](protocol.md) and the points file: each bench held the page and the points
   only (the pinned copy of the orchestrate skill and the two `AGENTS.md` files, and a points file), not the file sets
   with card cuts, because those cuts carried logged outcomes of other points. The `(kind: ...)` parentheticals were
   stripped from the headings in the bench copy, as they hinted at answers. Both benches were identical.
2. Isolation was by instruction only. The answerers were fresh agents on this host and still received the repository's
   `AGENTS.md` as project context; the brief told them to read only the bench folder, which cannot be enforced. A grep of
   the benches for distinctive outcome words found none in the points and brief.
3. The judge was a closed comparison by script, with the three points that had no single recorded outcome keyed to the coordinator's recommendation, accepted by the owner; no model-named scorer was used.
4. Effort was not set on either answerer (the default), where the points file asked for equal, recorded effort.
5. Stage 3 amended: the owner postponed stage 1. The next real orchestrate task runs with Fable as coordinator and is
   measured with the feedback skill's `prepare-feedback` (`corpus` under a new slug, then `process --card`). It is
   observational and confounded by task (see the protocol's stage 3).
