# Round 11: the third architecture critic (Fable) on `effect`, which runs leave a research run, and the recommendation sentence

Read at 84aa5b2, while iteration 09 was being written (so before messages.md item 17); its brief is
[architecture-critic-round11c-brief.md](architecture-critic-round11c-brief.md). Kept as returned.

Read whole: `plugins/entrust/plugin/skills/rnd/SKILL.md` and `references/reflection.md` (N = that folder in the
working tree at 84aa5b2); `AGENTS.md`; main's `references/reflection.md` (M); in
D = `plugins/entrust/research/2026-11-28-rnd-dense/`: `rounds.md`, `messages.md`, `requirements.md`,
`returns/architecture-critic-round11.md`, `returns/architecture-critic-round11b.md`; both research indexes
(`plugins/entrust/research/README.md`, `plugins/terse/research/README.md`; there is no root `research/`). In part:
N/`references/writing.md` lines 1-30 and `references/research.md` lines 25-60; D/`08-owner-decisions-applied.md`
"Left open"; D/`returns/architecture-critic-reflection.md` rows 3 to 7; in
S = `plugins/entrust/research/2026-11-26-skill-creator/`: `06-reflection-pilot.md` lines 55-68, `10-v2.md` lines
455-470, `14-reflection-questions.md` lines 28-40, `13-next.md` lines 160-170;
`plugins/entrust/research/2026-11-28-rnd-research/messages.md` lines 44-46; the file lists of eight merges on main
(4595405, 4accfe8, 4765110, aa40ba0, 256c326, db2e6ca, f1fb6fa, bf6aafc). Edited nothing in the repository. Levels as
AGENTS.md defines them; an unmarked claim is level 1. No session has run the present text, so every claim about what
a session will do under a line is level 2 at most.

Summary: question 1 by a removal; question 2 by one sentence added to AGENTS.md, with the owner's item 16 and the
index behind it; question 3 by a reword that drops a clause. Each needs the owner's word before the edit.

## Question 1: where `effect` is written

### What the files show

- N/references/reflection.md:99 ends the row form with `| effect`; :101-102: "`effect` stays empty until a run tests
  what was taken; that run writes `held` or `refuted`."
- No step reads it. In N the word stands only on those three lines (a search of the skill's folder). The brake reads
  "taken", not `effect`: "none whose own rows of the scorecard show nothing taken in its last two runs"
  (N/reflection.md:65-66; the owner's item 15, D/messages.md:62).
- No record holds one. S/06-reflection-pilot.md:62-63: "'Taken' means the owner's choice of clusters, not an effect:
  the effect shows only when v2 is tested." The scorecard written after v2 was tested (S/10-v2.md:463) has no such
  column. A search of both research trees for a `held` or `refuted` cell found none (level 2: a pattern search, not a
  read of every table).
- What it was for: S/14-reflection-questions.md:33-35, "A question is counted effective when its answer found
  something not in the record, the plan took it, and a later run showed it", and M:101, "judged across runs by the
  owner of this skill, not within a run". The reader is the owner, across runs; no agent.
- The fact already has a writer and a place. N/reflection.md:90-92: a hypothesis "chosen later is the observation of
  a Change, and its refuting test that Change's check"; that Change's report gives "what was checked, and how it came
  out" (N/SKILL.md:125), and here its run's `rounds.md` gives the result of each round (AGENTS.md:27-28). The run that
  makes the test owns its result; `effect` is a second copy, placed in a file that run cannot write.
- The owner settled the sister case in item 16 (D/messages.md:71): a later reading of a source is the later run's own
  row. That fits `sources.md`, whose rows are sources. A scorecard's rows are parts that ran in the run.

### Options

| # | Option | By the principles | Breaks or costs |
|---|---|---|---|
| a | as it stands | no change | two readings, neither workable: the earlier file is frozen here (AGENTS.md:25-27) and gone where no record is kept |
| b | the testing run writes it in its own `scorecard.md`, as a row naming the earlier part | follows item 16's pattern | a row for a part that did not run, against "one row for each part that ran" (N:96); the brake counts a lens's rows as its runs, so a copied row with the earlier "taken" hides two empty runs; needs a rule to tell the two kinds of row apart, a special case for a column nobody reads; no run behind it |
| c | the testing run writes it in its report, naming the row | one writer, a file it can write | restates what step 9 and the Lenses section already require; a line that adds nothing a session would not do |
| d | removal: the column and its sentence go | removes; one owner (the test's result is the testing run's); the page then says what happens | the owner's judgement of which parts pay, across runs, reads the later run's result and the earlier row in two files in place of one cell; changes a row round 9 returned |
| e | remove the whole scorecard | least text | against the owner's item 15, which the brake rests on; round 11's option E, set aside there |

Judgement. b compensates in the consumer for a fact placed in the wrong unit, and distorts the one mechanism that
reads the scorecard. c is true but idle. d removes the only line that asks a run to write into another run's file,
so with item 16 no rule of rnd collides with "never overwritten" any more. Its cost is hypothetical: no cell was ever
written, and nothing reads one.

### Recommendation: d

- File: `plugins/entrust/plugin/skills/rnd/references/reflection.md`
- Line 99 as it stands:
  `` `part | model | what it offered | what stood or was taken | what only this part found | outcome for the part: adopt, adjust or drop | effect` ``
- After:
  `` `part | model | what it offered | what stood or was taken | what only this part found | outcome for the part: adopt, adjust or drop` ``
- Lines 101-102 as they stand: "The answers' row carries the auditor's mark of each answer by its number. `effect`
  stays empty until a run tests what was taken; that run writes `held` or `refuted`. The report names the file."
- After: "The answers' row carries the auditor's mark of each answer by its number. The report names the file."
- Value changed: yes. The column and its duty are part 5 of round 9's restoration
  (D/returns/architecture-critic-reflection.md row 5; D/rounds.md round 9, "17 of 20 parts return"). The gate will
  list both lines; line 99 is `moved` for its six kept columns and `retired` for `effect`, and the sentence is
  `retired`, each on the owner's word for this recommendation.
- If the owner keeps the duty, c is the form that works, in place of the sentence: "A run that tests what a row took
  names that row in its report, with `held` or `refuted`." The column still goes. I do not recommend it: the report
  already carries the check's outcome.
- Neither line is in the lens table or in `writing.md`'s fresh reader section.

## Question 2: which rnd runs leave a research run here

### What the files show

- AGENTS.md:25-31 says where a research run lives and how it is kept, not what one is. The index's own words:
  "Every measurement the `entrust` plugin's rules rest on, and the runs that produced them"
  (`plugins/entrust/research/README.md:3`).
- Practice has three shapes. A new folder: every row of the two indexes. A later change joining the skill's existing
  folder: bf6aafc (0.46.1) changed design-to-code and added to `2026-11-20-design-to-code/rounds.md` and `README.md`;
  4595405 wrote to `12-v3.md` and `13-next.md` in the skill-creator folder (its file list; whether new or changed I did
  not check). No folder: f1fb6fa, db2e6ca, 256c326 and
  aa40ba0 changed orchestrate's `references/plan.md` or `roles.md` and touched no path under `research/`. All four
  are from before rnd was released (0.49.0), so they show the repository's habit, not rnd's.
- Since rnd was released, two merges changed a skill and both carry a run (4accfe8, 4765110); both were research in
  their own right, so they do not decide the small case.
- rnd already names what enters: "`sources.md` and `scorecard.md` enter it from the run directory, and a later run
  reads them there" (N/reflection.md:118). Those two are the only files a later rnd step reads: prior art's condition
  (N:73) and the brake (N:65-66). No step reads an earlier run's reader returns.
- When they exist is rnd's fact and is observable at step 8. Every Create has scorecard rows: the auditor's row holds
  on "Create" (N/SKILL.md:59) and step 8 adds a row for the answers and one for the auditor. A Change or a Research
  has rows only when the auditor's row held or a lens ran. A Repair has none: it has no step 8 (N/SKILL.md:20).
- Entering costs a strongest-model privacy reader each time (N/SKILL.md:60), a folder, a `rounds.md` and an index row.
- The owner's precedent on a record that repeats the result: the small route's close-out was removed "because it
  held nothing the result's first bullet lacks" (`2026-11-28-rnd-research/messages.md:46`; D/requirements.md row 52).
- The owner's item 16 leaves this open and says "AGENTS.md is not changed" (D/messages.md:71).

### Options

| # | Option | By the principles | Breaks or costs |
|---|---|---|---|
| a | no line; each session reads "where the repository's rules keep the research of the skill" as it can | no change | the term stays undefined; two fresh readers stopped on this folder question a round apart (D/readers/fresh-reader-06.md items 1, 12, 13), and no reader has read the text since iteration 08 |
| b | every Create and Change leaves a run | one reading | the index becomes a log of edits, which the commit and the changelog own; a privacy reader and a folder for a reworded line; against the close-out precedent and the owner's items 3 and 10 |
| c | a run that started any reader, judge or trial leaves one (AGENTS.md:29's list of evidence, read as the definition) | keeps every return | nearly every Change: the dispositions reader runs whenever the gate lists a line; a passage quoted from the user starts the privacy reader, which would itself make a run; AGENTS.md would have to say which of rnd's agents count, a fact rnd owns |
| d | a run of rnd is a research run when it has a file for the skill's record; AGENTS.md says so and links rnd's section | rnd owns what enters and when it exists, AGENTS.md owns that such a run is a research run and where it lives; decided by a fact seen at step 8, nothing guessed at the plan | the returns of a Change that ran only the fresh reader or the dispositions reader are not kept; their marks reach the owner in the report (N/SKILL.md:126) and no later step reads them |
| e | rnd lists the returns among what enters | - | a duty added to a portable skill with no run behind it (N/references/writing.md:7-10) |
| f | removal: nothing of an rnd run is kept | least | against items 15 and 16 |

Judgement. b and c keep by default what nothing reads; their harm avoided is hypothetical and their cost is paid on
every small Change. d adds one sentence and no mechanism, and the answer it gives matches the three shapes above.

### Recommendation: d

Answer for the owner: not every run. Every Create leaves one. A Change or a Research leaves one when its reflection
ran (the auditor or a lens). A Repair, and a Change checked only by the gate and its readers, leave none: the commit,
the changelog and the report are their record. Once a run is a research run, AGENTS.md:29-31 already brings the rest
of its evidence, readers' returns included, into the folder.

- File: `AGENTS.md`, lines 25-26.
- As it stands: "- **Research runs** live under `plugins/<name>/research/<date>-<slug>/`, and a run about the
  repository as a whole under `research/<date>-<slug>/`. Every iteration of a document is its own numbered file, never"
- After, one sentence added between the two: "- **Research runs** live under
  `plugins/<name>/research/<date>-<slug>/`, and a run about the repository as a whole under
  `research/<date>-<slug>/`. A run of rnd is one when it has a file for
  [the skill's record](plugins/entrust/plugin/skills/rnd/references/reflection.md#the-record); with none it leaves no
  folder. Every iteration of a document is its own numbered file, never"
- A line added. Behind it: the owner's item 16 (the two files "enter the record of the skill the run makes or
  changes ... where the repository's rules keep one"), which needs a rule to point at; the three shapes in the
  history above; the close-out precedent. Item 16 also says AGENTS.md is not changed, so the edit waits for the
  owner's word.
- Value changed: none that stands. It defines a term AGENTS.md used undefined.
- No change to rnd.

## Question 3: the last sentence of "Design principles"

### What the files show

- AGENTS.md:68-69: "A recommendation to the owner rests on an analysis of that item — its options judged by these
  principles and an outside critic; without one, the item goes to the owner as a question." It came with 4accfe8
  (#120). D/requirements.md row 26 cites it.
- The second clause is a permitted path: an item with no analysis may go as a question. The owner's words now close
  that path. Those words are not yet in D/messages.md, which ends at item 16.
- What the path produced in this run: round 9's two questions were "settled by the coordinator" and round 8's audit
  listed that (D/rounds.md rounds 8, 9); iteration 07 sent five questions to the owner (round 11); four of them then
  went to a critic and came back as three rewordings and one "no change"
  (D/returns/architecture-critic-round11b.md). The analysis was owed either way; the clause only let it arrive late.
- rnd says "a question for the user" in several places (N/SKILL.md:40, :63, :116). rnd is portable, and step 1 gives
  the repository's instructions the last word (N/SKILL.md:81-82).

### Options

| # | Option | By the principles | Breaks or costs |
|---|---|---|---|
| a | as it stands | no change | contradicts the owner's words |
| b | drop the clause only | removes | "a recommendation rests on an analysis" then binds only what is already called a recommendation; a bare question breaks nothing |
| c | reword so that the subject is every item for the owner's decision, and drop the clause | a reword and a removal, shorter than the present sentence; one path in place of two | a critic before every decision item, small ones too; where the plan named no critic, starting one meets the Fan-outs rule |
| d | c, with an exception for small items or for what a critic cannot settle | - | a tail the owner did not ask for; what a critic cannot settle already travels inside its return |
| e | remove the whole sentence | least | drops the duty the owner has just strengthened |

### Recommendation: c

- File: `AGENTS.md`, lines 68-69.
- As it stands: "does. A recommendation to the owner rests on an analysis of that item — its options judged by these
  principles and an outside critic; without one, the item goes to the owner as a question."
- After: "does. An item for the owner's decision reaches them as a recommendation that rests on an analysis of that
  item — its options judged by these principles and an outside critic."
- Value changed: yes, on the owner's words. Record those words as item 17 of D/messages.md before the edit, so the
  change rests on the record and not on a brief.
- No change to rnd, to the Fan-outs bullet or to D/requirements.md row 26, which still reads true.

## What I could not settle from the files

1. Whether the owner reads scorecards across runs today. If they do, option d of question 1 costs them a second file
   to open; no record shows such a reading since S/14.
2. Whether a later rnd run on a skill joins that skill's existing dated folder or opens a new one. Practice shows
   both (bf6aafc joined; rnd has two folders, `2026-11-28-rnd-research` and `2026-11-28-rnd-dense`). The brake reads
   a lens's "last two runs", so a later run must find the earlier scorecards; the index by skill is the only path,
   and no run has walked it.
3. Whether the owner wants the fresh reader's return kept on a Change that ran no reflection. Under question 2's
   recommendation it is not kept. I found no later use of such a return in the records; the brief's own wording
   names "readers' returns" among what a later run finds, which may be the owner's wish and would point to option c.
4. Whether a Create that reads no source writes a `sources.md`. Step 2 saves "each source read before the plan";
   with none read the file may not exist. The recommendation does not depend on it, since every Create has
   scorecard rows.
5. Whether one critic is a fan-out. The Fan-outs bullet speaks of "the agent count and the models"; round 7's
   session treated any agent start as needing the word (D/rounds.md round 7, level 2 on the cause). If it is, an item
   that arises after the plan's word, with no critic named in the plan, needs the owner's word to start the critic
   that question 3's sentence requires. rnd's Agents table names no critic for such items (N/SKILL.md:54-61). I
   recommend no line for this without a run that shows the stall.
6. Whether "an item for the owner's decision" should cover a clarification of the request, which has no options to
   judge. The owner's words as the brief gives them do not say.
7. The owner's exact words for question 3. I have them only as the brief paraphrases them.
8. That f1fb6fa, db2e6ca, 256c326 and aa40ba0 were made without critics or trials. Their file lists show no research
   path; what ran in those sessions is not in the repository.
