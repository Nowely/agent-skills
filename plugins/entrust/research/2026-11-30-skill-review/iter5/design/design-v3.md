# Design of review v3: a skill mapped by meaning, and the loop closed

For the writers of iteration 5 (R, P, T), the run's conductor and their critics. It designs parts 1, 2 and 4 of
`card-iter5.md` (plan 7) and, for part 3, the run's protocol and the determinism rule. Base: the branch
`claude/skill-review-mapping`, whose `plugins/entrust/plugin/` equals `9d2c878`. Paths without a prefix are under
`plugins/entrust/plugin/skills/review/`; `evals/` is `plugins/entrust/evals/`; `<run>` is the run folder. Evidence
levels as before: 1 the line resolves, 2 an independent reader would agree, 3 made to happen.

Beside this file: `determinism-rule.md` (part 3's rule, to freeze by digest) and `u1-plan-v3.md` (the reviewer's
plan, a draft with two blanks).

Each section marks its items **card** (plan 7 or the plan critic's checks require it) or **added** (mine; each can be
dropped without failing a check of the card).

## What v3 is

| # | Part | New in the record | The page |
|---|---|---|---|
| 1a | meanings of a skill's page | `blocks[].meanings` | Diff for Markdown and the step panel open on meanings; lines on demand |
| 1b | a script's meaning | `routes[].links[].exit` | the script card: jobs, and each exit with its link's words |
| 2 | page fixes VQ 1–4, 6–9 | nothing | eight fixes, each with a browser case |
| 3 | one run on rnd at `9d2c878`, and the determinism pass | nothing | the run's page |
| 4 | the loop | nothing in review; one row in rnd | nothing |

Two record fields are new. A record without them checks and renders as today, with two exceptions: a review of a
skill gets warnings that name what it lacks (meanings of a page; a script with no unit; an exit no link names), and
the eight page fixes apply to every page.

## What I ran before writing this (level 3)

In a `mktemp -d` copy of `plugins/entrust/research/2026-11-30-skill-review/`, with the scripts of the branch
(`git diff 9d2c878 HEAD -- plugins/entrust/plugin` is empty):

- `report.mjs check iter4/change-graph/review.json <repo>`: exit 0, one warning (the citation list). `iter4/map`:
  exit 0. `iter4/comparison`: exit 1, as the request reader found (two commits absent from this clone).
- The same record with `meanings: [{ text: "x", witnesses: [{ at: "nowhere:1", quote: "zzz" }] }]` on a block and
  `exit: 7` on a link: `check` exit 0 and says nothing. v3 must check both fields; today an unknown field passes.
- rnd's four pages at `9d2c878` by the structural rule of part 1: `SKILL.md` 143 lines, 21 blank, 14 structural,
  108 to cover; `reflection.md` 157 / 36 / 11 / 110; `research.md` 157 / 26 / 13 / 118; `writing.md` 54 / 16 / 7 /
  31. So 367 lines need a meaning; the record will hold roughly 400 to 550 meanings.
- rnd's `scripts/check.mjs` ends at three places: `:452 process.exit(2)`, `:487 process.exit(lost.length ||
  problems.length ? 1 : 0)`, `:501 process.exit(failed ? 1 : 0)`. A reader of literal `process.exit(N)` alone finds
  only code 2; part 1b reads every integer inside the call.
- The frozen diff of rnd at `9d2c878` from the empty tree, with git's defaults: 893 added lines, sha256 in
  `u1-plan-v3.md`.

Read: every file the task names, `scripts/review.mjs` whole, `skill-comparison.mjs` whole, `report.mjs:301-385`,
`page.mjs:140-341`, `page/document.mjs:1-60`, `page/runtime.js` at its function index and `:558-655, :687-765,
:874-942, :1134-1195, :1840-2000, :2212-2232, :2290-2316, :2345-2394`, `labels.mjs` at the lines the visual check
names, `page.css` at the rules cited below, the heads and case lists of the two test suites, rnd's `SKILL.md` and
`research.md:60-125`, entrust `DECISIONS.md` D2, D4, D8, D18–D22. Not read: the rest of `runtime.js` and `page.css`,
`ground.mjs` beyond its exports and `:560-690`, `decisions.mjs`, the test bodies, the screenshots (the visual check's
text was used; its claims stand at its level 3).

## Part 1a. Meanings of a skill's page (card)

### Why this shape

The owner's word (items 26 and 7 of `iter5-request.md`): a mapping as review has it, work with meanings, the lines
visible on demand; for scripts the meaning, not the code. Today a line belongs to one block (`report-data.md:235`),
and a line with two duties cannot be divided (`references/skill.md:18-19`, "as far as its lines allow"). The only
sub-line units are the rows of `skillComparison`, written fresh for one pair of revisions and never carried
(`skill-comparison.mjs:112-126`, `report-data.md:314`). The plan critic's fix, taken: one owner, the review record;
units nested in blocks; witnesses of full lines; the next run's base.

The name. `units` is taken (code units, `report-data.md:224`), and "obligation" is the comparison's word for a row
with a fate. The field is `meanings`; a meaning at two revisions is what `skillComparison` calls an obligation.

### The data model

    "blocks": [{ "path": "skills/demo/SKILL.md", "added": "12-14", "does": "...", "serves": [1], "verdict": "keep",
                 "meanings": [
                   { "text": "Ask the user before uploading a file.",
                     "witnesses": [{ "at": "skills/demo/SKILL.md:12", "quote": "3. Ask before uploading; stop on refusal." }] },
                   { "text": "Stop when the user refuses.",
                     "witnesses": [{ "at": "skills/demo/SKILL.md:12", "quote": "3. Ask before uploading; stop on refusal." }] } ] }]

| Field | Who sets it | Rule |
|---|---|---|
| `blocks[].meanings` | the reviewer | optional list on a block of a Markdown page that has added lines; never empty when present |
| `meanings[].text` | the reviewer | one fact or duty the lines state, in the record's language, in a sentence that stands without the lines |
| `meanings[].witnesses` | the reviewer gives each `at`; `quote` is typed, or filled by `report.mjs witness` (added, below) | a non-empty list of `{ at, quote }` in the witness format of `report-data.md:353-356`: `path:line` or `path:first-last`, the full lines joined by `\n`; several when the lines are apart |

Nothing else is stored. A meaning is named by its place: block 12, meaning 2, written `B12.2` by the page and the
printout, as a question is named by its number (`report-data.md:419`). The record's digest fixes those places, so a
later record cites them safely.

**The Flags sentence of `meanings`.** The reviewer sets it on each block of a skill's Markdown page: the facts and
duties its lines state, one entry each, with the lines that state it. No default can supply it: a line is owned by
one block and one line can hold two duties, so neither the diff nor the blocks say how many things a passage
promises. Without it the page can only show lines with one description for the block, a later revision has no list to
give fates to, and a duty that shares its line with another is invisible to both.

**What one meaning is** (T words it in `report-data.md`; the determinism pass measures it): one thing a rewrite
could drop or change while the rest of the sentence stays true. A sentence with two conditions is two; a list item
is one unless it holds two duties; a table row gives one meaning for each cell after the first that holds a rule (a
condition, a value, an actor), each naming its row and column; a value in frontmatter is one. This is rnd's "fact" (a
value, a row, a case or a condition, `rnd/SKILL.md:38`) and the obligations of `references/skill.md:57-58`.

**Lines no meaning has to cover** (structural, decided by the script, one rule): a blank line; a heading
(`HEADING`, `ground.mjs:21`); a fence line of a code block or of frontmatter (`---`, ` ``` `); a table's delimiter row
and the header row directly above it. Every other added line of the page is covered by at least one witness. A
meaning may still cite a structural line.

Rejected:

| Option | Why not |
|---|---|
| a `kind` on a meaning (condition, trigger, prohibition, exit, actor, order) | a second judgement on some 500 entries; nothing in this iteration reads it, and its Flags sentence would have no "without it" |
| an `id` on a meaning | the place is stable under the record's digest; an id is a second name that can disagree |
| a top-level `meanings` list that names its block | two owners of one fact: the list and the block; the case at `evals/review-report.test.mjs:1937`, which fixes the example's top-level fields, would also change |
| witnesses of part of a line (characters) | a quote of half a line cannot be verified by the line reader that exists (`skill-comparison.mjs:44-56`); overlap of full lines says the same with no new checker |
| a "frame" meaning for headings and delimiters | several hundred entries that say nothing on a page that opens on meanings |
| the script filling `text` | the text is the reading; only the reviewer has it |

### How `check` verifies it (R)

Reuse, not a second verifier. In `scripts/skill-comparison.mjs`:

- export `sourceSide` (`:11-58`, today private): the reader of one side of the saved diff and, with a full commit
  hash and the trusted repository, of the committed file;
- lift the closure `witnesses` (`:77-94`) to an exported `witnessesOf(at, values, required, side, errors)`; the
  comparison keeps calling it (`:123-125`);
- add `structuralLine(lines, i)` and `checkMeanings(review, files, owner, trustedRepo)`, called from `check` beside
  `checkSkillComparison` (`review.mjs:764`), on the head side:
  `sourceSide(files, "new", review.passport?.head, review.diff.sha256, trustedRepo)`, as `skill-comparison.mjs:73`.

Errors (exit 1), each naming block, meaning and address:

1. `meanings` is not a non-empty list of `{ text, witnesses }` with a non-blank `text`; a key other than these two.
2. A witness fails `witnessesOf`: not a `path:line` address, the wrong number of lines, or a quote that differs
   from the line at the head (the message of `skill-comparison.mjs:52-53`). **A mutated quote exits 1.**
3. A witness names another file than the block's `path`; or no witnessed line of the meaning is an added line this
   block owns (the `owner` map, `review.mjs:618-624`). A meaning may reach into a neighbour block's line, since a
   sentence can start on the line where the last one ends; it cannot leave its file or miss its block.
4. `meanings` on a block with no added line, or on a file that is not Markdown (`.md`, `.mdx`).
5. In a file where any block has `meanings`: an added line that is not structural and that no meaning witnesses,
   reported as `review.mjs:817-821` reports a line no block covers: `<path>: no meaning covers added 14, 20-22`.
   **No line of a page outside a meaning.**

Two meanings may witness the same line; nothing refuses it. **A line with two duties gives two meanings.**

Warning (exit stays 0), only for a review of a skill, which is a diff that holds a `SKILL.md`: a Markdown file with
added lines none of whose blocks has `meanings`: `<path>: <n> added lines of a skill's page have no meanings`. So
the archived records keep exit 0, and a short or continued review may leave a page out by saying so in coverage. Move
the test of "a review of a skill" from `page.mjs:240` to `review.mjs` as `isSkillReview(files)`; the page imports it.

What `check` cannot see, said in `report-data.md` as `:360-362` says it for the comparison: that a text is true of
its lines, that a sentence was cut into the right number of meanings, that nothing the lines state is missing.

The model. `check` returns `meanings`, and `report.mjs:361` puts it in the model beside `skillComparison`:

    meanings: null | { count,
      files:   [{ path, count, cover, structural }],          // meanings, lines to cover, structural lines
      byBlock: { [blockId]: [{ n, text, lines: [int],         // n from 1; lines ascending, all witnessed lines
                               witnesses: [{ at, quote, from, to }] }] } }

The printout (`report.mjs:45`, `markdown`) gives under each block its meanings as `B12.2 text (path:12)`, and one
line of totals; the critic and the verifier read meanings there, with `report.mjs lines` for the words.

**`report.mjs witness <review.json>` (added).** For each witness that has `at` and no `quote`, it writes the quote
from the new side of the saved diff, after the digest check of `changeOf` (`report.mjs:301-309`); it changes no quote
that is there and refuses an address the diff's new side does not hold. Reason: some 500 quotes typed by hand cost
turns on whitespace and JSON escaping and prove nothing; the quote's job is to bind the record to the bytes, so a
later drift or edit of the record fails `check`. Without the command every reviewer scripts the same thing from
`report.mjs lines`. Drop it if the plan critic judges it outside the card: nothing else depends on it.

### How the next run reads it as the comparison's base (card: the reading; the build is small)

A record with meanings, its saved diff and its digest are a base as they stand:

- `previous` names it by digest (`previousOf`, `review.mjs:270-289`);
- with `basis: "previous"`, a row's `before` is verified against that record's head through
  `sourceSide(previous.files, "new", …)` (`skill-comparison.mjs:70-71`);
- so a row whose `text` and `before` are a previous meaning's `text` and `witnesses`, copied, passes today's check
  with no new code, and a changed copy fails it.

T writes the rule into `references/skill.md`, "Rewrites and revisions", step 1: where the previous record carries
meanings, they are the baseline; each becomes a row with its text and witnesses as `text` and `before`; none is
listed afresh and none is dropped. R adds one case that shows it (a current record whose row copies a previous
meaning passes; with one character changed it exits 1).

Left for iteration 6, with the reason in "What v3 leaves out": the check that every previous meaning has a row.

## Part 1b. A script's meaning (card: jobs and each exit's `via`, and the warnings; the field is my refinement)

A script's meaning already has owners: its unit's `jobs` (`report-data.md:224`) and the links that leave its step,
each with a `via` (`references/skill.md:26-27`; the card reads them at `runtime.js:1958-1961`). The visual check's
defect 7 is an empty record, not a missing kind: the reviewed page had no unit for `check.mjs`. Two things are
missing: nothing tells the reviewer the unit is absent, and nothing ties an exit code to the link that explains it.

**`exit` on a link.** `routes[].links[].exit`, optional, an integer from 0 to 255.

Its Flags sentence. The reviewer sets it on a link that leaves a script's step when the script ends with that code.
No default can supply it: `via` is free text in the record's language, and "exit 1", "код 1" and "step 1" are not
told apart mechanically. Without it the script card cannot put a link's words beside the exit they explain, and
`check` cannot say which exit no link explains.

Rejected: reading the number out of `via` (a guess by language); a contract object for a script, with usage,
options and exits (a new kind; the plan critic and the earlier architecture critic both set it aside).

R, in `scripts/review.mjs`:

- `exitsOf(file)` → `[{ line, codes: [int], text }]` from the file's added lines: every integer literal inside
  `process.exit( … )` and after `process.exitCode =`. On rnd's `check.mjs` it gives `:452 [2]`, `:487 [1, 0]`,
  `:501 [1, 0]`. A call with no literal gives `codes: []`. Other languages give nothing, and the card says so. The
  runtime's own reader (`runtime.js:1944`) goes; the model carries `exits: { [path]: [...] }`.
- In `checkRoute` (`review.mjs:752-759`): `exit` must be an integer 0–255, and the link's `from` step must be in the
  script lane (`laneOf`, `review.mjs:118`); else an error.
- Warnings, for a review of a skill, per file whose purpose is production (`purposeOfPath`, `review.mjs:100`):
  - no block of the file names a `unit`: `<path>: no unit says what this script does`;
  - a code that `exitsOf` finds and no link with that `exit` leaves a step at a block of this file:
    `<path>:<line> exits <code>, and no link from its step names that exit`. Not raised while no route has a step at
    the file: then the existing "found by script, on no route" lists say it.

## The interface, landed by R before P and T start

    // review.json
    blocks[].meanings: [{ text, witnesses: [{ at, quote }] }]        // optional
    routes[].links[].exit: integer                                    // optional

    // scripts/skill-comparison.mjs
    export function sourceSide(files, side, revision, diff, repo)
    export function witnessesOf(at, values, required, side, errors)
    export function structuralLine(lines, i)                          // boolean
    export function checkMeanings(review, files, owner, trustedRepo)  // { errors, warnings, meanings }
    // each route of the checked comparison gains: counts: { preserved, moved, changed, lost, unknown }

    // scripts/review.mjs
    export const isSkillReview = (files) => boolean
    export function exitsOf(file)                                     // [{ line, codes, text }]
    // check(...) also returns `meanings`; the model carries `meanings` and `exits` as above

    // scripts/report.mjs
    report.mjs witness <review.json>                                  // added

    // evals/review/report-fixtures.mjs
    export function meaningsFixture()   // { record, diff, beside, facts }

`meaningsFixture` is one small skill as an all-added diff with no repository (witnesses read from the saved patch,
as `skillComparisonFixture` does), which both suites use:

- `skills/demo/SKILL.md`: frontmatter; a heading; numbered steps, one line of which holds two duties; a table with
  a header, a delimiter and two rows; one line of 220 characters or more that ends in a distinctive word; a link
  `[the limits](references/limits.md#limits)`; a fenced command. Two blocks interleave: A owns lines "1-6, 11-14",
  B owns "7-10".
- `skills/demo/references/limits.md`: a heading `## Limits` and three bullets.
- `skills/demo/scripts/check.mjs`: a two-line header comment, `process.exit(2)` and `process.exit(failed ? 1 : 0)`.
- The record: a meaning over every line that needs one; a unit for the script with two jobs; one route with actors,
  two phases, a script step, links with `exit` 0 and 1 (exit 2 has none, so one warning is expected and asserted); a
  requirement sourced at `task.md:1`, with `task.md` in `beside`.
- `facts` names what the cases assert on: the two-duty line, the long line's last word, the interleaved blocks.

Label keys. `labels.mjs` is R's while R works and P's afterwards; T never edits it. R adds only the keys its own
scripts ask for, since the catalog case (`evals/review-report.test.mjs:1512`) refuses a key nothing asks for: the
words of the printout and the check (`meanings`, the totals line, the script lines) and the skill variants the
printout uses. P adds every `p.*` key of part 2 and of the meanings views.

## Part 1 on the page (P)

D19 stands: Summary opens as today, the phase graph for a phased route. Nothing in Summary's opening changes.

### Diff for Markdown opens on meanings (card)

Today, in the «As prose» view a Markdown file is drawn by `proseFileHtml` (`runtime.js:1914-1937`): the block's
lines first, its description beside. A script already has the pattern wanted: «By meaning» / «Code», a switch in the
file's header (`runtime.js:2035`, state `S.diff.scriptRaw`).

- Page data (`page.mjs:302`): each block gains `meanings` from the model; `files[]` gains `exits`; a link gains
  `exit` (`page.mjs:291`); the island gains `meanings: { count, files }` or `null`.
- A Markdown file whose blocks have meanings gets the same header switch: «By meaning» (the default) / «Text». State
  beside `scriptRaw`, kept with the other view choices. The toolbar's two-way switch (`runtime.js:1999`) keeps
  «Diff» (D18); its first option reads «By meaning» when the record has meanings.
- «By meaning» draws, for each segment of a block in line order (see VQ 4), the block's head as today (`B12`, its
  lines' address, verdict, requirement chips, route chips, `does`), then its meanings as a list, in the order of
  their first line: the text, the address, and a button that opens the lines. Opened, a meaning shows each witness
  with its address, its lines as Markdown text that wraps, «Show in Diff» and «Copy path:line» (the actions of
  `excerptHtml`, `runtime.js:1173`). Closed is the default: the source words are not on screen until asked for.
  The block's answer card stays under it as now (`runtime.js:1932`).
- The witness markup is the obligation card's. `skillComparisonHtml`'s inner `evidence` (`page/document.mjs:24-25`)
  becomes an exported `witnessesHtml`, handed to the runtime as the two shared functions already are
  (`page.mjs:336`), and used by both the comparison and a meaning.
- «Text» is today's prose view, with VQ 4's order. «Diff» is unchanged. A file with no meanings opens in «Text» as
  today, with no switch.
- The Diff side panel of a block (`aboutBlock`, `runtime.js:2345`) lists its meanings, each a link to it: the way
  back from lines to meanings.
- Links: `#diff/b12/m2` opens block 12 and its second meaning (`route`, `runtime.js:558`; README «Links»).
- Without JavaScript (`page/document.mjs`): under each block's line of the file's diff, its meanings with their
  addresses. Details › Report gets one row: meanings, pages, lines covered, structural lines not counted.

### The step panel opens on meanings (card)

`flowPanel` (`runtime.js:894-917`) ends a session's step with «Diff» and the block's excerpt (`:915`), and folds a
script's source behind «Show source». For a step whose block has meanings: a section «Meanings» lists them as in
Diff, each opening its lines; the excerpt folds behind the same `details.step-code` a script uses. A step whose
block has none is drawn as today.

### The script card (card; with VQ 7 below)

Purpose is the unit's jobs. «Exits» lists each code `exitsOf` found, ascending, and under it every link with that
`exit`: its `via`, the route and the step it leads to, as a button to that link; then the lines where the code
arises, as line links. A code no link names says so in words. A link with an `exit` no line shows (an implicit 0)
is listed too.

## Part 2. The page fixes (card; P unless said)

For each: the place, the change, and the browser case in `evals/review-page-browser.test.mjs`, on `meaningsFixture`
or on `skillComparisonFixture`. Each case is written first, run against the unchanged page, and its failing line kept
in P's ledger (`<run>/iter5/p/ledger.md`: case, the line it printed before, the line after).

| VQ | Place | Change | The case, red before and green after |
|---|---|---|---|
| 1 losses with a count and their own style | `skillComparisonHtml`, `page/document.mjs:20-37` (tag at `:27`); `flowCard`, `runtime.js:759`; `counts` from R | Above the cards one line of counts by fate, each a filter button; the cards ordered lost, unknown, changed, moved, preserved, each keeping its `data-obligation` index (the phase links use it, `runtime.js:720`). `lost` takes `tag bad` (`page.css:143`), `changed` keeps `tag warn`, `unknown` takes `tag q`. In the phases view the folded «comparison» summary shows the same counts, so a loss is seen without opening it. The no-JS document gets the counts line and the order | on `skillComparisonFixture`: the counts line reads Lost 1, Unknown 1, Changed 1, Moved 1, Preserved 1; the first card's fate is Lost; `getComputedStyle` background of the Lost tag differs from the Changed tag's; pressing «Lost» leaves one visible card; the folded summary's text holds "Lost 1" |
| 2 Show in Diff from a script's step | `goBlock`, `runtime.js:2212-2230` | When the view is «As prose» and the block's file is a script shown «By meaning», add it to `scriptRaw` and refill before landing, as `goLine` does (`:2295-2298`) | open the script step, «Show source», «Show in Diff»: the hash is `#diff/b<n>`, a row `[data-b="<n>"]` exists and its rectangle lies inside the viewport, and the file's «Code» button is pressed |
| 3 excerpts wrap | `excerptTable`, `runtime.js:1154-1165`; `page.css:699-701` and `:326` | An excerpt of a Markdown file (`isProseFile`, `runtime.js:133`) wraps: `white-space: pre-wrap; overflow-wrap: anywhere`, the table at the frame's width. Code keeps whole lines and its sideways scroll, as the comment at `:1163` says. The quoted line of an unchanged Markdown step (`.quote-line`, `runtime.js:902`) wraps too | at 1440×900, the step panel of the block with the long line: `.ex-code` has `scrollWidth <= clientWidth` and its text holds the line's last word, which is inside the panel's rectangle; the script file's excerpt still has `white-space: pre` |
| 4 «as text» in line order | `proseFileHtml`, `runtime.js:1914-1937` (`byBlock`, `seen`) | Draw segments, not blocks: a segment is a run of consecutive rows of one block; a block with gaps is several, the first with the head, `does` and the answer card, the rest with a short head «B12, continues» (`p.continues`, `:1982`). Each carries `data-from` and `data-to`. «By meaning» uses the same segments: a meaning is listed in the segment that holds its first line | in «Text»: the `data-b` of the Markdown file's segments reads A, B, A, and every `data-from` is greater than the one before; in «By meaning» the same holds and the first line of each meaning ascends down the file |
| 6 one numbering | `phaseContents`, `runtime.js:709-732` (`ol.plain` at `:729`, while `page.css:714` strips markers from `ul.plain` only); `flowList`, `:876`; `phaseTransition`, `:700` | One number for a step everywhere: its number in the route. The phase list loses the list's own ordinal; the list view, the edges and the panel already use the route's number. The third numbering is the reviewer's text ("step 6: …" inside `role`): R adds a warning for a `role` that opens with a numeral (added), and T says a role names what the step does | in an open phase no step row's text starts with two numbers; the number shown on a step's row, in its panel's kicker and in an edge that names it are equal; the record with a role "6. runs the gate" gets the warning (R's suite) |
| 7 the script card by meaning | `scriptCardHtml`, `runtime.js:1938-1965`; label `p.script.lines` | Purpose: the units' jobs; with none, «Purpose not recorded» and the script's header comment (the first comment lines after a shebang, from the hunks), never a count of lines; the key `p.script.lines` goes. Exits as part 1 says. Imports and exports fold into one closed «Code details» | the card's Purpose holds both jobs of the fixture's unit; Exits has rows 0, 1 and 2, rows 0 and 1 each with their link's `via`, row 2 with the words for no link; the same record without its unit shows the header comment and matches no `\d+ lines` |
| 8 live links | `mdInline`, `runtime.js:1850-1853`; `sourcer`, `page.mjs:58-71`; `srcItems`, `runtime.js:307` | A Markdown link is resolved from its file's folder. To a file of the diff: `<a href="#diff/line/<file>:+<n>">`, n the line of the heading whose slug, or of the `id="…"`, the fragment names, else the file's first line (`page.mjs` computes `files[].anchors` once). To `http(s)`: an external `<a rel="noopener">`. Anything else stays text, marked «outside the diff», its target shown. A source whose `at` is a file beside the record (it exists under the record's folder, no `..`) becomes `<a href="<relative path>">` | the fixture's link is `a[href^="#diff/line/"]`, a click lands on the `## Limits` row inside the viewport; no `.pmd-link` span is left for it; `a[href="task.md"]` exists; the count of `a[href]` not starting with `#` is at least 1; a hostile target (`javascript:`) is drawn as text (the hostile fixture) |
| 9 a skill's words | `labels.mjs`, ru `:447, :456, :522, :535, :603-604, :623, :628, :682-683` and their English keys; the pattern is `kind.skill` (`:810`, `:837`) and `p.unit.written.skill` (`:834`) | A `.skill` variant for each key that says "code" of a skill, chosen when the page is a skill's (`D.skill`, `runtime.js:472`): the routes' note, «Unchanged text», «Outside the units», «Units», «read, not run», «Find in the text and code». The runtime names each variant key literally, since the catalog case reads the keys from the source. The printout takes the same variants (R). «Diff» stays (D18); «Code» stays as the name of a script's raw view | the Russian page of the fixture, every tab and the no-JS document: none of "шаг за шагом по коду", "Неизменённый код", "Вне единиц кода", "Единицы кода"; the title reads «Ревью навыка»; the tab «Diff» exists; the themed code-review page is unchanged, word for word, at the same keys |

Deferred by the card: VQ 5 (Lanes) and VQ 10 (390 px). Outside the card and left: VQ 11 (a comment on prose) and
VQ 12.

P's new `p.*` keys, both catalogs, P words the Russian: the two view names for a Markdown file; «Meanings»; «Show
lines» / «Hide lines»; the counts line's «All»; «Purpose not recorded»; «From the script's header»; «Exit {n}»; «no
link of a route names it»; «Code details»; «outside the diff»; the `.skill` variants. `p.script.lines` is removed.

## Part 3. The run, and the determinism rule

### The run (card)

One run of review v3 on rnd at `9d2c878`, whole, by `v0/run.md` as amended for v1, with these changes, each written
into the protocol before the reviewer starts:

| What | v1 | v3 |
|---|---|---|
| material | rnd at `08ee1d4`, `v0/rnd.diff` | rnd at `9d2c878`, a new frozen diff `iter5/run/rnd-9d2c878.diff` with its digest; `passport.head` is the full hash, so a witness is read at the commit too |
| repository | worktree `wt-08ee1d4` | a new detached worktree `wt-9d2c878`, outside the repository |
| task files | `v0/task/` | new, `iter5/run/task/`, from the owner's words and the decisions and rules that name rnd at `9d2c878`, frozen by digest; `v0/task/` describes an older rnd |
| review skill | `v1-plugin/` | `iter5/v3-plugin/`, `git archive` of the branch after the writers' checks pass |
| plan file | `iter2/u1-plan-v1.md` | `u1-plan-v3.md` beside this design: the same seven choices and agents |
| the measure | M1–M5 against v0 | not run: the material differs, so the comparison with v0 is void. In its place the record's counts and the determinism pass |
| after the run | the measure | the page goes to the owner (part 4); then the determinism pass |
| answer clues | `ISSUES.md` | also the earlier reviews of rnd under `plugins/entrust/research/2026-11-30-skill-review/`, which the worktree holds: recorded as an exposure, the same for every agent of the run; `ground` will list their citations, answered by D21's folder rule |

Unchanged: one run for this version; the reviewer's brief is the skill's path, the plan, the task files and `<out>`,
with no direction, expected finding or schema; the helpers' briefs are the reviewer's, unedited; the conductor
starts every agent.

Metrics, per agent turn, raw, into `metrics.md` as its rows are today and committed with the run (the request
reader's row 15): id, role, model, tokens, duration, tool uses, for each of the reviewer's turns, the four helpers,
the critic and the verifier; a derived total and the wall time from the reviewer's start to the final `render`. Of
the record: blocks; meanings, by page; lines to cover and structural lines; `check`'s exit and warnings, each
answered or named; routes, steps, phases; steps with an actor; steps and links confirmed by a run; units and jobs of
`check.mjs`; exits with a link; findings, questions, ideas. Outside the run's total, as their own rows: pass B, the
judge and the worker that writes the key.

### The determinism rule (card)

In `determinism-rule.md`, complete. In brief:

- **A match**: a unit of pass A (the run's record) and a unit of pass B (a blind reader) match when their witnesses
  share a line and a judge, shown only the two texts and those lines with the sides hidden, marks them `same`.
  `part` (one contains the other) is counted apart.
- **Agreement**, per file, both ways: matched units of A over units of A, and of B over units of B; strict (`same`)
  and lenient (`same` or `part`); the unmatched units listed each way; and with no judge, the share of lines where
  both passes have the same number of units.
- **Pass B** on `SKILL.md` and `check.mjs` only, by one fresh reader given a directory with the two files and
  review v3's two reference pages, and nothing of the run.
- **The key first**: the record's digest, pass A's two extracted lists, the matching script and the judge's brief are
  written and hashed before pass B starts.
- **What a low number changes**: lenient at 0.90 or more both ways and strict at 0.70 or more: iteration 6 gives
  fates by a meaning's place. Lenient high and strict low: the rule of what one meaning is gets tightened first, and
  fates go by lines with containment. Lenient under 0.90: meanings are not a base yet; the review text takes a second
  reader of the inventory, and the run's page says the meanings are one reader's.

## Part 4. The loop (card)

1. The owner answers the run's page, `iter5/review/review.html`, and exports (schema 9, `report-data.md:434-447`).
2. The export goes, with the record, to an rnd Change of rnd. At step 6 the session verifies it: the export's
   `record_sha256` is the sha256 of `iter5/review/review.json` (`rnd/SKILL.md:119-120`; `report-data.md:461-463`);
   step 7's reader gets the record and the export with the other paths (`rnd/SKILL.md:121-122`).
3. That Change makes what the owner's answers ask of rnd, which nobody knows until he answers, and one edit this
   design adds: a row in rnd's Agents table.

This Change is T's second turn. T's first turn, beside P, does not touch rnd, so the edit of rnd is made inside the
loop and its step 6 has a real export to verify, as the plan critic's fourth objection asks.

**The row**, after the lens row (`rnd/SKILL.md:64`):

    | skill reviewer | Create; Change: after step 7 | offer | strongest | [review](../review/SKILL.md) of `<base>` against `<dir>`; where the skill's last review left its record, as [the next revision](../review/references/report-data.md#the-next-revision) of it |

- `offer`, by the table's own definition (`rnd/SKILL.md:48-49`): the plan names it as an option with what it could
  show, and the user's yes starts it. Nothing starts by default; a whole-skill review is about an hour and several
  agents, which step 2's estimate says.
- The condition is every Create and Change: a reworded instruction is what the map of meanings is for, and an offer
  costs nothing until taken. "After step 7" is when the edit has passed the gate and its reader.
- The link is the `previous` link: it restores, in the row, the link to review's "The next revision" that rnd's
  step 6 lost (`research/…/iter4/whole-skill.md`, the fourth link). It makes the offered review a continuation from
  the last record and the owner's export where they exist, and a whole review where they do not.
- D8: a row, not a sentence in a step. The row is one line under rnd's limits; rnd's gate lists nothing for an
  added line.

**What review's text must say for it** (T, first turn):

- `SKILL.md`, "Modes": a session that changed a skill under rnd and whose user took the offered review is a parent
  as orchestrate's is: it fixes the seven choices in its plan with the user's yes, conducts, and the reviewer is a
  fresh agent that wrote none of the change. The description and `disable-model-invocation` stay: the user's yes to
  the offer is the invocation.
- `references/skill.md`, "Diff, task and blocks": from an rnd Change, the base is the state rnd's `<base>` holds and
  the head the edited `<dir>`; the task is that run's saved messages and plan.
- `SKILL.md`, "Record and respond": say where the record, its saved diff and the page are kept, since the review of
  the next revision starts from them.
- `report-data.md`, "The page": among those the export goes to, an rnd Change, whose step 6 verifies it against the
  record.

**Decisions (T):** D24 in `plugins/entrust/DECISIONS.md`, the answer to Q4: review reads a skill by its meanings,
each with the lines that state it, the page opening on meanings with the lines on demand; a script by its jobs and
exits. Word: item 26 of the research record's messages. Rejected: lines first with a description beside (the state
at `9d2c878`); a line-by-line reading of scripts (item 7). **Added:** D25, rnd offers a review and never starts one
by default (rejected: a `default` row, at a whole review's cost for each Change; a sentence in a step, D8), with the
owner's approval of plan 7 as its word; drop it if the owner's answer to question 3 below differs.

## Writers: R first, then P beside T

No file has two writers at once. R finishes before P and T start; `labels.mjs` and `report-fixtures.mjs` pass from R
to P and to nobody.

| Writer | Owns | Does | Runs |
|---|---|---|---|
| R, record and scripts (first, alone) | `scripts/skill-comparison.mjs`, `scripts/review.mjs`, `scripts/report.mjs`, `scripts/ground.mjs` if `exitsOf` needs a helper there, `scripts/labels.mjs` (until R is done), `evals/review-report.test.mjs`, `evals/review/report-fixtures.mjs` | the interface above: `checkMeanings` and its model; `exit` and `exitsOf`; the four warnings; `counts`; the printout; `witness`; `isSkillReview`; `meaningsFixture`; the cases listed under P1 | `node plugins/entrust/evals/review-report.test.mjs` (names the two cases that wait for T and P: the page that names every accepted word, and the catalogs); `review-eval` and `review-decisions` unchanged and passing; `review-page` passing with the page untouched |
| P, page (second) | `scripts/page.mjs`, `scripts/page/runtime.js`, `scripts/page/page.css`, `scripts/page/document.mjs`, `scripts/page/README.md`, `scripts/labels.mjs` (after R), `evals/review-page.test.mjs`, `evals/review-page-browser.test.mjs` | part 1 on the page; the eight fixes, each case red first; the README's Summary, Diff and Links paragraphs | `review-page`; `review-page-browser` locally, in Chromium; `review-report` for the catalog case; the sweep of the visual check (`iter5/vq/work/sweep.cjs`) over the re-rendered archive pages: 0 console and page errors |
| T, texts, first turn (second, beside P) | `SKILL.md`, `references/skill.md`, `references/report-data.md`, `plugins/entrust/CHANGELOG.md` (Unreleased), `plugins/entrust/DECISIONS.md`, `plugins/entrust/ISSUES.md` (an entry a fix closes) | meanings: the field, what one meaning is, the structural lines, what `check` proves and does not; `witness`; `exit` and the script warnings; a role names no number; the baseline rule; the four sentences of part 4; D24 (and D25) | rnd's `scripts/check.mjs` on `review` with `--installed`; its gate with `--against` and `--dispositions`; `node scripts/skills.test.mjs`; `review-report` for the accepted-words case; the fresh reader and the dispositions reader as rnd's rows start them |
| T, second turn (part 4, after the owner's export) | `plugins/entrust/plugin/skills/rnd/SKILL.md`, and what the export asks of rnd | an rnd Change: the row, and the owner's decisions | rnd's steps 4, 6 and 7 with the export verified; `node scripts/skills.test.mjs`; `node plugins/entrust/evals/skill-check.test.mjs` |

Nobody edits `evals/review/prepare.mjs`. Writers do not commit and do not bump a version; the coordinator commits by
theme. Nobody writes under `plugins/entrust/research/`; a render of an archived record runs on a copy.

Order: (1) the coordinator freezes this section's interface; (2) R; (3) P and T side by side; (4) together: the
three review suites, `skills.test.mjs`, rnd's check and gate on review, `node evals/run-all.mjs --skip-conformance`
from `plugins/entrust/`; (5) regression: `check` and `render` of `iter4/change-graph` and `iter4/map` on a copy exit
0 with no error, their only new warnings the ones of part 1; (6) the protocol and the rule frozen, then the run;
(7) the key, pass B, the judge; (8) the owner, the export, T's second turn.

## Acceptance checks

From the plan critic's "Checks, part by part", refined to what a verifier can observe.

**P1, the mapping.**

- `report.mjs check <run>/iter5/review/review.json <wt-9d2c878>` exits 0; its output has no "no meaning covers" and
  no "have no meanings" line; the printout's totals line gives, for each of rnd's four pages, the lines to cover
  (108, 110, 118, 31) all covered.
- In the run's record, line 117 of rnd's `SKILL.md` (the forms of a disposition, and what a `retired` one quotes) is
  witnessed by at least two meanings. In R's suite: a block whose two meanings witness one line checks,
  and the model and the printout hold both.
- R's suite: one character of a witness's quote changed: `check` exits 1 and names the block, the meaning and the
  line. A meaning removed: exit 1 with `no meaning covers added <n>`. A heading, a delimiter row, a table's header
  row, a fence and a blank line need none. A witness in another file, or with no line of its block: exit 1.
- R's suite: a skill's record with no meanings exits 0 with one warning a page; the themed code review is still
  free of warnings (`evals/review-report.test.mjs:1956`); a row that copies a previous record's meaning as `before`
  checks, and fails with one character changed.
- R's suite: `exitsOf` on the fixture's script gives codes 2, 1 and 0 with their lines; exit 2 with no link warns;
  an `exit` on a link from a session's step exits 1; a script file with no unit warns.
- Browser: `#diff` on the fixture opens the Markdown file with meanings listed and no witness line's words on
  screen; a click on a meaning shows its lines with their address; «Text» shows the prose; the step panel of a
  session's step lists its meanings with the excerpt folded; `#summary` on a phased record still opens the phase
  graph (the existing case at `evals/review-page-browser.test.mjs:1902` passes unchanged); the script card shows the
  unit's jobs and, for each exit, its link's `via`.
- On the run's page: the card of `rnd/scripts/check.mjs` shows jobs and exits 0, 1 and 2, each with a link's words
  or the words for no link.

**P2, the page.** For each of VQ 1, 2, 3, 4, 6, 7, 8, 9: the case named in part 2's table is in P's ledger red on the
unchanged page and green after. The whole browser suite passes: every case it has at `9d2c878`, and the new ones. «Diff»
is still the tab's name. The sweep finds 0 console and 0 page errors on the re-rendered archive pages and the run's
page, in both colour schemes at 1440 px.

**P3, the run.** `<run>/iter5/review/` holds `review.json`, `review.diff`, `ground.json`, `review.html`; `check`
exits 0 and every warning is answered in the record or named in the response. `metrics.md` has a raw row for each
agent turn of the run and a derived total, committed. The protocol names the digests of the diff, the task files,
the plan and `determinism-rule.md`, each dated before the reviewer's start; `key/SHA256SUMS` is dated before pass B's
start. `determinism/result.md` gives, for both files, the two counts, the four ratios, the judge-free share and both
unmatched lists, and names the row of the rule's table that applies.

**P4, the loop.** The export the Change uses has `record_sha256` equal to `sha256sum iter5/review/review.json`, and
its answers were made by the owner on the page, not scripted. The Change's diff of rnd holds the row; rnd's
`check.mjs … --installed` exits 0; its gate exits 0; every disposition is marked `holds`; `skills.test.mjs` exits 0;
the fresh reader stops at nothing. review's text holds the four sentences of part 4, and the link in the row opens.
An rnd plan for a Change, made by a fresh session from the new text, names the skill reviewer as an option and
starts no review without a yes (one reading by the verifier; level 2).

**The record.** Phase A is committed (done, `a0eee4a`). `PLAN.md` gains the rows of this iteration; each row of the
request reader's table marked `part` or `unknown` has its part or "iteration 6":

| Row | Where it goes |
|---|---|
| 2 the process is parts | part 4 (a real decision through export and edit); the review that shows fates, iteration 6 |
| 3, 17, 18 meanings and lines | part 1 |
| 7 determinism | part 3's rule; what it shows decides iteration 6 |
| 8 rewrites without loss | the base, part 1; fates, iteration 6 |
| 9 terse | the rule's key written first is terse's audit order; nothing else is claimed |
| 15 time and tokens | part 3's metrics |
| 19 final quality | the owner's answers on the run's page, part 4 |

## What v3 leaves out, and why

| Left out | Why |
|---|---|
| the check that every meaning of the previous record has a row with a fate | iteration 6, with the fates' page. The rows live in routes (`skill-comparison.mjs:96-111`), and a meaning of a block on no route has no route to sit under; the clean form is a flat list keyed by `B<block>.<n>` of the previous record, which is that iteration's design. The determinism result also decides whether the key is a place or lines |
| fates of meanings on the page, a filter of Diff by fate | iteration 6 (card) |
| marking the changed characters inside a paired removed and added line (the second half of VQ 3) | the card names the wrap; the mark needs a pairing of removed and added rows the page's rows do not carry |
| the skill's own step numerals on route steps (VQ 6's suggested fix) | a field on every step, set by the reviewer; the card asks for one numbering, which the route's number gives. Question 2 below |
| a script's contract as a record object; reading exits of other languages | set aside twice before; `exit` and jobs carry what the owner asked of scripts (item 7) |
| comments on a meaning or on prose (VQ 11) | the export's comment keys are lines and report fields (`report-data.md:439-442`); a new anchor is a change of schema 9 |
| VQ 5, VQ 10 | the card |
| a second pass beyond `SKILL.md` and `check.mjs`; the same reader twice | the card bounds the pass; the rule says what it does not measure |
| any change to Summary's opening | D19 |

## Questions only the owner can answer

1. **Retiring a fact in rnd by an attributable decision about that exact fact, not by the user's words for the whole
   line** (the card's question 2; `PLAN.md`, "Open for the owner"; the text stands at `rnd/SKILL.md:118-119`).
   Recommendation: yes, and the disposition quotes his answer on the page with the fact's address. To be asked
   before T's second turn, since that Change runs under this rule.
2. **Which number a step carries on the page.** Recommendation: the route's own number everywhere, now (part 2,
   VQ 6). The alternative is the numeral the skill's text gives the step (6, 6a), which reads against `SKILL.md`
   directly and costs a new field the reviewer sets on every step. If he misses the skill's numerals on the run's
   page, it is iteration 6's first field.
3. **When rnd offers the review.** Recommendation: at every Create and Change, as an offer after step 7, a
   continuation where the last review's record exists. The alternative is the fresh reader's narrower condition (a
   Change that adds a step, a route or a file), which would not offer it for a reworded instruction.
4. **The page's word for a unit.** Recommendation: «Смыслы» / "Meanings" for the list of a whole skill now, and
   «Обязательства» stays on the comparison of two revisions until iteration 6 joins the two lists; then one word
   for both, his choice (a naming decision of D18's kind).

The card's question 1 (a second run of one review version) is not needed in this iteration (`decisions.md`, 51).

## Open, for the critics

1. `exit` on a link is a field beyond the plan critic's "scripts get only a `check` warning on empty jobs". Without
   it the card's "each exit's `via`" can be shown only as a list of the step's outgoing links beside a list of exit
   lines, unpaired, and the empty-exit warning cannot be raised.
2. The structural-line rule decides what "no line outside a meaning" means. It is mechanical and stated on the
   page; a reader who holds that a heading carries a duty can still give it a meaning.
3. Coverage is an error in a file that has any meanings and a warning for a skill's page that has none. The
   alternative, an error for every skill review, would refuse the archived records.
4. A meaning may witness a line of a neighbour block. The alternative, lines of its own block only, fails on wrapped
   prose where one line ends a sentence and starts the next.
5. `report.mjs witness`, the role warning and D25 are added; each is named where it stands.
6. The thresholds in `determinism-rule.md` are set before data and by judgement; the plan critic's second read is
   asked to act as rnd's critic of the rule, and no new agent is planned for that.
7. Pass A and pass B differ in model and in context, by the card's composition; the rule reports the number as a
   lower bound and does not separate the text from the reader.
8. Not settled here: whether the blocks of a skill's page may now stay coarser, since meanings divide what lines
   cannot. The text keeps the present rule (`references/skill.md:18-19`); the run's block count will show the cost.
