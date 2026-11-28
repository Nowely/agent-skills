# Rounds

Rounds of PR 120's work, in order. Findings are what the round's reader reported against the text or run it read;
a regression is a finding that a later round traced to the text an earlier round's fix wrote or moved. The judges'
returns are kept in [returns/](returns/), one file a round, named by the order they ran; the table's
rounds are not numbered the same, so the list below points each round to its return. Where a return
does not separate a count, the cell says so instead of guessing.

| Round | Reader and input | Findings | Regressions |
|---|---|---|---|
| 1 | The review of `c435d99`, by the coordinator, read against the owner's direction | 12 items and 5 decisions put to the review (a to e) | 0, first round |
| 2 | Quality critic on the text after the review's fixes | 31: 2 blocking, 17 should, 12 could | not separated in its return |
| 3 | Verifier of the fixes to round 2's findings, over 7 commits | 3 not fully answered (2 partly, 1 not) of 32 marks, and 8 new contradictions or gaps | 8 of 8 new ones sit in a sentence a round-2 fix wrote; 0 marks made worse |
| 4 | Verifier of the dispositions file, 76 lines | 18: 16 part, 2 do not hold | not traced in its return |
| 5 | Architecture critic on whether the body should be rebuilt | verdict `change approach`: 1 gap (Change's finish not reached) | 0 |
| 6 | The rebalance (two commits) read by a verifier: moved rules, Change's step 9, the selection check, the description | 11: 5 in the moved rules (2 part, 3 unreached by any link), 4 differences between step 9 and Create's steps 7 to 10, 2 contradictions in the selection check | 11 of 11 lie in text the rebalance moved or wrote |
| 7 | Architecture critic on why Change sessions skip the finish | verdict `change approach`: 1 (the cause lies at the plan, not at the finish) | 0 |
| 8 | Trial, Change and Create sessions, one a side, on the head before the plan sentence | 2 counted `false` (no quality critic, no close-out) in the Change session; the Create session held; 2 more reported | 0 |
| 9 | Trial, a second Change session, on the head with the plan sentence | 2 counted `false` (the judges were put as a question; none started) | 0; the sentence did not hold and was taken out |
| 10 | Selection check, first batch (3 requests meant, 3 near misses) | void: the set's writer had read the description | not applicable |
| 11 | Selection check, second batch, a fresh set | 1 (a request to create a skill went to a rival) | 0 |
| 12 | Critic of direction, on the branch head | verdict `change direction`; not itemised | 0 |
| 13 | Audit of the coordinator's work after a compaction | 5 findings, plus 4 rows part or not met in its tables | 0 |

## Returns by round

- Round 1, the review of `c435d99`: [01-review-critic.md](returns/01-review-critic.md) (the critic's return on that review).
- Prior art read for the plan: [02-prior-art.md](returns/02-prior-art.md) (no round of the table).
- Round 4, verifier of the dispositions file: [03-dispositions-verifier.md](returns/03-dispositions-verifier.md).
- Round 5, architecture critic: [04-architecture-critic.md](returns/04-architecture-critic.md).
- Round 2, quality critic: [05-quality-critic.md](returns/05-quality-critic.md).
- Round 3, verifier of the fixes: [06-fixes-verifier.md](returns/06-fixes-verifier.md).
- Round 6, verifier of the rebalance: [07-rebalance-verifier.md](returns/07-rebalance-verifier.md).
- Round 7, architecture critic on Change's finish: [08-finish-architecture-critic.md](returns/08-finish-architecture-critic.md).
- Rounds 8 and 9, trials: [09-trials.md](returns/09-trials.md).
- Rounds 10 and 11, selection check: [10-selection.md](returns/10-selection.md).
- Round 12, critic of direction: [11-direction-critic.md](returns/11-direction-critic.md).
- Round 13, the audit, is not kept.
