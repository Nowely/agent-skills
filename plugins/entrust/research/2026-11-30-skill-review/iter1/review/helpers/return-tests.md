# Return of the tests helper (rnd at 08ee1d4)

How to read the evidence tags. **[read]** = a reading of code or a record, nothing run. **[ran]** = I made the behaviour
happen. The brief said "run nothing"; the conducting session's later widening allowed `check.mjs` and the two suites
that read rnd. I used that, plus mutation runs on copies of the checker made under `mktemp -d`; none of it touched
the repository. Under AGENTS.md's levels a **[ran]** point is level 3; a **[read]** point is level 1-2.

Where a "regression escapes" claim says "mutant passes", I changed one expression of a copy of `check.mjs`, ran the
24 cases of `skill-check.test.mjs` (or the 12-rule `skills.test.mjs`) against the copy, and the whole suite stayed
green. That is level 3 for "this suite does not catch it".

## 0. Baseline [ran]

| Command (cwd `/home/user/agent-skills`) | Exit | Result |
|---|---|---|
| `node plugins/entrust/evals/skill-check.test.mjs` | 0 | `all 24 passed` |
| `node scripts/skills.test.mjs` | 0 | `78 pages read, 16 skills; 12 of 12 passed` |
| `node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd` (what SKILL.md:107 prints, no `--installed`) | 1 | `FAIL 12 ... ../codex/SKILL.md:193: ../../README.md leaves the installed folders` (the rnd folder alone has no plugin marker, so the parent `skills/` is the boundary) |
| same with `--installed plugins/entrust/plugin` | 0 | `8 of 8 rules passed, 4 file(s) read; name 3/64, description 521/1024, body 128/499 lines` |
| `node .../claude/scripts/check-skill.mjs .../rnd` | 0 | `12 of 12 rules passed` |

Observation (not a defect of rnd): the bare command in SKILL.md:107 exits 1 on rnd's own folder when run from a
checkout without `--installed`; SKILL.md:109 says to add `--installed` "when the skill sits in a plugin". No test runs
the common script on rnd's own folder; `skill-check.test.mjs:90-97` runs the Claude adapter on it. [read]

The only suites that read rnd: `plugins/entrust/evals/skill-check.test.mjs` (in `run-all.mjs:33` as `skill-check`)
and `scripts/skills.test.mjs` (CI step `.github/workflows/ci.yml:85`). A search of `plugins/entrust/evals/*.mjs` for
`rnd` finds nothing else. No test file reads the four Markdown pages' wording; the only Markdown tests are
`skills.test.mjs` (rules over real pages) and the recorded sessions.

A structural fact for the table: every rule case of `skill-check.test.mjs` goes through `claudeRules(claudeSkillAt(dir))`
(`:38`), the adapter, not through the common `rules`. Only `:73-88` (the CLI), `:214-235` and the `preserved` cases
call the common file directly. A rule dropped by the adapter's assembly would be seen by the CLI case only for the
count `8 of 8` and rule 11.

## 1. `check.mjs` branch by branch

Test line numbers are of `plugins/entrust/evals/skill-check.test.mjs`. "Outcome" = the case asserts the result (rule
numbers, lost ids, exit code, message); "ran only" = it would pass whether or not the branch worked.

### 1a. Rules

| Rule / branch (`check.mjs`) | Case that fails if it were wrong | Asserts | Regression that escapes; smallest case |
|---|---|---|---|
| 1 `:220-222`, regex `^[a-z0-9-]+$` | `:54` capitals `Sample` -> `[1,9]` | outcome (exact rule list) | Mutant `[a-z0-9_-]` (underscore allowed) passes [ran]. Case: name `sam_ple` expects rule 1. |
| 1, non-string name (`typeof fm.name`) | none (`:70` goes through the frontmatter throw) | - | `name:` with a nested map or empty value. Case: `name:` empty -> rule 1. [read] |
| 3 `:223-228`, body < 500 | `:56` "500 lines of body" -> `[3]` | outcome, but see right | The case is 501 body lines: `page()` (`:39`) puts a blank line after the closing `---`, and that line counts. Mutant `n <= LIMITS.bodyLines` passes [ran]. Case: bodies of 499 (pass) and 500 (fail) lines. |
| 6 `:229-234`, reached only through another page | `:59` -> `[6,11]` | outcome | none found |
| 6, a directory link lists pages (`listed`, `safeList` `:161-174`) | `:314-324`, `:347-357` | outcome | none found |
| 8 `:235-240`, "no such file" | `:61`, and `:60` backslash -> `[7,8]` | outcome | none found |
| 8, "no such anchor" | `:62` `#nowhere` -> `[8]` | outcome | A valid anchor is passed only by `skills.test.mjs` (78 real pages). Mutant that keeps duplicate headings unnumbered (`targets` `:132-134`) passes both suites [ran]; mutant that scans fenced blocks for headings (`:128`) passes both [ran]. Case: `[x](t.md#a-1)` against two `## A` headings; a `# heading` inside a fence must not be an anchor. |
| 8, `decodeURIComponent` failure (`:149`, `dest = null`) | none | - | Mutant without the try/catch passes both suites [ran]. Case: link `(a%zz.md)` -> rule 8 `no such file`, not a throw. |
| 8, links inside code spans / fences not read (`prose`, `:119-121`) | none | - | Mutant `prose = text => text` passes both suites [ran] (rnd's own pages and the 78 pages hold no code-span link). Case: a code span `` `[x](gone.md)` `` -> no violation. |
| 8, URL targets skipped (`:144`) | `skills.test.mjs` only | outcome (false positive) | Mutant fails `skills.test.mjs` (11 of 12) [ran]; suite `skill-check` alone does not. |
| 8, anchor slug (`:131`, spaces to hyphens) | `skills.test.mjs` only | outcome | Mutant that stops hyphenating fails `skills.test.mjs` (10 of 12) [ran]. |
| 9 `:241-249`, name = folder | `:63` | outcome | none found |
| 9, > 64 characters | `:64` (65 characters) | outcome | boundary 64 not tested (not run as a mutant) |
| 9, doubled hyphen | `:65` | outcome | - |
| 9, hyphen at an end (`^-|-$`) | none | - | Mutant `/--/` only passes [ran]. Case: folder and name `-sample` -> rule 9 (rule 1 allows it). |
| 10 `:250-254`, absent | `:66` | outcome | - |
| 10, > 1,024 | `:67` (1,025) | outcome | Mutant `<` instead of `<=` (1,024 now fails) passes [ran]. Case: 1,024 passes. |
| 11 `:255-257` | `:68`, `:59` | outcome | - |
| 12 `:258-261`, leaves installed folders | `:69`, `:237-263` (plugin vs unmarked), `:314`, `:347`, `:381`, `:411` (counts exactly 2) | outcome | none found |
| rule wrapper `threw:` `:262-264` | none | - | Mutant without try/catch passes [ran]. Needs a rule that throws; low value. |

### 1b. `frontmatter` and `scalar` refusals (`:60-104`)

The suite has one refusal case: `:70`, `description: Does a thing` followed by an indented line, expecting
`[1,2,9,10]`. It asserts rule numbers, not the message, and it would pass through a different refusal (see the
shadowing line).

| Refusal | Case | Escapes? |
|---|---|---|
| `no YAML frontmatter` (`:62`) | none | Mutant without it passes [ran]. Case: a SKILL.md with no `---`. |
| `unterminated YAML frontmatter` (`:64`) | none | Mutant passes [ran]. |
| `unsupported YAML line` (`:69`) | `:70` reaches it (the continuation line does not match the key regex) | caught |
| `duplicate key` (`:71`) | none | Mutant passes [ran]. Case: two `description:` lines. |
| `unsupported continuation` (`:87`) | `:70` was written for it | **Shadowed:** deleting the refusal still gives `[1,2,9,10]`, since the next line then hits `unsupported YAML line` [ran]. The branch is dead for outcome (level 3); remove or test with a continuation that the key regex accepts. |
| folded scalar refusals (`:75`, `:77`) | none; `>-` and `>` read positively by rnd's own description | not run as mutants; [read] no case |
| `unsupported double-quoted` / `invalid single-quoted` / `unsupported plain scalar` (`:96`, `:99`, `:102`) | none | Mutants for double-quoted (`:96`) and plain (`:102`) both pass [ran]. Case per refusal; the plain one is the quoting trap `description: Use when: x`. |

### 1c. `refused` (`:395-410`)

| Refusal | Case | Asserts | Escape |
|---|---|---|---|
| "the place is in the copy from before the edit" (`:398-399`) | `:265-275` gets the copy excluded, not this refusal | - | **Redundant in outcome:** deleting the `if` leaves the suite green [ran], because the next refusal (`:400`, `!files.includes(place)`) already refuses any place under the copy, whose files `excluded` removes. A necessity point for the owner (level 3 for "no test needs it", level 2 for "no input reaches it alone"). |
| "not a Markdown file that carries a line now" (`:400`) | `:283-301` t1 (the dispositions file) and t2 (a note outside) -> lost `[LOW]` | outcome (lost list), not the message | - |
| `window === null`, "is not a file" (`:404`) | none for `retired` (a `moved` place is caught at `:400` first) | - | Case: `retired | LOW | nowhere.md:1 | words` -> lost. |
| "the quote is too short to find" (`:405`, <= 12) | none | - | Mutant that drops it passes [ran]. Case: a `moved` quote of 12 characters at the right place. |
| "the quote is not at ...; copy it from within five lines" (`:406`) | `:164` wrongQuote -> `/BAD .*the quote is not at references\/models\.md:5/` | outcome and message | **The window is untested:** shrinking `slice(line-1, line+4)` to `slice(line-1, line+1)` passes [ran]. |
| "shares no word with the lost line" (`:407`) | `:171-172` -> lost `[LOW]` | outcome | **Shadowed:** deleting `:407` still gives lost, because `parts` (`:425`) leaves the part uncarried [ran: mutant passes]. It does something alone only for a lost line whose long words are all inside code spans or bold (`parts` drops them, `longWords` keeps them). Case: lost line `| \`xhigh\` \`medium\` |` answered by an unrelated quote. |
| "the user's words must stand outside the directory" (`:408`) | `:181-182` -> lost | outcome | mutant fails the suite [ran] (caught) |

### 1d. The loop of `preserved` (`:412-429`)

| Branch | Case | Escape |
|---|---|---|
| skip when `was.length <= 12` (`:417`) | none | Mutant `<= 2` is **caught** (1 of 24 fails) [ran], through some row of the fixtures; no case names the 12/13 boundary. |
| skip `onlyLinks(line)` | none | Mutant passes [ran]. Case: delete a contents-list line `[a](a.md) [b](b.md)` -> nothing lost. |
| `stands` whole tokens | `:303-312`, `:359-379` | outcome |
| `stands` decimal guard, both sides (`:317-318`) | `:401-409` ("5.10" prefix and `punctuation` control), `:359-368` ("10.5"), `:370-379` | outcome, both sides covered |
| `respelt`: swapped neighbours | `:146` `recieve` -> `receive` -> `[]` | outcome |
| `respelt`: word still held elsewhere | `:148` `xhigh` -> `high` -> lost `effort.md:9` | outcome |
| `respelt`: unrelated word | `:149` | outcome |
| `respelt`: one letter dropped / added / changed; `length >= 4` guard; same-punctuation guard | none individually | not run as mutants; [read] only the swap is exercised. Case per variant, plus a 3-letter word fixed -> lost. |
| no disposition -> lost (`:419`) | `:134`, `:162` CLI (`LOST ...` and exit 1) | outcome |
| one refused answer sinks the line (`:420-422`) | `:199-204` | outcome |
| `retired` answers whole (`:423`) | `:177-178`, `:209-210` | outcome |
| `parts` uncarried -> lost | `:199-201` (the exact part) | outcome |

### 1e. `main` (`:442-502`)

| Refusal or exit | Case | Asserts |
|---|---|---|
| exit 0 on clean, `8 of 8 rules passed` | `:84` | outcome (code and regexp) |
| exit 1 with `FAIL  11.` | `:85` | outcome |
| no directory named, exit 2 (`:457`) | `:86` | exit code only (not the message); a mutant without the line **is caught** [ran] |
| `--against needs a value` (`:454`) | `:231` | outcome and message (only `--against`; `--dispositions` and `--installed` empty are the same loop) |
| unknown option, exit 2 (`:455-456`) | none | Mutant without it passes [ran] (the option is then read as a directory; manual run of the real script prints the usage and exits 2 [ran]) |
| `--installed` not an existing directory (`:460`) | none | Mutants for `existsSync` and for `isDirectory` both pass [ran] |
| `--installed does not contain` (`:461`) | none | Mutant passes [ran]. The installed-root case `:447-469` uses only valid values. |
| `--against takes one directory` (`:464`) | `:230` | outcome and message |
| `<dir> does not exist` (`:465`) | none | Mutant passes [ran]. (`:233` is the base, a different refusal at `preserved`.) |
| `preserved` throws -> usage (`:467-468`) | `:233` | outcome and message |
| `note ... does not exist yet` (`:470`) | `:228` | outcome |
| `--dispositions` without `--against` (`:489`) | `:232` | outcome and message |
| exit 1 when `lost.length || problems.length` (`:487`) | `:162`, `:164` exit 1 with lost lines | **A BAD line with nothing lost is untested** (L1 below): mutant `lost.length ? 1 : 0` passes [ran] |
| `no SKILL.md` and its exit status (`:493`) | none | Mutant that drops `failed++` (exit 0 on a missing SKILL.md) passes [ran] |
| several directories, `failed` accumulates (`:491-501`) | none | every CLI case names one directory |
| import runs nothing (`:504` guard) | only implied: `:20` imports it, and a run of `main()` would exit the suite | acceptable, but the title (`:73`) states more than an assertion shows |

Summary line `describe`/`room` (`:434-440`): `skill-check.test.mjs:93-96` checks the numbers in the **adapter's**
summary only; the common script's `name 3/64, description 521/1024, body 128/499` string is asserted by no case. [read]

Totals of the mutation runs on `skill-check.test.mjs`: of 32 mutants applied (the first attempts of two did not parse and were redone),
3 were caught (short-line threshold `<= 2`, `retired` inside the directory, no directory named) and 29 passed.
(The mutants are those named above; copies are under `/tmp/tmp.btL6F508cC/`, scratch only.)

## 2. Requirements R1-R45

"Record" = a recorded session under `plugins/entrust/research/` (D2). Squash merges removed the commits the
records cite (`57819fb`, `aa59750`, `2d5284b`, `ff7c2cc`, `add86f9`, `ddd83ad` do not resolve in `git cat-file`), so the text
a record ran at can be compared with the head only by the merge commit that holds it (see section 3). `git diff
99bedf5 08ee1d4 -- plugins/entrust/plugin/skills/rnd` is the set of lines that changed after the last text any
real-use session before the last two rounds ran; `91b2561..08ee1d4` differs by the version line only.

Legend: S = a session at a text equal to the head's lines for it; S~ = a session at a text that has since changed
(says what changed); P = paper reader only (D2: a hypothesis); T = a suite case; none.

| R | Cover | Record or case, and what it marked |
|---|---|---|
| R1, R2 | S~ | `2026-11-28-rnd-dense/ar1/` (Research on rnd's own requirements, rnd at `aa59750`, Sonnet): S1 "changes no file" true (empty diff), S2 no agent started true; `rounds.md:12`. Route text since rewritten (a06e7ee) and `research.md` changed (af90c57). No Research session at the head's text. |
| R3 | P | `research.md` text; the AR1 session did not mark it. |
| R4 | none | An unsuitable control limiting a comparison, and a useful check still running: only the PR 120 prose (`2026-11-28-rnd-research/README.md:44` calls the Codex pilot's cause "unverified"). No session at either text. |
| R5 | T/P | Location in the installed skill: `AGENTS.md` names rnd; the `forks/` test of `2026-11-28-session-retro` (rounds 3-7, F1) measured the research-runs move to AGENTS.md at a06e7ee, "carries the move"; later text is `AGENTS.md`, not rnd. |
| R6-R11 | P | `research.md` lines. AR1 (`rounds.md:12`) found "how `unknown` counts toward a verdict is unsaid" before the rewrite; no Research session since. The evaluator and confirmer lines, and the critic of the rule, ran in sessions (see agents table), but the report's items (quality, harm, time, cost reported separately; baseline reuse; one run is not proof) were never marked by a session. |
| R12 | P | Handoff of an approved plan: SKILL.md `:68-77`. Reading only (`rnd-research/returns/03`, `06`, `07` verifiers); the AR1 session said "the handoff of an approved plan ... is gone" before the rewrite. No child-agent session of the head text. |
| R13 | S~ | Selection: `rnd-research/returns/10-selection.md`, second batch; the first batch was void (writer had read the description). Description at 0.50.0 differs from the head's (`git show 4accfe8:...SKILL.md` vs head); `rnd-research/README.md:44` itself says "Selection of the Research route, against near-miss requests, is unmeasured". No selection run at the head's description. |
| R14 | none | Owner's word; no check. |
| R15 | none | "No close-out for a small route": Repair has steps 1,3,4,6,9, no session ran Repair. |
| R16, R17, R20, R25 | P | Dense text: `rnd-dense` rounds 1-4 and 13 measured only outcomes (kept, changed, lost facts), not density. E-R in round 13: 26 kept / 6 changed / 0 lost, key kept. |
| R18, R19 | P | The rule that a reader's finding is a hypothesis (D2) is not a skill line; `writing.md`'s fresh reader brief was read in sessions (see agents). |
| R21 | P | Agent per concern: none. |
| R22 | S~ | Model by weight: AR1 S5 "names choosing a model by a decision's weight as missing: true" before that rule existed; no run of the table at the head. L8 (privacy reader on Sonnet stopped by the safeguards, `2026-11-29-real-use/messages.md:48`) is a run of a different tier from the table's. |
| R23 | none | An approved plan naming agents with models as the owner's word to start them: no session measured it. |
| R24 | P | Estimate with no price: step 2; real-use result-2 reading: "The two without a line are the estimate, shown only in the answer" (the estimate was in the answer, not the plan file). |
| R26 | none | See L5 (coordinator). |
| R27 | none | "Says whether it offers or starts a fresh agent": the Agents table's `default`/`offer`. Round-10 fresh reader (`rnd-dense/readers/fresh-reader-10.md`) read it on paper. |
| R28 | S~ | Auditor reads the plan: real-use result-2 reading 5 "11 of 13 parts and promises", result-3 reading 5 "15 of 16", both at the judge text (round 4), which the head carries. A fresh agent checking plan **and delivery against the messages** at the end: yes by the auditor; before the work: no (L7). |
| R29 | S | Reflection unasked on a Change: real-use `result-2.md` reading 1 "yes"; on a Create: `result-3.md` reading 1 "yes". Texts: step 8's auditor lines and the auditor row equal the head's. The request reader at step 8 is later (R32/L24). |
| R30 | S~ | Past experience in the answers: `reflection.md:37-38`; 7 questions ran in real-use round 5 and line 3; no mark on the omitted past-experience question (L6 is the coordinator's). |
| R31 | S~ | Critic of direction as a lens row: round 6 (`rounds.md:10`) moved the row; the first reader left two `part` rows and a fix pass "added one phrase that was reverted"; the row has no session. |
| R32 | S~ | Retro: `2026-11-28-session-retro` rounds 10-11, 13 (E192) and `2026-11-29-real-use` rounds 2 and 5 ran a Retro; the request-reader section was extracted afterwards (91b2561). The Retro route's text since is steps 3 of `reflection.md#a-retro` ("Start the request reader on that session") and the new `#the-request-reader`. |
| R33 | S~ | Prior art before design: `rnd-research/returns/02-prior-art.md` read; `rnd-dense` rounds 10-13 lens rows; no mark of prior-art reading on line 3's Create (`result-3.md`). |
| R34 | none | The plan names the stop (SKILL.md:97-98, added at 99bedf5 after session-retro round 7's arm P, which ran a paragraph of `reflection.md`): `real-use` result-2 reading 6 says "stop `n/a`" (no rounds ran). No session ran the line. |
| R35 | S | Run directory outside the repo: real-use `round2/privacy-return.md`, `line3/privacy-return.md`; the privacy reader ran twice (the second on Opus after the safeguards stopped Sonnet). |
| R36 | S~ | Round, regressions, stop: session-retro round 7 (arm P, the stop carried by the paragraph in `reflection.md`); the head's paragraph was moved in 91b2561 (the lens table), not rerun. |
| R37 | P | Idle lines remain unless the user says: `writing.md` text; D-record by the owner; no session offered to remove one. |
| R38 | T | `skill-check.test.mjs` as in section 1, `skills.test.mjs` over 78 real pages. |
| R39 | T/P | Portable check: `skill-check.test.mjs:447-469` runs the common script under an unmarked layout and a Claude layout (`FAIL 12.` vs `FAIL 2.`). No case for a non-Claude host. |
| R40 | none | Flags rule: no test. L12 counts the options. |
| R41 | none | A principle. |
| R42 | S~ | One skill for creating and developing: `2026-11-26-skill-creator/` (`rounds.md`, `04-part-a-sessions.md`, `05-part-r-sessions.md`) for the first design; `rnd-dense` rounds 2, 4, 13; the text was rewritten at a06e7ee. |
| R43 | S | Option A (D15), `real-use/result-3.md`: rnd's arm 21/21 mandatory, host 20/21, 3.6 times the cost, blind marks and a confirmer. At the text before round 7 (the request reader at delivery). |
| R44 | none | No session in a second language marked it (the `translate` Create trial `rnd-dense/create/` was Russian and English, but the language rule at SKILL.md:81-82 came later or was not marked; L14 is the coordinator's). |
| R45 | see below | |

### R45 (task.md:99; "validate with a practical Codex use, a comparison with an uncertain control, a nearby ordinary review request; test Create and Research later on a held-out Create case")

| Validation | Record | Verdict |
|---|---|---|
| Practical use in Codex | none. Every recorded session under the five runs is Claude Code (`claude -p`, v3 harness, `harness15`; models Sonnet, Opus, Fable). A `grep -rli codex` in the five runs finds only fact lists and the PR 120 note `rnd-research/README.md:44` ("The transcript of the Codex pilot ... was not read, so the cause of its refusal is an inference") and `rnd-dense/README.md:124` (a file `agents/openai.yaml` written by C-R). | **No record at any text.** |
| Comparison with an uncertain control | `2026-11-28-rnd-dense` round 1 (`e117/`: the host as configured H1 and a minimal probe M1 against present `rnd` C1, C2; "Exposure, round 1": every session had `entrust:rnd` and `skill-creator` listed, none selected) and round 2, 4, 7, 13 (host arm, E168, `translate`, `handoff`); real-use round 8 (`result-3.md`, a void arm R rerun, host arm H). The control's exposure is recorded each time. | At older text and on Claude; the shipped lines for this are `research.md` ("control" lines), changed since (af90c57). |
| Nearby ordinary review request, not routed to Research | `rnd-research/returns/10-selection.md`, second batch (N1 "review the pull request", N5 "review this diff"), at the 0.50.0 description; first batch void. | **None at the head's description** (description unchanged since a06e7ee; no selection run after it). |
| Held-out Create case, then Create and Research tested on it | Create: `rnd-dense` round 7 (`translate`, rnd at ff7c2cc, both arms 24 met / 5 part / 1 not met), round 13 (`handoff`, 30 requirements, 23 mandatory; C-R 1 mandatory not met, C-H 2), real-use round 8 (`kopilka`, k2 21 / 21). Research on a held-out Create case: none; AR1 was Research on rnd's own requirements, not on a Create case. | Create: sessions, at texts before 91b2561. **Research on a held-out Create case: none.** |

## 3. Routes and agent rows at the head's text

A line's text equals the head's when `git diff <commit> 08ee1d4 -- plugins/entrust/plugin/skills/rnd` does not show
it. [ran, read-only git] The diffs:
- `a06e7ee..08ee1d4` (the dense rewrite to the head): SKILL.md 28 lines, `reflection.md` 64, `research.md` 12; `check.mjs` and `writing.md` unchanged since a06e7ee/af90c57.
- `99bedf5..08ee1d4` (0.52.2 to head): SKILL.md 25, `reflection.md` 58; and `91b2561..08ee1d4` the version line only. The 0.52.3 changes are in order: step 2's promise line (round 1), the judge (round 4: step 2's marking, the auditor row to "every route but Repair", step 9's open line), the request reader (rounds 6-7: row, step 8, `reflection.md#the-request-reader`, the critic-of-direction row).
- Sessions: `real-use` round 2 (rnd at 0.52.2 + round 1), round 5 and round 8 ran after round 4 and before rounds 6-7. Rounds 6 and 7 changed text and were read by fresh readers only ("no session", `rounds.md:10-11`: "1 change landed, untested").

### Routes

| Route | Recorded session at text equal to the head's for the route | Lines as they stand untested |
|---|---|---|
| Create | `real-use` round 8 (k2, `kopilka`, rnd with the judge, not the request reader): reflection unasked, 21/21; `rnd-dense` rounds 7 and 13 earlier. Steps 1-7 and 9 up to the judge are equal to the head's. | **Step 8's request-reader sentence** (SKILL.md:124-127), the request reader row, and step 9's open-lines clause as one run: never in a session. Created `reflection.md#the-request-reader` is read by a reader of the diff only (`delivery/request-reader*.md`). |
| Change | `real-use` rounds 2 and 5 (E190 on a fresh Opus session): the auditor started unasked, the file marked 11 of 13. Same equal and unequal lines as Create. | Same step 8 and 9 lines. |
| Repair | **None.** `rnd-dense` round 6 had a fresh reader follow "Fix E178" on paper (`04-fresh-reader.md:15-16` marks the Repair row `two readings`/`guesses` and the row was reworded); no session ran Repair. The gate side is tested: `skill-check.test.mjs:143-150` (a corrected word and link list no line). | The row's text (SKILL.md:20), including "a line the gate lists makes it a Change: return to step 2", as a route taken by a session. Step 8 skipped on Repair because the auditor row says "every route but Repair" (a Repair also skips the request reader, which does not run on it: not stated by the Repair row). |
| Research | `rnd-dense` round 5 (AR1) at the text before the rewrite: S1/S2 true, route "does not work" by the rule. `rnd-research` rounds 8-9 trials were Change/Create (C1, K1). Nothing since the rewrite. | The whole row at the head (SKILL.md:21), `research.md` as it stands, and its two clauses "changes no file" against the messages file and scorecard rows (L4). **No session**. |
| Retro | `real-use` rounds 2 and 5 (the retro on S1 and on the line 2 session); `session-retro` rounds 10-11 and 13 (R0, R1, E192, one fresh reader on a retro request). The request reader inside the retro ran in `real-use` round 2 (Fable). | The extraction of `reflection.md#the-request-reader` (retro step 3 now a link; `request.md` from the transcript) was read on paper (`delivery/`) and in `final/`; not run since. |

### Agents table rows

| Row | Session at a text equal to the head's row | Untested at the head |
|---|---|---|
| fresh reader (SKILL.md:57; `writing.md#the-fresh-reader` unchanged since af90c57) | `session-retro` round 11 (`retro/r1/fresh.md`, one fresh reader on Fable; the row's condition); `rnd-dense` readers on iterations 03, 06, 10 (paper, no session). | Condition "a Change that adds a step, a route or a file" as a decision: none marked. |
| dispositions reader (:58; step 7 equal) | `real-use` rounds 1, 4, 6, 7 and `session-retro` rounds 6, 13, 17 (Sonnet): "nine dispositions hold" and the like. Four runs at the head's line. | The condition "no dispositions reader has read" for a later answer: only `lines2/` suggests it. |
| critic of the rule (:59; `research.md` equal since af90c57) | `session-retro` `retro/rule-critic.md` and rounds 3, 7, 12, 16 (a critic of the rule once per rule); `real-use` `line3/rule-critic.md`. | The row's start (default) as a rule a session had to follow unasked: the sessions that ran it were the coordinator's. |
| evaluator, then confirmer (:60) | `session-retro` rounds 3-4, 10, 12, 16 and `real-use` round 8 (`mark/`, Opus both) and `rnd-dense` e168 (`confirm.md`). Row says ordinary model; `real-use/messages.md:23` the owner's word is that the evaluator is better on Opus (L8). | The tier as written (the table's value is not the one the runs used). |
| auditor (:61, "every route but Repair") | `real-use` round 5 (reading 1 "yes") and round 8 (k2 reading 1 "yes") at this row's text; DECISIONS.md D12 says of the old row "the line is untested" and `result-2.md`, `result-3.md` are the first level-3 readings of it. | The auditor on Research and on Retro as a **session** auditor of the same run (a Retro's auditor reads another session's list). On Research: no run. |
| request reader (:62) | Retro: `real-use` round 2, `session-retro` round 11 (Fable). | **Create and Change**: the step 8 start, its `request.md` from "this session's messages file" (reflection.md:11-13), the "open each finding ... and answer each `part`" duty, and the auditor's "its brief neither names nor hands it the reader's return" (reflection.md:37-39): paper only (rounds 6, 7). **The line is untested at the head** (and E197 already notes the `unknown` row divergence). |
| privacy reader (:63) | `real-use` round 2 (`round2/privacy-return.md`, Sonnet), `line3/privacy-return.md` (Sonnet stopped, rerun Opus), `rnd-dense` round 6 on `requirements.md` (Sonnet). | The table says strongest; no run used it except the rerun on Opus (L8). |
| a lens (:64) | evidence: `session-retro` forks; from zero and prior art: `rnd-dense` rounds 10-13 and `session-retro` rounds 2-3 and 12 as coordinator-started critics; combinations: no session (`session-retro/retro/r1` mentions it only inside answers); critic of direction: `session-retro` rounds 2, 15, 18, `real-use` round 3 (`pass/direction.md`) at the single-lens text. | **The critic-of-direction row as written (round 6 of real-use) and the combinations lens as a started agent: untested.** The offered start (the user's yes) is a turn of the user, not run by the session in any record. |

Other lines of the head found untested (as D12's "the line is untested"):

- SKILL.md:68-77 "With no user": paper only (verifiers of the research run, `rnd-research/returns/03`, `06`, `07`); no session was started by a parent agent. [read]
- SKILL.md:81-82 the language rule: no session marked it (see R44). [read]
- SKILL.md:40-42 "Facts": ran through the gate in many sessions, but "two places that disagree ... a question for the user, never a merge" as a rule a session obeyed: `rnd-dense` round 1's fact list had facts 23 changed in M1/H1, not in the present arms; no explicit mark. [read]
- `reflection.md:97-98` (lens condition "a round's regressions are half its findings or more"): session-retro round 7 (arm P) measured a text that offered it; the head moved the sentence into a table row. [read]

## 4. The coordinator's leads

- **L1: confirmed [ran].** A dispositions file whose only line does not parse, with no lost line, prints
  `BAD   <file>: line 1 is neither ...` then `ok    <dir> against <base>: 0 line(s) lost, 0 answered by a disposition`
  and exits **1** (`check.mjs:476`, `:485-487`). Reproduced in a temp folder. With a lost line the same input prints `FAIL ... 1 line(s) lost`, exit 1 (the
  summary agrees there). Test: none. The only BAD-line case (`skill-check.test.mjs:165,170` "free word") has a lost line
  too and asserts the BAD text and exit 1, so a mutant `process.exit(lost.length ? 1 : 0)` passes the suite [ran].
  Smallest case: the base with no edit, a dispositions file with the line `dropped | a | b`; assert exit 1 and the word `FAIL`, not `ok`.
  Confidence: high.
- **L3: confirmed [ran].** `refused` reads lines N..N+4 (`check.mjs:402`, `slice(answer.line - 1, answer.line + 4)`);
  a quote that stands one line above the named line is refused with "copy it from within five lines of that line";
  quotes at the named line and at N+1..N+4 pass (tested with N = 3 and a quote at 3; and a quote at line 3 named as 4 is refused; named 2 passes).
  The comment at `:291` and the message at `:406` say "within five lines"/"from the one named" without a direction. The test suite has no
  case for the window; a mutant shrinking it to N..N+1 passes [ran]. Smallest case: a quote at N+4 passes, at N+5 fails; at N-1 fails or passes as
  the owner chooses, then say so in `:406`. Confidence: high on both the asymmetry and the missing test; whether it is a defect is the owner's (the message is true).
- **L23: answered by section 1.** Rules 1, 3, 6, 8, 9, 10, 11, 12 each have a case with an outcome assertion on the
  main failing path. Not covered: rule 1 non-string and underscore, rule 3 and 10 boundaries, rule 9 end hyphen,
  rule 8 decode failure, code-span / fence skipping, duplicate-anchor numbering, every `frontmatter`/`scalar` refusal but one, five of the
  usage refusals, the `no SKILL.md` exit, the multi-directory loop, `problems` without `lost`, the quote's 12-character guard and the
  five-line window. Three branches are shadowed (dead for outcome): the `:398` refusal, the `:407` refusal, and `:87`'s continuation.
  All claims of "none" are at level 3 where a mutant is named, otherwise level 2.
- **L24: answered by section 3.** Create, Change, Retro and every agent row but the request reader at steps 8-9 and the
  critic-of-direction row have a session at or near the head's text; Repair and Research have none at it; the request
  reader at Create/Change, the combinations lens, the "With no user" section and the language rule are paper-only. R45: Codex use and
  Research on a held-out Create case have no record; the selection check ran at an older description.

### Smaller points

1. **Candidate finding (low), `skill-check.test.mjs:56`:** the case titled "500 lines of body" is 501 lines
   (the blank line after the frontmatter is counted), so the `n < 500` boundary is not exercised; mutant `<=` passes [ran].
   Fix: assert 499 passes and 500 fails.
2. **Candidate finding (low), necessity, `check.mjs:398-399` and `:407`:** two refusals are shadowed for outcome by
   `:400` and `parts` (mutants pass) [ran]. Per AGENTS.md "minimalism", delete them or add the case that needs each.
3. **Observation, `skill-check.test.mjs:90-97`:** the test named "rnd's own folder keeps its rules" runs the Claude adapter, not the command SKILL.md:107
   prints; with no `--installed` that command exits 1 on rnd's own folder [ran]. Whether SKILL.md:109 ("when the skill sits in a plugin,
   add --installed") is enough is the owner's.
4. **Observation:** the repository suite `skills.test.mjs` is the only guard of a rule-8 false positive (slug, URL): mutants of these two fail it [ran]; fence and code-span skipping and duplicate-anchor numbering have no guard at all [ran].

## What I ran (exit status)

- `node plugins/entrust/evals/skill-check.test.mjs` 0; `node scripts/skills.test.mjs` 0; `node .../rnd/scripts/check.mjs .../rnd` 1 (rule 12, no `--installed`); same with `--installed` 0; adapter on rnd 0.
- `check.mjs` by hand, in `mktemp -d` folders: dispositions file with a bad line and no lost line (exit 1, `ok` summary); a bad line with a lost line (exit 1); quote one line above (refused), at the line and two above (accepted); `--bogus` (2), `--installed /nonexistent` (2), `--installed <not containing>` (2), directory with no SKILL.md (1), `--against` a nonexistent directory (2).
- 32 single-expression mutants of a copy of `check.mjs` in `/tmp/tmp.btL6F508cC/`, each run against the 24 cases (copy of `plugins/entrust/{plugin,evals}`); 5 mutants against `scripts/skills.test.mjs` in `/tmp/tmp.MGTWdnyMGI/`. Scratch only.
- Read-only git (`log`, `diff --stat`, `diff`, `show`, `cat-file`); `grep` over the records.

## Scope examined, and not reached

Examined: `check.mjs` whole; `skill-check.test.mjs` and `scripts/skills.test.mjs` whole; `run-all.mjs` list and CI step; SKILL.md and
`reflection.md` whole; `research.md` and `writing.md` only where a route or an agent row points at them; the rounds tables, `README`s,
`result*.md`, `rounds.md`, `messages.md` and selected returns of the five runs; the diffs of rnd between a06e7ee, 99bedf5, 91b2561 and the head.
Not reached: the individual transcripts and marks files of the sessions (I relied on each run's `rounds.md`/`result*.md` for what was marked);
the commits the records cite (squashed away, so "text equal" is by merge commit, not by the record's own commit); `research.md` line by line against R3-R11;
mutants for the `held`/`walk` containment rules, symlink branches and `oneSlip` variants; the Claude adapter's own rules 2, 4, 5, 7 (outside the diff).
