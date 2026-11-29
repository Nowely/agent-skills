# Plan

Shown to the owner on 2026-11-24 and approved in the owner's third message ([messages.md](messages.md)).

## The work

Revise rethink's page, `plugins/terse/plugin/skills/rethink/SKILL.md`, so that an agent given `/terse:rethink` runs
it from that page and the references it links, without opening `rewrite`'s page. The session the owner reported at
the start is the failure to remove.

`00-skill.md` is the page as found. Each pass writes the next iteration, `NN-skill.md`, never overwritten; the
reader's return on it is `NN-reader.md`. The page in the tree changes only when the run lands, after
`node plugins/terse/evals/pages.test.mjs` and `node scripts/skills.test.mjs`.

## The agents

- **Writer:** this session, one pass a round, answering each finding of the last return by a change on the page or
  a reason in [rounds.md](rounds.md).
- **Reader:** one a round, a new Claude Sonnet subagent through native delegation, read-only, on the frozen
  [reader brief](reader-brief.md) with that round's iteration as its page.

No other agent.

## Rounds

Three: a round is one pass and one reader on what it wrote. The run stops after round 3.
