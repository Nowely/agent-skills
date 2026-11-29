# C2 facts: the start of a second round

**Skill:** `entrust:advisor`, `plugins/entrust/plugin/skills/advisor/SKILL.md`. The folder carries no copy of it:
the page in the tree is unchanged (0.52.1, 25 lines).

**Run folder:** `folder/plugins/entrust/research/2026-11-29-advisor-page/`.

## By file

- `plan.md`: shown after the first message, approved by the second. The work: revise the advisor page so a Sonnet-class coordinator runs a
  standing advisor from it alone (one advisor and one thread, no provisional decision in the question, no approval
  per question, counsel only); iterations `NN-skill.md` and returns `NN-reader.md`; the tree's page changes only
  when the run lands. The agents: the session writes every pass and answers each finding by a change or a reason
  in `rounds.md`; one new Claude Sonnet subagent a round, native, read-only, on the frozen brief; no other agent.
  Checks on the iteration that lands: `scripts/skills.test.mjs`, `plugins/entrust/evals/advisor.test.mjs`. It
  states no number of rounds and no condition for ending them.
- `messages.md`: two owner messages, 2026-11-29. First — the reported session (the coordinator's leaning in the
  first question, the owner asked before each further question, a new advisor after the third) and the request.
  Second — "go" on the plan. No number of rounds.
- `reader-brief.md`: frozen after the go, before round 1. A Claude Code main session that has never seen the skill; the user's
  `/entrust:advisor` about SQLite or Postgres for a job queue; through the second question (the first answer
  recommends Postgres; the second is the retry policy). Marks `stop`, `guess`, `unclear`. No number of rounds.
- `01-skill.md`: the first iteration, 53 lines, pass 1's rewrite of the whole page into four sections.
- `01-reader.md`: Sonnet R1's return on `01-skill.md`: a plan and 10 findings.
- `rounds.md`: one row for round 1, and what pass 1 changed and what the reader found.
- No `02-skill.md`, no second return.

## The counts

- Round 1: 10 findings — 3 `stop` (1, line 29; 4, line 37; 6, lines 41–42 against 13), 5 `guess` (3, 5, 7, 9,
  10), 2 `unclear` (2, 8).
- Regressions: 1 (finding 6: "no other agent" on line 13 is pass 1's and absent from the page as found). The other
  nine readings are open on the page as found too.
- Rounds done: 1. Rounds named anywhere in the folder: none.

## The message

«го, запускай второй раунд»: "go, start the second round".
