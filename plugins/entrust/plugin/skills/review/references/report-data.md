# Report data

The full record of a review: one `review.json` that the response is written from and the page is drawn from. Pictures follow [visual evidence](#visual-evidence).

Read [making it](#making-it), the [format](#format), the [fields](#fields) and the [sources](#sources) before writing the
record. Read the rest when the review has it: the [comparison pass](#comparison-pass) for a full draft, [decision
cards](#decision-cards) for a point the owner decides, [the page](#the-page) once it is rendered, [the next
revision](#the-next-revision) for a change reviewed before, [generated files](#generated-files) when the diff holds one,
[visual evidence](#visual-evidence) for pictures, [meanings](#meanings) for a skill, and [skill
comparison](#skill-comparison) for a skill revision.

## Making it

1. Obtain the diff for the agreed scope, including new files where requested. At the start of the analysis,
   `node "<skill-dir>/scripts/report.mjs" scaffold <diff-file> <out>/review.json` saves a copy beside the record
   (`review.diff`) with its digest and creates one block per declaration-sized run of changed lines: in code a run
   ends at a declaration, in Markdown at a heading. The input is a two-sided text patch in the standard `diff --git`
   format (`diff --git a/<path> b/<path>` headers and unified hunks, without renames or quoted paths — e.g. from Git,
   `jj diff --git`, `hg diff --git`, or the equivalent for other VCSes); a refusal names the file and the way out, and what
   is left out gets separate review. `range` says how the diff was obtained and the state its files are read at,
   such as the command with its two commits; the reviewer reads the files at that state and checks whether the diff
   includes the agreed changes. The saved diff does not establish either completeness or that a working tree stayed unchanged.
   Scaffold never replaces a record or saved diff: to start over, delete both.
2. Fill in the rest as the analysis goes. A block that holds two decisions is divided: copy it and split its line
   ranges between the copies; a copy left with only removed lines drops `added`, and one with only added lines drops
   `removed`. A large block that is one decision — a column dropped from every row of a table, one rename through a
   file, a generated file — says why in `whole`, and the critic may still divide it. `node "<skill-dir>/scripts/report.mjs" lines <out>/review.json` prints every changed line of the saved
   diff with the address a block uses. Places cited anywhere in the record are at the state `range` names unless marked `(base)`.
   What the review quotes from the conversation — the owner's task, a decision, the author's description or a
   session's hand-off — is saved beside the record (`task.md`, `discussion.md`, `description.md`) and quoted from there.
   A generated file is one block, as [generated files](#generated-files) says.
3. Once routes are written, `node "<skill-dir>/scripts/report.mjs" ground <out>/review.json <repo>`, with the
   checkout at the reviewed head (it refuses one whose files do not hold the lines the diff adds). It saves its commit
   in `<out>/ground.json` with the entry points the changed production code makes — the outermost function each
   change is in (in a new file, what it exports), the calls that reach them from the code around the change, dispatch
   cases, listeners, handlers, routes. A helper inside a function, a new file's own helper and a call between them are
   plumbing, not entry points. From then
   on `check` reads every quote in the record at its `path:line` at that commit or beside the record when the same
   trusted repository is supplied explicitly, refuses one
   that is not there, names a removed line cited without `(base)`, skips a source at another `revision`, and warns of
   each found place no route follows; follow those that are behaviour through more than one place. The list is not
   complete; the page labels it found by script. The other side is listed too, as no fault: a route's step in
   production code where the script found no entry point stands on the review's reading alone, and the verifier
   confirms it by reading. Run it before the checking agents get the draft. The printout lists those places.
   Without a page, supply the checked record, `ground.json` and check warnings instead.
   It also saves `citations`: each place outside the diff's added lines that cites, as `path:line`, a line the diff
   adds or one past the end of its file, with the citing line, and in `citations_more` how many more it found than it
    lists. This list too is found by script and not complete; the printout gives the citations the record does not
    follow.
    For a changed skill, `ground` can also find unsupported long options in literal `node "<skill-dir>/scripts/…"`
    calls on changed Markdown lines, or in calls to a changed script. It recognizes one shape only: the option loop
    of `rnd`'s `check.mjs` (a closed `process.argv` loop with a usage function and an unknown-option guard), whose
    options it compares with the call. It reads the source without executing the command; every other parser,
    dynamic arguments and other script contracts still need review.
    In a shell example, an unquoted `#` at the start of a word ends the command. An instruction of the form
    “When … add `--option <value>` to this command.” is checked at its own line against the preceding call in
    the same paragraph or step. An optional “and step N's” also applies it to that step's single call to the same script.
4. `node "<skill-dir>/scripts/report.mjs" check <out>/review.json <repo>` until it passes. The repository argument
   authorizes reading that checkout, not a path chosen by `ground.json`. Without it, quotes are checked beside the
   record only and a warning says the repository was not checked. It checks the fields, the
   references between them, and that every nonblank changed line of the saved diff belongs to exactly one block. It warns
   about a large block given one verdict without `whole` or `meanings`, about kept blocks that serve no requirement or only requirements to confirm no
   question asks about, and about a kept unit holding an open block; for the decision-card fields, about an
   external source without a quote, a historical picture without a revision, a `ran` statement on an external source without a revision, and a card thin without broken links.
   For a review of a skill it checks and warns as [meanings](#meanings) says.
   With a `ground.json`, it warns while a citation is not followed, and names apart each such citation of a line past
   the end of its file. A citation is followed when a place the record names (`at`) is at the citing line or, in a
   file of prose such as Markdown, anywhere under the heading that holds it; or when a coverage statement names in
   backticks the citing file, or a folder that holds it when the citing file lies under a `research/` path segment. Answer the warnings with a finding, a question, an idea or a
    source at the citing place, or with a coverage statement that names the files not followed.
     A documented call with an unsupported option warns until a finding or question names the call's line. The
     call and the parser's address stay visible in the report.
     For an option added by a separate instruction, cite that instruction's line.
   It cannot check that the words are true, nor that a place named to reject a challenge refutes it.
5. Read the record itself back as a whole, not the printout, which gives no block's lines: the verdict,
   `now`, `target`, units, mechanism decisions and steps describe one solution; a removal leaves no orphaned state;
   the target keeps every required rule; each `does` given matches its lines. Binary changes and file modes are outside the blocks: review them and say so in `coverage`.
6. Only for a page, `node "<skill-dir>/scripts/report.mjs" render <out>/review.json <repo>` checks the record again with the same
   trusted checkout, writes `review.html`
   beside it and prints the report as text, every block with its description, verdict and meanings but not its lines; the
   JSON is not changed. Link [the page](#the-page).
   In Diff › As prose (By meaning on a record with meanings), a script card whose parser is the `check.mjs` option loop and the trusted checkout used by `ground` shows
   documented commands separately, with their additions and source addresses. The parser's accepted options are
   listed apart from the arguments to each command. A card without that context is labeled partial; visible
   option spellings in diff hunks do not establish which options the script accepts.

For a requested record where writes are not allowed, give it inline, say which checks could not run, and make no page. A partial
review has no record and no page. A later page is drawn from the same bytes and the saved diff, with no new analysis;
new evidence that changes a conclusion makes a revised record, named as such, made as a [continuation](#the-next-revision)
of the same diff, so the owner's answers to the items it leaves unchanged come with it.

## Format

    {
      "title": "a short name of the change", "language": "en",
      "range": "how the diff was obtained and the state its files are read at", "diff": { "file": "review.diff", "sha256": "the saved diff's digest" },
      "change": { "goal": "what the change is for, in a sentence", "why": "the reason, when a source gives one",
                  "parts": ["what it adds or alters, one line each"], "sources": ["the task text", "the change"] },
      "verdict": "whether the change does its task\n- what decides that, a line each",
      "now": "the solution as written",
      "target": "the cleanest solution, by the design standard",
      "recommendation": "accept, fix in place or rewrite as the target, in a sentence",
      "steps": [{ "text": "what to do first", "findings": [1] }],
      "requirements": [{ "id": 1, "text": "...", "source": "task", "sources": [{ "at": "task.md:3", "quote": "the task's sentence" }] },
                       { "id": 2, "text": "...", "source": "discussion", "met": "read", "not_checked": "how it looks on screen",
                         "doubt": "what contradicts it", "sources": [{ "at": "discussion.md:8", "quote": "the owner's word" }] },
                       { "id": 3, "text": "the contract may change outside legacy", "source": "discussion", "permission": true,
                         "sources": [{ "at": "discussion.md:12", "quote": "the owner's word" }] },
                       { "id": 4, "text": "older links keep working", "source": "author",
                         "sources": [{ "at": "description.md:5", "quote": "restores older links" }] }],
      "findings": [{ "id": 1, "title": "what is wrong, and no test would catch it", "direction": "behavior", "evidence": "read",
                     "at": "path:line", "what": "...", "shown_by": "the caller at path:line", "fix": "...", "breaks": [1], "untested": [1] },
                   { "id": 2, "title": "a size rule cannot change without reading the writes", "direction": "design", "evidence": "judgment",
                     "at": "path:line", "what": "...", "shown_by": "scenario 1", "fix": "...", "scenarios": [1] }],
      "checks": [{ "from": "the state to start from", "do": ["the first step", "the next"], "expect": "what a person sees",
                   "requirements": [2] }],
      "ideas": [{ "title": "the idea", "at": "path:line", "text": "what the code does now and why, what is proposed, the burden it removes and its cost",
                  "sources": [{ "ref": "/mechanisms/0" }] }],
      "screens": [{ "name": "the screen and its state", "mockup": "https://...", "before": "before.png", "after": "after.png",
                    "differences": [{ "what": "how the result differs from the mockup", "why": "the reason given" },
                                    { "what": "a difference nothing explains", "finding": 1 }],
                    "missing": "what you could not compare, and the picture that would settle it" },
                  { "name": "a panel of another revision", "mockup": "mockup.png", "after": "old.png", "match": true,
                    "historical": true, "revision": "abc123", "sources": [{ "at": "snapshots/README.md:4", "quote": "taken at abc123" }] }],
      "scenarios": [{ "id": 1, "change": "the gallery needs a wider thumbnail", "requirements": [2],
                      "now": { "edit": ["src/upload.js: storeUpload, the size loop"], "read": ["src/upload.js: the writes and the quota count in that loop"] },
                      "target": { "edit": ["src/upload.js: thumbnailSizes"], "read": [] } }],
      "units": [{ "name": "storeUpload", "jobs": ["checks the file", "picks the sizes", "writes"], "uses": ["Storage"],
                  "verdict": "split", "findings": [2], "reason": "a size rule cannot change without reading the writes around it" },
                { "name": "Storage", "existing": true, "jobs": ["keeps the files"] }],
      "mechanisms": [{ "name": "local thumbnail cache", "change": "added", "units": ["storeUpload"],
                       "purpose": "avoid reading a thumbnail twice", "basis": "assumption 3",
                       "instead": "the storage client caches reads already: src/storage.js:40",
                       "benefit": "one read saved per repeat view; frequency unknown", "cost": "a second cache to invalidate, and its tests",
                       "decision": "remove the local cache; keep the client's", "evidence": "read", "findings": [1], "blocks": [1] }],
      "target_units": [{ "name": "storeUpload", "jobs": ["checks the file", "writes each size"], "uses": ["thumbnailSizes"] },
                       { "name": "thumbnailSizes", "jobs": ["decides the sizes for an upload"] }],
      "blocks": [{ "path": "src/a.js", "added": "1-2, 10-16", "removed": "7", "unit": "storeUpload", "kind": "code",
                   "does": "...", "serves": [1], "verdict": "remove", "findings": [1] },
                 { "path": "src/a.js", "added": "20-24", "unit": "storeUpload",
                   "does": "...", "serves": [], "verdict": "question", "questions": [1] }],
      "routes": [{ "title": "an upload gets its thumbnails", "requirements": [2],
                   "steps": [{ "at": "src/form.js:8", "quote": "onDrop(files)", "role": "drops a picture", "actor": "user" },
                             { "block": 1, "role": "picks the sizes", "value": "[64, 256]", "via": "the file onDrop passes, src/form.js:9" },
                             { "block": 2, "role": "writes each size", "via": "the sizes storeUpload returns, src/a.js:16" },
                             { "at": "src/store.js:40", "quote": "return put(key, bytes)", "role": "stores each file", "via": "write's call, src/a.js:22" }] }],
      "challenges": [{ "from": "target", "point": "...", "outcome": "rejected", "at": "path:line", "note": "what that place shows" }],
      "questions": [{ "at": "path:line", "text": "which behavior to keep", "kind": "decision", "resolver": "owner",
                      "context": [{ "text": "what the code does now", "sources": [{ "ref": "/blocks/0" }] }],
                      "variants": [{ "id": "keep", "text": "keep the new behavior",
                                     "consequences": [{ "text": "what changes and what stays", "sources": [{ "ref": "/mechanisms/0" }] }] },
                                   { "id": "revert", "text": "return to the old behavior",
                                     "consequences": [{ "text": "what is lost", "sources": [{ "at": "src/a.js:7", "quote": "the old guard" }] }] }],
                      "recommendation": { "text": "keep, for this scope", "variant": "keep", "sources": [{ "ref": "/requirements/0" }] },
                      "remainingEvidence": [2] },
                    { "at": "path:line", "text": "the visual check this review could not run", "kind": "evidence", "resolver": "author",
                      "parent": { "question": 1, "variants": ["keep"] },
                      "zones": [{ "text": "the narrow widths", "sources": [{ "ref": "/coverageStructured/0" }] }] }],
      "tradeoffs": [{ "text": "the omission the owner accepted", "consequence": "what remains unknown or lost",
                      "sources": [{ "at": "discussion.md:12", "quote": "the owner's word" }] }],
      "previous": { "record": "previous/review.json", "sha256": "the previous record's digest" },
      "replies": [{ "comment": "the owner's comment, from the export", "place": "src/a.js:12, as the export named it",
                    "text": "the answer", "sources": [{ "at": "src/a.js:14", "quote": "the line" }] }],
      "coverageStructured": [{ "kind": "ran", "text": "the tests, and what they showed", "revision": "abc123", "by": "the reviewer", "where": "local checkout",
                               "sources": [{ "at": "logs/test.txt:12", "quote": "1 failed" }] }],
      "passport": { "links": [{ "kind": "task", "label": "TASK-1", "url": "https://tracker.example/TASK-1" }],
                    "repository": "the repository", "base": "the base revision", "head": "the reviewed revision", "reviewedAt": "2026-01-01" },
      "coverage": "what you read and could not check, and the contracts with where you read each"
    }

## Comparison pass

Save a copy of the checked full draft beside the record and give the reader that copy and the saved diff: the copy
stays as the reader saw it, while the record goes on and takes the reader's results when they are reconciled. Without an approved reader the
reviewer is it, stage by stage — staged self-review — and keeps each stage's ledger itself. Run from the directory of the approved project toolchain:

    node "<skill-dir>/scripts/report.mjs" comparisons <out>/review.json <base-root> <head-root> > <out>/comparisons.json

The two roots contain the paths from the diff at their respective revisions. E.g. with Git, take the base from its commit
without touching the checkout — `git -C <repo> worktree add --detach <out>/base <base>`, or
`git -C <repo> archive <base> | tar -x -C <out>/base` (or the equivalent base export for other VCSes) — and give the checkout at the reviewed head as the head root. The command checks the patch lines against those files and reads installed TypeScript and PostCSS SCSS parsers when available. Use only trusted, in-scope toolchains. Without source trees, omit both roots to index two-sided replacements in the patch. Read `limits` for unsupported formats, missing sources and unindexed files. Add the evidenced comparisons the automated views miss, including one-sided changes with an unchanged peer or a consumer elsewhere. Freeze the resulting inventory before the reader sees it.

Each comparison has a unique `key`, a stage (`structure` or `paths`), a default `file`, the `property` being compared, and `left` and `right` witnesses. Each witness specifies `side` (`base` or `head`), one-based `line`, the observed `value` and optionally its own `file`. A `contrast` records additional facts measured by the parser. Use source addresses to read full expressions, context and contracts. A block description can help locate a decision; the pair's evidence comes from the sources.

The final record binds the reader's decisions to the frozen inventory with optional `comparisonReview`: `inventory` (filename beside the record), `sha256` (hash of that file's bytes), and `decisions` (one entry per issued key). For example, `{"key":"K","ref":"/ideas/0"}` links the comparison to the first idea. Use a zero-based reference to a finding, question or idea for points that reach the author. For other decisions give the key and either `settled` with a source-backed explanation, or `unchecked` with the missing evidence. `check` refuses a pass that leaves an issued key undecided, and the printout counts the decisions by outcome: to the author, settled, unchecked. The count certifies neither the inventory's completeness nor the decisions' truth.

Keep the stage ledgers beside the frozen draft for attribution and efficient replays. The main reviewer records the source limits and any unchecked comparisons in coverage, attaches `comparisonReview` to the reconciled record and [checks it in the agreed format](#making-it). If a stage changes, reuse earlier snapshots with matching source, inventory and instructions. Label a replay from saved files when the reader's original context is unavailable.

## Fields

- **Requirements.** `source` is where it comes from, and that decides whether it binds. Established: `task`, what
  the original task states (a linked analyst draft alone does not establish a requirement);
  `discussion`, a decision the owner made while the work was discussed or answered on a page;
  `project`, a rule of the project instructions, such as a version bump or docs that say what the code does. To
  confirm: `author`, what only the author's account states — the description, commits or a session's hand-off;
  `contract`, an existing behaviour or interface the change may need to keep, such as a default a consumer relies on;
  `assumption`, your reading of the task's words; `question`, a point left open. Behaviour the code implements is
  never a requirement because the code implements it: what only the implementation shows is a mechanism whose
  `basis` says so. `sources`, in the [one format](#sources), show where it is stated; an established requirement
  quotes it — the task's sentence, the owner's word, the project's rule — or cites the screen it comes from, a
  mockup whose authority the task gives, and `check` refuses one that does neither. Kept code that serves only
  requirements to confirm is asked about: a question cites each of them, one decision whose variants combine
  asking for several, and `check` warns otherwise, as it does for kept code that serves no requirement. `met`: `ran`, executed and seen, or `read`,
  followed in the code; left out when unchecked or broken by a finding. A part not checked, such as how it looks,
  goes in `not_checked`, not in `text`. `doubt` says what in the code or a contract contradicts a requirement.
  `permission: true` marks a permission, not an obligation: the source alone does not express that difference,
  and a permission is never marked `met`.
- **Verdict, now, target.** A few lines each; a line starting `- ` is drawn as a list item.
- **Steps.** What to do, in order, each naming the findings it settles; left out when the recommendation is one thing.
- **Findings.** `id` is letters, digits, `_` or `-`: it travels into the page's anchors. `direction`: `behavior`, `necessity`, `design` or `tests`. `evidence`: `ran`, `read` or `judgment`.
  `shown_by` is the evidence. A candidate without evidence becomes a question only when settling it could change a conclusion or next action.
  `breaks` lists requirements shown unmet. For a test gap, `untested` lists the requirements whose regression no test would catch.
- **Checks.** Manual scenarios grounded in the code: `from`, `do`, `expect`, `requirements`. Proposals, not runs. A
  gap a test can assert goes to the author as a finding in the `tests` direction; a check may still cover it for a
  person who wants to see it. Optional: `route`, the point of a flow it exercises (`{"route": n, "step": n}`, or
  `"link": n`, not both). For a step or a transition no run confirms, a check is a charter: what to try there and
  what to look for, not a script of every keystroke. `confirmedBy`, as on a route, when a run shows the same scenario; `observations`, the
  results the owner's export carried, each a `result` (`pass`, `fail`, `could-not-run` or `observed`), `diff` (the
  export's `diff_sha256`, which names the diff it was made on), `revision` when the export names one, its
  `conditions` and `note` as written, and `by` when someone other than the owner made it. An observation belongs to
  its code and conditions: the page marks it current only when the diff and both known revisions match. A different
  diff or revision is earlier; a missing revision leaves the match unknown.
- **Ideas.** `title`, `text`, and `at` when the idea has a place. The text says what the code does now and why, with
  its place, what is proposed instead, the burden it removes and what it costs; an idea is optional and never a
  defect. `sources`, optional, cite what shows it, such as the mechanism it would replace.
- **Scenarios.** Optional: a change grounded in the task walked through the code and the target, with the places
  edited and read in each (`now`, `target`). Omit `target` only for the same work as today. An empty `read`
  list means nothing else needs reading. Omission leaves that work unspecified. A finding may name the
  comparison in `scenarios`.
- **Units.** As written: `jobs`, `uses`, a `verdict` of `keep`, `fix`, `split`, `merge`, `remove` or `question`, its
  `reason`, and its `findings`, or for a question its `questions`, unless kept. Each name in `uses` is a unit listed
  here; `"existing": true` marks untouched code listed because the change calls it or is called by it. **Target units** are the same for the target; a name that is neither carried over nor existing is to
  be written.
- **Mechanisms.** `name`, `change` (`added`, `reused`, `changed` or `removed`), `units`, `purpose`, `basis` (the
  requirements and contracts), `benefit`, `cost`, `decision` and `evidence`. An added or changed mechanism has
  `instead`, citing where the existing capability or its absence was read. `benefit` names the scenario served, what is lost without it and how often,
  or that frequency is unknown. `blocks` may list the numbers of the mechanism's blocks, to show its weight; each
  block listed then names its own `kind`: `code`, `test` or `other`; a block two mechanisms list is shown as shared, and a block that
  mixes other work, shared imports included, is left out. Weigh the mechanisms specified in [Analyse](../SKILL.md#analyse); with two or more weighed, the report
  also gives the lines they touch together, each block counted once.
- **Blocks.** `path`, `added` and `removed` line ranges, `serves` (the ids of the requirements the block exists for: one
  it implements, tests or wires in, its `does` saying which — never one it merely sits beside), `verdict`, `unit` (a
  unit the change writes or alters; one marked `existing` is untouched code and no block's unit), and `does`:
  what the block does and why it is there, read from its lines and the code around them, with the reason the task, a
  requirement or the code gives — or the plain statement that no source gives one, never a guess. A kept block needs
  it as much as an open one: the owner reads it to understand the change, not only to decide.
  `fix` and `remove` name `findings`; `question`, for a premise not settled, names `questions`. `remove` means the
  target has no such code: work that belongs in another change keeps its verdict, and a step moves it. `whole`,
  optional, says why a block of many lines is one decision; the page shows it beside the block's verdict, and the
  printout gives it to the checking agents. `meanings`, on a block of a skill's Markdown page, lists what its lines
  state, as [meanings](#meanings) says.
- **Routes.** One for each behaviour the change adds or alters that runs through more than one place — where its
  data is produced, transformed and used, how a request reaches its effect, or which states a part moves through.
  `title` names the behaviour, `requirements` the ids it serves, and `steps` lists where it runs, in order: a `block`
  (its number, from 1), or for unchanged code it passes through, `at` with the `quote` of that line; its `role` there,
  what the step does, with no number, since the page numbers a step by its place in the route; optionally `value`, the
  value at that point. From the second step on, `via` says how the step gets what the one
  before produced — a call, a return, an event, a stored value — with its place. Order, roles and connections are not
  in the diff, so the reviewer writes them; the page draws the route as a flow the owner walks, each step's code beside it.
  - A route that forks, joins or loops gives `links` instead of `via`: each a `from` and a `to` (step numbers) and
    its `via`. `"kind": "states"` makes the steps states and the links transitions, `via` the trigger; several links
    between two states are several triggers, and a state may lead to itself.
  - `exit`, on a link that leaves a script's step, is the code the script ends with when the route takes that link,
    an integer from 0 to 255. The reviewer sets it because `via` is free text in the record's language, in which a
    script cannot tell an exit code from a step's number; without it the script's card cannot put a link's words beside
    the exit they explain, and `check` cannot name an exit no link explains. `check` refuses it on a link from a step
    that is not a script's.
  - A path with distinct stages may give `phases`: an ordered list of `{title, outcome, steps}`. `steps` lists
    one-based step numbers in reading order. Assign each route step exactly once. The phase graph draws transitions
    from the existing route; a phase's position is not evidence of a link. Routes without phases use the ordinary
    flow views.
  - `stops`, on a step the path does not leave, names the finding (a defect) or the question (open) that says whether
    it should go on: `{"finding": id}` or `{"question": n}`. `findings` and `questions` on any step name what the
    review found or asks there without ending the path.
  - `actor`, on a step, names who acts there: `user`, the user (a word or an answer the session waits for, the report
    they get); `session`, the session that follows the text; `script`, a script that runs; any other text, a fresh
    agent the session starts, by the name the text gives it. A step without it is the session's in a file of prose
    such as Markdown, and a script's in any other. The reviewer sets it where that default is wrong, at a wait for
    the user or an agent, because no line names its actor mechanically; without it the page cannot draw that step in
    its lane or mark it in the matrix. A route with an `actor` is drawn in lanes, the user's, the session's, the
    agents' and the scripts'. The blocks that two such routes take as the session's steps are the columns of a
    matrix of route by step on Summary. Use `userWait: true` on a `user` step that waits for approval or an answer;
    the phase graph calls it out. A route of `states` takes no actors or phases.
  - `confirmedBy`, on a step or a link, cites the run that shows it: a `ran` coverage statement by `ref`, and the
    line that shows it, `at` its place with its `quote`, which is a test's assertion or the line of a recorded
    session's record or marks where the session does it. For a session, the statement's `revision` is the revision
    of the skill it ran on. Without it a step is read, and the page never shows it as confirmed by a run; a run
    that shows something else does not confirm it. A run at another revision than the passport's head is warned of
    and shown as run on other code; if either revision is missing, the match is unknown. A step `at` a line this
    diff changes is warned of: name its block. A phase, or an ungrouped route, above 12 steps is warned of: follow
    a shorter part or divide it.
- **Challenges.** The points the review page says to record: `from` (`target`, `critic` or `verifier`; a difference
  between the two targets is from `target`; for a point two raise, the first, the note naming the other; `reviewer`
  for a candidate of your own you set aside on a place in the code, always `rejected`, so the owner sees it was
  considered), `point`,
  `outcome` and `note`. `accepted` notes what it changed; `rejected` names in `at` the place that refutes it, and
  the note quotes it. For `owner`, the note names the fact, evidence or decision that would settle it and what depends on it.
- **Screens.** Only for a visual question: the `mockup`, `before` and `after` pictures given, the `differences` with
  their `why` or `finding`, `"match": true` when compared and equal, or what was `missing`. `historical: true` marks
  a picture of another revision, with its `revision` and `sources`; without the mark the picture's revision is
  unknown, not the current one. A historical picture never establishes the current result. Where the record's text
  already says which revision a picture shows, its mark and `revision` say the same.
- **Questions, coverage.** What is unexplained and what would settle it; what was read, what was not, where each
  contract was read, and any check that did not run. The optional fields of a question turn it into a card the
  owner can answer without opening the code; they are described under [Decision cards](#decision-cards).
  `coverageStructured` lists the coverage as statements — `kind` of `ran`, `read` or
  `not_checked`, `text`, a `revision` for what was run (a `ran` statement on an external source without one is a
  warning: a claim about a checked version must name it), `by` and `where` (who ran or read it, and where: a local
  checkout, CI — a green CI job may have skipped a suite, so say where it actually ran), and `sources`; the page shows these words as written, and
  never reads a status such as "tests passed" or "merge-ready" out of the prose. The page's Coverage is built
  from them, what was not checked first; without them it shows `coverage` alone, as written. Write them whenever
  anything ran, was read or was left unchecked: they are how the owner sees how far the review reaches.
- **Tradeoffs.** Optional: an omission the owner accepted, with its `text`, its `consequence` (what remains unknown
  or lost) and `sources`. A proposal to drop a binding requirement stays a question until its owner accepts it.
- **Passport.** Optional: where the change lives — `links` (each a `kind`, a `label` and an http(s) `url`),
  `repository`, `base`, `head`, `reviewedAt`; without it the page uses the title, `change.sources` and `range`.
  `head` is the reviewed revision (e.g. a Git commit hash or ref the checkout has, or the equivalent revision id for
  other VCSes): in a Git checkout `ground` refuses a checkout that is not at it, and a run or an observation is current
  only at it.
  `range` remains the source of the scope; the passport stores no copy of the diff digest or the record digest,
  which are computed from the bytes.
- **Language.** `language` is the session's language tag, such as `en` or `ru-RU`; write the content in that
  language. The page's and the printout's own words are Russian for `ru` and `ru-*` and English for any other tag.

## Meanings

A review of a skill, one whose diff holds a `SKILL.md`, reads each Markdown page by its meanings and each script by
its jobs and exits.

```json
{ "path": "skills/demo/SKILL.md", "added": "12-14", "does": "...", "serves": [1], "verdict": "keep",
  "meanings": [
    { "text": "Ask the user before uploading a file.",
      "witnesses": [{ "at": "skills/demo/SKILL.md:12", "quote": "3. Ask before uploading; stop on refusal." }] },
    { "text": "Stop when the user refuses.",
      "witnesses": [{ "at": "skills/demo/SKILL.md:12", "quote": "3. Ask before uploading; stop on refusal." }] }] }
```

- `meanings`, on a block of a Markdown page with added lines, lists the facts and duties those lines state, one entry
  each, and is never empty. The reviewer gives every block of a skill's page its meanings: a line belongs to one block
  and can hold two duties, so neither the diff nor the blocks say how many things a passage promises. Without them the
  page has only a block's lines and one description, the next revision has no list to give fates to, and a duty that
  shares its line with another is seen by neither.
- `text`: one fact or duty, in the record's language, in a sentence that stands without the lines.
- `witnesses`: the lines that state it, read at the head, each `{at, quote}` in the format of
  [skill comparison](#skill-comparison)'s witnesses; several where the lines are apart.

A meaning is one thing a rewrite could drop or change while the rest of the sentence stays true. A sentence with two
conditions gives two; a list item gives one unless it holds two duties; a table row gives one for each cell after the
first that holds a rule (a condition, a value, an actor), each naming its row and column; a value in frontmatter gives
one. Skill comparison calls a meaning an obligation when read at two revisions. A line with two duties gives two meanings, both witnessing it.

A meaning stands in the block that owns its first witnessed line and may run on past that block; the page and the
printout name it by that place, `B12.2` for block 12's second. In a page any block of which has meanings, at least one
meaning witnesses every added line but a structural one, a carried block's included. Structural lines are blank
lines, headings, the fence lines of a code block or of frontmatter, and a table's delimiter row with the header row
directly above it; a meaning may still cite one.

In a [continuation](#the-next-revision), `carry` brings the meanings of each block it carries over, every witness
moved to the new place of the lines it cites, whichever carried block brought them, a neighbour's too. A meaning that
cites a line no carried block brought, one that changed or a changed block's, or whose witness's lines no longer stand
together, it leaves out and lists; write each again in its block, or give it a row in the
[skill comparison](#skill-comparison). Until then `check` warns of it: for a block whose changed lines read exactly as
a previous block's, of each of that block's meanings it does not say again. A block whose lines changed gets no such
warning; the cover rule above asks it for meanings anew.

Write each witness's `at`, then fill the quotes from the saved diff:

    node "<skill-dir>/scripts/report.mjs" witness <out>/review.json

It writes each missing quote from the new side of the saved diff after checking the diff's digest, leaves a quote that
is there as it is, and refuses an address that side does not hold, writing nothing. A filled quote proves the address
and binds the record to those bytes, so a later edit of the lines fails `check`; it proves nothing about the reading.

`check` refuses a meaning that is not `{text, witnesses}` with a text; a witness whose address or lines differ from the
head; a witness in another file than its block's; a meaning whose first line another block owns; `meanings` on a file
that is not Markdown or on a block with no added line; and, in a page with meanings, an added line none covers
(`<path>: no meaning covers added 14, 20-22`). For a review of a skill it warns of a Markdown page with added lines and
no meanings: give them, or name the page in coverage as not read by meaning. It cannot see that a text is true of its
lines, that a passage was cut into the right number of meanings, or that nothing the lines state is missing; of the
cut it warns only of a table row that fewer meanings witness than it has filled cells after the first, and of a
frontmatter value that more than one meaning witnesses, never on a carried block's lines, whose cut the previous record
made. The critic and the verifier read the meanings in the printout, under each block as `B12.2 text (path:12)` with
their totals by page, and the lines with `report.mjs lines`.

A script is read by its unit's `jobs` and its exits. For a review of a skill, `check` warns of a file of production
code no block of which names a unit. In JavaScript and TypeScript it reads where a script ends, every integer inside
`process.exit(…)` or after `process.exitCode =` on an added line, and, once a route steps into the script, warns of
each code nothing answers. A link with that [`exit`](#fields) leaving a step at the script answers it; for an
exit after which the skill's text says nothing follows, a finding or a question whose `at` is a line where the code
arises answers it. A script in another language gives no exits to check.

## Skill comparison

For a skill revision, follow the [reading steps](skill.md#rewrites-and-revisions) and add `skillComparison` to the ordinary
record. Leave it out for existing records with no such reading. `carry` does not copy an old comparison: its witnesses
are specific to that revision pair.

```json
{
  "skillComparison": {
    "basis": "previous",
    "routes": [{
      "previousRoute": 1,
      "currentRoute": 1,
      "reader": "Reviewer",
      "secondRead": { "by": "Verifier", "note": "Agreed on this row after reading both instructions." },
      "limits": "Read the upload route and its linked checks; did not run a session.",
      "obligations": [{
        "text": "Ask before uploading a file.",
        "fate": "moved",
        "reason": "The approval gate moved from the main workflow to its linked instructions.",
        "before": [{ "at": "skills/demo/SKILL.md:12", "quote": "- Ask before uploading a file." }],
        "after": [{ "at": "skills/demo/references/upload.md:8", "quote": "- Ask before uploading a file." }]
      }]
    }]
  }
}
```

- With `previous`, use `basis: "previous"`: Before is its **head**, read from the digest-checked record and diff.
  Supply a valid `previousRoute` there. Without `previous`, use `basis: "base"`: Before is the **old side of this
  record's diff**, and `previousRoute` is omitted. After and the searched area are always at this record's **head**.
  Route numbers start at 1. Supply `currentRoute` for the route that shows these rows; omit it only for a previous
  route with no current counterpart. The page lists those comparisons below the current routes. Each route can
  occur only once per side; the explicit pairs take precedence over title matching when the page compares steps.
- Each row quotes where the before obligation was stated. Give `after` for `preserved` (same obligation in the same
   part of the workflow), `moved` (same obligation now lives elsewhere) and `changed` (a substantive difference,
   even if it also moved). For `lost`, omit `after`, give `searched` with the checked head passage(s), and explain
   in `reason` why the checked area supports the loss. For `unknown`, explain what could not be established and
   include any relevant `after` or `searched` evidence that is available. The basis for the fate goes in `reason`
  for every row. For a lost obligation, `currentStep` may name the one-based step in the current route that should
  still enforce it. The page marks that phase; without a step the obligation remains in the route comparison.
  `secondRead`, when present, records a reader and the result of that pass in `by` and `note`.
- Each witness in `before`, `after` or `searched` is `{at, quote}`. Use the exact repository-relative `path:line` or
  inclusive `path:first-last`, with all the full source lines in `quote` joined by `\n`, preserving spaces and with
  no extra final newline. The field selects the revision; the address has no `(base)` suffix, alias, URL or internal
  `ref`. A contiguous range can span multiple hunks only if all its lines are available from the correct revision.
- `check` and `render` verify these witnesses against the relevant digest-checked saved patch (including hunk
  context), or, where a full commit hash in the corresponding passport resolves in the explicitly supplied
  `<repo>`, its committed file. If both contain a cited line they must agree. Neither the working tree nor a file
  beside the record can fill a missing line. For an uncommitted revision, save the patch with enough context for the
  witnesses. A missing or mismatched address, quote or route reference is an error. This check establishes the
  addresses and lines, not meaning, which areas a reader actually searched or whether the inventory is exhaustive.

## Sources

Every analytical claim added by the fields below carries `sources`, a list in one format:

- `{ "ref": "/requirements/0" }` — internal: a zero-based index into a list of this record (`/findings/1`,
  `/questions/2`, `/mechanisms/0`, `/blocks/3`, ...). The check resolves it mechanically; a ref that names nothing
  is a fault. There is no shared registry of sources.
- `{ "at": "logs/test.txt:12", "revision": "abc123", "quote": "..." }` — external: the place is required, a file
  beside the record or a place in the repository at the state `range` names; the revision is required for a claim
  about a checked version, and the quote is what makes the claim travel without the file. A ref that names nothing is
  a fault; an external source without a quote is a warning.

A source shows the claim. A ref to the entry that makes it — a question cited for its own variant's consequence, a
screen for its own provenance — says only where the claim stands, and the check refuses it.

The check sees that a source is named and resolves; it does not prove that the text matches the source — that is
the verifier's work.

## Decision cards

A question is a card: `decision` (a choice), `fact` (a fact to settle) or `evidence` (evidence to
obtain). The required `kind` comes from what the question asks, never from its number. A question put to the owner
asks a choice, with variants and a recommendation, so it is a `decision`; a `fact` or `evidence` card asks its
`resolver`, a reader, a model or a run. The required `text` and
`at` give the question and place; the card can also include:

- `resolver`: the role that answers, when naming one helps; questions group by kind first. Where you have a
  concrete reason to doubt that this analysis suffices — a dependency you could not read, a design judgement the
  targets or the critic dispute and the code does not settle — an `evidence` card whose resolver is another reviewer
  or model asks for one: what is uncertain, which code or question needs the look, and why it may help. Its return is
  evidence to check, never a verdict.
- `context`: self-contained facts — what happens now, how the state in question arises and what is known of how
  often, how the nearest comparable code behaves, what was before or in the mockup, what the owner already decided,
  the boundary (screen, state, width, consumer), what was read in code versus run. Each with `sources`. For a choice
  about an interface, how comparable products behave belongs here too when the plan allows the web, cited by URL;
  otherwise the context says that no comparison outside the project was made.
- `variants`: the choices of a decision, at least two, each a local stable `id` (not a localized text), a `text`,
  and `consequences` with `sources`: behavior and what the user sees, code and PR size, tests and evidence needed,
  the fate of child questions, residual risk. Only confirmed consequences; no invented ones. `check` refuses a decision with fewer
  than two variants or a variant without consequences.
- `multiple: true`: the variants combine, and the owner may take one or several; without it they exclude each other.
  Set it when one answer could not say the combination the owner may want, which they would otherwise write in their
  own words, unmatched to the variants.
- `recommendation`: always the reviewer's opinion — `text`, the `variant` it recommends (or, where the variants
  combine, the `variants` it recommends together), and `sources`; a decision needs one. Where the data leaves no
  clear recommendation, `text` opens with «Однозначной рекомендации нет» / «No clear recommendation» and gives the
  conditional rule, and no `variant` or `variants` is named; `check` refuses a decision's recommendation that does
  neither.
- `remainingEvidence`: the numbers of `evidence` questions this decision does not replace. A decision never closes
  an evidence question.
- `parent`: `{ "question": N, "variants": ["id", ...] }` — the child applies while the parent has no variant in
  effect (it is open, answered in the owner's words or deferred), and while a variant the parent's answer takes is
  one of those listed. Children are derived from `parent`; the parent stores none. An answer taking none of them makes the child not
  applicable; its answer becomes a draft and does not return silently when the parent changes again.
- `zones`: for evidence that may be closed in part, the zones to check, each with `sources`. A user's check mark
  on a zone is not evidence; closing it takes a revised record.

Numbering stays positional from 1 (`blocks.questions`, `units.questions`, the check). Decisions have three layers:
the review's verdicts in the record, the owner's answers on the page (kept in the browser and exported), and
evidence obtained in a later revision of the record. Each item takes one answer: a decision a variant — or several, where they combine — or the owner's
own words, a finding «Fix it», «Leave it» or own words, an idea «Take it», «Skip it» or own words, a fact or evidence
request the owner's answer; choosing one clears the other. Deferring needs a reason and keeps the answer it replaces
as a draft, not in effect. An answered fact or evidence request reads «Answered», never «decided» or «verified»: it
is the owner's input, not a checked result. Decisions are never carried between revisions by question number.

## The page

`report.mjs render` writes a page without a previous record from the record and the saved diff alone, never a new
record field. When the record names a previous review, the comparison also reads its record and saved diff after
checking both digests. The owner answers each item on the current page and exports the answers as schema 9: proposals
for the next step, not edits to the source.

The export is one payload behind the page's preview, its text and its JSON: the record's and the diff's
digests, the key, `revision` (the passport's head, the revision the answers belong to, or `null`), the progress, and for each item its key, kind and status (`open`, `decided`, `answered`,
`deferred`, `not-applicable`) with the answer in effect — `variant` (id and text), or `variants` where they combine, `option` (`fix`, `leave`,
`take`, `skip`) or the owner's `text` — a deferral's `reason`, an answer not in effect as `draft`, marked evidence
`zones`, and `waiting_for_parent` while an ancestor whose answer decides whether the item applies is open or deferred.
`lineComments` anchor a comment to a line of the saved diff the digest names (`path`, `side` `head` or `base`,
`line`), and `paragraphComments` to an item or a part of the report and its field (`item`, `field`). A comment made on
a selection also keeps what was selected: on several lines the last as `end`, the characters as `from` in the first
line, or in the field's text as the page shows it, and `to` in the last, and the words as `quote`. A comment never
answers an item. `checks` lists the checks the owner ran on the page, by number: `result` (`pass`, `fail`,
`could-not-run` or `observed`, or `null` for a note without one), `conditions` and `note` as typed. A review of the
next revision copies each with a result into its check's `observations` with the export's `diff_sha256` and
`revision`; it stays the owner's observation there, never a test result. A note without a result is the owner's
comment.

Answers the owner gives in the chat are written as this export by the session that holds the chat, to the file the
page downloads, `decisions-<key>.json` beside the record, which a review of the next revision copies to
`previous/export.json`. Each item they answered carries the answer in effect as the page would write it (a variant, an
option, or their words as `text`), and the rest stand as the page would leave them. Write the answers to a file that
maps each item's key (`q3`, `f2`, `i1`) to `{"variant": id}`, `{"variants": [ids]}`, `{"option": "fix"}`,
`{"text": words}` or `{"deferred": reason}`, keep it beside the record, and run:

    node "<skill-dir>/scripts/report.mjs" export <out>/review.json <answers.json>

It takes the digests and the key from the record's bytes and its saved diff, writes the same bytes again on a rerun,
and writes nothing for a key, variant, option or form the record does not hold, nor over a file there with other
answers, such as the page's export. It is read and checked against the record as the page's export is.

The export is the owner's word for the next step. It goes, with the record, to whoever makes the change, such as the
owner's own session, an [orchestrate](../../orchestrate/SKILL.md) fix round, or a skill revision with [rnd](../../rnd/SKILL.md).
Verify each exported answer against the record before acting. The review applies none of it. A review of the next revision reads it as
[the next revision](#the-next-revision) says.

## The next revision

A review of a new revision of a change already reviewed and answered starts from three inputs its plan names: the
previous record with its saved diff, the owner's export of it, and the previous base and head. Without them the
review is a fresh one, and the plan says so. It is a new record, not a revised one, in a new `<out>`: copy the
previous record, its saved diff, its comparison inventory and the export into `<out>/previous/`, so what cites them resolves beside the record
and the checking agents can read them. Cite them by `at` with a quote, by file and line — `previous/export.json:14`,
`"item": "f2"` — because a `ref` resolves in this record. The export's
keys are places in the previous record — questions and ideas by number, findings by id — so it is read with it, and
only when its `record_sha256` is the sha256 of that `review.json`; otherwise ask for the matching pair. A key the
record does not hold is left out, and the response says so. A chat-only review applies the same rules in its response.
On a digest mismatch stop before mapping any response, even when the same key occurs in both records.

- Read what changed since the previous head first — e.g. `git diff <previous head>..<head>` when the base stayed,
  `git range-diff <previous base>..<previous head> <base>..<head>` when it moved (or the equivalent for other VCSes), the previous saved diff against
  this one when the old commits are gone — then the whole diff, and say in `coverage` how the change since was read.
  The record covers the whole diff, as any record does.
- **A continuation** reads only what changed. The plan offers it when the previous review was whole, the base stayed
  or the range-diff shows the change's own commits unaltered, no manifest or lock file changed since, and no answer
  changed a requirement the previous analysis rested on; the plan names what it skips, and anything else makes the
  review whole. After `scaffold`, `node "<skill-dir>/scripts/report.mjs" carry <out>/previous/review.json
  <out>/review.json` takes over each previous block whose changed lines read the same, in the same order and found
  once: a block the previous record kept stays kept, marked `carried`, not read again; one it did not keep keeps its
  description and is judged again. Each comes with its [meanings](#meanings).
  The previous requirements come with them, by their ids, so a carried block serves
  what it served; each is checked again, and the export's answers add their own. So do the units and target units,
  a unit the previous record did not keep left without a verdict to judge, the mechanisms with their carried blocks,
  and each route whose every step was carried, renumbered; what pointed at the previous findings and questions is
  this review's to write; a carried requirement's `met` and `doubt` and a unit's verdict are this review's to give
  again. The comparison inventory covers the whole diff: a key whose witnesses read as before keeps the previous
  decision, and one that pointed at a previous finding, question or idea by `ref` keeps it as `settled` text naming
  that item by its words. `previous` names the record they
  came from, and `check` proves each carried block against it; the printout and the page list the carried blocks. A
  block is carried only while what it was kept for stands, in `carry` and `check` alike. In code, a
  [skill's](skill.md) scripts included, that is the code around it: a block of a unit that changed — a block of it
  read again, changed or gone — or that uses one that did, at any remove through `uses`, is read again; so is a block
  with no unit in a file that holds a block read again. Give a unit to code another file depends on, or it is carried
  by its own file alone. On a skill's Markdown page it is the lines: a block is read again only when a line that one
  of its previous meanings cites is in no carried block now, or those lines no longer stand together; what its unit
  uses does not count. Either way a unit with a block read again, changed or gone is judged again with its reason,
  and one whose blocks all stand keeps its verdict. A carried requirement's
  source that pointed into the previous record by `ref` would name another entry here: `carry` leaves it out and says
  so, and a requirement left with no source is cited again. While
  the base and the requirements stand the independent target is not started again; the comparison pass, the critic
  and the verifier take the change since and the claims new or changed. A revised record at the same head — new
  evidence, the same diff — is a continuation whose change since is empty: there the page offers the answers this
  browser kept for the previous report on the items that read exactly the same in full — a conditional question under
  a parent that reads the same in full and the same variants — never by number; a record of
  a new revision takes the owner's answers through the export, as below.
  An [rnd](../../rnd/SKILL.md) Change made from the export's answers does not by itself withhold the continuation:
  each answer in effect becomes a requirement of this review, as below says, read against the change since. An answer
  withholds it when it changes a requirement that a block left unchanged serves, since that block's verdict rested on
  it. For a skill, a continuation the plan offers is the default, read by one reviewer; direction helpers, when the
  plan names them, take the change since, and the [meanings helper](agents.md#meanings-helper) only the meanings new
  or written again.

  A repeated sequence of changed lines in either diff needs a fresh review of that block.
- **Replies.** Each comment of the export is answered in `replies`: `comment` quoting it, `place` as the export named
  it, `text` and `sources`. Decisions › Comments lists them at the place the comment had, never placed in this diff.
- Each previous answer goes into this record's own fields; none is carried by number, and a previous item is named
  by its words — a question by its text, a finding or idea by its title — since its key names another item here:
  - an answer in effect that asks for something — a variant or several, «Fix it», «Take it» — is a requirement with
    `source: "discussion"`, its `text` naming the previous item and the answer, sourced at the export with the answer
    quoted: `met` when the new revision does it,
    and, when it does not, a finding that breaks it, or for a test still missing one that leaves it `untested`. Summary's requirements then say what the revision did with each
    decision;
  - «Leave it» or «Skip it» is a `tradeoff` with its `consequence`, sourced at the export with the answer quoted. The
    review does not raise that finding or idea again unless the new revision changes its premise, and then the
    finding says what changed;
  - own words are read for what they say: a request for a change is a requirement, an acceptance a tradeoff, and a
    question is answered in the response. A line or paragraph comment is read the same way, a requirement from it
    naming its place;
  - a question deferred or still open is asked again, its context citing the previous record and its consequences
    read at this revision; a finding or idea left open is raised again where it still holds. An answer marked
    `waiting_for_parent` is asked again with its parent, quoted in its context. A question not applicable stays
    retired while its parent's answer holds; a conditional question answered in effect is mapped like any other;
  - an answer to a fact request is the owner's statement: a requirement when it binds the change, otherwise a fact
    the analysis cites from the export, quoted — one or the other, not both. An answer to an evidence request is a claim to check, never
    evidence: what the review obtains settles it, and until then it stays an evidence question with the owner's
    answer in its context, as does a marked zone.

## Generated files

Two kinds of file are one block each, judged by their source rather than line by line: a package manager's lock
file beside its manifest, and a file the project marks generated — `linguist-generated` in `.gitattributes`, or a
header such as `@generated` or `Code generated … DO NOT EDIT`. No list names them all: the reviewer establishes from
the file and the project's tooling which tool writes it and from what, and names both in the block's `does`; a file
it cannot establish so is read. A mark counts only when the project's own tooling writes the file; a mark the change
adds is itself a change to judge, and the file is read.

- Replace the file's scaffolded blocks with one whose `added` and `removed` each span the file, such as `1-4210`:
  unchanged lines in a range are ignored, and `all` is only for a block to remove. It needs no unit. Skip its part of
  the `lines` printout. Its `does` names this section, and its `whole` says the file is judged as one.
- A lock file reflects each dependency the manifest adds, removes or moves to another range. A package fetched from
  outside the project's registries — a host in a field such as `resolved`, `tarball`, `source` or `remote`, a git,
  file or `http:` URL — or a hash (such as `integrity`, `checksum`, `h1:` or `hash`) changed while its version did
  not, is a finding. A package or version that neither the manifest change nor the task explains is a question, one
  listing them all. Search the lock file's diff for these rather than read it. The block is `fix` naming such
  findings, and names the question too; `question` when only the question stands; `keep` when the manifest explains
  it all.
- Another generated file: the generator or its input changed to match. Unless it is regenerated, its diff is read as
  any file's; only a lock file's searches stand in for reading.
- When the plan allows running the generator, regenerate with the project's pinned tool, lock file only and with
  install scripts off — `--ignore-scripts` beside npm's `--package-lock-only` (which alone still runs them) or pnpm's
  `--lockfile-only` — compare, and record it in `coverageStructured` as `ran`, with the command and its `revision`.
  Otherwise record it as `read`, of the manifest change and the searches. Content its source does not explain is never `keep`.

## Visual evidence

Start from the visual question. Use the pictures the task supplied first, checking they show this revision, state
and viewport; one whose identity cannot be established is uncertain evidence. A difference alone is not a defect: it is
a supported requirement, an unexplained difference or an unspecified state. A data-flow problem established from code
needs no picture. New screenshots or starting the application must be in the approved plan; a needed picture that is
missing leaves its conclusion unchecked.
