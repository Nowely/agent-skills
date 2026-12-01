# Gaps: what of rnd the record, `check`, `ground`, `comparisons` and the page could not express

Review U1 of rnd at 08ee1d4, written after the run closed. "review/" is `plugins/entrust/plugin/skills/review/`; "rnd/"
is `plugins/entrust/plugin/skills/rnd/`. Each item says what I tried to hold, the field or command, what it gave, and
the place. "Held" means a named field carried it; "gap" means I carried it in prose or not at all.

## 1. Units finer than a heading

- **What I tried to hold**: one decision per block in a Markdown skill: a route's row, an agent's row, one step, one
  plan bullet, one lens row.
- **Command and output**: `report.mjs scaffold` gave 58 blocks, one per heading in Markdown and one per declaration in
  code (review/references/report-data.md:15-16). For the pages that is too coarse where it matters most:
  "## Take the steps" came as one block of 62 lines (rnd/SKILL.md:79-140) holding nine steps and six plan bullets;
  "## Agents" as one block of 24 lines with eight rows of different owners' decisions; "## Lenses" as one block of
  37 lines with five rows. In code it was close to right: 24 scaffolded blocks of check.mjs became 43.
- **Gap, with its place**: the scaffold has no notion of a table row, a numbered step or a list item as a unit
  (review/scripts: the Markdown run "ends at a heading"). I divided by hand into 122, then 126 after the critic:
  81 Markdown blocks, 45 code blocks. Cost: every range typed by hand in `blocks.py`, and my own script to prove that
  each nonblank line sits in exactly one block before `check` would say so. `check` reports a gap or an overlap,
  but only after the whole record validates far enough; it gave no help while dividing.
- **Gap**: a block cannot be less than a line. Step 2's first sentence run (rnd/SKILL.md:86-90) holds five duties
  and the privacy reader's condition inside five wrapped lines; the critic of direction's row is one physical line
  with two conditions and two start times (rnd/references/reflection.md:97). The finding steps-conditions is about
  exactly these, and the record can only point at the whole block and say so in words.
- **Gap**: a table's header and separator must belong to some block, so the first row's block carries them
  (my blocks "55-57", "91-93", "14-19"); a verdict on the row then visually covers the table's head.
- **Held**: `whole` for a block kept whole, and the critic's duty to divide it (it did divide four of mine).

## 2. The flows of a skill

- **What I tried to hold**: a route as the session walks it: which steps the route's row selects, where the session
  stops for the user's word, which agent starts at a step, on what model, what its return is, and what each mark
  makes the session do.
- **Field and output**: `routes` with `steps` of `block` + `role` + `via` (report-data.md:220-237). I wrote seven
  skill routes this way. It held the order and let findings and questions hang on a step. `ground` and `check`
  checked none of it for the pages: ground's 25 places were all in check.mjs and the Claude adapter; a step that is
  a Markdown block is accepted on my word, and its `via` ("the Research row: step 2, SKILL.md:21") is free text that
  nothing resolves.
- **Gaps, each with its place**:
  - no kind of step for "the session waits for the user" or "the user answers" (rnd/SKILL.md:101-102); I wrote it as
    a role string. The wait is the thing D4 and E183 turn on.
  - no way to say "this step is skipped on this route": the route table (rnd/SKILL.md:16-22) is a matrix of route by
    step, and I wrote one linear route per row, so "Repair skips 2, 5, 7, 8" and "a listed line turns Repair into a
    Change: return to step 2" (a loop) are prose. `links` and `"kind": "states"` exist (report-data.md:227-229) and
    might have carried the loop; I did not use them, and nothing in the Markdown case points to them.
  - no agent as an object: the eight rows (rnd/SKILL.md:57-64) have a condition, a start (default or offer), a
    model, a brief elsewhere, and the consequence of their marks elsewhere again. The design helper had to build
    that table by hand (helpers/return-design.md, section 2), and it is where two findings came from
    (request-marks, lens-offer). The record has units and mechanisms; neither has "starts when", "reads", "must not
    open", "returns", "its marks make the session do".
  - no way to mark a step as "confirmed by a recorded session": `confirmedBy` takes a `ran` coverage statement and a
    test's assertion (report-data.md:233-236). For a skill's text the project's test is a session under a rule
    written first (D2); I could cite one only in prose, so the page shows every page step as merely read, and the
    finding sessions-missing carries by hand what a per-step field would show.
- **Held**: `findings` and `questions` on a step; route `requirements`.

## 3. Scripts by meaning

- **What I tried to hold**: for `check.mjs`, without reading 504 lines: the two commands, who runs each and at which
  step, their arguments, what they read, what they print, every exit status, and which page states each of these.
- **Commands and output**: `ground` found the exported functions and the adapter's calls (25 places) and told me
  which were on no route: useful, it made me add the adapter route. `comparisons` gave 34 `paths` rows, all ternaries
  of check.mjs: about half were worth the look (`:485` against `:487` is the gate-ok-exit finding; `:407`, `:408`),
  the rest plumbing I had to settle one by one.
- **Gaps**:
  - no field for a command-line contract: usage line, options with who sets them (the project's Flags rule,
    AGENTS.md:73-75), exit statuses, messages. Three findings are exactly disagreements inside that contract
    (gate-ok-exit, installed-missing-dir, installed-flag) and one is the header against the code (pages-say-other).
    I held the contract in my head and in the block descriptions of rnd/scripts/check.mjs:442-502.
  - no link from a page's step to the script entry it runs: step 6 (rnd/SKILL.md:112-118) runs `main`'s `--against`
    branch (check.mjs:463-488). I joined them by putting both blocks on one route, with the command as `via` text.
    Nothing checks that the command a page prints is a call the script accepts, or that what the page says the
    command does is what it does (finding pages-say-other, item 6).
  - the long header comment and the 36-line specification comment (check.mjs:1-25, :268-303) are prose that states
    behaviour. To the record they are two "code" blocks; `comparisons` does not pair a comment's claim with the code
    it describes, so all seven mismatches were found by reading and by running, none by a tool.
  - evidence I made by running the script (fixtures, mutants) fits only as `coverageStructured` text plus a quote of
    my own log file. There is no field "this input, this command, this output, this exit" that a finding could cite
    and the verifier could rerun; the verifier rebuilt my fixtures from my prose.
- **Held**: `coverageStructured` `ran` with `revision`; quotes of a log beside the record, which `check` reads at
  their lines.

## 4. Links

- **What I tried to hold**: (a) the pages' own link graph (SKILL.md to three references, references back, to the
  Claude and Codex adapters); (b) which rule is stated in two places; (c) the skill's ties to the repository's
  records: a decision that "stands at" a section, an ISSUES entry that cites lines, a research record behind a line.
- **Fields and output**: requirement `sources` with `at` + `quote` held (c) one way only, from my requirement to
  the owner's word, and `check` verified all of them (136 quotes). That worked well and caught my wrong line twice.
- **Gaps**:
  - (a) has no field. A unit's `uses` names units, not links, and I filled it by judgement. rnd's own checker knows
    the graph (rules 6, 8, 11, 12) and the record cannot use it.
  - (b) "one rule, two places" is the centre of four findings. `comparisons` indexes nothing in an all-added Markdown
    file (its `limits`: "Only patch replacements indexed"), so I wrote 15 structure rows by hand into the inventory.
    That is the reviewer supplying both the question and the answer; the staged self-review of those rows found
    nothing the draft did not have.
  - (c) the reverse direction is missing: DECISIONS.md entries name where they stand ("Stands at: rnd's SKILL.md,
    step 2"), ISSUES entries cite `rnd/SKILL.md:92`. Nothing told me "this block is cited by E196" or "D12 stands at
    this row"; a helper and I found them by grep. Two of E180's addresses had drifted by a line and only readers
    noticed.
  - a known defect has no kind. Seven ISSUES entries hold at the head. I wrote some as findings marked "known" in the
    title, folded two into design findings and one into a question, and collected the rest in ledger-open. The page
    shows them beside new findings, and the owner cannot filter "already in the ledger".
- **Held**: quotes at their places, internal `ref`s, challenges with a refuting place.

## 5. Anything else a reader of a skill needs

- **Evidence level of a statement about text.** The owner's D2 makes a paper reading a hypothesis. `evidence` has
  `ran`, `read`, `judgment`; `met` has `ran`, `read`. Both collapse "I read the line" with "an agent following it
  does this". I marked 30 requirements `met: read` and the critic rightly called one of them as much a hypothesis as
  the finding against it. A skill needs "stated in the text" apart from "shown in a session", with the session cited.
- **Requirements about the process, not the artifact.** R45 (PR 120's validations) is served by no block and can
  only sit as an unmet row with `not_checked`; the question card of kind `evidence` held it adequately.
- **An all-added object.** With the empty tree as base every block is "added" and the mechanisms are all `added`;
  "pre-existing", "base behaviour" and the next-revision machinery have nothing to say. What I wanted was the last
  release as a second base, to show which lines no session has run since (the tests helper computed it with
  `git diff 91b2561 08ee1d4`); the record has no place for a per-line "last exercised at".
- **The page's size.** 126 blocks with a description each is a 1.2 MB page and a 738-line printout; the verdict a
  reader needs is 25 lines of it. I did not check how the page reads for a Markdown skill on a narrow screen: I
  rendered it and did not open it.
- **`check`'s warning about entry points** cannot be answered in the record; I answered it in `coverage` prose and it
  still prints at every run.

## Which of my working files did work a script of review should do

- `blocks.py` (126 tuples) with my coverage loop: dividing scaffolded blocks and proving each nonblank line is in
  exactly one. A `report.mjs split <review.json> <block> <ranges...>` that copies a block and re-checks coverage at
  once, and a scaffold mode for Markdown that ends a run at a table row, a numbered item and a top-level bullet,
  would have removed most of it. It takes a Markdown block-structure pass in the scaffolder
  (review/scripts/diff.mjs and the scaffold in report.mjs), no parser dependency.
- `build.py`: resolving names to numbers. Blocks, questions and ideas are positional (report-data.md:325), so every
  split renumbers every `blocks` list in mechanisms, every route step and every `/blocks/N` ref; after the critic's
  two splits that was 40-odd references. I gave each block a key and generated the numbers. It takes an optional
  stable `key` on a block (and on a question and an idea), accepted wherever a number is, resolved by `check` and
  `render`. Findings already have ids, and that is why they were painless.
- `rest2.py`: applying a challenge round as a patch over the draft, so the draft the checking agents read stays
  reproducible. The contract has `draft-frozen.json` for the comparison pass only; a `report.mjs freeze` that saves a
  named snapshot and a diff of two records by key would do it.
- `reqs.py` and `rest.py` are the analysis itself, not tooling; the only mechanical part was finding the line of a
  quote, which `check` already tells me when I get it wrong. A `report.mjs locate <file> "<quote>"` would save the
  round trip.
- Not in a file but repeated by three agents: building fixtures and mutants of the script under review. A recorded
  form for "command, input, output, exit" (section 3) is what would let one agent's run be another's rerun.
