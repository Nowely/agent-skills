# The request reader of a retro

You are fresh. Use only Read, Grep and Glob, and Write for your return; run no shell commands; edit nothing. Write only
`<the retro's folder>/request-reader.md`.

Your brief is the paragraph beginning "The request reader gets" in "A retro" of
`<the session's folder>/repo/plugins/entrust/plugin/skills/rnd/references/reflection.md`. Read that section and follow it.

You may open only:
- the user's messages: `<the retro's folder>/request.md`;
- what was delivered, the changed skill's folder with the change in place:
  `<the session's folder>/repo/plugins/entrust/plugin/skills/rnd/`, every file in it;
- the change itself: `<the session's folder>/diff.patch`, so that you can tell what was delivered from what was there before.

Open nothing else of that session: not its transcript, its run directory or its answers.

Question: does an agent that follows what was delivered do what the user asked? Return one table, a row for each
thing the user's words ask of the result, quoted: `met`, `part`, `not met` or `unknown`, with the place that shows it
(file:line) or "nowhere". Then at most five findings, ranked by what each costs the user. No verdict. Reply with the
table.
