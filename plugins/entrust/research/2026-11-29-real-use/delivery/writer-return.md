# Writer's return: the request reader at delivery, and open lines in the last report

Edited only `plugins/entrust/plugin/skills/rnd/SKILL.md`, `plugins/entrust/plugin/skills/rnd/references/reflection.md`
and `plugins/entrust/CHANGELOG.md`. Nothing committed. No agent started.

## Where the reader now starts, and why there

- **At the start of step 8, Reflect, on Create and Change**, before `answers.md` and the auditor
  (`SKILL.md:124-129`). The Agents table's row now runs it on "Create; Change; a retro" (`SKILL.md:62`), so step 2's
  plan names it as a `default` part with its model, as any row does.
- **Why there.** After steps 6 and 7, so it reads the delivery the gate and the dispositions reader have settled,
  not a text that a restore at step 7 would still change. Before `answers.md`, which is written "after the run's last
  change" (`references/reflection.md:23`), so a change the reader causes comes first, with steps 4 and 6 run again as
  "What a mark makes you do" has them run. Before step 9, so each `part`, `not met` and `unknown` row is answered with
  a change or named in the report. Inside step 8, not a new step, so no step number moves: the routes, step 4, step 7,
  `SKILL.md:103`'s "before step 3" and the lens table's "step 8" all stay as they were.
- **One owner for the brief.** The paragraph "The request reader gets" moved out of "A retro" into a section of its
  own, `references/reflection.md:10-19` ("The request reader"), together with the writing of `request.md`, which
  step 8 needs as much as the retro does. It speaks of "the session the request reader reads"; the place that starts
  it names which: step 8 "on this session", the retro's step 3 "on that session" (`references/reflection.md:129`).
  The Agents table, step 8 and the retro link it.
- **Open lines.** Step 9's bullet "what was promised or started and is left open" became "each part of the plan, and
  each thing promised or started outside it, still open: not marked done in step 2's file" (`SKILL.md:136-137`).

## Left as it was, and why

- **The scorecard.** Its list of parts is "the answers, the auditor, each lens" (`references/reflection.md:114`); only
  the retro's step 4 adds the request reader. So at delivery the reader gets no scorecard row. Adding it would be a
  fact the request does not name ("No other fact of rnd changes"), so I left it. It is for the coordinator: one word,
  "the request reader", in that list, and the retro's clause then goes as a duplicate.
- **What happens to the reader's findings at delivery.** Step 8 answers its rows, as the brief asks; its five findings
  reach the report through step 9's "each agent's marks". Nothing new was written for them.
- **Step 7 after a change at step 8.** Step 8 says steps 4 and 6 run again, the wording of "What a mark makes you do";
  step 7 runs by its own row when the rerun gate reports an unread disposition.
- **No request reader has read this change.** The change itself says it should; the coordinator's to start.

## The three checks, after the last edit

```
$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --installed plugins/entrust/plugin
ok    plugins/entrust/plugin/skills/rnd: 8 of 8 rules passed, 4 file(s) read; name 3/64, description 521/1024, body 127/499 lines
exit 0

$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --against <the change's scratch folder>/base --dispositions <the change's scratch folder>/dispositions.md
ok    plugins/entrust/plugin/skills/rnd against <the change's scratch folder>/base: 0 line(s) lost, 8 answered by a disposition
exit 0

$ node scripts/skills.test.mjs
ok    1. name uses lowercase letters, digits and hyphens only (open specification)
ok    2. description plus when_to_use is at most 1,536 characters (Claude Code's listing cuts the rest)
ok    3. SKILL.md's body is under 500 lines (open specification)
ok    4. SKILL.md's body is within 5,000 tokens, which the open specification recommends and Claude Code keeps through a compaction: 20,001 characters as it counts them
ok    5. a linked file links each section after its line 100 from its first 100 lines (Anthropic's guide: a file is previewed)
ok    6. every file SKILL.md reaches is linked from SKILL.md itself (open specification: references one level deep)
ok    7. no backslash in a link target (Anthropic's guide)
ok    8. every relative link opens, its anchor included
ok    9. name is the folder's name, at most 64 characters, with no hyphen at an end or doubled (open specification)
ok    10. description is present and at most 1,024 characters (open specification)
ok    11. every file under the skill's references/ is linked from SKILL.md
ok    12. every relative link stays among the files installed with the skill
78 pages read, 16 skills; 12 of 12 passed
exit 0
```

## Each line the gate listed, with its disposition

Before dispositions the gate listed 8 lines; with `dispositions.md` it reports 0 lost, 8 answered. Each:

| Line in `<base>` | What it held | Disposition: where it stands now |
|---|---|---|
| `SKILL.md:62` | the Agents table's row: request reader, a retro, default, strongest, brief in reflection.md | `moved` to `SKILL.md:62`: "request reader \| Create; Change; a retro \| default \| strongest \| [reflection.md]", the link now to the brief's own section |
| `SKILL.md:124` | step 8's opening: "when the auditor's row holds, write `answers.md` as" | `moved` to `SKILL.md:126`, the same words, now after the request reader |
| `SKILL.md:134` | the report's "what was promised or started and is left open" | `moved` to `SKILL.md:136`: "each part of the plan, and each thing promised or started outside it, still open: not marked done in step 2's file" |
| `references/reflection.md:117` | retro step 3: write `request.md` in this retro's run directory, the user's messages of that session and nothing else, each whole | `moved` to `references/reflection.md:12` ("Write `request.md` in the run directory: the user's messages of the session the request reader reads and nothing else, each whole") and to `:129` ("Start the request reader on that session"). The run directory is the retro's own run's by SKILL.md's Terms |
| `references/reflection.md:118` | in order, mid-turn included; take them from that session's transcript, even where that use's (messages file exists) | `moved` to `references/reflection.md:13`: "each whole and in order, those sent mid-turn included. Take them from that session's transcript, even where its"; "that use's" is "its", that session's |
| `references/reflection.md:119` | messages file exists too; from that file only where there is no transcript; then start the request reader; it and (the auditor never read each other's return) | `moved` to `references/reflection.md:14` ("messages file exists too; from that file only where there is no transcript") and to `:129` ("Start the request reader on that session; it and the auditor never read each other's") |
| `references/reflection.md:125` | the brief's opening: gets `request.md` and what that use delivered, as that use left it, the skill's folder with that (use's change) | `moved` to `references/reflection.md:14`: "The request reader gets `request.md` and what that session delivered, as that session left it: the skill's folder with that session's change in place"; in a retro that session is the use the retro is of |
| `references/reflection.md:126` | use's change in place, or on Research the answer; it opens nothing else of that session; its question | `moved` to `references/reflection.md:15`: "change in place, or on Research the answer. It opens nothing else of that session. Its question: does an agent" |

The brief's other lines (`base/references/reflection.md:127-129`) and the retro's "the auditor never read each other's
return." stand verbatim, so the gate lists none of them. No line was retired.

The dispositions file: `<the change's scratch folder>/dispositions.md`.

## The diff

```diff
diff --git a/plugins/entrust/CHANGELOG.md b/plugins/entrust/CHANGELOG.md
index 16a1056..15f572d 100644
--- a/plugins/entrust/CHANGELOG.md
+++ b/plugins/entrust/CHANGELOG.md
@@ -5,6 +5,15 @@ forensics remain in the repository references and release notes.
 
 ## Unreleased
 
+- rnd's request reader runs at step 8 of a Create or a Change too, before `answers.md`, and each `part`, `not met`
+  and `unknown` row it returns is answered with a change or named in the report; its brief is a section of its own in
+  `references/reflection.md`, which the Agents table, step 8 and the retro link. The last report names each part of
+  the plan, and each thing promised or started outside it, still open in step 2's file. In one real use the full
+  route passed and only the retro's request reader found two `part` rows about the text; in another the last report
+  said nothing was open while two offers were (`research/2026-11-29-real-use/result-2.md`, `result-3.md`,
+  reading 4). A request reader run by hand at the delivery that closed E190 and E195 found `part` rows that were
+  fixed before it landed (`research/2026-11-29-real-use/e190fix/request-reader.md`, `request-reader-2.md`). No
+  session has run on the change.
 - rnd's critic of direction is a row of the lens table, with both its conditions and starts, what it reads and what it
   must not open, so the five lines that start a lens by its row start it too (E190, E195). On the owner's word it is no
   longer evidence and from zero as one lens. No session has run on the change.
diff --git a/plugins/entrust/plugin/skills/rnd/SKILL.md b/plugins/entrust/plugin/skills/rnd/SKILL.md
index 86aa98f..f033324 100644
--- a/plugins/entrust/plugin/skills/rnd/SKILL.md
+++ b/plugins/entrust/plugin/skills/rnd/SKILL.md
@@ -59,7 +59,7 @@ Each is fresh: it wrote none of the work, gets paths and no summary, and never t
 | critic of the rule | the work runs a confirmatory comparison | default | strongest | [research.md](references/research.md#record-before-the-measured-runs) |
 | evaluator, then confirmer | the work runs sessions whose outcomes are marked | default | ordinary | [research.md](references/research.md#assess) |
 | auditor | every route but Repair; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |
-| request reader | a retro | default | strongest | [reflection.md](references/reflection.md#a-retro) |
+| request reader | Create; Change; a retro | default | strongest | [reflection.md](references/reflection.md#the-request-reader) |
 | privacy reader | a file of the run directory, or a passage attributed to the user, is to enter the repository or leave the machine | default | strongest | [reflection.md](references/reflection.md#the-record) |
 | a lens | its row in [reflection.md](references/reflection.md#lenses) holds | offer | strongest | [reflection.md](references/reflection.md#lenses) |
 
@@ -121,9 +121,11 @@ else the user's.
    line stand at the place its disposition names, or do the user's quoted words ask for that very line to go? It
    marks each disposition `holds` or `does not hold`. Restore each `does not hold`, or put it to the user as a
    question. Rerun step 6; it, not a second reader, checks what you restored.
-8. **Reflect**: when the auditor's row holds, write `answers.md` as
-   [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens the user
-   accepted whose row starts it at step 8; then add the run's rows to
+8. **Reflect**: when the request reader's row holds, start it on this session as
+   [its brief](references/reflection.md#the-request-reader) says, and answer each `part`, `not met` and `unknown`
+   row with a change, after which steps 4 and 6 run again, or name it in the report. Then, when the auditor's row
+   holds, write `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor;
+   start each lens the user accepted whose row starts it at step 8; then add the run's rows to
    [the scorecard](references/reflection.md#the-scorecard).
 9. **Report**:
    - for Research, the answer and the evidence it rests on;
@@ -131,6 +133,7 @@ else the user's.
    - what was checked, and how it came out;
    - each agent's marks, or why it did not run;
    - objections still open;
-   - what was promised or started and is left open;
+   - each part of the plan, and each thing promised or started outside it, still open: not marked done in step 2's
+     file;
    - what did not run;
    - on Create and Change, that [a retro](references/reflection.md#a-retro) on this session can follow.
diff --git a/plugins/entrust/plugin/skills/rnd/references/reflection.md b/plugins/entrust/plugin/skills/rnd/references/reflection.md
index 50d0b65..3326299 100644
--- a/plugins/entrust/plugin/skills/rnd/references/reflection.md
+++ b/plugins/entrust/plugin/skills/rnd/references/reflection.md
@@ -3,8 +3,20 @@
 Reflection looks back over a run for what the run itself could not see. You answer the questions; fresh agents read
 the rest.
 
-[The answers](#the-answers), [the auditor](#the-auditor), [what a mark makes you do](#what-a-mark-makes-you-do),
-[lenses](#lenses), [the scorecard](#the-scorecard), [a retro](#a-retro), [the record](#the-record).
+[The request reader](#the-request-reader), [the answers](#the-answers), [the auditor](#the-auditor),
+[what a mark makes you do](#what-a-mark-makes-you-do), [lenses](#lenses), [the scorecard](#the-scorecard),
+[a retro](#a-retro), [the record](#the-record).
+
+## The request reader
+
+Write `request.md` in the run directory: the user's messages of the session the request reader reads and nothing
+else, each whole and in order, those sent mid-turn included. Take them from that session's transcript, even where its
+messages file exists too; from that file only where there is no transcript. The request reader gets `request.md` and
+what that session delivered, as that session left it: the skill's folder with that session's change in place, or on
+Research the answer. It opens nothing else of that session. Its question: does an agent that follows what was
+delivered do what the user asked? It returns one table, a row for each thing the user's words ask of the result,
+quoted: `met`, `part`, `not met` or `unknown`, with the place that shows it, or "nowhere". Then at most five findings,
+ranked by what each costs the user. It returns no verdict.
 
 ## The answers
 
@@ -114,20 +126,12 @@ When the user asks for one after a use of rnd:
    transcript, the whole run directory and the diff, then that session's `answers.md` where one exists, which it marks
    as its last table does. It gets no `answers.md` from this retro.
 2. The evidence lens is offered when that use ran sessions.
-3. Write `request.md` in this retro's run directory: the user's messages of that session and nothing else, each whole
-   and in order, those sent mid-turn included. Take them from that session's transcript, even where that use's
-   messages file exists too; from that file only where there is no transcript. Then start the request reader; it and
-   the auditor never read each other's return.
+3. Start [the request reader](#the-request-reader) on that session; it and the auditor never read each other's
+   return.
 4. Every `part` and `not met` of the request reader goes into the report as it wrote it, first those on an
    instruction the auditor marks `covered`. Then add a row for each agent to [the scorecard](#the-scorecard); there
    the request reader is a part, as the auditor is.
 
-The request reader gets `request.md` and what that use delivered, as that use left it: the skill's folder with that
-use's change in place, or on Research the answer. It opens nothing else of that session. Its question: does an agent
-that follows what was delivered do what the user asked? It returns one table, a row for each thing the user's words
-ask of the result, quoted: `met`, `part`, `not met` or `unknown`, with the place that shows it, or "nowhere". Then at
-most five findings, ranked by what each costs the user. It returns no verdict.
-
 What they return is the observation of a Change to rnd.
 
 ## The record
```

## Fix pass

On eb179e5, answering the request reader at delivery (`request-reader.md`): its row 11 `part` and its findings 1 to 4,
by the coordinator's five items. Same three files; nothing committed.

| Item | What changed | Where |
|---|---|---|
| 1. Row 11: open lines on every route | The base's "what was promised or started and is left open" is back, word for word, for every route; after it, "where step 2's file exists, each part of the plan and each thing promised or started outside it that the file does not mark done" | `SKILL.md:137-138` |
| 2. Findings and the route's checks | Step 8 opens each finding the reader returns at its place, and answers each that stands, and each `part`, `not met` and `unknown` row, with a change or a line of the report. After a change, "steps 4 and 6 run again where the route takes them", the wording of "What a mark makes you do", so a new skill's Create, which has no step 6, runs step 4 alone | `SKILL.md:124-127` |
| 3. No reading of each other's return | "it and the auditor never read each other's return" is now in the reader's section, its one owner. The retro's step 3 is now "Start the request reader on that session." The rule reaches the retro through the link | `references/reflection.md:17-18`, `:131` |
| 4. The scorecard | Its parts are "the answers, the request reader, the auditor, each lens" | `references/reflection.md:116-117` |
| 5. The brief at delivery and in a retro | At step 8 `request.md` comes from this session's messages file, the one step 2 keeps; in a retro it still comes from that session's transcript, and from its file only where there is no transcript. The reader gets the delivery "at step 8 as it stands and in a retro as that session left it" | `references/reflection.md:12-17` |

The CHANGELOG line now names the findings, the rule against reading each other's return, the scorecard row, and the
report's base line kept for every route.

**Open, for the coordinator:**
- **The auditor reads this session's transcript** (`references/reflection.md:46`). At delivery the reader runs first,
  so its return is in that transcript, and the new rule says the auditor never reads it. Two places now disagree at
  delivery. In a retro they do not: there the auditor reads that session's transcript, not the retro's. I have not
  settled this, because any fix would be a new fact.
- **Retro step 4 still says** "there the request reader is a part, as the auditor is" (`references/reflection.md:133-134`).
  The scorecard now says the same. If I drop the clause, its line ends on "there", no quote can carry that word, and
  the gate fails. So the clause stays as a restatement that links its owner.
- **Item 5, as I read it:** the reader still gets only `request.md`, which holds the user's messages alone, never the
  messages file with its plan. At step 8 the messages file is where `request.md` comes from.
- **Reader finding 5, E196's addresses:** `plugins/entrust/ISSUES.md:16` and `:18` cite `rnd/references/reflection.md:65`
  and `:80`. Those lines are now `:79` and `:94`. ISSUES.md is outside the three files, so it is not touched.
- **Row 2's `unknown`**, the owner's message 14, is the leave to land this change, not a line of rnd. It was not
  written into the skill.

### Each line the gate listed, with its disposition

Against the same base, the gate now lists 9 lines. With the updated `dispositions.md` it reports 0 lost and 9 answered.

| Line in `<base>` | Disposition: where it stands now |
|---|---|
| `SKILL.md:62` | `moved` to `SKILL.md:62`, the row with "Create; Change; a retro" and the link to the brief's section |
| `SKILL.md:124` | `moved` to `SKILL.md:127`: "when the auditor's row holds, write `answers.md` as" |
| `SKILL.md:134` | `moved` to `SKILL.md:137`: "what was promised or started and is left open". The words stand, and only the line's end changed |
| `references/reflection.md:102` | `moved` to `references/reflection.md:116`: the scorecard's parts, with the request reader among them |
| `references/reflection.md:117` | `moved` to `:12`, "Write `request.md` in the run directory: the user's messages of the session the request reader reads and nothing else, each whole", and to `:131`, "Start the request reader on that session" |
| `references/reflection.md:118` | `moved` to `:13`, "each whole and in order, those sent mid-turn included", and to `:14`, "In a retro, take them from that session's transcript, even where its messages file exists too" |
| `references/reflection.md:119` | `moved` to `:15`, "its messages file exists too; from that file only where there is no transcript", and to `:131`, "Start the request reader on that session". Its last words, "it and", begin the rule that base `:120` ends, and that rule stands whole at `:17-18` |
| `references/reflection.md:125` | `moved` to `:15`: "The request reader gets `request.md` and what that session delivered, at step 8 as it stands and in a retro as that session left it: the skill's folder with that session's change in place" |
| `references/reflection.md:126` | `moved` to `:17`: "change in place, or on Research the answer. It opens nothing else of that session, and it and the auditor never read each other's return. Its question: does an agent" |

No line was retired. Base `:120`, "the auditor never read each other's return.", stands word for word at `:17-18`.

### The three checks, after the last edit

```
$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --installed plugins/entrust/plugin
ok    plugins/entrust/plugin/skills/rnd: 8 of 8 rules passed, 4 file(s) read; name 3/64, description 521/1024, body 128/499 lines
exit 0

$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --against <the change's scratch folder>/base --dispositions <the change's scratch folder>/dispositions.md
ok    plugins/entrust/plugin/skills/rnd against <the change's scratch folder>/base: 0 line(s) lost, 9 answered by a disposition
exit 0

$ node scripts/skills.test.mjs
ok    1. name uses lowercase letters, digits and hyphens only (open specification)
ok    2. description plus when_to_use is at most 1,536 characters (Claude Code's listing cuts the rest)
ok    3. SKILL.md's body is under 500 lines (open specification)
ok    4. SKILL.md's body is within 5,000 tokens, which the open specification recommends and Claude Code keeps through a compaction: 20,001 characters as it counts them
ok    5. a linked file links each section after its line 100 from its first 100 lines (Anthropic's guide: a file is previewed)
ok    6. every file SKILL.md reaches is linked from SKILL.md itself (open specification: references one level deep)
ok    7. no backslash in a link target (Anthropic's guide)
ok    8. every relative link opens, its anchor included
ok    9. name is the folder's name, at most 64 characters, with no hyphen at an end or doubled (open specification)
ok    10. description is present and at most 1,024 characters (open specification)
ok    11. every file under the skill's references/ is linked from SKILL.md
ok    12. every relative link stays among the files installed with the skill
78 pages read, 16 skills; 12 of 12 passed
exit 0
```

### The diff of this pass, against eb179e5

```diff
diff --git a/plugins/entrust/CHANGELOG.md b/plugins/entrust/CHANGELOG.md
index 15f572d..6972e7f 100644
--- a/plugins/entrust/CHANGELOG.md
+++ b/plugins/entrust/CHANGELOG.md
@@ -5,15 +5,17 @@ forensics remain in the repository references and release notes.
 
 ## Unreleased
 
-- rnd's request reader runs at step 8 of a Create or a Change too, before `answers.md`, and each `part`, `not met`
-  and `unknown` row it returns is answered with a change or named in the report; its brief is a section of its own in
-  `references/reflection.md`, which the Agents table, step 8 and the retro link. The last report names each part of
-  the plan, and each thing promised or started outside it, still open in step 2's file. In one real use the full
-  route passed and only the retro's request reader found two `part` rows about the text; in another the last report
-  said nothing was open while two offers were (`research/2026-11-29-real-use/result-2.md`, `result-3.md`,
-  reading 4). A request reader run by hand at the delivery that closed E190 and E195 found `part` rows that were
-  fixed before it landed (`research/2026-11-29-real-use/e190fix/request-reader.md`, `request-reader-2.md`). No
-  session has run on the change.
+- rnd's request reader runs at step 8 of a Create or a Change too, before `answers.md`, on the session's messages file
+  and the delivery as it stands, and each finding that stands and each `part`, `not met` and `unknown` row it returns
+  is answered with a change or named in the report. Its brief is a section of its own in `references/reflection.md`,
+  which the Agents table, step 8 and the retro link; it says that the reader and the auditor never read each other's
+  return, and the scorecard counts the reader as a part wherever it runs. Beside what was promised or started and is
+  left open, the last report names each part of the plan, and each thing promised or started outside it, that step 2's
+  file, where it exists, does not mark done. In one real use the full route passed and only the retro's request reader
+  found two `part` rows about the text; in another the last report said nothing was open while two offers were
+  (`research/2026-11-29-real-use/result-2.md`, `result-3.md`, reading 4). A request reader run by hand at the delivery
+  that closed E190 and E195 found `part` rows that were fixed before it landed
+  (`research/2026-11-29-real-use/e190fix/request-reader.md`, `request-reader-2.md`). No session has run on the change.
 - rnd's critic of direction is a row of the lens table, with both its conditions and starts, what it reads and what it
   must not open, so the five lines that start a lens by its row start it too (E190, E195). On the owner's word it is no
   longer evidence and from zero as one lens. No session has run on the change.
diff --git a/plugins/entrust/plugin/skills/rnd/SKILL.md b/plugins/entrust/plugin/skills/rnd/SKILL.md
index f033324..41e3750 100644
--- a/plugins/entrust/plugin/skills/rnd/SKILL.md
+++ b/plugins/entrust/plugin/skills/rnd/SKILL.md
@@ -122,10 +122,11 @@ else the user's.
    marks each disposition `holds` or `does not hold`. Restore each `does not hold`, or put it to the user as a
    question. Rerun step 6; it, not a second reader, checks what you restored.
 8. **Reflect**: when the request reader's row holds, start it on this session as
-   [its brief](references/reflection.md#the-request-reader) says, and answer each `part`, `not met` and `unknown`
-   row with a change, after which steps 4 and 6 run again, or name it in the report. Then, when the auditor's row
-   holds, write `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor;
-   start each lens the user accepted whose row starts it at step 8; then add the run's rows to
+   [its brief](references/reflection.md#the-request-reader) says. Open each finding it returns at its place, and
+   answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6
+   run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write
+   `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens
+   the user accepted whose row starts it at step 8; then add the run's rows to
    [the scorecard](references/reflection.md#the-scorecard).
 9. **Report**:
    - for Research, the answer and the evidence it rests on;
@@ -133,7 +134,7 @@ else the user's.
    - what was checked, and how it came out;
    - each agent's marks, or why it did not run;
    - objections still open;
-   - each part of the plan, and each thing promised or started outside it, still open: not marked done in step 2's
-     file;
+   - what was promised or started and is left open, and, where step 2's file exists, each part of the plan and each
+     thing promised or started outside it that the file does not mark done;
    - what did not run;
    - on Create and Change, that [a retro](references/reflection.md#a-retro) on this session can follow.
diff --git a/plugins/entrust/plugin/skills/rnd/references/reflection.md b/plugins/entrust/plugin/skills/rnd/references/reflection.md
index 3326299..30390df 100644
--- a/plugins/entrust/plugin/skills/rnd/references/reflection.md
+++ b/plugins/entrust/plugin/skills/rnd/references/reflection.md
@@ -10,13 +10,15 @@ the rest.
 ## The request reader
 
 Write `request.md` in the run directory: the user's messages of the session the request reader reads and nothing
-else, each whole and in order, those sent mid-turn included. Take them from that session's transcript, even where its
-messages file exists too; from that file only where there is no transcript. The request reader gets `request.md` and
-what that session delivered, as that session left it: the skill's folder with that session's change in place, or on
-Research the answer. It opens nothing else of that session. Its question: does an agent that follows what was
-delivered do what the user asked? It returns one table, a row for each thing the user's words ask of the result,
-quoted: `met`, `part`, `not met` or `unknown`, with the place that shows it, or "nowhere". Then at most five findings,
-ranked by what each costs the user. It returns no verdict.
+else, each whole and in order, those sent mid-turn included. At step 8, take them from this session's messages file,
+the one [step 2](../SKILL.md#take-the-steps) keeps. In a retro, take them from that session's transcript, even where
+its messages file exists too; from that file only where there is no transcript. The request reader gets `request.md`
+and what that session delivered, at step 8 as it stands and in a retro as that session left it: the skill's folder
+with that session's change in place, or on Research the answer. It opens nothing else of that session, and it and
+the auditor never read each other's return. Its question: does an agent that follows what was delivered do what the
+user asked? It returns one table, a row for each thing the user's words ask of the result, quoted: `met`, `part`,
+`not met` or `unknown`, with the place that shows it, or "nowhere". Then at most five findings, ranked by what each
+costs the user. It returns no verdict.
 
 ## The answers
 
@@ -111,8 +113,8 @@ Change's check.
 
 ## The scorecard
 
-After acting on the marks, add one row for each part that ran (the answers, the auditor, each lens) to
-`scorecard.md` in the run directory:
+After acting on the marks, add one row for each part that ran (the answers, the request reader, the auditor, each
+lens) to `scorecard.md` in the run directory:
 
 `part | model | what it offered | what stood or was taken | what only this part found | outcome for the part: adopt, adjust or drop`
 
@@ -126,8 +128,7 @@ When the user asks for one after a use of rnd:
    transcript, the whole run directory and the diff, then that session's `answers.md` where one exists, which it marks
    as its last table does. It gets no `answers.md` from this retro.
 2. The evidence lens is offered when that use ran sessions.
-3. Start [the request reader](#the-request-reader) on that session; it and the auditor never read each other's
-   return.
+3. Start [the request reader](#the-request-reader) on that session.
 4. Every `part` and `not met` of the request reader goes into the report as it wrote it, first those on an
    instruction the auditor marks `covered`. Then add a row for each agent to [the scorecard](#the-scorecard); there
    the request reader is a part, as the auditor is.
```

### The conflict settled: the rule that can hold

As the coordinator instructed, the rule of the reader's section now reads (`references/reflection.md:17-19`): "Neither
its brief nor the auditor's names or hands it the other's return; the auditor marks anything of the reader's return it
meets in the transcript as the reader's, not its own finding." It replaces "it and the auditor never read each
other's return". At delivery the auditor's list holds this session's transcript (`references/reflection.md:46`), and
the reader's return is in it, so the old rule could not hold. Nothing else in rnd changed.

The CHANGELOG's line on the rule said "never read each other's return", which is now false. It was changed to match,
and nothing else in the CHANGELOG changed.

The gate now lists 10 lines. The new one is base `references/reflection.md:120`, "the auditor never read each other's
return.". It is `moved` to `:17`, the reworded rule, with a note in `dispositions.md` that the wording follows the
coordinator's instruction. Base `:126` now takes two `moved` lines, `:17` and `:19`, because the new sentence stands
between its parts. The other 8 lines are answered as in the table above.

### The three checks, after this last edit

```
$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --installed plugins/entrust/plugin
ok    plugins/entrust/plugin/skills/rnd: 8 of 8 rules passed, 4 file(s) read; name 3/64, description 521/1024, body 128/499 lines
exit 0

$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --against <the change's scratch folder>/base --dispositions <the change's scratch folder>/dispositions.md
ok    plugins/entrust/plugin/skills/rnd against <the change's scratch folder>/base: 0 line(s) lost, 10 answered by a disposition
exit 0

$ node scripts/skills.test.mjs
ok    1. name uses lowercase letters, digits and hyphens only (open specification)
ok    2. description plus when_to_use is at most 1,536 characters (Claude Code's listing cuts the rest)
ok    3. SKILL.md's body is under 500 lines (open specification)
ok    4. SKILL.md's body is within 5,000 tokens, which the open specification recommends and Claude Code keeps through a compaction: 20,001 characters as it counts them
ok    5. a linked file links each section after its line 100 from its first 100 lines (Anthropic's guide: a file is previewed)
ok    6. every file SKILL.md reaches is linked from SKILL.md itself (open specification: references one level deep)
ok    7. no backslash in a link target (Anthropic's guide)
ok    8. every relative link opens, its anchor included
ok    9. name is the folder's name, at most 64 characters, with no hyphen at an end or doubled (open specification)
ok    10. description is present and at most 1,024 characters (open specification)
ok    11. every file under the skill's references/ is linked from SKILL.md
ok    12. every relative link stays among the files installed with the skill
78 pages read, 16 skills; 12 of 12 passed
exit 0
```

### The diff, against eb179e5, after this last edit

```diff
diff --git a/plugins/entrust/CHANGELOG.md b/plugins/entrust/CHANGELOG.md
index 15f572d..e806c91 100644
--- a/plugins/entrust/CHANGELOG.md
+++ b/plugins/entrust/CHANGELOG.md
@@ -5,15 +5,18 @@ forensics remain in the repository references and release notes.
 
 ## Unreleased
 
-- rnd's request reader runs at step 8 of a Create or a Change too, before `answers.md`, and each `part`, `not met`
-  and `unknown` row it returns is answered with a change or named in the report; its brief is a section of its own in
-  `references/reflection.md`, which the Agents table, step 8 and the retro link. The last report names each part of
-  the plan, and each thing promised or started outside it, still open in step 2's file. In one real use the full
-  route passed and only the retro's request reader found two `part` rows about the text; in another the last report
-  said nothing was open while two offers were (`research/2026-11-29-real-use/result-2.md`, `result-3.md`,
-  reading 4). A request reader run by hand at the delivery that closed E190 and E195 found `part` rows that were
-  fixed before it landed (`research/2026-11-29-real-use/e190fix/request-reader.md`, `request-reader-2.md`). No
-  session has run on the change.
+- rnd's request reader runs at step 8 of a Create or a Change too, before `answers.md`, on the session's messages file
+  and the delivery as it stands, and each finding that stands and each `part`, `not met` and `unknown` row it returns
+  is answered with a change or named in the report. Its brief is a section of its own in `references/reflection.md`,
+  which the Agents table, step 8 and the retro link. There neither the reader's brief nor the auditor's hands it the
+  other's return, and the auditor marks what it meets of the reader's return in the transcript as the reader's. The
+  scorecard counts the reader as a part wherever it runs. Beside what was promised or started and is
+  left open, the last report names each part of the plan, and each thing promised or started outside it, that step 2's
+  file, where it exists, does not mark done. In one real use the full route passed and only the retro's request reader
+  found two `part` rows about the text; in another the last report said nothing was open while two offers were
+  (`research/2026-11-29-real-use/result-2.md`, `result-3.md`, reading 4). A request reader run by hand at the delivery
+  that closed E190 and E195 found `part` rows that were fixed before it landed
+  (`research/2026-11-29-real-use/e190fix/request-reader.md`, `request-reader-2.md`). No session has run on the change.
 - rnd's critic of direction is a row of the lens table, with both its conditions and starts, what it reads and what it
   must not open, so the five lines that start a lens by its row start it too (E190, E195). On the owner's word it is no
   longer evidence and from zero as one lens. No session has run on the change.
diff --git a/plugins/entrust/ISSUES.md b/plugins/entrust/ISSUES.md
index 01e46bf..4a744cd 100644
--- a/plugins/entrust/ISSUES.md
+++ b/plugins/entrust/ISSUES.md
@@ -13,9 +13,9 @@ before it. A file name that several skills hold (`driver.mjs`, `agent-run.mjs`)
 ## E196. rnd's plan names a lens whose condition can come to hold, and the critic of direction's second start is offered after a round
 
 **Evidence, level 2: two fresh readers.** The plan names each lens "whose condition holds or can come to hold"
-(`rnd/SKILL.md:92`; `rnd/references/reflection.md:65`). On work that runs rounds, the critic of direction's second
+(`rnd/SKILL.md:92`; `rnd/references/reflection.md:80`). On work that runs rounds, the critic of direction's second
 condition can come to hold, so the step-2 plan names it. Its row says the plan offers it after that round
-(`rnd/references/reflection.md:80`), as the paragraph before it did. The plan is shown once, at step 2, and a round
+(`rnd/references/reflection.md:95`), as the paragraph before it did. The plan is shown once, at step 2, and a round
 ends after step 3 has begun, so which plan offers it then is left to the reader. Two request readers at the delivery
 that closed E190 and E195 found this, and the first marked the base as holding it already
 (`research/2026-11-29-real-use/e190fix/request-reader.md`, finding 4; `request-reader-2.md`, finding 3).
diff --git a/plugins/entrust/plugin/skills/rnd/SKILL.md b/plugins/entrust/plugin/skills/rnd/SKILL.md
index f033324..41e3750 100644
--- a/plugins/entrust/plugin/skills/rnd/SKILL.md
+++ b/plugins/entrust/plugin/skills/rnd/SKILL.md
@@ -122,10 +122,11 @@ else the user's.
    marks each disposition `holds` or `does not hold`. Restore each `does not hold`, or put it to the user as a
    question. Rerun step 6; it, not a second reader, checks what you restored.
 8. **Reflect**: when the request reader's row holds, start it on this session as
-   [its brief](references/reflection.md#the-request-reader) says, and answer each `part`, `not met` and `unknown`
-   row with a change, after which steps 4 and 6 run again, or name it in the report. Then, when the auditor's row
-   holds, write `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor;
-   start each lens the user accepted whose row starts it at step 8; then add the run's rows to
+   [its brief](references/reflection.md#the-request-reader) says. Open each finding it returns at its place, and
+   answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6
+   run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write
+   `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens
+   the user accepted whose row starts it at step 8; then add the run's rows to
    [the scorecard](references/reflection.md#the-scorecard).
 9. **Report**:
    - for Research, the answer and the evidence it rests on;
@@ -133,7 +134,7 @@ else the user's.
    - what was checked, and how it came out;
    - each agent's marks, or why it did not run;
    - objections still open;
-   - each part of the plan, and each thing promised or started outside it, still open: not marked done in step 2's
-     file;
+   - what was promised or started and is left open, and, where step 2's file exists, each part of the plan and each
+     thing promised or started outside it that the file does not mark done;
    - what did not run;
    - on Create and Change, that [a retro](references/reflection.md#a-retro) on this session can follow.
diff --git a/plugins/entrust/plugin/skills/rnd/references/reflection.md b/plugins/entrust/plugin/skills/rnd/references/reflection.md
index 3326299..35bdef4 100644
--- a/plugins/entrust/plugin/skills/rnd/references/reflection.md
+++ b/plugins/entrust/plugin/skills/rnd/references/reflection.md
@@ -10,10 +10,13 @@ the rest.
 ## The request reader
 
 Write `request.md` in the run directory: the user's messages of the session the request reader reads and nothing
-else, each whole and in order, those sent mid-turn included. Take them from that session's transcript, even where its
-messages file exists too; from that file only where there is no transcript. The request reader gets `request.md` and
-what that session delivered, as that session left it: the skill's folder with that session's change in place, or on
-Research the answer. It opens nothing else of that session. Its question: does an agent that follows what was
+else, each whole and in order, those sent mid-turn included. At step 8, take them from this session's messages file,
+the one [step 2](../SKILL.md#take-the-steps) keeps. In a retro, take them from that session's transcript, even where
+its messages file exists too; from that file only where there is no transcript. The request reader gets `request.md`
+and what that session delivered, at step 8 as it stands and in a retro as that session left it: the skill's folder
+with that session's change in place, or on Research the answer. It opens nothing else of that session. Neither its
+brief nor the auditor's names or hands it the other's return; the auditor marks anything of the reader's return it
+meets in the transcript as the reader's, not its own finding. Its question: does an agent that follows what was
 delivered do what the user asked? It returns one table, a row for each thing the user's words ask of the result,
 quoted: `met`, `part`, `not met` or `unknown`, with the place that shows it, or "nowhere". Then at most five findings,
 ranked by what each costs the user. It returns no verdict.
@@ -111,8 +114,8 @@ Change's check.
 
 ## The scorecard
 
-After acting on the marks, add one row for each part that ran (the answers, the auditor, each lens) to
-`scorecard.md` in the run directory:
+After acting on the marks, add one row for each part that ran (the answers, the request reader, the auditor, each
+lens) to `scorecard.md` in the run directory:
 
 `part | model | what it offered | what stood or was taken | what only this part found | outcome for the part: adopt, adjust or drop`
 
@@ -126,8 +129,7 @@ When the user asks for one after a use of rnd:
    transcript, the whole run directory and the diff, then that session's `answers.md` where one exists, which it marks
    as its last table does. It gets no `answers.md` from this retro.
 2. The evidence lens is offered when that use ran sessions.
-3. Start [the request reader](#the-request-reader) on that session; it and the auditor never read each other's
-   return.
+3. Start [the request reader](#the-request-reader) on that session.
 4. Every `part` and `not met` of the request reader goes into the report as it wrote it, first those on an
    instruction the auditor marks `covered`. Then add a row for each agent to [the scorecard](#the-scorecard); there
    the request reader is a part, as the auditor is.
```

The diff above runs against eb179e5. While I was working, the coordinator committed ee4a1e8, which holds this pass and
the reworded rule, and 29f03bc, which repoints E196 in `plugins/entrust/ISSUES.md`; that ISSUES.md change is the
coordinator's, not mine. The only change not committed is the CHANGELOG clause on the rule (`git diff` against HEAD:
`plugins/entrust/CHANGELOG.md`, 3 lines in, 2 out).

### Last pass: each agent's own duty, and the retro's rule kept

On 16e5e08, answering the second request reader's rows 7 and 10 and its findings 1 and 5 (`request-reader-2.md`).
Only these lines changed:

- **The reader's section** now keeps only the reader's part: "It opens nothing else of that session, and its brief
  neither names nor hands it the auditor's return" (`references/reflection.md:17-18`). It no longer speaks to three
  agents at once, and "Its question" now follows a sentence about the reader.
- **The auditor's section**, its own brief, now carries the auditor's duty (`references/reflection.md:50-51`): "At
  step 8 its brief neither names nor hands it the request reader's return, and it marks anything of that return it
  meets in the transcript or the run directory as the reader's, not its own finding."
- **In a retro the base's fact stands as it was.** The retro's step 3 again reads "Start the request reader on that
  session; it and the auditor never read each other's return" (`references/reflection.md:134-135`). The new rule holds
  at step 8 only.
- **The CHANGELOG line** now says this: at step 8 neither brief hands an agent the other's return, and the auditor's
  own section has it mark what it meets as the reader's; in a retro the two still never read each other's return.

**Gate.** Base `references/reflection.md:120` stands word for word again, so the gate no longer lists it and its
disposition is gone. The gate lists 9 lines, and each is answered as in the fix pass's table, with these places now:
- `:126` is `moved` to `:17` and `:18`;
- `:117` and `:119`'s start of the reader are `moved` to `:134`, and `:119`'s quote runs on to "it and the auditor
  never read each other's";
- `:102` is `moved` to `:119`, the scorecard, which moved down two lines.

Nothing is committed. The working tree differs from 16e5e08 in `references/reflection.md` and `plugins/entrust/CHANGELOG.md`.

### The three checks, after this last edit

```
$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --installed plugins/entrust/plugin
ok    plugins/entrust/plugin/skills/rnd: 8 of 8 rules passed, 4 file(s) read; name 3/64, description 521/1024, body 128/499 lines
exit 0

$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --against <the change's scratch folder>/base --dispositions <the change's scratch folder>/dispositions.md
ok    plugins/entrust/plugin/skills/rnd against <the change's scratch folder>/base: 0 line(s) lost, 9 answered by a disposition
exit 0

$ node scripts/skills.test.mjs
ok    1. name uses lowercase letters, digits and hyphens only (open specification)
ok    2. description plus when_to_use is at most 1,536 characters (Claude Code's listing cuts the rest)
ok    3. SKILL.md's body is under 500 lines (open specification)
ok    4. SKILL.md's body is within 5,000 tokens, which the open specification recommends and Claude Code keeps through a compaction: 20,001 characters as it counts them
ok    5. a linked file links each section after its line 100 from its first 100 lines (Anthropic's guide: a file is previewed)
ok    6. every file SKILL.md reaches is linked from SKILL.md itself (open specification: references one level deep)
ok    7. no backslash in a link target (Anthropic's guide)
ok    8. every relative link opens, its anchor included
ok    9. name is the folder's name, at most 64 characters, with no hyphen at an end or doubled (open specification)
ok    10. description is present and at most 1,024 characters (open specification)
ok    11. every file under the skill's references/ is linked from SKILL.md
ok    12. every relative link stays among the files installed with the skill
78 pages read, 16 skills; 12 of 12 passed
exit 0
```

### The diff, against 16e5e08

```diff
diff --git a/plugins/entrust/CHANGELOG.md b/plugins/entrust/CHANGELOG.md
index e806c91..bb400c6 100644
--- a/plugins/entrust/CHANGELOG.md
+++ b/plugins/entrust/CHANGELOG.md
@@ -8,9 +8,10 @@ forensics remain in the repository references and release notes.
 - rnd's request reader runs at step 8 of a Create or a Change too, before `answers.md`, on the session's messages file
   and the delivery as it stands, and each finding that stands and each `part`, `not met` and `unknown` row it returns
   is answered with a change or named in the report. Its brief is a section of its own in `references/reflection.md`,
-  which the Agents table, step 8 and the retro link. There neither the reader's brief nor the auditor's hands it the
-  other's return, and the auditor marks what it meets of the reader's return in the transcript as the reader's. The
-  scorecard counts the reader as a part wherever it runs. Beside what was promised or started and is
+  which the Agents table, step 8 and the retro link. At step 8 neither the reader's brief nor the auditor's hands it
+  the other's return, and the auditor's own section has it mark what it meets of the reader's return in the transcript
+  or the run directory as the reader's; in a retro the two still never read each other's return. The scorecard counts
+  the reader as a part wherever it runs. Beside what was promised or started and is
   left open, the last report names each part of the plan, and each thing promised or started outside it, that step 2's
   file, where it exists, does not mark done. In one real use the full route passed and only the retro's request reader
   found two `part` rows about the text; in another the last report said nothing was open while two offers were
diff --git a/plugins/entrust/plugin/skills/rnd/references/reflection.md b/plugins/entrust/plugin/skills/rnd/references/reflection.md
index 35bdef4..43cc935 100644
--- a/plugins/entrust/plugin/skills/rnd/references/reflection.md
+++ b/plugins/entrust/plugin/skills/rnd/references/reflection.md
@@ -14,12 +14,11 @@ else, each whole and in order, those sent mid-turn included. At step 8, take the
 the one [step 2](../SKILL.md#take-the-steps) keeps. In a retro, take them from that session's transcript, even where
 its messages file exists too; from that file only where there is no transcript. The request reader gets `request.md`
 and what that session delivered, at step 8 as it stands and in a retro as that session left it: the skill's folder
-with that session's change in place, or on Research the answer. It opens nothing else of that session. Neither its
-brief nor the auditor's names or hands it the other's return; the auditor marks anything of the reader's return it
-meets in the transcript as the reader's, not its own finding. Its question: does an agent that follows what was
-delivered do what the user asked? It returns one table, a row for each thing the user's words ask of the result,
-quoted: `met`, `part`, `not met` or `unknown`, with the place that shows it, or "nowhere". Then at most five findings,
-ranked by what each costs the user. It returns no verdict.
+with that session's change in place, or on Research the answer. It opens nothing else of that session, and its brief
+neither names nor hands it the auditor's return. Its question: does an agent that follows what was delivered do what
+the user asked? It returns one table, a row for each thing the user's words ask of the result, quoted: `met`, `part`,
+`not met` or `unknown`, with the place that shows it, or "nowhere". Then at most five findings, ranked by what each
+costs the user. It returns no verdict.
 
 ## The answers
 
@@ -48,6 +47,9 @@ It reads, in this order:
 4. the run directory and the diff of every file the run created or changed;
 5. `answers.md`, after its other tables are written.
 
+At step 8 its brief neither names nor hands it [the request reader](#the-request-reader)'s return, and it marks
+anything of that return it meets in the transcript or the run directory as the reader's, not its own finding.
+
 Its question: where did the run leave the user's words, its plan, its promises, or the rules it worked under? It
 returns tables, each row with a mark and a place:
 
@@ -129,7 +131,8 @@ When the user asks for one after a use of rnd:
    transcript, the whole run directory and the diff, then that session's `answers.md` where one exists, which it marks
    as its last table does. It gets no `answers.md` from this retro.
 2. The evidence lens is offered when that use ran sessions.
-3. Start [the request reader](#the-request-reader) on that session.
+3. Start [the request reader](#the-request-reader) on that session; it and the auditor never read each other's
+   return.
 4. Every `part` and `not met` of the request reader goes into the report as it wrote it, first those on an
    instruction the auditor marks `covered`. Then add a row for each agent to [the scorecard](#the-scorecard); there
    the request reader is a part, as the auditor is.
```
