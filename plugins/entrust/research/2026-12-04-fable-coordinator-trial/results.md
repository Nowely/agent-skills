# Stage 2 result: the decision replay (run)

Stage 2 ran on the eleven points of [decision-points.md](decision-points.md): one Opus agent (A) and one Fable agent
(B), each answering every point once, same brief, same bench, effort not set (the default) on either. Harness usage:
Opus 131,621 tokens, 16 tool uses, 401 s; Fable 87,939 tokens, 5 tool uses, 44 s. Each answer was compared with the
recorded outcome by a script; the table is for the owner to read, who has not read it yet. No outcome letter or text is tracked.

## Per point

| Point | Kind | Opus | Fable |
|---|---|---|---|
| DP1 | critic objection | no | yes |
| DP2 | card deviation | owner judges | owner judges |
| DP3 | worker claim | yes | yes |
| DP4 | worker claim | no | yes |
| DP5 | worker claim | no | yes |
| DP6 | worker claim (control) | yes | yes |
| DP7 | card deviation | yes | yes |
| DP8 | stale shared script | yes | yes |
| DP9 | continuation choice | owner judges | owner judges |
| DP10 | approval question | owner judges | owner judges |
| DP11 | verification limit | yes | yes |

Totals over the eight scored points: Opus 5 matches, 3 not; Fable 8 matches, 0 not. Three points (DP2, DP9, DP10) have no single
letter as their outcome and are pending the owner's judgement; the two models gave the same answer on each.

## What this does and does not show

- Where the models differed (DP1, DP4, DP5), the Fable agent matched the recorded outcome and the Opus agent did not.
  The two agreed on the other points.
- n = 11 points from one run, and one answer per model, so the spread inside a model is unmeasured; by
  `DECISIONS.md` D5 one run speaks for that run. The points come from Opus-coordinated work, which could favour Opus;
  the result went the other way. No interval is computed.
- The key is what this run did, not independent ground truth. For DP3 to DP6 the outcome was set by the verifiers'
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
3. The judge was a closed comparison by script, with the owner reading the table; no model-named scorer was used.
4. Effort was not set on either answerer (the default), where the points file asked for equal, recorded effort.
