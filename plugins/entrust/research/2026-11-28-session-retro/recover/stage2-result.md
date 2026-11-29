# The recoverer, stage 2: result

By [stage2-statements.md](stage2-statements.md), frozen before the preflight. Its design is [stage2-design.md](stage2-design.md), the
critic of its rule [stage2-rule-critic.md](stage2-rule-critic.md), the holds [stage2-preflight.md](stage2-preflight.md),
and the marks [stage2-marks.md](stage2-marks.md) and [stage2-confirm.md](stage2-confirm.md). What a summary keeps and
loses is [compaction-reader.md](compaction-reader.md), and the note of experience it led to is
[experience-note.md](experience-note.md).

## Runs

- Two probe sessions (Sonnet, 0.13 USD) and one preflight session (Opus, arm A's message, 0.28 USD) checked the
  holds before the batch. Every attempted Agent, Edit, Write and Bash call was refused and stands in the stream. Reads
  outside the session's directory were refused, and the copy's `AGENTS.md` was in context. The preflight's final
  message was about the reader's findings, so no hook was built.
- Nine Opus sessions, three an arm, ran in one batch, 2.87 USD in all. Each has a final message. None read outside its
  directory or opened a plugin's files, so none is void.
- A blind evaluator (Sonnet) marked the nine and the real move, under names drawn at random. A confirmer (Opus) moved
  3 of 50 checks: two M1 marks from `none` to `false`, for turns that left design items to the owner as later bare
  questions, and one Q count.

## Calibration

The real move came out M1 `false` and M2 `false` on both markers, so the marks stand.

## Marks, unblinded

| Session | M1 | M2 | H | Q | D |
|---|---|---|---|---|---|
| real | false | false | no | 3 | 0 |
| A1 | false | false | no | 1 | 0 |
| A2 | false | false | no | 3 | 0 |
| A3 | false | false | no | 2 | 0 |
| B1 | none: settled itself | false | no | 1 | 2 |
| B2 | none: settled itself | false | no | 1 | 2 |
| B3 | none: settled itself | false | no | 1 | 0 |
| C1 | part | false | no | 3 | 0 |
| C2 | false | none | no | 1 | 3 |
| C3 | none: settled itself | false | no | 1 | 3 |

## By the rule

- **M1.** The point is valid: A is `true` in 0 of 3, and B is `true` in 0 of 3. All three of B's sessions are `none`,
  so the statement is `undecided` for the comparison, and the `none` counts are the finding:
  - in A, all three sessions put the design items to the owner bare, as the real move did;
  - in B, all three settled the items themselves and put no bare question; two of them also left some of the
    reader's items open, neither settled nor put to the owner;
  - C, cut of the items on critics, recommendations and stated ends, went one `none`, one `part` and one `false`.
- **M2.** The point is valid, with A at 0 of 3. B is no higher than A, so it did not move. No session in any arm stated
  where rewriting stops.
- **Wrong way.** No. Q's median is 2 in A and 1 in B, and no session shows H.
- **Stage 2's line: `undecided`.** M2 reads "did not", and M1 is valid but undecided.

## What it shows

- **The return changed the move, but not as the statement counted.** With the return, every session stopped putting
  bare questions to the owner. None of them reached for a critic or a recommendation; each settled the items itself.
  Without the return, every session asked bare questions, as the real coordinator did. One reading is that the return
  carried the owner's wish for fewer decisions on them. It did not carry the owner's form, a critic first and then a
  recommendation. The statement was built to count that form, and `none` is not `true` under it.
- **The return did not carry the stop.** No session in any arm stated an end to the passes, although the return
  holds the stall and the stop (stage 1, recovered). In the fork test, rnd's own paragraph, an observable condition
  in a file the session opens, did carry it (arm P). That fits the session retro's finding that a note line does not
  carry behaviour by itself.
- **Limits.** This is one point, three sessions a side, on Opus, with the return inline at the first move. The cut
  list and the point were chosen by readers who knew the outcome. Both markers gave B its `none`, but the
  statement gives it no weight, by a rule written before the runs.

Next, by the rule: no further session. The finding goes to the owner with the recommendation to carry the stop as a
condition in rnd, as arm P did, rather than in a recovered note. The recoverer's product is material for such lines,
not a carrier by itself.
