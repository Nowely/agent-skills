# Critic of architecture: reflection on every route, as a judge of completion fed by the run's notes

**Read whole:** the brief; rnd's `SKILL.md`, `references/reflection.md`, `references/writing.md`,
`references/research.md`, `scripts/check.mjs`; `AGENTS.md`; root and entrust `DECISIONS.md`; in the real-use run
`messages.md`, `result.md`, `rounds.md`, `scorecard.md`, `retro-rule.md`, `live-design.md`, `pass/goals.md`,
`pass/direction.md`, `pass/audit.md`, `pass/answers.md`, `round2/operator-template.md`, `round2/retro/audit.md`,
`round2/retro/request-reader.md`, `round2/S1/work/messages.md`, `round2/S1/turns/1.answer.txt` and `2.answer.txt`;
`2026-11-28-session-retro/cold/result.md`; entrust `CHANGELOG.md:1-45`; `ISSUES.md` E190, E183, E180.
**In part:** the Claude checker (`claude/scripts/check-skill.mjs`), by search for how it calls `main`.
**Not opened:** in `round2/` the session's `critic.md`, `critic-brief.md`, `dispositions.md`, `diff.patch`,
`replies.md`, `request.md`, the briefs and the privacy files; any transcript; the runs the ledger cites; the git log.
No shell command ran; nothing but this file was written.

**Evidence.** A quoted line of a file I opened is level 1. Every judgement is level 2, one reader's. I made nothing
happen, so each level 3 below is the record's own. `K/` is `plugins/entrust/plugin/skills/rnd/`, `N/` is
`plugins/entrust/research/2026-11-29-real-use/`.

## The answer in one paragraph

The judge of completion the owner describes already exists in three parts: the notes are step 2's messages file, the
judge is step 8's auditor, and its verdict reaches the output through "What a mark makes you do" and step 9. Two
joints between them are loose, and the record shows both: the notes mark only what was promised outside the plan, so
the file cannot say which parts of the plan are still open; and the auditor's promise table is rebuilt from the
transcript and never set against the file's lines. The design is **three replacements and no addition**: one clause
of step 2, one bullet of the auditor's tables, one cell of the Agents table. No script, no new agent, no new file, no
flag, and md stays. Part C widens the auditor to Research on the owner's word and is separable from A and B.

## Where the coordinator's reading is off

| Its claim | What the files say |
|---|---|
| Research does not get the auditor | Research's steps include 8 (`K/SKILL.md:21`), and the auditor runs there when sessions were marked, when the user gave an instruction after the plan's word, or when the user asks (`:61`). Only a Research run with none of the three goes without |
| The file holds promises "as `[ ]` and `[x]` lines" | rnd's text says "one line ... mark the line when it is done" (`K/SKILL.md:87-88`). The checkbox is what the one real session and the coordinator each chose (`N/round2/S1/work/messages.md:25-29`; `N/messages.md:21-26`). No line of rnd fixes the form, so a script that searches for `[ ]` rests on a habit |
| Missing: the auditor reading that file first | It already does: items 1 and 2 of its list are the user's messages and the plan (`K/references/reflection.md:30-31`), which are that file. What is missing is that its tables use the file's lines |
| A check that lists open `[ ]` lines, "so no open promise vanishes" | In the records, what vanished were parts of a plan, which carry no line: the privacy reader and the scorecard rows (`N/pass/audit.md:31-32`), the suite, the gate's rerun and step 8 (`N/round2/retro/audit.md:33-36`, `:95`). The check as proposed would have listed none of them |

## 1. The change

### A. Replace: the file marks the plan's parts too

- **File and heading:** `K/SKILL.md`, "Take the steps", step 2, its second sentence (`:87-88`).
- **Now:** "... one line when you say it; mark the line when it is done, and drop one only on the user's words."
- **As it would stand** (only the middle clause changes; the rest is rewrapped):

  > 2. **Plan, then wait.** Save the user's messages, and the plan you show them, in a file in the run directory, each as
  >    it comes. Add to it each thing you promise or start that the plan does not name, one line when you say it; mark
  >    each part of the plan and each such line when it is done, and drop one only on the user's words. The run
  >    directory is private: ...

### B. Replace: the auditor's second table is the file's lines

- **File and heading:** `K/references/reflection.md`, "The auditor", the second bullet of its tables (`:40-41`).
- **Now:** "each promise the session made and each thing it started (a check, a trial, an agent, an accepted offer):
  `done`, `left open` or `lost`;"
- **As it would stand:**

  > - each part of the plan, and each promise the session made and each thing it started outside it (a check, a trial,
  >   an agent, an accepted offer), with its line in the messages file or "no line": `done`, `left open` or `lost`;

  Its reading list, its marks and "What a mark makes you do" stay as they are. A line marked done that the auditor
  marks `left open` already goes "into the report as the auditor wrote it" (`:58-59`).

### C. Replace: the auditor on every route that keeps the file (separable; on the owner's word)

- **File and heading:** `K/SKILL.md`, "Agents", the auditor's row, the cell "Runs when" (`:61`).
- **Now:** "Create; a Change; a retro; the evaluator's row holds; the user gave an instruction after the plan's word;
  the user asks"
- **As it would stand:**

  > | auditor | every route but Repair; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |

  The route table, step 8 and step 9 stay. Research already takes step 8; a retro's auditor still runs by "A retro".

### Nothing else

| Thing | Line | Why |
|---|---|---|
| A script for open lines | none | Section 4, row 4; its form, if a later use earns it, is given there |
| A judge of completion as its own agent | none | Section 4, row 5 |
| json | none | Section 4, row 6 |
| Step 9's bullet "what was promised or started and is left open" | unchanged | The auditor's `left open` and `lost` rows already enter the report by `reflection.md:58-59`; sourcing the bullet from the file as well gives one fact two owners |
| A line for a turn that ends on a question before step 8 | none | Section 4, row 7 |
| A fixed form for the mark | none | Both writers chose a task list unprompted; with no script nothing parses it |

### What the applying change owes besides (the repository's rules, not rnd's text)

- An entry in entrust's `DECISIONS.md` for C, since it extends D12: the auditor on every route but Repair, with the
  options of section 4 as its rejected ones.
- A CHANGELOG line under Unreleased for each part, saying no session has run on it.
- The gate will list `K/SKILL.md:88`, `:61` and `reflection.md:40-41` (traced through `check.mjs:412-417`, unrun). A
  and B are answered `moved`. C's two removed conditions are carried by the wider one, which is a level 2 judgement:
  it drops no duty while the routes stand as `:16-22` give them, since a run that marks sessions or has a plan's word
  is never a Repair. If the dispositions reader marks it `does not hold`, the answer is `retired` by the owner's word
  that reflection is worth running always (`N/messages.md` item 5).

## 2. Why each part, and the record behind its form

**A. The notes become the run's state, not a list of extras.**
- The fault it answers: in the real use the file had lines for the question and the branch and none for the six open
  parts of the plan (`N/round2/retro/audit.md:11`: "the messages file has no mark that they are open"; finding 3,
  `:95`). In the coordinator's run a planned privacy reader and the scorecard were `lost` (`N/pass/audit.md:31-32`).
- The cause is in the unit that produces the notes, so the fix goes there and not into a consumer that recounts.
- "Drop one only on the user's words" now covers a part of the plan too. That is the Fan-outs rule's "approved plan is
  one the owner saw after its last change", and it bears on the plan's option A changing after the owner's yes
  (`N/round2/retro/audit.md:96`).
- The form's record: the one real session wrote three lines as they happened and marked one done
  (`N/round2/S1/work/messages.md:25-29`), level 3, one session that had the sentence to read. Two continued sessions
  opened the run's plan file unprompted and obeyed it (`cold/result.md:21`), level 3, staged.
- Against the form, not hidden: it asks for an act far from step 2, the form entrust D8 saw fail (a close-out written
  in 1 of 19 sessions). It is the existing sentence widened, not a second one, and B catches its miss.

**B. The judge is fed by the notes.**
- The fault it answers: the auditor's list names the messages and the plan but its promise table has no tie to the
  file, so whether a line exists for a promise was read only when a brief asked (`N/pass/answers.md:67`). When asked,
  that comparison gave the retro its most useful rows (`N/round2/retro/audit.md:11`) and found the coordinator's file
  had no such section (`N/pass/audit.md:35`).
- The form's record: this is D8's strong form, an agent with a closed set of marks and a rule for what each mark makes
  the session do. Every auditor of this run returned findings that stood, 3 of 3 (`N/scorecard.md:7-9`), level 3. That
  the table is built this way from the page alone, with no brief asking, is untested.
- It also turns the retro rule's third reading (`N/retro-rule.md:38-42`) into a standing column, so the next real use
  needs no special question to the auditor.

**C. The owner's "always", by removing two conditions.**
- The owner's word: reflection is useful enough to recommend beyond Create, always (`N/messages.md` item 5). D12
  refused an offer in place of a default because an offer costs the owner a turn (`plugins/entrust/DECISIONS.md:147-150`).
- On Research the auditor's fifth table, each figure recounted, bears on the product itself. The auditor of this
  research-like run found two readings answered with values the rule did not give (`N/pass/audit.md:106`), level 3.
- The mechanism is shown on Create only, in two sessions (`N/pass/direction.md:21`, which cites a record I did not
  open). On a Change it was planned unasked and cut before it ran (`N/result.md:12`).
- The row loses two patches that the wider condition makes idle. Removing beats adding.

**The test, fixed before the next real use, at no added cost.** That use runs to the session's own step 9 with no end
class (`N/pass/direction.md:90-97`). Read from its file and its own auditor's return:
1. Of the plan's parts the auditor marks `done`, how many carry a mark in the file? None of one or more: A's widening
   is removed and D8 gains a case.
2. Does the auditor's second table give each row its line or "no line"? No: B's wording is the defect, not the session.
3. Is any `left open` or `lost` row absent from the report? Yes: the script of section 4 becomes the candidate.
C is not tried by a Change; it lands on the owner's word, as D12 did, or waits for a Research use. I recommend it
lands, labelled untested.

## 3. Cost, and what it still would not catch

**Cost to a use.**
- A: one mark for each part of the plan; no agent, no question.
- B: nothing new runs; the auditor's second table grows by the plan's parts, about ten rows in the real use.
- C: on a Research run with no marked sessions, `answers.md` and one agent on the ordinary model, named in the plan,
  where the user can strike it.
- The three replacements change the text by about 30 characters net: A adds about 30, B about 85, C removes about 80.

**What it would not catch.**
1. **A session cut before step 8 and never continued.** The file on disk is then the only close, and nobody reads it
   until a retro. This is the one real use's case; A makes the file say more, and nothing portable makes a dead
   session report. The owner's bound is no hooks.
2. **A session resumed mid-turn that never opens the file** (`N/live-design.md:117-119`).
3. **A promise the session does not notice it made, on a host that keeps no transcript.** The file is then the
   auditor's only source, and an unwritten promise is invisible.
4. **A fault made and reported while waiting on the user**, before step 8: the fact removed before asking, the gate
   not rerun (`N/round2/retro/audit.md:93-94`). The auditor reaches them only if the session goes on. Whether steps 6
   to 8 would have caught them is unknown (`N/pass/direction.md:205`).
5. **The quality of the delivered text.** The auditor reads the run against the user's words, not the page against
   the request. That is the request reader's, which runs in a retro only.
6. **Repair.** It keeps no file and gets no auditor.
7. **An ask from an earlier run.** Each run opens a new file (`N/pass/direction.md:62-65`).

## 4. The options weighed

| # | Option | Ruling | Why |
|---|---|---|---|
| 1 | Nothing | rejected for A and B, kept for everything else | True for the judge and for its place before the output: step 8 precedes step 9. False for the notes: the file cannot state the plan's open parts, and that gap is in two audits. The harm is recorded, not hypothetical |
| 2 | The auditor on every route | taken for all but Repair (C) | Repair skips step 2, so it has no file and no plan to judge against; its judge is the gate, which turns it into a Change on a listed line (`K/SKILL.md:20`). The ledger records the owner's word that the small route has no close-out (`N/pass/goals.md:125`, its source not opened). An agent on a typo costs more than the typo |
| 3 | The messages file as the auditor's first input | taken as B, not as a new list item | It is already items 1 and 2 of the list. A third item naming the file would be a second owner of the same read. The tie belongs in the table that uses it |
| 4 | The open-lines check as a script | rejected now | (a) It would have listed none of the recorded losses, which were plan parts. (b) After A and B the same lines are marked by an agent whose marks already bind the report; a script beside it is a second check of one fact, a counter in a consumer. (c) The gate's 18 of 19 does not transfer: the gate lists what the session cannot see across a diff, and this would list what the session itself wrote in a file of some thirty lines. (d) It needs a fixed mark in step 2 and a path option, two new facts, and gives `check.mjs` a third purpose; its header says it owns "the mechanical rules its hosts apply" to a skill, and the Claude checker calls the same `main`. **If test 3 fails, its form:** `node "<skill-dir>/scripts/check.mjs" --open <messages file>`, read in `main` before the `--against` branch (`check.mjs:463`), printing each line that starts with `- [ ]` as `OPEN <file>:<line>: <text>` and exiting 1 while any stands, changing nothing; step 2 then names the mark, and the option's sentence is: the agent sets it because the script cannot know where a run keeps its file, and without it nothing can be listed |
| 5 | A separate judge of completion | rejected | Its question is the auditor's first two tables: a second owner. Started before each output it is an agent at every turn's end, and under the Fan-outs rule an agent the plan does not name becomes a question to the owner (E183), against the aim of fewer decisions. At the one recorded wait the session listed everything it left open unprompted (`N/round2/S1/turns/2.answer.txt:15-21`) |
| 6 | json against md | md | The gate's `retired` answers quote the user's words by file and line within five lines (`check.mjs:291-294`, `:401-402`); a json string holds a message on one line and escapes its text, so the quotes stop resolving. The file is appended to "each as it comes", and a cut mid-write leaves json invalid and md whole. The privacy reader marks lines. json's one gain is a parser, and no part of this design parses |
| 7 | What does not reach step 8 | the file, by A; no further line | A cut: only what is on disk survives, so the close is the file's marks. A wait on the user: a sentence asking each such turn to name the open lines is D8's weak form for what the session did unprompted, and "trust the model" leaves it out. An auditor at each wait is option 5's cost. The real use's missing step 8 was the operator's end class (`N/round2/operator-template.md:9`), which the next use drops; rnd has no line to fix for it |
| 8 | The request reader at delivery, to make the judge complete | not weighed for landing | It answers a different question, and the last critic of direction ruled it waits for a complete run (`N/pass/direction.md:98-100`). Named so that "always" is not read as covering it |

## What I could not settle

1. Whether a session marks the plan's parts at all; test 1 decides.
2. Whether an auditor builds the second table from the page alone; both times it was asked by a brief.
3. Whether the owner wants a Research run with no sessions to carry an agent by default, or only on their word; C
   takes "always" as written.
4. The gate's exact output and the body's room in characters: nothing was run.
5. The owner's word behind "the small route has no close-out": taken from the ledger's row, its source not opened.
