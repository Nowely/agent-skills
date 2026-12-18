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
  when runs still break an already clear instruction, move the rule into one of these **structural carriers** rather
  than appending prose caveats:

  | Structural carrier | Replaces | Example |
  |---|---|---|
  | Deterministic script/eval gate | Prose reminders | `check.mjs --max-growth`, schema/lint assertions, prompt-style error output |
  | Fresh-reader information boundary | "Be objective / ignore my plan" | Withholding author rationale or design sketches until verdict |
  | Single-write verbatim slot | "Remember to carry X forward" | Drafting an owner question once in `Open` and reusing verbatim |
  | Executable probe / fault injection | "Verify edge cases carefully" | Running a failing input or injecting a fault in an isolated copy |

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

It gets the skill's folder with the files its links reach, and one request the skill should serve—never the PR
description, author intent, or plan. Pick a request that stresses a realistic edge or multi-condition path the change
touches rather than a trivial happy path. First, return a **2–3 sentence cold read** describing what the skill now
makes an agent do on that request (exposing hidden drift or unintended rules). Then answer: following only these files
on this request, at which line do you stop, guess or see two readings, and which line did you never need? Mark each
named line `stops`, `guesses`, `two readings` or `idle`, and return no rule to add.

- `stops`, `guesses`, `two readings`: change the line by [what earns a line](#what-earns-a-line).
- pre-existing out-of-scope findings on untouched lines: verify at their place before sealing `answers.md`; if
  confirmed out of scope and repository rules keep a defect log (such as `ISSUES.md`), record them there and cite the
  entry in the report rather than editing out of scope or leaving them unverified.
- `idle`: the report names it as a line to remove on the user's word.

## Removing beats adding

- Remove a duplicate, then move or link, then reword; add last.
- **1-in-1-out on failure fixes & retries:** On a failure-fix or retry `Change`, pass `--max-growth 10` to `check.mjs`
  (`0` on pruning passes). Adding prose requires pruning equal obsolete/duplicate text or replacing it with a structural
  carrier.
- **Model-generation pruning:** When a newer model generation arrives, actively audit prior workarounds and nominate
  now-redundant rules (`idle` or model-specific scaffolding) for removal on the user's word instead of accreting prose.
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

A round is one iteration of a text or study stage and the fresh agents' reads of it; a pass is the edits that answer a
round's findings and make the next iteration. A run with a second round or multi-stage study keeps `rounds.md` in the
run directory, one row per round: `round | iteration | contexts (used/budget) | net_words | returns | findings | regressions`,
where regressions are findings on a line the pass before it wrote or changed. The plan names the round and context cap.

When any stop trigger fires—regressions reach `>= 50%` of findings, two consecutive rounds yield no clear gain, the
stage budget is reached, the baseline is at ceiling (`< 20%` failure rate), retry prose grows `> 10%`, or at a planned
zoom-out checkpoint—invoke [retro](../../retro/SKILL.md) in `Checkpoint` mode (`critic of direction`, `top` tier) and
wait for its `continue` / `narrow` / `stop` gate verdict before another pass.
