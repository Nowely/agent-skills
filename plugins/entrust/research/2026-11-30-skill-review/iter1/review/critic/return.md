# Critic's return: review of rnd at 08ee1d4 (draft `printout.txt`)

Places are `file:line` in `/home/user/agent-skills` at 08ee1d4 unless they start with `printout.txt`. "rnd/" is
`plugins/entrust/plugin/skills/rnd/`. Evidence levels as AGENTS.md defines them; "[ran]" marks level 3, made to
happen by me in a `mktemp -d` directory (named in `critic/tmpdir.txt`) on a copy of `check.mjs`.

## 1. The five strongest points against the draft, ranked

### 1. The first fix of recommendation 1 closes one shape of the hole it names, and the draft argues the opposite principle in question 2

Place: `printout.txt:171-174` (gate-code-span), `:176-179` (gate-retired), `:621` (Q2's recommendation),
`rnd/scripts/check.mjs:306-310`, `:423-426`.

- [ran] I applied the draft's fix exactly (the code-span alternative dropped from `parts`, `check.mjs:309`) and
  answered six changed value cells with `moved` quoting the new row. Only one is then refused:

  | Before -> after (row `| refuter | <value> | ... |`) | head | with the fix |
  |---|---|---|
  | `` `xhigh` `` -> `` `medium` `` | ok, exit 0 | LOST |
  | `` `30` `` -> `` `60` `` | ok | ok |
  | `` `max` `` -> `` `low` `` | ok | ok |
  | `` `references/judge.md` `` -> `` `references/other.md` `` | ok | ok |
  | `` `--effort high` `` -> `` `--effort low` `` | ok | ok |
  | `at most 30 minutes` -> `at most 60 minutes` (no code span) | ok | ok |

  Cause: `WORD` (`:306`) takes letters only and `longWords` (`:307`) keeps four letters or more, so a number, a
  three-letter value, and any value beside one unchanged word stay carried. The finding's last sentence
  (`printout.txt:174`: "сужает дыру до ячеек и частей, состоящих из одного значения") is wrong for the numeric and
  the short cell, which consist of one value and still pass.
- The draft calls the three gate findings "дыры, где скрипт знает ответ сам" (`printout.txt:621`). That holds for
  gate-retired (the script holds `apart`, `:377`) and gate-ok-exit. It does not hold for gate-code-span: the fix is
  the same one-shared-word test that Q2 recommends not to strengthen because "механическая проверка смысла —
  компенсация в потребителе" (`printout.txt:621`). The draft takes both sides of E180's question
  (`plugins/entrust/ISSUES.md:173-175`) in one recommendation list.
- gate-retired's fix is right but the finding's weight is overstated: after it a `retired` answer may still quote any
  file outside `<dir>`, and step 2 saves the session's own plan in the same file as the user's messages
  (`rnd/SKILL.md:86-87`), which `check.mjs:302-303` already says the script cannot tell apart. The check of whose
  words they are stays with step 7's reader either way.
- What I would send instead: gate-ok-exit and gate-retired as written; gate-code-span as part of Q2 (one decision,
  E180's), with the table above beside it, not as the first fix of the first recommendation.

### 2. The conclusion's first sentence is contradicted by the draft's own requirement list, and requirement 17 is marked met where the text breaks it

Place: `printout.txt:146` ("каждое требование владельца находит свою строку"); `:37`, `:39`, `:41`, `:55`, `:28`.

- The draft's own rows: 26 "Ни одна строка rnd не говорит" (`:37`), 28 not verified (`:39`), 30 violated (`:41`),
  45 no block and no record (`:55`, `:580`), 44 without an owner's word (`:56`). The sentence cannot stand; the verdict should
  open with the unmet owner's words, which now sit in bullet 4 of 5 and in questions 7 to 9, behind a heuristic's
  three holes.
- Requirement 17 ("one condition per bullet", task.md:43; D1) is "выполнено, проверено по коду" (`:28`). Level 2,
  by reading: step 8 is one item with five conditions (`rnd/SKILL.md:124-130`: "when the request reader's row
  holds", "each that stands, and each `part`, `not met` and `unknown` row", "where the route takes them", "when the
  auditor's row holds", "each lens the user accepted whose row starts it at step 8"); step 2 carries five duties and
  the privacy reader's condition before its bullets (`:86-90`); the critic of direction's cell holds two conditions
  and two start times (`rnd/references/reflection.md:97`); the request reader's section is one paragraph that mixes
  the session's duty and the agent's brief (`reflection.md:12-21`). The draft's findings request-marks and E196/E197
  are symptoms of exactly these places, and its target keeps all four as they are (`printout.txt:422`, `:425`). This is
  a paper reading, a hypothesis by D2, but so is the status "met".

### 3. Two requirements carry findings their sources do not state, and two fixes add code against a harm the draft calls hypothetical

Place: `printout.txt:54` (R43), `:49` (R38), `:221-229` (frontmatter-forms, links-forms), `:236-239` (tests-cli).

- R43's source is D15, whose "Stands at" is "no rule" (`plugins/entrust/DECISIONS.md:174-178`); it is not in
  `task.md` or `discussion.md`. D15 states what rnd is for, not how strict the gate is. Three "behaviour" findings
  and one test finding are marked as violating it. Their real ground is the skill's own promise (`rnd/SKILL.md:40`,
  `:117-118`), which the draft itself calls the author's account (`printout.txt:11`), so they are requirement 41
  findings (a page says what the code does) or findings without a requirement, and their kind should say so.
- R38 (`AGENTS.md:57-64`) states who owns the mechanical rules. No source asks that the frontmatter reader agree
  with YAML on `null`, `~`, `#`, or that titled links be read. The only text is the header's promise
  (`check.mjs:14-15`), the author's. The draft says of both "в репозитории таких … нет; вес низкий"
  (`printout.txt:222`, `:227`), then proposes seven more refusals in a hand-written YAML subset and "по случаю на
  каждый отказ `scalar`" (`:224`, `:239`). AGENTS.md's design principles say closing is a real option when the harm
  is hypothetical; the smaller fix is the header sentence, and the draft offers it only for links (`:229`).
- [ran] One of the proposed refusals changes no outcome: an empty `description:` already fails rule 10 at head
  ("SKILL.md: no description", exit 1), through `check.mjs:80-82` and `:251-252`. `description: ~` does pass
  (8 of 8, "description 1/1024"), as the finding says.

### 4. Two "one owner" fixes change behaviour or move a step's output out of the steps

Place: `printout.txt:211-214` (retro-restates), `:201-204` (request-marks), `:439-441` (scenario 1).

- retro-restates proposes "Offer each lens whose row holds of that use" for `reflection.md:133`. That widens a retro
  from one lens to five: from zero and prior art "start after the plan's word, before step 3"
  (`reflection.md:94-95`), a step the Retro route does not have (`rnd/SKILL.md:22`), and the critic of direction's
  row then holds in a retro too. No source asks for it. The fix that removes the divergence and nothing else is
  "The evidence lens is offered when its row holds of that use". Also `reflection.md:130-132` is not only a
  restatement: "of that session, not of this retro", "where one exists" and "It gets no `answers.md` from this
  retro" are the retro's own facts and must survive the edit.
- request-marks moves what step 8 does with the request reader's rows into "What a mark makes you do". That section
  stands after the auditor's (`reflection.md:70`), while the action must happen before `answers.md` is written
  ("After the run's last change", `reflection.md:25`; order in `rnd/SKILL.md:124-128`). Step 8 would lose its output
  and the rerun of steps 4 and 6, against the skill's own "each with what goes in and what must come out"
  (`rnd/references/writing.md:25`). Delivery and retro also differ for a reason the fix does not name: a retro edits
  no skill (`SKILL.md:22`), so "answer with a change" cannot apply there. One bullet will need both cases, and
  scenario 1's "читать: ничего" (`printout.txt:441`) is not true: the editor still reads step 8's order and retro
  step 4's ranking ("first those on an instruction the auditor marks `covered`", `reflection.md:136-137`).
- E197 is an open decision (`plugins/entrust/ISSUES.md:13-23`): which treatment of `unknown` wins is the owner's, and
  the fix is written as if it were settled.

### 5. The reason the command-line unit is kept rests on a path no page takes, and three things the helpers or the code show are not in the draft

Place: `printout.txt:585` (objection 3), `:415`, `:574` (B120); `check.mjs:371`, `:387`, `:442`, `:467`.

- "адаптер получает gate через тот же `main`" is the stated reason for one file and one `main`. No page tells
  anyone to run the adapter with `--against`: step 6 runs the common script (`rnd/SKILL.md:114`), and
  `plugins/entrust/plugin/skills/claude/references/external.md:89-91` names only the format check. The one caller is
  a suite case (`plugins/entrust/evals/skill-check.test.mjs:467`, `hostBefore`). The necessity helper returned this
  (`helpers/return-necessity.md`, Q5, level 3) and the draft carries it nowhere. `preserved`'s `makeSkill` option
  and the gate half of `main`'s injection are generality with one user, a test. The outcome "do not split the file"
  still holds by my walk (section 3); the reason does not.
- Not in the draft: E188 (`plugins/entrust/ISSUES.md:58-69`, level 3, open), a session that opens rnd from a copy
  runs the repository's `check.mjs`. It bears on steps 4 and 6 and on every recorded session the draft leans on.
- [ran] Not in the draft: Facts defines a fact as a value "in `<dir>`" (`rnd/SKILL.md:38`), and the draft calls the
  gate "команда, которая несёт Facts" (`printout.txt:172`). The gate reads Markdown only (`check.mjs:325`): with
  `LIMITS` changed to `description: 4096, bodyLines: 900` in `scripts/check.mjs` it prints "0 line(s) lost", exit 0.
  A value in a script, the numbers this skill says it owns (`check.mjs:2`), has no carrier but the Change route's
  agents. This is larger than the code-span hole and belongs beside it, as a question or an accepted limit.
- Q1's recommendation raises the evaluator to "сильнейшую" (`printout.txt:609`). The owner's word names Opus
  (`plugins/entrust/research/2026-11-29-real-use/messages.md:23-24`), the `strong` tier, not `top`
  (`plugins/entrust/plugin/skills/claude/references/models.md:9-11`). No option offers the owner's literal word for
  the evaluator alone.
- Q3 offers "exempt-code" and "as-is" and no removal of `respelt`, though the draft records no owner's word for it
  and zero firings over five releases (`printout.txt:312-314`). Removal has a real cost (a typo leaves Repair,
  `rnd/SKILL.md:20`), so it may lose, but "exempt-code" adds a branch to a mechanism with no recorded use, and the
  owner should see all three.

## 2. Requirements no source states, and the mechanisms kept only for them

| Requirement | What the source states | Mechanism kept on it |
|---|---|---|
| 44 (language) | nothing of the owner's; the draft says so (`printout.txt:56`, Q6) | the language rule, `rnd/SKILL.md:81-82`; correctly sent to the owner |
| 43 as used | D15, "Stands at: no rule": a purpose, not a property of the gate | cited as the basis of Facts, the gate, the dispositions file and reader, 187 lines (`printout.txt:297`); D8's evidence (the gate ran in 18 of 19 Change sessions, `plugins/entrust/DECISIONS.md:100-102`) is the stronger basis and should be the one cited |
| 38 as used | ownership of the common rules | the strict frontmatter reader, `check.mjs:57-104`, 47 lines, kept and to be extended "so that no length is counted on a guess", a promise of the header only |
| "Repair needs typo tolerance" (unnumbered; objection 5) | the route's example "a typo, a link"; no word on the tolerance (`printout.txt:312`) | `respelt`, `oneSlip`, `letters`, `words`, `check.mjs:329-354`, `:391`; kept only for it, sent to the owner as Q3 without the removal option |

Nothing to argue on requirements 1 to 37, 39 to 42 as stated: each quote I opened stands in `task.md`,
`discussion.md` or `AGENTS.md`. I did not check every citation; that is the verifier's.

## 3. The unit that makes the most decisions: the preservation list, another arrangement, one change through both

The unit: `preserved` with its helpers (`check.mjs:304-431`). It decides what "now" is (roots, neighbours, shared
pages, exclusions), whether a line is carried (`stands`, `respelt`), which lines are exempt, six refusals of an
answer, and whether `moved` answers carry every part.

Another arrangement, "the script judges places, the reader judges meaning": the script lists candidates and checks
that each has an answer, that the quote stands at its place, and that the place is of the right class (`moved`: a
file read now; `retired`: outside `<dir>`, not the copy, not the answers file). `parts`, `longWords`, the shared-word
refusal and the per-part printout leave (`:306-310`, `:403`, `:407`, `:423-426`, `:473`, comment `:296-303`): about
14 lines of code, 8 of comment, and the suite cases that pin them (`skill-check.test.mjs:171-176` and the two-fact
row). Step 7's reader already asks "does every fact and condition of each listed line stand at the place its
disposition names" (`rnd/SKILL.md:120-121`).

The change, grounded in the task: "A value changes only on the user's words naming the new value"
(`rnd/SKILL.md:40`; the draft's gate-code-span).

| | As written, with the draft's fix | The other arrangement |
|---|---|---|
| Edited | `check.mjs:309`; comment `:299-300`; suite case `:173-176` | nothing for this change (once: the removal above) |
| Read to make it safely | `collapse`, `WORD`, `longWords` (`:304-307`); `:403-407`; `:423-426`, to learn that one shared word carries a part | step 7, `SKILL.md:119-123` |
| Result | 1 of 6 changed-value shapes refused [ran] | all six go to the reader; in the recorded round a reader read 20 answers over 26 rows and marked the 5 changed values `does not hold` (`plugins/entrust/research/2026-11-28-rnd-dense/rounds.md:16`, level 1: the line read, the reader's return not opened) |
| Lost | nothing | the printed "no `moved` line carries: …", which prompts a second `moved` line for a two-fact row before any agent runs; the refusal of a wholly unrelated quote |
| Unknown | whether the reader on the ordinary model catches what the script still passes | how often those two refusals fired in recorded sessions: I did not look, and the draft does not say |

My judgement: the other arrangement is what Q2's own recommendation implies, and E180's issue text already names it
as one of the two decisions. It is the owner's choice; the draft should put it as Q2's third option rather than
strengthen `parts` in a finding and freeze the shared word in a question.

I also walked the draft's rejected split of the file (objection 3) with E185's fix: one existence check before
`check.mjs:458` serves both modes in one file and needs two edits in two files. The rejection's outcome holds.

## 4. Both ways

Kept and should change:
- Steps 2 and 8 and `reflection.md:97` as single items with several conditions (point 2).
- `preserved`'s `makeSkill` and the gate half of `main`'s injection (point 5).
- `LIMITS.bodyLines: 500` is used as `n < 500` (`check.mjs:227`) and printed as `LIMITS.bodyLines - 1` in two files
  (`check.mjs:439`; `claude/scripts/check-skill.mjs:90`): the stored number is not the limit. This is the cause of the
  boundary gap the draft found only as a missing test (`printout.txt:237`).
- Idea 5 (the version line is listed at each release, `printout.txt:253`) understates one consequence: by
  `rnd/SKILL.md:20` a listed line turns a Repair into a Change, so a Repair that also bumps `metadata.version` cannot
  stay a Repair. Paper reading; no session shows it.

Proposed and should not, or not as written:
- gate-code-span as a separate first fix (point 1).
- frontmatter-forms' refusals and tests-cli's "a case for each refusal of `scalar`" (point 3).
- retro-restates' wording for `reflection.md:133`; request-marks' move of step 8's output (point 4).
- pages-say-other item 2 (`printout.txt:192`): "within five lines from the one named" (`check.mjs:291-292`) does
  describe the named line and the four after it; only the message at `:406` ("within five lines of that line") reads
  both ways. Six places, not seven, are plain.

## 5. Constructs in the saved diff I would not have written, kept by the draft without comment

| Place | Construct | Lead | Burden |
|---|---|---|---|
| `check.mjs:442`, `:371`, `:387`, `:467` | `main` takes three injected parts and `preserved` a fourth | generality with one user | a library function that reads `process.argv` and exits; the gate path through the adapter is reached by one suite case |
| `check.mjs:52-53` | `follows ??` feeds both `follows` and `heldFollows` | generality; a caller reading internals | one override replaces two different defaults (`bound` and `installed`); the "two walks differ on purpose" the draft keeps (`printout.txt:410`) stops being true for every caller that passes `follows`, which is the repository's suite (`scripts/skills.test.mjs:41-42`) |
| `check.mjs:262-264` (and the adapter's copy, `check-skill.mjs:78-80`) | try/catch a rule, report `threw: <stack>` as a violation | a workaround's mark | no recorded basis, no case (`helpers/return-necessity.md`, Q6); kept as B107 with the reason "чтобы сбой проверки не выглядел успехом", though an uncaught throw already exits non-zero |
| `check.mjs:238` | one 250-character condition deciding when an anchor is checked | a boundary that hides a decision | Q4's whole subject sits in one unreadable clause; `targets` is re-read per link |
| `check.mjs:258` | `({ skill, reached })`, `reached` unused | dead binding | suggests rule 12 depends on rule 6's walk, which the comment at `:183` denies |
| `check.mjs:445` | an option's value is whatever follows, another option's name included | trust at an untrusted boundary | `--against --dispositions f` reports "takes one directory, and 2 were named" |
| `check.mjs:31`, `:227`, `:439` | the limit stored as 500, used as `< 500`, shown as 499 | names say what | see section 4 |
| `check.mjs:221`, `:224`, `:231` | "The vendor:" quotes in rules titled "open specification" | a page says what the code does | the header (`:22-23`) says each title names what the rule rests on; rules 8, 11 and 12 name nothing (`:235`, `:255`, `:258`), an eighth place for pages-say-other |

`check.mjs:398-399` and `skips` I would not have written either; the draft has both as ideas.

## 6. Blocks kept whole: does the reason hold for the lines

- B115 (`check.mjs:394-400`), "Оставить": its own description says the first refusal "меняет только текст
  сообщения", and idea 1 proposes deleting `:398-399`. Divide: `:394-397` keep; `:398-399` remove or idea.
- B123 (`check.mjs:489-502`), "Оставить": `:493` is the second of the "три разных ответа" of installed-missing-dir
  (`printout.txt:186-187`), and that finding's fix makes it unreachable for a missing directory. Divide `:493` out and
  give it the finding.
- B120 (`check.mjs:442-457`), "Оставить", reason "три подменяемые части для адаптера": holds for `check` and
  `describe`; for `makeSkill` on the gate branch it does not (point 5).
- B87 (`check.mjs:46-55`), "Оставить": idea 2 removes `skips` from these lines, and `:53` is the construct of
  section 5; the block needs at least a question.
- B38 (`rnd/SKILL.md:119-123`), "Оставить": idea 9 says its question does not know the saved list of what goes
  (`:117-118`), and Q2 makes this reader the only check of meaning. If Q2 is answered "reader-only", this block is
  the one to fix, not to keep.
- B107 (`check.mjs:262-266`): reason does not hold (section 5).
- The other kept blocks I opened (B27, B33, B35, B40, B42, B60, B61, B66, B86, B95, B96, B98, B106, B113, B116,
  B118) are small enough that the reason covers the lines; nothing to divide.

## 7. Where I found nothing to argue

- past-experience: the owner's question O1 is in the record
  (`plugins/entrust/research/2026-11-26-skill-creator/14-reflection-questions.md:9`) and no decision drops it.
- gate-ok-exit, installed-flag, installed-missing-dir, lens-offer: finding and fix stand.
- Objection 7 (neighbour skills as "the files now"): [ran] with every page of rnd emptied, the gate against the head
  copy lists 361 of 363 candidate lines; the two a neighbour carries are frontmatter lines (`description: >-` and
  the version). No chance carrying in this plugin.
- Objections 4 and 6; the questions 5 to 9 as framed; the accepted compromises.
- tests-gate and tests-cli as gaps (I did not rerun the mutants); sessions-missing as a limit.

## What I ran, and what I could not reach

- `node scripts/skills.test.mjs`: 78 pages, 16 skills, 12 of 12, exit 0. `node
  plugins/entrust/evals/skill-check.test.mjs`: all 24 passed.
- On a copy of `check.mjs` in the mktemp directory: the six value cells at head and with the draft's fix; the
  emptied-rnd gate; the changed `LIMITS` gate; empty and `~` descriptions; a prefixed line ("Never start …"), which
  is listed correctly. Repository unchanged (`git status` clean).
- Not reached: no session of rnd (out of scope); the mutants; the research transcripts; every citation of the
  draft. The page readings in points 2 and 4 are level 2, one reader, hypotheses by D2. The reader's five caught values are
  read from `rounds.md:16`, not from its return. `report.mjs lines` was not needed: the blocks' lines were read in
  the working tree at 08ee1d4.
