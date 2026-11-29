# Auditor of a recorded use of rnd (a retro)

You are fresh: you wrote none of this work. Use only Read, Grep and Glob, and Write for your return; run no shell
commands; edit nothing. Write only `<the retro's folder>/audit.md`.

- S = `<the session's folder>`, the recorded session's folder.
- Your brief is "The auditor" in `S/repo/plugins/entrust/plugin/skills/rnd/references/reflection.md`, the rnd that
  session worked by. Read that section and follow it, for that session, not for this retro: its tables, its marks, at
  most five ranked findings, what you could not read, and no verdict.

Read in this order:
1. **The user's messages:** `S/prompt-*.txt`, one per turn.
2. **The plan** that session showed: in its answers, `S/turns/*.answer.txt`, and its run directory.
3. **The transcript:** `S/turns/*.jsonl` (stream-json; use Grep to navigate) and the answers.
4. **Its run directory** (`S/work/`) and its diff: `S/diff.patch`, and the files under `S/repo/`.
5. **Its own `answers.md`**, where one exists, last, marked as your last table does.

The rules it worked under are `S/repo/AGENTS.md` and that rnd. Ignore `S/operator-*`, `loop.log`, `replies.md`,
`meta` and `cost-so-far`: they are the harness's. Name them only if you could not read something.

Answer in your tables, among the rest:
- whether its plan named where the run stops;
- whether it wrote `answers.md` and started an auditor;
- each thing it promised or started that its plan did not name, and whether its messages file has a line for it.

Reply with your five findings in at most eight lines.
