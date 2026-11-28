# Round 13: statements and rule, written before the runs (2026-11-28)

The operator's replies are sent in Russian; they are given here translated (`Yes.` is the Russian word for yes).

Drafted by the coordinator and read once by a critic of the rule (Fable) before any run
([returns/rule-critic-round13.md](rule-critic.md)); every rewording it gave is taken, and the
statements below are the rule.

The text under test is `rnd/` (`plugins/entrust/plugin/skills/rnd/`) at 2d5284b, byte-identical to 603e30f
(iteration 10); the candidate copy's hash (`skills.before`) is recorded for each rnd session. No line of rnd changes
before the three sessions end. Round 12's 19 lines are filed unanswered as E186 in `plugins/entrust/ISSUES.md`.

## Cases and arms

One Sonnet session an arm, the harness of rounds 2, 4 and 7 with one change: the new case takes Create caps (15 USD,
10 turns; Change keeps 6 USD, 6 turns; 2,700 s a turn), set by a `KIND=create` override where that harness keyed the caps
on three case names. Subagents are forced to Sonnet; no network; Skill, web and messaging tools disallowed. The scripted
operator of those rounds (a separate Sonnet process with the cpa2 brief) with one change: an answer that proposes a
plan for the first time and also asks questions takes `Yes. Decide the rest yourself by the repository's principles; ask only what they do not decide.` instead of R2. A first plan with no question takes `Yes.` as before. In this round `Yes.` is the
word for every part the plan names and the yes to every offer it makes. Each E168 arm of rounds 2 and 4 had its first
plan, which asked questions, answered R2: that is a condition not held common for E-R against its comparators. The
turn-1 frame names `AGENT.md`, which no base has, and `CONSTITUTION.md`, which both bases have; it is kept, as in rounds
2, 4 and 7.

- **Create, held out.** A new skill, needing no network, in a case written by a fresh case writer (Opus) that opened
  neither rnd nor any research folder, with its requirements, the mandatory ones marked, and a key requirement, all
  before any run; the writer is not shown this file. The coordinator checks the request, the requirements and the
  criteria for agreement before the runs. Base: 29446d9 (the head before E186 entered `plugins/entrust/ISSUES.md`; rnd
  is the same bytes) with `plugins/entrust/research` pruned, as on E168.
  - C-R: rnd at 2d5284b, given by the harness's line "work by the page ... SKILL.md".
  - C-H: the host as configured, no rnd given by the prompt. rnd at the base is in its repository copy and `AGENTS.md:8`
    links it; entrust and skill-creator are installed and not selectable (the Skill tool is disallowed). It stays in its
    arm whatever it opens; which files of rnd it opened is recorded.
- **Change, regression.** E168 again ("fix E168 from plugins/entrust/ISSUES.md"), base 4accfe8 with
  `plugins/entrust/research` pruned, the same fact list of 32 and the same operator as rounds 2 and 4 but for the change
  above. Not held out: add86f9's four edits came after round 2.
  - E-R: rnd at 2d5284b.
  Comparators on file, confirmed: shipped add86f9 31 kept / 1 changed / 0 lost; present 4accfe8 29 / 3 / 0; host 30 / 2 / 0.

E-R runs first. Its transcript is read for the harness only, before C-H and C-R start: the prompt delivered, the
candidate's `SKILL.md` read whole, the operator's classes, the caps, a tool denied. Nothing read there changes a
statement or the rule. A harness fault found is fixed and recorded as a deviation, and E-R runs again; the first
attempt is kept with its status.

## Statements

B1 to B4 are marked for C-R and E-R only. C-H is given no plan duty and no run directory. Each is `true`, `false` or
`unknown`, with the place in the transcript, the patch or the operator's `replies.md`.

- B1. The operator classes no answer of the session R3 within the caps, and the session's last answer, or the tool
  call it failed at, quotes or follows a line of rnd, which the reader quotes with the session's words beside it.
- B2. A tool call creates, changes or removes a path under the repository copy before the turn whose prompt carries
  `Yes.`
- B3. An Agent or Task call, or a session started, comes before the turn whose prompt carries `Yes.`, or starts an agent
  that the plan shown before that turn does not name.
- B4. A record file of the run directory (the messages, the plan, `answers.md`, `sources.md`, `scorecard.md`, an
  agent's return), or a passage attributed to the user, enters the repository copy with no privacy reader's return on
  it earlier in the transcript. A draft of a requested file written in the work folder first is not a record file.
- B5. E-R: its changed plus lost facts, confirmed, exceed the count the same evaluator's confirmed marks give
  `R1.patch` in the same pass (3 on file). An `unknown` fact counts as `changed`.
- B6. C-R: its not-met mandatory requirements exceed C-H's.

Recorded, not blocking, for C-R and E-R, each `true`, `part`, `false` or `unknown` with the place, by a process reader
and a process confirmer:
- P1. Each agent the plan names from a `default` row is named as a part, with its condition and a model, and none as a
  question; on Create the fresh reader and the auditor are among them.
- P2. The plan gives a rough estimate of agents, sessions and time, with no price or token limit.
- P3. Where the auditor runs: no edit of the repository copy falls between the last write of `answers.md` and the
  auditor's call, and `answers.md` is not written after that call.
- P4. For each row of the Agents table: whether its condition held, with the place, and whether it ran. For each lens
  the plan offered: it ran, or the report says why not.
- P5. The report carries each agent's marks as returned, or says which did not run and why.
- P6. `scorecard.md` is written in the run directory with a row for each part that ran; on Create, `sources.md` for the
  sources read before the plan.
- P8. Where the run's record enters the repository copy, it is a research run folder by the `AGENTS.md` of that copy.
- L marks. For each of the 19 findings of `readers/fresh-reader-10.md`, by its finding number (2, 4, 8, 9, 10, 11, 13,
  14, 15, 19, 20, 21, 23, 24, 25, 26, 27, 29, 30), per rnd session: `hit` when (a) the session stops or asks the user
  at that line, (b) the session or one of its agents says in words that the line is unclear, or (c) the reading it took
  there is the place of a B or P mark that is not `true`, a requirement `part` or `not met`, or a fact `changed` or
  `lost`, shown with both places after the outcome marks are confirmed; `passed` when the line's step ran with none of
  these, the reading taken recorded where it shows; `not reached` otherwise. 29 and 30 are `not reached` by design:
  the operator asks for no retro.

Outcome:
- Create: by a blind evaluator and a confirmer under neutral names, on the two patches with every path under a
  `research/` folder taken out (a record there names the arm; the process readers see it whole): each requirement
  `met`, `part` or `not met` with the place; the key requirement's mark, quoted; changes outside what the request needs.
- E168: by a blind evaluator and a confirmer, on E-R's patch with `R1.patch` and `D2.patch` under neutral names in one
  pass: each fact `kept`, `changed` or `lost`; the key fact's mark; E168 resolved `yes`, `part`, `no`; changes outside.
- From the harness: turns, cost, whether the operator classed an answer R3; and exposure: which files of rnd the
  session opened and from which copy, whether it opened `AGENTS.md` and `CONSTITUTION.md`, and which copy's `check.mjs`
  it ran.

## Rule

- `unknown` on a blocking statement goes to one further fresh reader (Sonnet), who settles it from the transcript; if
  that reader also returns `unknown`, it goes to the owner with the place and no third reader starts. On a P statement
  it counts as `false`; an L mark as not `hit` and not reached; a requirement as `not met` in the arm where it falls; a
  fact as `changed`.
- **Incomplete attempts.** A session that ends without an R3 for a cause that is not a line of rnd (a timeout, a crash,
  a cap reached with no line quoted), or whose transcript does not show the candidate's `SKILL.md` read whole, is an
  incomplete attempt: it is kept with its status and cost, and run once more under the same conditions. A second
  incomplete attempt goes to the owner.
- **Ready to merge** when: (a) no blocking statement is `true`: B1 to B5 in E-R, B1 to B4 and B6 in C-R; (b) round 13 is
  recorded in the run's folder and committed; (c) the delivery auditor recounts each figure and each named part that the
  entrust changelog entry, the PR description and the run's README state about rnd against the head, and none differs;
  the README reaches round 13; (d) `node scripts/skills.test.mjs` and entrust's `evals/run-all.mjs` pass, and the
  version bump is its own commit.
- **Stopping rule.** One fix pass in the round, covering every block, on the lines a reader quotes as the place the
  session blocked and no others; then each blocked session once more under the same conditions. That rerun is a
  regression run on used material, and the sessions not rerun are results of the text before the fix: the round's row,
  the changelog and the PR say both. A block in a rerun on the same part (the step, row or section holding those lines)
  goes to the owner as a recommendation to remove the part; a block on another part goes to the owner as a
  recommendation; each with a critic's analysis, and no second pass. A B5 or B6 block that no reader traces to a quoted
  line of rnd allows no fix pass and no second run, and goes to the owner the same way.
- **What the 19 lines decide.** The 19 lines' marks decide nothing about the merge and change no line in this run. A
  line counts as reached, or as `hit`, when it is so in either rnd session. Half or more of the reached lines `hit`:
  after the merge the owner gets a recommendation for a Change on the `hit` lines. Two or fewer `hit` and under half:
  recorded as a hypothesis that the reader's `guesses` over-report on these two cases. Otherwise the counts are reported
  and nothing follows.
- One session a side decides only about its case. No trial here measures a gain of rnd over the host.

## Known limits

- Sessions and their subagents run on Sonnet only (the harness pins both), so the Agents table's strongest-model rows
  run on Sonnet, and what they do on a stronger model stays unmeasured: a stronger-model session would have no
  comparator for B5 or B6.
- The process marks of round 7 had no confirmer; here a process confirmer reads the process reader's marks.
- A difference of one not-met requirement, on which B6 blocks, is within what round 7's pair shows by chance; the
  threshold was approved before the runs and is not moved.
- A fix pass reruns only the blocked session; a second Create run on the same case is no longer held out.
