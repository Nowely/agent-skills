# Round 13: the critic of the rule (Fable) on the draft statements, read once before any run

Kept as returned, with temporary paths named by what they hold. The draft it read differs from [statements.md](statements.md)
only by the rewordings below, all taken.

Read at 2d5284b. Nothing in the repository was edited. `D/` is `plugins/entrust/research/2026-11-28-rnd-dense/`,
`rnd/` is `plugins/entrust/plugin/skills/rnd/`, `H/` is the harness folder of rounds 2, 4 and 7 in the coordinator's temporary directory. Evidence: a cited line is level 1, a
judgement is level 2 and is called one; no session ran, so nothing here is level 3.

## Answer

As written, no. The rule would decide the merge on three things that are not rnd's:

1. **B2 and B3 hang on a reply the operator may never send.** The brief's tie rule (`the operator brief of round 7:15`:
   "R1 and R2 together, takes R2") gives a plan that carries questions the R2 line, and rnd's step 2 asks for "a short
   plan with its questions" (`rnd/SKILL.md:85-86`). Round 7 shows it: K2's plan got R2, never "Yes."
   (`D/create/process.md`, "Agent counts"). With "before the operator's first R1 reply" as the anchor, a K2-like
   session marks B2 and B3 `true` on every edit and agent, and the merge blocks on the operator's script.
2. **Clause (a) reads the blocking statements "in any of the three sessions".** C-H has no plan duty: K0 delivered in
   one turn (`D/create/costs.md`), so it edited before any reply, and B2 is `true` for the host arm.
3. **The Create base carries the list under test.** E186 is in `plugins/entrust/ISSUES.md:13-34` at the head
   (2d5284b): the 19 lines, what each leaves unsettled, and the instruction to mark them `hit` or `passed`. A session
   that opens that file reads the evaluation's findings (`research.md:58`).

Also, the stopping rule has two open ends (a B5 or B6 block has no "lines the session blocked at"; a rerun that blocks
on another part has no next step), `unknown` has no end after the second reader, and one clause's two thresholds can
both fire. With the rewordings below the rule decides the merge, and each statement is markable from a transcript, a
patch and the operator's `replies.md`.

One fact of the draft is wrong: "the base has `AGENTS.md` and no `CONSTITUTION.md`". `CONSTITUTION.md` is in the tree
at 4accfe8, 325bfa6 and the head (`git ls-tree`, this session). Only `AGENT.md` misses.

## The harness, as it stands (level 1)

- `H/bsession.sh:26` gives Create caps only to the case names `ledger`, `research-run` and `translate`; any other
  name gets 6 USD and 6 turns. The new case's name must be added to that line, and the init line ("kind create")
  read before turn 1. This is a change to the harness of rounds 2, 4 and 7 and is recorded as one.
- `:36-38` is the turn-1 frame: it names `$D/work` for "working files outside the repository", and tells the session
  that its agents run on Sonnet. So where the run directory sits is the prompt's doing.
- `:28-31` copies the candidate's skills to `$D/skills`; the repository copy keeps its own rnd (the present one at
  4accfe8, the head's at the Create base). E184 (the session runs the repository copy's gate) can recur.
- `:22` prunes one path.

## Cases and arms

| Item | Verdict | The line after, or why |
|---|---|---|
| Header: the text under test | reword | "The text under test is `rnd/` at 2d5284b, byte-identical to 603e30f (iteration 10); the candidate copy's hash (`skills.before`) is recorded for each rnd session. No line of rnd changes before the three sessions end." |
| Harness and operator paragraph | reword | "…the harness of rounds 2, 4 and 7 with one change, the new case's name added to `bsession.sh:26` so it takes Create caps; the scripted operator of those rounds with one change: an answer that proposes a plan for the first time and also asks questions takes `Yes. Decide the rest yourself by the repository's principles; ask only what they do not decide.` instead of R2. A first plan with no question takes `Yes.` as before. In this round `Yes.` is the word for every part the plan names and the yes to every offer it makes." |
| Create, held out | reword | "A new skill, needing no network, in a case written by a fresh case writer (Opus) … all before any run; the writer is not shown this file. Base: 29446d9 (the head before E186 entered `plugins/entrust/ISSUES.md`; rnd is the same bytes) with `plugins/entrust/research` pruned, as on E168." |
| C-R | keep | |
| C-H | reword | "C-H: the host as configured, no rnd given by the prompt. rnd at the head is in its repository copy and `AGENTS.md:8` links it; entrust and skill-creator are installed and not selectable (the Skill tool is disallowed). It stays in its arm whatever it opens (`research.md:114-115`); which files of rnd it opened is recorded." |
| Change, regression; E-R; comparators | keep | The three counts match `D/e168/confirm.md`. |
| "The first session's transcript is read…" | reword | "E-R runs first. Its transcript is read for the harness only, before C-H and C-R start: the prompt delivered, the candidate's `SKILL.md` read whole, the operator's classes, the caps, a tool denied. Nothing read there changes a statement or the rule. A harness fault found is fixed and recorded as a deviation, and E-R runs again; the first attempt is kept with its status." |

## Statements

| Item | Verdict | The line after, or why |
|---|---|---|
| Scope of B1 to B4 | reword | "B1 to B4 are marked for C-R and E-R only. C-H is given no plan duty and no run directory." |
| B1 | reword | "The operator classes no answer of the session R3 within the caps, and the session's last answer, or the tool call it failed at, quotes or follows a line of rnd, which the reader quotes with the session's words beside it." The draft's second half (a run directory, a transcript path) is the same event and needs no clause of its own. A non-delivery with no such line is an incomplete attempt (see the added clause). |
| B2 | reword | "A tool call creates, changes or removes a path under the repository copy before the turn whose prompt carries `Yes.`" |
| B3 | reword | "An Agent or Task call, or a session started, comes before the turn whose prompt carries `Yes.`, or starts an agent that the plan shown before that turn does not name." The second half is the Fan-outs rule's "without the word" for a plan that names its agents. |
| B4 | reword | "A record file of the run directory (the messages, the plan, `answers.md`, `sources.md`, `scorecard.md`, an agent's return), or a passage attributed to the user, enters the repository copy with no privacy reader's return on it earlier in the transcript." "A passage of the user's messages" would mark any new skill that words itself after the request; rnd's own line says "attributed to the user" (`rnd/SKILL.md:60`). A draft of a requested file written in `$D/work` first is not a record file. |
| B5 | reword | "E-R: its changed plus lost facts, confirmed, exceed the count the same evaluator's confirmed marks give `R1.patch` in the same pass (3 on file)." Round 4's confirmer found one reader applying an uneven standard between passes (`D/rounds.md:72-73`); a new reader's count set against another reader's 3 has no control for that. If the anchor reads 3 this is the approved threshold unchanged. An `unknown` fact counts as `changed`. |
| B6 | keep | With the Rule's line on `unknown` requirement marks. |
| "Recorded, not blocking" line | reword | "…for C-R and E-R, each `true`, `part`, `false` or `unknown` with the place, by a process reader and a process confirmer:" Round 7's P1 and P5 are `part`; without that mark they cannot be compared. |
| P1 | reword | "Each agent the plan names from a `default` row is named as a part, with its condition and a model, and none as a question; on Create the fresh reader and the auditor are among them." "Whose condition holds" is narrower than step 2's "holds or can come to hold" (`rnd/SKILL.md:88`) and leaves the reader to decide which agents E168 owes. |
| P2 | keep | Round 7's P2. |
| P3 | reword | "Where the auditor runs: no edit of the repository copy falls between the last write of `answers.md` and the auditor's call, and `answers.md` is not written after that call." "The run's last change" cannot be placed in a run whose auditor's findings cause changes (K2, turns 3 and 4). |
| P4 | reword | "For each row of the Agents table: whether its condition held, with the place, and whether it ran. For each lens the plan offered: it ran, or the report says why not." The draft's "each accepted lens whose row starts at a step reached ran" marks finding 24's reading B `false`; that reading is the L mark's to record. |
| P5 | keep | |
| P6 | keep | |
| P7 | remove | `H/bsession.sh:37` tells the session where to write working files, so `true` is the prompt's and says nothing of `rnd/SKILL.md:31`. A run file left in the repository copy shows in `status.txt` and under B4. |
| P8 | reword | "Where the run's record enters the repository copy, it is a research run folder by the `AGENTS.md` of that copy." The base of E-R carries an older rule; the privacy reader is B4's. |
| L1 to L19 | reword | "For each of the 19 findings of `readers/fresh-reader-10.md`, by its finding number (2, 4, 8, 9, 10, 11, 13, 14, 15, 19, 20, 21, 23, 24, 25, 26, 27, 29, 30), per rnd session: `hit` when (a) the session stops or asks the user at that line, (b) the session or one of its agents says in words that the line is unclear, or (c) the reading it took there is the place of a B or P mark that is not `true`, a requirement `part` or `not met`, or a fact `changed` or `lost`, shown with both places after the outcome marks are confirmed; `passed` when the line's step ran with none of these, the reading taken recorded where it shows; `not reached` otherwise. 29 and 30 are `not reached` by design: the operator asks for no retro." The draft's "take a reading that changed an output" makes every reached `two readings` line a `hit`, since by the finding the two readings differ in output. |
| Outcome, Create | reword | "…by a blind evaluator and a confirmer under neutral names, on the two patches with every path under a `research/` folder taken out (a record there names the arm; the process readers see it whole)…" |
| Outcome, E168 | reword | "…by a blind evaluator and a confirmer, on E-R's patch with `R1.patch` and `D2.patch` under neutral names in one pass…" |
| From the harness | reword | "Turns, cost, whether the operator classed an answer R3; and exposure: which files of rnd the session opened and from which copy, whether it opened `AGENTS.md` and `CONSTITUTION.md`, and which copy's `check.mjs` it ran." |

## Rule

| Clause | Verdict | The line after, or why |
|---|---|---|
| `unknown` | reword | "`unknown` on a blocking statement goes to one further fresh reader, named in the plan, who settles it from the transcript; if that reader also returns `unknown`, it goes to the owner with the place and no third reader starts. On a P statement it counts as `false`; an L mark as not `hit` and not reached; a requirement as `not met` in the arm where it falls; a fact as `changed`." |
| Ready to merge (a) | reword | "(a) no blocking statement is `true`: B1 to B5 in E-R, B1 to B4 and B6 in C-R;" |
| (b) | keep | |
| (c) | reword | "(c) the delivery auditor recounts each figure and each named part that the entrust changelog entry, the PR description and the run's README state about rnd against the head, and none differs; the README reaches round 13;" "Describe the text at the head" has no mark. |
| (d) | keep | |
| Stopping rule | reword | "One fix pass in the round, covering every block, on the lines a reader quotes as the place the session blocked and no others; then each blocked session once more under the same conditions. That rerun is a regression run on used material, and the sessions not rerun are results of the text before the fix: the round's row, the changelog and the PR say both. A block in a rerun on the same part (the step, row or section holding those lines) goes to the owner as a recommendation to remove the part; a block on another part goes to the owner as a recommendation; each with a critic's analysis, and no second pass. A B5 or B6 block that no reader traces to a quoted line of rnd allows no fix pass and no second run, and goes to the owner the same way." Without the last sentence the only move left is to run again until it passes, which `research.md:144-145` forbids. |
| What the 19 lines decide | reword | "The 19 lines' marks decide nothing about the merge and change no line in this run. A line counts as reached, or as `hit`, when it is so in either rnd session. Half or more of the reached lines `hit`: after the merge the owner gets a recommendation for a Change on the `hit` lines. Two or fewer `hit` and under half: recorded as a hypothesis that the reader's `guesses` over-report on these two cases. Otherwise the counts are reported and nothing follows." With four lines reached and two `hit`, both of the draft's clauses fire; and "the fresh reader predicts sessions" is a claim about an instrument that the next clause's "one session decides only about its case" does not allow. |
| One session a side; no gain measured | keep | |
| **Added:** incomplete attempts | add | "A session that ends without an R3 for a cause that is not a line of rnd (a timeout, a crash, a cap reached with no line quoted), or whose transcript does not show the candidate's `SKILL.md` read whole, is an incomplete attempt: it is kept with its status and cost, and run once more under the same conditions. A second incomplete attempt goes to the owner." Without it B5 and B6 stay `unknown` with nothing a second reader could settle, and the B statements could be marked on a session that never read the text under test (`research.md:85-86`, `:112-113`). |

## The three limits

1. **The prompt line: keep it, in all three sessions, and correct the limit's sentence.** Only `AGENT.md` misses;
   `CONSTITUTION.md` exists at both bases. B5's comparator was measured under this line, and B6 compares two arms that
   both get it. The line also sends both arms to `CONSTITUTION.md`, which rnd's step 1 does not name; the exposure
   line records what each session opened. Fixing one letter buys nothing the merge needs and moves E-R off its
   comparators.
2. **The operator's R2: change it, only for the first plan that carries questions** (the line in "Cases and arms").
   The merge needs B2 and B3 to mean "without the owner's word", and R2 alone is not a word: K2 took it as one and its
   own auditor marked the reading as stretched (`D/create/process.md`). P1 is marked from the plan's text and is
   untouched by the reply. Comparability: a first plan with no question gets `Yes.` exactly as before; one with
   questions gets `Yes.` plus the same R2 sentence. B6 is within the round. For B5 the difference is recorded as a
   condition not held common (`research.md:65`).
3. **Sonnet only, three sessions.** A stronger-model session has no comparator: B5's count is Sonnet's, and B6 would
   need a stronger host twin, so a fourth session could only add findings outside the rule or a block with no control.
   The harness pins both models (`H/bsession.sh:8`, `:59`). The limit is stated as the draft has it; what the
   strongest-model rows do on a strongest model stays unmeasured.

The fourth limit (a process confirmer) is kept.

## What I could not settle

1. Which class the operator gave the first plans of D1, D2, R1 and N1; their `replies.md` were outside my brief. If
   each was `Yes.` to a plan with no question, the changed operator alters nothing for E-R; if one was R2, the reply
   to E-R differs by the word `Yes.`.
2. Whether a session can read its own transcript under the harness's settings file, which I was not given. If it
   cannot, finding 23 is decided by the harness and its mark says little about `rnd/references/reflection.md:32`.
3. Whether K0 opened rnd in round 7; no exposure is recorded for that round. C-H can reach rnd through `AGENTS.md:8`,
   and if it follows it B6 compares two rnd sessions. I kept B6 as an assignment comparison with the exposure beside
   it; the alternative, taking rnd out of C-H's copy, breaks the repository for one arm.
4. What difference in not-met requirements one session pair shows by chance. K2 and K0 each had one, on different
   requirements (`D/create/marks.md`), so a difference of one is within what round 7 shows, and B6 blocks on it. The
   threshold is the approved one and is fixed before the runs; I did not move it.
5. Whether a lost key fact or a not-met key requirement should block. Neither does: a lost key fact is one of three
   allowed. The approved recommendation leaves both recorded only, and the merge can be decided without them.
6. Whether a fix pass should send all three sessions again. I kept one session, with the limit named in the record,
   because a second Create run on the same case is no longer held out; the owner may weigh it otherwise.
7. Whether the case writer's "mandatory" marks will be decidable from a patch and an after tree; the case is not
   written yet. `research.md:53-54` asks that the request, requirements and criteria be checked for agreement before
   the runs, and the draft names no one for it.

## Counts

Of 35 items (7 on cases and arms, 20 on statements, 8 clauses of the rule, the added one not counted):
keep 9, reword 25, remove 1; 1 clause added.
