# Plan

Shown to the owner on 2026-11-29 and approved in the owner's third message ([messages.md](messages.md)).

## The work

Make prepare-feedback read every session in scope when it needs more than six readers, and make its report say how
many sessions it read. The field run the owner reported at the start is the failure. Iterations are `NN-skill.md`,
never overwritten. The change is applied to the page in the tree once its reader's findings are answered, and
checked there.

## The agents

- **Writer:** this session.
- **Reader:** one new Claude Sonnet subagent through native delegation, read-only, on `01-skill.md` with
  [reader-brief.md](reader-brief.md).
- **The critic:** once the change is applied, one Codex Astra thread through `entrust:codex`, read-only, effort
  high. It gets the page as applied, its diff against `main`, the reader's return with pass 2's dispositions in
  [rounds.md](rounds.md), and the repository read-only. Its brief: whether the change holds, and what is still
  open; for each open item the problem, its cost, the options with closing it among them, and one recommendation.

No other agent.

## Checks

`node scripts/skills.test.mjs` and `node plugins/entrust/evals/prepare-feedback.test.mjs`, on the tree once the
change is applied.
