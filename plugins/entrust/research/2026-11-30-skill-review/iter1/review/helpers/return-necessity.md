# Necessity helper's return: rnd at 08ee1d4

Direction: necessity. Paths are under `plugins/entrust/plugin/skills/rnd/` unless they start with `plugins/`, a root
file, or `research/` (= `plugins/entrust/research/`). Levels as `AGENTS.md` defines them. "[ran]" means a run of
mine, listed at the end; "[read]" a reading. On the Markdown pages, D2 applies: a point marked [read] is a
prediction; a point resting on a session cites its record.

I did my own pass first. Then I read the coordinator's leads and, at the end, grepped the other helpers' returns for
overlaps. The design helper's G9 (`return-design.md:168-186`) reaches N1 independently. The tests helper
(`return-tests.md:86`, `:91`, `:266`) reaches N4 and the `:407` shadowing independently. I note where my evidence
adds to theirs.

## A. Candidate findings, ranked

### N1. The gate's code-span exclusion in `parts` serves a rule the dense rewrite retired, and lets a changed value cell pass. Level 3. Confidence high

- Kind: candidate finding (necessity: the premise is contradicted). Places: `scripts/check.mjs:309`, `:299-300`.
  The test case that pins it is `plugins/entrust/evals/skill-check.test.mjs:173-176`.
- Its stated premise, `:299-300`: "A code span is left out because a copy that contradicted its owner is answered
  with the owner's line, whose value differs".
- The rule that premise served was 0.49.0's Change step 3: "Where two files disagree on a value, the owning file
  keeps its value and the other links it" (`git show 4595405:…/rnd/SKILL.md`, lines 178-179). The dense rewrite
  retired it under the standing word: `research/2026-11-28-rnd-dense/dispositions.md:156-157`,
  "retired | SKILL.md:178 | messages.md:15 …". a06e7ee also removed its copy from `main`'s printout (the hunk at
  `:478`).
- The rule at head says the opposite. `SKILL.md:41`: "Two places that disagree, each in any file, are a question for
  the user, never a merge". `SKILL.md:40`: "A value changes only on the user's words naming the new value."
- Who depends on the exclusion [ran]: I turned it off (code spans kept in `parts`). Exactly one suite case failed:
  "a copy that contradicted its owner, answered with the owner's line" (`skill-check.test.mjs:173-176`). This
  settles G9's "Unknown: whether a suite case depends on the exclusion". `scripts/skills.test.mjs` was unchanged.
- What it costs [ran], in a `mktemp -d` case:
  - before: `| refuter | \`xhigh\` | the strongest model |`
  - after: `| refuter | \`medium\` | the strongest model |`
  - answer: `moved | references/effort.md:5 | references/effort.md:5 | | refuter | \`medium\` | the strongest model |`
  - At head the gate prints `ok … 0 line(s) lost, 1 answered by a disposition` and exits 0. With code spans kept,
    it prints `LOST … no \`moved\` line carries: \`xhigh\`` and exits 1.
  - The same loss was recorded before. In v2's Part A, a fact was lost "with a value changed inside a code span the
    gate leaves out" (`research/2026-11-26-skill-creator/10-v2.md:118-120`, level 3). `ISSUES.md` has no entry for
    it (grep "code span": none).
- A correction to G9's "the gate carries `SKILL.md:40`" [ran]. A part counts as carried when any one of its words
  is shared (`:425`, E180's mechanism). So with code kept, a value inside a mixed part still passes:
  `| refuter | \`xhigh\` on the strongest model |` → `` `medium` on … `` exits 0 either way. The fix narrows the
  hole to value-only cells and parts. It does not close it. Step 7's reader stays the check for the rest.
- Removal followed through. These exist only for the exclusion: the `` `[^`\n]*`| `` alternative in `:309`, the
  first clause of `:299-300`, and the test case `:173-176`. That case would become the value-cell case above,
  expecting `LOST`.
- These are kept, each with its own job:
  - the bold-run exclusion (`:300-301`, a renamed step). No test pins it: turning it off leaves both suites green
    [ran].
  - `retired` answering the whole line (`:423`);
  - the code-span blanking of `prose` (`:121`), which serves links, not `parts`.
- Required behaviour the removal keeps: `SKILL.md:40-41`. A contradicting copy now goes to the user and is answered
  `retired` with their words.
- Smallest fix: drop the code-span alternative from `:309`; drop or rewrite the first clause of `:299-300`; turn
  `skill-check.test.mjs:173-176` into the value-cell case.

### N2. The typo tolerance passes a changed code-span value with nothing listed, and the agent its header names as the catcher no longer exists. Level 3. Confidence high on the facts; the fix is the owner's

- Kind: candidate finding plus a question for the owner. Places: `scripts/check.mjs:276-278`, `:340-354`, `:417`.
- Premise, needed: the Repair route runs the gate (`SKILL.md:20`: "1, 3, 4, 6, 9; a line the gate lists makes it a
  Change"). v2's CP1 rule, written before its result, demanded the gate "lists nothing for a typo or link fix"
  (`research/2026-11-26-skill-creator/10-v2.md:74`). Test reason `skill-check.test.mjs:144`: "the route for a typo
  or a link runs this list…".
- Without `respelt`, a typo fix is listed, and by `SKILL.md:20` the Repair becomes a Change: plan, wait, auditor,
  request reader. This corrects lead L10's "a typo fix lists one line that a `moved` answer could carry".
- Real use [ran]: turning `respelt` off changed nothing on five real release deltas of rnd (replay below). No typo
  Repair is in rnd's history.
- The hole [ran]:
  - before: ``A refuter runs at `xhigh` effort on the strongest model the host offers.``
  - after: the same line with `high` in place of `xhigh`, which was the last `xhigh` in the tree.
  - Result: `ok … 0 line(s) lost, 0 answered`, exit 0. The value changed with no line listed. No disposition, so
    step 7's dispositions reader never starts (`SKILL.md:58`). On Repair, no other agent runs.
- The header accepts the hole: "the quality read is what catches it" (`:278`). rnd at head has no quality read:
  grep "quality" over the skill gives only `:278` and `references/research.md:145`. The quality critic went with
  `critics.md` in 0.52.0 (`plugins/entrust/CHANGELOG.md:156-158`). This confirms lead L20 from the necessity side.
  The tolerance's accepted risk now rests on a mechanism that is gone.
- Nothing requires the tolerance inside code spans. CP1's typo is a prose word ("recieve",
  `skill-check.test.mjs:100`, `:146`), and values are written in code spans.
- Question for the owner, with my recommendation: exempt tokens that stood inside a code span from `respelt`.
  - What it costs: a typo inside a code span (a command, a path) would then make a Repair a Change.
  - Alternative: keep it as is, and make `:278` name the residual risk as accepted rather than name a catcher that
    does not exist.
  - Either way, fix the sentence at `:278`.

### N3. `--installed` was born without the Flags sentence that its two sibling flags carry. Level 1 for the text, level 3 for what breaks. Confidence medium-high

- Kind: candidate finding (`AGENTS.md:73-75`). Place: `scripts/check.mjs:17-20`.
- The header has the sentence for `--against` and `--dispositions`: who sets it, why the default cannot decide, what
  breaks. For `--installed` it says nothing.
- The three parts exist, but in three places:
  - Who sets it: `SKILL.md:109`, "When the skill sits in a plugin, add `--installed <plugin-root>`", and `:46`,
    "Callers that know a wider installed root pass it".
  - Why the default cannot decide: only in the test reason `skill-check.test.mjs:447`, "the portable checker cannot
    infer an unmarked host layout or a target host", and in CHANGELOG 0.49.0, "when its layout is not detectable"
    (`plugins/entrust/CHANGELOG.md:397`).
  - What breaks [ran]:
    - `check.mjs plugins/terse/plugin/skills/rewrite` exits 1 with 32 rule-12 violations, every link to
      `plugins/terse/plugin/references/`. With `--installed plugins/terse/plugin` it exits 0.
    - rnd itself exits 1 without the flag, on a sibling's page (`../codex/SKILL.md:193: ../../README.md leaves the
      installed folders`). With the flag it exits 0. The tests helper ran the same (`return-tests.md:18-19`).
    - The gate also lists a line moved into a plugin-level shared page without it (`skill-check.test.mjs:381-399`).
- The Flags rule existed when the flag was born: it is in `AGENT.md` at 4595405, line 55.
- Smallest fix: one sentence after `:20`. For example: "`--installed` names the folder the host installs as the
  plugin; the agent sets it, because the common check cannot detect a host's plugin layout, and without it every
  link to the plugin's shared pages fails rule 12 and a line moved into one is listed as lost."

### N4. The "copy from before the edit" refusal at `check.mjs:398-399` only changes a message. Level 3. Confidence high

- Kind: candidate finding (necessity: contradicted). Places: `scripts/check.mjs:398-399`, beside `:400`.
- `excluded` (`:382-383`) already keeps every file of the base out of `files` (`:388`). So a `moved` place inside
  the base always fails `:400` as well.
- [ran]:
  - A `moved` answer whose place is in the base copy prints "the place is in the copy from before the edit" and
    exits 1.
  - With `:398-399` deleted, the same answer prints "the place is not a Markdown file that carries a line now" and
    exits 1.
  - Both suites stay green with it deleted.
- Removal followed through: only the message string exists for it, and no test names it. Kept: the refusal itself
  (`:400`) and the exclusion (`:377`, `:382-383`).
- The tests helper agrees (`return-tests.md:86`, `:266`). Smallest fix: delete `:398-399`. Alternatively, keep it as
  a message by choice and say so. It is an idea at most.

### N5. Only SKILL.md's directory links are expanded, and that hides 12 two-level reaches in terse from rule 6. Level 3. Confidence medium on the finding, high on the facts

- Kind: question for the owner (necessity: the premise is unstated). Places: `scripts/check.mjs:173-174`, with
  `:159-160`.
- Test `skill-check.test.mjs:347-348`'s title says the listed pages are "not added to the walk". Its reason covers
  only the rule-12 half: "rule 12 never read them".
- [ran] With directory links listed on every page (`safeList(l.dest)` in place of
  `from === skill.file ? … : [l.dest]`):
  - one suite case fails (`:347-357`);
  - `scripts/skills.test.mjs` fails rule 6 twelve times: terse `audit` reaches 10 genre pages and `clarity` 2 "only
    through `plugins/terse/plugin/references/rules.md:21`". That line links "[genre notes](genres/)".
- So the special case keeps the repository green while a model following `rules.md`'s link reads genre pages two
  levels from SKILL.md. That is the exact case rule 6's quote forbids ("Keep references one level deep",
  `:231-232`). The same pages linked one by one from `rules.md` would fail rule 6.
- What the owner decides: whether genre notes are meant as references. If they are, the special case is hiding
  terse's layout from rule 6, and terse decides. If they are not, the case is right, but its reason is unwritten.
- Smallest move: a reason sentence at `:173`, or the uniform listing plus a terse change. Either way, not a silent
  keep.

## B. Questions for the owner

### Q1 (L8, confirmed with corrections). The Agents table's models for the evaluator and the privacy reader. Level 1. Confidence high

- Places: `SKILL.md:60` (evaluator: ordinary), `:63` (privacy reader: strongest), and the tier rule `:50-53`.
- Correction to L8:
  - The evaluator's `ordinary` was put to the owner once. The owner closed it: "the model by weight stays, and goal
    item 4 is closed" (`research/2026-11-28-session-retro/messages.md:60`, item 20).
  - That was on the recommendation "close" (`research/2026-11-28-session-retro/direction/critic.md:199`), after
    `forks/candidate-critic.md:161` had found that "Who gives the marks a result rests on takes the strongest"
    contradicts the row. That test's datum: "the Sonnet evaluator's marks moved on 4 of 9 checks under the Opus
    confirmer, none changing a result".
- Later, for line 3 only, the owner said "the privacy reader is better on Sonnet, and the evaluator better on Opus"
  (`research/2026-11-29-real-use/messages.md:23-25`). Item 13 then records "The question of rnd's models for the
  privacy reader and the evaluator was not answered" (`:32-33`), and `:46` is unchecked.
- Evidence on each side:
  - Evaluator on a heavier model: D6's own evidence says "the blind marks ran lighter than their weight" (D6;
    `research/2026-11-28-rnd-dense/rounds.md:94`).
  - Privacy reader on the strongest: two runs, cited in
    `research/2026-11-28-rnd-dense/returns/architecture-critic-restoration.md:61-63`: v8's audit marks a light
    model's privacy read "done by pattern", and v7 overstated what was public; "a push is not undone".
  - Privacy reader on Sonnet: Sonnet was stopped by its safeguards in line 3 (`real-use/messages.md:48`).
- Structural point: `SKILL.md:50-52` offers two tiers, cheap and top. The owner's "Opus" is the strong tier
  (`claude/references/models.md:10`), which the table cannot name unless the user names it (`:52-53`).
- Question: does the table follow item 9? If it does, the tier rule needs a middle tier, or the two rows name one.

### Q2 (L14, confirmed). The language rule's second half has no recorded word of the owner. Level 1. Confidence medium

- Place: `SKILL.md:81-82`. `research/2026-11-28-rnd-dense/requirements.md:111`, row 53, says: "the coordinator's
  list of gaps …; no message of the sources above states it".
- The restoration critic says the first half is done unprompted: "D1 and D2 answered in the user's language with no
  line (level 3)". It calls the files' language "the part a session could miss", and it asserts "The owner gave
  words for the rule" (`returns/architecture-critic-restoration.md:48`, `:58-59`). The words it means are in
  private files I cannot check.
- The two records disagree. No run shows the second half failing. Per `writing.md:12`, the first half is a line the
  model does not need.
- Question: is the rule the owner's? If it is not, the cost is one line read in every run. Without it, a skill's
  files would follow the user's language and not their neighbours'.

### Q3. The lens row puts every lens on the strongest model; 0.49.0's owner-confirmed tiers had three of them on the executor. Level 1. Confidence medium, low stakes

- Place: `SKILL.md:64`.
- The earlier tiers: `research/2026-11-26-skill-creator/13-next.md:17-19`, "The audit, combinations, evidence and
  prior art move to the executor tier". The owner confirmed "the roles on the executor tier" (`:33-35`).
- The architecture critic notes the scorecard "is how … the lenses' tier was set"
  (`returns/architecture-critic-reflection.md:38`).
- No decision names the change. D6 rejects "every role on the cheap tier" and "the strongest tier throughout", and
  names no lens.
- Cost: every accepted lens runs on the top tier. It is visible at the offer, and the user can name another model
  (`SKILL.md:52-53`).
- Question, or keep. The auditor's own tier (L9) stands confirmed; see section D.

### Q4. `skillAt`'s `skips` option changes no result anywhere. Level 3. Confidence high on the fact; the caller owns the choice

- Places: `scripts/check.mjs:50`, `:193-194`, `:212`. Its one supplier is `scripts/skills.test.mjs:40`
  (`skips: agent`).
- [ran] With `skips` ignored, both suites are green and the suite still reads 78 pages.
- For that caller, `follows` already refuses agent files, so in `held` `skips` repeats `heldFollows` (`:53`). It acts
  only in `:212`, on a SKILL.md that links an agent file directly. No page links one (grep for `agents/` links:
  none; `plugins/entrust/plugin/agents/relay.md` is the only agent file).
- Idea: drop `skips` from `skillAt` and from the suite. Kept: `follows`, which keeps agents out of the walk and out
  of `held`.
- What is lost: a future direct link to an agent file would be read as a page, its links checked by rule 8. That is
  arguably right.

### Q5. `preserved`'s injected `makeSkill` serves a call no page makes. Level 3. Confidence medium, low stakes

- Places: `scripts/check.mjs:371`, `:387`, `:467`.
- [ran] With `preserved` forced to `skillAt`, exactly one case fails: the adapter case `skill-check.test.mjs:447-469`
  (`hostBefore`: `check-skill.mjs <skill> --against <base>` without `--installed`).
- No page instructs that call. Step 6 runs the common `check.mjs` (`SKILL.md:114`) with `--installed` (`:109`), and
  `claude/references/external.md:89-91` names only the format check.
- Keep it for the adapter's `--against`, or drop it with that case's half. The owner's or the design helper's call.

### Q6. The try/catch per rule (`scripts/check.mjs:262-264`) has no recorded basis and no test. Level 3. Idea only

- [ran] With it removed, both suites are green: no real page or case throws inside a rule.
- [ran] When I broke `contained` (lexical only), it turned the resulting crashes into `threw:` violations (rules 5
  and 12 in the clean-skill case).
- Without it, a throwing rule crashes the CLI with exit 1 and a stack, and the other rules are not printed. A
  failure stays a failure.
- The adapter repeats it (`claude/scripts/check-skill.mjs:87-89`). Harmless. I recommend no change.

### Q7. The request reader at delivery leaves out Research. Level 1. Low stakes

- Places: `SKILL.md:62`; `reflection.md:17` ("or on Research the answer").
- The owner's word is "include the request reader at delivery, not only in a retro" (`real-use/messages.md:32-33`).
  The writer's brief read it as "work that changes a skill, Create and Change, too"
  (`research/2026-11-29-real-use/delivery/request-reader-2.md:11`, quoting it).
- Research delivers an answer, and the brief already handles one. Whether Research's delivery is included is a
  reading of the coordinator's, not the owner's.

## C. Corrections of the working record (blocks of `working-record.md`)

- Block 108 (header spec, fix): add two stale sentences to its reasons. `:278`'s "the quality read is what catches
  it" (N2), and `:299-300`'s premise (N1).
- Block 109 (`collapse`/`parts`, keep → fix): N1. Also, its bold-run exclusion is pinned by no test [ran].
- Block 112 (`respelt`, keep): its basis is `SKILL.md:20` plus CP1 (`10-v2.md:74`). It is needed. Its code-span
  reach and the stale catcher are N2.
- Block 115 (`refused`, question):
  - `:398-399` is removable (N4).
  - `:407` is shadowed by `parts` for every suite case [ran]; the tests helper says the same. It still has a job: a
    line whose long words all sit in code spans or bold runs has no parts, so only `:407` asks a `moved` quote to
    share one. Keep it, and add a case for it.
  - The window `:401-402` is needed. Real quotes span lines: `research/2026-11-28-session-retro/e192/dispositions.md`
    quotes `reflection.md`'s three-line retro step, and `real-use/judge/dispositions.md` a two-line bullet. No test
    pins the window: making it one line leaves both suites green [ran].
- Block 114 (`preserved` start, keep):
  - `apart` is needed for a base copy kept as a sibling skill folder. With it off, only "a sibling snapshot and
    excluded page…" fails (`skill-check.test.mjs:422-431`) [ran].
  - The case titled "a copy from before the edit that lies inside the checked folder…" (`:265-275`) passes without
    `apart`. In its layout `near` (`:380-381`) already drops the copy, since the copy's folder holds no SKILL.md.
    This is a lead for the tests helper.
- Block 87 (`skillAt`, keep):
  - `bound`: its supplier is the suite (`skills.test.mjs:38`). Today it adds one page, `plugins/entrust/plugin/README.md`
    (reached by `codex/SKILL.md:193`) [ran].
  - `follows`: the suite needs it; with it ignored, `skills.test.mjs` fails rule 6 [ran].
  - `installed`: needed (N3).
  - `heldFollows`: needed; pinned with `held`.
  - `skips`: Q4.
- Block 95 (`walk`, keep): the `from === skill.file` special case is N5.
- Block 96 (`held`, keep):
  - With rule 12 reading the walk's pages instead, two cases fail (`:347-357`, `:381-399`) [ran], and the
    repository's pages are unchanged. The basis is the owner's PR 118 finding 7, "the pages a directory link lists"
    (`research/2026-11-26-skill-creator/13-next.md:193-194`).
  - The repository's real directory links are `plugins/terse/plugin/skills/rewrite/SKILL.md:63` and
    `rethink/SKILL.md:23`. With listing off, `skills.test.mjs` fails rule 6 [ran].
- Block 107 (try/catch, keep): its premise is unknown, so the verdict is `question` or idea (Q6).
- Block 118 (`main` start, keep):
  - The three injected parts have one supplier, `check-skill.mjs:94-95`. They are needed by R38.
  - The header `:23-25` names three exports. check.mjs exports thirteen: the adapter imports twelve
    (`check-skill.mjs:6`), and `preserved` is the test's. This is a lead for design: the page says less than the
    code does.
- Block 119 (`--installed` checks, fix): E185 still holds at head [ran]. `check.mjs plugins/terse/plugin/skills/translate
  --installed plugins/terse/plugin` prints "--installed does not contain …" and exits 2; without the flag it prints
  "no SKILL.md" and exits 1. The refusals at `:460` and `:461` are pinned by no test [ran]. Their premise: a wrong
  root would leave rules 6 and 8 silent on reference pages while rule 12 fails loudly [read].
- Block 16 (evaluator) and block 19 (privacy reader), question: keep `question`, with Q1's corrected basis.
- Block 17 (auditor, keep): the basis is the owner's confirmation in `13-next.md:33-35` (L9 refuted).
- Block 25 (language, question): confirmed (Q2).
- Block 43 (the answers, keep): see L6 under section D. R30 asks for past experience, and no question carries it.
- Block 20 (lens row, keep): add Q3.
- E180 addresses: they resolve at 4595405, and at head they sit one line up. The header is now `:292-294`, the
  shared-word lines `:403` and `:407`. Its substance holds [read]. A note for the ledger, not a new defect.

## D. Bases of the page mechanisms (item 1)

Each row names its basis among R1–R45, the decisions and the recorded runs. "Own text only" means no source outside
the skill states it.

| Mechanism | Basis | Verdict |
|---|---|---|
| Create, Change | R42 (`skill-creator/01-requirements.md:37`) | needed |
| Repair | 0.49.0's small route and "Repair is for a typo or a link" (`CHANGELOG.md:404-409`); the owner removed its close-out (`task.md:31`) | needed |
| Research | R1, R2, R5 (PR 120, `task.md:9-17`) | needed |
| Retro | R32 (`requirements.md` row 35); E192 (`CHANGELOG.md:115-120`); D3 | needed |
| Step 2, the messages file | input of the auditor (`reflection.md:44-45`), the request reader (`:13`), step 7's reader (`SKILL.md:120`) and `retired` (`:117`); session-retro item 19 (requirements are in the messages files) | needed |
| Step 2, promise and plan-part lines | owner item 5 (`real-use/messages.md`, "keep it all in notes"); `live-design.md`; judge run (`CHANGELOG.md:84-91`) | needed |
| Step 2's wait | root D4: "rnd's step 2 still waits for the word on a plan"; rewording it rejected | needed |
| Step 2's plan bullets: agents with models, rough estimate, rounds' stop | root D1 and E183; D5; D4 | needed |
| Step 2's plan bullets: Create's sources, a rewrite's list of what goes | R33 and part 11 of `architecture-critic-reflection.md:44`; owner items 11-12, `CHANGELOG.md:204-205` ("made to happen on a copy") | needed |
| Facts' three bullets | v1 lost facts while merging (`CHANGELOG.md:455-456`); v2 "a value changed when moved" (`:473`); I3, a value changed under a "decide" reply (`10-v2.md:239`); sessions cite it first (`architecture-critic-restoration.md:28-30`) | needed. E186 finding 4 was `hit` (`r13/process-confirm.md:41`): known |
| Gate (step 6) | D8: "the gate's command ran in 18 of 19 recorded Change sessions"; v1's loss | needed |
| Dispositions file and reader (step 7) | E180, level 3 (23 of 40); `rnd-dense/rounds.md:16`, 5 of 20 `moved` answers carried changed values and the reader caught them; `direction.md:126`, the reader "caught fact 23 on Sonnet" | needed, ordinary model with a run |
| Agents, fresh reader | R27 (row 29); D2; D11; condition taken from the old architecture critic's (`4595405 SKILL.md:185`) | needed |
| Agents, critic of the rule | 0.52.1: three faults in round 13's rule (`CHANGELOG.md:146-150`); D2 | needed |
| Agents, evaluator then confirmer | `research.md`, "Assess"; 13-next "one reader and one confirmer" | needed; model: Q1 |
| Agents, auditor | D3, D12; tier confirmed by the owner (`13-next.md:33-35`) | needed |
| Agents, request reader | 0.52.1 retro (`session-retro/rounds.md:15`, R1 5 of 5 against R0 2); owner item 13 | needed; Research: Q7 |
| Agents, privacy reader | D7, R35; model: Q1 | needed |
| Agents, a lens | D3, D9, D17 | needed; tier: Q3 |
| With no user | R12 (`task.md:17`); AR1 found "the child-agent handoff is gone" (`rnd-dense/rounds.md:12`); the no-scope bullet came from a fresh reader's reword (`CHANGELOG.md:183-188`) | needed |
| Language rule | own text, plus a critic's unverifiable claim | Q2 |
| research.md, every section | moved from root `RESEARCH.md` (716aa5d, PR 97) under R5 and root D3, every rule kept (`CHANGELOG.md:190-193`). PR 120 added: the evidence table (R3), its own copy of the tree, the first session read first, a stop before irreversible acts (R4), delivery and availability kept apart (R6, R10), a requirement failed by every arm (R8). Later additions: the critic of the rule and one evaluator's pass (0.52.1); `unknown` unsaid counts as `false` (AR1's gap, 0.52.0) | needed. Idea: `:4-5`'s example path "exists only in this repository's checkout" carries no rule and is the one caveat on the page (L21 is design's) |
| reflection.md, the answers' seven questions | `skill-creator/14-reflection-questions.md`: C7, C8, C9, S5, S4, S9 and O2 "found most" (provisional, the coordinator's marks); restoration "the seven verbatim" (`architecture-critic-restoration.md:106`) | needed. L6: see below |
| The auditor's seven tables | `architecture-critic-reflection.md` parts 1-4 and 13, plus "already back" (`:55-57`); restoration (`architecture-critic-restoration.md:118-130`) | needed |
| Five lenses | evidence and from zero: pilot, 4 of 5 taken each; prior art: the gate's prototype, R33; combinations: "on the owner's word; the evidence is the weakest" (part 7); critic of direction: D17, R31 | needed |
| Rounds, regressions, stop | D9, D4 | needed |
| Lens return form, merge rule, two-empty-rows brake | parts 6, 8 and 9 (owner-approved return, D3) | needed. The brake has never fired |
| Scorecard | part 5; D3 ("returning the scorecard alone" rejected) | needed |
| A retro | R32, E192, 0.52.1 | needed |
| The record and the privacy reader | D7, R35, `AGENTS.md` "private by default" | needed |
| writing.md sections | D1 (What earns a line, Dense, Structured); D8 (A concern beside the work); D2 and D11 (The fresh reader); `AGENTS.md` minimalism and the owner's rows 16-17 (Removing beats adding) | needed |

L6 (behavior's lead), confirmed from the bases:
- R30 (`requirements.md:71`, the owner's row 33) asks for "how its past experience and its present state shape its
  reading among them".
- The owner's own past-experience question O1 is in `14-reflection-questions.md`, but not among the seven "that found
  most". `reflection.md:37-38` (Q7) carries only the present state.
- No decision drops O1. The owner's row names it.

## E. `scripts/check.mjs`, guard by guard (item 2)

"Suites" means both suites in a copy of 08ee1d4 with one guard turned off [ran]. "Real" means the gate replayed on
rnd's five release deltas 4accfe8→a06e7ee→af90c57→99bedf5→91b2561→0876dca, which list 1127, 3, 12, 17 and 1 lines at
head [ran].

| Guard / option | Premise and who supplies it | Off: what changes | Verdict |
|---|---|---|---|
| `contained` realpath (`:38-44`) | Symlink escapes. Tests `:411-420`, `:433-445` (short reasons, no record of who asked). Also makes a missing path not contained, the source of E185 | Suites: 3 cases fail, including the clean-skill case (missing files then read, rules 5 and 12 "threw"); the repository is unchanged (no symlink under `plugins/`) | needed for existence. The symlink half guards a conceivable input: `question`, cheap |
| `skillAt` options (`:47-55`) | One supplier each: the suite (`bound`, `follows`, `skips`, `installed`); the adapter (`installed`) | `follows` off: rule 6 fails in the repository. `bound` off: one page fewer (the README). `skips` off: nothing | `skips`: Q4. The rest needed |
| `frontmatter` and `scalar` refusals (`:62-102`) | Moved with the repository's own reader (`418a605:scripts/skills.test.mjs`, "Anything else is refused, not guessed at"), under R38. Rules 1, 9, 10 and Claude's 2 count lengths | Not mutated. One refusal is pinned (`:70`, a two-line plain description). No real SKILL.md trips one (the suite is green) | needed |
| Directory listing (`:161-164`, `:168`) | Owner's PR 118 finding 7; terse's `rewrite/SKILL.md:63` and `rethink/SKILL.md:23` | 3 cases fail; the repository fails rule 6 | needed |
| SKILL.md-only listing (`:174`) | Unstated | 1 case fails; the repository fails rule 6 twelve times | N5 |
| `held` beside `walk` | Owner finding 7; test `:348` reason | 2 cases fail; the repository is unchanged | needed |
| try/catch per rule (`:262-264`) | Unstated | Nothing | Q6 |
| 12-character floor (`:417`) | CP1 "at most 5 candidates each" (`10-v2.md:74`) | 1 case fails (headings of a deleted file). Real: +29 on the dense rewrite, 0 on the four small deltas. Across every installed page, lines of 1-12 collapsed characters include no table data row, only 6 table headers [ran] | needed; costs nothing observed |
| `onlyLinks` (`:305`, `:417`) | Header: "a contents list" | No case fails. Real: +11 on the dense rewrite (contents lists), 0 on the small deltas | needed on a rewrite; unpinned (tests lead) |
| Decimal guards of `stands` (`:317-318`) | The owner's PR 118 finding 2, "whole-token comparison" (`13-next.md:193-194`) | 3 cases fail; real: 0 | needed |
| `respelt` (`:330-354`) | `SKILL.md:20`, CP1 | 1 case fails; real: 0 | needed; N2 |
| Copy inside and dispositions exclusion (`apart`, `:377`, `:382-383`) | Test reasons `:266` (a run, its record not found under `research/` by grep) and `:284` (owner finding 1) | 1 case fails (the sibling snapshot) | needed. The copy-inside case does not exercise it (section C) |
| `:398-399` | Duplicate of `:400` | Message only | N4: remove |
| Siblings as "the files now" (`:380-388`) | `writing.md:53-54` (remove a duplicate whose owner stands elsewhere); E176 moved rnd's Claude commands into the adapter, a sibling (`CHANGELOG.md:397`). The loose-file exclusion is test `:327`'s reason | 2 cases fail; real: 0. No recorded `moved` answer cites a sibling: grep over the 20 dispositions files in `research/` | needed [read]; never yet exercised in a real run |
| `parts` (`:309-310`) | Test `:187`, a pilot session lost a second fact. Code spans: the retired rule (N1). Bold: `10-v2.md:60` (e5b9865) | Code: 1 case fails. Bold: nothing | `parts` needed; code: N1; bold: unpinned |
| Five-line window (`:401-402`) | Quotes that wrap across lines | Nothing | needed (real quotes span lines); unpinned |
| `main`'s three injected parts (`:442`) | `check-skill.mjs:94-95`, R38 | (not mutated) | needed |
| `makeSkill` into `preserved` (`:467`) | Only an uninstructed adapter `--against` | 1 case fails | Q5 |
| Usage refusals (`:454-465`, `:489`) | Test `:215`: "both pilot sessions … got the bare usage text". E185's issue text cites `:465` as the model | Unknown option, missing directory, the two `--installed` checks: no case fails when removed. Needs-a-value, two directories, `--dispositions` alone, and no snapshot are pinned (`:224-233`) | needed (a recorded basis for clear refusals). The four unpinned ones are a tests lead. `:461` carries E185 |

## F. The Flags rule (item 3)

| Flag or option | Who sets it | Why the default cannot decide | What breaks | Where |
|---|---|---|---|---|
| `--against` | yes | yes | yes | `check.mjs:17-19` |
| `--dispositions` | yes | yes | yes | `check.mjs:19-20` |
| `--installed` | `SKILL.md:109`; `check.mjs:46` | test reason `:447`; CHANGELOG | not stated; [ran] above | N3 |
| `skillAt` `bound`, `follows`, `skips` | "a repository's own suite" (`:23-25`) | "add which skills it reads and what else its walk covers" (`:24-25`), partly | not stated | partial. `skips` changes nothing (Q4) |
| `skillAt` `installed` | `:46` | `:46`, partly | not stated | as for `--installed` |
| `main`'s `check`, `makeSkill`, `describe` | not stated in check.mjs (the adapter is its only caller) | — | — | Code seams for one caller each, needed by R38. Whether the Flags rule reaches function parameters is a judgement. Idea: name the adapter in `:23-25` |

## G. Removals followed through (item 4)

- N1:
  - What goes: the code-span alternative at `:309`, the first clause of `:299-300`, and the case
    `skill-check.test.mjs:173-176`, rewritten to expect `LOST`.
  - What stays: bold exclusion, `retired` whole-line, `prose`'s code-span blanking.
  - Required behaviour kept: `SKILL.md:40-41`.
  - Nothing else reads `parts` but `:425` and the CLI print at `:473`.
- N4:
  - What goes: `:398-399` and its message.
  - What stays: `:400`, `apart`, `excluded`.
  - Required behaviour kept: a place in the base is refused [ran].
- Q4, if taken:
  - What goes: `skips` (`:50`, `:193`, `:194`, `:212`) and `skips: agent` in `scripts/skills.test.mjs:40`.
  - What stays: `follows`.
  - Required behaviour kept: the suite's "agent files … are not read" holds for every link that exists [ran].

## H. Leads L8–L14

- L8: confirmed as Q1. Correction: the owner closed the evaluator's tier on 2026-11-29 (`session-retro/messages.md:60`).
  It reopened, unanswered, after real-use item 9.
- L9: refuted. The owner confirmed the auditor's executor tier (`skill-creator/13-next.md:17-19`, `:33-35`), and
  audits on Sonnet have run since (`real-use/rounds.md:6-7`; `rnd-dense/rounds.md:203`). Experiment B's Sonnet audit
  missed its own rule, 6 of 9 against 7 (`13-next.md:46-48`), and the owner still confirmed the tier.
- L10: refuted in part. The tolerance is needed: without it a typo Repair becomes a Change (`SKILL.md:20`), not "one
  `moved` answer". Its reach into code-span values is N2.
- L11: needed.
  - The layout's producer is a session that departs from Terms (`SKILL.md:32-34`); test reason `:266` cites such a
    run, and its record was not found.
  - The guard keeps the gate, D8's carrier, from passing every cut.
  - `:398-399` inside it is N4.
  - Its titled case does not exercise it (section C).
- L12: confirmed for `--installed` (N3). The `skillAt` and `main` options are partial; see section F.
- L13: needed (`writing.md:53-54`; E176). Never exercised by a real `moved` answer; no recorded disposition cites a
  sibling.
- L14: confirmed (Q2).

## I. Leads for other directions

- Behavior/tests: every release that bumps `metadata.version` makes rnd's gate list `SKILL.md:10` [ran: 91b2561→0876dca
  lists "LOST SKILL.md:10: version: "0.52.3""; a06e7ee→af90c57 lists the same line]. The dense run answered it
  `retired` citing `RELEASING.md:87` (`rnd-dense/dispositions.md`, "SKILL.md:12"). The frontmatter is read as
  Markdown lines.
- Tests:
  - These guards are pinned by no case [ran, each off with both suites green]: `onlyLinks`, the bold exclusion, the
    five-line window, `:407`, `:398-399`, the two `--installed` refusals, the unknown-option and missing-directory
    refusals, `skips`, and the try/catch.
  - The case at `:265-275` does not exercise `apart`.
- Design: the suite's header says the plugin README is "checked as a link target and not followed"
  (`scripts/skills.test.mjs:13-14`). With `bound: plugin`, `rules` reads it as a page, and rule 8 checks its links
  [ran]. That is the suite's matter, not rnd's.

## What I ran, with exit status

All runs were in `mktemp -d` folders, unless the line says "repository" (read-only there).

- Repository: `node scripts/skills.test.mjs`, exit 0 (78 pages, 16 skills, 12 of 12).
- Repository: `node plugins/entrust/evals/skill-check.test.mjs`, exit 0 (24 of 24).
- Repository, the format check:
  - `check.mjs …/rnd`, exit 1; with `--installed plugins/entrust/plugin`, exit 0.
  - `check.mjs plugins/terse/plugin/skills/rewrite`, exit 1; with `--installed plugins/terse/plugin`, exit 0.
  - E185: `check.mjs plugins/terse/plugin/skills/translate --installed plugins/terse/plugin`, exit 2; without the
    flag, exit 1.
- A `git archive 08ee1d4` copy at `/tmp/necessity-PmyEiV`: both suites, exit 0.
- 24 mutations of the copy's `check.mjs`, each followed by both suites and then restored
  (`/tmp/necessity-tools-AsgWHU/mutate.mjs`; output `/tmp/necessity-PmyEiV/out/mutations.txt`). The restore was
  checked with `cmp` against the repository's file.
- A replay of the gate with the head's script on rnd's five release deltas, unmutated and under five mutations
  (`/tmp/necessity-tools-AsgWHU/replay.mjs`; output `/tmp/necessity-PmyEiV/out/replay.txt`).
- Hand-made cases in `/tmp/necessity-case-Zzk76o`, with the exits given in N1, N2 and N4: a place in the base, a value
  cell changed in a code span, and a one-letter value change.
- `/tmp/necessity-tools-AsgWHU/pages.mjs`, the page that `bound` adds.
- Read-only git: `log`, `show`, `diff`, `archive`.
- Slips, both undone at once:
  - I wrote a stray `.necessity-workdir` into `helpers/` and removed it.
  - Two baseline outputs first landed in `/tmp` itself; I moved them into the `mktemp` folder.
- The suite's harness made its own temporary folders under `/tmp/entrust/entrust/run-*`.

## Scope examined, and what I did not reach

- Examined:
  - the five files of rnd whole;
  - `skill-check.test.mjs`, `scripts/skills.test.mjs` and `check-skill.mjs` whole;
  - both `DECISIONS.md` whole;
  - `ISSUES.md` E180–E197;
  - the CHANGELOG entries for 0.49.0–0.52.3;
  - from the research records: `architecture-critic-reflection.md` and `architecture-critic-restoration.md`
    (sections 1-2), `skill-creator/10-v2.md:30-130`, `13-next.md:10-50` and `:185-275`, `14-reflection-questions.md`,
    `real-use/messages.md`, `session-retro/messages.md:45-80`, `goal.md`, and the cited rows of three `rounds.md`
    files;
  - the old `RESEARCH.md` at 716aa5d.
- Not reached:
  - the owner's PR 118 comments themselves (no network; I relied on `13-next.md:191-195`'s summary);
  - the private message files the restoration critic cites;
  - the record behind test reason `:266`;
  - each frontmatter refusal, which I did not mutate;
  - the 20 dispositions files line by line (grep only);
  - the Codex adapter;
  - whether any session met N1's or N2's hole in practice, beyond v2's Part A.
