# rnd after the fresh reader's return

Header: `rnd` as committed at 51d6654 (branch claude/wonderful-clarke-dcuqt2), [iteration 03](03-requirements-returned.md)
with each line reworded, moved or removed that a fresh reader, following the skill on the request "Fix E178 from
plugins/entrust/ISSUES.md." (translated), marked `two readings` or `guesses`. No session has run it. Round 6 in
[rounds.md](rounds.md).

## What changed, by finding

Places at 03 are the reader's; places at 04 are this file's text. No line was added as a new rule: where a clause
grew, the table names what stands behind it.

| Finding | Mark | At 03 | At 04 | Change |
|---|---|---|---|---|
| 1 | two readings | SKILL.md:19-20 | SKILL.md:19-20 | reword: a changed script behaviour is a Change, and a Repair alters no instruction and no script's behaviour |
| 2 | guesses | SKILL.md:16-21 | SKILL.md:19-20 | reword: an edit the request does not name is a Change, and a Repair is an edit the request names |
| 3 | two readings | SKILL.md:31 | SKILL.md:31 | reword: the run directory is where the repository's rules put this run |
| 4 | two readings | SKILL.md:28 | SKILL.md:28 | reword: `<plugin-root>` is the folder the host installs as the plugin |
| 7 | guesses | SKILL.md:41 | SKILL.md:41 | reword: both disagreeing values are kept where they stand |
| 9 | guesses | SKILL.md:90 | SKILL.md:91-92 | reword: the request to do the work is no approval, as the old `rnd` said (its SKILL.md:105) |
| 10 | guesses | SKILL.md:82-83 | SKILL.md:84 | reword: the plan is shown with its questions |
| 12 | guesses | SKILL.md:52 | SKILL.md:58 | reword: "a session" is the evaluator's row, and "a second round" is the fresh reader run twice (a round, as the old plan page defined it, is one pass from a text to a judge's or a check's result) |
| 13 | guesses | reflection.md:58 | reflection.md:58 | reword: prior art's source is a document, tool or study the skill rests on |
| 14 | guesses | writing.md:7 | writing.md:7-8 | reword: a recorded defect the user asks to fix earns a line; AGENTS.md's rule on defects recorded in `ISSUES.md` stands behind it |
| 16 | two readings | SKILL.md:93-94 | SKILL.md:95-97 | reword: the host is the one the skill targets, and its check takes the common check's place |
| 17 | guesses | SKILL.md:93 | SKILL.md:95 | reword: the format check runs after each edit inside `<skills>` |
| 19 | guesses | SKILL.md:102 | SKILL.md:105 | reword: the gate lists lines of Markdown files |
| 21 | guesses | SKILL.md:105, :109 | SKILL.md:56, :108 | reword and remove a duplicate: the reader's row reads each answered disposition once, and step 7 points to the row |
| 22 | two readings | SKILL.md:110-111; reflection.md:51-52 | SKILL.md:113-115; reflection.md:51-52 | reword and remove "beside the auditor": the auditor starts on its row, and each accepted lens at step 8 |
| 23 | guesses | reflection.md:45 | reflection.md:45-46 | reword: a fix at step 8 reruns steps 4 and 6, whose own conditions already require it |
| 25 | two readings | SKILL.md:70-71 | SKILL.md:69-73 | reword: a scope is a parent's pass of a plan the user approved, as the old `rnd` said (its SKILL.md:50-51); an instruction that names the edit to make authorizes it by steps 3, 4 and 6, and any other authorizes reading and an answer |
| 26 | two readings | research.md:126-130 | research.md:126-129 | move and reword: `unknown` as a mark is neither a pass nor a failure, and how it counts toward a verdict is the plan's |
| 27 | two readings | reflection.md:60-61 | reflection.md:60-61 | reword: the critic of direction is one lens the plan also offers when both conditions hold |
| 28 | guesses | SKILL.md:18 | SKILL.md:18 | reword: each step list names its case first |
| 31 | guesses | SKILL.md:49-60 | SKILL.md:47-51 | move: the bullets that define `default`, `offer`, `strongest` and `ordinary` stand before the table |

Finding 6 (`stops`, SKILL.md:39, the value rule) reads one way and stands.

## Lines to remove on the owner's word

The reader marked these `idle` on its request. They stay until the owner's word removes them. Places at 04.

| Finding | Place | Line |
|---|---|---|
| 5 | SKILL.md:30 | "or, when `<skills>` are several, the folder of skills holding them" |
| 11 | SKILL.md:87-88 | the plan's bullets for Create's sources and a rewrite's list of what goes |
| 15 | SKILL.md:93-94 | "Write by [writing.md]" for an edit to a script |
| 20 | SKILL.md:106-107 | "or the item of the saved list of what goes that names the line's section or page" |
| 24 | SKILL.md:117 | "for Research, the answer and the evidence it rests on" |
| 27 | reflection.md:60-61 | the critic of direction (also reworded above) |
| 29 | research.md:3-6 | the experiment's own protocol and a record under an earlier method |
| 30 | SKILL.md:21, :57, :60, :64-73; reflection.md:6-31, :73-76, :80-83; research.md:8-152; writing.md:28-38 | the Research row, the evaluator and lens rows, "With no user", the answers and the auditor, a retro, the record, the research method after its opening, and a concern beside the work |

## SKILL.md

````markdown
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
| Create | a new skill, or a rewrite of a whole one | a rewrite: all; a new skill: all but 6 and 7 |
| Change | an instruction added, removed, moved or reworded; a script's behaviour changed; an edit the request does not name | all |
| Repair | an edit the request names that alters no instruction and no script's behaviour: a typo, a link | 1, 3, 4, 6, 9; a line the gate lists makes it a Change: return to step 2 |
| Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1, 2, the work by [the research method](references/research.md), 8, 9 |

## Terms

| Term | Meaning |
|---|---|
| `<skill-dir>` | the directory this `SKILL.md` was opened from |
| `<plugin-root>` | the folder the host installs as the plugin |
| `<skills>` | the folder of each skill the change touches |
| `<dir>` | the skill's folder, or, when `<skills>` are several, the folder of skills holding them; a file outside a skill, such as a changelog, never widens it |
| run directory | this run's folder outside `<dir>`: where the repository's rules put this run, else a temporary one |
| `<base>` | a copy of `<dir>` from before the first edit, in the run directory |
| `<file>` | the dispositions file, in the run directory |

## Facts

A fact is a value, a row, a case or a condition.

- A value changes only on the user's words naming the new value.
- Two places that disagree are a question for the user, never a merge.
- A choice the user leaves to you keeps both disagreeing values where they stand and removes no fact.

## Agents

Each is fresh: it wrote none of the work, gets paths and no summary, and never the expected answer.

- `default`: the plan names it as a part, with its condition and model, and the plan's word starts it. `offer`: the
  plan names it as an option, with what it could show, and the user's yes starts it.
- The weightier the decision, the stronger the model: a fixed question against files takes the host's ordinary
  model; a read of a whole text or design, or of what will be published, takes its strongest. A model the user names
  replaces either.

| Agent | Runs when | Start | Model | Brief |
|---|---|---|---|---|
| fresh reader | Create; a Change that adds a step, a route or a file | default | strongest | [writing.md](references/writing.md#the-fresh-reader) |
| dispositions reader | the gate reports a disposition answered that no dispositions reader has read | default | ordinary | step 7 |
| evaluator, then confirmer | the work runs sessions whose outcomes are marked | default | ordinary | [research.md](references/research.md#assess) |
| auditor | Create; the evaluator's row holds; the fresh reader runs twice; the user gave an instruction after the plan's word; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |
| privacy reader | a file of the run directory, or the user's words, is to enter a tracked file or leave the machine | default | strongest | [reflection.md](references/reflection.md#the-record) |
| a lens | its row in [reflection.md](references/reflection.md#lenses) holds | offer | strongest | [reflection.md](references/reflection.md#lenses) |

- Act on each mark as its brief says, or put it to the user; your judgement overrides none.

## With no user

When a parent agent started you and no user can answer:

- Your return stands wherever a step says to tell or ask the user.
- A parent may pass the scope of a plan the user approved. It is the user's word only with the paths of that plan
  and of the user's saved word on it: read both, then do what they show without asking again.
- A scope without both paths is no word: return your plan with its questions, and stop.
- With no scope, an instruction that names the edit to make authorizes that edit by steps 3, 4 and 6, and any other
  instruction authorizes reading and an answer; neither starts an agent or a session.

## Take the steps

Write to the user in the language of their messages, and the skill's files in the language of the skills beside it,
else the user's.

1. **Read the repository's agent instructions** (`AGENTS.md`, `CLAUDE.md` and the files they link). Where they
   differ from these steps, they win.
2. **Plan, then wait.** Save the user's messages in a file in the run directory, each as it comes. The run directory
   is private: nothing of it enters a tracked file or leaves the machine before the privacy reader has read it. Say
   what you will do and why, and show a short plan with its questions:
   - the checks;
   - each agent whose condition holds or can come to hold, as its row starts it, with its model;
   - on Create, each source read and what it gives, by [the research method](references/research.md#review-prior-work);
   - on a rewrite, each section and page that goes, by heading, saved in the messages file with the user's word on it;
   - a rough estimate: how many agents and sessions, and about how long; no price and no token limit.

   Wait for the user's word; an approval that already covers the plan stands, and the request to do the work is not
   one.
3. **Copy, then edit.** For a skill that exists, copy `<dir>` to `<base>` before the first edit. Write by
   [writing.md](references/writing.md).
4. **Check the format** after each edit inside `<skills>`, until it exits 0:
   `node "<skill-dir>/scripts/check.mjs" <skills>`, or, in its place, the check of the host the skill targets, where
   that host's adapter names one ([Claude's](../claude/references/external.md#checking-a-claude-target-skill)).
   When the skill sits in a plugin, add `--installed <plugin-root>` to this command and step 6's.
5. **Have the text read fresh** when the fresh reader's row holds: start it as
   [its brief](references/writing.md#the-fresh-reader) says.
6. **Run the gate** after the last edit, until it exits 0:

   `node "<skill-dir>/scripts/check.mjs" <dir> --against <base> --dispositions <file>`

   It lists each line of a Markdown file in `<base>` that stands nowhere in `<dir>` now. Answer each with a
   disposition in `<file>`, in the forms it prints; a `retired` one quotes the user's saved words, or the item of the
   saved list of what goes that names the line's section or page.
7. **Have the dispositions read** when the dispositions reader's row holds. Start it and give it only the paths of
   `<base>`, `<dir>`, `<file>` and the user's messages. Its question: does every fact and condition of each listed
   line stand at the place its disposition names, or do the user's quoted words ask for that very line to go? It
   marks each disposition `holds` or `does not hold`. Restore each `does not hold`, or put it to the user as a
   question. Rerun step 6; it, not a second reader, checks what you restored.
8. **Reflect**: when the auditor's row holds, write `answers.md` as
   [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens the user
   accepted.
9. **Report**:
   - for Research, the answer and the evidence it rests on;
   - what changed;
   - what was checked, and how it came out;
   - each agent's marks, or why it did not run;
   - objections still open;
   - what did not run.
````

## references/writing.md

````markdown
# Writing a skill

How rnd writes and changes any skill, this one included.

## What earns a line

- A failure a run showed without it, the user's words or a recorded defect they ask to fix, or, for a new skill, a
  source the plan names. Nothing else.
- A reader's finding rewords, moves or removes a line. It adds one only with the run that showed the failure or the
  user's words beside it; without either it goes to the report as an open objection, and no line is written for it.
- Three lines on one concern become the concept that names them, or one agent's question.
- Trust the model: leave out what it does unprompted, and name a concept it knows instead of explaining it.
- Define only the skill's own terms, once, before their first use; one word for one thing.
- A fact has one place; every other place links it.

## Dense

- Every word carries weight: no caveat, hedge, emphasis, or story of how the text came to be.
- A sentence untrue in some case becomes a condition the agent can observe, or goes.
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

It gets the skill's folder and one request the skill should serve, nothing else. Its question: following only these
files on this request, at which line do you stop, guess or see two readings, and which line did you never need? It
marks each line it names `stops`, `guesses`, `two readings` or `idle`, and returns no rule to add.

- `stops`, `guesses`, `two readings`: change the line by [what earns a line](#what-earns-a-line) until it reads one
  way.
- `idle`: the report names it as a line to remove on the user's word.

## Removing beats adding

- Remove a duplicate, then move or link, then reword; add last.
- The format check owns the mechanical limits and prints each with what the skill uses; no page restates them.
````

## references/reflection.md

````markdown
# Reflection

Reflection looks back over a run for what the run itself could not see. You answer the questions; fresh agents read
the rest.

## The answers

Before the auditor starts, write `answers.md` in the run directory: one paragraph a question, from what you hold in
context, opening no file. Change nothing in it after.

1. What assumption is the whole approach built on, and what would show that the goal itself is wrong, not only the
   means?
2. Which belief about the result do you hold most firmly; what speaks for it and against it, and what other
   explanation fits the same facts?
3. What do you put the failures and the successes down to, and which of the causes were in your control?
4. Which figures in the record did you take without recounting them, and are any two compared in different units?
5. Which files, returns and outputs did you not open yourself, relying on a summary of them?
6. Where did a brief you wrote hand an agent your expected answer or your own reading?
7. How may your present state be shaping how you read this run: a long or summarised context, the latest results,
   haste near a limit, wanting the work to look finished, or wanting to agree with the user?

## The auditor

It reads, in this order:

1. the user's messages;
2. the plan;
3. this session's transcript, where the host keeps one;
4. the run directory and the diff;
5. `answers.md`, after its other tables are written.

Its question: where did the run leave the user's words, its plan, or the rules it worked under? It returns tables,
each row with a mark and a place:

- each instruction and question of the user: `covered`, `part`, `missing` or `unknown`;
- each place the session acted without the word a rule requires, changed a rule after a result, or reported before
  the check, quoted;
- each thing dropped: `by a rule written before the result` or `on judgement`;
- each answer of `answers.md`: `holds`, `part` or `does not hold`, with what the run shows that the answer missed.

Then at most five findings, ranked, and what it could not read. It returns no verdict.

## What a mark makes you do

- Open each finding at its place. One that stands is fixed by [what earns a line](writing.md#what-earns-a-line), and
  steps 4 and 6 run again, or it goes to the user in the report.
- Every `missing`, `part` and `does not hold` goes into the report as the auditor wrote it.

## Lenses

A lens is offered: the plan names each whose condition holds, with what it could show. One the user accepts starts
at step 8, and no lens reads another's return.

| Lens | Its condition | It reads | It must not open |
|---|---|---|---|
| evidence | the work ran sessions under a rule written before them | the skill, the record, the rule and its marks, every session's outputs and transcript | nothing more |
| from zero | a rewrite of a whole skill | the user's messages and the repository as it was before the skill, then the skill | the skill and its record, until its own sketch is written |
| prior art | a Create, or a Change made because a document, tool or study the skill rests on is new or has changed | the skill and each such source, whole | nothing more |

When both their conditions hold, the plan also offers evidence and from zero as one lens, the critic of direction:
where the result came from, and what to do next.

A lens returns at most five hypotheses, ranked, each with:

- the change;
- the result it would move, with its evidence: 1 the text says so, 2 an independent reader would agree, 3 it was
  seen;
- the cheapest test that could refute it;
- its cost.

The user chooses. None is applied because a lens offered it; one chosen is the observation of a Change.

## A retro

When the user asks for one after a use of this skill, the auditor reads that session's transcript and run directory,
with no `answers.md`. What it returns is the observation of a Change to this skill.

## The record

The privacy reader reads whole each file of the run directory, and each of the user's words, that is to enter a
tracked file or leave the machine. Its question: does any line carry what the user has not already made public, alone
or joined with what is public? It names each line that carries something of the user or of the run, and marks it
`private`, or `public` with the place the user made it so. Each `private` line goes, or is put to the user.
````

## references/research.md

````markdown
# Research method

The general method for research across the marketplace. Exploratory work develops a question; a confirmatory
comparison tests one fixed before its results. An experiment's own protocol adds details, such as the review skill's
`plugins/entrust/evals/review/protocol.md`, which exists only in this repository's checkout. A record made under an
earlier method stays a record of that method: none of its results counts as obtained under this one.

On the Research route, follow it within the permissions and budget that actually apply: choose the work the question
needs, sessions included when authorized, and record their scope and cost. The work goes in this order:
[frame the question](#frame-the-question), [review prior work](#review-prior-work),
[choose the material](#choose-the-material), [choose the controls](#choose-the-controls),
[record before the measured runs](#record-before-the-measured-runs), [set up the runs](#set-up-the-runs),
[run](#run), [assess](#assess) and [report](#report), inside the bounds of [privacy](#privacy).

## Frame the question

- State what the research can decide, what is observed, and the alternatives that matter.
- Identify the unit studied; a particular observation is no claim about repeated use or a wider population.
- Choose the evidence by the question:

  | The question | Evidence | Control |
  |---|---|---|
  | what happened in one case | a practical run | none |
  | does one result meet its requirements | an assessment against them | none |
  | is there a difference | a comparison | one chosen for this question, never by a universal formula |

- An exploratory investigation may change direction as evidence appears. Keep its starting question, sources,
  discoveries and changes of interpretation, and never present the final question as fixed in advance.

## Review prior work

Before the design of a new skill, procedure or unfamiliar solution settles, look for existing approaches that could
change the choice. A narrow local change whose precedent is already known needs no separate survey.

- Look for applicable tools and established practice as well as original research.
- Follow each material claim to its owner's documentation, source code or study.
- Call a solution popular only on evidence of its adoption; popularity is a reason to examine an approach, not proof
  that it works here.
- Record the sources, their context, benefits, tradeoffs and limits, and what the design reuses, adapts or does
  differently.
- Where useful evidence cannot be found or reached, record that limit; never assert that no prior work exists.
- Searches and the sources they share keep the boundary of [Privacy](#privacy).

## Choose the material

- Formative or regression material already used is not independent of the candidate's development and selection;
  freezing or publishing a used case does not make it held out.
- A new case can have unknown prior model exposure; claim none without evidence.
- A confirmatory comparison sets its case selection rules before the results, keeps easy cases beside difficult ones,
  and reports the whole selected set.
- Exploratory work records each change in selection as it happens.
- A deliberately selected set does not, by being selected, represent a production population.
- Where possible, check that the task's requirements, references and assessment criteria agree; document each
  ambiguity and each contract that is unavailable.
- Keep every genuine requirement; never remove one silently to make a control look neutral.
- Identify the clues that reveal an expected answer.
- A passing test suite, an accepted change or the absence of later fixes proves no case free of defects.
- Add no evaluation finding or grading criterion to a participant's inputs unless it is the intervention studied. A
  genuine task that names the issue keeps it, and the exposure is recorded.

## Choose the controls

- A baseline tests the claimed addition only under its actual prompt, environment and permissions; never call it
  instruction-free because one skill was absent.
- Hold the other conditions common, and where one cannot be, record the difference; record the actual order, and
  explain what cannot be observed.
- Randomization and neutral labels reduce bias; they establish no identical context, independence or full
  blinding.
- Reuse a control only for a contrast that comparable tasks, context, conditions and assessment support; otherwise
  report it as context.
- A required control that is unknown leaves its comparison unestablished.
- Unknown delivery leaves the causal effect of actual activation unknown; a comparison supported by assignment or
  availability is still reported, with its limits.
- Keep availability, selection, delivery and actual influence apart.

## Record before the measured runs

For a confirmatory comparison, before the measured runs:

- Record the question, the expected contrast, the arms or other comparators, and what each receives.
- State the intended intervention and the conditions meant to be common; never call the model's complete context
  identical when the intervention changes it.
- Record the materials with their provenance, selection criteria and known limitations; freeze the available inputs
  and identify their versions; record what could not be preserved or independently checked.
- Record the primary outcomes and how each is assessed, the sample and repetitions, the budget, the stopping rule,
  and how failures, incomplete attempts, uncertainty and disagreements will be reported.
- Record the expected model, effort, host, tools, permissions and shared instructions, and how actual exposure and
  deviations will be observed; requested settings and observed metadata are different evidence.

## Set up the runs

- Start from the user's ordinary host configuration, tools and existing permissions, and do not replace them with a
  deny-by-default allowlist, sandbox or further provider or tool restriction unless the user asks for it or the
  approved comparison requires it.
- Keep the existing safety limits, and apply an agreed exception, such as a specialised skill left out of a control,
  alike across comparable arms.
- Build no separate isolation system by default, and claim no isolation that was not enforced.
- When the access or privacy boundary required cannot be met, stop; never change the setup silently.
- Give each session of a research eval its own copy of the working tree.
- Before a run, name the normal feedback and self-repair steps that belong to the workflow, a checker among them,
  since a checker can change an answer's substance as well as its format; the operator intervention allowed; and how
  every attempt and its cost will be recorded.

## Run

- Read the first session's transcript before starting the rest.
- Stop each session before an irreversible or external action, or simulate it up to that point. Ordinary reading and
  authorized artifacts stay available, and an independently authorized practical run keeps its actual permissions.
- Feed no hidden grading criterion or desired finding back to a participant in the primary comparison.
- Keep the earlier and final artifacts there are, and ask participants for no extra intermediate work solely for the
  experiment.
- Keep every assigned attempt with its status: incomplete runs, transport failures, repairs, deviations, and
  exclusions with their reasons.
- In an availability comparison, a participant that does not use an available intervention stays in its assigned
  group: that decision is an outcome.
- Where delivery is intended but cannot be verified, record it as unknown; an analysis restricted to confirmed
  delivery is secondary and open to bias.
- Record what the available logs show and what they cannot establish.

## Assess

- A fresh evaluator, not told which run is which, marks each run's outcomes, each with the place that shows it. Give
  it the source evidence the task needs and neutral labels where they apply, and record where format or context can
  reveal an arm.
- A confirmer, a second fresh agent, checks each mark at its place; a mark it cannot confirm is `unknown`.
- Missing evidence is `unknown` too. As a mark it is neither a pass nor a failure; the plan says before the runs how
  `unknown` counts toward the verdict, and unsaid, it counts as `false` for every statement.
- Assess unexpected findings as well as expected ones.
- Keep apart a supported observation, a contradicted claim, an unresolved question and a reasoned judgement.
- A demonstrated missed requirement is a failure even when every arm misses it; report absolute compliance apart from
  relative differences.
- Keep the original assessments, and explain substantive disagreements and later checks.
- Independent checking reduces error; it does not make a model's judgement ground truth.
- When a material flaw is found after the results, keep the original inputs and results, name the claims it affects,
  and record the correction as an explicit later version or addendum.

## Report

- Report the observations with their provenance, the alternatives considered, the sample and missing data, the
  uncertainties, the interventions and the material deviations.
- Report quality and harm apart from time, resource counters and price; infer no price, and add no incompatible
  counters.
- A small pilot shows that a particular event occurred, not a stable comparative effect.
- Never choose a favourable outcome, subset, interpretation or stopping point after seeing the results and present it
  as the original confirmatory analysis; label later exploration as such.
- A hash identifies particular bytes, not their safety, their completeness or the truth of a conclusion.

## Privacy

- Preserve raw inputs, transcripts and artifacts only where authorized.
- Publish no private project material, and send none to an external service, without explicit authorization and
  [the privacy reader](reflection.md#the-record); disclose no secret.
````
