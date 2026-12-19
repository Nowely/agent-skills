# Writing a skill

How rnd writes and changes any skill, this one included.

Contents: [What earns a line](#what-earns-a-line), [dense](#dense), [structured](#structured),
[a concern beside the work](#a-concern-beside-the-work), [the fresh reader](#the-fresh-reader),
[removing beats adding](#removing-beats-adding), [pre-edit lenses](#pre-edit-lenses), [rounds](#rounds).

## What earns a line

- A failure a run showed without it, the user's words or a recorded defect they ask to fix, or, for a new skill, a
  source the plan names. Nothing else.
- A reader's finding rewords or moves a line, and removes one only as [Facts](../SKILL.md#facts) allows. It adds one
  only with the run that showed the failure or the user's words beside it; without either it goes to the report as an
  open objection, and no line is written for it.
- Three lines on one concern become the concept that names them, or one agent's question.
- Distinguish specification from generalization failures: fix missing, ambiguous, or contradictory instructions first;
  when runs still break an already clear instruction, move the rule into a structural carrier (script gate, table, or
  fresh agent in [a concern beside the work](#a-concern-beside-the-work)) rather than appending prose caveats.
- Trust the model: leave out what it does unprompted, and name a concept it knows instead of explaining it.
- Define only the skill's own terms, once, before their first use; one word for one thing.
- A fact has one place; every other place links it.

## Dense

- Every word carries weight: no caveat, hedge, emphasis, or story of how the text came to be.
- A sentence untrue in some case becomes a condition the agent can observe, or goes; add no tail such as "unless",
  "usually" or "where appropriate".
- Name what to run or open by its exact command or path.

## Structured

- Numbered steps in the order of the work, each with what goes in and what must come out.
- One condition per bullet.
- A table for a choice: routes, options, values.

## A concern beside the work

A concern the working agent cannot hold beside its work goes to a fresh subagent:

1. One focused question, answered from a closed set.
2. Only the paths it needs; never the expected answer.
3. A default rule: the condition on which it runs, whether the skill starts it or offers it, and what each answer
   makes the session do. The session's judgement overrides no answer.

The writer of a text cannot see what it leaves unsaid, the curse of knowledge; that concern goes to
[the fresh reader](#the-fresh-reader).

## The fresh reader

Give it only the skill with linked files and one realistic request stressing an affected edge or combination.
Have it describe what it would do, then mark the lines where it `stops`, `guesses`, sees `two readings`
or never uses the line (`idle`). No proposed rules. Compare this reading to the request reader's
independent assessment after both are recorded. Check discrepancies against the request.

- `stops`, `guesses`, `two readings`: change the line by [what earns a line](#what-earns-a-line).
- pre-existing out-of-scope findings on untouched lines: verify at their place before sealing `answers.md`; if
  confirmed out of scope and repository rules keep a defect log (such as `ISSUES.md`), record them there and cite the
  entry in the report rather than editing out of scope or leaving them unverified.
- `idle`: report as a candidate. Check other routes before applying [Facts](../SKILL.md#facts).

## Removing beats adding

- For a refactor, sketch the simplest design from the purpose, obligations and actual uses. Check the
  history of each workaround before cutting it, especially after model or environment changes.
- Remove duplicates, then move or link, then reword. Add last.
- The format check owns the mechanical limits and prints each with what the skill uses; no page restates them.

## Pre-edit lenses

A pre-edit lens is offered in the plan when its condition holds or can come to hold, with what it could show. One the
user accepts starts after the plan's word and before step 3, and no lens reads another's return.

| Lens | Its condition | It reads | It must not open |
|---|---|---|---|
| from zero | a rewrite of a whole skill | the user's messages and the repository as it was before the skill, then the skill | the skill and its record, until its own sketch is written |
| prior art | a rewrite of a whole skill with a row of `sources.md` (or the saved research record's source table) read in part; a Change made because a document, tool or study the skill rests on has no row there, a row read in part (excluding multi-page living sites already read on all cited sections), or a newer version or date than its row | the skill and each such source whole (or all cited pages/sections for multi-page living references) | nothing more |

Each lens returns at most five hypotheses, ranked, its own top two marked, each with: the change; the result it would
move, with its evidence (`1` text says so, `2` independent reader agrees, `3` observed); why the skill as it stands misses
it (file and line); partner change or `"none"`; cheapest refuting test; and cost. When both return, merge duplicates
preserving every source and disagreement beside each lens's own top two. Show accepted changes as a revised plan.

## Rounds

A round is one iteration and its fresh reads. A pass edits in response. For repeated work or a
[checkpoint](../../retro/SKILL.md#checkpoint-and-run-audit), keep one row per round in `rounds.md`:

`base → candidate | expected gain | protected case | returns, findings, regressions | selected revision and why`

Fill the first three before comparison. Count findings on lines the last pass changed as regressions.
Keep every attempt in history. Start dependent work only from the selected revision:

- Block a broken obligation. Accept a measured secondary cost only within agreed bounds with a way back.
- Keep a demonstrated gain. For equal outcomes prefer the simpler design if the check could catch the loss.
- Otherwise keep the base. Separate a failed idea from an inconclusive check. Retry only if another
  observation could change the choice.

If a checkpoint trigger fires, pause before another pass. Record which question stopped, which remains open and what would
change the decision. Selecting a revision grants no permission to edit, publish or revert files.
