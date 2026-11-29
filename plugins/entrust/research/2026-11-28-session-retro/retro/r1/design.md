# R1: one change to rnd's "A retro" — a request reader, blind to the session

Read whole: the brief; `X/r0-by-class.md`; rnd's `SKILL.md`, `references/reflection.md`, `writing.md`, `research.md`;
`X/wt/DECISIONS.md` and `plugins/entrust/DECISIONS.md`; of S: `README.md`, `briefs.md`, `coordinator-inventory.md`,
`merge-note.md`, `critic-of-direction.md`, `goal.md`, `goal-assessment-critic.md`, `rounds.md`. `AGENTS.md` as given
with the task. Not opened: `reader-a.md`, `reader-b.md`, `recover/`, `scripts/check.mjs`, and everything the brief
closes. Tools: Read, Glob and this Write; no shell command.

Evidence: a quoted line of a file I opened is level 1. Every judgement here, and every claim about what a session
would do with the change, is level 2 (one reader) or a guess; nothing was made to happen. `rnd/` is
`plugins/entrust/plugin/skills/rnd/`.

## 1. The change

Two files, additions only. No existing line is reworded, moved or removed, so the gate should list nothing
(a guess: I did not open `check.mjs`).

### 1a. `rnd/SKILL.md`, "Agents": one row, after the auditor's row (`SKILL.md:60`)

```
| request reader | a retro | default | strongest | [reflection.md](references/reflection.md#a-retro) |
```

### 1b. `rnd/references/reflection.md`, "A retro": two steps after step 3 (`:117`) and one paragraph before the closing sentence (`:119`)

The section as it would stand; lines marked `+` are new, the rest is the present text unchanged:

```
  ## A retro

  When the user asks for one after a use of rnd:

  1. Where entrust's [prepare-feedback](../../prepare-feedback/SKILL.md) is installed and that session ran on a host it
     reads, ask the user to start it on that session first; its return joins the auditor's.
  2. The auditor reads that session's transcript and its whole run directory, with no `answers.md`.
  3. The evidence lens is offered when that use ran sessions.
+ 4. Write `request.md` in the run directory: the user's messages of that session and nothing else, each whole and in
+    order, those sent mid-turn included, from its transcript, or from that use's messages file where the host keeps
+    none. Then start the request reader; it and the auditor never read each other's return.
+ 5. Every `part` and `not met` of the request reader goes into the report as it wrote it, first those on an
+    instruction the auditor marks `covered`. Then add a row for each agent to [the scorecard](#the-scorecard).
+
+ The request reader gets `request.md` and what that use delivered, as that use left it: the skill's folder, or on
+ Research the answer. It opens nothing else of that session. Its question: does an agent that follows what was
+ delivered do what the user asked? It returns one table, a row for each thing the user's words ask of the result,
+ quoted: `met`, `part`, `not met` or `unknown`, with the place that shows it, or "nowhere". Then at most five
+ findings, ranked by what each costs the user. It returns no verdict.

  What they return is the observation of a Change to rnd.
```

Size: 12 lines added (1 in `SKILL.md`, 10 of text and 1 blank in `reflection.md`), 0 changed, 0 removed.

Notes for the writer, not lines of the change:

- The top list of sections (`reflection.md:6-7`) is unchanged because the brief sits inside "A retro"; a heading of
  its own would force a changed line there and a disposition.
- The scorecard's parenthesis (`reflection.md:103`, "the answers, the auditor, each lens") does not name the request
  reader. "One row for each part that ran" already covers it; I leave the parenthesis alone to keep the change to
  additions. If the fresh reader marks it `two readings`, the fix is to remove the parenthesis, not to extend it.
- The fresh reader's row holds for this Change ("adds a step"), so it runs once by rnd's own steps.

## 2. Why each line is there

| Line | Class of R0's shortfall it serves | Part of the method it carries |
|---|---|---|
| The Agents row | T\* (0 found of 4). It is the carrier: step 2 of rnd puts into the plan "each agent whose condition holds", with its model, and the plan's word starts it. Without the row the paragraph in `reflection.md` is a sentence asking for an agent, the form that moved no session (`S/goal-assessment-critic.md:76-79`; entrust D8) | independent readers: a second reader with its own row, condition and model, as the critic of direction named it ("a second independent reader as a row", `goal-assessment-critic.md:117`) |
| Step 4, first sentence (`request.md`) | T\*, and M's "wrote nothing of its own". The file is the one thing the reader needs from the session, so the reader cannot start until the session has written it: the writing is forced by an input, not asked for | the transcript extract, with the mid-turn messages the first extract of this work dropped (`S/README.md:11-12`, 22 messages). Named by its output only; how a host yields it is the host's |
| Step 4, second sentence (neither reads the other's return) | protects T (7 found of 8): the auditor's brief, order of reading and tables are untouched, and nothing of the new reader reaches it | independence of the readers ("no lens reads another's return" is rnd's own wording for the same thing, `reflection.md:67`) |
| Step 5, first sentence | T\* at `part` (2 of 4). A row the auditor marks `covered` and the reader marks `not met` is exactly a failing the transcript hides and the page shows: the session did address the instruction, and what it delivered does not do it. The sentence is an observable condition (two marks on one instruction) tied to a named move (it goes in the report, first, as written), the pair that moved sessions (`S/rounds.md` rows 3, 4 and 7) | the merge note: what one reader found that the other lacked, turned from a count into the order of the report |
| Step 5, second sentence (scorecard) | M's third line, "did not measure what its reader found that it had not". It serves no class of findings. It is here because the measure has an owner already (the scorecard's column "what only this part found", `reflection.md:106`) which "A retro" never invoked, and because that column is what lets a later run drop this reader if it finds nothing of its own | the merge note as a measurement |
| The paragraph: inputs, and "opens nothing else of that session" | T\*. R0's auditor read the user's messages, then the plan and the transcript, then the files, and judged process. A reader that has the session's account before the page judges the page inside that account: "a critic briefed inside a frame judges within it", and the two session readers worked because they did not get the coordinator's framing (`goal-assessment-critic.md:90-94`, level 2) | independent readers, as readers outside the frame |
| The paragraph: the question | T\*, directly. R0's brief "did not ask whether the delivered page meets the request" (`r0-by-class.md:22-24`). The question is about an agent that follows the page, not about whether the page mentions the request: a skill meets a request by what its follower does | none of the session retro's parts: this is the piece the method on record lacked a name for, because its readers read a conversation and not a product |
| The paragraph: the table and its closed marks, with a place or "nowhere" | T\*, and the bar on false failings (2 of 10 at R0, bar two). A mark needs a place, and `unknown` is available, so a judgement without a line to show stays out of `not met` | `writing.md`, "A concern beside the work": one question answered from a closed set |
| "Ranked by what each costs the user", "no verdict" | the top five (2 found, 2 part, 1 missed): the report's head is what the user loses, not what is easiest to see in a transcript | critics sorting each item, reduced to the one sort a retro's reader can make |

Why a separate reader on the strongest model: rnd's own rule gives "a read of a whole text or design" the top tier
and "a fixed question against files" the ordinary one (`SKILL.md:49-52`); the auditor is `ordinary` and fills seven
tables. Judging a delivered skill against a request is the first kind.

## 3. Cost, and what it would still not catch

**Cost to a retro.**

- Agents: one more, on the strongest tier. It reads `request.md` and one skill folder, never the transcript, so it
  is the smaller of the two reads. A retro becomes: the auditor (ordinary), the request reader (strongest), the
  evidence lens on offer where that use ran sessions (strongest), and prepare-feedback where installed.
- User's turns: none added. The auditor is already a `default` agent named in a plan that waits for the word; the
  request reader joins that plan. Under this repository's Fan-outs rule the plan's word covers it.
- The session's own work: one extract and one ordering of its report.

**Cost to every other use of rnd.** One table row to read. A risk I cannot size: a session on Create or Change may
name the request reader in its plan as something "that can come to hold" and turn it into a question, as E183
records for `default` rows. The condition "a retro" is observable at the plan, which is the defence.

**What it would still not catch.**

1. The one T finding R0 missed: nothing here touches the auditor.
2. A failing that shows only when the delivered page is run. The reader's `not met` is level 2, a prediction
   (entrust D2); no session follows the page. The evidence lens covers it only where that use ran sessions.
3. What the user wanted and never wrote, or wrote outside that session.
4. False failings. The reader has no confirmer; R0 already stands at the bar of two. Rows of `part` are where I
   expect a false one. The place-or-"nowhere" rule is the only guard, and rnd's "Open each finding at its place"
   (`reflection.md:55`) is not invoked by "A retro" today; I did not add it (see option J).
5. What a live session's context lost: the sealed inventory is not in this change (option B).
6. The same failing at delivery. The reader runs only when the user asks for a retro; step 8 of a Create still has
   no reader of the page against the request (option G).
7. A host that keeps no transcript and a use whose messages file missed the mid-turn messages: `request.md` is then
   short and nothing says so.
8. Research: "the answer" is one clause with no run behind it; the case is a Create.

## 4. Options weighed and rejected

The method's parts, one by one, by the brief's test (kept only if its loss explains a class R0 fell short in):

| Part of the method | Verdict | Why |
|---|---|---|
| Inventory sealed before reading anyone else | out (option B) | measures what a context lost; the retro session of a recorded use holds no context of it |
| Transcript extract | kept, as `request.md` | it is what lets a reader see the request without the session's account |
| Independent readers | kept, as one reader with a different object, not a second reader of the same transcript (option C) | T is 7 of 8 with one transcript reader; T\* is 0 of 4 with no product reader |
| Merge note | kept as an order of the report and a scorecard row, not a file | the count has an owner already |
| Critics sorting each item to its home | out (option D) | a retro's return has one home |
| Privacy reader, fork test | out | already rnd's (`SKILL.md:61`, `research.md`); explain no class |

- **A. Add the question, or an eighth table, to the auditor (no new agent).** The smallest change on paper, and the
  one to try next if R1 is no better than R0. It lost on four counts: the auditor reads the plan and the transcript
  before the files, so it meets the page inside the session's account; it is `ordinary` and already answers seven
  tables, against "one focused question" (`writing.md:33`); its brief is also step 8's on every Create, so the edit
  changes uses nobody asked to change; and an edit to the brief that found 7 of 8 puts those seven at risk, against
  "not lose what R0 found". Its first table already marks each instruction `covered`, `part` or `missing`, and R0
  still reached only `part` twice: the table exists and the object judged was the run.
- **B. A sealed inventory by the retro session.** On a recorded session it would be a third reading of the
  transcript, by the one agent that then judges the others' returns. Its loss explains no class: T was 7 of 8
  without it, and T\* needs another object, not another list. For a live session, `answers.md` is already that seal
  and the auditor already marks it (`reflection.md:48-49`, `:60-61`); making "A retro" use it when the same session
  ran the use is a line with no run behind it (`writing.md:7-8`), and the case cannot test it
  (`goal-assessment-critic.md:152-153`).
- **C. Two readers of the transcript on two models,** as the session retro ran. It doubles the dearest read to
  improve the class already at the bar, and neither would be asked about the page.
- **D. A critic sorting each finding to its home.** rnd already owns the sort: a finding is the observation of a
  Change to rnd by "what earns a line", or it goes to the user in the report. A week of items for five homes needed
  a critic; one use's findings do not.
- **E. A merge note as its own file.** A second owner for "what only this part found".
- **F. A script that extracts the user's messages.** Host-specific, so an adapter's by "Portable workflows"; the
  step names the file and its content and leaves the means to the host. Next only if a session writes `request.md`
  wrong (`goal-assessment-critic.md:138-139` names the same fallback).
- **G. The request reader at step 8 of every Create and Change.** Where the failing would be cheapest to catch, and
  the natural next step if R1 holds. Not now: it costs every use a strongest-tier agent, the brief asks for the
  smallest change to the retro, and one case on a retro says nothing about step 8.
- **H. `offer` instead of `default`.** An offer is a user's turn, and the user has already asked for the retro.
- **I. The reader also gets the transcript, the plan or the report.** That is the auditor again; the blindness is
  the design.
- **J. A sentence sending "A retro" to "What a mark makes you do".** It would guard false failings by having each
  finding opened at its place. It is text rnd already has that the retro does not invoke, and its first bullet
  (fix by steps 4 and 6) does not fit a use that is over. A permission-like pointer against a step did not move a
  session (row 4, F2). If R1 fails the bar on false failings, the fix is a confirmer by `research.md`, "Assess",
  not this sentence.
- **K. The fresh reader given the user's real request.** Its question is where a follower stops or guesses, marked
  by line (`writing.md:43-46`); it returns nothing on whether the request is met. One word for one thing.
- **L. A fourth mark, `unasked`, for what was delivered beyond the request.** A second question for the same agent,
  and the likeliest source of false failings: a skill carries much that no user words ask for.
- **M. Rewording step 1 (prepare-feedback), which cost R0 a refused turn.** Outside the three shortfalls; no line
  without a failure behind it.
