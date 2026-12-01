# Return of the behavior helper (rnd at 08ee1d4)

Paths without a prefix are under `plugins/entrust/plugin/skills/rnd/`; `research/…` is under
`plugins/entrust/research/`. "Run" means I ran `scripts/check.mjs` (the widened scope) on fixtures in a directory
made with `mktemp -d`, `/tmp/tmp.xQseX02lkk` (`$T`); each such point is evidence level 3 for the script. "Read" means
level 1 or 2. For the Markdown pages, "paper" is a hypothesis under D2, and "recorded" cites a session record.
The repository's tree is unchanged (`git status --short` empty).

## 1. `scripts/check.mjs`, run on fixtures

### B1. Candidate: the gate prints `ok` and exits 1 when the only fault is a malformed dispositions line (L1 confirmed)

- Place: `scripts/check.mjs:485-487`, with `:361` (the parse problem) and `:476`.
- Run (`$T/cases/H`): no line lost, dispositions file `Dispositions of this run` (one line, no `#`):
  `BAD   $C/run/d.md: line 1 is neither \`moved | <file>:<line> | <file>:<line> | <quote>\` nor \`retired | ...\``,
  then `ok    $C/after/skills/s against $C/before/skills/s: 0 line(s) lost, 0 answered by a disposition`, exit 1.
- Step 6 runs the gate "until it exits 0" (`SKILL.md:112`); the summary word says the opposite of the status.
- Test: `plugins/entrust/evals/skill-check.test.mjs:165-170`, the `freeWord` case, plants a malformed line on a skill
  that also lost a line (`noLow`), so its summary is `FAIL`; no case has problems with nothing lost.
- Smallest fix: the word at `:485` follows `lost.length || problems.length`, as the exit at `:487` does.
- Confidence: high.

### B2. Candidate: "within five lines" is N to N+4 (L3 confirmed)

- Places: comment `:291-292` "where the quote stands, within five lines from the one named"; code `:401-402`
  `read(place).split("\n").slice(answer.line - 1, answer.line + 4)`; message `:406` "the quote is not at
  ${answer.file}:${answer.line}; copy it from within five lines of that line".
- Run: named line 4, quote on line 3 (`$T/cases/I`): `BAD … the quote is not at references/page.md:4; copy it from
  within five lines of that line`, exit 1. Named 6, quote on 10 (`J0`): answered, exit 0. Named 5, quote on 10
  (`J1`): refused with the same message, exit 1.
- The message tells the agent to do what it just did (a quote one line above is "within five lines of that line").
  No recorded session hit it (searched `research/` for the message: none).
- Smallest fix: the comment and the message say "on that line or the four after it".
- Confidence: high on the mismatch; low on cost (it costs one retry).

### B3. Candidate (new): a `retired` answer passes when it quotes the lost line from the copy from before, or quotes itself in the dispositions file

- Places: `scripts/check.mjs:398-400` refuses the copy from before only for `moved`
  (`answer.kind === "moved" && isBaseDir && (within(path.resolve(base), place) …`); `:408` checks `retired` only
  for `within(root, place)`. The comment says the copy from before and the dispositions file "carry nothing"
  (`:283-284`) for `moved`, and that `retired` cites "a file outside `dir` that holds the user's messages"
  (`:293-294`); `:302-303` admits the script cannot tell "whether the messages file is the user's".
- Run: the line `3. The privacy reader runs before anything leaves the machine for good.` deleted, then
  - `retired | SKILL.md:10 | ../before/skills/s/SKILL.md:10 | The privacy reader runs before anything leaves the machine for good.`
    (`$T/cases/F`): `ok … 0 line(s) lost, 1 answered by a disposition`, exit 0;
  - `retired | SKILL.md:10 | d.md:1 | The privacy reader runs before anything leaves the machine for good.`, the
    dispositions file citing its own line (`$T/cases/G`): same, exit 0.
- So the gate's `retired` needs no user words at all; the script already knows both paths (`apart`, `:377`).
  `SKILL.md:117-118` says "a `retired` one quotes the user's saved words". The designed second check is step 7's
  reader (`SKILL.md:119-122`, "do the user's quoted words ask for that very line to go?"), which runs because the
  gate reports an answered line (`SKILL.md:58`). Not in `ISSUES.md` (E180 is about `moved`).
- Smallest fix: refuse a `retired` place for which `excluded(place)` holds (`:382-383`), with the message `:399`
  gives for `moved`.
- Confidence: high on the behavior; medium on its weight, since step 7 stands behind it.

### B4. Candidate: the frontmatter reader takes forms that YAML reads otherwise, against its own header

- Places: header `:14-15` "refuses any other form of those three, so that no length is counted on a guess", `:57-58`;
  `scalar` `:102`; the nested-map branch `:80-82`, which a read key also takes.
- Run, each a skill `s` with `name: s` and the line shown; beside it PyYAML 6.0.3 on the same frontmatter:

  | `description:` line | check.mjs | exit | PyYAML |
  |---|---|---|---|
  | `# Does a thing.` | ok, `description 15/1024` | 0 | `None` |
  | `null` | ok, `description 4/1024` | 0 | `None` |
  | `~` | ok, `description 1/1024` | 0 | `None` |
  | `Does a thing:` | ok, 13 | 0 | error: mapping values are not allowed here |
  | `- Does a thing` | ok, 14 | 0 | error: sequence entries are not allowed here |
  | `]Does a thing` | ok, 13 | 0 | error |
  | `Does a thing:\tand more` | ok, 22 | 0 | error |
  | empty, then `  Does a thing, written on the next line.` | `FAIL 10 … SKILL.md: no description` | 1 | the string |
  | a CRLF file | `FAIL 1, 9, 10 … SKILL.md: no YAML frontmatter` | 1 | name and description read |

- A frontmatter that a YAML reader rejects, or reads as no description, passes rules 1, 9 and 10 with a length
  counted; a valid multi-line plain scalar is reported absent rather than refused; a CRLF file is said to have no
  frontmatter. The edges that came out right: rnd's own frontmatter (name 3, description 521, body 128 lines);
  `>` and `>-` with a blank line inside; `'it''s a thing'`; a four-space folded block refused with
  `line 4: unsupported block indentation` (YAML accepts it, the header says it refuses it: as written).
- No skill in this repository uses these forms (`node scripts/skills.test.mjs` passes on 16), so nothing fails now.
- Smallest fix: in `scalar` (`:102`) also refuse a leading `#`, `-`/`?` followed by a blank, `]`, `}`, `,`, a `:`
  followed by a tab or the end, and the null spellings (`~`, `null`); at `:80` refuse an empty value of a read key.
- Confidence: high on the behavior; low on frequency.

### B5. Candidate: three kinds of inline link are not read, and the header names none of them

- Place: `links` `:143` (`/\]\(([^)\s]+)\)/g`); header `:12` "Not read: reference-style links (`[a]: path`) and
  anything inside a code span or a fenced block".
- Run:
  - a titled link, `Read [the table](references/table.md "The table").` and `See [gone](references/gone.md "Gone").`
    (`$T/ln/title`): rule 8 passes on the missing `gone.md`; `FAIL 11 … SKILL.md does not link references/table.md`,
    though it does; exit 1;
  - `[it](<references/no such.md>)` (`$T/ln/angle`): missing file, `ok … 8 of 8 rules passed`, exit 0;
  - `[it](references/a(1).md)` with that file present (`$T/ln/paren`): `SKILL.md:6: references/a(1: no such file`
    and rule 11's "does not link", exit 1.
- No skill here uses a titled link (grep over `plugins/*/plugin/skills`: none).
- Smallest fix: the page says what the code does: add "a link with a title or an angle-bracket destination" to
  `:12`; or let `:143` take an optional title.
- Confidence: high; low weight.

### B6. Candidate: the comment names "the quality read", which rnd does not have (L20 confirmed)

- Place: `:276-278` "A real word changed into its neighbour (`affect`, `effect`) passes that test only when the old
  word was the last of its kind in the tree; the quality read is what catches it."
- Run: `at most 10` → `at must 10` (`$T/cases/L`) and `its condition holds` → `its condition folds` (`L2`), each the
  old word's last use: `ok … 0 line(s) lost`, exit 0, as the comment says.
- Read: "quality" occurs in rnd only here and at `references/research.md:145`. A respelt line is never listed, so
  the dispositions reader never sees it; the fresh reader runs only on a Create or a Change that adds a step, a route
  or a file (`SKILL.md:57`); the auditor reads the diff (`references/reflection.md:47`) with no question about a
  changed value. The name is a remnant of the old step 9's "quality critic" (`plugins/entrust/ISSUES.md`, E183).
- Smallest fix: the comment names what catches it, or says nothing in rnd does (necessity's L10 decides whether the
  tolerance stays).
- Confidence: high.

### B7. Known (E185), still holds, and a third answer to the same call

- E185 reproduced at the head: `node scripts/check.mjs plugins/terse/plugin/skills/translate --installed
  plugins/terse/plugin` → `check.mjs: --installed does not contain plugins/terse/plugin/skills/translate`, exit 2
  (`:461`, `contained` `:38-43`); `--against` refuses the same path with "does not exist", exit 2 (`:465`).
- Not in E185's text: without `--installed` the same missing directory gives `FAIL  plugins/terse/plugin/skills/translate:
  no SKILL.md`, exit 1 (`:493`), while the header says it "Exits 1 when a skill has a violation and 2 on a bad call"
  (`:9-10`). One missing directory: exit 1, exit 2 with a wrong reason, exit 2 with the right one.
- Confidence: high. Not counted as new.

### B8. Minor (new): place paths have two bases that the printout never names

- Places: comment `:291-294` (a `moved` place "by a path relative to `dir`", a `retired` one "by a path relative to
  the dispositions file"); code `:396-397`; printed forms `:474`, `:482`; messages `:400`, `:404`.
- Run (from `$T/cases/D`): a `moved` place written relative to the working directory, `s/references/page.md:6`, gets
  `the place is not a Markdown file that carries a line now`; a `retired` place `run/messages.md:1` gets
  `run/messages.md is not a file`; both files exist and carry the words. An absolute path works for both.
- Recorded: writers stated the base themselves (`research/2026-11-29-real-use/delivery/dispositions.md:2`, "Paths are
  relative to plugins/entrust/plugin/skills/rnd"); no recorded refusal found.
- Smallest fix: the two messages name the resolved path.
- Confidence: high on the messages; low on cost.

### B9. Minor: `--against <dir>` with the checked folder itself lists every line, with no word why

- Run: `node scripts/check.mjs plugins/entrust/plugin/skills/rnd --against plugins/entrust/plugin/skills/rnd` →
  `FAIL … 361 line(s) lost, 0 answered by a disposition`, exit 1: the copy from before "that lies under what is
  checked" is excluded (`:280-281`, `:377`, `:384-386`), and here it is the folder. Fails closed. Low.

### B10. Minor: an option name is taken as an option's value

- `:445`: `node scripts/check.mjs plugins/entrust/plugin/skills/rnd --against --dispositions x` → `--against takes one
  directory, and 2 were named: plugins/entrust/plugin/skills/rnd, x`, exit 2. Low.

### B11. Observation, not a defect: renumbered list items are listed

- Run (`$T/cases/R`): a step inserted before step 2 lists the old `2. …` and `3. …` lines as lost; and a numbered
  step moved to a sibling skill without its number (`$T/cases/C`) is listed too, while the same move of an unnumbered
  line (`C2`) lists nothing. The comment (`:272-273`) names rewrapping, a move and a changed link destination as
  listing nothing, not renumbering, so the code does what it says.
- Recorded: `research/2026-11-28-session-retro/e192/removal-dispositions.md:1` ("the steps after it renumbered, their
  words unchanged") answers four renumbered lines with `moved`. A cost only; a lead for necessity and design.

### B12. Supported as written

- Format mode, rnd itself: without `--installed`, `FAIL 12 … ../codex/SKILL.md:193: ../../README.md leaves the
  installed folders`, exit 1, because `held` (`:184-199`) walks transitively into the sibling skills within the
  default boundary, the skill's parent (`:46`, `:51`); with `--installed plugins/entrust/plugin`, `ok … 8 of 8
  rules passed, 4 file(s) read`, exit 0. `SKILL.md:109` asks for `--installed` for a skill in a plugin, so the
  documented command passes. Rules 6 and 11 are the same either way, since `walk` follows `bound`, the skill's
  folder (`:52`, `:157`).
- Links: an anchor link to an existing heading passes and `references/table.md#no-such` fails with `no such anchor`;
  a directory link from SKILL.md (`[the references](references/)`) lists both pages, checks the listed page's own
  broken link (`references/b.md:3: nowhere.md: no such file`) and raises no rule 6 or 11 fault.
- Gate: a rewrap lists nothing (`A`); `10` → `15` is listed (`B`); an unnumbered line moved to a sibling skill's page
  lists nothing (`C2`); a `moved` answer at its line (`D`) and a `retired` answer quoting `messages.md` (`E`) are
  answered, exit 0; an answer under a wrong id (`SKILL.md:11` for `:10`, `K`) is ignored without a `BAD` line and
  the line stays `LOST`, which the printout makes visible.
- E180 still holds: `moved | SKILL.md:10 | references/page.md:3 | The fresh reader marks each line it names`, which
  shares only `reader` with the lost line, answers it (`M`), exit 0.
- Every status of `main`: 2 for no directory, `-x`, `--installed` missing or a file, `--dispositions` alone, two
  directories with `--against`, `--against` naming a file (`is not a directory snapshot`), `--installed` not
  containing the checked folder in `--against` mode; 1 for a violation, a missing SKILL.md, a lost line, a bad
  disposition; 0 otherwise. The header's "2 on a bad call" fails only for B7.

## 2. The pages, as an agent would follow them

### P1. Question (L4 refined): a Research run's evidence has no place, or it changes a file

- Places: `SKILL.md:21` "changes no file"; step 8 (`SKILL.md:127-130`) writes `answers.md` and the scorecard on
  Research, since the auditor's row holds on "every route but Repair" (`SKILL.md:61`);
  `references/reflection.md:144-147` "The skill's record is where the repository's rules keep the research of the skill
  this run makes or changes … Where the rules keep none … they stay in the run directory"; `AGENTS.md:34-35` "A run of
  rnd is one when it has a file for the skill's record"; `AGENTS.md:40-42` "a scratch directory is not a record".
- A Research run makes or changes no skill. Read one way, its scorecard stays in the temporary run directory, which
  this repository says is no record, so its evidence leaves nothing; read the other way, it enters the researched
  skill's record, a file "changes no file" forbids. L4 as stated ("changes no file" against the messages file) does
  not hold: those files are in the run directory, outside the repository.
- Paper. The one recorded Research session ran an older text (`research/2026-11-28-rnd-dense/rounds.md:12`, AR1 at
  aa59750, "no file changed, no agent started").
- Options for the owner: "the skill this run makes, changes or researches" at `references/reflection.md:144-145`,
  with "changes no file of the skill" at `SKILL.md:21`; or Research keeps no record, as now. Confidence: medium.

### P2. Question: the request reader at the delivery of Research

- Places: `SKILL.md:62` row "Create; Change; a retro"; the brief already names what it reads "on Research the answer"
  (`references/reflection.md:15-17`), which today serves only a retro of a Research use.
- The owner's word, `research/2026-11-29-real-use/messages.md:32-33` (item 13): "include the request reader at
  delivery, not only in a retro", with no route named. The writer brief narrowed it to "delivery of work that changes a
  skill, Create and Change" (`research/2026-11-29-real-use/delivery/writer-brief.md:16`).
- So step 8 on Research (listed in `SKILL.md:21`) starts the auditor and no request reader; R28's "the delivery
  against the user's messages" is then the auditor's first table alone. Paper. Confidence: medium.

### P3. Lead, extending E197 to the auditor

- `references/reflection.md:72-73`: a finding of the auditor that stands "is fixed … and steps 4 and 6 run again",
  after `answers.md` was written "After the run's last change" (`:25`); the auditor's marks and `answers.md` then
  predate the change that step 9 reports (`SKILL.md:133`, `:135`). E197 names only the request reader.
- Recorded: in the real-use run the coordinator's auditor findings 2 and 3 "led to a third request reader"
  (`research/2026-11-29-real-use/messages.md:47`; `pass2/audit.md:139-140`), started by hand, not by rnd's text.
  Confidence: medium-low.

### P4. Supported: a fix after step 8 reruns steps 4 and 6, and the dispositions reader still runs

- Step 8 and `references/reflection.md:72-73` name only "steps 4 and 6"; the dispositions reader's row (`SKILL.md:58`)
  holds whenever the gate reports an answer no reader read. Recorded: the delivery session ran the reader after its fix
  pass (`research/2026-11-29-real-use/delivery/dispositions.md:1`, "after the fix pass"; `delivery/disp.md:1`,
  "9 of 9 hold"). Passed; no finding.

### P5. Inputs no previous step produces (all known; see section 4)

- The transcript's path for the auditor (`references/reflection.md:46`, "where the host keeps one") and the request
  reader in a retro (`:14-15`): E186 finding 23.
- A retro's "whole run directory" of an earlier session (`references/reflection.md:131`), the run directory being
  "this run's temporary folder" (`SKILL.md:32`): E186 finding 29.
- The moment `sources.md` and `scorecard.md` enter the record: no step moves them (`references/reflection.md:145-146`;
  `SKILL.md:86-90`, `:129-130`): E186 findings 13 and 14.
- The fresh reader's request: who writes it (`references/writing.md:43`): E186 finding 20.
- The auditor's question asks for "the rules it worked under" (`references/reflection.md:53`) while its list
  (`:44-48`, and `:130-132` in a retro) names no rules file: E194.

## 3. Requirements R1–R13 and R26–R36

The working record holds no `met` claims yet, only the blocks each requirement is served by; this table gives one.

| R | Mark | The line of rnd, quoted |
|---|---|---|
| 1 | met | `SKILL.md:21` "a question about a skill: whether it works, meets its requirements or beats another, or why it failed"; `:5-6` |
| 2 | met | `SKILL.md:21` "changes no file"; `:76-77` "any other instruction authorizes reading and an answer" (P1 for the record) |
| 3 | met | `references/research.md:19-25`, the table of question, evidence and control |
| 4 | met | `references/research.md:23` "what happened in one case \| a practical run \| none"; `:69-71` "otherwise report it as context" / "A required control that is unknown leaves its comparison unestablished"; `:111-112` "an independently authorized practical run keeps its actual permissions" |
| 5 | met | `references/research.md` in the installed skill; `AGENTS.md:8` links rnd |
| 6 | met | `references/research.md:74` "Keep availability, selection, delivery and actual influence apart."; `:87-88`; `:120-121` |
| 7 | met | `references/research.md:116-117`; `:129-131` "the plan says before the runs how `unknown` counts toward the verdict, and unsaid, it counts as `false`" |
| 8 | met | `references/research.md:55`; `:134-135` "A demonstrated missed requirement is a failure even when every arm misses it" |
| 9 | met | `references/research.md:145` "Report quality and harm apart from time, resource counters and price" (quality is not said apart from harm; read as met) |
| 10 | met | `references/research.md:69-70` "Reuse a control only for a contrast that comparable tasks, context, conditions and assessment support" |
| 11 | met | `references/research.md:18`; `:147` "A small pilot shows that a particular event occurred, not a stable comparative effect." |
| 12 | met | `SKILL.md:73-75` |
| 13 | met | `SKILL.md:5-7` "Not for reviewing code, a pull request or a change to a skill's text"; no recorded session read for the nearby-review case |
| 26 | part | only `references/research.md:63-64` "A baseline tests the claimed addition only under its actual prompt, environment and permissions; never call it instruction-free because one skill was absent." No line says a run without the skill is already a baseline; `plugins/entrust/DECISIONS.md` D5 cites row 20 in its word and stands at step 2 and "Report", "the sample's size: no rule". Question (L5) |
| 27 | met | `SKILL.md:48-49` `default` / `offer`; the Start column `:55-64`; `references/writing.md:35-36` |
| 28 | part | the delivery: `references/reflection.md:18-19` (request reader, not on Research, P2); the plan: only the auditor, after the work (`:44-45`, `:57-58`); no fresh agent reads the plan before the user's word. Question (L7) |
| 29 | met | `SKILL.md:61` "every route but Repair"; `:124-130`; `:92` puts each agent in the plan unasked |
| 30 | part | `references/reflection.md:37-38` asks about the present state only; nothing asks how past experience shapes the reading ("experience" and "past" occur nowhere in rnd). See L6 |
| 31 | met | `references/reflection.md:97`, the critic of direction's row naming both lenses |
| 32 | met | `SKILL.md:22`; `references/reflection.md:126-140` |
| 33 | met | `references/research.md:30-42`; `SKILL.md:93-95`; `references/reflection.md:95` |
| 34 | met | `SKILL.md:97-98` "the round after which the run stops; the user's number replaces yours" |
| 35 | met | `SKILL.md:32`, `:88-90`; `references/reflection.md:144-155` (the moment of entry unsaid, E186) |
| 36 | met | `references/reflection.md:86-89`; `:97` "a round's regressions are half its findings or more … with no pass before the user answers" |

### Corrections of the working record

- Blocks 88 and 89 (`scripts/check.mjs:57-92`, `:94-104`), "keep": their text says another form of the three fields
  "отвергается с номером строки"; B4 shows forms taken with a length counted and one read as a map. Fix or question.
- Block 93 (`:140-153`), "keep": "каждая строчная ссылка, не являющаяся URL" — not a titled or angle-bracket link
  (B5).
- Block 82 (`:1-25`): `:12`'s "Not read" list is short of B5, and `:14-15` does not hold (B4).
- Blocks 108 and 115: B2, B3 and B6 support "fix"; block 120: B1; block 119: B7.
- Block 43 (`references/reflection.md:23-38`) serves R30 only in part (L6).
- Blocks 5 and 18: P1 and P2.

## 4. The known defects at 08ee1d4

| Entry | Holds? | Lines at the head |
|---|---|---|
| E180 | yes, reproduced (B12, case M) | the rule at `scripts/check.mjs:292-293`; the enforcement E180 cites at `:404` and `:408` now stands at `:403` (`shared`) and `:407` ("the quote shares no word with the lost line"): the claim moved one line; the parts test `:423-426` passes on one shared word a part too |
| E185 | yes, reproduced (B7) | `scripts/check.mjs:461`, `:38-43`, `:465` |
| E186, `hit` of finding 4 | yes | `SKILL.md:38` "A fact is a value, a row, a case or a condition in `<dir>`." beside `:41` "Two places that disagree, each in any file, are a question for the user, never a merge." |
| E186, `hit` of finding 13 | yes | `references/reflection.md:144-147` ("The skill's record is where the repository's rules keep …") with `AGENTS.md:33-35` ("A run of rnd is one when it has a file for the skill's record"); no step says when the files enter. The session (r13) ran a commit this shallow clone does not hold, so the old lines were not compared |
| E188 | yes, as text | `SKILL.md:107`, `:114` `node "<skill-dir>/scripts/check.mjs"`; `:28` `<skill-dir>` "the directory this `SKILL.md` was opened from"; no session run here |
| E194 | yes | the auditor's list without the rules, `references/reflection.md:44-48`, `:130-132`, against `:53`; the evidence lens on a retro, `:93`, `:133`; the description's "collecting feedback from sessions", `SKILL.md:8` |
| E196 | yes, at every line it names | `SKILL.md:92`; `references/reflection.md:82`, `:97`; `SKILL.md:103`, `:129` |
| E197 | yes | `SKILL.md:126-127` answers "`part`, `not met` and `unknown`"; `:135`; `references/reflection.md:136` reports "Every `part` and `not met`" |

## 5. The coordinator's leads L1–L9

- **L1** confirmed, level 3: B1. No test.
- **L2** confirmed, level 3: B7 (E185 holds; plus the exit-1 path).
- **L3** confirmed, level 3: B2.
- **L4** refuted as stated, narrowed to P1 (paper).
- **L5** confirmed on paper: R26 `part` (section 3). D5 cites row 20 but rests the sample on "no rule"; whether row 20
  is D5's or wants its own line is the owner's.
- **L6** confirmed, read: R30 `part`. The seven questions are C7, C8, C9, S5, S4, S9 and O2 of
  `research/2026-11-26-skill-creator/14-reflection-questions.md`, chosen on the coordinator's provisional reading
  (`:37-38`, "Provisionally the questions that found most were C7, C8, C9, S5, S9, S4 and O2"); O1, the owner's own
  "Past experience shapes present thinking" (`:9`), was not among them. The owner's later row 33
  (`research/2026-11-28-rnd-dense/messages.md:52-53`, "past experience and present state included") asks for it. No
  decision in either `DECISIONS.md` drops it (searched "experience"), and
  `research/2026-11-28-rnd-dense/returns/architecture-critic-reflection.md` keeps "the seven questions as they stand"
  (`:89-90`) without naming it. Smallest fix: question 7 (`references/reflection.md:37`) asks how "your past
  experience and present state" may be shaping the reading; or the owner retires it. Candidate.
- **L7** confirmed on paper: R28 `part` (section 3). Question for the owner: is the plan to be read before the work?
- **L8** confirmed by the records: the owner's word
  (`research/2026-11-29-real-use/messages.md:23-24`, "the privacy reader is better on Sonnet, and the evaluator
  better on Opus"); the promise left open (`:46`); the Sonnet privacy reader "stopped by the model's safeguards; rerun
  on Opus" (`:48`); that run's own auditor marked it `part` and `left open`
  (`research/2026-11-29-real-use/pass2/audit.md:17`, `:23`, `:52`). The table at `SKILL.md:60` and `:63` follows its
  own rule (`SKILL.md:50-52`: a fixed question against files is ordinary, "what will be published" is strongest);
  the owner's word departs from that rule for both rows. Question for the owner.
- **L9** refuted as a contradiction: the auditor answers fixed tables (`references/reflection.md:53-66`) against
  files, the ordinary tier by `SKILL.md:50-51`; its tier is the architecture critic's recommendation with an offered
  check (`research/2026-11-28-rnd-dense/returns/architecture-critic-reflection.md:76-79`, `:111-114`), and recorded
  sessions ran it on Sonnet with its tables filled (`research/2026-11-29-real-use/pass/audit.md:29`;
  `research/2026-11-28-rnd-dense/rounds.md:203`; `research/2026-11-29-real-use/result-2.md:19`, "11 of 13"). No
  decision record names the tier; no finding.

## What I ran

All from `/home/user/agent-skills` unless a fixture path is given.

- `node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd`: exit 1 (B12).
- the same with `--installed plugins/entrust/plugin`: exit 0.
- `node scripts/skills.test.mjs`: exit 0, "78 pages read, 16 skills; 12 of 12 passed".
- `node plugins/entrust/evals/skill-check.test.mjs`: exit 0, "all 24 passed".
- `check.mjs` on fixtures under `$T` (`fm/`, `ln/`, `pv/`, `cases/`), each exit status as stated above; E185's
  command and `--against` on rnd itself, from the repository.
- Read-only git (`log`, `status`, `show` of commits this shallow clone lacks, which failed).
- Beyond the letter of the widened scope, and writing only under `$T`: `python3 -I` with PyYAML 6.0.3 to read my
  own fixture frontmatters (B4's last column) and to write the fixtures' edits; bash `cp`, `sed`, `grep`. The two
  suites' outputs were first written to the session's scratchpad and then moved into `$T`; nothing else was written
  outside `$T` and this file. Drop B4's PyYAML column if that exceeds the scope; the check.mjs column stands alone.

## Scope examined

The five files of rnd at 08ee1d4; `plugins/entrust/evals/skill-check.test.mjs` (the cases and helpers named);
`plugins/entrust/ISSUES.md` (E180–E197); both `DECISIONS.md` in part (D5 and the search for "experience");
the records cited: `research/2026-11-29-real-use/` (messages, delivery, pass, pass2, final), `research/2026-11-28-rnd-dense/`
(rounds, requirements, messages, r13, returns/architecture-critic-reflection.md), `research/2026-11-28-session-retro/e192/`,
`research/2026-11-26-skill-creator/14-reflection-questions.md`.

## Not reached

- No session was run, so every page point (P1–P5) stays a hypothesis or rests on the record cited.
- The Claude adapter's own rules (`../claude/scripts/check-skill.mjs`) beyond what the suites ran.
- The fresh readers' full returns behind E186 and E194 (only the entries and r13's process marks were read).
- Which YAML library a host uses: B4 compares with PyYAML (YAML 1.1) only; the null and comment cases read the same
  under YAML 1.2.
- R45's recorded validation sessions (the tests helper's direction).
