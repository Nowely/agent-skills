# Improvement plan v2 for `orchestrate` and the records around it, with the verifiers' corrections

This is the plan of the 2026-12-03 coordinator-efficiency run as its architect wrote it, with the corrections two
verifiers found applied in place and marked `[corrected]` or `[not proven]`. Nothing else is changed: the items,
options and recommendations stand as written, so the motivation can be read. What became of each item and why is in
[decisions.md](decisions.md); the study behind it is [README.md](README.md).

Corrections applied (verifier part A: repository text and history; part B: measured claims). A claim not found
false but not reproducible is marked `[not proven]`.

| Plan claim | Verdict | Corrected to |
|---|---|---|
| Release dates "2026-11-22" for 0.46.0 to 0.47.0 | refuted in part | 0.46.0 on 11-22, 0.47.0 on 11-23 |
| 42 of 124 coordinator calls wrote the card | refuted (wording) | 33 wrote it; 9 only read or counted it |
| "29 of 31 tool-using turns" | not proven | about a third of roughly 100 tool-using turns |
| Which default wins is said only on the Claude models page | refuted in part | both models pages say it, neither skill does |
| The Fable coordinator's share of a run, given as a range of 4 to 6 per cent | refuted | the README says at most about 5% |
| "Eleven places" in item K | slip | the table has twelve rows |
| One worker had six continuations | refuted | five (another four) |
| The cache-write multiple over a read, given as 12.5 | refuted | 25 times on Sonnet, 50 on Fable |
| The observed cache lifetime contradicts the one-hour label | refuted | every subagent cache write is labelled five minutes; no contradiction |
| The cache finding rests on eight continuations | not proven | 18 continuations (5 cold full, 3 cold in part, 10 warm) |
| `AGENTS.md` files simplified "a week" before the plan | refuted | two days before the plan |
| Subagents read `AGENTS.md` (cited adapter lines) | not proven by the cite | the lines name CLAUDE.md; holds on this host by observation |
| "update cadence (D14)" | refuted | D14 is about fewer decisions reaching the owner |
| Item F removes about half of the card calls | not proven | dropped; only the coordinator writes the card |
| 846 of 848 broken links; 12 files with home paths | not re-derived | audit figures; a later grep found placeholders only |

Everything else the verifiers checked held (about 100 repository claims, about 85 confirmed; 22 measured claims, 16
confirmed). The plan's own counts that no second agent re-ran are labelled so in its section 7.


Scope: every point of the owner's second request, the two earlier added tasks, and the ten proposals of the first
answer. Nothing here is implemented. Paths are relative to `plugins/entrust/` unless they start with `/` or name
the root; `S:` is `plugin/skills/`. Sessions are labelled A to K as in the run's README. Line numbers are at HEAD
`57be7c5` (entrust 0.55.1).

## 0. The plan in one screen

The research measured cost well and quality not at all, and most of the ten proposals put one more sentence or one
more coordinator-side check where the behaviour happens somewhere else. This plan changes that in four ways:

1. **One measuring tool first** (item R): `prepare-feedback process` grows a context layer and four audits (tiers,
   contract, returns, card). Everything else in the plan is checked with it, and the Fable trial cannot be read
   without it.
2. **Files carry the run, the chat does not** (items C, F, B): a structured `card.md` made and checked by a script;
   every agent's return written to a file by the agent itself, with a short hand-back; briefs as files with a
   mechanical check. This answers "index of materials, progress, completion criteria, surviving a compaction" and
   removes the largest avoidable context item (agent returns) at its source.
3. **Tiers kept apart by vocabulary, by a gap closed in the Claude adapter (forks), and by an audit** (item T), not
   by a new launch gate: under the loaded skill 67 of 67 launches carried a model, so a gate has no failure to fix yet.
4. **The coordinator's model decided by a staged trial** (item M): a cheap plan-only probe, a replay of frozen
   decision points, then instrumented real use. No synthetic full-run pairs.

5. **Two rules that are tables, not habits**: when to continue an agent's thread and when to start fresh (item K,
   with the thread's size and pause shown by the card), and which launches need the owner's word (item A: the
   team agreed once, by class and ceiling).

Phases are in section 5, the owner's decisions in section 6.

## 1. What earlier runs already settled (so this plan does not redo it)

| Earlier finding | Status now | Source |
|---|---|---|
| The coordinator's own output is the largest context item; page size is not a lever | Holds: 0.27 to 0.40 of token-calls here, 45.5% pooled in September | `research/2026-09-17-orchestration-practices/README.md` (M1 row); `research/2026-12-03-coordinator-efficiency/README.md:37` |
| Agent returns are a negligible share of coordinator context (0.6% pooled) | **Contradicted for a run under the 0.46+ contract**: 0.39 of added context in A, 0.35 in this run. The contract moved shell output into returns | same M1 row; README:39, :50-51 |
| Open one assembled brief and resolve its addresses by a command before a fan-out (shortlist 7, "mechanism") | Half adopted: the sentence is in `S:orchestrate/SKILL.md:121`; the command never was. Item B finishes it | 09-17 README, shortlist row 7 |
| A plan states expected tokens per tier and a run cap (shortlist 9) | Rejected later by the owner: D5 (`DECISIONS.md:62`), no price and no token limit | — |
| A schema failure on a return is re-asked once (shortlist 12) | In the skill: `SKILL.md:145` | — |
| A middle coordinator (foreman) keeps worker cards out of the timeline | In the skill (`references/foreman.md`); none of 11 sessions used one, cost unknown | `research/2026-09-26-coordinator-practices/README.md`; run report `answers.md` (c) |
| The verbatim user's words go down to workers (vendor rule) | In the skill for briefs (`SKILL.md:43-45`); **not for the card file** (item C) | 09-26 README |
| A note handed to a session after a compaction does not carry behaviour | Owner decision D10 (`DECISIONS.md:128`). Item C keeps to it: the card holds facts the coordinator wrote, and the behaviour is carried by a script | — |
| A session is not replaced and does not compact early | Root D5 (`/DECISIONS.md:65`). The trial in item M uses no forced new session mid-task | — |
| Reading earlier runs' asks at the plan, as a line in rnd | Rejected: D13 (`DECISIONS.md:159`), "a second owner of what the ledger holds, and another user of rnd has no earlier runs". Item U therefore puts the pointer in this repository's `AGENTS.md`, not in rnd | — |
| Capacity weights by tier, "more cheap agents", a persistent counterpart | Untested then, untested now; this plan does not touch them | 09-17 README, themes (b) to (d) |

## 2. What I checked myself (new evidence)

**2.1 Why a card appeared in every message.** An earlier-session report of a card in every message came from a Codex
coordinator, a reader that takes each sentence at its word; it was not seen in this run. Read that way, the history of the lines
(`git log -p` on the page and `references/plan.md`) gives one direct cause, now removed, and three weaker ones that
remain.

- **Direct cause, removed.** entrust 0.46.0 to 0.47.0 (0.46.0 released 2026-11-22; 0.47.0 on 2026-11-23; replaced 2026-11-24) [corrected: the plan gave 0.46.0's date for both] said in step 3:
  "At approval write the card to `card.md`, then append each decision with its reason. Name that path in every phase
  report except the final answer" (added by commit `4770603`, removed by `db2e6ca`; `CHANGELOG.md:846`: "phase
  reports no longer repeat its path"). The page never defined "phase report", and step 6 says "At each phase, tell
  the user what is verified, pending and blocked" (`SKILL.md:57-58`, the same words then). A literal reader has no
  way to tell a phase report from any other message to the user, so every message that is not the final answer names
  the card. That is the reported behaviour exactly. Before 0.46.0 the page had no `card.md` at all (the card was
  only shown: "Show the card plan.md defines", step 3 of the previous page), so the window is those versions, or a
  session that kept that page after it (a page re-attached after a compaction, an install not updated).
- **Still present, weaker.** (1) `SKILL.md:35-36`: "show the card ... naming `<scope>/card.md` in it as a short link
  labelled `card.md`", and `references/plan.md:41-42`: "put the card link with temporary writes". Both mean the card
  shown for approval; neither says "once", and plan.md's own index says the card section is read "for every plan"
  (`plan.md:5`), so a literal reader that treats an amended or restated plan as a plan shows the card and its link
  again. (2) `SKILL.md:37-38`: anything "outside the approved card needs a new decision", with no word on how the
  change is shown, so the whole card is the natural form. (3) "At each phase" is still undefined (`SKILL.md:57`).
  (4) In any host, `SKILL.md:39` "append each decision with its reason" produces a visible tool call per decision:
  in this run 33 of the coordinator's 124 tool calls wrote to `card.md` (27%; 42 calls named the file, and 9 of them only read or counted it) [corrected]. The earlier figure of "29 of 31 tool-using turns" is **not proven**: no turn definition reproduces it, and by message the writes are about a third of roughly 100 tool-using turns [marked]. Meanwhile
  its text named the file in 3 of 83 text blocks (counted from the local transcript by script, exit 0). This is
  the same effect in a milder form.
- The Codex adapter pages add nothing of their own: `S:codex/references/orchestration.md:29` only says "Build the
  card from those rows before presenting it".

So the cause behind the earlier report is gone from HEAD, and what is left is that no line says when the card is shown. Item C
fixes that with a rule of three moments and a check.

**2.2 What a worker's model is when a launch names none.**

| Route | Rule when the launch names no model | Where | Hazard with a top-tier coordinator |
|---|---|---|---|
| Claude Code, native Agent call | "Untagged, a subagent inherits the session's model" | `S:claude/SKILL.md:33-34` | an untagged launch runs on Fable; the only guard is the sentence "Tag every Agent call" |
| Claude Code, `fork` subagent | **not mentioned in any page** (grep: no `fork` in the claude adapter or orchestrate pages except a no-history note, `references/plan.md:160`) | — | a fork runs on the session's model. In session I, 8 untagged launches were forks on the coordinator's model doing executor work (recording results, drafting release notes, preparing a release package) |
| Claude Code, typed helper agents (web fetch, guide) | pin their own small model | observed: 5 untagged launches served by Haiku | none |
| Claude Code, `entrust:relay` | pins Haiku in its definition | `plugin/agents/relay.md:4`; `S:claude/references/models.md:13` | none |
| External Claude (`claude -p`) | "absent: the plan row's, else the user's default" | `S:claude/references/external.md:21` | without a registered plan, the user's default may be the top tier |
| External, shared rule | "the plan row's model; without a plan, the CLI's default" | `S:orchestrate/references/external.md:51` | same |
| External Codex | under orchestrate "Every Codex agent carries a `MODEL:` line ... never the external CLI's config default"; a registered plan refuses a mismatch at `--new` | `S:codex/references/orchestration.md:53-56`; `S:codex/SKILL.md:114-115` | covered when a plan is registered; an all-native plan registers nothing (`orchestration.md:31`) |
| OpenCode | `MODEL: inherit` runs the configured default, allowed only when the user named no family | `S:opencode/SKILL.md:70-72`; ISSUES E215 | the default is whatever the configuration names |
| Native Codex subagent | "the active runtime supplies native model choices"; no page states the default | `S:codex/SKILL.md:25-26` | **unknown**: not stated, not probed |

Counts from the 11 measured sessions (`sessions/*/metrics.json`, item 7, by script): 297 launches; 13 untagged
(8 forks on the coordinator's model, 5 typed helpers on Haiku); 62 tagged Fable, by inferred role: critic 25, fresh
reader 12, reviewer 11, verifier 2, unknown 12, **none identified as a worker or a shell role** (roles are inferred
from descriptions, so "none" is as good as that inference). Under the loaded skill (A and this run) 67 of 67
launches carried a model.

**2.3 Is the role-to-model vocabulary consistent? No, in six places.**

1. `SKILL.md:100-103` says "the host's executor model" and "the host's strong model"; the models pages have rows
   `top / strong / cheap / bulk / relay` (`S:claude/references/models.md:9-13`, `S:codex/references/models.md:11-15`)
   and no row called executor. "Executor model" means the `cheap` row, and no page says so.
2. "Executor" is also a class of agents (`SKILL.md:104` "A transport relay is not an executor", `:107` "each executor
   and continuation") that `references/roles.md` never defines. Whether the plan critic, on the strong model, is an
   "executor" for the effort rule at `:107` is undecided by the text.
3. rnd says "its strongest, its top" for the top tier and "ordinary model, its cheap tier" (`S:rnd/SKILL.md:50-52`,
   `:57-64`): "strongest" (top, Fable) sits one letter from orchestrate's "strong" (second tier, Opus). When both
   skills load, which default wins is said on both models pages (`models.md:5` of the Claude and of the Codex page), and in neither skill [corrected].
4. `references/roles.md:113` names a role "strong reader", which by `roles.md:98-99` runs on the executor (cheap)
   model: a role name that reads as a tier.
5. `S:advisor/SKILL.md:12` makes the advisor top-tier by default while `roles.md:98-99` gives the advisor row the
   executor default (ISSUES E168, open).
6. `SKILL.md:116` caps "1 top-tier agent at a time, a standing advisor not counted" and `S:claude/SKILL.md:39-40`
   says "A top-tier agent never spawns another top-tier one. Only you, or a foreman you launched, launch top-tier
   agents". Neither says whether a top-tier **coordinator** counts as that one agent, or is itself bound by "never
   spawns another top-tier one". Read strictly, a Fable coordinator could launch no Fable critic at all.

The shared page also names models (`SKILL.md:101-103`: Terra, Sonnet, Sol, Opus), against the 0.26.0 rule that
shared skills name none (ISSUES E155 cites it). It was the owner's wording in 0.47.1 and the page is what a
compaction re-attaches, so this plan keeps the names and adds the tier word beside them.

## 3. The items

Each item: problem and evidence; options (always with "do nothing"); recommendation and the strongest alternative
rejected; what moves and who relies on it; files; check; cost and risk; dependencies.

### R. One run report: context, tiers, contract, returns, card (was proposal 1; absorbs 8 and part of 3)

- **Problem.** The page promises "a small context" (`SKILL.md:5`) and `references/answer.md:9` wants "your own reads
  ... beside the agents' tokens", but nothing counts either. The 11-session study took 8 measurers and a script that
  three of them patched separately. `prepare-feedback process` already sums usage once per message id, per agent,
  with time, repeats and largest outputs (`S:prepare-feedback/SKILL.md:40`; script `:431-484`); it lacks the context
  series, the categories, and any audit. The plan of this very run nearly wrote that counter again.
- **Options.** (a) Nothing. (b) Extend `process` with: context first/max/final and compactions; category shares
  (added and token-calls); per agent the requested and served model, tier, type (fork or not), summed tokens, return
  size in characters and lines, continuations; then four audits: *tiers* (untagged launches, forks, top-tier launches
  by role), *contract* (coordinator writes outside its temporary directory, check or test runs, Bash outputs over 20
  lines, whole-file reads), *duplicates* (a path written by more than one agent; the existing `REPEATS`), *card*
  (launch rows of `card.md` against launches in the transcript, when `--card` is given). A summary of at most 20
  lines on stdout, the rest in `measures/process.json`. (c) A new script under `orchestrate/scripts/`. (d) The
  host's `/context`.
- **Recommendation: (b)**, tokens by model and no dollars by default. The coordinator runs it once before the answer
  (it feeds `answer.md:9` and the check of the run against the card at `answer.md:8`) and when the owner asks; not in
  a loop, because each run's output enters the context. **Rejected: (c)**, the strongest alternative, because it adds
  a second transcript parser and the portability rule (root `AGENTS.md`, "Portable workflows") keeps a Claude
  transcript parser out of the shared page; `prepare-feedback` is already Claude-only.
- **Moves.** Adds keys to `process.json`; removes nothing. This run's `efficiency.mjs` prototype and the fixed
  measurement script are the source of the new layer and then go away with the run directory (D7), which settles
  proposal 8 for this run. Readers of `process.json`: the prepare-feedback readers only.
- **Files.** `S:prepare-feedback/scripts/prepare-feedback.mjs`, `S:prepare-feedback/SKILL.md` (one line),
  `S:orchestrate/references/answer.md:8-9` (name the command), `S:orchestrate/SKILL.md:17-20` (allowed commands),
  `CHANGELOG.md`; ISSUES E96 gains a pointer.
- **Check.** `evals/prepare-feedback.test.mjs`: fixtures for a compaction boundary (counted once), a quoted
  "skill loaded" string in a hand-back (not a load), an untagged launch, a fork, a 40-line return; the three defects
  the measurers found become three regression cases. `node scripts/skills.test.mjs` for the links.
- **Cost and risk.** About 250 lines plus tests; a second surface to maintain as the transcript format moves. It
  reads local transcripts only: a cloud session can measure itself, not its neighbours, so a trial session must run
  it before it ends. Category sizes stay estimates (characters to tokens).
- **Depends on.** Nothing. Owner decision O2 (dollars). The Codex host has no equivalent: an Astra coordinator stays
  unmeasured by this tool (`unknown`).

### T. Keeping the tiers apart (new; the owner's second point)

- **Problem.** Section 2.2 and 2.3. With a top-tier coordinator the cost of a slip doubles on output and the slip is
  silent: a fork or an untagged launch simply runs on the session's model. The evidence splits: without the skill, 8
  forks did executor work on the coordinator's model; with it, 67 of 67 launches were tagged.
- **Options.** (a) Nothing. (b) Text: one vocabulary, the fork gap closed, the cap and the effort rule made exact.
  (c) (b) plus the tier audit of item R. (d) Pinned plugin agent types (the `relay.md` precedent: `model:` in the
  definition), so an ordinary role cannot inherit. (e) A PreToolUse hook that refuses an Agent call with no model
  while a run is active.
- **Recommendation: (c).** Concretely:
  1. *Two axes, said once* in `SKILL.md` "Capacity and models": roles say what an agent does (`roles.md`); tiers say
     which model (`top, strong, cheap, bulk`, the models pages). "Executor" is defined there as every agent that is
     not the coordinator and not a relay; "the executor model" is written "the host's cheap tier (Terra in Codex,
     Sonnet in Claude Code)", "the strong model" as "its strong tier (Sol, Opus)". The effort rule at `:107` then
     says in so many words whether it covers the plan critic.
  2. *The coordinator is outside the tiers' arithmetic*: its model is the session's and changes no default
     (already `:101-102`, "regardless of the coordinator's model"); the cap at `:116` counts agents, never the
     coordinator; a top-tier coordinator may launch the one top-tier agent the cap allows.
  3. *What the top tier is for*: launched only for a role the user named it for, the advisor, and rnd's reading rows
     (D6); never for a worker, a scout, a measurer, a bulk agent, a foreman or any role whose work is running
     commands, unless the user's word names that launch. This is today's practice (62 of 62 Fable launches were
     judgement roles) written down.
  4. *Claude adapter*: `S:claude/SKILL.md:33-35` gains "never a `fork`: a fork runs on your model; a typed helper
     that pins its own small model is the exception".
  5. *The models pages* gain one column, "orchestrate default for", so the role-to-tier map is one table per host:
     top: none by default; strong: plan critic; cheap: every other role; bulk: bulk agents on a user-named batch.
  6. rnd keeps "strongest" but both skills say which wins when both load (rnd's Agents table for rnd's own rows,
     orchestrate's defaults for the rest); `strong reader` is renamed (for instance `source reader`); E168 is closed
     by choosing one advisor default (owner decision O5).
  **Rejected: (d)**, the strongest alternative. It is the only launch-time guard and D8 (`DECISIONS.md:101`) prefers
  a carrier to a sentence, but D8's own test is a sentence that sessions skipped, and this one was not skipped in 67
  launches. A custom agent type also replaces the general-purpose system prompt for every executor, an unmeasured
  change far larger than the hazard, and whether the Agent call's `model` overrides a definition's is unverified.
  Hold (d) as the next step if the audit of item R ever shows an untagged or forked executor under the loaded skill.
  (e) is rejected: host-specific, fires outside orchestrate, and cannot tell which run is active.
- **Moves.** Wording only, plus one column. The models pages are read by orchestrate, advisor, swarm and rnd.
- **Files.** `S:orchestrate/SKILL.md` (Capacity and models), `S:orchestrate/references/roles.md:98-100, :113`,
  `S:claude/SKILL.md:33-40`, `S:claude/references/models.md`, `S:codex/references/models.md`, `S:rnd/SKILL.md:50-52`,
  `S:advisor/SKILL.md:12`, `S:prepare-feedback/SKILL.md:41`, `ISSUES.md` (E168, E215 touched), `CHANGELOG.md`.
- **Check.** A vocabulary case in `evals/orchestrate.test.mjs`: every tier word on the shared pages is a row name of
  both models pages; both pages have the same rows; "executor" appears on the shared page only after its definition;
  no page calls a role by a tier word. `evals/agent-contract.test.mjs` if it pins the changed sentences. The tier
  audit of item R on the next real runs is the behavioural check.
- **Cost and risk.** About 600 characters on the re-attached page; a rename touches roles.md and any brief habit.
  Risk: more text on a dense page (D1); the definition must replace words, not add a paragraph.
- **Depends on.** Item R for the audit; O5. Open: the native Codex default (unknown) needs one probe by an agent in
  a Codex session before the Codex half of point 4 can be written.

### M. The coordinator's model: a staged trial (was proposal 4 "keep the session's model")

- **Problem.** The question is about decisions, not price: whether a more capable coordinator allocates agents and
  judges returns better. The corpus cannot answer it: one Fable coordinator session, none below Opus, different
  tasks, quality unmeasured (README:56). Price is known and small: a Fable coordinator costs 1.13 to 1.71 times an
  Opus one on the input side, at most about 5% of a run (README:55) [corrected: the README says "at most about 5%"].
- **What "better" means, written before any run.** Primary: fewer owner corrections after the card is approved, and
  fewer claims the coordinator relayed that the verifier or final reader refuted. Secondary, read from item R:
  fix-and-reverify rounds; deviations from the approved card; contract and tier breaches; duplicate work (a path
  written by two agents, a defect fixed in two copies); agents and summed agent tokens per accepted deliverable;
  context at the end and compactions; wall time. Cost is a reading, not a gate (D5).
- **Options.** (a) No trial: keep the session's model. (b) Just switch to Fable and form an impression. (c) Paired
  full runs: one frozen task run twice with only the coordinator's model changed, blind marks. (d) Staged:
  1. *Plan-only probe.* Three past requests of different kinds (a research task, a multi-worker change, a small
     change), each given to an Opus and a Fable coordinator session that stops at the card and the first briefs. The
     owner, or a judge the owner names, marks the unlabelled pairs on: requirements covered, team size against the
     work, tier of each row, checks that decide, and what the plan critic then objects to (one fresh Opus critic per
     card, same brief). Six short sessions and six critics; no worker runs. Precedent: the two plan-only card runs of
     2026-10-05. Protocol by `references/plan.md:139-148`.
  2. *Decision replay.* Frozen decision points cut from finished runs, each a file set with a known outcome: a
     critic's objections with the cited places (apply or overrule?), a worker return holding a claim the verifier
     later refuted (relay or hold?), a blocked scout (continue, re-plan or ask?), a card deviation (notice it?).
     This run alone supplies about ten (seven refuted claims, the six-against-five launch, the stale shared script).
     Each model answers each point once, as an agent with the same brief; marks are against the recorded outcome.
     This measures judgement on returns, which stage 1 cannot, at the cost of a few agent calls per point.
  3. *Instrumented real use.* The owner runs the next real orchestrate tasks with Fable as the session model, as many
     as they judge enough, and each session runs item R on itself before its answer; the counts (no content) go
     into the trial's record beside the Opus runs measured the same way from then on. Observational, confounded by
     task, and stated as such.
- **Recommendation: (d)**, stopping after any stage that already decides it for the owner. **Rejected: (c)**, the
  strongest alternative: it is the only design that isolates the model on whole-run outcomes, but one pair costs
  two full runs (the measured orchestrate runs cost about 60 and 330 USD by the harness figure), needs a task that
  can be honestly re-run, and by D5 "one session a side speaks for its case only", so three pairs would still be
  three anecdotes. D15's practice (measure a gain only when a decision needs it) points the same way.
- **Tier hygiene inside the trial.** Items T and R land first, so a Fable coordinator's launches are audited from
  the first run. In Claude Code the coordinator is the session model; in Codex it is an Astra session, or the main
  proxy mode for a Claude coordinator (`S:claude/SKILL.md:20-22`). The Codex side has no report (item R), so stage 3
  runs in Claude Code first.
- **Moves.** Nothing in the skill until the trial reads out. If Fable wins, the only skill change is one line in the
  plugin README on choosing the session model; the page still says the coordinator is the session.
- **Files.** A research run `research/<date>-coordinator-model/` with the protocol written first (rnd's
  `research.md`, "Record before the measured runs"); stage 2's cases under `evals/` only if the owner wants them kept
  as a bench (decision O1c).
- **Check.** The protocol's own marks; no suite.
- **Cost and risk.** Stage 1: six plan-only sessions the owner must start (a coordinator is a session; an agent
  cannot stand in for it without changing what is measured) and six critics. Stage 2: about twenty agent calls.
  Stage 3: the price difference of the runs themselves. Risks: stage 1 measures plans, not runs; stage 2's points
  come from Opus-coordinated runs and may favour the model that shaped them; the judge must not see model names.
- **Depends on.** R and T. Owner decisions O1a to O1c.

### C. The run card: a structured file, made and checked by a script, shown once (was proposal 2; the owner's card point)

- **Problem.** What `card.md` holds today (`SKILL.md:35-41`, `references/plan.md:16-46`): the approved plan (goal,
  work with completion criteria, team, bounds, checks) and an appended decision log. Against what the owner asks:

  | Asked | Today | Evidence |
  |---|---|---|
  | index of materials kept as files | none; artifact paths live in returns, in the context, and are lost at a compaction | this run's card has no list of its 17 briefs or 14 report files |
  | progress and stages | a chronological prose log; "verified, pending, blocked" is told to the user (`SKILL.md:57-58`) and stored nowhere | this run's log: 24 KB, entries of 1 to 3 KB |
  | completion criteria | written once in Work (`plan.md:32`), never checked off | — |
  | surviving a compaction, resuming | re-read the contract and `card.md` (`SKILL.md:39-41`); nothing says the file holds the user's words, later additions, standing permissions or agent ids | request verbatim by the coordinator's own habit, two later tasks as paraphrase only, 0 of 3 continued agents' ids logged; one goal drift after a compaction in the longest session |
  | not shown in every message | section 2.1: a card write in about a third of roughly 100 tool-using turns (33 of 124 calls; the earlier "29 of 31" is not proven) [corrected] | — |

- **Options.** (a) Nothing. (b) A sentence listing what the file holds. (c) `temp-dir.mjs run` also writes a
  skeleton. (d) A small `card.mjs` with `init` (writes the skeleton into the scope), `add` (one row: a launch, a
  material, a stage change, a decision), `show` (at most 20 lines: stages with their state, agents alive, open
  items, where the materials are) and `check` (before the answer: the request is present, every stage is done or
  dropped with a reason, every launch row has an id, model and brief, every listed material exists). Sections:
  Request (verbatim, each later addition appended verbatim with its date); Standing words (permissions given for
  the run); Plan (the approved card, and each approved amendment); Stages (each with its completion criterion and
  state); Launches (id, role, model and effort as asked, brief path, return file, state); Materials (path and one
  line each); Decisions (one line each, the reason included; long reasoning stays in the returns it cites).
- **Recommendation: (d).** `show` is the resume read after a compaction and the source of the per-phase report;
  `check` makes `answer.md:8` a command; rows instead of prose cut the log's size, which is coordinator output
  carried by every later call. **Rejected: (c)**, the strongest alternative and the earlier worker's choice: a
  skeleton is cheaper, but nothing then keeps rows well-formed or checks them at the end, so the behaviour is back in
  a sentence (D8), and `temp-dir.mjs` serves five other callers (`TEMP_KINDS`, `temp-dir.mjs:9`) that need no card.
  D10 is respected: the card is the coordinator's own record of facts, not a recovered note that is supposed to
  steer behaviour.
- **How and when the card is shown.** Three moments, said as a closed list on the page so a literal reader has
  nothing to extend: (1) in full, once, for approval; (2) when the owner must approve a change, the changed rows
  only; (3) when the owner asks. One line, without the card, on resuming after a compaction. Everything else the
  user reads is a phase report, which the page now defines: what is verified, pending and blocked, sent when a
  stage of the card changes state, never the card, its link or its path. The final answer has none either
  (`lint-draft.mjs` already refuses a machine path).
  The check (D8, a command over a sentence): `lint-draft.mjs` gains a mode for phase reports,
  `--phase <file>`, with the existing `path` rule plus two new ones: the word `card.md`, and a pasted card (two or
  more of the card's section labels at line starts, as `five-fields` detects a pasted return). The coordinator is
  not asked to lint every message; the same two rules run in item R's report over the transcript, as a count of
  coordinator messages that name or paste the card outside the three moments, so a regression in any host version
  is seen in the first measured run. A page test pins the wording: no sentence on the shared pages joins "card"
  with "every" or "each" except the closed list.
  For the tool calls: updates ride in the same turn as the launch or the return they record, as one call with a
  constant short description ("update the run card"). Item F might remove some of them (the earlier "about half" is not proven; the architecture critic drops the claim, because only the coordinator writes the card): an agent's return file is
  listed by the agent's own command, not logged by the coordinator.
- **Moves.** The log's free prose becomes rows; the long reasons stay in agents' returns. The plan critic reads the
  card (`roles.md:44`), so it reads the Plan section, unchanged in content. `lint-draft.mjs --agents` could later
  take its list from the Launches rows (not in this item).
- **Files.** New `S:orchestrate/scripts/card.mjs`; `S:orchestrate/scripts/lint-draft.mjs` (the phase mode);
  `S:orchestrate/SKILL.md:17-20` (allowed commands), `:35-41` (steps 2 and 3 shrink to the commands), `:57-58`
  (the phase report defined); `references/plan.md:16-46` (what the file's sections hold);
  `references/answer.md:8`; `CHANGELOG.md`.
- **Check.** New `evals/card.test.mjs` (init, add, show within 20 lines, check failing on a missing id, a missing
  material, an open stage); `evals/lint-draft.test.mjs` (a phase report naming or pasting the card is a hit, the
  approval card is not linted); the link and command cases of `evals/orchestrate.test.mjs`; `node scripts/skills.test.mjs`.
  Behavioural: one probe session that is compacted mid-run and must resume from `show` alone (n=1, as the
  2026-11-22 probe was), and the card audit of item R on real runs.
- **Cost and risk.** About 150 lines and tests; one more command the contract allows. Risk: the coordinator skips
  `add` as it skipped the ids; `check` then fails before the answer, which is the point. Risk: rows too terse to
  resume from; the probe session tests exactly that.
- **Depends on.** Nothing; item R's card audit and item F build on it. Owner decision O3.

### F. File-first returns: the agent writes its return to a file and hands back a short one (replaces proposal 3)

- **Problem.** Returns are 0.39 of the context added in A and 27 to 31% of the growth in this run, about 3k tokens
  each; the cap sentence exists (`SKILL.md:139`, "at most 30 lines") and 6 of 13 results broke it; "a large result
  goes into an artifact" (`:144`) leaves "large" to the agent. Proposal 3 (a coordinator-side size check and a size
  column) measures the return **after its tokens are in the coordinator's context**; continuing the agent "to move
  the surplus" adds a second return on top. It is feedback for the next brief at best.
- **Options.** (a) Nothing. (b) Proposal 3 as drafted. (c) A cap sentence with numbers. (d) The agent's last step
  is a command: `return.mjs --id <id> --file <scope>/returns/<id>.md`. It validates the five fields in the file
  (the shipped schema already caps `result` for external runs), lists the file in the card's Materials through
  `ENTRUST_TEMP_CONTEXT`, and prints the hand-back to give verbatim: status, the one-sentence result, at most N
  lines of material findings, the file's path. The coordinator reads the hand-back, and a cited range of the file
  when it must settle something (`SKILL.md:21-23` already allows 40 lines); the next agent gets the file by path
  (`:25`). (e) A foreman that absorbs returns.
- **Recommendation: (d)**, with the size shown per return by item R as the measure of whether it worked.
  **Rejected: (b)**, the strongest alternative because it is cheap and D8-shaped, for the reason above: it acts on
  the wrong side of the hand-off. (e) is unmeasured in every session.
- **Moves.** The full return leaves the coordinator's context and becomes a file, which is also the "materials as
  files" the owner asks for and the verbatim hand-over the contract wants. The verifier and final reader already
  read artifacts. Roles whose row says "May write: nothing" write this one file under the run's scope, which
  `roles.md:7-8` already permits ("write permitted temporary artifacts").
- **Files.** New `S:orchestrate/scripts/return.mjs` (or a `capture-check.mjs` mode, the implementer's call after
  reading it); `S:orchestrate/SKILL.md:134-146`; `references/roles.md` (Checks, `:124-132`);
  `S:orchestrate/schemas/five-fields.schema.json` reused; `S:claude/SKILL.md:41`.
- **Check.** New cases in `evals/capture-check.test.mjs` or a `return.test.mjs`: a malformed file is refused with
  the missing field named; the printed hand-back is within the cap; the material is listed. Behavioural: return
  characters per agent from item R before and after, on the next real runs (one run a side speaks for itself).
- **Cost and risk.** About 80 lines and tests. Risk the first verifier already named: a cap can cut findings the
  coordinator needed, which then cost a ranged read each; N must be chosen from data (this run's median `result`
  was under 30 lines in 7 of 13). Risk: an agent ignores the command; then the return arrives as today and item R
  shows it. Risk: N is a number the owner may want to set (O4).
- **Depends on.** C (the Materials section) and R (the measure). Can land without C by skipping the listing.

### B. Briefs as checked files; shared inputs with one owner (in-run double work; curse of knowledge)

- **Problem.** Three measurers repaired the same defects of one shared script, each in a private copy; one fix is in
  one copy only. The rule nearest to it covers execution, not tools: "Keep a shared prerequisite's execution with
  one owner and supply its evidence to every dependent brief" (`references/plan.md:134-135`), and the worker row
  already says a problem outside the request "it does not fix: it goes into `open`" (`roles.md:35-36`), which one
  measurer followed and two did not. The pilot ran on a session with no compaction, so the defects that compactions
  expose appeared only in the batch (`plan.md:110`, "pilot representative work"). Separately, the working form of a
  brief is improvised: files under the scope, a short launch prompt naming the file, eight briefs generated from one
  template (curse-of-knowledge decisions 9 and 11, both "improvised"), and the check of one assembled brief
  (`SKILL.md:121`) is done by eye; its command half was shortlisted in September and never built.
- **Options.** (a) Nothing. (b) Sentences: a shared tool has one owner, a defect in it is returned not patched; the
  pilot covers each class of input. (c) A brief check command: `check-brief.mjs <brief>` verifies that every input
  path exists, the role row's path and anchor resolve, the request text in the brief is a verbatim part of the
  request file, the context JSON parses, the return block and the return command are present, the writable roots
  are under the scope, and each input marked shared is read-only with its owner named and a digest. (d) A shared
  notes file every agent appends to and reads (a blackboard).
- **Recommendation: (c) with the two sentences of (b)** placed in `plan.md` "A bulk row" and the measurer's row.
  The brief form (a file under `<scope>/briefs/`, the launch prompt naming it, the role line and the return) goes
  into `SKILL.md` step 4 as what it is: the way the context is saved, not a habit. **Rejected: (d)**, the strongest
  alternative for sharing knowledge between live agents: it helps only agents that read it at the right moment, it
  makes agents depend on each other's unverified notes (the September survey's "do not adopt" row on peer messaging
  as verification), and batches already solve the timing: first batch, fix by the owner, next batch
  (`plan.md:113-115`).
- **Moves.** Adds one command to the pre-fan-out step; nothing removed.
- **Files.** New `S:orchestrate/scripts/check-brief.mjs`; `S:orchestrate/SKILL.md:42-45, :121`;
  `references/plan.md:110-115, :133-137`; `references/roles.md:121`.
- **Check.** New `evals/check-brief.test.mjs`; `evals/orchestrate.test.mjs` link case. Behavioural: item R's
  duplicate audit (one path written by several agents) on the next bulk run.
- **Cost and risk.** About 100 lines and tests. Risk: "verbatim part of the request" fails on a brief that rightly
  carries only one task of a long request; the check must accept any contiguous quote. Risk: more ceremony for a
  one-worker run; the command is required only before a fan-out, as the sentence is today.
- **Depends on.** F (the return command it looks for). Otherwise independent.

### K. Continue a thread or start a fresh agent (the owner's added point; brief item 7)

- **What the pages say today.** The rules exist, in twelve places (the table has twelve rows; the plan said eleven) [corrected], as single cases:

  | Case | Rule | Where |
  |---|---|---|
  | a worker corrects its own work | continue | `SKILL.md:52` |
  | a worker answers the plan critic's question on its addition | continue that worker's thread | `references/roles.md:63` |
  | the verifier checks fixes | continue the verifier's thread, at most two rounds | `SKILL.md:129-131`; `roles.md:91-94` |
  | unfinished work, same task and rights | continue once | `references/results.md:9`; external cut: `S:orchestrate/references/external.md:252` |
  | a malformed return | continue once | `SKILL.md:145`; `external.md:259` |
  | the standing advisor | one thread for the run | `S:advisor/SKILL.md:19` |
  | the final draft | the verifier's thread, continued, unless the answer is a publication, an architecture critic ran or no verifier did; then a fresh reader | `references/answer.md:19-22` |
  | verification | a fresh agent that wrote nothing of what it checks | `SKILL.md:71, :121-122` |
  | the plan critic's second read | fresh, "never the thread that judged the plan" | `SKILL.md:56`; `roles.md:56` |
  | an action approved mid-run | a fresh worker whose first brief carries it | `S:claude/SKILL.md:76-78` |
  | a history without skills | a new context | `references/plan.md:158-161` |
  | the units after a pilot | fresh agents side by side; the pilot's continuation runs them one after another | `plan.md:113-115` |

  The vendor rule behind them (continue or spawn "by context overlap") was read in September and adopted only as
  "continue a worker to correct its own work" (`research/2026-09-26-coordinator-practices/vendor-practices.md:46`).
- **Where they conflict or leave a case open.** (1) "Once" (`results.md:9`) against two fix rounds (`SKILL.md:130`)
  against practice: one worker of this run was continued five times, another four [corrected: the plan said six]. (2) `SKILL.md:52` allows a
  continuation "to correct its own work"; nothing covers **the next step of the same brief** or **a new task for an
  agent whose context overlaps**, and both happened (the scout continued twice, the second time for a new, long
  step). (3) Nothing mentions the thread's **size** or how long it has been **idle**. (4) Nothing says what to do
  with a thread whose claims were refuted (continue it to fix, yes; ask it to judge again, no). (5) After the
  coordinator's own compaction the agent ids are gone unless the card holds them (item C). (6) The verifier's
  thread reading the draft judges text built on its own reports; `answer.md:25` handles it by making the reader tag
  "its own earlier report only", which is enough and stays.
- **What this run's continuations cost and bought** (from the 17 subagent transcripts of this run, by script,
  usage once per message id; exit 0; not re-verified). 17 launches, 18 continuation messages from the coordinator.
  - A fresh agent starts at about 57k tokens of context, 47k of it already cached. A continued one starts at
    whatever the thread reached: 250k to 292k for the synthesis worker's last five continuations.
  - Every call of a continuation carries the whole thread. The five late fixes of that worker took 4 to 12 calls
    and 1.0 to 3.2 million input-side tokens each; the same few calls from a fresh agent start near 57k.
  - **A continuation after a pause pays for the whole thread again.** Continuations sent within 0 to 4 minutes read
    the thread from cache (for instance 233k read, 4k written). Those sent after 9 to 73 minutes found no cache:
    0 read and 249k, 257k, 213k, 222k and 137k **written**, at the cache-write price: 25 times a cached read on Sonnet and 50 times on Fable (the plan's lower figure took the generic 0.1x read price) [corrected]. At
    least six continuations of this run were cold; together they rewrote about 1.3 million tokens. In dollars on
    Sonnet this is a few dollars; on a strong or top-tier thread it is two to four times that.
  - The costly case was not a fix. The scout, continued for a new step on a 247k thread, made 124 calls and 35
    million input-side tokens, most of every call being context the new step did not need; a fresh agent with the
    same step would have started 190k lower on each call.
  - What they bought: the two fix rounds and the privacy re-reads needed exactly what the threads held (their own
    reports, the verifier's findings), and seven of ten fixes held at the verifier's second round. For fixes of a
    thread's own work the continuation is right even when cold. September's figure agrees in kind: a continuation
    cost 1.23 times a fresh first-round agent.
- **Options.** (a) Nothing. (b) A sentence ("continue when the context overlaps"). (c) One decision table in
  `SKILL.md` that replaces the scattered sentences' authority (they stay where their moment is, as links), plus the
  two facts the decision needs shown by a command. (d) A script that decides.
- **Recommendation: (c).** The table (D1: a table for each choice):

  | The next piece of work | Thread |
  |---|---|
  | judges what the thread wrote, advised or already judged; needs a reader without the earlier conversation; carries an approval given mid-run; must run without skills the thread read | **fresh, always** |
  | corrects the thread's own work; answers a question about its own addition; re-checks fixes to what it verified; supplies missing return fields; finishes its own cut-off task | **continue, always**, whatever its size or pause |
  | the next step of its own brief; a new task on the same files | continue when the work needs most of what the thread read **and** is short (a few calls) **and** the thread is small or was active in the last few minutes; otherwise fresh, with the thread's return file as an input by path |
  | more units of a batch | fresh, side by side (`plan.md:113-115`) |
  | a thread that has compacted or is near its limit, or whose plan changed under it | fresh, with its return file |

  The two facts: each Launch row of `card.md` (item C) records the host's figure for the agent at its last return
  and the time of that return. The host's figure is the thread's last-call context (ISSUES E96): useless as spend,
  and exactly the thread's size. `card.mjs show` prints, per live thread, its size and minutes idle. No threshold
  is enforced (D5); the table says "small" and "few", and the examples above give the scale. Item F makes "fresh"
  cheap: the earlier agent's full return is a file the new agent reads, so knowledge is not lost with the thread.
  **Rejected: (d)**, the strongest alternative under D8: whether new work "needs most of what the thread read" is
  a judgement no script has the inputs for; a script can only show size and pause, which (c) does. (b) is the
  sentence the September run already half-adopted, and it left the open cases open.
- **Moves.** "Once" in `results.md:9` becomes "once per failure" (item S); the continue-or-fresh sentences keep
  their places and link to the table. The foreman reads the same table (`references/foreman.md:26`).
- **Files.** `S:orchestrate/SKILL.md` (a short section, or rows in "Verification" if the page's size is tight);
  `references/results.md:9`; `references/roles.md` (links); `S:claude/SKILL.md:47` (the pause: a thread idle beyond
  the host's cache lifetime is re-read at the write price); `card.mjs` (two columns).
- **Check.** `evals/orchestrate.test.mjs`: every page sentence that says "continue" or "fresh" about a thread agrees
  with a row of the table (a pinned list, as the suite pins other contracts). Item R's report gains one audit:
  each continuation with its pause, the context it started at, the cache written on its first call and its number
  of calls; it lists cold continuations of large threads and continuations longer than the launch they continue.
  Those two lists on the next real runs are the behavioural reading.
- **Cost and risk.** About 700 characters of table. Risk: "always continue" for a fix on a very large cold thread
  is the dearer choice in tokens; it is kept because the alternative loses the error context, and the audit will
  show if that is wrong. Risk: the cache lifetime is the host's and changes; the page names no number, the adapter
  does. The observed lifetime here (cold at 9 minutes, warm at 4) matches the five-minute label of every cache write in the subagent records measured (the one-hour label is only on the coordinator's own records; the plan's "contradiction" is refuted) [corrected], so the adapter's sentence says "a few minutes, measured" and cites the run.
- **Depends on.** C (the two columns), F (the return file that makes "fresh" cheap), R (the audit).

### A. Approvals: the team is agreed once, by class and ceiling, not launch by launch (the owner's added point; brief item 8)

- **Problem.** In phase 2 of this run the coordinator proposed a Sonnet verifier and a Sonnet final reader and
  waited for the owner's word, although the page itself requires both. Both raise the quality of the answer and
  are executor-tier and cheap, so their use should be agreed once, not per launch.
- **What makes the coordinator ask.**
  1. Root `AGENTS.md:34`: "State the agent count and models before spawning and wait for approval ... editing the
     plan after approval voids it." Any agent the approved plan did not name is a new approval, and any amendment
     voids the whole approval, so adding one cheap reader formally re-opens everything.
  2. `SKILL.md:37-38`: "A model, route, scope or right outside the approved card needs a new decision", and `:74`:
     "Any other role joins only when the card names why". A role the card did not list is "outside the card".
  3. The page contradicts itself on its own minimum: the verifier and the plan critic are on every card and "only
     the user's word drops or changes either" (`:73-74`), yet nothing says the invocation already approves them. A
     role only the user can remove still waits for the user to add it.
  4. The final reader is decided at draft time (`references/answer.md:19-22`) and is not on the team table (item
     S), so it is always "outside the card" when its moment comes.
  5. A new request in the same session is a new plan (`SKILL.md:35`), and nothing carries the earlier approval of
     the standing roles over to it. That is what happened here.
  6. `references/approvals.md` is about an agent's request for rights, and is silent on the team.
  Recorded context: root D1 (`/DECISIONS.md:11-20`) already rejected "a word asked for each launch" (asked four
  times before an answer) and also rejected "a general go-ahead ... taken as the word for agents it does not
  name, because launches went beyond the owner's word". ISSUES E183 records the same rule making rnd sessions
  skip their judges. Root D4 (`/DECISIONS.md:45`) reserves the owner's word for values, merges, tags, steps outside
  the repository and "spend beyond the plan".
- **Options.** (a) Nothing. (b) A sentence: "quality roles need no approval". (c) A **standing allocation** as rows
  of the card, approved with it: classes the coordinator may launch without a further word, each with its tier and a
  ceiling; plus the rule that the invocation approves the page's own minimum team. (d) Approve everything up to a
  token or dollar budget.
- **Recommendation: (c).** In detail:
  - *Approved by invoking the skill, at default tiers*: the roles the page itself requires or times: verifier,
    plan critic (both reads), final reader. The card still lists them; the owner's word is needed only to drop or
    change one, as now.
  - *Approved once with the card, as standing rows* (pre-filled by `card.mjs init`, so the owner sees and can strike
    them): read-only roles at the cheap tier that serve quality or orientation (scout, a second verifier round's
    reader, privacy reader where the repository requires one, a replacement for a failed agent in the same role and
    model), and continuations within scope (already `references/plan.md:79-80`). One ceiling for the run, stated in
    agents ("up to N agents, at most 6 alive"), which is D5's unit: agents, sessions and time, no price.
  - *Always the owner's word*: a strong or top-tier agent the card does not name; another provider or route; a
    write scope, right or network change; a commit or publication; going past the ceiling; the pause at three times
    the pilot (`plan.md:116-121`); dropping a required role; a new milestone that changes the work.
  - *A new request or milestone in the same session*: a new card for the work, but the standing rows and the
    ceiling's rule carry over unless the owner changes them; the coordinator states what it will launch and
    proceeds, and waits only for what the list above reserves.
  - *Told, not asked*: every launch under a standing row is named in the next phase report with its role and model
    (root D4: the session "takes it and reports it").
  - *An owner who wants to be asked*: strikes the standing rows on the first card, or says so; then every launch
    outside the named rows waits, as today. The default changes; the strict mode stays one edit away.
  **Rejected: (d)**, the strongest alternative because it is the simplest real limit: D5 (`DECISIONS.md:62-73`)
  rejects prices and token limits as enforced bounds. (b) is rejected under D8: the fan-out rule was followed to
  the letter here, and a sentence against a rule in `AGENTS.md` loses; a plan row is one of D8's named carriers.
- **Does the root rule change? Yes, and it needs a recorded decision.** Root `AGENTS.md:34` becomes, in substance:
  state the count and models before spawning and wait for approval; an approved plan naming them, **a class the
  approved plan names with its tier and ceiling**, or a reply delegating the choice counts; an amendment needs
  approval **for what it changes**, and what it does not change stands. Root D1 is replaced by the new entry, with
  the old decision under `Rejected` as the file's format asks; the new entry says why the rejected "general
  go-ahead" does not return: the standing rows are bounded by role, tier and ceiling and were seen by the owner,
  where the rejected go-ahead named nothing. The `Word` is the owner's message on approvals in this run.
- **Moves.** The approval moves from each launch to the first card. Who relies on the old rule: rnd's step 2 wait
  (unchanged: a plan still waits for its word) and E183's sessions (helped: the judges become standing rows). The
  top-tier cap (`SKILL.md:116`) and item T's rule on the top tier are untouched: no standing row can be top-tier
  or strong-tier.
- **Files.** Root `AGENTS.md:34`; root `/DECISIONS.md` (D1 replaced); `S:orchestrate/SKILL.md:35-38, :73-74`;
  `references/plan.md:33-39` (Team: the standing rows and the ceiling); `references/answer.md:19-22`; `card.mjs`
  (a "Standing" section in the skeleton; `check` refuses a standing row above the cheap tier); `ISSUES.md` (E183
  note).
- **Check.** `evals/card.test.mjs`: a standing row at a tier above cheap fails `check`; a launch matching a
  standing row passes the card audit. Item R's card audit classifies each launch: a named row, a standing row, or
  outside both, and counts the owner's approval turns per run; "outside both" must be zero and approval turns after
  the first card should fall to those the reserved list explains. `evals/orchestrate.test.mjs` pins the reserved
  list. A selection or behaviour trial is not needed for a rule the owner dictates.
- **Cost and risk.** About 500 characters on the page and one section in the card. Risk: the standing rows grow
  into the general go-ahead D1 rejected; the tier bound in `check` and the ceiling are the guard. Risk: a literal
  coordinator launches every standing role because it may; the rows say "may, when the page's condition for the
  role holds", and the report shows each. Risk: other repositories' instructions may carry a stricter fan-out rule;
  the page says the project's instructions win.
- **Depends on.** C (the card's sections) for the mechanical part; the text and the root rule can land in phase 0
  on the owner's word (O11). Item S's final-reader row is the same edit.

### G. A review of both `AGENTS.md` files (the owner's added point; brief item 9)

Both files are small (2.9 KB and 1.4 KB) and were simplified two days before the plan (commit `5147c82`, 2026-12-01; edited again 2026-12-02) [corrected]; every agent of every
session starts with them, subagents included (observed on this host; the cited adapter lines name CLAUDE.md and the memory index, not `AGENTS.md`, and the repository has no CLAUDE.md [not proven by the cite]), so each line is paid by every agent and
is the cheapest place to reach all of them. The review finds one rule to rewrite, three to tighten, four additions
and nothing to drop. "Do nothing" is viable for every row except the fan-out rule, which the owner has asked to change.

**Root `/AGENTS.md`**

| Lines | Rule | Verdict | Reason |
|---|---|---|---|
| 3-8 | layout, tags | keep | facts, no cost in approvals |
| 12-17 | Where to look | **add two rows** | no pointer to earlier research or to the open issues, so prior work is found only through DECISIONS links (item U); ISSUES is named in a rule but not in the lookup table |
| 19-29 | Checks | keep, **add one row** if item U's index test lands | matches the suites that exist |
| 33 | Commits | keep, **add a clause** | the rule omits who may commit; in this run the coordinator had to derive "only on the owner's word" from the skill. The trailer rule conflicts with hosts that ask for attribution lines; the file already wins, and one clause says so |
| 34 | Subagent fan-outs | **rewrite** (item A) | it made the coordinator ask for two cheap required roles; "editing the plan after approval voids it" turns any addition into a full re-approval; root D4 records that an `AGENTS.md` clause alone did not stop a session waiting, so the rule points to the plan's standing rows as the carrier |
| 35 | Portable workflows | keep | used as a constraint by items R, T and U |
| 36 | Out-of-scope defects | keep, **tighten** | agrees with the worker's row (`references/roles.md:35-36`); add where a subagent that may not write puts the defect (its return), since only the session that owns the change edits ISSUES. This run's three shared-script defects were left in a temporary card for that reason |
| 37 | Decisions | keep | matches the DECISIONS headers; this plan relied on it eleven times |
| 38 | Research & privacy | keep, **extend** | add the order (files enter the tree after the privacy read, in the commit's turn: item W) and a pointer to the recorded publication scope (item D), so the next privacy reader does not ask again |

Missing and not proposed: a pointer to the run card. The card is orchestrate's temporary file (D7), a session that
has not loaded the skill has none, and the page already says where it is; a line here would be a second owner.

Proposed text (changes only):

    ## Where to look
    | Earlier research and what it settled | `plugins/<name>/research/README.md` (the index; search it before a study or a design) |
    | Known open defects | `plugins/<name>/ISSUES.md`; read `CHANGELOG.md` by release heading, never whole |

    ## Checks
    | `plugins/<name>/research/` (a run added or renamed) | `node scripts/research-index.test.mjs` |

    - **Commits:** ... and omit attribution trailers, whatever the host suggests. Commit, push and open a pull
      request only on the owner's word for that branch.
    - **Subagent fan-outs:** State the agents, their models and a ceiling on their number before spawning, and
      wait for approval. Approved are: the agents a plan names; a class the plan names with its tier and ceiling
      (for example read-only checks on the cheap tier); and what a reply delegating the choice covers. A change
      needs approval for what it changes; the rest of the plan stands. A model above the cheap tier is always named.
    - **Out-of-scope defects:** ... instead of fixing them in the same change; an agent that may not write the
      file reports the defect in its return, and the session that owns the change records it. ...
    - **Research & privacy:** ... A run's files enter the tree after the privacy read, in the turn of the commit
      that takes them. What the owner has already allowed to be public is in `DECISIONS.md`.

**`plugins/entrust/AGENTS.md`**

| Lines | Rule | Verdict | Reason |
|---|---|---|---|
| 3 | read alongside the root | keep | — |
| 7 | Skill-check ownership | keep | a real coupling a worker cannot see from the files |
| 8 | Research runs (`rnd`) | **change the scope** | it speaks of rnd runs only; this run was an orchestrate research run and wrote records into the tree before any privacy read (item W). "Commit each round's privacy-checked evidence before starting the next round" also presumes a commit authority the session may not have: it is the clause that, with a host's stop hook, cost this run 11 of 78 turn ends |
| 12-18 | Checks | keep; **drop line 14** | line 14 repeats the root table's first row; the rest is plugin-specific. Add the report's suite only if item R changes what to run (it does not: `prepare-feedback.test.mjs` is already in the offline matrix) |

Proposed text (line 8):

    - **Research runs:** A run (of `rnd`, or any research under `orchestrate`) creates a folder under
      `plugins/entrust/research/<date>-<slug>/` only when it produces a record file
      (`reflection.md#the-record` in rnd), writes it in the run's
      temporary directory, and moves it into the tree after the privacy read. Keep iterations as separate numbered
      files; where the owner has allowed commits, commit each round's evidence before the next round. Add the
      run's row to `research/README.md` in the same commit.

- **Duplicates and contradictions found.** None with DECISIONS after the rewrite of line 34 (root D1 is replaced
  with it, item A). With the skills: line 34 against orchestrate's required minimum team (resolved by item A);
  plugin line 8's commit clause against orchestrate's "commits and publication need their own authority"
  (`SKILL.md:38`), resolved by the words "where the owner has allowed commits". rnd's own wait on a plan (step 2) is
  untouched.
- **Options.** (a) Nothing. (b) The edits above. (c) Move the rules into the skills. **Recommendation: (b).**
  **Rejected: (c)**, the strongest alternative since skills are where behaviour is carried: these rules are this
  repository's, and D9 (`DECISIONS.md:113`) already settled that a portable skill does not carry them and
  `AGENTS.md` says only what is local.
- **Files.** `/AGENTS.md`, `plugins/entrust/AGENTS.md`, `/DECISIONS.md` (D1 replaced; D8 new, item D). `Stands at`
  links in DECISIONS that name "Subagent fan-outs" and "Research runs (rnd)" follow the headings: the first keeps
  its name; the second is renamed, so `DECISIONS.md` D7 and D9 (`:91`, `:118`) are updated in the same commit.
- **Check.** `node scripts/skills.test.mjs` (links); the new index test; no behavioural test exists for an
  `AGENTS.md` rule, so the reading is item R's count of approval turns and of early tree writes on the next runs.
- **Cost and risk.** About 700 characters more in files every agent reads: under 200 tokens per agent. Risk: the
  commit clause narrows a habit some sessions rely on (a host that commits by default); it states what the owner
  already enforces.
- **Depends on.** Items A, U, W and D decide four of the edits; the rest stand alone. Owner decision O13.

### U. Reuse across runs: a complete, checked index and a pointer where every agent sees it (was proposals 6 and 7)

- **Problem.** The index is the only lookup by question and misses 17 of 46 runs, among them the two most cited by
  DECISIONS; no skill or `AGENTS.md` points to it; the one pointer to earlier runs carried a figure that understates
  spend 2.8 times (E96). The plan of this run nearly rebuilt an existing counter; the plan critic caught it.
- **Options.** (a) Nothing: the plan critic already "reports first what the code shows that the plan ... does not
  know" (`roles.md:47-48`) and caught the one measured case. (b) Complete the index, slim each row to question, one
  line of result, "settled: yes / no / superseded by", link; and a repository test that fails when a run directory
  has no row. (c) A row in the root `AGENTS.md` "Where to look": earlier research and what it settled, the index
  path. (d) A sentence in rnd's "Review prior work" naming the index. (e) A lookup script. (f) A separate
  `findings.md`.
- **Recommendation: (b) and (c).** The test is the carrier that keeps the index complete; the `AGENTS.md` row
  reaches every agent, subagents included (observed on this host; `S:claude/SKILL.md:42-44` does not name `AGENTS.md` [not proven by the cite]), at the cost of one table row. **Rejected: (d)**, the strongest alternative and the earlier
  worker's choice: rnd is the portable skill, "may link nothing outside its installed files" (root D3,
  `/DECISIONS.md:34-40`), and D13 already turned down a line in rnd that reads earlier runs because another user of
  rnd has none. Prior findings are not the "asks" D13 was about, but the owner of this repository's index is this
  repository's `AGENTS.md`. If the owner wants rnd itself to say it, the host-neutral form is one clause in
  "Review prior work": the repository's own record of earlier runs, where its instructions name one, is prior work.
  (e) is not needed while the index is one grep-able table; (f) is a second list to keep.
- **For tools**: no new mechanism. The scout's row already gathers "earlier results when the task builds on them"
  (`roles.md:104`); add "and the scripts the skills already ship for the task's measurements" to that row, and fix
  `plan.md:116-120` so a native agent's figure is called what it is (item S, E96).
- **Moves.** Index rows shrink; full results stay in run READMEs. Readers: the owner, later runs, DECISIONS links
  (they link run files, not index rows, so nothing breaks).
- **Files.** `research/README.md`; root `AGENTS.md` (one row); new root `scripts/research-index.test.mjs` and its
  row in `AGENTS.md` "Checks" and CI; `S:orchestrate/references/roles.md:104`.
- **Check.** The new test itself; `node scripts/skills.test.mjs` for links.
- **Cost and risk.** One worker to write 17 rows from READMEs and run files (13 runs have no README: their rows come
  from the run files, and item H decides whether they get a README); a privacy read before the commit. Risk: a
  "settled" mark made by a worker is a judgement; mark only what a DECISIONS entry or a release backs, else
  "no".
- **Depends on.** Nothing. O6 (rnd clause yes or no).

### S. Small text fixes from the curse-of-knowledge audit (was proposal 5 and the worker's small items)

One commit of sentences, each replacing or tightening an existing one; "do nothing" is viable for each, and each is
a prediction for a weaker coordinator, since none was observed.

| Fix | Where | Reason |
|---|---|---|
| A row "final reader: after the draft, when the read says" on the default-team table | `SKILL.md:65-71`; `references/answer.md:19-22` | a role missing from the approved card needs a new owner decision (`SKILL.md:37-38`); this run avoided it only by reading answer.md early |
| Effort where the host cannot apply it: show the session's effort as the upper bound, report `unknown` at the launch check | `S:claude/SKILL.md:33`; `references/plan.md:36-39` | Agent takes no effort; 8 Sonnet launches showed `xhigh`, none applied; 50 of 50 in A "not given" |
| The three-times-pilot pause on a native agent counts input units (pages, files), because the host's figure is the last call's context | `references/plan.md:116-120` | E96; then E96 moves to the changelog |
| "Continue once" is once per failure | `references/results.md:9`; `SKILL.md:145` | two readings met in this run |
| Skill pages and the files the card names may be read by range | `SKILL.md:17-23` | the 20-line and 40-line limits collide for the coordinator's own pages |
| Load a deferred continuation tool before using it | `S:claude/SKILL.md:47` | otherwise a fresh agent replaces a thread the page wants continued |

Files as listed; check: `node scripts/skills.test.mjs`, `evals/orchestrate.test.mjs`, `evals/agent-contract.test.mjs`.
Cost: about 600 characters across pages. Rejected alternative: carriers for each (D8); none of these was observed
skipped, only missing or ambiguous, so the sentence is the right size. The rest of the worker's list stays
unchanged: update cadence (the D14 citation was refuted: D14 is about fewer decisions reaching the owner), the card's own concurrency number, narration language.

### L. The skill that did not load (new)

- **Problem.** The largest efficiency loss in the corpus is not inside the skill: in session C the command was typed
  mid-message, did not load, and the coordinator made 30 edits and 53 check runs itself. The audit calls this "not in
  the page's reach". It is in the plugin's reach: the claude adapter is model-invocable (its description is always
  in context) and already says how to read an explicit-only skill by path (`S:claude/SKILL.md:82-85`).
- **Options.** (a) Nothing; the README says to type the command first. (b) The claude skill's description gains a
  trigger: a user message that contains the orchestrate command anywhere means the user chose coordinated work; load
  this adapter and read the orchestrate page by path. (c) A prompt hook that detects the command.
- **Recommendation: (b)**, as an owner decision (O7): the user typed the command, so the explicit-only rule
  (`evals/orchestrate.test.mjs:55`, "both hosts keep orchestration explicit-only") is kept in spirit; but it is a
  description change that affects selection, which rnd's rules want measured. **Rejected: (c)**: host-specific
  machinery for one observed case.
- **Files.** `S:claude/SKILL.md` (description), the Codex adapter's equivalent if Codex has the same failure
  (unknown); `plugin/README.md`. **Check.** `evals/skill-check.test.mjs`; a selection check as rnd prescribes for a
  description. **Cost and risk.** A false trigger when a message merely discusses the command; n=1 evidence (D16
  accepts one session's finding for rnd; here it is the owner's call).

### W. Tree writes last, after the privacy read (new; replaces "hook nudges: do nothing")

- **Problem.** In this run research files were written into the tree early. Two costs followed: the session's stop
  hook asked for a commit at 11 of 78 turn ends, 18% of the coordinator's context reads; and the verifier found
  owner quotes in the tree copy before any privacy read, against the order D7 sets (`DECISIONS.md:86-99`: files
  enter the record "through the privacy reader").
- **Options.** (a) Nothing. (b) On this repository's research runs, workers write records under the run's scope and
  one worker copies them into the tree in the turn of the authorised commit, after the privacy read. (c) Change the
  hook.
- **Recommendation: (b)** as one line in `plugins/entrust/AGENTS.md` "Research runs", extended from rnd runs to any
  research run; no skill text (the hook and the tree are the repository's, as the audit says). **Rejected: (c)**:
  the hook is the host's.
- **Files.** `plugins/entrust/AGENTS.md:8`. **Check.** None mechanical; item R's contract audit shows early tree
  writes. **Cost.** One sentence.

### H. Records hygiene (was proposal 9)

| Part | Recommendation | Why not more |
|---|---|---|
| Duplicate ISSUES number (E198) | renumber now, with item U's commit | trivial, no link breaks |
| READMEs for 13 runs | do not write 13; rule: a run needs a README when the index or a DECISIONS entry cites it, and the index row is the summary for older runs | seven are old and uncited; a worker's README for a run it did not see is a second-hand summary |
| `CHANGELOG.md` (441 KB, 27% of record reading, one session dominant) | defer the split; add to item U's `AGENTS.md` row that the changelog is read by release heading, never whole | `scripts/release.mjs:70` reads the file; the evidence is one session; a split is an owner decision (O8) |
| `protocols.md`, `roles.md` under `research/` | mark retired in the index header; remove on the owner's word | "no reference found" is weaker than "unused" |
| Broken links | fix the 2 in a live README; no link checker for frozen archives | 846 of 848 are in archives that must not be rewritten (taken from the run's audit, not re-derived) |
| Home-directory paths in 12 files | a privacy pass before the next release (the audit's rank 2). Later check: a grep over the research folders finds only placeholder home paths, so the pass became one grep by the privacy reader | risk, not efficiency; needs the owner's word on what is public (O9) |

Files: `ISSUES.md`, `research/README.md`, the one live README, `plugins/entrust/AGENTS.md`. Check:
`node scripts/skills.test.mjs`. Depends on U.

### D. Record the publication permission (was proposal 10)

Keep. The owner's decision during this run (aggregates, per-session figures and the hook's description may be public;
no session ids, titles or quotes) will be asked again by the next privacy reader unless recorded. It is a
repository-wide rule (root `AGENTS.md`, "Research & privacy"), so it belongs in the root `/DECISIONS.md` as D8, with
its `Word` pointing to a `messages.md` in this run's research folder that holds the owner's words as the owner
allows them to be kept. Rejected: leaving it in the temporary card (lost with the run directory, D7). Needs the
owner to confirm the exact scope (O9). Check: none beyond the format in the file header.

## 4. The ten proposals: verdicts

| # | Proposal of the first answer | Verdict | Reason |
|---|---|---|---|
| 1 | Efficiency report in `prepare-feedback process` | **keep, widen** (item R) | add the four audits; it is the instrument for T, M, C, F and B |
| 2 | Card keeps the words and launch ids through `temp-dir.mjs` | **change** (item C) | a card script with `show` and `check`, not a skeleton from a script that serves five other callers; add stages, materials, display rules |
| 3 | Return length: a checking script and a size column | **replace** (item F) | a coordinator-side check acts after the tokens are in context; move the command to the agent's side; keep the size column in R |
| 4 | Scout by default for wide orientation reads | **drop as a default** | about 4.5 USD saved against a serial agent before every plan; the role already exists with its trigger (`roles.md:104`); only its row gains the scripts clause (item U) |
| 5 | Final reader on the team table; effort on the card | **keep** (item S) | text is the right size; merged with the other small fixes |
| 6 | Research index completed, with "settled" | **keep, add a test** (item U) | without a failing check the index decays again |
| 7 | Prior-work search step in rnd | **change** (item U) | pointer in this repository's `AGENTS.md`; rnd is portable (root D3) and D13 rejected a neighbouring line; a host-neutral clause in rnd only on the owner's word |
| 8 | Run scripts linked from the README, promoted on second need | **merge into R** | the run directory is temporary (D7), so a link cannot stand; this run's fixes are exactly R's new layer |
| 9 | Records clean-up | **keep in part** (item H) | renumber and the two links now; a rule instead of 13 READMEs; changelog split deferred |
| 10 | Record the publication permission | **keep** (item D) | root DECISIONS, scope confirmed by the owner |

New in this plan: T (tiers), M as a staged trial, B (brief check and shared inputs), K (continue or fresh),
A (approvals by class and ceiling), G (both `AGENTS.md` files reviewed), L (the unloaded skill), W (tree writes last), and the card's display rule
with the source of the "every message" effect and a check for it.

## 5. Phases

**Phase 0, records and the approval rule, no script** (one worker, a privacy reader, the verifier): A's text (root
`AGENTS.md`, root D1, the page's sentences; on the owner's word O11), G's other `AGENTS.md` edits, D, U (index, test, `AGENTS.md` row), H's
renumber and links, W's line. Cheap, independent, and makes the later phases' prior work findable.

**Phase 1, the instrument and the vocabulary** (rnd Change on prepare-feedback and orchestrate): R, T, S. Text plus
one script extension. After it a run can be measured and a top-tier coordinator is safe to try.

**Phase 2, the trial's cheap stages** (owner-started sessions): M stage 1, then stage 2. Can run in parallel with
phase 3's build, because neither changes the page under test; stage 3 must not straddle a page change, or says so.

**Phase 3, files carry the run** (rnd Change on orchestrate, an architecture critic first, since it adds three
scripts and changes the return contract every role consumes): C (with the card's display rule, the phase lint and
A's standing section), then F, then K's table and columns, then B. One compaction probe session for C.
Measured with R on the next real runs, one run speaking for itself.

**Phase 4, on the owner's choice**: L (description trigger), M stage 3 (real use on Fable), the pinned agent types
of T if the audit shows a breach, the changelog split, the rnd clause.

Order rationale: R before everything that claims an effect; T before any Fable coordinator run; C before F and B
because both write into the card; the trial's stage 1 before phase 3 so its cards are judged on today's page.

## 6. Decisions the plan needs from the owner

- **O1a.** Run the trial as staged (M), or skip to real use on Fable, or no trial.
- **O1b.** Who marks stage 1's unlabelled cards: the owner, or a judge the owner names.
- **O1c.** Keep stage 2's decision points as a permanent bench under `evals/`, or as a one-off research record.
- **O2.** The run report shows tokens by model only (D5 on any reading), or also a labelled dollar estimate.
- **O3.** The card as a script with `init / add / show / check` (C), or the cheaper skeleton.
- **O4.** The hand-back's size limit N for item F, or leave it to the first measured runs.
- **O5.** The advisor's default under orchestrate: top tier (its own page) or the cheap tier (orchestrate's rule);
  closes E168. And whether `strong reader` is renamed.
- **O6.** A host-neutral prior-work clause in rnd itself, or the `AGENTS.md` row alone.
- **O7.** The orchestrate command typed mid-message loads the skill through the adapter's description (L), or not.
- **O8.** Split `CHANGELOG.md` into recent and archive (touches `scripts/release.mjs`), or leave it.
- **O9.** The exact scope of the publication permission for D, and the privacy pass over the 12 flagged files.
- **O11.** Approvals (item A): confirm the three lists (approved by invoking, standing rows at the cheap tier with a
  ceiling, always the owner's word), which roles are standing by default, and that root `AGENTS.md:34` and root D1
  are rewritten accordingly.
- **O12.** Continue or fresh (item K): accept the table as the rule, including "a thread's own fix is always
  continued, even cold".
- **O13.** The `AGENTS.md` edits of item G, line by line (the commit clause and the research-run scope are the two
  that change how sessions behave).
- **O10.** Agent count and models for each implementing phase (root `AGENTS.md`, "Subagent fan-outs"): each phase
  gets its own card.

## 7. Risks and unknowns of the plan as a whole

- **Three new scripts** (`card.mjs`, `return.mjs`, `check-brief.mjs`), a lint mode and a wider `process`: this is the plan's main
  cost. Each replaces a sentence that was observed skipped or done by eye (ids not logged, cap broken in 6 of 13,
  brief checked by eye, launches against the card never checked), which is D8's condition. If the owner wants fewer
  moving parts, cut in this order: `check-brief.mjs` first (its sentence was followed in this run), then `card.mjs`
  down to `init` and `check`.
- **More text on a dense page** (D1): T and S add about 1,200 characters to pages that a compaction re-attaches; C
  and F should remove about as much from steps 2, 3 and "The agent's return" by pointing at commands. The
  implementing card should hold the page's size as a completion criterion.
- **Everything about a weaker coordinator is a prediction**; no Sonnet-class coordinator exists in the data. The
  curse-of-knowledge items are justified by gaps in the text, not by an observed failure of another model. A probe
  with a Sonnet coordinator on one small task would turn the prediction into one observation; it is not in the
  phases because the owner did not ask for a weaker coordinator.
- **Unknown**: the default model of a native Codex subagent; whether an Agent call's `model` overrides a plugin
  agent definition's; whether the Codex host has the mid-message load failure; the effect of file-first returns on
  the coordinator's ranged reads (it may read back what it no longer receives).
- **Roles in section 2.2 are inferred from launch descriptions**; "no Fable worker" rests on that inference.
- **Not re-verified here**: the figures quoted from the run's README and reports (they passed two verifier rounds
  with the corrections noted there). My own counts (card calls, untagged launches, Fable roles, the continuation
  figures of item K, the cache behaviour after a pause) were run once by script and are unverified by a second
  agent. The cache finding rests on 18 continuations of one run on one host (5 cold with a full rewrite, 3 cold in part, 10 warm); the earlier "eight" is not proven [corrected].
- **The card's history** was read from two commits and the changelog; which entrust version the owner's Codex
  session ran is not in the data, so the match with 0.46.0 to 0.47.0 is an inference from the wording.
