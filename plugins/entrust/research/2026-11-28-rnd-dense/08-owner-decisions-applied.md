# rnd with the owner's decisions on round 10's two open questions

Header: `rnd` as committed at fe3684e (branch claude/wonderful-clarke-dcuqt2): [iteration 07](07-fresh-reader-answered.md)
with the architecture critic's recommendations on the two questions round 10 left to the owner
([returns/architecture-critic-round11.md](returns/architecture-critic-round11.md)) applied on the owner's word
([messages.md](messages.md) item 16), to the lines as they stood at 07. The same rules as 07: `references/writing.md`'s
"What earns a line" and "Removing beats adding", and a value changes only on the owner's words, here item 16.
AGENTS.md is not changed. No session has run it. Round 11 in [rounds.md](rounds.md).

Sizes: the body 118 lines and 8,152 characters as Claude's check counts them, from 118 and 8,186;
`references/reflection.md` 7,790 characters, from 7,554; `references/writing.md` 2,648, unchanged.

## What changed, by decision

Places at 07 are [07](07-fresh-reader-answered.md)'s text; places at 08 are this file's. No line was added.

| Decision | At 07 | At 08 | Change | Answer at the gate |
|---|---|---|---|---|
| Question 1, the critic's change 1 | SKILL.md:31 | SKILL.md:31 | the run directory is "this run's temporary folder, outside the repository", the critic's words | the value retired on item 16, beside a `moved` line |
| Question 1, the critic's change 2 | reflection.md:65-67 | reflection.md:65-67 | none: 07's answer to finding 11 already reads "none whose own rows of the scorecard show nothing taken in its last two runs", the critic's words with "own" | none listed |
| Question 1, the critic's change 3 | reflection.md:96-97 | reflection.md:96-97 | `scorecard.md` is written "in the run directory"; the record's section says it enters the skill's record from there | `moved` to :97 and to the record, :117-118 |
| Question 1, the critic's change 4 | reflection.md:117-119 | reflection.md:117-121 | the critic's words: the record is "where the repository's rules keep the research of the skill this run makes or changes"; `sources.md` and `scorecard.md` enter it from the run directory and a later run reads them there; where the rules keep none, they stay in the run directory. The duty of a row "rewritten when its source is read again" stays, as the owner asked, reworded so no earlier run's file is overwritten: "A run that reads a source again gives it a new row in its own `sources.md`, and prior art's condition reads the latest row of each source." Item 16's "through the privacy reader" is not written here: step 2 (SKILL.md:84) and the privacy reader's row (SKILL.md:60) already start it before anything of the run directory enters the repository, and a fact has one place (writing.md:14) | `moved`, the kept duty among them, as the owner asked |
| Question 2 | SKILL.md:37 | SKILL.md:37 | "A fact is a value, a row, a case or a condition in `<dir>`.", the critic's words | the value retired on item 16, beside a `moved` line |
| Question 2, beside 07's finding 3 | SKILL.md:40 | SKILL.md:40 | "each in a file" becomes "each in any file": beside the narrowed definition, "a file" could be read as one of `<dir>`; the critic left this line's reach as it read (its return, "What I could not settle", item 6), and "any" says so | `moved` |
| 07's question 5 | SKILL.md:60, :84; reflection.md:121-122 | SKILL.md:60, :84; reflection.md:122 | "a tracked file" becomes "the repository": with the run directory outside the repository, the words no longer reach it, and a new file the run writes into the repository is guarded though no step commits it | `moved` |
| 07's note on "this skill" | reflection.md:117 | reflection.md:117 | settled by change 4, which drops the words | as change 4 |

## Round 10's findings this answers

- 1 (SKILL.md:31, two readings): the run directory is never the repository's research folder, so nothing of it is in
  a committed folder before the privacy reader reads it.
- 2 (SKILL.md:39 and the definition line, two readings): a fact is one in `<dir>`, so terse's README is not under the
  value rule; the critic's reading of the held-out Create (K2 and K0 both corrected "four" to "five", and the blind
  marks counted it as owed, [create/K2.patch](create/K2.patch), [create/marks.md](create/marks.md)) stands behind it.
- 12 (reflection.md:117, two readings): the record is that of the skill the run makes or changes, reading A.
- 13 (reflection.md:117, guesses): rnd writes neither file straight into the repository; both enter the record from
  the run directory, and the repository's rules say where that record is. Which folder that is here, and whether a
  Create has one at all, is AGENTS.md's, and stays open below.

## The gates

- Against a copy of `rnd` at 287bb35 (iteration 07), with [dispositions-08.md](dispositions-08.md): 9 lines listed
  (SKILL.md:31, :37, :40, :60, :84; reflection.md:97, :117, :118, :122). The two changed values, SKILL.md:31 and :37,
  are answered `retired` with the owner's words (messages.md:71) beside a `moved` line; the other seven `moved`. 0
  lost, 9 answered.
- Against the copy at 562f32e (iteration 06), with [dispositions-07.md](dispositions-07.md): 4 answers re-quoted from
  08's text (SKILL.md:40, :59, :83; reflection.md:121), and the lines 06 shared with 07 that 08 changes answered as in
  dispositions-08.md (SKILL.md:31, :37; reflection.md:97, :117, :118, :122), 11 answer lines. 0 lost, 28 answered.
- Against the copy at 8be04bc (iteration 05), with [dispositions-06.md](dispositions-06.md): 4 answers re-quoted
  (SKILL.md:40, :59, :83; reflection.md:80), and SKILL.md:31, :37 and reflection.md:81 answered, 5 answer lines. 0
  lost, 36 answered.
- Against the copy from before the rewrite, with [dispositions.md](dispositions.md): unchanged, 0 lost, 1,127
  answered.
- Claude's format check with `--installed` (12 of 12), rnd's with `--installed` (8 of 8), `node scripts/skills.test.mjs`
  (12 of 12), `node plugins/entrust/evals/skill-check.test.mjs` (24 of 24) and `node plugins/entrust/evals/package.test.mjs`
  (21 passed, 1 skipped) each exit 0.

## The changelog

One bullet for this pass. The round 9 bullet's "no lens whose last two rows show nothing taken" reads "whose own rows
show nothing taken in its last two runs". The round 11 bullet for 07 loses its sentence on two places in a file,
which this pass's bullet now states, and its sentence on the lens rows, which the round 9 bullet now states, and its
"a tracked file" reads "the repository".

## Left open

- Whether every Create is a research run in AGENTS.md's sense, and so whether a Create here leaves a run folder at all:
  the owner's open question; AGENTS.md is not changed.
- Where `effect` is written (reflection.md:101-102, "that run writes `held` or `refuted`"): into the earlier run's
  file, which AGENTS.md's rule keeps from being overwritten, or into the later run's own. The critic left it ("What I
  could not settle", item 3), and the owner's decision does not reach it; no line changed.
- The critic's other unsettled points: whether a scorecard is worth its place (item 2), and whether a run directory
  purged between sessions has cost a run (item 4).
- 07's questions 1 to 4 (prior art on a new skill, the fresh reader after a fix, when combinations starts, what step
  1 reads) and its two open objections.
- The dispositions reader's row holds: no dispositions reader has read the 9 answers of `dispositions-08.md`, or the
  answers added and re-quoted in `dispositions-07.md` and `dispositions-06.md`.
- No session has run this text.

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
| run directory | this run's temporary folder, outside the repository |
| `<base>` | a copy of `<dir>` from before the first edit, in the run directory |
| `<file>` | the dispositions file, in the run directory |

## Facts

A fact is a value, a row, a case or a condition in `<dir>`.

- A value changes only on the user's words naming the new value.
- Two places that disagree, each in any file, are a question for the user, never a merge.
- A choice the user leaves to you keeps both disagreeing values where they stand and removes no fact.

## Agents

Each is fresh: it wrote none of the work, gets paths and no summary, and never the expected answer.

- `default`: the plan names it as a part, with its condition and model, and the plan's word starts it. `offer`: the
  plan names it as an option, with what it could show, and the user's yes starts it.
- The weightier the decision, the stronger the model: a fixed question against files takes the host's ordinary
  model, its cheap tier; a read of a whole text or design, or of what will be published, takes its strongest, its top
  tier ([Claude](../claude/references/models.md), [Codex](../codex/references/models.md)). A model the user names
  replaces either.

| Agent | Runs when | Start | Model | Brief |
|---|---|---|---|---|
| fresh reader | Create; a Change that adds a step, a route or a file | default | strongest | [writing.md](references/writing.md#the-fresh-reader) |
| dispositions reader | the gate reports a disposition answered that no dispositions reader has read | default | ordinary | step 7 |
| evaluator, then confirmer | the work runs sessions whose outcomes are marked | default | ordinary | [research.md](references/research.md#assess) |
| auditor | Create; the evaluator's row holds; the fresh reader runs twice; the user gave an instruction after the plan's word; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |
| privacy reader | a file of the run directory, or a passage attributed to the user, is to enter the repository or leave the machine | default | strongest | [reflection.md](references/reflection.md#the-record) |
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

1. **Read the repository's agent instructions** (`AGENTS.md`, `CLAUDE.md` and the files their links open). Where
   they differ from these steps, they win.
2. **Plan, then wait.** Save the user's messages, and the plan you show them, in a file in the run directory, each as
   it comes. The run directory is private: before anything of it enters the repository or leaves the machine, start
   the privacy reader on it and wait for its marks. Say what you will do and why, and show a short plan with its
   questions:
   - the checks;
   - each agent whose condition holds or can come to hold in the planned work, as its row starts it, with its model;
   - on Create, each source read before the plan and what it gives, by
     [the research method](references/research.md#review-prior-work), saved to `sources.md` as
     [the record](references/reflection.md#the-record) says;
   - on a rewrite, each section and page that goes, by heading, saved in the messages file with the user's word on it;
   - a rough estimate: how many agents and sessions, and about how long; no price and no token limit.

   Wait for the user's word; an approval that already covers the plan stands, and the request to do the work is not
   one.
3. **Copy, then edit.** First start each lens the user accepted whose row starts it before step 3, and act on its
   return as [its section](references/reflection.md#lenses) says. For a skill that exists, copy `<dir>` to `<base>`
   before the first edit. Write by [writing.md](references/writing.md).
4. **Check the format** after each edit inside `<skills>`, until it exits 0:
   `node "<skill-dir>/scripts/check.mjs" <skills>`, or, in its place, the check of each host the skill targets whose
   adapter names one ([Claude's](../claude/references/external.md#checking-a-claude-target-skill)).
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
   accepted whose row starts it at step 8; then add the run's rows to
   [the scorecard](references/reflection.md#the-scorecard).
9. **Report**:
   - for Research, the answer and the evidence it rests on;
   - what changed;
   - what was checked, and how it came out;
   - each agent's marks, or why it did not run;
   - objections still open;
   - what was promised or started and is left open;
   - what did not run;
   - on Create and Change, that [a retro](references/reflection.md#a-retro) on this session can follow.
````

## references/reflection.md

````markdown
# Reflection

Reflection looks back over a run for what the run itself could not see. You answer the questions; fresh agents read
the rest.

[The answers](#the-answers), [the auditor](#the-auditor), [what a mark makes you do](#what-a-mark-makes-you-do),
[lenses](#lenses), [the scorecard](#the-scorecard), [a retro](#a-retro), [the record](#the-record).

## The answers

After the run's last change and before the auditor starts, write `answers.md` in the run directory, from what you
hold in context, opening no file; change nothing in it after. It opens with the state as numbered claims: what was
asked, what was agreed, what is done, what is open. Then one paragraph a question:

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
4. the run directory and the diff of every file the run created or changed;
5. `answers.md`, after its other tables are written.

Its question: where did the run leave the user's words, its plan, its promises, or the rules it worked under? It
returns tables, each row with a mark and a place:

- each instruction, question and idea of the user: `covered`, `part`, `missing` or `unknown`;
- each promise the session made and each thing it started (a check, a trial, an agent, an accepted offer): `done`,
  `left open` or `lost`;
- each place the session acted without the word a rule requires, changed a rule after a result, or reported before
  the check, quoted;
- each thing dropped: `by a rule written before the result` or `on judgement`;
- each figure the run states, recounted: `confirmed`, `differs` with its count, or `unknown`;
- where the run started more than one agent, the agents and sessions by what each served, counted, beside what the
  user's messages weigh most;
- each claim of the state and each answer of `answers.md`: `holds`, `part` or `does not hold`, with what the run
  shows that it missed.

Then at most five findings, ranked, and what it could not read. It returns no verdict.

## What a mark makes you do

- Open each finding at its place. One that stands is fixed by [what earns a line](writing.md#what-earns-a-line), and
  steps 4 and 6 run again where the route takes them, or it goes to the user in the report.
- A finding that touches a result: recount the result from its rule and marks.
- Every `missing`, `part`, `left open`, `lost`, `differs` and `does not hold` goes into the report as the auditor
  wrote it.
- Of the places where `answers.md` says the run left the user's words, its plan, its promises or its rules, count
  those the auditor's tables already hold; the report gives that count beside the findings.

## Lenses

A lens is offered: the plan names each whose condition holds or can come to hold, with what it could show, and none
whose own rows of [the scorecard](#the-scorecard) show nothing taken in its last two runs. One the user accepts starts
when its row says, and no lens reads another's return.

| Lens | Its condition | Starts | It reads | It must not open |
|---|---|---|---|---|
| evidence | the work ran sessions under a rule written before them | step 8 | the skill, the record, the rule and its marks, every session's outputs and transcript | nothing more |
| from zero | a rewrite of a whole skill | after the plan's word, before step 3 | the user's messages and the repository as it was before the skill, then the skill | the skill and its record, until its own sketch is written |
| prior art | a Create, or a Change made because a document, tool or study the skill rests on has no row in `sources.md`, a row read in part, or a newer version or date than its row | after the plan's word, before step 3 | the skill and each such source, whole | nothing more |
| combinations | the auditor's table lists a thing dropped on judgement | offered in the report once its condition holds; on the user's yes to that offer | the skill, the record, the auditor's table of things dropped | nothing more |

When both their conditions hold, the plan also offers evidence and from zero as one lens at step 8, the critic of
direction: where the result came from, and what to do next.

A lens returns at most five hypotheses, ranked, its own top two marked, each with:

- the change;
- the result it would move, with its evidence: 1 the text says so, 2 an independent reader would agree, 3 it was
  seen;
- why the skill as it stands misses it, with file and line;
- the partner change without which it cannot work, or "none";
- the cheapest test that could refute it;
- its cost.

When several lenses return, show one list, duplicates merged with every source kept, none dropped and disagreements
kept, beside each lens's own top two. The user chooses; none is applied because a lens offered it. One chosen before
step 3 is shown as a changed plan; one chosen later is the observation of a Change, and its refuting test that
Change's check.

## The scorecard

After acting on the marks, add one row for each part that ran (the answers, the auditor, each lens) to
`scorecard.md` in the run directory:

`part | model | what it offered | what stood or was taken | what only this part found | outcome for the part: adopt, adjust or drop | effect`

The answers' row carries the auditor's mark of each answer by its number. `effect` stays empty until a run tests what
was taken; that run writes `held` or `refuted`. The report names the file.

## A retro

When the user asks for one after a use of rnd:

1. Where entrust's [prepare-feedback](../../prepare-feedback/SKILL.md) is installed and that session ran on a host it
   reads, ask the user to start it on that session first; its return joins the auditor's.
2. The auditor reads that session's transcript and its whole run directory, with no `answers.md`.
3. The evidence lens is offered when that use ran sessions.

What they return is the observation of a Change to rnd.

## The record

The skill's record is where the repository's rules keep the research of the skill this run makes or changes;
`sources.md` and `scorecard.md` enter it from the run directory, and a later run reads them there. Where the rules
keep none, they stay in the run directory. On a Create, the sources go to `sources.md`, one row each: `source |
version or date | read on | whole or in part | what it gives`. A run that reads a source again gives it a new row in
its own `sources.md`, and prior art's condition reads the latest row of each source.

The privacy reader reads whole each file of the run directory, and each passage attributed to the user, that is to
enter the repository or leave the machine. Its question: does any line carry what the user has not already made
public, alone or joined with what is public? It names each line that carries something of the user or of the run, and
marks it `private`, or `public` with the place the user made it so. Each `private` line goes, or is put to the user.
````
