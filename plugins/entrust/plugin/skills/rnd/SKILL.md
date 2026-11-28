---
name: rnd
description: >-
  Creates a skill for an agent or changes one: its SKILL.md, description, references and scripts, including
  making one from a workflow or a session and fixing one after feedback or a failed run. Also researches skills:
  whether one works, meets its requirements or beats another, and why it failed. Not for reviewing code, a pull request or a
  change to a skill's text, explaining how a skill works, running existing evals with no question to decide,
  collecting feedback from sessions, or improving a text written for people.
metadata:
  version: "0.51.0"
license: MIT
---

## Choose the route

| Route | When | Steps |
|---|---|---|
| Create | a new skill, or a rewrite of a whole one | all; for a new skill, all but 5 and 6 |
| Change | an instruction added, removed, moved or reworded | all |
| Repair | an edit that alters no instruction: a typo, a link | 1, 3, 4, 5, 7; a line the gate lists makes it a Change: return to step 2 |
| Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1, 2 before any agent or session, and 7, by [the research method](references/research.md) |

## Terms

| Term | Meaning |
|---|---|
| `<skill-dir>` | the directory this `SKILL.md` was opened from |
| `<plugin-root>` | the folder that holds the plugin's manifest |
| `<skills>` | the folder of each skill the change touches |
| `<dir>` | the skill's folder, or, when `<skills>` are several, the folder of skills holding them; a file outside a skill, such as a changelog, never widens it |
| `<base>` | a copy of `<dir>`, in a run directory outside it |
| `<file>` | the dispositions file, in the run directory |

## Facts

A fact is a value, a row, a case or a condition.

- A value changes only on the user's words naming the new value.
- Two places that disagree are a question for the user, never a merge.
- A choice the user leaves to you keeps both disagreeing values and removes no fact.

## Take the steps

1. **Read the repository's agent instructions** (`AGENTS.md`, `CLAUDE.md` and the files they link). Where they
   differ from these steps, they win.
2. **Plan, then wait.** Say what changes and why. Show a short plan: the edits, the checks, each agent with its
   model (step 6's reader included), and a rough estimate: how many agents and sessions, and about how long; no
   price and no token limit. Wait for the user's word; an approval that already covers the plan stands.
3. **Copy, then edit.** Save the user's messages as a file in the run directory and, for a skill that exists, copy
   `<dir>` to `<base>` before the first edit. Write by [writing.md](references/writing.md).
4. **Check the format** after each edit, until it exits 0: `node "<skill-dir>/scripts/check.mjs" <skills>`, or the
   host's own check where its adapter names one ([Claude's](../claude/references/external.md#checking-a-claude-target-skill)).
   When the skill sits in a plugin, add `--installed <plugin-root>` to this command and step 5's.
5. **Run the gate** after the last edit, until it exits 0:

   `node "<skill-dir>/scripts/check.mjs" <dir> --against <base> --dispositions <file>`

   It lists each line of `<base>` that stands nowhere in `<dir>` now. Answer each with a disposition in `<file>`,
   in the forms it prints; a `retired` one quotes the user's messages saved in step 3.
6. **Have the dispositions read** whenever the gate reports a disposition answered; the plan's word covers it.
   Start one fresh agent and give it only the paths of `<base>`, `<dir>`, `<file>` and the user's messages. Its question: does
   every fact and condition of each listed line stand at the place its disposition names, or do the user's quoted
   words ask for that very line to go? It marks each disposition `holds` or `does not hold`. Restore each
   `does not hold`, or put it to the user as a question; your judgement keeps none. Rerun step 5; it, not a
   second reader, checks what you restored.
7. **Report**:
   - for Research, the answer and the evidence it rests on;
   - what changed;
   - what was checked, and how it came out;
   - what did not run.
