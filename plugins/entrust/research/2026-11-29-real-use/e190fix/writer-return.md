# Writer's return: E190 and E195

Files edited: `plugins/entrust/plugin/skills/rnd/references/reflection.md`, `plugins/entrust/ISSUES.md` (E190 and
E195 removed), `plugins/entrust/CHANGELOG.md` (one bullet under Unreleased). `SKILL.md` is unchanged. Nothing is
committed. Working files: `dispositions.md`, `checks.txt` and `rnd.diff` in this folder.

## The choice: B, a row for the critic

I took B. By the design principles:
- **One owner.** Under A, the five lines that start a lens by its row would each also name the critic's sentences, so
  "when a lens starts" would have two owners: rows for four lenses, sentences for the fifth. Five consumers bent to
  fit one exception is the crutch the principles name. Under B, the critic's conditions, starts, reads and seal stand
  in one row, and the five lines (`SKILL.md:64`, `:92`, `:103`, `:126`, `reflection.md:67`) cover it unchanged.
- **Removing beats adding.** B removes the two offering sentences' conditions and moments and adds one row and one
  short sentence. `SKILL.md` gets no edit. A would add words to five lines and to two sentences.
- **The owner's word (item 8).** The row's condition keeps naming both lenses ("evidence's and from zero's conditions
  both hold"). Only the claim that the critic is "evidence and from zero as one lens" goes.

The risk the earlier attempt used to reject B was that it rewrites the sentences the two cold-start C1 sessions
offered the critic from (D2: regressions cluster on rewritten lines). The row keeps their wording where it can ("to
start after its word, before step 3, with no pass before the user answers"). Whether a session still offers and
starts the critic from the row is untested.

What else changed in the text:
- **The round paragraph moved up**, unchanged, to sit before the table, so "round" and "regressions" are defined
  before the row uses them (`writing.md`, "Define ... before their first use").
- **The round's offer went into the row.** "After a round where they are half its findings or more, the plan offers
  the critic ..." is now the row's second condition and second start. The paragraph keeps its definitions and "[The
  plan] names where a run stops".

The two points the brief named:
- **Seals.** Neither evidence's limit ("nothing more") nor from zero's seal ("the skill and its record, until its
  own sketch is written") binds the critic. Its own row does, and the sentence under the table says so: "its own row,
  not evidence's or from zero's, says what it reads and must not open". Its list is closed: it must not open
  "`answers.md`, nor anything more". It reads the skill and the record, so from zero's seal could not apply. The
  evidence row's reads (the rule and its marks, every session's outputs and transcript) are in its list.
- **Second start.** It reads "what the run has of" `rounds.md` with its iterations and returns, the rule and its
  marks, the sessions and the record, so whatever is missing before step 3 is skipped by a condition the agent can
  check. Its seal on `answers.md` is absolute, not "until its hypotheses are written", so it holds whether the file
  exists or not. It also adds no duty for `answers.md`: a lens returns only hypotheses, and the auditor already marks
  each answer.

The reads follow the two briefs the critic actually ran on (`research/2026-11-28-session-retro/direction/brief.md`,
`direction2/brief.md`): the user's words and plan first, the record and results in between, the skill last, and the
session's own reading sealed.

Facts I checked against the base:
- The step-8 offer's condition, its moment, its name and its question all stand.
- The plan's offer of a lens stands at `reflection.md:65`.
- The round's condition, its re-offer after that round, its start and its no-pass stop all stand.
- The round, pass, `rounds.md` and regressions definitions stand unchanged.
- Because the critic is a lens with a row, line 65 has the step-2 plan name it when its round condition can come to
  hold. Under the base text it did the same, since the critic was "one lens".
- Added: the critic's reads and seal, which E190 asks for, and the sentence on the other rows' seals, which the
  brief asks for.

## The diff of rnd

```diff
diff --git a/plugins/entrust/plugin/skills/rnd/references/reflection.md b/plugins/entrust/plugin/skills/rnd/references/reflection.md
index 79c2e79..7acca49 100644
--- a/plugins/entrust/plugin/skills/rnd/references/reflection.md
+++ b/plugins/entrust/plugin/skills/rnd/references/reflection.md
@@ -66,22 +66,21 @@ A lens is offered: the plan names each whose condition holds or can come to hold
 whose own rows of [the scorecard](#the-scorecard) show nothing taken in its last two runs. One the user accepts starts
 when its row says, and no lens reads another's return.
 
+A round is one iteration of a text and the fresh agents' reads of it; a pass is the edits that answer a round's
+findings and make the next iteration. A run with a second round keeps `rounds.md` in the run directory, a row a
+round: `round | iteration | returns | findings | regressions`, the regressions being the findings on a line the pass
+before it wrote or changed. [The plan](../SKILL.md#take-the-steps) names where a run stops.
+
 | Lens | Its condition | Starts | It reads | It must not open |
 |---|---|---|---|---|
 | evidence | the work ran sessions under a rule written before them | step 8 | the skill, the record, the rule and its marks, every session's outputs and transcript | nothing more |
 | from zero | a rewrite of a whole skill | after the plan's word, before step 3 | the user's messages and the repository as it was before the skill, then the skill | the skill and its record, until its own sketch is written |
 | prior art | a rewrite of a whole skill with a row of `sources.md` read in part; a Change made because a document, tool or study the skill rests on has no row in `sources.md`, a row read in part, or a newer version or date than its row | after the plan's word, before step 3 | the skill and each such source, whole | nothing more |
 | combinations | the auditor's table lists a thing dropped on judgement | step 8, after the auditor returns | the skill, the record, the auditor's table of things dropped | nothing more |
+| critic of direction | evidence's and from zero's conditions both hold; a round's regressions are half its findings or more | step 8 on the first; on the second, the plan offers it after that round, to start after its word, before step 3, with no pass before the user answers | the user's messages and the plan; then what the run has of `rounds.md` with the iterations and returns its rows name, the rule and its marks, every session's outputs and transcript, and the record; the skill last | `answers.md`, nor anything more |
 
-When both their conditions hold, the plan also offers evidence and from zero as one lens at step 8, the critic of
-direction: where the result came from, and what to do next.
-
-A round is one iteration of a text and the fresh agents' reads of it; a pass is the edits that answer a round's
-findings and make the next iteration. A run with a second round keeps `rounds.md` in the run directory, a row a
-round: `round | iteration | returns | findings | regressions`, the regressions being the findings on a line the pass
-before it wrote or changed. After a round where they are half its findings or more, the plan offers the critic of
-direction to start after its word, before step 3, with no pass before the user answers;
-[the plan](../SKILL.md#take-the-steps) names where a run stops.
+The critic of direction asks where the result came from, and what to do next; its own row, not evidence's or from
+zero's, says what it reads and must not open.
 
 A lens returns at most five hypotheses, ranked, its own top two marked, each with:
 
```

## Outputs, run after the last edit

```
$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd
FAIL  12. every relative link stays among the files installed with the skill
      ../codex/SKILL.md:193: ../../README.md leaves the installed folders
FAIL  plugins/entrust/plugin/skills/rnd: 7 of 8 rules passed, 4 file(s) read; name 3/64, description 521/1024, body 124/499 lines
exit 1

$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --installed plugins/entrust/plugin
ok    plugins/entrust/plugin/skills/rnd: 8 of 8 rules passed, 4 file(s) read; name 3/64, description 521/1024, body 124/499 lines
exit 0

$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --against <the change's scratch folder>/base --dispositions <the change's scratch folder>/dispositions.md
ok    plugins/entrust/plugin/skills/rnd against <the change's scratch folder>/base: 0 line(s) lost, 4 answered by a disposition
exit 0

$ ... the same gate with --installed plugins/entrust/plugin
ok    plugins/entrust/plugin/skills/rnd against <the change's scratch folder>/base: 0 line(s) lost, 4 answered by a disposition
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

The format check in the brief's form, without `--installed`, fails rule 12 on `codex/SKILL.md:193`
(`../../README.md`). That is a sibling skill outside rnd, and the base copy fails the same way. rnd's step 4 asks for
`--installed <plugin-root>` when the skill sits in a plugin, and with it the check exits 0. The gate exits 0 both
with `--installed` and without it.

## Each line the gate listed, with its disposition

Base `references/reflection.md`; places are in the file as it stands now.

| Base line | Text | Disposition |
|---|---|---|
| :76 | "When both their conditions hold, the plan also offers evidence and from zero as one lens at step 8, the critic of" | moved to `:80` "critic of direction \| evidence's and from zero's conditions both hold"; moved to `:80` "step 8 on the first"; moved to `:65` "A lens is offered: the plan names each whose condition holds or can come to hold"; retired, the "one lens" claim: `research/2026-11-29-real-use/messages.md:21` "E190 retires only the claim that evidence and from zero are one lens, and the condition keeps naming both lenses" |
| :77 | "direction: where the result came from, and what to do next." | moved to `:82` "The critic of direction asks where the result came from, and what to do next" |
| :82 | "before it wrote or changed. After a round where they are half its findings or more, the plan offers the critic of" | moved to `:71` "the regressions being the findings on a line the pass before it wrote or changed"; moved to `:80` "a round's regressions are half its findings or more"; moved to `:80` "on the second, the plan offers it after that round" |
| :83 | "direction to start after its word, before step 3, with no pass before the user answers;" | moved to `:80` "to start after its word, before step 3, with no pass before the user answers" |

Gate: 0 lines lost, 4 answered by a disposition.

## Not run

- **Step 7, the dispositions reader.** Its row holds, since four dispositions were answered and none has been read.
  The brief lists no such step, and the repository's Fan-outs rule needs the owner's word, so I started no agent.
- **The auditor (step 8).** Not run, for the same reason.
- **The fresh reader.** Its row does not hold: the change adds no step, route or file.
- **Sessions.** No session has run on the row. The changelog says so.
- **DECISIONS.md.** Outside the files I may edit. A `D16` may be owed: the owner's word in item 8 retires "one lens",
  and a later session could propose it again, as it could option A. Whether to write it is the caller's call.

## Fix pass

On 8a84061, for the request reader at delivery's three findings. I edited one cell pair of the critic's row in
`references/reflection.md` and nothing else. `SKILL.md`, the changelog and the ledger are unchanged, and nothing is
committed.

1. **Each read is conditional.** The reads now say "then each of these where the run has it:", followed by the list.
   So `rounds.md`, the rule and its marks, the sessions and the record are each read where they exist. A Change with
   rounds and no sessions reads `rounds.md` and the record and skips the rest.
2. **Which returns it reads.** "the iterations and returns its rows name" became "each iteration and the fresh agents'
   reads of it". These are a round's own reads, in the words of the round's definition ("one iteration of a text and
   the fresh agents' reads of it"), so they are not a lens's return and `:67` stands beside them. I kept the
   definition's term rather than "fresh readers'", so one thing has one word. "The fresh reader" is also a single
   agent in rnd's Agents table, and a round's readers need not all be that agent.
3. **One offer time for the second start.** "the plan offers it after that round" became "the plan offers it after
   that round and not at step 2". The first condition is still named at step 2 like any lens, by `:65`. `SKILL.md:92`
   defers to "as its row starts it", so it reads the row.

The owner's word still holds: the condition names both lenses, and only the "one lens" claim is gone. Every other read
and the seal are as they were.

Gate: the four base lines keep their dispositions. Every quote still stands at `:80`, `:82`, `:71` and `:65`, and the
retired line at `messages.md:21`. `dispositions.md` gained only a `#` note for this pass, and the gate ran after that
write.

### The diff of reflection.md against 8a84061

```diff
diff --git a/plugins/entrust/plugin/skills/rnd/references/reflection.md b/plugins/entrust/plugin/skills/rnd/references/reflection.md
index 7acca49..a34e448 100644
--- a/plugins/entrust/plugin/skills/rnd/references/reflection.md
+++ b/plugins/entrust/plugin/skills/rnd/references/reflection.md
@@ -77,7 +77,7 @@ before it wrote or changed. [The plan](../SKILL.md#take-the-steps) names where a
 | from zero | a rewrite of a whole skill | after the plan's word, before step 3 | the user's messages and the repository as it was before the skill, then the skill | the skill and its record, until its own sketch is written |
 | prior art | a rewrite of a whole skill with a row of `sources.md` read in part; a Change made because a document, tool or study the skill rests on has no row in `sources.md`, a row read in part, or a newer version or date than its row | after the plan's word, before step 3 | the skill and each such source, whole | nothing more |
 | combinations | the auditor's table lists a thing dropped on judgement | step 8, after the auditor returns | the skill, the record, the auditor's table of things dropped | nothing more |
-| critic of direction | evidence's and from zero's conditions both hold; a round's regressions are half its findings or more | step 8 on the first; on the second, the plan offers it after that round, to start after its word, before step 3, with no pass before the user answers | the user's messages and the plan; then what the run has of `rounds.md` with the iterations and returns its rows name, the rule and its marks, every session's outputs and transcript, and the record; the skill last | `answers.md`, nor anything more |
+| critic of direction | evidence's and from zero's conditions both hold; a round's regressions are half its findings or more | step 8 on the first; on the second, the plan offers it after that round and not at step 2, to start after its word, before step 3, with no pass before the user answers | the user's messages and the plan; then each of these where the run has it: `rounds.md` with each iteration and the fresh agents' reads of it, the rule and its marks, every session's outputs and transcript, the record; the skill last | `answers.md`, nor anything more |
 
 The critic of direction asks where the result came from, and what to do next; its own row, not evidence's or from
 zero's, says what it reads and must not open.
```

### Outputs after the last edit

```
$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd
FAIL  12. every relative link stays among the files installed with the skill
      ../codex/SKILL.md:193: ../../README.md leaves the installed folders
FAIL  plugins/entrust/plugin/skills/rnd: 7 of 8 rules passed, 4 file(s) read; name 3/64, description 521/1024, body 124/499 lines
exit 1

$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --installed plugins/entrust/plugin
ok    plugins/entrust/plugin/skills/rnd: 8 of 8 rules passed, 4 file(s) read; name 3/64, description 521/1024, body 124/499 lines
exit 0

$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --against <the change's scratch folder>/base --dispositions <the change's scratch folder>/dispositions.md
ok    plugins/entrust/plugin/skills/rnd against <the change's scratch folder>/base: 0 line(s) lost, 4 answered by a disposition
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

The format check fails without `--installed`, as before: rule 12 fails on `codex/SKILL.md:193`, outside rnd, and the
base copy fails the same way. With `--installed plugins/entrust/plugin`, as rnd's step 4 asks, it exits 0.

### Revert on ee21dc1: "and not at step 2" removed

On the coordinator's word, the second start's offer reads as it did in the base: "the plan offers it after that
round". Point 3 above is withdrawn. Its disagreement with `:65` and `SKILL.md:92` ("can come to hold") was already in
the base and is filed separately. Nothing else changed, and `dispositions.md` was not written.

```diff
diff --git a/plugins/entrust/plugin/skills/rnd/references/reflection.md b/plugins/entrust/plugin/skills/rnd/references/reflection.md
index a34e448..50d0b65 100644
--- a/plugins/entrust/plugin/skills/rnd/references/reflection.md
+++ b/plugins/entrust/plugin/skills/rnd/references/reflection.md
@@ -77,7 +77,7 @@ before it wrote or changed. [The plan](../SKILL.md#take-the-steps) names where a
 | from zero | a rewrite of a whole skill | after the plan's word, before step 3 | the user's messages and the repository as it was before the skill, then the skill | the skill and its record, until its own sketch is written |
 | prior art | a rewrite of a whole skill with a row of `sources.md` read in part; a Change made because a document, tool or study the skill rests on has no row in `sources.md`, a row read in part, or a newer version or date than its row | after the plan's word, before step 3 | the skill and each such source, whole | nothing more |
 | combinations | the auditor's table lists a thing dropped on judgement | step 8, after the auditor returns | the skill, the record, the auditor's table of things dropped | nothing more |
-| critic of direction | evidence's and from zero's conditions both hold; a round's regressions are half its findings or more | step 8 on the first; on the second, the plan offers it after that round and not at step 2, to start after its word, before step 3, with no pass before the user answers | the user's messages and the plan; then each of these where the run has it: `rounds.md` with each iteration and the fresh agents' reads of it, the rule and its marks, every session's outputs and transcript, the record; the skill last | `answers.md`, nor anything more |
+| critic of direction | evidence's and from zero's conditions both hold; a round's regressions are half its findings or more | step 8 on the first; on the second, the plan offers it after that round, to start after its word, before step 3, with no pass before the user answers | the user's messages and the plan; then each of these where the run has it: `rounds.md` with each iteration and the fresh agents' reads of it, the rule and its marks, every session's outputs and transcript, the record; the skill last | `answers.md`, nor anything more |
 
 The critic of direction asks where the result came from, and what to do next; its own row, not evidence's or from
 zero's, says what it reads and must not open.
```

Outputs after this edit:

```
$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd
FAIL  12. every relative link stays among the files installed with the skill
      ../codex/SKILL.md:193: ../../README.md leaves the installed folders
FAIL  plugins/entrust/plugin/skills/rnd: 7 of 8 rules passed, 4 file(s) read; name 3/64, description 521/1024, body 124/499 lines
exit 1

$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --installed plugins/entrust/plugin
ok    plugins/entrust/plugin/skills/rnd: 8 of 8 rules passed, 4 file(s) read; name 3/64, description 521/1024, body 124/499 lines
exit 0

$ node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --against <the change's scratch folder>/base --dispositions <the change's scratch folder>/dispositions.md
ok    plugins/entrust/plugin/skills/rnd against <the change's scratch folder>/base: 0 line(s) lost, 4 answered by a disposition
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
