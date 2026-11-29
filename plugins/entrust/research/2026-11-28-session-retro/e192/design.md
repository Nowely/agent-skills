# E192: a retro as a route of rnd — one candidate

Read whole: the brief; rnd's `SKILL.md`, `references/reflection.md`, `writing.md`, `research.md`; `AGENTS.md` (as given
with the task), the root `DECISIONS.md` and `plugins/entrust/DECISIONS.md`; `plugins/entrust/ISSUES.md` lines 1 to 80
(E192, E190 among them); `prepare-feedback/SKILL.md`; of the retro comparison: `retro/statements.md`,
`retro/r0-result.md`, `retro/r1-result.md`, `retro/r1/fresh.md`, `retro/r1/design.md`, `rounds.md`. Not opened:
`scripts/check.mjs`, the key, anything else under the scratchpad. Tools: Read, Grep, Glob and this Write; no shell
command.

Evidence: a quoted line of a file I opened is level 1. Every judgement here, and every claim about what a session or
the gate would do with the change, is level 2 (one reader) or a guess; nothing was made to happen. `rnd/` is
`plugins/entrust/plugin/skills/rnd/`. Line numbers are today's files.

One thing the writer must know first: `fresh.md` read the candidate before its four fixes. Three of its marks (12, 13,
21) are already answered by today's text (`reflection.md:118-121`, `:123-124`, `:126-127`) and this change does not
touch them.

## 1. The change

Two files. One row added, one row reworded, one step removed, one step reworded, three steps renumbered, one clause
added to a sentence. Net size: about +1 line (SKILL.md +1; reflection.md -2, +1, and the record's sentence may reflow
by one).

### 1a. `rnd/SKILL.md`, "Choose the route": one row, after Research (`:21`)

```
| Retro | a retro of a use of rnd; edits no skill | 1, 2, the work by [a retro](references/reflection.md#a-retro), 9 |
```

### 1b. `rnd/SKILL.md`, "Agents": the auditor's row (`:60`), "a retro" added to "Runs when"

```
| auditor | Create; a retro; the evaluator's row holds; the fresh reader runs twice; the user gave an instruction after the plan's word; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |
```

### 1c. `rnd/references/reflection.md`, "A retro": the steps (`:114-124`)

Step 1 (prepare-feedback, `:114-115`) is removed. The auditor's step is reworded. The other three keep every word and
take the numbers 2, 3 and 4. The opening line, the request reader's paragraph and the closing sentence are unchanged.
As it would stand:

```
When the user asks for one after a use of rnd:

1. The auditor reads [its list](#the-auditor) of that session, not of this retro: the user's messages, the plan, the
   transcript, the whole run directory and the diff, each that session's. It gets no `answers.md` and returns no
   table over one.
2. The evidence lens is offered when that use ran sessions.
3. Write `request.md` in this retro's run directory: the user's messages of that session and nothing else, each whole
   and in order, those sent mid-turn included. Take them from that session's transcript, even where that use's
   messages file exists too; from that file only where there is no transcript. Then start the request reader; it and
   the auditor never read each other's return.
4. Every `part` and `not met` of the request reader goes into the report as it wrote it, first those on an
   instruction the auditor marks `covered`. Then add a row for each agent to [the scorecard](#the-scorecard); there
   the request reader is a part, as the auditor is.
```

### 1d. `rnd/references/reflection.md`, "The record": its first sentence (`:136-137`), one clause added

```
The skill's record is where the repository's rules keep the research of the skill this run makes or changes, on a
retro the skill that use made or changed; `sources.md` and `scorecard.md` enter it from the run directory, and a
later run reads them there.
```

### Notes for the writer, not lines of the change

- Removing step 1 removes a condition of `<dir>`, so the gate will list it and its disposition is `retired`, which
  quotes the owner's saved words. The plan asks for that word; without it the change is 1a, 1b, the reworded
  auditor's step and 1d, and step 1 stays where it is, numbered as now (see option P2 for why not an offer).
- The gate will probably also list the auditor's row, the old auditor's step, the three renumbered first lines and
  the record's sentence (a guess: I did not open `check.mjs`). Each stands restated at the same heading with every
  fact kept; "its whole run directory" stands as "the whole run directory ... each that session's".
- The route row makes this a Change that adds a route, so the fresh reader's row holds and it reads once.
- Step 9's last bullet (`SKILL.md:132`) stays: it tells the user of a retro, and now the page has a route for it.
- Nothing else in rnd links prepare-feedback, so no other line changes.

## 2. Why each line is there

| Line | What it answers | Why this form |
|---|---|---|
| 1a, the route row | E192's first item; marks 1 (`stops`), 4, 6 (`guesses`), 17, 22, 23 (`two readings`) | The "Steps" column is the one owner of which steps a use owes, in the file a session opens first. Both retro sessions reached "A retro" only through `reflection.md` (`r0-result.md:32`, `r1-result.md:45`), and R0 then made a Change to its rnd copy in turn 2 (`r0-result.md:33-34`): with no route, "the observation of a Change to rnd" was read as "make it now". |
| 1a, "edits no skill" | marks 22 and 23 | It ends the retro at its report. With steps 4 and 6 off the route, "steps 4 and 6 run again where the route takes them, or it goes to the user in the report" (`reflection.md:55-56`) resolves to the report with no new line. |
| 1a, steps 1, 2 and 9 | "which of steps 1 to 9 a retro owes" | See the table below. |
| 1b, "a retro" in the auditor's row | E192's third item; mark 5 (`guesses`) | Step 2 puts into the plan "each agent whose condition holds", and the plan's word starts a `default` row. Without the condition the auditor's start on a retro rests on a sentence in `reflection.md`, the form entrust D8 records as not moving a session. The request reader's row already reads "a retro" (`SKILL.md:61`); this makes the two alike. |
| 1c, step 1 removed | E192's second item; marks 2 (`stops`), 10 (`guesses`), 19 (`two readings`), and the prepare-feedback half of 24 | See option P1 below: it is another skill's whole run, not a step. Four marks go with no word added. |
| 1c, the auditor's step reworded | E192's "run directory is read two ways"; marks 18 (`two readings`), 7 and 9 (`guesses`) | "Run directory" is "this run's" by the term (`SKILL.md:31`); the old step used "its" for that session's one line above "this retro's". The reword binds the auditor's whole list to that session once, so `reflection.md:33` ("the run directory and the diff") is that session's and `:104` ("`scorecard.md` in the run directory") stays this retro's by the term. "Returns no table over one" answers the table of `:48-49` that has no `answers.md` to read. A reword of an existing line, which a reader's finding may make (`writing.md:9`). |
| 1d, the clause in the record | E192's fourth item; marks 15 and 14 (`guesses`) | "The skill this run makes or changes" names nothing on a retro. The clause names the skill, and everything else (enters where the rules keep a record, else stays; the privacy reader first) is already the record's. |

Which steps a retro owes:

| Step | Owed | Why |
|---|---|---|
| 1, the repository's instructions | yes | every route owes it, and the Fan-outs and privacy rules of a repository bear on a retro's agents and record |
| 2, plan and wait | yes | the auditor and the request reader are `default`: the plan names them with their models and its word starts them; the evidence lens is an offer the plan carries; the messages file and the privacy sentence live here. Both sessions planned and waited (2 turns each) |
| 3 to 7 | no | no skill is edited: no base, no format check, no gate, no dispositions. The fresh reader marked all of them `idle` (marks 26, 30) |
| 5, the fresh reader | no | its row is "Create; a Change that adds a step, a route or a file" |
| 8, reflect | no | it writes `answers.md` and then starts the auditor on this run; a retro's auditor reads another run with no `answers.md`, and its scorecard rows are added by the retro's own last step. "The work by a retro" stands where Research has "the work by the research method" |
| 9, report | yes | its bullets hold as they stand (agents' marks, what did not run, what is open), and the retro's last step orders the head of it |

What the request reader loses: nothing. Its row, its step, its brief and the scorecard sentence are word for word
today's; only its step's number moves from 4 to 3. The auditor reads what R1's auditor read.

## 3. Cost, and what it would still not settle

**Cost to a retro.** No agent added and none removed. One refused ask fewer in the plan. Where the repository keeps a
record, the privacy reader (strongest) reads `scorecard.md` before it enters, and by `AGENTS.md`, "Research runs", the
retro is then a research run with a folder; that follows from the record's own rule once 1d names the skill, and it is
the dearest consequence of this change.

**Cost to every other use.** One more route row to pass at "Choose the route", and two words in the auditor's row.
A risk I cannot size: a request such as "why did rnd fail in that session" now fits Research and Retro both; the row
keys on the user's word "retro" and on a use, Research on a question about a skill.

**Cost to the writer.** One owner's word (to retire step 1), about seven dispositions, one fresh read.

**What it would still not settle.**

1. Mark 16: the description says "Not for ... collecting feedback from sessions" and names no retro
   (`SKILL.md:6-8`). A session not handed the page may never load rnd for a retro. A description is the trigger of
   every use; changing it is its own Change with its own test. Removing prepare-feedback from the retro makes the
   boundary cleaner (many sessions are prepare-feedback's, one use is rnd's) and does not close the two readings.
2. Marks 3 and 8: which repository's instructions step 1 means, and how the auditor gets "the rules it worked under"
   (that session's `AGENTS.md` and the rnd it followed). The reworded step gives the auditor that session's list and
   no path to those rules.
3. Mark 11 and 20: the evidence lens on a retro. "The rule and its marks" have no named place in a session's folder,
   and the step can be read as "this lens only" or "this lens besides the table's". R1 started the combinations lens
   on its own judgement (`r1-result.md:53`). Untouched, and close to E190.
4. Mark 13 and the Research half of 1d: "the skill that use made or changed" names nothing when that use was
   Research. The record's sentence has the same gap for the Research route today; I did not widen the change to it.
5. A retro in the session that ran the use (`SKILL.md:132` invites it): whether "this retro's run directory" is then
   a new folder, and whether the auditor may read an `answers.md` that use sealed. No run behind either.
6. Mark 24: "strongest" and "ordinary" against the adapters' tier tables. Not a retro's matter.
7. Whether a session takes the route at all. In both sessions the prompt named the page; no session has chosen
   among five rows. The fresh reader's read is the only check this change gets.
8. prepare-feedback itself was never run in this work (the operator refused it in both arms,
   `statements.md:61`, `:94`), so what a retro loses without it is unmeasured in both directions.

## 4. Options weighed and rejected

**The route.**

- **R1. A sentence in "A retro" naming the steps ("a retro owes steps 1, 2 and 9").** Fewer cells, but a second owner
  of step lists, in a file a session opens only after it has chosen a route, which is the order the fresh reader
  stopped on (mark 1). `writing.md:27`: a table for a choice. Rejected.
- **R2. A retro as a case of Research** ("Research ... or a retro: 1, 2, the work by a retro, 9"). One row fewer, but
  Research owes step 8 and the research method, and a retro owes neither; a row with two step lists is two rows.
- **R3. Steps 1, 2, 8, 9, with step 8 reworded to branch on a retro.** It would put the retro's auditor and scorecard
  under step 8's name. Step 8 is tied to `answers.md` and to this run; a branch there is a special case in a consumer
  of what "A retro" already owns. Rejected.
- **R4. No route; remove step 9's pointer instead** (close the entry). The request reader earned its place in R1
  (`rounds.md`, row 11) and the owner ranks reflection first (`statements.md:8`). Rejected.

**prepare-feedback.**

- **P1. Removal (taken).** It is explicit-only (`prepare-feedback/SKILL.md:7`), starts orchestrate for the whole run
  (`:13-14`), builds a corpus from the host's own store by session id (`:26-30`), shows its own card and waits for
  its own "go" (`:31-33`), and starts up to six strong-tier readers and refuters. That is a second workflow with its
  own plan inside a retro's step, which the retro can neither start nor bound. It reads one host's transcripts, so in
  a shared skill it is a host-specific mechanism ("Portable workflows"). Its readers read the transcript, the class
  the auditor already found 7 of 8 in (`r0-result.md:26`), and r1's design refused a second transcript reader for
  that reason (option C there). "Its return joins the auditor's" has two readings (mark 19). No run stands behind
  the line: it was refused in both sessions. rnd's own rule for an offer drops one whose last two runs took nothing
  (`reflection.md:65-66`). A user who wants it types it; its description is its owner.
- **P2. An `offer` with its condition** ("the plan offers prepare-feedback where it is installed and that session is
  in this host's store"). The best form if the owner refuses removal, and it is what both sessions in fact did (asked
  beside the plan, no turn lost: R1 took 2 turns). It lost because `offer` in rnd means "the user's yes starts it"
  (`SKILL.md:47-48`), and the session cannot start this one; because its condition is a property of one host, and
  the observable version ("in this host's store") sent R1 searching the home directory (`statements.md:214-216`);
  and because the line would still have no run behind it.
- **P3. Keep it first.** The form both sessions planned and the user refused; the fresh reader's second `stops`.
- **P4. A row in the Agents table.** It is not an agent of rnd: no model, no brief, no start the session owns.

**The auditor and the run directory.**

- **A1. A new term, "that use's run directory", in Terms.** A definition for one line's use; the reword binds the
  whole list in the one step that needs it.
- **A2. Reword "The auditor" section's list to be neutral between this run and that session.** It changes the brief
  step 8 uses on every Create, which found 7 of 8 here; r1's design refused edits to it for the same reason.
- **A3. A separate brief for the retro's auditor.** A second owner of the auditor's tables.
- **A4. A line giving the auditor that session's `AGENTS.md` and its rnd** (mark 8). An added line with only a
  `guesses` mark behind it; by `writing.md:9-10` it goes to the report as an open objection.

**The record.**

- **S1. The scorecard stays in the retro's run directory.** The least text, and it avoids a privacy read and a
  research folder for every retro. It lost because the scorecard's last column ("adopt, adjust or drop") and the
  lens rule ("its own rows ... in its last two runs") are read by a later run from the record; a row no later run can
  read measures nothing, and it is the request reader's only route to being dropped if it stops finding anything.
  This is the closest call in the design; if the owner prefers S1, 1d becomes "a retro's stay in its run directory".
- **S2. It enters rnd's record.** The parts scored are rnd's and the findings are the observation of a Change to rnd.
  But in any repository where rnd is an installed plugin there is no record of rnd, and the lens rule reads history
  by the skill a run works on. That use's own scorecard is already in that skill's record; the retro's belongs
  beside it. In this repository, a retro of a use on rnd gives the same folder either way.
- **S3. A line saying `request.md` never enters a record.** The record's list is closed (`sources.md`,
  `scorecard.md`, `rounds.md`), `request.md` is not in it, and the privacy reader stands before anything of the run
  directory enters the repository. No run showed it entering. No line.
- **S4. Widen the record's sentence to Research too** ("makes, changes or asks about"). True and unasked: an edit the
  request does not name.

**Left alone on purpose.** The description (item 1 of section 3), the evidence lens's step (item 3, E190's ground),
and "What a mark makes you do", which the route row resolves without a word.
