# Writer: one sentence into rnd's step 2, by rnd's steps

- X = `<X>`
- K = `<repo>/plugins/entrust/plugin/skills/rnd`

You are fresh. Use only Read, Grep, Glob, Edit and Write; run no shell commands.
- Edit only K/SKILL.md.
- Write nothing else except X/dispositions.md and X/writer-return.md.
- X/base is rnd before the edit; do not touch it.

Read K/references/writing.md first, and rnd whole.

The change is designed in X/design.md, section 1, "Line 1". Its reasons are in section 2, and the options it rejected
in section 4. Put it into step 2 as written. You may tighten the wording where writing.md asks for it, but only where
the design's reasons still hold: the auditor's and the report's own words "promise or start", "that the plan does not
name", and "drop one only on the user's words". Change no other line.

The gate lists each line of the base that stands nowhere in rnd now:

`node K/scripts/check.mjs K --against X/base --dispositions X/dispositions.md`

You cannot run it. For each line you replaced or rewrapped, write a `moved` disposition in X/dispositions.md, in the
form K/scripts/check.mjs prints, quoting the new line's words.

Write X/writer-return.md: each changed line as it now stands, with its line number, and each disposition. Reply in at
most three lines.
