# Fable coordinator trial (stage 2 complete; stage 1 postponed; stage 3 next)

Question: does a Fable coordinator plan and judge better than an Opus coordinator on the same orchestrate page? Price is small and
known; the trial reads decisions, not cost.

Status: stage 2 complete (see [results.md](results.md)): Fable 8 of 8, Opus 5 of 8 on the scored points, counted by letters (counted by reasons DP5 is no difference, and the models differ on DP1 and DP4 only); the other three points are keyed to the
coordinator's recommendation, which the owner accepted, and both models gave that letter, so they are ties by
construction. The owner postponed stage 1. Stage 3 is next: the next real orchestrate task runs with Fable as coordinator and is measured with
`prepare-feedback` (`corpus` under a new slug, then `process --card`). The page under test is
`plugins/entrust/plugin` at `57be7c5` (entrust 0.55.1).

## Files

| File | What it holds |
|---|---|
| [protocol.md](protocol.md) | Stage 1, written before any session: hypothesis, arms, request slots, running and blinding, the fresh critic, marking sheet, decision rule, budget, confounds |
| [decision-points.md](decision-points.md) | Stage 2: eleven frozen decision points with closed choices, and the answerer brief |
| [results.md](results.md) | Stage 2 as run: per-point match for each model, totals over eleven points, and the amendments to the protocol |

## Untracked

- The recorded outcomes of the decision points, the scorer and the script that builds the bench copies: kept private. The repository's
  records of the same run also hold them, so stage 2 answerers work only from a bench folder outside the repository.
- The three request texts, the reference and answer sheets, the collected cards and briefs, the blinding key and the
  answerers' replies: research material, private by default; tracked only after a privacy read.
- The result record (metrics, conclusion) is added to this folder when the run is done.
