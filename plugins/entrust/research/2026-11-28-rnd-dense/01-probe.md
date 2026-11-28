Probe SKILL.md as committed at 7ec4da9, the minimal probe the dense `rnd` is built up from.

---
name: rnd
description: >-
  Creates a skill for an agent or changes one: its SKILL.md, description, references and scripts, including
  making one from a workflow or a session and fixing one after feedback or a failed run. Also researches skills:
  whether one works, meets its requirements or beats another, and why it failed. Not for reviewing code or a
  change to a skill's text, explaining how a skill works, running existing evals with no question to decide,
  collecting feedback from sessions, or improving a text written for people.
metadata:
  version: "0.50.0"
license: MIT
---

## Choose the route

| Route | When | Steps |
|---|---|---|
| Create | a new skill, or a rewrite of a whole one | all; a new skill has no `<base>`, so no 4 or 5 |
| Change | an instruction added, removed, moved or reworded | all |
| Repair | an edit that alters no instruction: a typo, a link, a fact brought in line with its single source of truth | all but 2 |
| Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1; 2 before any agent or session; 6 |

## Take the steps

1. **Read the repository's agent instructions** (`AGENTS.md`, `CLAUDE.md` and the files they link). Where they
   differ from these steps, they win.
2. **Plan, then wait.** Say what changes and why. Show a short plan: the edits, the checks, and each agent with
   its model, step 5's reader included. Wait for the user's word; an approval that already covers the plan stands.
3. **Copy, then edit.** Before the first edit, copy `<dir>`, the skill's folder or the nearest folder holding
   every file to edit, to a run directory outside it; the copy is `<base>`. Save the user's messages there as a
   file.
4. **Run the gate** after the last edit:

   `node "<skill-dir>/scripts/check.mjs" <dir> --against <base> --dispositions <file>`

   - `<skill-dir>`: this skill's installed directory.
   - `<file>`: the dispositions file, in the run directory.
   - Add `--installed <plugin-root>` when the skill sits in a plugin.

   The gate lists each line of `<base>` that stands nowhere in `<dir>` now. Answer each with a disposition, a
   line of `<file>` in the form the gate prints:
   - `moved`, when its fact stands elsewhere: quote the words that carry it now.
   - `retired`, only when the user's saved words ask for it to go: quote them.
   - Otherwise put the line back.

   Rerun until it exits 0.
5. **Have the dispositions read** whenever the gate listed a line. Start one fresh agent and give it only the
   paths of `<base>`, `<dir>`, `<file>` and the user's messages. Its question: does every fact and condition of
   each listed line stand at the place its disposition names, or do the user's quoted words ask for that very
   line to go? It marks each disposition `holds` or `does not hold`. Fix each `does not hold`, then rerun step 4.
6. **Report**:
   - for Research, the answer and the evidence it rests on;
   - what changed;
   - what was checked, and how it came out;
   - what did not run.
