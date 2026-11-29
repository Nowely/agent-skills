# E192 writer's return

K = `<repo>/plugins/entrust/plugin/skills/rnd`, X = this folder. Files edited: K/SKILL.md and
K/references/reflection.md. Written besides: X/dispositions.md and this file. X/base untouched. No shell command run,
so neither the gate, the format check nor `scripts/skills.test.mjs` ran.

## Changed lines as they now stand

1a. `K/SKILL.md:22`, "Choose the route", a new row after Research:

```
| Retro | a retro of a use of rnd; edits no skill | 1, 2, the work by [a retro](references/reflection.md#a-retro), 9 |
```

1b. `K/SKILL.md:61`, "Agents", the auditor's row (was `:60`; the new route row moved it down one):

```
| auditor | Create; a retro; the evaluator's row holds; the fresh reader runs twice; the user gave an instruction after the plan's word; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |
```

1c. `K/references/reflection.md:116-117`, "A retro", the auditor's step, reworded in place and still step 2:

```
2. The auditor reads [its list](#the-auditor) of that session, not of this retro: the user's messages, the plan, the
   transcript, the whole run directory and the diff. It gets no `answers.md` and returns no table over one.
```

Step 1 (prepare-feedback, `:114-115`) stands word for word under its number 1. Steps 3, 4 and 5 (`:118-125`), the
request reader's paragraph (`:127-131`) and the closing sentence (`:133`) are word for word as before; each moved down
one line because the auditor's step now takes two.

1d. `K/references/reflection.md:137-142`, "The record", its first paragraph; the words changed are on `:137-138`, and
`:139-142` are the same words reflowed:

```
The skill's record is where the repository's rules keep the research of the skill this run makes or changes, on a
retro the skill that use made or changed; `sources.md` and `scorecard.md` enter it from the run directory, and a
later run reads them there. Where the rules keep none, they stay in the run directory. On a Create, the sources go
to `sources.md`, one row each: `source | version or date | read on | whole or in part | what it gives`. A run that
reads a source again gives it a new row in its own `sources.md`, and prior art's condition reads the latest row of
each source. `rounds.md` enters the record or stays as they do.
```

## Dispositions

As written in X/dispositions.md (the second place is relative to K):

```
moved | SKILL.md:60 | SKILL.md:61 | auditor | Create; a retro; the evaluator's row holds; the fresh reader runs twice; the user gave an instruction after the plan's word; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor)
moved | references/reflection.md:116 | references/reflection.md:116 | The auditor reads [its list](#the-auditor) of that session, not of this retro: the user's messages, the plan, the transcript, the whole run directory and the diff. It gets no `answers.md` and returns no table over one.
moved | references/reflection.md:136 | references/reflection.md:137 | The skill's record is where the repository's rules keep the research of the skill this run makes or changes, on a retro the skill that use made or changed
```

Why these three and no more (level 2: read from `K/scripts/check.mjs:270-303` and `:395-430`, not run). The gate
collapses white space, backticks and table bars, so a reflowed line stands; it lists only a base line whose collapsed
text stands nowhere now. Base `SKILL.md:60` lost its text at "Create; the evaluator's"; base `reflection.md:116` was
replaced; base `reflection.md:136` lost its closing ";" to ", on a retro". Base `reflection.md:137-141` stand inside
the reflowed paragraph, and no step was renumbered, so no first line of a step is listed. Each quote stands within
five lines of the place named, shares words of four letters or more with its lost line, and together with the line
carries every part the gate cuts at bars, semicolons and sentence ends (`check.mjs:296-299`).

`check.mjs` has two forms only, `moved` and `retired` (`:288-289`, `:360`); there is no `merged` form. A line merged
into another is answered by one `moved` line for each place a part of it went (`:296-299`). No `retired` line is
needed, because step 1 stays.

## Where I changed the design's wording

1. 1c: I dropped ", each that session's" after "the diff". The design's reason (section 2, row "1c, the auditor's
   step reworded") is that the reword "binds the auditor's whole list to that session once", so that
   `reflection.md:33` ("the run directory and the diff") is that session's and `:104` stays this retro's by the term.
   The opening "of that session, not of this retro" already does that for the whole list the colon then names; the
   tail bound it a second time. writing.md, "Dense": every word carries weight. With the tail gone the list is bound
   once, every item of it is still that session's, and nothing in "The scorecard" is touched, so the reason holds.
   The step fits on two lines instead of three.
2. 1c: the design numbers the auditor's step 1 and the next three 2, 3 and 4, because it removes step 1. By the
   brief, step 1 stays and the steps keep today's numbers: the auditor's step is 2, the evidence lens 3, `request.md`
   4, the report 5. This is the brief's order, not a choice of mine.
3. 1d: no word changed. The reflow joined "`rounds.md` enters the record or stays as they do." to the line before,
   where "each source." would otherwise stand alone; it was already the same paragraph in Markdown. The paragraph
   keeps six lines.

1a and 1b are as the design wrote them.

## Noticed, not acted on

- The route row makes this a Change that adds a route, so the fresh reader's row holds (`SKILL.md:57`) and step 5 is
  owed, as the design's notes say.
- With step 1 kept, the Retro route's "the work by a retro" still includes the prepare-feedback ask; its removal waits
  for the owner's word, and then needs a `retired` disposition quoting it.
- The brief names a `merged` form the gate does not have (above).

## After the fresh read (fresh.md:16 and :38)

These lines replace 1c and 1d as given above. 1a and 1b are unchanged (`SKILL.md:22`, `:61`). Each is a reword of an
existing sentence by writing.md, "What earns a line": the fresh reader's finding rewords, and its read is the run that
showed the failure. No new sentence was added.

`two readings`, fresh.md:38. `K/references/reflection.md:116-118`, step 2 of "A retro", now three lines:

```
2. The auditor reads [its list](#the-auditor) of that session, not of this retro: the user's messages, the plan, the
   transcript, the whole run directory and the diff, then that session's `answers.md` where one exists, which it marks
   as its last table does. It gets no `answers.md` from this retro.
```

"returns no table over one" is gone. Where that session left an `answers.md`, the last table has one to mark; where it
left none, there is nothing to mark. "then" keeps item 5's order in "The auditor" (after its other tables).

`stops`, fresh.md:16. `K/references/reflection.md:138-144`, "The record", its first paragraph. The words changed are
on `:139-141`, and the rest is the same words reflowed:

```
The skill's record is where the repository's rules keep the research of the skill this run makes or changes, on a
retro the skill that use made or changed in the repository the user names; `sources.md` and `scorecard.md` enter it
from the run directory, and a later run reads them there. Where the rules keep none, or on a retro the user names no
repository, they stay in the run directory. On a Create, the sources go to `sources.md`, one row each:
`source | version or date | read on | whole or in part | what it gives`. A run that reads a source again gives it a
new row in its own `sources.md`, and prior art's condition reads the latest row of each source. `rounds.md` enters
the record or stays as they do.
```

"on a retro" stays in the stay clause because it limits that clause: without it, every run whose user named no
repository would keep its record in the run directory.

Every line from "The request reader gets" (`:128-132`) and the closing sentence (`:134`) are word for word. Each is one
line further down because step 2 grew.

Dispositions, as X/dispositions.md now holds them. The first is unchanged; the second and third quote the lines as they
now stand. The fourth is new, because the stay clause broke base `reflection.md:138` ("keep none, they stay").
Base `:137`, `:139`, `:140` and `:141` still stand inside the reflowed paragraph (level 2, read from `check.mjs`, not
run):

```
moved | SKILL.md:60 | SKILL.md:61 | auditor | Create; a retro; the evaluator's row holds; the fresh reader runs twice; the user gave an instruction after the plan's word; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor)
moved | references/reflection.md:116 | references/reflection.md:116 | The auditor reads [its list](#the-auditor) of that session, not of this retro: the user's messages, the plan, the transcript, the whole run directory and the diff, then that session's `answers.md` where one exists, which it marks as its last table does. It gets no `answers.md` from this retro.
moved | references/reflection.md:136 | references/reflection.md:138 | The skill's record is where the repository's rules keep the research of the skill this run makes or changes, on a retro the skill that use made or changed in the repository the user names
moved | references/reflection.md:138 | references/reflection.md:140 | Where the rules keep none, or on a retro the user names no repository, they stay in the run directory. On a Create, the sources go to `sources.md`, one row each:
```

Still open: the fresh reader's `idle` marks on `reflection.md:34, 48-49, 60-61` came from reading that a retro has no
`answers.md`. Those lines now serve a retro of a Create.
