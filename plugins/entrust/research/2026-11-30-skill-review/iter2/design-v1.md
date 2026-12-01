# Design of review v1: the flow of a skill held by the record

For the writers of iteration 2 and their plan critic. Base: `plugins/entrust/plugin/skills/review/` at `08ee1d4`
(entrust 0.53.1). Paths without a prefix are under that folder; `evals/` is `plugins/entrust/evals/`; run files are
under the run folder. Evidence levels as AGENTS.md: 1 the line resolves, 2 an independent reader would agree, 3 made
to happen.

## What v1 is

Four changes, from the critic of direction's hypotheses 1 to 4 (`iter1/cd1/return.md`; `decisions.md` item 19):

| # | Change | New in the record | New in `ground.json` | The page draws |
|---|---|---|---|---|
| C1 | who acts on a route step | `actor` on a step | nothing | lanes in a route's flow; a route-by-step matrix |
| C2 | a recorded session confirms a step | nothing | nothing | the same evidence tag, reworded from "test" to "run" |
| C3 | outside places that cite the diff's lines | nothing | `citations` | a list under "Found by script"; "Cited by" on a block |
| C4 | the measure of v1 against v0 | nothing | nothing | nothing; frozen below with v0's values |

One record field is new. Nothing of iteration 3 (facts of a unit, their fate between revisions) is in v1; the last
section says what v1 leaves for it.

A skill is still reviewed as an all-added change in the ordinary `review.json` (`a1/return.md`, verdict and mapping;
`goal-3.md`). A route with no `actor` is drawn as today, and a record with no `ground.json` gets no citation list, so
a code review changes in two places only: the words of the evidence tag (C2), and a citation list with at most two
warnings when `ground` ran and outside files cite the changed lines (C3).

## What I ran before writing this (level 3)

In `iter2/probe/`, a copy of v0's record, checked by v0's scripts with the repository at `08ee1d4`:

- The copy as it stands: `report.mjs check` exit 0.
- With a `ran` coverage statement for a recorded session (revision `8a98edf`, a line of
  `plugins/entrust/research/2026-11-29-real-use/result-2.md` as its source) cited as `confirmedBy` on a route step:
  `check` exit 0, one warning ("cites a run at 8a98edf, not the reviewed head 08ee1d4: the page shows it as tested at
  another revision"); `render` exit 0; the printout words it «Проверено тестом на другом коде». So C2 needs no field,
  and its only defect is the word "test".
- With `actor` on two steps: `check` exit 0 and says nothing. v0 ignores an unknown step field, so v1 must check it.
- The reference search for C3 (`iter2/measure/measure.mjs`): 1,167 citations of rnd's lines in 76 files outside rnd;
  12 are in `plugins/entrust/ISSUES.md`, 1,155 in `plugins/entrust/research/`; 33 name a line past the end of its
  file. The list is noise unless the reviewer can answer a whole directory at once; C3 is designed for that.

Read for this design: `scripts/review.mjs:570-740`, `scripts/ground.mjs:1-60, 310-498`, `scripts/report.mjs:1-40,
79-96, 268-330`, `scripts/page.mjs:148-222`, `scripts/page/runtime.js:608-870` and its function index,
`scripts/page/README.md`, `references/report-data.md`, `scripts/labels.mjs` (the flow and ground keys). Not read:
the rest of `runtime.js` (the Diff tab, `diffPanel` at `:1992`), `page.css` beyond the flow rules, `document.mjs`
beyond its route line, the test files beyond their imports and the lines that assert the evidence words.

## The interface, fixed before any writer starts

The three writers share no file. They share these names; the record-and-scripts writer lands them first.

### Record (`review.json`)

`routes[].steps[].actor`, optional, a non-empty string:

- `"user"`: the user acts (a word the session waits for, an answer to a question);
- `"session"`: the session that follows the skill acts;
- `"script"`: a script runs;
- any other text: the name of a fresh agent the session starts, as the skill names it (`"dispositions reader"`).

### Derived, owned by `scripts/review.mjs`

    export const ACTORS = ["user", "session", "script"];
    export function laneOf(step, review)      // "user" | "session" | "agent" | "script"
    export function edgesOf(route)            // [{ from, to }] zero-based: the links, or the steps in order
    export function routeMatrix(review)       // null, or { columns: [blockNumber], rows: [{ route, cells: [cell|null] }] }

- `laneOf`: `actor` when it is one of `ACTORS`; `"agent"` for any other `actor`; with no `actor`, `"session"` when the
  step's file has the purpose `docs` (`purposeOfPath`, `review.mjs:99`) and `"script"` otherwise. A step's file is its
  block's path, or the path of its `at`.
- A route **has lanes** when at least one of its steps has `actor` and its `kind` is not `states`.
- `routeMatrix`: over the routes that have lanes. A column is a block that is a `session`-lane step in two or more of
  them, in block order. A row is such a route with at least one column, in record order. `null` with fewer than two
  rows or two columns. A cell is `null` when the route has no step at the column's block, else:

      { step,                      // zero-based index of the route's first step at that block
        users: [k], agents: [{ k, name }], scripts: [k],   // steps of other lanes that an edge joins to this step
        back: boolean,             // an edge returns to this step from a later one
        items: number,             // findings and questions the step names
        confirmed: boolean }       // the step has confirmedBy

  A non-session step belongs to each session step with an edge into it or out of it (`edgesOf`).

### `ground.json`

    "citations": [{ "at": "path:line",            // the citing place, outside the diff's added lines
                    "cites": "path:line[-line]",  // the cited place, its path resolved to the diff's file
                    "quote": "the citing line, trimmed, at most 160 characters",
                    "in": [from, to],             // Markdown only: the citing line's section, heading to next heading
                    "beyond": true }],            // only when the cited line is past the end of its file at the head
    "citations_more": 0                           // citations found beyond the limit and not listed

`check` returns them in its `ground` result:

    ground.citations = { found, files, beyond, more,
                         list: [{ at, cites, quote, in, beyond, followed }] }

### Page data (`scripts/page.mjs` to `runtime.js`)

- `routes[].lanes`: boolean; `routes[].steps[].actor`: string or `null`; `routes[].steps[].lane`: one of the four, or
  `null` when the route has no lanes.
- `matrix`: `routeMatrix`'s value, or `null`.
- `ground.citations`: as `check` returns it, each entry with `block` (the number of the block that owns the cited
  line, or `null`) and `place` (the cited place as `placeOf` gives it, for a link into Diff).

### Labels (`scripts/labels.mjs`, both catalogs; values are the record writer's to word, the keys are fixed)

`route.actor`, `route.matrix`, `p.lane.user`, `p.lane.session`, `p.lane.agent`, `p.lane.script`,
`p.flow.view.lanes`, `p.matrix.title`, `p.matrix.note`, `p.matrix.off`, `p.matrix.confirmed`, `p.flow.actor`,
`ground.citations`, `p.ground.citations-note`, `p.ground.beyond`, `p.cited-by`. Reworded, keys unchanged:
`p.flow.confirmed`, `p.flow.confirmed-other`, `p.flow.confirmed-unknown`, `p.flow.note`, and the printout's
"Confirmed by a test" key.

### Selection and links

Nothing new. A matrix cell selects its step by the existing `route:<i>:s:<k>` and `#summary/route<i>/step<k>`.

## C1. Who acts on a route step

**Why.** v0's record held order and nothing of who acts: the wait for the user's word was a role string, an agent was
no object, and every lane and matrix cell of the mock-ups was the mock-up author's reading (`iter1/review/gaps.md`
§2; `iter1/g1/notes.md`, "Notes for whoever builds this"). `links` already hold a fork, a return and a loop
(`references/report-data.md:227-229`); v0's reviewer wrote none (`iter2/measure/v0.json`: 0 routes with links).

**Field and its Flags sentence.** `actor` on a step. The reviewer sets it where someone other than the default acts:
the user, or a fresh agent by its name. The default cannot decide, because a line of a page names no actor
mechanically: "Wait for the user's word" and "Start it and give it only the paths" are both Markdown blocks. Without
it the page cannot put a wait or an agent in its lane, and the matrix cannot mark them. The default covers the rest
with no word from the reviewer: a step in a page is the session's, a step in code is a script's.

Agent names share the field with three reserved words. Rejected: a second field for the name, because its Flags
sentence would repeat the first's, and `lane` plus `name` could disagree.

**Files and functions.**

- `scripts/review.mjs`: `ACTORS`, `laneOf`, `edgesOf`, `routeMatrix` (new exports); the routes loop of `check`
  (`:602-648`).
- `scripts/report.mjs`, `markdown()` (`:79-84`): a step line gains its actor (`route.actor`) when set; after the
  routes, the matrix as lines of text (`route.matrix`) when `routeMatrix` is not `null`. The checking agents read the
  printout, so nothing analytical lives only in the page (`report.mjs:35-36`).
- `scripts/report.mjs`, `carry` (`:220-221`): a carried route keeps `actor` as it keeps every step field; confirm it
  by a test, change nothing if it holds.
- `scripts/page.mjs` (`:216-220`): the page data above.
- `scripts/page/runtime.js`: `flowView` (`:616`), `flowCard` (`:681`), `flowNode` (`:674`), `flowList` (`:763`),
  `flowPanel` (`:783`), `summaryHtml` (`:1207`, the matrix before `#sum-routes` at `:1225`); `drawFlow` (`:690`)
  unchanged.
- `scripts/page/page.css`: lanes and the matrix. `scripts/page/document.mjs` (`:49`): actor words in the route list
  and the matrix as a table, for the page without JavaScript.

**What `check` refuses and warns.**

- refuses `actor` that is not a non-empty string;
- refuses `actor` that differs from a reserved word only by case or spaces ("User"), naming the reserved spelling;
- refuses two agent names in the record that differ only by case or spaces: one name for one agent;
- refuses `actor` on a step of a `states` route: a state has no actor;
- warns of a route that has lanes and no step of the `user` lane: say where the session waits or reports, or that it
  never does. This is the one warning a reviewer answers by writing a step, not prose.

**What the page draws, and from which field.**

1. *Lanes* (mock-up frame (b), `iter1/g1/shots/m-b-light.png`). A route that has lanes gets a third view, "Lanes",
   beside Flow and List, and opens in it. Rows are `flowRows`' rows, unchanged; each row is a grid whose columns are
   the lanes present in the route, in the order user, session, agent, script, with a header from `p.lane.*`. A node
   sits in the column of its `lane`. A node with `actor` shows it where a block node shows `B<n>`. Edges are
   `drawFlow`'s, which reads the nodes' rectangles and needs no change. The step's panel gains "Who acts"
   (`p.flow.actor`). A route without lanes offers Flow and List only, as now.
2. *Matrix* (mock-up frame (a), `m-a-light.png`). One card, "Routes and steps", above the route rows when `matrix` is
   not `null`. A row per route, a column per shared block headed by `B<n>`, the block's place and the start of its
   `does`. A cell that holds a step is a button that selects it; it shows a filled mark, `‖` when `users` is not
   empty, each agent's name shortened with the full name in its title, a script mark when `scripts` is not empty, a
   return mark when `back`, the count of `items`, and the evidence tag's colour when `confirmed`. An empty cell is a
   ring and no button. The last column is the route's "confirmed N of M", which the route row already shows.

Not drawn in v1, each for a reason: the mock-up's "by condition" cell (no field says a step is conditional; the
condition is the words of `via`); the attribute rows under the matrix (the same cells transposed); an agent's model
and marks as fields (they are the words of the step's `role`); files of the run directory on a node.

**How it shows a skill.** The reference page tells the reviewer: one route per row of the skill's route table, a step
per numbered step at its block, a `user` step where the text waits or asks, an agent step at the block of the
agent's row or brief, a script step at the block of the command's entry, and `links` for a return or a loop. For rnd
that is six routes over nine shared step blocks, which is frame (a). Agents and scripts sit in the row below their
step, not beside it as in frame (b): the layout stays derived from order and links, with no coordinates in the
record (`runtime.js:609-611`).

**How it leaves a code review unchanged.** No `actor`, no lanes, no matrix: `routes[].lanes` is `false`, `matrix` is
`null`, and the view control, the node, the panel and the printout are byte-for-byte today's. The test below
asserts it on the existing themed record.

**Tests.**

- `evals/review-report.test.mjs` (suite `review-report`): `laneOf` on a page step, a code step and each `actor`;
  each refusal and the warning, in the table form of the existing malformed-flow case (`:432`); `routeMatrix` on a
  record of three routes sharing two blocks (columns, `null` cells, `users`, `agents`, `scripts`, `back`), and `null`
  for a record with no `actor`; the printout's actor and matrix lines; `carry` keeps `actor`.
- `evals/review-page.test.mjs` (suite `review-page`): the page data carries `lanes`, `lane`, `actor` and `matrix`;
  for the existing fixtures `lanes` is `false` and `matrix` is `null`.
- `evals/review-page-browser.test.mjs` (suite `review-page-browser`, local only): a route with lanes opens in Lanes,
  each node's left edge lies inside its lane's column, the existing edge sampling (no edge touches a step that is
  not its end) passes on it; a matrix cell selects its step and opens the route's flow; a record with no `actor`
  shows two view buttons and no matrix.

## C2. A recorded session confirms a step

**Why.** On a skill's pages a test of behaviour is a session. v0's page showed 39 page steps as "Read" and none
confirmed (`iter2/measure/v0.json`), while the tests helper had built the table of which session ran on which text
and it reached no field (`iter1/review/response.md`, "Что не запускалось"). The probe above shows the existing field
takes a session as it is.

**Field.** None. A session is cited as any run is: a `coverageStructured` statement of kind `ran` whose `text` says
what the session did, `revision` the revision of the skill it ran on, `by` and `where` who ran it and where its
record lies, with the record's line as its source; `confirmedBy` on the step cites that statement by `ref` and the
line of the session's record or marks that shows the step, by `at` and `quote`. Rejected: a field on the statement
that says "session" or "test". Its Flags sentence can be written, but the page then needs it only to choose one word,
and a neutral word needs no field.

**Files and functions.**

- `scripts/labels.mjs`, both catalogs: `p.flow.confirmed` "Confirmed by a run" / «Подтверждено запуском»;
  `p.flow.confirmed-other` "Run on other code" / «Запуск на другом коде»; `p.flow.confirmed-unknown` "Run; revision
  match unknown"; `p.flow.note` and the printout's key the same way. What ran is the run's own text, which the
  step's panel already shows with its revision, `by` and `where` (`runtime.js:775-780`).
- `scripts/review.mjs`, `confirmations` (`:577-593`): one message reworded ("cite the test's line that asserts it" to
  "cite the line that shows it: a test's assertion, or the line of a session's record"). No rule changes.
- `references/report-data.md` (Routes, `confirmedBy`, `:233-237`) and `SKILL.md`, "Analyse" ("A step or link that a
  test you ran asserts"): a run confirms; for a skill's text a recorded session is the run.

**What `check` refuses and warns.** As today. A session at an earlier revision of the skill draws the existing
warning and the page's "Run on other code". That is the wanted reading: the step was seen in a session, on a text
that may have changed since.

**What the page draws.** The existing tag on a node, a list row, a link and a matrix cell (C1), from `confirmedBy`.
Mock-up frames (a) and (b) leave "seen in sessions" empty; this fills it.

**How it leaves a code review unchanged.** The rules and the data are unchanged. Five label keys change their words in each catalog, so a code
review reads "Confirmed by a run" where it read "Confirmed by a test". This is the one visible change to every
review, and it goes to the changelog as such.

**Tests.** `review-report`: a step confirmed by a `ran` statement whose source is a file of the repository other
than a test passes `check`, and the printout gives the run's text, revision and where; the existing cases that
assert the old words (`:426`, `:481`) take the new ones. `review-page-browser`: the same at `:1540-1571`, `:1638`,
`:1749`.

## C3. Outside places that cite the diff's lines

**Why.** Four of v0's six page findings were ledger entries the reviewer and a helper found by search; the mock-up
author found, in passing, an entry citing line 191 of a file of 140 lines and another off by one; the critic found an
entry missing from the draft (`iter1/cd1/return.md`, hypothesis 3). `ground` reads entry points in changed code
only (`scripts/ground.mjs:1-5`); all 25 places it found for rnd were in the script and its adapter.

**Field.** None in the record. `citations` in `ground.json` is written by the script and by nobody else, so it has no
setter to name; the limit on its length is a constant of the script, as `perName` and `calls` are
(`ground.mjs:321`).

**Files and functions.**

- `scripts/ground.mjs`: new `export function citationsOf(files, checkout, { limit = 2000 } = {})`.
  1. With no commit (`checkout.sha` is `null`) it returns nothing, as callers are not listed without one
     (`report.mjs:287`).
  2. The tracked paths at the commit, once (`git ls-tree -r --name-only`).
  3. For each distinct base name of a diff file, one fixed-string search of the tracked text files at the commit for
     `<basename>:` (`git grep -nIF`), then on each hit the token `([\w.@/-]*<basename>):(\d+)(?:-(\d+))?`.
  4. A token cites a diff file when its path names exactly one tracked file, by equality or as a tail at a `/`, and
     that file is in the diff. A bare `SKILL.md:12` names many files and is left out; `check.mjs:293` names one.
  5. Kept when the cited line is one the diff adds, or is past the end of the file at the commit (`beyond`). Left
     out: a citing line that the diff itself adds.
  6. `in`: for a citing file with the purpose `docs`, the lines from the nearest heading above to the line before
     the next heading; `quote`: the citing line.
- `scripts/report.mjs`, the `ground` command (`:291`): writes `citations` and `citations_more`; its closing line
  adds the counts.
- `scripts/review.mjs`, `check` after the candidates (`:717-721`): reads `g.citations`, marks each `followed`, adds
  the warnings, returns `ground.citations`.
- `scripts/report.mjs`, `markdown()` (`:86-87`): the unfollowed citations by citing file, with counts, for the
  checking agents.
- `scripts/page.mjs` (`:186-188`), `runtime.js` `groundHtml` (`:828`) and the block's panels (`flowPanel`'s step,
  `diffPanel` at `:1992`), `document.mjs` (`:100`).

**A citation is followed** when either holds:

- some `at` anywhere in the record lies in the citing file and overlaps the citation's `in`, or its line where it
  has no `in`. A finding sourced at the ledger entry's heading follows every citation in that entry.
- a `coverageStructured` statement's `text` names in backticks the citing file, or a directory that holds it. One
  statement, "`plugins/entrust/research/` holds records of earlier revisions; their citations were not followed",
  answers 1,155 of rnd's 1,167.

The second rule reads words, as `onRoute` reads a route's words for a name in backticks (`ground.mjs:437`). Coverage
is where the contract already puts what was read and what was not (`report-data.md:249-258`). Rejected: a path
filter in `ground`, because it is a flag whose default cannot be right for another repository; a list in the record
of ignored files, because it is a new field for what a coverage statement says.

**What `check` warns.** Nothing is refused: a stale citation is a finding about the citing file, and a record that
reports it is valid (`a1/return.md`, objection 2).

- `N places in F files outside the diff cite its lines, and the record follows none in M of them (<the first six
  files with their counts>): name the place in a finding, a question, an idea or a source, or say in a coverage
  statement which files were not followed`. Gone when every citation is followed.
- `<citing place> cites <path>:<line>, and <path> has <n> lines`, for the first six unfollowed citations with
  `beyond`, then a count. Gone when each is followed.

Both can be answered in the record, unlike v0's entry-point warning, which printed at every run
(`iter1/review/gaps.md` §5).

**What the page draws.**

- Under "Found by script" on Summary, a third list (`ground.citations`): "Cited from outside the diff: N places in F
  files, K past the end of a file", grouped by citing file with its count, unfollowed first; each cited place links
  to its line in Diff. From `ground.citations.list`.
- On a block, in the step panel and the Diff panel, "Cited by" (`p.cited-by`): the citing places whose cited line
  the block owns, each with its quote and a mark when `beyond`. From the entry's `block`. This is the reverse view
  of mock-up frame (d)'s panel ("ISSUES, цитирующие строки единицы"); the graph of frame (d) is not built.

**How it shows a skill.** For rnd as a whole every line is added, so every citation of its lines is listed: the
twelve in `ISSUES.md` are the ledger entries the reviewer had to find by search, and the one past line 140 is a
warning of its own.

**How it leaves a code review unchanged.** Only citations of lines the diff adds, or past a file's end, are listed.
A review with no `ground.json`, or of a change no tracked file cites by `path:line`, gets no list and no warning. A
review in a repository that does cite changed lines gets the list and at most two warnings, each answerable.

**Limits, to say in the script's header.** It reads `path:line` only: a decision that names a heading ("Stands at")
is not found. It cannot tell a citation of an earlier revision from one of this revision. A citation of an unchanged
line that insertions above have moved is not found. A bare base name that several files share is left out.

**Tests.** `review-report`, in a prepared repository with three tracked files added outside the diff: one citing a
changed line by a path tail, one citing a line past the file's end, one citing a base name two tracked files share.
Assert: `ground.json` lists the first two, the second with `beyond`, and not the third; `check` gives both warnings;
a finding source at the first citing line removes the first warning; a coverage statement naming the second file in
backticks removes the second; a diff no file cites writes an empty list and no warning. `review-page`: the page data
carries the list with `block` and `followed`. `review-page-browser`: the list under "Found by script" opens a cited
line in Diff; a block's panel shows "Cited by".

## The reference page and the other text (C1 to C3 in words)

New file `references/skill.md`, linked from `SKILL.md`; it says only what differs for a skill reviewed whole. The
four directions stay owned by `SKILL.md`, the record by `references/report-data.md`, and the standard for a skill's
text by `../rnd/references/writing.md`, which the page links and does not restate (`a1/return.md`, item 2, row 1).
Its parts:

| Part | Says | Rests on |
|---|---|---|
| The object | the diff of the skill's folder against the empty tree; `passport.base` says so; scripts in it are reviewed as code | `v0/run.md`, "Material"; `a1/return.md`, probe |
| The task | the owner's words about the skill, quoted, are its requirements; without them most blocks become questions | `p0/return.md`, objection 2 |
| Blocks | divide to a step, a table row, a list item; a script kept whole says so in `whole` | `iter1/review/gaps.md` §1; `report-data.md:22-25` |
| Routes | one per row of the skill's route table; a step per numbered step; `actor`; a wait is a `user` step; a return or loop is a link; a step a route skips is no step | C1 |
| Evidence | what an agent that follows a page does is shown only by a session; a reading is `read`; a session is cited through `confirmedBy` | C2; `iter1/review/gaps.md` §5 |
| Citations | after `ground`, follow each listed place or say which files were not followed | C3 |

`SKILL.md`: one sentence in "Plan" that links the page, the reworded sentence in "Analyse" (C2), and "or a skill as
a whole" in the description. The body is 18,061 characters of the 20,001 that survive a compaction
(`plugins/entrust/plugin/skills/claude/scripts/check-skill.mjs:53`); the edit adds under 300.

`references/report-data.md`: Routes gains `actor` and "a run" (`:220-237`); "Making it" step 3 gains the citations
and step 4 the two warnings (`:30-51`); the Format example gains one `actor`.

## Three writers, no shared file

| Writer | Owns | Checks it runs |
|---|---|---|
| T, text | `SKILL.md`, `references/skill.md` (new), `references/report-data.md`, `plugins/entrust/CHANGELOG.md` (Unreleased) | rnd's `scripts/check.mjs` on `review` with `--installed`, its gate with `--against` and `--dispositions`, `node scripts/skills.test.mjs` |
| R, record and scripts | `scripts/review.mjs`, `scripts/ground.mjs`, `scripts/report.mjs`, `scripts/labels.mjs`, `evals/review-report.test.mjs` | `node plugins/entrust/evals/review-report.test.mjs`; `review-eval` and `review-decisions` unchanged and passing |
| P, page | `scripts/page.mjs`, `scripts/page/runtime.js`, `scripts/page/page.css`, `scripts/page/document.mjs`, `scripts/page/README.md`, `evals/review-page.test.mjs`, `evals/review-page-browser.test.mjs` | `review-page`; `review-page-browser` locally |

Nobody edits `evals/review/report-fixtures.mjs` or `evals/review/prepare.mjs`, which two suites import; a writer
that needs a new record builds it in its own test file. `scripts/page/README.md` is P's because it says what the
page's code does.

Order:

1. The coordinator freezes this section's interface and the measure below in the run's protocol, before any writer.
2. R lands the interface alone: the four exports of `review.mjs`, the label keys in both catalogs, the `citations`
   shape written by `ground` and returned by `check`. Its suite passes.
3. T, R (the rest of C1 and C3, the printout, the reworded messages) and P work in parallel. P imports R's exports
   and reads R's labels; it edits neither.
4. Together: the three review suites, `skills.test.mjs`, rnd's check and gate on `review`.
5. Regression on v0's record: `report.mjs render iter1/review/review.json <repo>` under v1's scripts exits 0, the
   page shows no lanes and no matrix, and after `ground` is run again it shows the citation list.
6. The one review run of v1 on the frozen material, by `v0/run.md`.

## The measure of v1 against v0

Frozen here before v1 is written. It is exploratory: one run a version, on material the versions are shaped on
(`v0/run.md`). Findings, questions and ideas are counted and are not the comparison: twelve of v0's eighteen
findings sit in the one script and will be found again whatever v1 changes (`iter1/cd1/return.md`, hypothesis 4).

M2 to M5 are computed by `iter2/measure/measure.mjs <dir of the record> <repo> <head>` and the commands under M5;
v0's output is `iter2/measure/v0.json`. M1 is counted by hand from the lists below.

### M1. Fields of a mock-up frame, by where their value comes from

For each field listed: **record** when the page of that version draws it from `review.json` and `ground.json` with
nobody reading the skill at that moment; **reading** when someone had to read the skill's text, its code or the
repository's records to fill it; **empty** when nothing shows it. For v0 the page is `iter1/g1/mockups.html`, whose
badges say which. For v1 the page is the rendered `review.html`: a field the page does not draw is empty.

Frame (a), the matrix, 16 fields:

| # | Field | v0 |
|---|---|---|
| a1 | the rows: one per route of the skill | reading |
| a2 | the columns: the steps the routes share | reading |
| a3 | a cell: the route takes the step or not | reading |
| a4 | a cell: the step runs on a condition | reading |
| a5 | a cell: the session waits for the user | reading |
| a6 | a cell: the agents started | reading |
| a7 | a cell: a script runs | reading |
| a8 | a return or a loop into a step | reading |
| a9 | the review's items on a step | record |
| a10 | sessions, by route | empty |
| a11 | sessions, by step | empty |
| a12 | the place of each cell's step | reading |
| a13 | panel: the step's text | record |
| a14 | panel: who waits, who starts, what runs at the step | reading |
| a15 | panel: who outside cites the step's lines | reading |
| a16 | panel: the review's items | record |

Frame (b), the lanes, 17 fields:

| # | Field | v0 |
|---|---|---|
| b1 | the route's steps in order, each with its role | record |
| b2 | a node's block, verdict and lines | record |
| b3 | the lane of each node | reading |
| b4 | the user's nodes: request, word, question, report | reading |
| b5 | an agent's node: when it starts and what it returns | reading |
| b6 | a script's node: the command | reading |
| b7 | where each result of a script leads | reading |
| b8 | what the session does on a bad call | empty |
| b9 | the pages a step opens | reading |
| b10 | the run's files a step writes or reads | reading |
| b11 | the review's items on a node | record |
| b12 | returns and loops | reading |
| b13 | sessions, by step | empty |
| b14 | panel: how the text calls the script | reading |
| b15 | panel: what the command does | record |
| b16 | panel: what the command reads and writes | reading |
| b17 | panel: the review's items on the command | record |

Frame (d), the part C3 touches, 4 fields:

| # | Field | v0 |
|---|---|---|
| d1 | the outside entries that cite a unit's lines | reading |
| d2 | whether a cited line still exists | reading |
| d3 | the decisions that stand at a section | reading |
| d4 | the link graph of the pages | reading |

**v0:** (a) record 3, reading 11, empty 2. (b) record 5, reading 10, empty 2. (d) record 0, reading 4, empty 0.
Together, of 37: record 8, reading 25, empty 4.

Frames (c), (e) and (f) are not v1's. Their badges in `mockups.html`, counted by badge and not by field, are
recorded for iteration 3: (c) record 5, reading 18, empty 2; (e) record 4, reading 4, empty 2; (f) record 1,
empty 2.

What v1 is built to move, as a prediction and not a result: a1 to a3, a5 to a8, a10 to a14, b3 to b7, b12 to b14,
d1 and d2 to record, and a15 to record for citations by `path:line`. It is not built to move a4, b8 to b10, b16, d3
or d4; a field v1 does not draw counts as empty, so those may go from reading to empty. If the v1 run leaves a1 to
a8 at reading, C1 failed: the reviewer did not write the routes the reference page asks for, or the page could not
draw them.

### M2. Route steps and their confirmations

| | v0 |
|---|---|
| steps at a block of a page file | 39 |
| of them with `confirmedBy` | 0 |
| steps in code | 33 |
| of them with `confirmedBy` | 3 |
| steps with `actor` | 0 |
| routes with `links` | 0 |

### M3. Outside citations of the material's lines

The reference search is the measure's own, wider than C3's rule (it also takes a tail of two path segments), and is
the same for every version.

| | v0 |
|---|---|
| citations found by the reference search | 1,167 in 76 files |
| of them in `plugins/entrust/ISSUES.md` | 12 |
| of them in `plugins/entrust/research/` | 1,155 |
| past the end of the cited file | 33 |
| listed by the version's `ground.json` | 0 |
| places of the record (`at`) that lie in a citing file | 3 |

For v1 the fifth row is `citations` in its `ground.json`, and two rows are added from `check`: citations followed by
a place, and citations followed by a coverage statement.

### M4. Block ranges typed by hand

A block whose path and line ranges a fresh `scaffold` of the same diff does not write.

| | v0 |
|---|---|
| blocks `scaffold` writes | 58 |
| blocks in the record | 126 |
| typed by hand | 123 |
| of them in page files | 79 of 81 |

v1 does not change `scaffold`, so M4 is expected to stand. It is measured so that iteration 3 has its baseline.

### M5. The scripts alone on a second skill

No review and no agent: `review` itself at `08ee1d4` as an all-added change, its vendored bundle left out
(`git diff <empty tree> 08ee1d4 -- plugins/entrust/plugin/skills/review ':!…/scripts/vendor'`; 8,095 added lines
with headers), then `scaffold`, `ground` and `check` on the unfilled record.

| | v0 |
|---|---|
| `scaffold` | exit 0, 179 blocks in 24 files |
| `ground` | exit 1 on the nine unfilled fields; `ground.json` written with 717 candidates (42 functions, 29 listeners, 87 cases, 1 call, 558 inner) |
| `citations` in `ground.json` | absent |
| `check` | exit 1, the same nine fields |

For v1: the same commands, the count of `citations`, and that no command fails for a reason other than the unfilled
fields.

### Also recorded, as `v0/run.md` already asks

Wall time, tokens and tool uses per agent turn; `check`'s exit and warnings; counts of findings, questions and
ideas. v0: 59 minutes, 2,813,848 tokens, nine turns; `check` exit 0 with one warning; 18 findings, 9 questions, 12
ideas.

## What v1 leaves out, and why

| Left out | Why |
|---|---|
| a finer Markdown divider in `scaffold`, `report.mjs split`, stable keys for blocks | the reviewer's tooling: under 9 % of v0's run and no finding (`iter1/cd1/return.md`, "Where the result came from", 5); invisible to the owner; M4 keeps its baseline |
| facts of a unit and their fate between revisions | iteration 3. v0 showed the gate misses lost facts (`decisions.md` item 18), which was the condition for designing it |
| a script's contract as a record object (usage, options, exits) | a new kind (`a1/return.md`, objection 3). In v1 an exit that steers the flow is a link out of the script's step, with the exit in its `via` |
| a mismatch of a page's command and its script listed by `ground` (goal-3 K2.3) | not among the four hypotheses taken; it wants the contract above |
| a kind for a finding the project's ledger already holds | a second decision, for the owner apart (`iter1/cd1/return.md`, hypothesis 3, partner change). In v1 such a finding is found by its citation and still looks like any finding |
| "as text" drawing of an added Markdown file in Diff | the third piece of page work in one iteration; C1's two views come first because the owner asked for the flow first |
| the link graph of the pages and decisions that name a heading | no line to cite; needs a reader of Markdown links and of each repository's record format, which is not host-neutral |
| the masthead's "Code review" over a skill | a naming decision of the kind entrust's D18 records; the owner's |
| a blind walk of a route | hypothesis 5, not taken |
| a conditional step as a field | the condition is in `via`; a field waits for a reviewer who cannot say it there |

## For iteration 3 to build on

- A fact needs a unit to live in. v1 leaves units at blocks the reviewer divides; iteration 3 decides the divider
  with M4's baseline (123 of 126 typed by hand).
- A fact's fate needs a place in each revision. `carry` matches a block by its changed lines
  (`report-data.md:376-378`), and C3 adds the citations that would break when a line moves. Both are inputs to a
  comparison, and neither is one.
- A session cited through `confirmedBy` carries its revision. Whether the step's lines changed since that revision
  is computable from the two commits and is what "last exercised at" would show (`iter1/review/gaps.md` §5); v1
  shows only "Run on other code".
- `laneOf` and `routeMatrix` are record-side and exported, so a comparison of two records can compare lanes and
  cells without the page.

## Open, for the plan critic of iteration 2

1. `actor` as reserved words plus a free name, against a closed set with a separate name. The refusals guard the
   common slip; a second field is the alternative.
2. The reworded evidence tag changes the words of five label keys for every review. The alternative is a field that says what
   ran; I judged a word not worth a field.
3. A citation answered by a directory named in backticks in a coverage statement is matched in free text. The
   precedent is `onRoute`; the alternative is to warn once and let it print at every run, which v0's reviewer named
   as a defect.
4. C3 lists a citation only when the cited line is one the diff adds or is past the file's end. For a whole skill
   that is every line; for a code change it is narrow. A wider rule (any line at or after the first changed line)
   would catch drift and add noise.
5. Whether `drawFlow`'s edges stay clear of nodes when rows are grids of lanes is unverified: I read the function's
   comments and not its body. The existing edge-sampling test, run on a route with lanes, decides it; if it fails,
   lanes need their own edge rule and C1's page part grows.
6. The matrix shows only blocks that two routes share. A route's own work (Research's steps in `research.md`) is in
   its flow and not in the matrix; the mock-up's "work by link" column is not derived.
7. Writer P's part is the largest: two views, the citation list and three panels in one iteration. If it must be
   cut, cut "Cited by" on the Diff panel first, then the document without JavaScript.
