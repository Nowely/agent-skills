# rnd with the owner's decisions on iteration 07's four open questions

Header: `rnd` as committed at a6e6db5 (branch claude/wonderful-clarke-dcuqt2): [iteration 08](08-owner-decisions-applied.md)
with the second architecture critic's recommendations on the four questions [07](07-fresh-reader-answered.md) left to
the owner ([returns/architecture-critic-round11b.md](returns/architecture-critic-round11b.md), its brief beside it)
applied on the owner's word ([messages.md](messages.md) item 17), to the lines as they stood at 08. The same rules as
07 and 08; each of the three changes is a value the owner's words change. 07's questions reached the owner with
options but no critic's analysis; item 17 asks that what reaches the owner be recommendations already discussed with
a critic, and this round's critic supplied that analysis. AGENTS.md is not changed. No session has run it. Round 11 in
[rounds.md](rounds.md).

Sizes: the body 118 lines and 8,152 characters as Claude's check counts them, unchanged; `references/reflection.md`
7,799 characters, from 7,790; `references/writing.md` 2,623, from 2,648.

## What changed, by decision

Places at 08 are [08](08-owner-decisions-applied.md)'s text; places at 09 are this file's. No line was added.

| Question | At 08 | At 09 | Change | Answer at the gate |
|---|---|---|---|---|
| 1, prior art on a Create (findings 15 and 16) | reflection.md:73 | reflection.md:73 | the condition cell only, the critic's words: "a rewrite of a whole skill with a row of `sources.md` read in part; a Change made because a document, tool or study the skill rests on has no row in `sources.md`, a row read in part, or a newer version or date than its row". No lens runs on a new skill, whose sources step 2 reads before the plan; on a rewrite, step 2 has just written a row for each source it read, so a row read in part is the one case that can hold; the Change clause is unchanged. The semicolon makes two conditions, each with its own sources, so "each such source" names some in both | `retired` on item 17, beside a `moved` line for the row |
| 2, the fresh reader after a fix (finding 19) | writing.md:48-49 | writing.md:48 | "until it reads one way" goes: the fresh reader reads once, and a line it marks is changed by what earns a line. The auditor's "the fresh reader runs twice" (SKILL.md:59) stays: a second read the user asks for is still a second round | `retired` on item 17, beside a `moved` line |
| 3, when combinations starts (finding 14) | reflection.md:74 | reflection.md:74 | the Starts cell only: "step 8, after the auditor returns". The plan already names it as a lens whose condition can come to hold (reflection.md:65), the user's yes to the plan is its yes, and step 8 starts "each lens the user accepted whose row starts it at step 8" (SKILL.md:120); its marks then reach the report, and step 8 adds its scorecard row, which the lens exclusion counts | `retired` on item 17, beside a `moved` line for the row |
| 4, what step 1 reads (finding 8) | SKILL.md:81 | SKILL.md:81 | none: step 1 reads the files the instructions' links open | none listed |

## What this closes

- Round 10's findings 14, 15, 16 and 19, which 07 left as its questions 3, 1 and 2, and 07's question 4, answered no,
  so 07's reword of finding 8 stands.
- 07's note that no step after the report acts on combinations' return or adds its scorecard row.
- Lines that read these, checked and left as they are: step 3's "each lens the user accepted whose row starts it
  before step 3" (SKILL.md:97) now never starts prior art on a new skill, and starts from zero on a rewrite as before;
  the record's "prior art's condition reads the latest row of each source" (reflection.md:121) reads a rewrite's rows
  from step 2; the critic of direction (reflection.md:76-77) is unchanged.

## The gates

- Against a copy of `rnd` at 84aa5b2 (iteration 08), with [dispositions-09.md](dispositions-09.md): 3 lines listed
  (reflection.md:73, :74; writing.md:48), each answered `retired` with the owner's words (messages.md:72) beside a
  `moved` line. 0 lost, 3 answered.
- Against the copy at 287bb35 (iteration 07), with [dispositions-08.md](dispositions-08.md): the same 3 lines,
  answered alike. 0 lost, 12 answered.
- Against the copy at 562f32e (iteration 06), with [dispositions-07.md](dispositions-07.md): reflection.md:73 and
  writing.md:47 answered alike, and the answer to finding 14 at reflection.md:74 re-quoted from 09's text beside a
  `retired` line. 0 lost, 30 answered.
- Against the copy at 8be04bc (iteration 05), with [dispositions-06.md](dispositions-06.md): writing.md:47 answered
  alike; 05's prior art line was already `retired` on item 15. 0 lost, 37 answered.
- Against the copy from before the rewrite, with [dispositions.md](dispositions.md): unchanged, 0 lost, 1,127
  answered.
- Claude's format check with `--installed` (12 of 12), rnd's with `--installed` (8 of 8), `node scripts/skills.test.mjs`
  (12 of 12), `node plugins/entrust/evals/skill-check.test.mjs` (24 of 24) and `node plugins/entrust/evals/package.test.mjs`
  (21 passed, 1 skipped) each exit 0.

## The changelog

One bullet for this pass. Two earlier clauses these changes made false are reworded: the round 9 bullet's
combinations lens "offered in the report once the auditor lists a thing dropped on judgement" is "started at step 8
once" it does, and the round 11 bullet for 07 loses "Combinations starts on the user's yes to the report's offer".

## Left open

- From this round's critic ("What I could not settle"): whether a second read of changed lines closes more than it
  opens (no round ran a fresh reader twice on one request); what "the fresh reader runs twice" counts now that one
  read is the rule (the user's ask; left as it is); whether combinations is worth its row, which the lens exclusion
  can now decide since the lens gets scorecard rows; whether K2 opened the files AGENTS.md names without a link.
- From 08: whether every Create is a research run in AGENTS.md's sense, AGENTS.md unchanged; where `effect` is
  written; the first critic's points on the scorecard's worth and a purged run directory.
- 07's two open objections: what the session sets a part's outcome on, and whether prepare-feedback reads a cloud
  session of its host.
- The dispositions reader's row holds: no dispositions reader has read the answers added in round 11's three passes,
  in `dispositions-06.md` to `dispositions-09.md`.
- No session has run this text.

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
| prior art | a rewrite of a whole skill with a row of `sources.md` read in part; a Change made because a document, tool or study the skill rests on has no row in `sources.md`, a row read in part, or a newer version or date than its row | after the plan's word, before step 3 | the skill and each such source, whole | nothing more |
| combinations | the auditor's table lists a thing dropped on judgement | step 8, after the auditor returns | the skill, the record, the auditor's table of things dropped | nothing more |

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

It gets the skill's folder with the files its links reach, and one request the skill should serve, nothing else. Its
question: following only these files on this request, at which line do you stop, guess or see two readings, and which
line did you never need? It marks each line it names `stops`, `guesses`, `two readings` or `idle`, and returns no rule
to add.

- `stops`, `guesses`, `two readings`: change the line by [what earns a line](#what-earns-a-line).
- `idle`: the report names it as a line to remove on the user's word.

## Removing beats adding

- Remove a duplicate, then move or link, then reword; add last.
- The format check owns the mechanical limits and prints each with what the skill uses; no page restates them.
````
