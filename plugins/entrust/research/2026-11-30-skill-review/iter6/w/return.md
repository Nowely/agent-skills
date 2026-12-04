# Writer, iteration 6: return

Repository /home/user/agent-skills, branch `claude/skill-review-mapping`, base `3ddfd84`. Nothing committed and no
agent started. Line numbers are in the edited files. `review/` and `rnd/` mean `plugins/entrust/plugin/skills/…`.

## Per edit

### 1. A checkable cut of meanings

- `review/scripts/skill-comparison.mjs`:
  - 155-193 (new): `frontmatterKeys(lines)` gives each frontmatter key with the lines of its value. A more indented
    line continues a value; a key more indented under a key with no value is a key of its own (`metadata:` /
    `version:`). A frontmatter the diff does not show whole gives no keys.
  - `cellsOf` splits a row on unescaped `|`.
  - `cutWarnings(path, side, added, own)` warns of two things:
    - a frontmatter key whose lines more than one meaning witnesses:
      `<path>:<from>-<to>: N meanings witness the frontmatter value of <key>; a value in frontmatter gives one`;
    - an added, non-structural `|` row that fewer meanings witness (at least one) than it has filled cells after the
      first: `<path>:<n>: a table row with C filled cells after the first is witnessed by N meaning(s); a row gives
      one for each that holds a rule`.
  - 198: the header comment of `checkMeanings` names the two warnings.
  - 246: `checkMeanings` pushes them for each page with meanings.
- `review/references/report-data.md` 376-379: the sentence listing what `check` cannot see now ends: "...; of the
  cut it warns only of a table row that fewer meanings witness than it has filled cells after the first, and of a
  frontmatter value that more than one meaning witnesses." The next sentence was rewrapped onto it.
- Test added, `evals/review-report.test.mjs` 2373-2400: "check warns of the two cuts the rule of one meaning decides
  by form…". It has two cases:
  - A record cut by the rule stays quiet: one meaning per frontmatter value (including a description with an
    indented `Note:` line and a nested `metadata`/`version`), and one meaning per filled cell of two rows.
  - A record cut as iteration 5's was gives exactly three warnings: the description in three (B1.2–B1.4 shape), a
    4-column row by two meanings (B5.9 shape) and a row by one.
  - Red before the script change: the second case failed (`1/102 failed`, no warnings). Green after: `all 102
    passed`.
- Run on a copy of iteration 5's real record (`iter5/review/review.json`, outside the repo):
  - It names `rnd/SKILL.md:3-8` (description, 3 meanings) and the eight agent rows `rnd/SKILL.md:57-64` (2
    meanings for 4 cells): T1's G1 and G9.
  - It also names `reflection.md:93-97` (lens rows) and `research.md:24-25`.
  - It does not name the route rows (A kept those per cell).

### 2. A meanings helper

- `review/references/agents.md` 81-94: new section "Meanings helper". In a multi review of an agent skill, a fifth
  direction helper starts once the draft map gives every page its meanings.
  - Input: blocks' `path`, `unit`, `kind`, `does`, `serves`, `meanings`, plus `requirements` and `routes`,
    extracted by script, and the skill at the head for the witnessed lines and their neighbours. It gets nothing
    else of the record or `<out>`, and no other helper's return.
  - Brief (T2's shape): the same fact in two places; contradicting meanings; a meaning no requirement or route
    needs; one too vague or resting on an undefined term. At most 20, ranked by cost to an agent, each with texts,
    places and a one-line change. Then words per meaning by file and section with the outliers, then what the
    meanings could not judge.
- It joins the multi roster through edit 3 (`skill.md` 50-52 links it).

### 3. `multi` is the default for a skill reviewed whole

- `review/SKILL.md` 23 (Plan): "**Mode** — one reviewer, or a coordinator with direction helpers, the default for
  [an agent skill reviewed whole](references/skill.md#routes-and-map-order);". "four" was dropped here because a
  skill review has four plus the meanings helper.
- `review/references/skill.md` 50-52: "a skill reviewed whole takes `multi` mode by default. Build the draft map of
  blocks, their meanings and skill routes first, then brief the four direction helpers and [the meanings
  helper](agents.md#meanings-helper) against that map…".
- Beyond the two files the brief named, `review/references/plan.md` 11-14: "one reviewer (default; for an agent
  skill reviewed whole, [multi](skill.md#routes-and-map-order))". Left alone, plan.md's "one reviewer (default)"
  would contradict the new default. Code review keeps one reviewer.

### 4. rnd: the item-39 ritual, and writing.md agreeing with Facts

- `rnd/references/reflection.md` 72-75, the new first bullet of "What a mark makes you do":
  - It covers every place where this page or the steps send a mark to the user or into the report (step 8, step
    9's agents' marks, a retro's step 4, the bullets below).
  - A mark on a matter the user already decided by an attributable decision stays in its agent's return, and the
    report names that file.
  - Only a mark that brings a fact the user did not have when deciding goes to them, with what that fact could
    change.
- `rnd/SKILL.md` 67-68, where rnd puts any mark to the user: "…or put it to the user as
  [reflection.md](references/reflection.md#what-a-mark-makes-you-do) allows; your judgement overrides none."
- `rnd/references/writing.md` 9-11: "A reader's finding rewords or moves a line, and removes one only as
  [Facts](../SKILL.md#facts) allows." Who may retire a fact is unchanged (Facts, step 6).

### 5. review: chat answers as the export; variants and a recommendation

- `review/SKILL.md` 100 adds two sentences:
  - "…as do the answers they give in the chat, written as that export."
  - "Every question put to the owner, on the page or in the chat, carries variants and a recommendation, so on
    the page it is a decision card."
- `review/references/report-data.md` 527-530 (export section, before "The export is the owner's word…"):
  - Chat answers are written as this export by the session that holds the chat, in the same file and fields.
  - Each answered item carries the answer in effect as the page would write it (a variant, an option, or their
    words as `text`), and the rest stand as the page would leave them.
  - It is read and checked against the record as the page's export is.

### 6. ISSUES

- `plugins/entrust/ISSUES.md` 10-28: new entry E220, "Findings of a blind reader of rnd's meanings that wait for
  the real-use PR". It points to `research/2026-11-30-skill-review/iter6/t2/return.md`.
  - That path does not exist yet; the coordinator copies `iter6/t2/` there.
  - The entry says finding 1 and part of finding 3 were already answered by iteration 5's Change, and finding 2 is
    fixed here.
  - It lists findings 3-20 by topic, read at `9d2c878` and not rechecked against the current text.

### CHANGELOG

`plugins/entrust/CHANGELOG.md` 45-57: four bullets under `## Unreleased`, one each for:
- the `check` warnings;
- `multi` as the default plus the meanings helper;
- chat answers as the export, with variants and a recommendation;
- the rnd ritual and writing.md.

## Suites

- `node scripts/skills.test.mjs`: 12 of 12 passed (79 pages, 16 skills).
- review's suites:
  - review-report: all 102 passed, including the new one.
  - review-decisions: 14 pass, 0 fail.
  - review-page: 21 pass, 0 fail.
  - review-eval: all 27 passed.
  - review-page-browser: all 158 passed, from inside run-all.
- rnd's suites: skill-check all 24 passed, lint-draft all 14 passed, gate-checks all 26 passed.
- `node evals/run-all.mjs --skip-conformance` (from `plugins/entrust/`): my background call's 10-minute limit
  killed the runner before its summary line. By then 32 of 33 suites had printed.
  - All passed except lock (5/71 failed), protocol (1/179) and cli (1/126). These are driver process-group cases
    ("left 1 descendant(s) behind", "survivor … still alive", "cannot write into: exit 0, expected 2").
  - The same 7 cases fail identically on an untouched copy of HEAD (`git archive HEAD` into the scratchpad), so
    they come from this sandbox (root, process reaping), not from this change.
  - `design-to-code` never printed. Run alone it hung with no output, both here (500 s) and on the untouched HEAD
    copy (300 s, exit 124). It is environmental and this change does not touch it.
  - conformance was skipped by flag; fidelity's live turn and orchestrate-live were not run (opt-in).

## rnd's gate

Snapshots of `review/` and `rnd/` at `3ddfd84` were extracted with `git archive` into the scratchpad as directory
snapshots (`--against` takes a directory, not a commit). Run:
`check.mjs <skill dir> --installed plugins/entrust/plugin --against <snapshot>`.

**review** (FAIL, 6 lines lost, 0 answered). Each is a line edited in place:
- `LOST  SKILL.md:23` (the Plan paragraph; "**Mode** — one reviewer, or a coordinator with four direction helpers")
- `LOST  SKILL.md:100` ("Give the owner the page, … starts from them.")
- `LOST  references/plan.md:11` ("- **Mode:** one reviewer (default), or a coordinator with four direction helpers,
  for a diff with several risky")
- `LOST  references/report-data.md:376` ("lines, that a passage was cut into the right number of meanings, or that
  nothing the lines state is missing. The")
- `LOST  references/skill.md:50` ("- **Map before direction helpers:** in `multi` mode, build the draft map of blocks
  and skill routes first, then brief")
- `LOST  references/skill.md:51` ("the four direction helpers against that map rather than against an empty
  scaffold.")

**rnd** (FAIL, 2 lines lost, 0 answered):
- `LOST  SKILL.md:67` ("- Act on each mark as its brief says, or put it to the user; your judgement overrides
  none.")
- `LOST  references/writing.md:9` ("- A reader's finding rewords, moves or removes a line. It adds one only with the
  run that showed the failure or the")

### Draft dispositions

I wrote draft dispositions for the dispositions reader to mark:
`/tmp/entrust/agent-skills/run-f9457f71c265/iter6/w/dispositions-review.txt` and `…/dispositions-rnd.txt`. Each
line is a `moved` to the edited line's new place. For SKILL.md:23, a second `moved` goes to `plan.md:12` for "four
direction helpers". With them the gate exits 0: review "0 line(s) lost, 6 answered", rnd "0 line(s) lost, 2
answered".

Two of those lines narrow a fact rather than move it. The reader should judge both against plan 8 item 4 and the
owner's word (messages item 40):
- rnd `SKILL.md:67`: "put it to the user" now goes "as reflection.md allows".
- `writing.md:9`: "removes a line" now goes "only as Facts allows".

The format check `check.mjs review rnd --installed plugins/entrust/plugin`: both 8 of 8 rules passed.

## Chosen not to do, and why

- **Card kinds on the page.** I did not change the page or `check` so that `fact` and `evidence` cards show
  variants and a recommendation.
  - The page offers variants as choices, and shows the recommendation, only on a `decision` card
    (`page/runtime.js:256`, `:1836`).
  - So the rule at `SKILL.md:100` routes every question put to the owner to a decision card instead of changing
    the page. This matches the critic's diagnosis: iteration 5's five returned questions were `fact` cards that
    asked the owner's intent.
  - Not done: a `check` rule that refuses a fact card without variants (the critic's costing named one), and page
    support for variants on fact cards. Both are left for the owner to ask.
- **No export-writing command.** I added no script that writes the chat answers as an export. The brief asked for
  text. decisions.mjs's `exportOf(itemsOf(record), state, meta)` is the runtime a session can import for that.
- **Coverage of the meanings helper.** No new case covers it in a suite. It is a brief, not a script; the T2 run
  is its tried shape.
- **Fenced blocks.** The table-row warning does not skip `|` lines inside a fenced code block. No skill page met it
  here, and the warning only warns.

## Fix round 1

These edits are on top of HEAD b63cf0d. They are uncommitted, and no agent was started. 9 files changed (`git diff --stat`).

### What changed, by item

1. **`review/references/skill.md:50-52`.** The condition is back: "in `multi` mode (the default for a skill reviewed
   whole), build the draft map of blocks, their meanings and skill routes first, then brief the four direction helpers
   and [the meanings helper] against that map …". The disposition for skill.md:50 now quotes that text.
2. **Fenced code blocks.**
   - Code: `fencedLines(side)` at `skill-comparison.mjs:174-189` finds the lines between an opening fence and the fence
     of the same character, at least as long, that closes it. Where the diff shows no line, the scan restarts outside
     a block. `cutWarnings` (:194-) skips a `|` line inside such a block. The comment above `cellsOf` says so.
   - Test: the test at `review-report.test.mjs:2373` gains a ```` ```markdown ```` fence holding `| example | a | b |`
     (page lines 14-16), witnessed by one meaning in both cuts. Its title now ends "… and a `|` line inside a fenced
     code block stay quiet".
   - Red, with the script before the fix: `1/102 failed`, the rule cut warned
     `skills/x/SKILL.md:15: a table row with 2 filled cells after the first is witnessed by 1 meaning …`.
   - Green, with the fix: `all 102 passed`.
   - On a copy of iteration 5's record of rnd at 9d2c878, the count is still 16 warnings.
3. **The meanings helper among direction helpers.**
   - `agents.md:73-76`: "One per direction of a multi review: behavior, necessity, design or tests, and for an agent
     skill [its meanings](#meanings-helper)". The coordinator may share returns "… except with the meanings helper,
     which gets only what its section names."
   - `plan.md:11-15`: 3ddfd84's Mode text is restored ("one reviewer (default), or a coordinator with four direction
     helpers, for a diff with several risky areas …"), with one sentence appended: "For an agent skill, multi adds
     [the meanings helper] to the four, and it is the default for a skill reviewed whole ([skill.md])." So plan.md no
     longer appears in the gate's list.
4. **Chat answers as the export.**
   - The file is named, `report-data.md:528-532`. The session writes the chat answers "to the file the page downloads,
     `decisions-<key>.json` beside the record (`key` as `keyOf` in `scripts/review.mjs` computes it from the record),
     which a review of the next revision copies to `previous/export.json`."
   - The card kinds are reconciled, `report-data.md:461-464`: "A question put to the owner asks a choice, with
     variants and a recommendation, so it is a `decision`; a `fact` or `evidence` card asks its `resolver`, a reader,
     a model or a run."
   - The rule is scoped, `SKILL.md:100`: "Every question the record puts to the owner, on the page or in the chat,
     carries variants and a recommendation, so it is a decision card; the plan's questions are not the record's."
   - Nothing changed in the page or in `check`.
5. **E220 (`ISSUES.md:10-68`).**
   - The evidence paragraph keeps the pointer to `research/2026-11-30-skill-review/iter6/t2/return.md`. It says that
     iteration 5's Change answered finding 1 and part of finding 3, and that this iteration fixes finding 2.
   - Findings 3-20 are now a numbered list. Each names its file, its section and its lines at `9d2c878` under `rnd/`,
     taken from T2's return. Examples:
     - finding 3: `SKILL.md` steps 6-7 `:117-124` and step 2 `:96`;
     - finding 8: step 4 `:107-109`;
     - finding 20: research.md `:4-6`, `:9-13`, `:151`; reflection.md `:6-8`, `:99-100`; writing.md `:38-39`.
6. **CHANGELOG (`CHANGELOG.md` under `## Unreleased`).**
   - Bullet 1 adds that a `|` line inside a fenced code block is no row. It now gives V7's count: "On the record of rnd
     at `9d2c878` it gives 16 warnings: the description witnessed by three meanings, and fifteen table rows witnessed
     by fewer meanings than their filled cells (the Agents table's eight, the five rows of reflection.md's lens table,
     two of research.md's)."
   - Bullet 3 now names the file ("to the file the page downloads"). It adds: "Every question the record puts to the
     owner carries variants and a recommendation, and so is a decision card; a fact or evidence card asks another
     resolver."

Not changed, as the fix brief says: edit 4's "stays in its agent's return". DR7 noted a possible tension at
`reflection.md:79-80`; I added no "except as the first bullet says", because the new bullet already scopes itself
("Wherever this page or the steps … instead").

### Dispositions and gate

`dispositions-review.txt` was rewritten. It holds 9 `moved` lines, each quoting the current text:
- SKILL.md:23 → :23, and → plan.md:11 ("coordinator with four direction helpers, for a diff with several risky areas");
- SKILL.md:100 → :100;
- agents.md:73 → :73;
- agents.md:74 → :74;
- report-data.md:376 → :375;
- report-data.md:461 → :461;
- skill.md:50 → :50, with the restored condition;
- skill.md:51 → :51.

`dispositions-rnd.txt` is unchanged.

Gate (`rnd/scripts/check.mjs <skill> --against <3ddfd84 snapshot> --installed plugins/entrust/plugin`):

| Skill | Without dispositions | With dispositions |
|---|---|---|
| review | 8 lines LOST: SKILL.md:23, :100; agents.md:73, :74; report-data.md:376, :461; skill.md:50, :51 | `0 line(s) lost, 8 answered`, exit 0 |
| rnd | 2 lines LOST: SKILL.md:67; writing.md:9 | `0 line(s) lost, 2 answered`, exit 0 |

Review's list grew from 6 lines to 8, because agents.md:73-74 are now edited and plan.md:11 dropped out.

The format check passes for both skills, 8 of 8 rules each: review body 97/499 lines, rnd 135/499.

### Suites (working tree)

| Suite | Result |
|---|---|
| `node scripts/skills.test.mjs` | 12 of 12 (79 pages, 16 skills) |
| review-report | all 102 passed; the fence case was red before the fix and green after, as in item 2 |
| review-eval | all 27 passed |
| review-decisions | 14 pass, 0 fail |
| review-page | 21 pass, 0 fail |
| skill-check | all 24 passed |
| gate-checks | all 26 passed |
| lint-draft | all 14 passed |

Not run: review-page-browser (the page was not changed). I stopped it after the 120-second foreground limit.

## Fix round 2

These edits are on top of HEAD e7576fc. They are uncommitted, and no agent was started. The round covers the nine items:
fix-2.md's seven and the coordinator's items 8 and 9.

### What changed, by item

1. **`rnd/references/reflection.md:77-78`.** The bullet now reads: "Every `missing`, … goes into the report as the
   auditor wrote it, except as the first bullet says."
   - The retro's line at :142-143 is unchanged. It lies inside the first bullet's scope ("Wherever this page or the
     steps …").
2. **`orchestrate/references/roles.md:110-111`.** No other orchestrate file names the helpers or the reviewer's
   default (grep).
   - The cross-reviewer row keeps "one reviewer for the whole review by default", with one exception: review's plan
     selects multi after the map for an agent skill reviewed whole with no previous record to continue.
   - Its "approved multi mode the user asked for" now reads "the user's or that default".
   - The direction helper row lists "and for an agent skill its meanings".
   - It starts "only under an approved multi mode, the user's or the review page's default for an agent skill
     reviewed whole with no previous record … never for an ordinary cross-review".
3. **`plugins/entrust/DECISIONS.md` D29.** It is written in the header format, with new link references `rsk`,
   `rplan`, `ragents`, `roles` and `sr8`.
   - Decision: multi is the default for a skill reviewed whole with no previous record to continue. Code review, and
     a skill's continuation, keep one reviewer.
   - Word: items 8, 40 (plan 8 step 1 item 3) and 41, paraphrased.
   - Rejected: one reviewer as the default for a skill reviewed whole. Also rejected: multi with five helpers for the
     continuation after an rnd Change.
   - Evidence: the v3 run's four helpers after the map (2,252,026 tokens, about 58 min), and T2's 20 findings, 12
     confirmed by T2v.
   - Note: items 40 and 41 are in the run directory's messages.md, not yet in the research copy, which ends at 39.
4. **`plugins/entrust/ISSUES.md`.**
   - **E221 (new):** `fencedLines` reads only the lines the saved diff shows. It names two cases:
     - a fence opened outside the hunk still warns (observed by V7);
     - a lone closing fence silences the rows after it (inferred).
     Whole-skill reviews are unaffected. The entry gives an issue text with a case for each.
   - **E220:** T2's omitted places are covered through item 8's rewrite. At `e7576fc` they are:
     - finding 4: SKILL.md :89, :99, :144; reflection.md :13;
     - finding 10: SKILL.md :64, :95;
     - finding 17: writing.md :15 as the rule, with its pairs.
5. **The v3 export.**
   - Two new files in `research/2026-11-30-skill-review/iter5/review/`:
     - `chat-answers.json`, the 11 answers by key;
     - `decisions-0df2d5ad9b.json`, written by the new `report.mjs export review.json chat-answers.json`.
   - q1, q2, q3, q8, q10 and q11 record the variant the owner took by item 36: keep, link, return-list,
     reader-checks, keep-narrow and three. Each is the record's recommended variant.
   - q4, q5, q6, q7 and q9 are `fact` cards with no variants, so each holds `text`. The text is the dialog's variant
     as messages.md item 37 paraphrases it. q7 also carries item 39's "kept ordinary". No text quotes the owner.
   - Progress: 33 items, 11 done, 22 open (the 20 findings and 2 ideas were not answered).
   - **How it was checked:** a script (scratchpad `fix2/verify-export.mjs`) read it as a next revision reads an
     export. All 12 checks passed:
     - `record_sha256` = sha256 of review.json (`50771964…`);
     - `diff_sha256` = the record's and review.diff's (`571baa96…`);
     - `key` = `keyOf(record)` = `0df2d5ad9b`, and the file name matches it;
     - `revision` = passport head; title and range are the record's;
     - the items are the record's 33, in order;
     - each variant's id and text is one the record offers, and is its recommendation;
     - each text sits on a variant-less fact card;
     - the progress is as stated, with no comments and no checks.
   - The digest and key also equal those in the data island of the v3 page (`review.html`) the owner saw.
   - A rerun writes the same bytes.
6. **Research README.md.**
   - The opening now names the run's state: six iterations, v0-v3 at iterations 1, 2, 3 and 5, iteration 4 a
     follow-up, and iteration 6 a change with no run; PLAN.md holds the state.
   - A new row, "v4, the version this PR ends on", covers `claude/skill-review-mapping` after iteration 6 (from
     `8b8ba17`). It had no review run, by item 39, and was checked by the suites, the gate with a dispositions reader,
     and a verifier.
   - The v3 row's Page cell links the export and its answers file.
7. **The cheap update (item 41).**
   - `review/SKILL.md:23`:
     - Mode's multi default now reads "… reviewed whole with no previous record to continue";
     - Result reads "a continuation …, the default for [a skill] whose previous whole record the plan can continue".
   - `references/skill.md:18-20`: a sentence appended to the Change bullet. A continuation the plan offers is the
     default Result, read by one reviewer (the default Mode) on the change since. `multi` is the default only with no
     previous record. `:52-54` carries the same condition.
   - `references/plan.md:14-15`: Mode carries the same condition.
   - `references/plan.md:27-28`: Result appends "For a skill whose previous whole record the plan can continue, the
     continuation is the default, with one reviewer on the change since".
   - `references/agents.md:89-91`: in a continuation, the meanings helper gets only the blocks read again and their
     meanings, new or written again, never a carried block's.
   - `references/report-data.md:592-597`: appended at the end of the continuation paragraph.
     - It answers the critic's question: an rnd Change made from the export's answers does not by itself withhold the
       continuation, because each answer in effect becomes a requirement read against the change since.
     - An answer withholds it when it changes a requirement that a block left unchanged serves.
     - For a skill, an offered continuation is the default with one reviewer. Helpers, when named, take the change
       since; the meanings helper takes only the new or rewritten meanings.
   - `report-data.md:378-379`: the cut warnings never fall on a carried block's lines.
   - `rnd/SKILL.md:65`, the offer row: it describes the whole review, and then, where the last review left a whole
     record, the next revision as a continuation: "one reviewer and its checking agents read what changed since, not
     yet timed; otherwise several agents, about an hour".
   - **Carried blocks in the cut warnings.** In `scripts/skill-comparison.mjs`, `cutWarnings` takes a `carried(n)`
     test from `checkMeanings`, built from check's owner map. A row on a carried block's line gives no warning, and
     neither does a frontmatter value whose non-blank lines are all carried. The comments say so.
   - **`report.mjs export`** writes `decisions-<key>.json` beside the record (head comment and usage updated). The
     input maps an item key to `{variant}`, `{variants}`, `{option}`, `{text}` or `{deferred}`. It then:
     - checks the saved diff's digest;
     - refuses an unknown key, an unknown variant or option, a form the item's kind does not take, several variants
       on a single question, an empty answer, and an answer whose parent retires it;
     - writes nothing on any fault;
     - takes the digests, the key, the title, the range and the revision as the page's `exportPayload` does, and
       pretty-prints the JSON as the page's download does;
     - refuses to overwrite a file there with other content.
   - report-data.md's export paragraph documents the command (`:529-540`).
8. **E220 (`ISSUES.md:22-79`), per T2v.**
   - One sentence names the findings dropped and why:
     - 1 and 2: fixed since b627fcc and 612a802;
     - 6, 11 and 12: decided (D25; D2 and D9; Q3 `return-list`);
     - 8, 9 and 13: refuted;
     - 16: fixed in this change, by item 9.
   - Kept, as bold-numbered bullets so the finding numbers survive rendering: 3, 4, 5, 7, 10, 14, 15, 17, 18, 19 and
     20. Each gives its state (whole, or in part with what still stands) and its places at `e7576fc`, and says that
     only 14 acts wrongly.
   - The issue text starts with 14.
9. **`rnd/SKILL.md` step 9.** A new bullet after "each agent's marks" (`:143-144`): "`scorecard.md`, the count of
   `answers.md`'s departures the auditor's tables hold, and each return that keeps a mark on a matter the user already
   decided, by file". Naming them is shorter than a link, since reflection.md has no one section that lists all three.

The CHANGELOG bullets under `## Unreleased` are updated:
- bullet 1: no warning on a carried block;
- bullet 2: the continuation default, the meanings helper, the withholding answer, rnd's offer, orchestrate's rows and
  D29;
- bullet 3: `report.mjs export`;
- bullet 4: step 9 and the "except" clause.

### Cases, red and green

I ran `review-report.test.mjs` in a copy of `plugins/entrust` with HEAD's `skill-comparison.mjs` and `report.mjs`.
- Red: `2/103 failed`.
  - The cut case (`:2373`, extended) failed with the frontmatter `:3-6` and row `:12` warnings on the carried block.
  - The new export case failed with exit 2 and usage.
- Green, with the working tree: `all 103 passed`.

### Gate and dispositions

The gate is `check.mjs <skill> --against <git archive 3ddfd84> --installed plugins/entrust/plugin`. The orchestrate
base snapshot is new, in the scratchpad's `base-3ddfd84/orchestrate`.

| Skill | Without dispositions | With dispositions |
|---|---|---|
| review | 8 LOST, the same 8 lines as round 1 (my insertions sit at base line boundaries) | `0 line(s) lost, 8 answered`, exit 0 |
| rnd | 3 LOST: SKILL.md:65, :67; writing.md:9 | `0 line(s) lost, 3 answered`, exit 0 |
| orchestrate | 2 LOST: roles.md:110, :111 | `0 line(s) lost, 2 answered`, exit 0 |

Notes on the rows:
- rnd: reflection.md "wrote it." and the step-9 insertion are not listed.
- orchestrate: the gate wants every cell and clause of a row carried, so each row's `moved` quotes the whole row.

The dispositions files, in `iter6/w/`:
- `dispositions-review.txt`: SKILL.md:23's quote refreshed; skill.md:50 now points to :52 and :51 to :53, with the
  new text;
- `dispositions-rnd.txt`: a `moved` added for SKILL.md:65;
- `dispositions-orchestrate.txt`: new.

Lines the dispositions reader should judge as narrowings rather than moves:
- review SKILL.md:23 and skill.md:52-53: the multi default narrowed to "with no previous record to continue", on item
  41;
- rnd SKILL.md:65: the hour-long offer now applies only without a whole record;
- orchestrate roles.md:110-111: "only when the user asked" widened to review's default (items 8 and 40, D29).

The format check `check.mjs review rnd orchestrate --installed plugins/entrust/plugin` passes 8 of 8 rules for each:
review body 97/499 lines, rnd 137/499, orchestrate 136/499.

### Suites (working tree)

| Suite | Result |
|---|---|
| `skills.test.mjs` | 12 of 12 |
| review-report | 103 of 103 |
| review-eval | 27 of 27 |
| review-decisions | 14 of 14 |
| review-page | 21 of 21 |
| skill-check | 24 of 24 |
| gate-checks | 26 of 26 |
| lint-draft | 14 of 14 |
| orchestrate | 13 of 13 |
| package | 21 passed, 1 skipped (the tag check) |
| fragments | 2 of 2 |

Not run: orchestrate-live (it makes model calls) and review-page-browser (the page is unchanged).

### Not done

- **The dry run of item 41.** A plan-only agent on "review rnd's next revision" is the coordinator's to start; I
  started no agent.
- **Research copies the entries point to.** E220 and D29 point to `iter6/t2/return.md` and `iter6/t2v/return.md`
  under the research folder, which are not there yet. The research messages.md also lacks items 40 and 41.
- **README.md's other sections.** Its "Files" table and the iteration-1 and 2 sections are still as they were; only
  the opening and the row were asked for.
- **E221.** It is recorded, not fixed.

## Merge and fix round 3

Brief: `fix-3.md`. Nothing committed, no agent started, no rebase or force. The merge of `origin/main` (788bbe3, #143)
into `claude/skill-review-mapping` at 8e58707 is staged and uncommitted (`MERGE_HEAD` 788bbe3; no unmerged path). The
follow-up edits of steps 2 and 3 are unstaged.

### 1. Conflict resolution (staged)

`git merge --no-ff --no-commit origin/main`. Three files conflicted; every other file auto-merged, including
`orchestrate/references/roles.md` (this branch's cross-reviewer and review direction helper rows stand at :113-114),
review's and rnd's `SKILL.md` (main's 0.56.0 version and main's sentence in rnd's agents section), and the plugin README.

- **CHANGELOG.md.** `## Unreleased` holds this branch's four bullets, then main's `## 0.56.0 — 2026-12-04` exactly as
  main has it (`git diff origin/main` removes no line), then `## 0.55.1`. In Unreleased, "(D29)" became "(D31)".
  E197 and E204 there keep their numbers.
- **DECISIONS.md.** Main's D24 ("Executor" …, :289) and D25 (the builds not made, :298) keep their numbers. This
  branch's six follow as D26-D31, in their order. The link references list this branch's first, then main's `[dec24]`
  and `[dec25]`. No line of main's is removed.
- **ISSUES.md** (newest first). This branch's four open entries come first, renumbered: E233, E232, E231, E230. Then
  main's entries follow in main's order: E229, E228, E227, E198, E223-E225, E217-E222, E215 and on.
  - The duplicate-E198 entry (rnd's gate refusal) was renumbered by both sides: E217 on this branch, E216 on main. It
    keeps main's E216, and this branch's copy is dropped, so main's E217 is the only E217. E200's cross-reference
    reads "(E216)", as on main.
  - E168 is gone, since main closed it.
  - E197 and E204 keep this branch's narrowed text. They are the only lines the staged file removes against main.

### Renumbering map

| This branch | After the merge | Entry |
|---|---|---|
| D24 | D26 | review reads a skill by its meanings |
| D25 | D27 | rnd's row 30 as it stands |
| D26 | D28 | rnd's language rule, both halves |
| D27 | D29 | privacy reader ordinary, evaluator strongest |
| D28 | D30 | row 7's checks not run again |
| D29 | D31 | review's default Mode `multi` for a skill reviewed whole with no record to continue |
| E217 | E216 (main's) | the duplicate E198, rnd's gate refusal: the same entry on both sides |
| E218 | E230 | typo threshold of rnd's gate |
| E219 | E231 | witness quotes `check` refuses |
| E220 | E232 | the blind meanings reader's findings |
| E221 | E233 | the fenced-row warning's limit in a hunk |

Main's last D is D25. Main's last E is E229, and main does not use E226. Nothing here takes E226, since this branch's
entries follow main's last.

### 2. Live references (unstaged)

- `DECISIONS.md` D31's Evidence: "E220" → "E232".
- `ISSUES.md` E232 (:30): finding 6 "decided (D25; …" → "(D27; …".
- Research `PLAN.md`:
  - :154, "done; D25–D28" → "done; D27–D30";
  - :172, "E219, E220." → "E231, E232.".
- Research `README.md`: one line after the opening paragraph gives the map. After merging #143, D24–D29 are D26–D31 and
  E218–E221 are E230–E233. E217 takes main's E216. Frozen records keep the old numbers.
- No skill file under `plugin/skills/` cites a renumbered entry (grep).
- Left as they are:
  - frozen records: `messages.md`'s items 1-39, `plan-7.md`, `metrics.md`, `iter5/`, and the run directory's returns;
  - main's own uses of its numbers: CHANGELOG 0.56.0's D25 and E216-E225; `ISSUES.md:192`'s E219, which is main's
    E224 citing main's E219; the coordinator-efficiency research's D24, D25 and E217-E222;
  - other research folders' unrelated D24 labels.

### 3. Fix round 3 (unstaged)

- **`plugin/README.md:35`**, review's row:
  - one reviewer by default, or a coordinator with fresh-context direction helpers that keeps the one map and report;
  - the coordinator runs on request, and by default for an agent skill reviewed whole with no previous record to
    continue, with one more helper that reads the skill's meanings;
  - where its plan can continue a skill's previous whole record, one reviewer reads what changed since.
- **rnd `SKILL.md:65`.** The row now reads "Where review can continue the whole record of its last review, as
  [the next revision](../review/references/report-data.md#the-next-revision) allows, a continuation: …". It used to
  say "where its last review left a whole record". `report-data.md:564-566` holds the conditions:
  - the previous review was whole;
  - the base stayed, or the range-diff shows the change's own commits unaltered;
  - no manifest or lock file changed;
  - no answer changed a requirement the previous analysis rested on.
- **D31** (was D29):
  - **Word** now cites "[the skill-review messages][srmsg], items 8, 40 and 41", with item 40 as the owner's go for
    plan 8, whose step 1 item 3 D31 is.
  - **Evidence** points into the v3 run log, `iter5/run/run.md`: the Mode at :63 ("Review's seven choices, as
    taken"), and the tokens, turns and minutes at :159 ("v3 run log"). It no longer points to "Plan".
  - The Evidence paragraph is rewrapped to 120 columns.
- **Research `messages.md`.** Items 40 and 41 are appended from part C of `reflect/privacy-return.md`, in the style of
  items 36-39 (one line per paragraph). Item 40 keeps its link to `plan-8.md`, which is in the folder.
  - Item 41's two links, to `iter6/reflect/critic-direction-return.md` and `iter6/t2/return.md`, are dropped, as part
    C says to do when those files do not enter the research folder. It has no `iter6/`. If they enter, the links can
    come back.
- **CHANGELOG** (not asked, one clause). Unreleased bullet 2 now reads "rnd's offer of the skill reviewer and the
  README's review row say so", since the installed README's row changed.

### Files changed

| File | State | Change |
|---|---|---|
| `plugins/entrust/CHANGELOG.md` | staged + unstaged | merge order; D31; README clause |
| `plugins/entrust/DECISIONS.md` | staged + unstaged | D26-D31 after main's D24-D25; D31's Word, Evidence and E232 |
| `plugins/entrust/ISSUES.md` | staged + unstaged | E230-E233 before main's; E216 kept; E232's D27 |
| `plugins/entrust/plugin/README.md` | staged (main) + unstaged | review's row |
| `plugins/entrust/plugin/skills/rnd/SKILL.md` | staged (main) + unstaged | row 65 |
| research `PLAN.md`, `README.md` | unstaged | renumbered references; the map line |
| research `messages.md` | unstaged | items 40 and 41 |
| `iter6/w/dispositions-rnd-3.txt` (run dir) | new | round 2's rnd dispositions, with SKILL.md:65's quote refreshed and the version line added |

The rest of the staged set is main's #143, as auto-merged.

### 4. Suites and gate (working tree, after steps 2 and 3)

- `node scripts/skills.test.mjs`: 12 of 12 (79 pages, 16 skills).
- review:
  - review-report 103/103;
  - review-eval 27/27;
  - review-decisions 14/14;
  - review-page 21/21.
- rnd: skill-check 24/24, gate-checks 26/26, lint-draft 14/14.
- orchestrate 14/14. Main added a case.
- fragments 2/2.
- package: 21 passed, 1 skipped (the tag case).
- Main's new suites: card 7/7, return 8/8, run-lock 2/2.
- **rnd's gate** against `iter6/base-rnd/rnd`, `--installed plugins/entrust/plugin`:
  - without dispositions, 4 lost: SKILL.md:10, :65, :67, and writing.md:9;
  - with `iter6/w/dispositions-rnd-3.txt`: `0 line(s) lost, 4 answered`, exit 0.
  - The new answer is SKILL.md:10, `version: "0.55.1"` → `version: "0.56.0"`, which is main's release, not this
    branch's.
- **review's gate**, run for information only, since step 3 changed no review text. With round 2's
  `dispositions-review.txt` it lists only SKILL.md:9 `version: "0.55.1"`, the same version change from main. That
  file has no line for it. Orchestrate's gate was not rerun: step 3 changed no orchestrate text, and its base predates
  main's #143 edits to orchestrate.
- **Format check**, `--installed plugins/entrust/plugin`: 8 of 8 for rnd (body 137/499), review (97/499) and
  orchestrate (151/499).

### Open

- D31's Evidence and E232 still name `research/2026-11-30-skill-review/iter6/t2/return.md`, which is not in the
  repository, as recheck 2 noted. It resolves only if iteration 6's files enter the research folder.
- A review disposition for the version line, if the coordinator wants review's gate clean against `base-review`:
  `moved | SKILL.md:9 | SKILL.md:9 | version: "0.56.0"`.
- `git diff --cached --check` flags a blank line at EOF in main's
  `research/2026-12-03-coordinator-efficiency/decisions.md:549`. That is main's content and I left it alone.
