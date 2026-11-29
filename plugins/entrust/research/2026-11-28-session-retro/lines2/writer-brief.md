# Writer: two lines into rnd, on the owner's word, by rnd's steps

- X = `<X>`
- K = `<repo>/plugins/entrust/plugin/skills/rnd`

You are fresh. Use only Read, Grep, Glob, Edit and Write; run no shell commands.
- Edit only K/SKILL.md and K/references/reflection.md.
- Write nothing else except X/dispositions.md and X/writer-return.md.
- X/base is rnd before the edit; do not touch it.

Read K/references/writing.md first, and rnd whole.

The owner gave the word for two changes (`plugins/entrust/research/2026-11-28-session-retro/messages.md`, items 20
and 21). A cold-start test showed that neither the paper nor a note carries either move (`cold/result.md` in the same
folder, C2 and C6).

1. **The plan names where the run stops.** On work that runs rounds, the plan that SKILL.md's step 2 shows states the
   round after which the run stops, and the user's number replaces the session's. Put it where a plan's content is
   listed, as a plan item: what the plan names gets run. rnd's `reflection.md` already says "a run stops at the
   number of rounds the user gives". By one owner per fact, keep the fact in one place and have the other point to
   it, or reword it to match. Do not leave two statements of it.
2. **The auditor on a Change.** The auditor's row in SKILL.md's Agents table gains a Change in "Runs when", so step 8
   writes `answers.md` and starts the auditor on every Change as on a Create. Keep every other condition the row
   holds, unless a condition now says nothing the new one does not already cover. Then fold it in, and keep its fact.

Change no other line. The repository's gate lists each line of the base that stands nowhere in rnd now:

`node K/scripts/check.mjs K --against X/base --dispositions X/dispositions.md`

You cannot run it. For each line you replaced, write a disposition in X/dispositions.md in the form K/scripts/check.mjs
prints. A `moved` disposition quotes the new line's words; a `retired` one quotes the user's saved words at its file
and line. Paths of the user's messages must be absolute.

Write X/writer-return.md: each changed line as it now stands, with its file and line number, and each disposition.
Reply in at most four lines.
