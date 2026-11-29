# Plan

Shown to the owner on 2026-11-29 and approved in the owner's second message ([messages.md](messages.md)).

## The work

Revise the advisor page, `plugins/entrust/plugin/skills/advisor/SKILL.md`, so that a coordinator of Sonnet's class
runs a standing advisor from that page and the pages it links alone, as the page means: one advisor and one thread
for the task, each question without the coordinator's provisional decision, no approval asked before each
question, counsel and no edits. The session the owner reported at the start is the failure to remove.

Each iteration is a numbered file in this folder, `NN-skill.md`, never overwritten; the reader's return on it is
`NN-reader.md`. The page in the tree changes only when the run lands.

## The agents

- **Writer:** this session, on every pass. It answers each finding of the last return by a change on the page or
  by a reason in [rounds.md](rounds.md).
- **Reader:** one a round, a new Claude Sonnet subagent through native delegation, read-only, given the frozen
  [reader brief](reader-brief.md) with that round's iteration as its page and nothing else of this run.

No other agent.

## Checks

`node scripts/skills.test.mjs` and `node plugins/entrust/evals/advisor.test.mjs`, on the iteration that lands.
