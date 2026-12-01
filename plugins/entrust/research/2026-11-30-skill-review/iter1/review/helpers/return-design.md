# Design helper's return: rnd at 08ee1d4

Direction: design. Paths are under `plugins/entrust/plugin/skills/rnd/` unless they start with `plugins/`, `scripts/` or a
root file. G-numbers are mine. Evidence levels follow AGENTS.md: 1, the line resolves; 2, an independent reader of
the code would say the same; 3, I made it happen. Under D2, nothing I say about how a session reads a Markdown page
is more than a reading: no recorded session shows any G-point below. Each Markdown point is level 1 on the text
(the two lines exist and differ). What a session would do with it is a hypothesis.

In short: the Agents table, the steps' order, the four pages and the one-file script are the right arrangement and
should stay. The cost lies in about a dozen rules stated twice, and in comments that no longer say what the code
does. Three of the rules stated twice have already diverged (G1, G3, G9). In two of them the divergence is in the
record: one change touched one copy and left the other (91b2561 for G1, a06e7ee for G9).

## 1. One owner per rule: every rule stated (not linked) in more than one place

| # | Rule | Places | Agree? | Did a recorded fix or defect touch both? |
|---|---|---|---|---|
| a | What the request reader's marks make the session do | `SKILL.md:125-127`; `references/reflection.md:136-137` | no: `unknown` is answered at delivery and dropped in a retro | yes: 91b2561 (0.52.3) moved the reader's brief into one section, wrote the delivery sentence into step 8 and left the retro's step 4. E197 was recorded in the same commit (G1) |
| b | Which lenses the plan names (the offer) | `SKILL.md:48-49`, `:92`; `reflection.md:82-84` | partly: the scorecard exclusion stands only at `:82-83` | E196 cites `:92` and `:82` for one fix (G2) |
| c | When a lens starts | `reflection.md:84` and the table's "Starts" column; `SKILL.md:103`, `:129` | yes: steps 3 and 8 dispatch by the row, as D17 chose | E196: the critic's second start has no step (known) |
| d | The evidence lens's condition | `reflection.md:93`; `reflection.md:133` | **no**: "the work ran sessions under a rule written before them" against "when that use ran sessions" | both written in a06e7ee. E194's bullet on the evidence lens's "rule and its marks" is the consequence (G3) |
| e | The auditor's reading list | `reflection.md:42-48`; `reflection.md:130-132` | yes (the retro adds "whole") | E194, bullet 1 (the rules that session worked under) would edit both (G4) |
| f | Who is a scorecard part | `reflection.md:119-120`; `reflection.md:137-138` | yes | 91b2561 added the request reader at `:120`, and af90c57's `:138` now restates it (G5) |
| g | When the privacy reader reads | `SKILL.md:63`; `SKILL.md:88-90`; `reflection.md:152-153`; `references/research.md:155-156` | the row and the brief agree. Step 2 omits "a passage attributed to the user", and research.md adds "explicit authorization" | no recorded fix (G6) |
| h | The request reader and the auditor never read each other's return | `reflection.md:18-19`, `:50-51`, `:134-135` | yes (`:50` holds only "At step 8", which is why `:134-135` is needed) | written together in af90c57 and 91b2561 (G7, idea) |
| i | Open a finding at its place; fix it by what earns a line; steps 4 and 6 again, or the report | `SKILL.md:125-127`; `reflection.md:72-73` | yes | none (G8, idea) |
| j | `answers.md` before the auditor | `SKILL.md:127-128`; `reflection.md:25` | yes | none |
| k | What a `retired` disposition quotes | `SKILL.md:117-118`; `scripts/check.mjs:289`, `:293-294` (comment), `:481-482` (printout); step 7's question `SKILL.md:121-122` | **partly**: only `SKILL.md:117-118` admits "the item of the saved list of what goes"; the printout says "the user's words", and step 7 says "that very line" | all written in a06e7ee (G22) |
| l | Two copies that disagree: ask, or answer with the owner's line | `SKILL.md:41` against `scripts/check.mjs:299-300` and the code at `:309` | **no** | yes: a06e7ee removed the owner's-line rule from the printout (`:477-484`) and left the code and its comment serving it (G9, level 3) |
| m | The disposition quote's window | `scripts/check.mjs:291-292`, `:406` against `:402` | **no** | none (G13f, level 3) |
| n | Which Markdown carries a line | `SKILL.md:116`; `scripts/check.mjs:270-272`, `:378-379` against `:384-388` | **no** | none (G13d, G13h, level 3) |
| o | The gate's verdict | `scripts/check.mjs:485` against `:487` | **no** | L1 (G10, level 3) |
| p | The summary line's common part, `field`, the rule wrapper | `scripts/check.mjs:434-440`, `:214-218`, `:262-264`; `plugins/entrust/plugin/skills/claude/scripts/check-skill.mjs:84-92`, `:41-43`, `:78-80` | yes | none (G14) |
| q | `--installed` in the gate's command | `SKILL.md:109` (inside step 4) for `:114` (step 6's command lacks it) | split rather than copied | none (G23, idea) |
| r | A fresh agent gets paths, never the expected answer | `SKILL.md:46`; `references/writing.md:31-36` | the wording is alike, but the rules differ: one is how rnd operates, the other how any skill is written. By principle 1 this is not a copy; **keep** | none |

### G1. Candidate finding, the design side of E197 (known, holds at `SKILL.md:126`, `reflection.md:136`). Confidence high

- What the request reader's marks make the session do lies outside its brief, in two places.
  - `SKILL.md:66`: "Act on each mark as its brief says".
  - The brief, `reflection.md:10-21`, ends "It returns no verdict." and says nothing of what its marks make the
    session do.
  - Delivery, `SKILL.md:126`: "answer each that stands, and each `part`, `not met` and `unknown` row, with a change".
  - Retro, `reflection.md:136`: "Every `part` and `not met` of the request reader goes into the report".
- The auditor's counterpart, "What a mark makes you do" (`reflection.md:70-78`), is linked from no row and no step.
  Only the page's contents line `:7` links it.
- Checked by reading, plus `git show 91b2561`.
- **Walking E197, now**: read SKILL.md:66, step 8, the brief and the retro; edit `SKILL.md:126` and
  `reflection.md:136`.
- **Walking E197, in the target**: "What a mark makes you do" owns the action for both of reflection's agents. One
  bullet covers the request reader at delivery and in a retro, with one `unknown` treatment, and whether it reads
  again after a change (E197's first half). One place is edited.
- **Smallest fix**:
  - Add that bullet.
  - `SKILL.md:66` links `references/reflection.md#what-a-mark-makes-you-do`.
  - Step 8's sentence `:125-127` keeps "start it ... as its brief says".
  - The retro's step 4 keeps only its order, "first those on an instruction the auditor marks `covered`".

### G2. Candidate finding, the design side of E196 (known, holds at the lines it names). Confidence medium-high

- `reflection.md:82-84` restates three parts of the offer rule:
  - "the plan names each ... with what it could show" (= `SKILL.md:49`);
  - "whose condition holds or can come to hold" (= `SKILL.md:92`);
  - "One the user accepts starts" (= `SKILL.md:49`, "the user's yes starts it").
- It adds one lens-only rule: "none whose own rows of the scorecard show nothing taken in its last two runs".
- **Walking E196's fix, now**: edit `:92` or `:82` (each says "can come to hold"), the critic's row `:97`, and a
  step. Read `SKILL.md:48-49`, `:92`, `:103`, `:129` and `reflection.md:82-84`, `:97`.
- **In the target**: `:82` carries no copy of the offer rule, so the fix is `:97` and a step.
- **Smallest fix**: `reflection.md:82-84` reads "A lens is an `offer` ([Agents](../SKILL.md#agents)); the plan names
  none whose own rows of the scorecard show nothing taken in its last two runs. One the user accepts starts when its
  row says, and no lens reads another's return."

### G3. Candidate finding. Not in ISSUES as such; it is the cause behind E194's evidence-lens bullet. Confidence medium-high on the text

- `reflection.md:93`: "the work ran sessions under a rule written before them". `reflection.md:133`: "The evidence
  lens is offered when that use ran sessions."
- On a retro of a use that ran sessions with no rule written first, the retro offers a lens whose row does not hold.
  Its reads include "the rule and its marks", which do not exist (E194).
- D17 rejected a second owner for a lens's start "because 'when a lens starts' would then have two owners". The same
  reason applies to its condition.
- **Smallest fix**: retro step 2 reads "Offer each lens whose row holds of that use." The table stays the one owner.
- Checked by reading and `git log -S`; both lines were born in a06e7ee.

### G4. Candidate finding. Confidence medium

- The retro restates the auditor's list. `reflection.md:130-132`: "the user's messages, the plan, the transcript, the
  whole run directory and the diff, then that session's `answers.md`". The list itself is at `:42-48`.
- There is a precedent in this file. 91b2561 replaced the retro's restated request-reader brief with a link (`:134`,
  "Start [the request reader](#the-request-reader) on that session").
- **Walking E194, bullet 1 (whether the auditor gets the rules that session worked under), now**: two edits,
  `:44-48` and `:130-131`.
- **In the target**: one edit.
- **Smallest fix**: `:130` reads "The auditor reads [its list](#the-auditor) of that session, not of this retro,
  `answers.md` last where that session wrote one, marked as its last table does. It gets no `answers.md` from this
  retro."

### G5. Candidate finding (cleanup). Confidence high

`reflection.md:137-138`, "there the request reader is a part, as the auditor is", restates `:120`. Since 91b2561,
`:120` reads "the answers, the request reader, the auditor, each lens". **Fix**: drop the clause.

### G6. Candidate finding. Confidence medium

- The privacy reader's condition is restated in step 2, narrower than its row.
  - Row `SKILL.md:63` and brief `reflection.md:152-153`: "a file of the run directory, or a passage attributed to the
    user".
  - Step 2, `:89-90`: "before anything of it [the run directory] enters the repository or leaves the machine".
- Steps 5, 7 and 8 start an agent by "when the ... row holds". Step 2 alone restates the condition.
- **Smallest fix**: step 2 reads "The run directory is private; when the privacy reader's row holds, start it and
  wait for its marks." `research.md:155-156` may keep its added "explicit authorization": it adds a condition for
  research publication rather than contradicting the row.

### G7. Idea

The three isolation statements (row h) agree. A change to the isolation would edit three places. If `:50` dropped
"At step 8", the clause at `:134-135` would go too.

### G8. Idea, paper only

`SKILL.md:126-127` "after which steps 4 and 6 run again where the route takes them", and `reflection.md:73`, restate
what steps 4 ("after each edit") and 6 ("after the last edit") already trigger. I found no record of a session that
skipped the rerun.

## 2. Where each agent's behaviour is owned (the eight rows)

| Row | Condition, model | Start | Brief | What its marks make you do | Split so one change edits two? |
|---|---|---|---|---|---|
| fresh reader | `SKILL.md:57` | step 5 `:110-111` | `writing.md:41-46` (row link) | `writing.md:48-49`, same section | no |
| dispositions reader | `:58` | step 7 `:119` | step 7 `:120-122` | step 7 `:122-123` | no |
| critic of the rule | `:59` | inside "the work": `research.md:89` "before the first measured run" | `research.md:89-91` (row link) | `research.md:91-92` | no |
| evaluator, then confirmer | `:60` | inside Assess `research.md:126` | `research.md:126-129` | `research.md:129-131` | no |
| auditor | `:61` | step 8 `:127-128`; retro `reflection.md:130` (a different input, justified) | `reflection.md:40-68` (row link) | `reflection.md:70-78`, which no row or step links | partly: the action is unlinked, and the reading list is restated (G1, G4) |
| request reader | `:62` | step 8 `:124-125`; retro `reflection.md:134` | `reflection.md:10-21` (row link) | `SKILL.md:125-127` and `reflection.md:136-137`; the brief is silent | **yes** (E197; G1) |
| privacy reader | `:63` | step 2 `:88-90` | `reflection.md:152-155` (row link `#the-record`) | `reflection.md:155` | the condition is restated, narrower, in step 2 (G6) |
| a lens | `:64` → the lens table | steps 3 `:103` and 8 `:129`, dispatching by the "Starts" column (D17) | `reflection.md:80-115` | `reflection.md:112-115`; step 3 "as its section says" | the offer is stated three times (E196; G2); the retro restates evidence's condition (G3) |

Six of the eight rows keep all four facts in one place, reachable from the row. The two that don't are the two parts
that 0.52.1 and 0.52.3 added or moved: the request reader and the lens offer. Each already carries an ISSUES entry
about one change editing two places.

## 3. `scripts/check.mjs`

### G19. Supported keeps

- **One file, two jobs (L17)**: keep.
  - E180 (the `moved` quote's rule) edits `refused` `:403`, `:407`, the comment `:291-299` and the printout
    `:477-480`. That is the same set of places whether the gate is a section or its own file, and the format rules
    are read in neither arrangement.
  - E185 edits `main` `:458-465`, which both modes share. A split would duplicate the argument parsing and the
    `--installed` check, unless a parser became a new exported seam.
  - The Claude adapter gets the gate for free through `main`'s injection (`check-skill.mjs:95`). A split would need
    a second injection.
  - So the split shows no benefit.
- **Two walks (L18)**: `walk` (`:167-181`) models what the model opens: it stays inside `bound` and lists only
  SKILL.md's directory links. `held` (`:184-199`) models what ships: it stays inside `installed` and lists
  directories at any page. The suite states the difference outright: "is not added to the walk" in
  `plugins/entrust/evals/skill-check.test.mjs:347`. Two rules that rightly differ: keep. See G12 for the one place
  where the difference costs.
- **`main`'s three injected parts and the adapter's twelve imports** (`check-skill.mjs:6`): the dependency points
  one way, from adapter to common, as AGENTS.md:62-64 and the portable rule (`AGENTS.md:65-68`) ask. Claude-specific
  install detection (`.claude-plugin/plugin.json`, `check-skill.mjs:33-36`) sits in the adapter. Keep.
- **Rule numbers (L19)**: the gaps are the price of stable ids. Tests cite them (`skill-check.test.mjs:85`
  `FAIL  11.`, `:468` `FAIL  12.` and `FAIL  2.`), as does `scripts/skills.test.mjs:9` ("rules 1 to 7"). Keep.
  Idea: one header line saying that 2, 4, 5 and 7 are the Claude adapter's.
- **Decisions apart from effects**: `preserved` returns `{lost, answered, problems}` and prints nothing. `main`'s
  `usage` exits are guards that return early. Both are fine, with the exceptions in G10, G11 and G15.

### G9. Candidate finding, check.mjs against `SKILL.md:40-41`. Level 3. Confidence medium

- `:299-300` gives the reason code spans are left out of `parts` (`:309`): "A code span is left out because a copy
  that contradicted its owner is answered with the owner's line, whose value differs".
- That rests on the printout's rule that a06e7ee removed: "A copy that contradicted the file that owns the fact
  takes the owning file's line: the owning file's value stands" (`git show a06e7ee`, check.mjs hunk at `:478`).
- `SKILL.md:41` now says the reverse: "Two places that disagree, each in any file, are a question for the user, never
  a merge". `:40`: "A value changes only on the user's words naming the new value."
- **Made to happen**: base line "Pass `--installed` to the gate when the skill sits in a plugin.", now "Pass
  `--plugin-root` ...". Answered `moved` with the new line, the gate exits 0, "1 answered". With no answer it is
  LOST, exit 1.
- So the gate, the command D8 makes the carrier, accepts a changed value. Only step 7's reader stands between that
  value and delivery.
- **Smallest fix, to decide**:
  - (a) drop code spans from the exclusion at `:309` and keep bold runs. A changed code value must then be `retired`
    with the user's words, and the gate carries `SKILL.md:40`. What is lost: nothing for a fact moved unchanged,
    since a copied quote carries its code words.
  - (b) keep the code and rewrite `:299-300`'s reason.
- I recommend (a). Unknown: whether a suite case depends on the exclusion (for the tests helper).

### G10. Candidate finding, L1 confirmed at level 3. Confidence high

- `:485` chooses the word on `lost.length`; `:487` chooses the exit on `lost.length || problems.length`.
- **Made to happen**: a dispositions file holding one malformed line and no lost line printed
  `BAD   .../d.md: line 1 is neither ...`, then `ok    ... 0 line(s) lost, 0 answered by a disposition`, and exited 1.
- One verdict, two owners, three lines apart. **Fix**: `const failed = lost.length || problems.length;` and use it
  for both.

### G11. Candidate finding, E185 holds at `:461` and `:465`, in both modes. Level 3. Confidence high

- `node check.mjs <plugin>/skills/missing --installed <plugin>` and the same with `--against <base>` each print
  `--installed does not contain .../missing` and exit 2.
- Three checks cover the named directory:
  - containment at `:461`, first;
  - existence at `:465`, `--against` only;
  - `SKILL.md` existence at `:493`, format mode only.
- **Walking E185, now**: read all three; edit `:458-462` and leave `:465` redundant.
- **In the target**: one existence check over `dirs` before `:458`, and `:465` goes.

### G12. Candidate finding, or a question about R38's scope. Level 3 on behaviour; confidence medium that it is a defect

- With `--installed`, rule 12 reads a linked shared page's links (`held`), while rule 8 does not (its pages are
  bounded by `bound`, the skill's folder, at `:210-213`).
- **Made to happen**: `<plugin>/references/shared.md` linked from the skill, holding `[a missing page](missing.md)`
  and `[a missing anchor](#nowhere)`. `check.mjs <skill> --installed <plugin>` exits 0, "8 of 8". The same two links
  in the skill's own `references/table.md` fail rule 8, exit 1.
- In the same fixture, a link from `shared.md` that leaves the plugin fails rule 12. So the same page's links are
  read by one link rule and not by the other.
- In this repository `scripts/skills.test.mjs` covers it, since there `bound` is the plugin. In another repository
  step 4's command is the only check.
- R38 gives `check.mjs` "every link and anchor". The header `:8` calls the gap intended, and is itself untrue for
  rule 12 (G13a).
- **Smallest fix, to decide**: rule 8 also reads `held(skill)`. The adapter's rules 5 and 7 take `pages` and would
  follow. Alternatively, the header and step 4 say that a shared page's own links are checked only where a suite
  reads the plugin.

### G13. Fixes in place: pages and comments that say other than the code (AGENTS.md:79)

- a. **`:7-8`** says "A link that leaves the folder must open; its file is not read further." Rule 12 reads it
  further (my fixture: `FAIL 12. ../../references/shared.md:5: ../../outside.md leaves the installed folders`).
  Also, `:499`'s "N file(s) read" counts rule 8's pages only: it printed "3 file(s) read" while four were read.
  Level 3.
- b. **`:22-25`** says "`rules`, `skillAt` and `LIMITS` are exported, so that a repository's own suite can import
  them". There are 13 exports (`grep ^export`). The Claude adapter imports 12 of them, `main` and nine reading
  helpers included (`check-skill.mjs:6`). A maintainer changing `links`' or `body`'s return shape is not told the
  adapter reads it. Level 1. **Fix**: name the adapter's imports.
- c. **`:17-20`** gives the Flags sentence (`AGENTS.md:73`) for `--against` and `--dispositions`, and none for
  `--installed` (L12). The sentence it lacks:
  - who sets it: the agent (`SKILL.md:109`);
  - why the default cannot decide: the host-neutral checker cannot know a host's install root, which Claude's
    adapter detects (`check-skill.mjs:33-36`);
  - what breaks without it: a link to a plugin-level page fails rule 12, and a line moved to one is listed lost.
    Level 3: my fixture's gate was LOST without it and ok with it.
- d. **`:270-272`** ("in the Markdown now under `dir`, and inside the folders beside it that hold a SKILL.md") and
  **`:378-379`** ("a loose Markdown file carries no line") leave out `shared` (`:387-388`). A loose page the skill
  links inside `installed` carries a line. Level 3: my fixture's gate returned 0 lost, and the suite's case at
  `skill-check.test.mjs:381` passes. **Fix**: "... and the pages they link inside the installed folder; an unlinked
  loose file carries none."
- e. **`:277-278`** says "the quality read is what catches it". The quality critic was removed in a06e7ee: the phrase
  dates from 4595405, and its role from `checks.md` and `critics.md` there. No agent of rnd reads a line the script
  did not list: the dispositions reader gets only the answered lines (step 7), and the fresh reader reads the text,
  not a diff. Level 1 and git; that nothing catches it is level 2 (L20). **Fix**: "nothing in rnd catches it", or
  drop the sentence.
- f. **`:291-292`** "within five lines from the one named" and **`:406`** "copy it from within five lines of that
  line" do not match **`:402`** `slice(answer.line - 1, answer.line + 4)`, which is the named line and the four after
  it. Level 3: with the quote standing at line 3, naming 3 or 2 holds; naming 4, 7 or 8 is refused, 4 with "copy it
  from within five lines of that line", though line 3 is one away (L3). **Smallest fix**: both texts say "at the
  named line or the four after it".
- g. **`:299-300`**: see G9.
- h. **`SKILL.md:116`** says "It lists each line of a Markdown file in `<base>` that stands nowhere in `<dir>` now".
  A line standing in a sibling skill or in a linked installed page is not listed. Level 3: the suite cases `:283`,
  `:326` and `:381`, and my fixture. **Fix**: "... that stands nowhere now in `<dir>`, a skill beside it, or a page
  they link inside the installed folder".

### G14. Merge: three blocks the adapter copies. Confidence medium; the burden is real but no recorded change shows it

- `room` (`check-skill.mjs:84-92` restates `check.mjs:434-440`'s name, description and body text verbatim), `field`
  (`:41-43` = `:214-218`) and the rule wrapper (`:78-80` = `:262-264`).
- **Walked change**: add a common limit to `LIMITS`, which `writing.md:54` says the check prints with what the skill
  uses.
  - Now: `check.mjs` LIMITS, its rule and `room`; `check-skill.mjs` `room` (step 4 runs Claude's check in place of
    the common one); and the number list in `skill-check.test.mjs:94`.
  - In the target: drop the adapter's `room` copy.
- **Fix**: export `room` and the wrapper, and have Claude's `describe` return the common `room` plus its own parts.

### G15. Candidate finding (dead guards). Level 2. Confidence medium

- `isBaseDir` (`:373`):
  - `before()` (`:412`) throws on a non-directory base, and `refused` runs only inside that loop, so `isBaseDir &&`
    at `:398` is always true there;
  - at `:377` it is false only on a call that throws at `:412`, after every file has been read.
- The second disjunct at `:398-399`, `(fs.existsSync(place) && contained(path.resolve(base), place))`, implies the
  first, because `contained`'s first test is lexical (`:39`). It adds nothing. A symlink into the copy is refused at
  `:400` anyway: `markdownUnder` lists no symlinked file.
- **Fix**: call `before(root, base)` first, then drop `isBaseDir` and the disjunct.

### G16. Idea (L22)

- Six forms of "is p under root" exist: `inside` `:36`, `contained` `:38-44`, `within` `:375`, `excluded`'s realpath
  form `:382-383`, rule 12's predicate `:260`, and `:398-399`. They differ on a missing path on purpose: `:260`
  leaves a missing in-folder path to rule 8.
- Naming `:260` `leaves(installed, dest)` would make that rule readable. `:238`'s anchor condition could be named
  too.
- `:194-195` re-checks `:193`'s predicates for each member, and its `member &&` is guarded already by `contained`
  at `:193`.
- `:258` destructures `reached` and does not use it.

### G17. Idea and a lead for necessity: `skillAt`'s five knobs (`:47-55`)

- `follows`, when given, also sets `heldFollows` (`:53`), and `heldFollows` cannot be injected. `skips` takes effect
  only at `:212`: in `held` it is redundant with the suite's `follows`, which already excludes agent files, and no
  SKILL.md at head links an agent file.
- To know whether rule N reads file X, a reader evaluates `:156-157`, `:168`, `:210-213` and `:193-195`.
- **Lead outside the object**: `scripts/skills.test.mjs:13-14` says "A plugin's README.md ... is checked as a link
  target and not followed". When a SKILL.md links it (`codex/SKILL.md:193`), `plugins/entrust/plugin/README.md` is
  in the suite's pages, and rules 7 and 8 read its links. Level 3, by a node snippet importing `skillAt` and
  `claudeRules`.

## 4. A page says what the code does: SKILL.md steps 4, 6 and 7

- **Step 4**: right as written: `check.mjs <skills>`, multiple directories, exit 0 on pass. Its one gap is G12's.
  `--installed` for step 6 sits in step 4 (`:109`) and step 6's command `:114` omits it (G23, idea: put
  `[--installed <plugin-root>]` in both command lines).
- **Step 6**: G13h. G10: "until it exits 0" holds, but the printed word can say `ok` when the exit is 1.
- **Step 7**: right on the inputs.
  - The row's condition, "the gate reports a disposition answered that no dispositions reader has read", is a count
    in the gate's output ("N answered by a disposition", `:486`), not a list. The session diffs the file. Idea.
  - **G22 (question, paper)**: `SKILL.md:117-118` allows a `retired` answer quoting "the item of the saved list of
    what goes that names the line's section or page". Step 7's question, "do the user's quoted words ask for that
    very line to go?", and the printout `:481-482`, "the user's own words ask for it to go", do not name that item.
    A list item names a section, so a reader can mark it `does not hold`.
  - **Smallest fix**: step 7's question admits the saved list's item, which `SKILL.md:117-118` owns. The printout
    keeps only the form. Confidence low-medium: no session has hit it.
- **Script header and comments**: G13a–g.

## 5. The target, in a page

Units and what each owns:

- **`SKILL.md`**: unchanged in shape.
  - The Agents table owns each agent's condition, start type and model, with the weight rule, plus "act on each mark
    as [what a mark makes you do](references/reflection.md#what-a-mark-makes-you-do) and its brief say".
  - Each step starts an agent only as "when X's row holds, start it as its brief says". Step 2's privacy line
    follows this too (G6).
  - No step restates a condition or a mark's consequence (G1, G8).
  - Step 6 says which Markdown carries a line (G13h).
- **`references/writing.md`**: unchanged.
- **`references/research.md`**: unchanged, except that the opening drops "across the marketplace" and the
  `protocol.md` example (L21). `plugins/entrust/evals/review/protocol.md:3` already links rnd's method, so the
  relation keeps its owner and the dependency points from the repository to the installed skill, as root D3 has it.
- **`references/reflection.md`**: each brief section owns what its agent reads and must not open.
  - "What a mark makes you do" owns the consequences for the request reader and the auditor (G1).
  - "Lenses" owns only what is lens-specific: the scorecard exclusion, the table, the return form and the merge
    (G2).
  - "A retro" owns only the retro's order and the instruction to read every row and list of "that use". It states no
    lens condition, no reading list and no scorecard part (G3, G4, G5).
- **`scripts/check.mjs`**: one file. Reading; the skill model (`bound`, `installed`); `walk` for rules 6 and 11;
  `held` for rule 12, the gate's carrying set and, to decide, rule 8 (G12); rules; preservation; the command line.
  - one verdict (G10) and one existence check (G11);
  - comments that say what the code does (G13);
  - G9 decided;
  - `room` and the rule wrapper exported for the adapter (G14);
  - dead guards gone (G15).

**Kept unchanged**: the route table, Terms, Facts, the Agents table's columns and rows, the steps' order and numbers,
the four pages and their headings, the lens table, the gate's algorithm (`collapse`, `stands`, `respelt`, `parts`,
`answers`), the two walks, `main`'s injection seam, the frontmatter reader and the rule numbers.

**Every requirement survives**: no requirement is removed, and no timing or no-input behaviour changes. G9(a) and
G12 tighten the gate and the link check toward what R43 and R38 state.

## 6. The coordinator's leads

| Lead | Verdict | Where |
|---|---|---|
| L9 | **question, or a supported keep** | `SKILL.md:50-52` fits the auditor both ways: "a fixed question against files" means ordinary, "a read of a whole text" means strongest. The table chose ordinary. No decision records it (D6 names no role). `plugins/entrust/research/2026-11-28-rnd-dense/returns/architecture-critic-reflection.md:76-78`, `:111-113` named the falsifying check: "A table returned empty where the record holds its material is the result that sends the auditor to the strongest model". Sonnet auditors returned findings in round 8 (`rnd-dense/rounds.md:15`, five findings; `returns/critic-of-direction-round12.md:123`, "Sonnet, as round 8"), in round 13 (`rounds.md:203`) and in 0.52.3's own reflection (91b2561's PR text, "Five findings"). I found no run with thin tables. Keep, and say the open check in the record |
| L15 | **confirmed** | G2 |
| L16 | **confirmed, with history** | G1. 91b2561 is the change that split the action |
| L17 | **refuted as a defect: keep one file** | G19, walked with E180 and E185 |
| L18 | **keep two walks**; the cost is the coverage gap of G12 and the knobs of G17 | G12, G17 |
| L19 | **keep (stable ids); idea for a header line** | G19 |
| L20 | **confirmed** | G13e |
| L21 | **confirmed** | `research.md:3-5` against `plugins/entrust/evals/review/protocol.md:3` ("This protocol specializes the repository's [research method](../../plugin/skills/rnd/references/research.md)"). The installed page names a repository-only path in a code span, which the format check never reads (`check.mjs:12`), so rule 12 is passed by form. **Fix**: "An experiment's own protocol adds details." and "The general method for research on skills." Confidence medium-high, level 1 |
| L22 | **ideas** | G16 |

## Corrections to the working record and to ISSUES.md

- Block 37, step 6, paraphrases the page: "строки Markdown из `<base>`, которых больше нет в `<dir>`". The code also
  counts sibling skills and linked installed pages as carrying (G13h). Suggested verdict: fix.
- Block 82, the header: "зачем экспортируются `rules`, `skillAt` и `LIMITS`". The code exports 13 names and the
  adapter imports 12 (G13b). Suggested verdict: fix.
- Block 112 (respelt): keep the code, but its comment `:277-278` is stale (G13e).
- Block 114 (start of `preserved`): fix (G15, G13d).
- Block 115 (`refused`): question → fix (G13f, G15).
- Block 117 (`room`): keep → merge with the adapter's copy (G14).
- Block 27 (step 2's first part): keep → fix (G6).
- Block 60 (`research.md:1-6`): keep → fix (L21).
- Blocks 39, 46, 47, 57: the fix verdicts stand, and the places are G1, G2, G3–G5.
- Blocks 119 and 120: fix stands (G11, G10).
- Block 108: fix stands (G13d–g, G9).
- **ISSUES.md**:
  - E180 holds, at shifted lines (`:291-293`, `:403`, `:407`). Its issue text says "the verifier's reading"; the
    agent is now the dispositions reader (`SKILL.md:58`).
  - E170's rnd half cites `rnd/references/critics.md:15`, a file a06e7ee removed. At 08ee1d4 only its orchestrate
    half stands.
  - E185, E196 and E197 hold at the lines they name. E185 is level 3, by my runs.

## Unit verdicts as I weigh them

- **Keep**: name, description and routes; Terms and Facts; Agents (L9 is a question); With no user; `writing.md`;
  the record and the privacy reader; the reading layer; the skill model and the walks (ideas G16, G17); the format
  rules.
- **Fix in place**:
  - steps 2, 6 and 8 (G6, G13h, G1);
  - `research.md` (L21);
  - reflection's reader, answers, auditor and marks (G1);
  - lenses (G2);
  - scorecard and retro (G3–G5);
  - the preservation list (G9, G13, G15);
  - the command line (G10, G11, G13a–c).
- **Merge**: the adapter's `room`, `field` and wrapper into the common file's exports (G14).
- **Remove**: nothing whole.
- **To decide**: G12 (rule 8 over `held`) and G22.

## What I ran, with exit status

All runs were from `/home/user/agent-skills`, with fixtures in `mktemp -d` = `/tmp/tmp.VFEqSOh11N`.

- `node scripts/skills.test.mjs`: exit 0, 12 of 12, 78 pages, 16 skills.
- `node plugins/entrust/evals/skill-check.test.mjs`: exit 0, all 24 passed.
- `node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --installed plugins/entrust/plugin`:
  exit 0, "8 of 8 rules passed, 4 file(s) read".
- Fixtures, through rnd's `check.mjs`:
  - a malformed disposition and nothing lost: `ok` and exit 1 (G10);
  - a missing directory with `--installed`, in both modes: exit 2, the wrong message (G11);
  - a quote at line 3, named as 3, 2, 4, 7 and 8: held, held, refused, refused, refused (G13f);
  - a shared page:
    - rule 12 read its link: exit 1;
    - the gate carried a line that stood only there: exit 0 with `--installed`, exit 1 without;
    - its broken link and anchor: exit 0; the same in the skill's own page: exit 1 (G12, G13a, G13c, G13d);
  - a code-span value changed, answered `moved`: exit 0; unanswered: exit 1 (G9).
- A `node --input-type=module` snippet importing `skillAt` and `claudeRules`: `plugins/entrust/plugin/README.md` is
  among the suite's pages for codex (G17).
- Read-only git: `log -S`, `show` 91b2561, a06e7ee and 4595405, `status`.
- **Outside the limits, once**: I wrote a 20-byte file `tdir` into the session scratchpad by mistake, then deleted it.
  No file of the repository changed (`git status` is clean). The fixture directory under `/tmp` remains.

## Scope examined, and what I did not reach

- **Examined**: all five files of the object, whole. `claude/scripts/check-skill.mjs`, `claude/references/external.md`
  §"Checking a Claude-target skill", `scripts/skills.test.mjs`, and the case titles and parts of
  `evals/skill-check.test.mjs`. Both DECISIONS.md; the ISSUES entries naming rnd; the changelog for 0.52.3; the
  records cited above.
- **Not reached**:
  - any session (none was run, by the limits);
  - the tests direction's question of which suite case would change under G9(a) or G12;
  - whether any recorded session met G3, G6 or G22 (each is paper);
  - E186's and E194's individual marks;
  - the Codex adapter (it has no check, so nothing to compare);
  - terse's `pages.test.mjs`;
  - the research records beyond those cited.
