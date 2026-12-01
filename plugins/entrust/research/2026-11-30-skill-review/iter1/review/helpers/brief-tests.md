# Brief: the tests helper

Read `/tmp/entrust/agent-skills/run-f9457f71c265/iter1/review/helpers/common.md` first; it is part of this brief.

Your direction is **Tests**: for each requirement and risky branch, name the test that catches a plausible
regression, or the regression that escapes and the smallest test that would catch it, at a level the project uses.
Check that tests detect wrong behaviour rather than repeat the implementation. You may run nothing: every statement
about a test is a reading of its code, and say so.

The diff holds no test file. The tests of this object live outside it:

- `plugins/entrust/evals/skill-check.test.mjs` (cases of `check.mjs` and of the Claude adapter);
- `scripts/skills.test.mjs` (the repository's suite over every plugin's pages, which imports `skillAt`);
- any other suite that reads `plugins/entrust/plugin/skills/rnd/` (search `plugins/entrust/evals/` and
  `plugins/entrust/evals/run-all.mjs`);
- for the Markdown pages, the recorded sessions under `plugins/entrust/research/` (2026-11-26-skill-creator,
  2026-11-28-rnd-research, 2026-11-28-rnd-dense, 2026-11-28-session-retro, 2026-11-29-real-use): a session under a
  rule written first is the project's test of a skill's text (D2, `plugins/entrust/DECISIONS.md:17`).

1. **`check.mjs` branch by branch.** A table: each rule (1, 3, 6, 8, 9, 10, 11, 12), each refusal of `frontmatter`
   and `scalar`, each refusal of `refused` (`check.mjs:395-410`), each branch of the loop of `preserved`
   (`:412-429`), `respelt`, the decimal guard of `stands`, each usage refusal and each exit status of `main`
   (`:442-502`) — against the case in `skill-check.test.mjs` that would fail if the branch were wrong
   (`path:line` and the assertion's words), or "none", with the regression that escapes and the smallest case that
   would catch it. Say for each cited case whether it asserts the outcome or only that the call ran.
2. **The requirements R1–R45**: which have a recorded session or a suite case behind them at or near this text
   (name the record, its commit of rnd where the record gives one, and what it marked), and which have none. For
   R45 name the record of each of its four validations, or that none exists.
3. **The routes and the agent rows**: for Create, Change, Repair, Research and Retro, and for each row of the
   Agents table, the recorded session that ran it at a commit whose text of that part equals the head's
   (`git log -L` or `git diff <commit> 08ee1d4 -- <file>` shows whether the lines changed since), or that the lines
   as they stand are untested. `plugins/entrust/DECISIONS.md` D12's evidence says of one line "the line is
   untested"; find the others.
4. The coordinator's leads L1, L23 and L24.

Write your return to `/tmp/entrust/agent-skills/run-f9457f71c265/iter1/review/helpers/return-tests.md`.
