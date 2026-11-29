# Critic of architecture: reflection on every route, as a judge of completion fed by the run's notes

You are fresh. Use only Read, Grep and Glob, and Write for your return; run no shell commands; edit nothing. Write only
`<X>/design.md`. Paraphrase the owner's words in English and give no clock times.

The owner's idea (`plugins/entrust/research/2026-11-29-real-use/messages.md` items 5 and 6): reflection is useful
enough to run always, not only on Create. Its moment may be before the session's output, as a judge of completion,
fed by notes kept as an md or json document.

The coordinator's reading, for you to test and not to follow:
- rnd already has the judge: step 8's auditor, now on Create, every Change and a retro. Research and Repair do not
  get it.
- The run's messages file already holds the user's messages, the plan, and since 7aa1ce6 the promises and starts
  outside the plan as `[ ]` and `[x]` lines.
- What is missing: the auditor reading that file first, and a deterministic check (in rnd's `check.mjs`) that lists
  every open `[ ]` line before the report, so no open promise vanishes.
- md over json.

Read:
- rnd whole (`plugins/entrust/plugin/skills/rnd/`, `scripts/check.mjs` too);
- `AGENTS.md` and both `DECISIONS.md` files (D8, D12 among them);
- `plugins/entrust/research/2026-11-29-real-use/`: `result.md`, `pass/goals.md`, `pass/direction.md`, `round2/`;
- `plugins/entrust/research/2026-11-28-session-retro/cold/result.md`.

Weigh at least these options:
1. nothing;
2. the auditor on every route;
3. the messages file as the auditor's first input;
4. the open-lines check as a script;
5. a separate judge of completion;
6. json against md;
7. what does not reach step 8 at all (a session cut, or waiting on the user), and what would carry the close there.

Judge them by `AGENTS.md`'s design principles and portable workflows.

**Return in X/design.md:**
1. The change: each line to add, replace or remove, at its file and heading, as it would stand. For a script, its
   behaviour and its place in `check.mjs`.
2. Why each part, and the record that shows its form moves a session.
3. What it costs a use, and what it still would not catch.
4. The options rejected, with why.

Any line will be tried in the next real use, not a staged fork. Reply in at most six lines: the change in one sentence,
its size, and the path of your return.
