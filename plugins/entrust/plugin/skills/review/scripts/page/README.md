# The review page

A developer's note on the page `report.mjs render` writes: one standalone, offline file in four tabs, drawn from the
record and its saved diff. Rendering leaves the record unchanged. The reviewer's contract is
`../../references/report-data.md`; the skill does not link this note, since the reviewer renders the page and gives
it to the owner.

`../page.mjs` writes the file: the record's data as one JSON island, each file's rows once in a `<noscript>` the
runtime reads back, and the report as a document (`document.mjs`) in two more. `runtime.js` and `page.css` are its
client, inlined at render; `../decisions.mjs` keeps the owner's answers and builds the export, and `../labels.mjs`
holds every word in English and Russian. A fact derived from the record — a requirement's state, a unit's and the
change's lines by verdict, a screen's provenance in `../review.mjs`'s model, a route's edges, phases and who acts at
its steps, and the routes side by side (`edgesOf`, `phaseMapOf`, `laneOf`, `routeMatrix` there), a mechanism's weight and the variants a child
question applies under in the page's data, the block a citation's line falls in — has that one owner; the runtime,
the document and the printout only word it. `evals/review-page.test.mjs` checks what the file carries, and `evals/review-page-browser.test.mjs`
drives it in Chromium, locally only.

- **Summary** starts with the verdict, recommendation and next open item. With no decision queue, an unchecked
  requirement can be opened directly. The initial context panel compares the current and proposed designs
  for reviews with structural evidence. Requirements to confirm are counted separately from established ones.
  The verdict legend links to the corresponding blocks in Diff. «How it works» shows the record's routes,
  each opening under its row as a flow the page lays out from the record's order and links, no coordinates in the
  record: a step selected shows its place, value, code and evidence beside it, a link its words and evidence, and the
  arrow keys walk the steps; a route of states opens as its transition table, its diagram one click away; each step
  is read or confirmed by a run — a test, or a recorded session for a skill's text — with the line that shows it,
  never more than the record names. A route whose steps say who acts opens in «Lanes»: a sticky-headed grid with a
  column for each who acts in it — the user, the session, an agent by its name, a script — compacting direct helper
  steps onto the same row as their session step so interactions read side by side; the step's panel says who acts and
  folds raw source behind a toggle for script steps. Above the routes, when two or more of them say who acts, «Routes
  and steps» sets them side by side with concise step titles and distinct confirmation markers (`confirmed`, `other`,
  `unknown`). When both skill routes (with lanes) and internal code routes exist, the route list separates them. When
  the record names a `previous` review, each route shows a side-by-side comparison (explicit pairs from
  `skillComparison` first, then matches by unique title or route-name prefix) and unmatched previous routes
  appear beneath the list. With `skillComparison`, the compared route
  also shows the reader's obligation fates, reasons, before/after quotations and searched areas at their revisions,
  and the second reading and scope limits. These rows come from the checked record; the route or step labels supply no fates.
  A line above the cards counts them by fate, each count a filter, and the cards run lost, unknown, changed, moved,
  preserved, a loss in a style of its own; folded under a phase graph, the comparison's summary gives the same counts.
  Below the routes, what the script found: the places in the changed code no route names, the steps it found no
  entry point for, and the places outside the diff that cite the diff's lines, keeping active and unfollowed citations
  first and collapsing bulk-followed `research/` folders into per-folder summaries; a step's panel lists the active
  places that cite its block. Then the
  requirements, established apart from those to confirm, with one status each, and the coverage limits. «Start
  review» goes to the first open item, or with nothing open is «Export answers».
  When a route has `phases`, Summary folds the reasoning and the matrix and opens the first phased route after
  the short verdict and route picker. Phase arrows use the route's existing links; branches and returns between
  phases are separately selectable. Opening a phase gives its steps, marked user waits and any lost obligations
  assigned to those steps. The selected step or link shows the ordinary context beside the phase, including its
  sources and evidence. The graph stacks vertically on narrow screens. Flow, List and Lanes remain available. A step
  has one number everywhere, its number in the route. A step whose block has meanings lists them in its panel, each
  opening its lines, and folds the block's excerpt behind «Show source», as a script's step does. An excerpt of a
  Markdown file wraps; code keeps whole lines and scrolls sideways.
- **Decisions** shows every question, finding and idea as one card, with sub-tabs by kind, by state (deferred,
  done) and for the comments, each counting the cards it lists, and the selected card's place among them beside the
  sub-tabs, which stay in view; a side panel adds the card's place, sources and related items. A tab's name says what
  its number counts.
- **Diff** is the diff with the open decisions in its margin and kept code folded. When a diff holds Markdown files
  (and by default for a skill review, one whose diff holds a `SKILL.md`, as `review.mjs`'s `isSkillReview` says), an
  «As prose» / «Diff» toggle renders Markdown as readable prose in the order of its lines: a block whose lines another
  block interrupts is drawn in segments, the first with its head, explanation and answer card, a later one as
  «B12 continues». When the record gives a page's blocks `meanings`, the toggle reads «By meaning», every file is open
  (kept text is what the owner reads), and the page opens on its meanings: each segment lists the meanings whose first
  line it holds, as `B12.2`, its words and its address, with its lines, «Show in Diff» and «Copy path:line» on demand;
  the file's «Text» switch draws the prose. The island carries a witness's address, and its lines only where the
  diff's rows do not hold them. A script file is drawn «By meaning» as a card: what it does by its units' jobs, or,
  with none, «Purpose not recorded» and its header comment; each exit code `review.mjs`'s `exitsOf` read from its
  lines, with the links that leave its step with that `exit`, the findings and questions on those lines and the
  lines, or the words that nothing explains it (a script in another language than JavaScript or TypeScript says its
  exits are not read); its commands or option spellings and the route steps at it; imports and exports folded in
  «Code details»; its review items. «Code» switches to the raw rows, and «Show in Diff» to a script's block switches
  it there. A skill's review says text where a code review says code: as `labelsOf` does, the runtime's `L` reads a
  key's `<key>.skill` variant in a skill's review wherever the catalog has one. A finding, question or idea sits on
  the blocks that name it, else on the block that owns a changed line its place names (`page.mjs` decides it once), and a
  kept block an item sits on is drawn as one that needs the owner: j and k walk the open decisions in file, block and
  item order, including after filtering,
  a decided block shrinks to one line, a file can be marked «Viewed», which folds it unless an open decision is in
  it, and the code can be filtered by requirement, unit and purpose and searched in every file. Show all files clears
  the filters that hid files. **Changes only** shows additions and deletions in the selection, with line numbers,
  gaps and filtered totals. **Back to review** restores the reading position, folds and view when the file is still
  in the selection. Opening a decision or a line comment returns to its review context.
  Hide the file tree from its header and restore it from the rail beside the code. Drag the divider or focus it
  and use the arrow keys, Home and End. The browser remembers the preferred width for this report, leaving
  at least half the available space for code. On small screens the tree overlays the code without a divider.
  Paths stay on one line with the full path in the title. The files have one
  order, the tree's (`page.mjs`): directories first, names compared as people read numbers, which the code, the walk,
  the keys, find and the page without JavaScript follow. Purpose comes from the path alone: `__tests__/`, `*.test.*`,
  `*.spec.*`, `*.browser.mjs`, `__stories__/*.stories.*` are tests; `.scss/.css/.less/.sass/.styl` styles;
  pictures, fonts and `assets/`, `icons/`, `keysets/` assets; `.md/.mdx/.rst/.txt` and changelog/readme/license
  docs; `package.json`, lock files, `tsconfig*`, `a.yaml`, `.eslintrc` and the like config; the rest production. A
  block whose own `kind` is `test` in a production file counts as tests.
  The command and parser evidence on script cards comes from the same scoped source reading as `ground`'s
  option check, at the checkout used to check quotes. Route-step links still come from the record; imports,
  exports and exit statements shown on the card come from the diff hunks.
- **Details** distinguishes the current and target units. In the graph the caption gives the unit verdict and total
  lines, the bar shows the line counts by block verdict. References to a proposed unit open its jobs, dependencies
  and the variants that cite it. Details also holds mechanisms, scenarios, checks by hand — each with what stands behind it kept
  apart: proposed and not run, confirmed by a run, observed by the owner at this revision or an earlier one, and the
  owner's own result here with its conditions, which goes into the export, not into the decisions — challenges, screens with their
  provenance and what each is about, coverage — what was not checked and the review's limits first, then what ran
  and what was read — and the report's details, with the review a continuation continues.
- **Answering.** By click or key, in Decisions or in the code's margin, one answer per item as the data contract's
  decision cards say; a key answers only the selected item in view, accounting for the sticky file header, and Undo
  takes its answer back. An idea's text and recorded sources appear beside its Diff answer. «Decided N of M» counts
  the applicable choices — decisions, findings and ideas: an item its parent makes not applicable leaves M, and a
  deferred item is not decided. A child's answer stays conditional while its parent is open or deferred. A blank
  alternative leaves a choice or deferral in place. An answer to a fact or evidence request is the owner's input, never a decision, so the
  requests are counted apart («requests answered N of M, not verified»); the Done sub-tab lists the decided choices
  and the answered requests. `decisions.mjs` owns these counts and what Done lists. The answers, comments,
  «Viewed» and view choices are kept in the browser under `review-report:6:<key>`, whose number is the stored
  format's, apart from the export's; the page says when the browser
  keeps nothing for it, cannot read what it kept, or refuses a save. What it kept and cannot read is never written
  over unasked: the first save that would replace it opens it, as it is, to copy, once the action is complete and no
  field is being typed in, and only «Save this page's answers over it» replaces it; until then the answers live in the
  page's memory.
- **Comments.** On any line of the diff, and on the paragraphs of the verdict, the recommendation, a step, a card's
  fields, a scenario and a challenge; listed in Decisions › Comments and exported. Selecting text inside one paragraph,
  or inside one hunk on one side of a file, offers «Comment» below the selection (and `c`): the comment keeps the
  lines, characters and words selected, quotes them, and the words are marked in place through the CSS Custom
  Highlight API where it exists and they still read the same. A selection across two of them is refused.
  Moving to another line or paragraph keeps the previous draft in this page until saved or cancelled.
  Export preview links to pending comments. Their unsaved text stays out of the export.
- **Export.** «Export answers» opens the preview with «Copy text», which says «Copied» only once the clipboard
  confirms and otherwise opens the raw text, selected, and «Download JSON»; the raw text is otherwise shown on request.
- **Without JavaScript, and in print.** The page holds the report as a document: the summary with each route's steps
  and who acts at them, every card as text, each file's whole diff with every block's verdict and, under it, its
  meanings with their addresses, and the details with the places that cite the diff's lines and the meanings by page;
  the diff's code is in the page once. It prints the summary and every decision with the owner's answer, from the
  browser's Print or the export dialog.
- **Links** reach a tab and an item: `#summary/r1`, `#summary/route1/phase2`, `#decisions/f3`, `#decisions/comments`, `#diff/b12`,
  `#diff/line/<file index>:<+new or -old line>`, `#details/<tab>/<row>`. Back from a source line or search result
  restores the prior filters, view and reading position without undoing answers. A Markdown link in the prose is resolved
  from its file's folder: to a file of the diff it opens that file at the line of the heading or `id` its fragment
  names (`page.mjs` gives each Markdown file its `anchors`), else at its first line; to `http(s)` it is a link out;
  anything else stays text, marked as outside the diff, its target shown. A source whose place is a file beside
  the record links to it, on the page and not in the document without JavaScript.
- **Syntax.** Code is highlighted at render time by a vendored Shiki bundle (`scripts/vendor/shiki.mjs`, pinned
  `@shikijs` 4.6.0, the JavaScript regex engine — no WASM, no network): each token's pair of GitHub theme colours is
  a class, pre-adjusted to ≥4.5:1 on the page's code, added and removed backgrounds of both themes. The old and the
  new line sequences are tokenized whole, so multi-line constructs keep their colouring. Without the bundle the
  built-in pattern highlighter draws the code; an unsupported language is escaped plain text. Rebuild the bundle
  as `../vendor/README.md` says.
