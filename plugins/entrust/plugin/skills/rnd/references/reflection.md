# Reflection

Reflection looks back over a run for what the run itself could not see. You answer the questions; fresh agents read
the rest.

## The answers

After the run's last change and before the auditor starts, write `answers.md` in the run directory: one paragraph a
question, from what you hold in context, opening no file. Change nothing in it after.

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
