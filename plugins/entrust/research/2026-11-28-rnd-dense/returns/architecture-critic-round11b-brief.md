# Round 11: the second architecture critic's brief, as sent

The one change from the brief as sent: absolute paths are replaced by what they name.

## Brief

You are fresh. The repository root is the working directory. Edit nothing in it. Write your return to
OUT=<a file in the coordinator's temporary directory>
and open nothing else in that directory. Another agent is editing `rnd/SKILL.md`'s Terms and Facts and `reflection.md`'s
"The scorecard" and "The record" while you read; those lines are not yours, and line numbers near them may shift.

A fresh reader followed `plugins/entrust/plugin/skills/rnd/` on a Create request
(`plugins/entrust/research/2026-11-28-rnd-dense/readers/fresh-reader-06.md`), and a writer answered it
(`plugins/entrust/research/2026-11-28-rnd-dense/07-fresh-reader-answered.md`). The writer left questions 1 to 4 of its
section "Questions for the owner" open because each closes only by a changed value. The owner wants a recommendation
on each. Read the four questions, the reader's findings they answer (8, 14, 15, 16, 19), and each line they name at its
place in the skill as it now stands.

Read also: rnd's `SKILL.md`, `references/reflection.md` and `references/writing.md` whole; `AGENTS.md` whole (its
"Design principles", "Flags" and "Portable workflows" bullets are the measure); the old page,
`git show origin/main:plugins/entrust/plugin/skills/rnd/references/reflection.md`, and what the run's records show each
part did: `plugins/entrust/research/2026-11-28-rnd-dense/returns/architecture-critic-reflection.md`, `rounds.md`,
`messages.md` and `requirements.md` (the owner's requirements, each with its source). Open anything these send you to.

For each question:
- list the options, the writer's and any better one, removal among them;
- judge each by the design principles and by what the records show (a run, or the owner's words); name what each
  option breaks or costs;
- recommend one, and give the change exactly: the file, the line as it stands, and the line after. Prefer rewording or
  removing to adding; a line added needs a run or the owner's words behind it, named. Say which recommendation changes
  a value the owner set, and which value.
Say what you could not settle from the files. Reply with one line per recommendation and the path of OUT.
