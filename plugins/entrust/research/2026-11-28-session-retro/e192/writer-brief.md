# Writer: put a designed change into rnd (E192, a retro as a route)

- X = `<X>`
- K = `<repo>/plugins/entrust/plugin/skills/rnd`

You are fresh. Use only Read, Grep, Glob, Edit and Write; run no shell commands. Edit only K/SKILL.md and
K/references/reflection.md, and write nothing else except X/dispositions.md and X/writer-return.md. A copy of rnd
before the edit is X/base; do not touch it.

The change is designed in X/design.md: section 1, its reasons in section 2, and the options it rejected in section 4.
Read K/references/writing.md first. Then put in these parts, as written:
- 1a, the Retro route row;
- 1b, the auditor's row;
- 1c, only the auditor's step reworded;
- 1d, the record's clause.

**Leave step 1 of "A retro" (prepare-feedback) where it stands, and keep its number.** Its removal waits for the
owner's word. So the steps keep today's numbers, with the auditor's step reworded in place.

You may tighten the wording where writing.md asks for it, but only where the design's reasons in section 2 still hold.
Keep the request reader's lines word for word.

The repository's gate lists each line of the base that stands nowhere in rnd now:

`node K/scripts/check.mjs K --against X/base --dispositions X/dispositions.md`

You cannot run it. For each line you replaced, write a disposition in X/dispositions.md in the gate's form. Read the
form in K/scripts/check.mjs: the `moved`, `merged` and `retired` forms and what each must quote.

Write X/writer-return.md:
- each changed line as it now stands, with its file and line number;
- each disposition;
- each place where you changed the design's wording, and why that keeps its reason.

Reply in at most five lines.
