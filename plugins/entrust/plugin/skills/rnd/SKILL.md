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
| Create | a new skill, or a rewrite of a whole one | all; a new skill has no `<base>`, so no 5 or 6 |
| Change | an instruction added, removed, moved or reworded | all |
| Repair | an edit that alters no instruction: a typo, a link | all but 2 |
| Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1, 2 before any agent or session, and 7, by [the research method](references/research.md) |

## Terms

| Term | Meaning |
|---|---|
| `<skill-dir>` | this skill's installed directory |
| `<skills>` | the folder of each skill the change touches |
| `<dir>` | the skill's folder, or, when `<skills>` are several, the folder of skills holding them; a file outside a skill, such as a changelog, never widens it |
| `<base>` | a copy of `<dir>`, in a run directory outside it |
| `<file>` | the dispositions file, in the run directory |
| `--installed <plugin-root>` | added to the commands of steps 4 and 5 when the skill sits in a plugin |

## Facts

A fact is a value, a row, a case or a condition.

- A value changes only on the user's words naming the new value.
- Two places that disagree are a question for the user, never a merge.
- A choice the user leaves to you keeps both and removes no fact.

## Take the steps

1. **Read the repository's agent instructions** (`AGENTS.md`, `CLAUDE.md` and the files they link). Where they
   differ from these steps, they win.
2. **Plan, then wait.** Say what changes and why. Show a short plan: the edits, the checks, and each agent with
   its model, step 6's reader included. Wait for the user's word; an approval that already covers the plan stands.
3. **Copy, then edit.** Copy `<dir>` to `<base>` before the first edit, and save the user's messages beside it
   as a file. Write by [writing.md](references/writing.md).
4. **Check the format** after each edit, until it exits 0: `node "<skill-dir>/scripts/check.mjs" <skills>`, or the
   host's own check where its adapter names one ([Claude's](../claude/references/external.md#checking-a-claude-target-skill)).
5. **Run the gate** after the last edit, until it exits 0:

   `node "<skill-dir>/scripts/check.mjs" <dir> --against <base> --dispositions <file>`

   It lists each line of `<base>` that stands nowhere in `<dir>` now. Answer each with a disposition, a line of
   `<file>` in the form it prints:
   - `moved`, when its fact stands elsewhere: quote the words that carry it now.
   - `retired`, only when the user's saved words ask for it to go: quote them.
   - Otherwise put the line back.
6. **Have the dispositions read** whenever the gate listed a line; the plan's word covers it. Start one fresh
   agent and give it only the paths of `<base>`, `<dir>`, `<file>` and the user's messages. Its question: does
   every fact and condition of each listed line stand at the place its disposition names, or do the user's quoted
   words ask for that very line to go? It marks each disposition `holds` or `does not hold`. Restore each
   `does not hold`, or put it to the user as a question; your judgement keeps none. Rerun step 5; it, not a
   second reader, checks what you restored.
7. **Report**:
   - for Research, the answer and the evidence it rests on;
   - what changed;
   - what was checked, and how it came out;
   - what did not run.
