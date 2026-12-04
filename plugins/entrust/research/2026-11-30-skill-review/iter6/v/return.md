# Verifier, iteration 6: return

Object: `git diff 3ddfd84 HEAD` on `claude/skill-review-mapping`. HEAD is b63cf0d, five commits 8b8ba17..b63cf0d, with a
clean tree. Its stat matches the uncommitted diff read before the commits: 12 files, +142 −14.

Everything ran in a `mktemp -d` folder:
- `new/`: `git archive HEAD`. `diff -rq` against the working tree's `plugins/entrust/plugin` shows nothing.
- `old/`: the same copy with `skill-comparison.mjs` taken from `git show 3ddfd84:…`.
- `wt/`: a `--shared` clone checked out at 9d2c878.
- `iter5/`: copies of `review.json`, `review.diff` and `comparisons.json`.

No file of the repository or the run directory was changed, except this return.

## 1. Edits 1–6 and nothing else: confirmed, with one deviation (edit 4)

| Edit | Where the diff makes it |
|---|---|
| 1 | `skill-comparison.mjs` 155-193 and 246, header comment 198; `report-data.md` 376-379 (one clause added to the sentence on what `check` cannot see); one test in `review-report.test.mjs` 2373-2400 |
| 2 | `agents.md` 82-94 "Meanings helper": the brief's inputs and the five returns, T2's brief shape, "no other helper's return"; joined to the roster at `skill.md` 51-52 |
| 3 | `SKILL.md` 23; `skill.md` 50-52 |
| 4 | `reflection.md` 72-75; `rnd/SKILL.md` 67-68; `writing.md` 9-11 |
| 5 | `SKILL.md` 100; `report-data.md` 526-529 (export section) |
| 6 | `ISSUES.md` 10-28, E220 |
| — | CHANGELOG 45-57, asked for under "Then" |

Nothing else changed: the test file gains only the new case, and the script gains only the new functions, the comment
and one `push`.

Deviation in edit 4:
- The brief, and plan 8 item 4, say the mark "stays in the record and the report names the file".
- The text (`reflection.md:72-74`) says it "stays in its agent's return instead, and the report names that file".
- In rnd, "the record" is a defined place (`reflection.md:150-156`), and only `sources.md`, `scorecard.md` and
  `rounds.md` enter it from the run directory. So the return, and the mark in it, stay in the private run directory.

`review/references/plan.md` is needed for edit 3 to hold:
- `SKILL.md:23` sends the agent to plan.md for "what each choice means and costs".
- plan.md:9 and :44 have the plan show each choice with its default and "the selected with its reason".
- Left at 3ddfd84, plan.md:11 says "one reviewer (default) … multi … for a diff with several risky areas". That
  contradicts `SKILL.md:23` and `skill.md:50` for a skill reviewed whole.

What remains in plan.md: :12 still says "a coordinator with four direction helpers", while a skill review's multi now
has a fifth (`agents.md:84`). The writer's dispositions rely on that phrase standing at plan.md:12.

## 2. The two `check` warnings: confirmed

**Red, then green.** I ran `review-report.test.mjs` in the two copies:
- With the 3ddfd84 script: `1/102 failed`. The failure is the new case: `cut as the record did: 0`, no warnings.
- With HEAD's script: `all 102 passed`.

**What the code warns of** (`skill-comparison.mjs:176-191`):
- An added `|` line that is not structural, that at least one meaning witnesses, and that fewer meanings witness than
  it has non-empty cells after the first.
- A frontmatter key whose lines more than one meaning witnesses. This needs the whole frontmatter in the diff;
  otherwise it gives no keys.
- The test's rule-cut record stays quiet. That record has one meaning per frontmatter value, including the `>-`
  description with an indented `Note:` line and `metadata`/`version`, and one meaning per filled cell.

**On iteration 5's record** (`check` on the copy, with and without `wt/` as the trusted repo): exit 0 and 16 warnings.
The 3ddfd84 script gives exit 0 and none.

| Warning | Beside T1 |
|---|---|
| `rnd/SKILL.md:3-8`: 3 meanings witness the description | G1 (A's B1.2–B1.4) |
| `rnd/SKILL.md:57`…`:64`: each row, 4 filled cells, 2 meanings | G9 (A's B5.9…B5.23). T1 counts the 3 rule cells Start, Model and Brief; `check` counts "Runs when" too, as T1's own proposed warning did ("4 cells after the first") |
| `rnd/references/reflection.md:93-96`: 4 cells, 2 meanings; `:97`: 4 cells, 3 meanings | outside T1, which read SKILL.md only. These are the lens table's rows, B27.1–B27.11 |
| `rnd/references/research.md:24`, `:25`: 2 cells, 1 meaning | outside T1. Here B37.2/B37.3 merge Evidence and Control. If "none" in Control holds no rule, these two are not cuts the rule decides |

T1 groups not named:
- G2 and G3 (route rows; A cut per cell). B over-split them, and `check` does not warn of more meanings than cells.
- The 11 other decided groups (G6, G7, G11–G17, G19, G24) are sentence and list-item cuts, outside both warnings by
  design (T1: "not by script alone").
- The silent groups give nothing.

**Can a `|` line inside a fenced code block raise a false warning? Yes.**
- `structuralLine` (`skill-comparison.mjs:147-152`) treats only the fence line itself as structural, and the row test
  is `^\s*\|` with no notion of a fence.
- Every non-structural added line of a page with meanings must be witnessed, so such a line always has at least one
  witnessing meaning. It therefore warns whenever its `|`-split filled parts after the first outnumber its meanings.
- rnd's and review's Markdown has no such line, at HEAD or at 9d2c878 (scanned).
- The one instance among installed skills is in another skill: `plugins/terse/plugin/skills/audit/references/ledgers.md:78`,
  an example results row in a ```` ```markdown ```` fence. Its header at :76 escapes because the delimiter row
  follows it.
- I reproduced that shape with a synthetic record in the temp folder. HEAD's script prints
  `skills/x/SKILL.md:11: a table row with 6 filled cells after the first is witnessed by 1 meaning; …` (exit 0).
  The 3ddfd84 script is quiet.

## 3. Suites and gate: confirmed

Run in `new/`:
- `node scripts/skills.test.mjs`: 12 of 12, 79 pages, 16 skills.
- review-report: all 102 passed.
- review-decisions: 14/14.
- review-page: 21/21.
- review-eval: all 27 passed.
- skill-check: all 24 passed.
- lint-draft: all 14 passed.
- gate-checks: all 26 passed.

**rnd's gate.** The base snapshots `iter6/base-review/review` and `iter6/base-rnd/rnd` are identical (`diff -r`) to
3ddfd84's folders. With the writer's dispositions and `--installed plugins/entrust/plugin`:
- review: `0 line(s) lost, 6 answered by a disposition`, exit 0.
- rnd: `0 line(s) lost, 2 answered by a disposition`, exit 0.

Without dispositions, review lists 6 LOST lines and rnd lists 2 (SKILL.md:67, writing.md:9), as the writer reported.

## 4. Fresh readings

### a. review: what the new text makes an agent do

For an agent skill reviewed whole:
- The plan shows Mode `multi` as the default (`SKILL.md:23`, `plan.md:11`).
- The agent scaffolds and builds the draft map (blocks, meanings, routes) first.
- Then it briefs the four direction helpers plus the meanings helper (`skill.md:50-52`).
- The meanings helper gets the script-extracted block fields, `requirements` and `routes`, and the skill at head for
  the witnessed lines. It gets nothing else of the record or `<out>`, and no other helper's return (`agents.md:84-87`).
- It returns at most 20 ranked findings, words per meaning, and what the meanings could not judge.

A code review, and a change to a skill, keep one reviewer as the default.

Does any line of review still say one reviewer is the default for a skill reviewed whole? No. Lines that pull the
other way:
- `agents.md:73`: "One per direction of a multi review: behavior, necessity, design or tests".
- `agents.md:73-74`: the coordinator "may share … other helpers' returns when useful". This is the general section the
  "fifth direction helper" belongs to. `agents.md:87` is more specific and should win, but the two say opposite
  things.
- `SKILL.md:108`: the coordinator "briefs one helper per direction" by `#direction-helpers`. The meanings helper is
  reached only through `skill.md:51-52`.
- `plan.md:12`: "four direction helpers".

Outside review, `orchestrate/references/roles.md:110-111` (one reviewer by default; helpers only on the user's ask)
governs cross-reviews of a diff, so it agrees.

### b. rnd: what the new text makes an agent do

Before sending any mark to the user or into the report, the agent asks whether the user already decided the matter by
an attributable decision:
- If so, the mark stays in its agent's return, and the report names that file.
- Only a mark that brings a fact the user lacked goes to them, with what that fact could change (`reflection.md:72-75`).
- `SKILL.md:67-68` routes every "put it to the user" through that bullet.

A reader's finding may reword or move a line, and removes one only as Facts allows (`writing.md:9`). In practice, a
line that holds a fact goes only on the user's words, through step 6's `retired`.

Does any other line of rnd contradict it? No line does, outright. Literal tensions, each inside the new bullet's own
scope ("this page or the steps … instead"):
- `reflection.md:79-80`: "Every `missing`, … goes into the report as the auditor wrote it".
- `reflection.md:116`: "none dropped".
- `reflection.md:142-143`: "Every `part`, `not met` and `unknown` … goes into the report".
- Step 9's "each agent's marks".

Other lines checked:
- `writing.md:50` (`idle`: "a line to remove on the user's word") agrees.
- Step 6's gate is stricter than Facts for a line that holds no fact: it needs `moved` or the user's words. Since
  writing.md's "only" states a necessary condition, this is no contradiction.
- `research.md:92`'s `remove` concerns a research rule, not a line of `<dir>`.

### c. review: chat answers and questions

What the new text makes an agent do:
- The session that holds the chat writes the owner's chat answers as a schema-9 export: digests, key, revision,
  progress, and each item with its answer in effect as the page would write it. That is a variant, an option or `text`,
  with the rest as the page leaves them.
- A next revision, or rnd's step 6, reads it and checks it by `record_sha256`, as it does a page export
  (`report-data.md:526-529`, `SKILL.md:100`).
- Every question to the owner, on the page or in the chat, carries variants and a recommendation. On the page it is
  therefore a `decision` card, which `check` holds to two or more variants with sourced consequences and a
  recommendation (`report-data.md:475-488`).

Places where a fresh agent would hesitate:
- "the same file" has no name or place in review's text. The runtime downloads `decisions-<key>.json`
  (`page/runtime.js:456`), and a next revision cites `previous/export.json` (`report-data.md:542`). No command writes
  or validates the export when it is written.
- `report-data.md:461-462` still sets `fact` and `evidence` kinds by "what the question asks", and :466-469 and
  :499-501 use them. Read literally, `SKILL.md:100` leaves no fact or evidence card on the page.
- Taken literally, the rule also covers the plan's approval question (`plan.md:48`) and "ask for it" (`SKILL.md:21`).

## 5. ISSUES, CHANGELOG, owner's words

**E220 is used once: confirmed.**
- `git grep E220 HEAD` finds only `ISSUES.md:10`.
- `git log -S E220 --all` finds only b63cf0d.
- No `## E` number repeats.

**E220 states defects with places: refuted in part.**
- It names findings 3–20 by topic and gives an evidence level ("level 2: one fresh reader", "not checked against the
  current text").
- Places appear only for some of them: writing.md, Facts and step 6 (finding 2), steps 6 and 7, step 4, the request
  reader's row. Findings 4, 5, 7, 9 and 11–20 name no file or section.
- For places it points to `research/2026-11-30-skill-review/iter6/t2/return.md`, which is not at HEAD (the folder has
  no `iter6/`) and holds places at 9d2c878.
- ISSUES.md's header asks for "the relevant file path and symbol or section".

**CHANGELOG entries are under `## Unreleased`: confirmed.** They sit at lines 45-57, between `## Unreleased` (6) and
`## 0.55.1` (59). The first bullet names the description and the eight agent rows. It is true but partial: the record
also draws the reflection.md and research.md row warnings.

**No line of the diff quotes the owner verbatim: confirmed.** Added lines hold no Cyrillic, and no five-word run is
shared with the owner's sections of `messages.md`.

## Recheck

Fix round 1: 07f12df..a18ec46 on b63cf0d. The tree is clean, and the stat is 9 files, +103 −34.

Everything ran in the same `mktemp -d` folder:
- `new2/`: `git archive HEAD`. `diff -rq` against the working tree's plugin shows nothing.
- `mid/`: HEAD with b63cf0d's `skill-comparison.mjs`.

Nothing in the repository or the run directory was changed, except this file.

### (a) Fenced `|` lines: confirmed for a page the diff shows whole; one limit remains

- **Red, then green.** `review-report.test.mjs` with b63cf0d's script: `1/102 failed`. It is the amended case, and the
  rule cut now warns `skills/x/SKILL.md:15: a table row with 2 filled cells … 1 meaning`. With HEAD's script:
  `all 102 passed`.
- **Iteration 5's record.** HEAD's `check` on the copy gives exit 0 and 16 warnings, with and without the trusted repo.
  They are line for line the 16 that b63cf0d's script gave.
- **My earlier synthetic record.** The ```` ```markdown ```` example row at :11 is now quiet.

The limit: `fencedLines` reads only the lines the saved diff shows (`head.lines` is `patchLines`, also with a trusted
repo), and restarts outside a block at a gap. So in a review of a change, a `|` line inside a fence whose opening fence
lies outside the hunk still warns. I reproduced this with a synthetic diff whose hunk is `@@ -6,5 +6,6 @@`, a fence
opened at line 3 and an added row at 9:

`skills/x/SKILL.md:9: a table row with 2 filled cells after the first is witnessed by 1 meaning; …` (exit 0)

A closing fence seen without its opener also opens a block. The rows after it would then go unchecked, a missed
warning rather than a false one. A whole-skill review, diffed against the empty tree, shows every line, so it is
unaffected. The script's comment states the restart.

### (b) Mode and the meanings helper: confirmed

All four places agree on `multi` as the default for a skill reviewed whole:
- `SKILL.md:23` is unchanged.
- `plan.md:11-15`: "one reviewer (default), or a coordinator with four direction helpers … For an agent skill, multi
  adds the meanings helper to the four, and it is the default for a skill reviewed whole".
- `skill.md:50`: "in `multi` mode (the default for a skill reviewed whole), build the draft map … then brief the four
  direction helpers and the meanings helper". The condition is kept.
- `agents.md:73-76` lists "for an agent skill its meanings" among the directions.

The meanings helper gets no other helper's return:
- `agents.md:74-76`: the coordinator may share other helpers' returns "except with the meanings helper, which gets
  only what its section names".
- `agents.md:87`: "no other helper's return".

`SKILL.md:108`'s `#direction-helpers` link now reaches a section that names the meanings helper. No line of review
says otherwise.

### (c) Export file and card kinds: confirmed, with residual wording

**The file is named.** `report-data.md:528-530` says the session writes the chat answers to `decisions-<key>.json`
beside the record, and a next revision copies it to `previous/export.json`. The code matches:
- the page downloads `decisions-${D.digest.key}.json` (`page/runtime.js:456`);
- `key` is `keyOf(review)` (`review.mjs:268`, `:998`);
- the next revision cites `previous/export.json` (`report-data.md:542`).

**The card kinds agree with `SKILL.md:100`.** `report-data.md:462-464` reads: "A question put to the owner asks a
choice, with variants and a recommendation, so it is a `decision`; a `fact` or `evidence` card asks its `resolver`, a
reader, a model or a run". `SKILL.md:100` reads: "Every question the record puts to the owner … so it is a decision
card; the plan's questions are not the record's". The rule is limited to the record's questions.

**Residual wording.** These lines still describe the owner answering a fact or evidence request:
- `report-data.md:500-503`: "a fact or evidence request the owner's answer"; "An answered fact or evidence request …
  is the owner's input".
- `report-data.md:605`: "an answer to a fact request is the owner's statement".

They now describe a card asked of another resolver that the owner may still answer on the page. This does not
contradict the new rule.

### (d) E220: confirmed

Findings 3-20 are now a numbered list (`ISSUES.md:18-65`). Each names its file, its section and its lines under
`rnd/` at `9d2c878`.

I compared them with the places in T2's return:
- Each E220 place is among T2's.
- :64-65 and :68-69 are merged as :64-69 in finding 18.
- A few of T2's places are left out: finding 4's SKILL.md:96, :121-122 and :140-141; finding 10's SKILL.md:64; finding
  17's writing.md:14. These are omissions, not wrong places.

I spot-read findings 5, 6, 8, 12 and 20 at 9d2c878, and each place holds its text. The pointer to
`research/2026-11-30-skill-review/iter6/t2/return.md` is kept. That copy is not yet at HEAD.

### (e) CHANGELOG bullets 1 and 3: confirmed

Both still sit under `## Unreleased`, at lines 45-60, before `## 0.55.1` at :62.
- **Bullet 1:** "16 warnings: the description … and fifteen table rows (the Agents table's eight, the five rows of
  reflection.md's lens table, two of research.md's)". This matches the run: 1 + 8 + 5 + 2. "A `|` line inside a fenced
  code block is no row" holds as far as (a) says.
- **Bullet 3:** "to the file the page downloads" and "Every question the record puts to the owner … is a decision card;
  a fact or evidence card asks another resolver". This matches `SKILL.md:100` and `report-data.md:462-464, :528-530`.

The added lines of the whole diff still hold no Cyrillic, and E220 is still used once (`git grep`).

### (f) Suites and gate: confirmed

Run in `new2/`:
- `skills.test.mjs`: 12 of 12, 79 pages, 16 skills.
- review-report: all 102 passed.
- review-decisions: 14/14.
- review-page: 21/21.
- review-eval: all 27 passed.
- skill-check: all 24 passed.
- lint-draft: all 14 passed.
- gate-checks: all 26 passed.

rnd's gate, with the rewritten `dispositions-review.txt`:
- review: `0 line(s) lost, 8 answered by a disposition`, exit 0.
- rnd: `0 line(s) lost, 2 answered by a disposition`, exit 0.

Without dispositions, review lists 8 LOST lines: SKILL.md:23 and :100, agents.md:73 and :74, report-data.md:376 and
:461, skill.md:50 and :51. plan.md is no longer among them.

The format check passes: review 8 of 8 rules (body 97/499 lines), rnd 8 of 8 (body 135/499).

## Recheck 2

Fix round 2: 4a96de8..4ba582e on e7576fc. Three research files are uncommitted: README.md (modified), and
`iter5/review/chat-answers.json` and `iter5/review/decisions-0df2d5ad9b.json` (untracked).

Everything ran in a `mktemp -d` folder:
- `new3/`: `git archive HEAD`, identical to the working tree's plugin.
- `mid3/`: HEAD with a18ec46's `report.mjs` and `skill-comparison.mjs`. These are the only script files changed
  between a18ec46 and HEAD.
- `clone/`: a `--shared` clone at 4ba582e, for the package suite.
- `exp/`: copies of the v3 record, its diff and `chat-answers.json`.
- `base/…/orchestrate`: `git archive 3ddfd84`.

Nothing in the repository or the run directory was changed, except this file.

### (a) Continuation as the default after an rnd Change: confirmed in the named files; one line outside them disagrees

For a skill with a previous whole record, the named files make the continuation with one reviewer the default, and
multi the default only with no previous record:
- `SKILL.md:23`: Mode multi is the default "for an agent skill reviewed whole with no previous record to continue".
  Result: a continuation is "the default for a skill whose previous whole record the plan can continue".
- `skill.md:18-20`: "Where the plan offers a continuation, it is the default Result, read by one reviewer … `multi` is
  the default only for a skill reviewed whole with no previous record to continue". `skill.md:52-53` carries the same
  condition.
- `plan.md:14-15` (Mode) and `plan.md:27-28` (Result): "the continuation is the default, with one reviewer on the
  change since".
- `agents.md:89-91`: in a continuation, the meanings helper gets only the blocks read again and their new or rewritten
  meanings.
- `report-data.md:592-597`: an rnd Change made from the export's answers does not by itself withhold the continuation.
  An answer withholds it only when it changes a requirement that an unchanged block serves. For a skill, the offered
  continuation is the default with one reviewer.
- `rnd/SKILL.md:65`: "Where its last review left a whole record, the next revision of it, a continuation: one reviewer
  and its checking agents read what changed since, not yet timed; otherwise several agents, about an hour".
- `orchestrate/references/roles.md:110` and `:111`: multi is the default "for an agent skill reviewed whole with no
  previous record to continue", and the helper row lists "and for an agent skill its meanings".
- No other orchestrate page names the helpers or the Mode (grep).

Not consistent:
- `plugins/entrust/plugin/README.md:35`, in the installed payload, still says review runs "one reviewer by default, or
  on request a coordinator that uses fresh-context helpers per direction". No iteration-6 round changed it; I missed it
  in round 1 because I searched only review's folder.

Minor:
- rnd:65 promises a continuation wherever a whole record exists, while review offers one only under the conditions
  at `report-data.md:561-563`.
- "Priced as such" is "not yet timed", with no figure.

### (b) Cut warnings skip carried blocks: confirmed

- **Code.** `checkMeanings` passes a `carried(n)` test from check's owner map (`skill-comparison.mjs:265-266`), and
  `cutWarnings` uses it (`:195-206`):
  - a row on a carried block's line is skipped;
  - a frontmatter value is skipped only when all its non-blank lines are carried.
- **Red, then green.** `review-report.test.mjs` with a18ec46's two scripts: `2/103 failed`.
  - The cut case's carried part still warns `:3-6`, `:12` and `:13`.
  - The export case exits 2 with the usage line, since the command did not exist.
  - With HEAD's scripts: `all 103 passed`.
- **The case.** It calls `checkMeanings` directly with block 1 marked `carried`. It is not a CLI continuation, since
  `check` would need a previous record behind a carried block.
- **Iteration 5's record** still gives 16 warnings.
- **E221's case** (a fence opened outside the hunk) still warns, as E221 records.

### (c) `report.mjs export` and the v3 export: confirmed

I checked `decisions-0df2d5ad9b.json` against the committed record as a next revision reads an export:
- `schema_version` 9;
- `record_sha256` = sha256 of `review.json` = `50771964…`;
- `diff_sha256` = the record's and `review.diff`'s = `571baa96…`;
- `key` = `keyOf(record)` = `0df2d5ad9b`, which matches the file name;
- `revision` = the passport head, and title and range are the record's;
- 33 items in the page's order (q1–q11, the 20 findings by id, i1–i2), with keys as the page builds them
  (`runtime.js:78` uses the same `itemsOf`; `page.mjs:307` uses ids from 1);
- the meta comes from the same sources as the page's `exportPayload` (`runtime.js:407-408`);
- the digest and key equal the v3 page's data island (`review.html`).

Answers:
- q1, q2, q3, q8, q10 and q11 are `decision` cards, `decided`. Each records a variant the record offers (id and
  text), each the record's recommendation, as item 36's "by the recommendations" asks.
- q4, q5, q6, q7 and q9 are `fact` cards with no variants, `answered` with `text`.
- 22 items are open, with no comments and no checks.

A rerun gives the same bytes. The command, run in `exp/` from the copied `chat-answers.json`, wrote a file
byte-identical (`cmp`) to the one in the research folder. A second run exited 0 and left the bytes unchanged.

No owner's words verbatim. The export's Cyrillic is only the record's title, range and the record's variant texts,
which are the reviewer's words. No three-word run of the owner's own words (their Russian lines and «…» picks in the
run's `messages.md`) occurs in the export or `chat-answers.json`.

The five `text` answers are the session's paraphrases of the dialog variants the owner picked (research
`messages.md` items 37 and 39), each saying so. A next revision reads such text as the owner's statement
(`report-data.md:605`).

### Items 1-9 of fix round 2

1. **Confirmed.** `reflection.md:79-80`: "…as the auditor wrote it, except as the first bullet says."
2. **Confirmed.** `roles.md:110-111`, as in (a). No other orchestrate file needs it.
3. **Confirmed, with three loose references.** D29 is in `DECISIONS.md:366-383`, in the header's format (Date, Word,
   Stands at, Rejected, Evidence), and is the only D29. Its Word paraphrases item 8, matching the research copy's
   English paraphrase, with no Cyrillic. The loose references:
   - Word cites items 40 and 41 of `[srmsg]`, but the research `messages.md` ends at 39.
   - Evidence points to run.md "Plan", but the Mode stands under "Review's seven choices, as taken" (`:59-72`) and the
     figures under "v3 run log" (`:159`).
   - The T2 path is not in the repository yet.
4. **Confirmed.**
   - E221 (`ISSUES.md:10-22`) gives the file and functions, observed versus inferred, both cases, the whole-skill
     exemption and an issue text. It is used once (`git grep`, `git log -S`), and no `## E` repeats.
   - E220 maps T2's left-out places to their places at e7576fc:
     - finding 4's 9d2c878 :96 → :99, and :140-141 → :144;
     - finding 10's :64;
     - finding 17's `writing.md` :14 → :15.
   - Finding 4's :121-122 (step 7's parenthesis on the source record) no longer exists at e7576fc, removed by b627fcc,
     so it is rightly not mapped.
5. **Confirmed**, as in (c).
6. **Confirmed (uncommitted).** The README opening names six iterations, which versions ran in which, iteration 6 a
   change with no run, and PLAN.md for the state; PLAN.md:160 holds "Iteration 6". The v4 row says no review run, by
   item 39, and "checked … by the suites, rnd's gate with a dispositions reader, and a verifier". The v3 row's Page
   cell links the export and the answers file.
7. **Confirmed**, as in (a) and (b), plus the `export` command with its case. Residuals as in (a).
8. **Confirmed.**
   - E220's states match T2v's marks table (`t2v/return.md:30-49`):
     - dropped: 1 and 2 fixed; 6, 11 and 12 decided; 8, 9 and 13 refuted; 16 fixed by item 9;
     - kept: 3, 4, 7, 10, 17, 18 and 20 in part; 5, 14, 15 and 19 whole;
     - "only 14 makes an agent act wrongly": T2v marked 14 and 16 "yes", and 16 is now fixed.
   - Line numbers spot-read at e7576fc are right: SKILL.md :120, :121, :128, :147; reflection.md :73, :118, :146;
     writing.md :15, :36, :50.
9. **Confirmed.** `rnd/SKILL.md:143-144` names `scorecard.md`, the count of `answers.md`'s departures, and each return
   that keeps a decided mark. These are T2v's three missing report items (finding 16).

### CHANGELOG

- Bullets 1-4 are under `## Unreleased` (lines 45-71), before `## 0.55.1` at :72.
- Bullet 1 adds "neither warns on a carried block's lines". Its "a `|` line inside a fenced code block is no row"
  holds within E221's limit.
- Bullet 2 states the continuation default, the withholding answer, rnd's offer, orchestrate's rows and D29.
- Bullet 3 states `report.mjs export`.
- Bullet 4 states step 9 and the "except" clause.
- The whole diff since 3ddfd84 adds no Cyrillic line.

### (d) Suites and gate: confirmed

Run in `new3/`:
- `skills.test.mjs`: 12 of 12.
- review-report: 103/103.
- review-decisions: 14/14.
- review-page: 21/21.
- review-eval: 27/27.
- skill-check: 24/24.
- lint-draft: 14/14.
- gate-checks: 26/26.
- orchestrate: 13/13.
- fragments: 2/2.
- package: 15 passed and 7 skipped in a tree with no .git; in `clone/` at 4ba582e, 21 passed and 1 skipped (the tag
  case).

rnd's gate with the writer's dispositions, `--installed plugins/entrust/plugin`:

| Skill | With dispositions | Without |
|---|---|---|
| review | `0 lost, 8 answered`, exit 0 | 8 LOST: SKILL.md:23, :100; agents.md:73, :74; report-data.md:376, :461; skill.md:50, :51 |
| rnd | `0 lost, 3 answered`, exit 0 | SKILL.md:65, :67; writing.md:9 |
| orchestrate | `0 lost, 2 answered`, exit 0 (against `git archive 3ddfd84`) | roles.md:110, :111 |

The format check passes 8 of 8 rules for review (body 97/499), rnd (137/499) and orchestrate (136/499).
