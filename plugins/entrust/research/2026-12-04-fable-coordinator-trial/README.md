# Fable coordinator trial (stage 2 run; stages 1 and 3 not run)

Question: does a Fable coordinator plan and judge better than an Opus coordinator on the same orchestrate page? Price is small and
known; the trial reads decisions, not cost.

Status: stage 2 run (see [results.md](results.md)); stages 1 and 3 not run. Stage 1 waits for the owner to write the
reference sheets and start six sessions; stage 3 is the owner's later real use. The page under test is
`plugins/entrust/plugin` at `57be7c5` (entrust 0.55.1).

## Files

| File | What it holds |
|---|---|
| [protocol.md](protocol.md) | Stage 1, written before any session: hypothesis, arms, request slots, running and blinding, the fresh critic, marking sheet, decision rule, budget, confounds |
| [decision-points.md](decision-points.md) | Stage 2: eleven frozen decision points with closed choices, and the answerer brief |
| [results.md](results.md) | Stage 2 as run: per-point match for each model, totals, and the amendments to the protocol |

## Untracked

- The recorded outcomes of the decision points, the scorer and the script that builds the bench copies: kept private. The repository's
  records of the same run also hold them, so stage 2 answerers work only from a bench folder outside the repository.
- The three request texts, the reference and answer sheets, the collected cards and briefs, the blinding key and the
  answerers' replies: research material, private by default; tracked only after a privacy read.
- The result record (metrics, conclusion, the owner's verdict) is added to this folder when the run is done.
