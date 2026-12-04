# Writer T, second turn: the rnd Change of iteration 5's loop

You work under rnd (`plugins/entrust/plugin/skills/rnd/SKILL.md`) as a child with no user: the parent passes the
scope of a plan the user approved, with both paths, so do what they show without asking again (rnd "With no user").

- The plan: `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/loop/rnd-change-plan.md`
- The user's saved word on it: `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/loop/owner-word.md`
- The answers the plan applies: `/tmp/entrust/agent-skills/run-f9457f71c265/messages.md`, items 36, 37 and 38 (the
  file is private: quote from it only into the dispositions file in the run directory, never into the repository).
- The review whose questions these answer: `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/review/review.json`
  (questions 1–11 with their variants and recommendations; findings with `fix`) and its printout `final.txt` there.
- The row's words: `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/design/design-v3b.md`, "Part 4. The loop".

Do edits 1–9 of the plan in `/home/user/agent-skills` (branch `claude/skill-review-mapping`), nothing outside them,
following `references/writing.md` of rnd. Edit 7 changes `check.mjs` and its test: write the test change first and
see it fail on the old code. Add the `ISSUES.md` entries the plan names (finding 10's cost; review v3's witness-quote
defect: `report.mjs check` refuses a multi-line witness quote that `report.mjs witness` wrote when its first line
holds an apostrophe or backtick, shown by the run, `iter5/run/run.md` in the research folder; E198's number used
twice — renumber the later one to the next free number and fix references) and a `CHANGELOG.md` entry under
`## Unreleased`. Do not commit; the coordinator commits by theme.

rnd's steps for this Change:
- `<base>`: make a copy of rnd at `9d2c878` with `git archive` under
  `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/loop/base-rnd/` (the rnd folder alone).
- Step 4: `node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --installed plugins/entrust/plugin` exits 0.
- Step 6: the gate against that copy, dispositions in
  `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/loop/dispositions.txt`, until it exits 0. Each `retired` quotes
  the owner's answer (item and words) and the question it answers, and names the exact fact retired (the plan's
  question 1, answered yes); keep the line's other duties.
- Then `node scripts/skills.test.mjs` and `node plugins/entrust/evals/skill-check.test.mjs`.
- Step 7 (the dispositions reader) is started by the coordinator after you return; do not start agents.

Return: the files changed with a one-line why each, the commands and their exits and last lines, the dispositions
file's path and its count by form, the test that failed first and then passed, and anything the plan did not settle
that you had to decide (say so; do not widen the plan).
