---
name: retro
description: >-
  Audits runs and host sessions without changing skill or project files: mid-run direction zoom-out checkpoints,
  post-run audits of user requests, plans, and sealed assumptions, single-session Claude Code telemetry, and
  explicitly requested multi-session retrospectives across Claude Code sessions (plus linked Codex worker rollouts).
metadata:
  version: "0.64.0"
license: MIT
---

Independent retrospective and audit workflow for single runs and session corpora. Edits no skill or code files.
`<skill-dir>` is the directory this `SKILL.md` was opened from; single-run artifacts (`answers.md`, `scorecard.md`,
`process.json` when using `--out`) live inside the active `<run>` workspace ([workspace](../../modules/workspace/README.md)),
while `Corpus` stores its private run under `<state>/retro/<date>-<slug>/` (`<corpus>`).

## Choose the route

| Route | When | Steps |
|---|---|---|
| Checkpoint | mid-run zoom-out after a round (regressions `>= 50%` of findings, two consecutive rounds with no clear gain, a ceiling baseline, a reached context/run budget, or a planned checkpoint) to pause local tweaks and decide direction | confirm a fresh `critic of direction` (or reuse prior approval; never a standing critic); Step 1 derives a blind sufficient bar from the request, confirmed decisions and agreed conditions alone (no full contract, deliverable or proposal), Step 2 compares best delivery today, `<run>/state.md`, failure class, and proposal; return `deliver` \| `pivot-structure` \| `continue` \| `narrow` \| `stop` and execute within approved scope/budget |
| Run | post-run audit of the active session, or a past session the user named | active session: run `request reader`, write `answers.md`, run `auditor` and accepted lenses, `scorecard.md`, `privacy reader`; past session: [audit.md](references/audit.md#past-session-retro) |
| Corpus | multi-session feedback across local Claude Code sessions (attaching linked Codex worker rollouts, not standalone native Codex sessions); runs only on explicit user request, never unprompted by an agent | agree scope and wait for `"go"`, build corpus, run `timeline`/`process`, `source reader` batches (open coding), axial coding, optional `recoder`, `refuter`, `quotes`, `privacy reader`, return report |
| Measure | process telemetry (`process.json`) of one in-progress Claude Code session without building a corpus | `retro.mjs measure [--session <id>] --out <run dir>` |

## Agents

Start each agent fresh in the host's native delegation: it wrote none of the work, gets only the paths it needs (no
coordinator summary, never the expected answer), and runs no edits or external mutations.

- `default`: the route starts it when its condition holds. `offer`: proposed in the plan or checkpoint and started
  only on the user's confirmation.
- Map `Tier` through the active host's adapter ([Claude](../claude/references/models.md),
  [Codex](../codex/references/models.md)). A model the user names replaces the tier.
- In `Corpus`, run `source reader` and `recoder` in batches of at most 6 sessions at a time.

| Agent | Runs when | Start | Tier | Brief |
|---|---|---|---|---|
| `request reader` | `Run` (active or past session) | default | top | [audit.md](references/audit.md#the-request-reader) |
| `auditor` | `Run` (active or past session) | default | cheap | [audit.md](references/audit.md#the-auditor) |
| `evidence` | `Run`: the work ran sessions under a pre-registered rule | offer | top | [audit.md](references/audit.md#lenses) |
| `combinations` | `Run`: the auditor's table lists a thing dropped on judgement | offer | top | [audit.md](references/audit.md#lenses) |
| `critic of direction` | `Checkpoint`: regressions `>= 50%` of findings, two consecutive null rounds, ceiling baseline, budget reached, or planned zoom-out; `Run`: a whole-skill rewrite meets the `evidence` condition | offer | top | [audit.md](references/audit.md#lenses) |
| `source reader` | `Corpus`: one per session (or per task in a long one), batches <= 6 | default | cheap | [Reading a corpus](#reading-a-corpus) |
| `recoder` | `Corpus`: one per session (or per task in a long one), batches <= 6, when corpus has > 1 unit (session or task) and axial coding surfaces cross-unit modes not checked across every unit | offer | cheap | [Reading a corpus](#reading-a-corpus) |
| `refuter` | `Corpus`: one per cluster of findings | default | top | [audit.md](references/audit.md#the-refuter) |
| `privacy reader` | any run-directory artifact, user passage, or `Corpus` report leaves the run directory or enters a repository | default | cheap | [audit.md](references/audit.md#the-privacy-reader) |

Act on marks as [what a mark makes you do](references/audit.md#what-a-mark-makes-you-do) requires; your judgement
overrides none.

## Checkpoint and Run audit

- **Checkpoint:** If prior plan approval already covers `critic of direction`, start a fresh one (`top` tier; never reuse
  a standing multi-turn critic across rounds) now; otherwise pause the edit or study loop before launching it, show the
  trigger (regression counts, consecutive null rounds, ceiling baseline, or budget reached), and offer a fresh
  `critic of direction` (`top` tier) for confirmation first. Run two strictly blind steps in order: Step 1 gives it only
  the original request, later owner decisions, and agreed conditions only (never the full contract, current
  deliverable or proposed method) so it records a blind sufficient bar; Step 2 gives it best delivery today,
  `<run>/state.md` (closed lines, stops, budget), failure class, lead's proposal, available evidence (rounds, diffs,
  independent readings, rule and marks), and the skill last—never `answers.md`. Flag gaps. It returns a `deliver` /
  `pivot-structure` / `continue` / `narrow` / `stop` gate verdict and ranked hypotheses. The lead acts within approval or records evidence for disagreeing. Ask before changing scope,
  permissions, owner decisions or budget.
- **Run (active session):** Start `request reader` first and record its findings (when an editing caller such as `rnd`
  applies edits, it repeats affected checks, independent verification, repo checks and `request reader` on the updated delivery
  before sealing—never in parallel with `auditor`; pause for user word before applying any departure from an agreed
  plan, or leave it unapplied and carry it into the report). Only after the last change and all post-edit checks finish,
  write `answers.md` in the run directory from memory without opening files; then start `auditor` (without sharing
  `request reader`'s return) and any accepted `Run` lenses that start alongside it. After `auditor` finishes, for any
  post-auditor lens whose row says `after the auditor returns` (`combinations`) and whose condition holds, start it if
  pre-accepted or offer it if not declined; recount any touched results, update `scorecard.md` after all lenses finish,
  and run `privacy reader` on any material entering a repository record (in the repository's storage format).
- **Run (past session):** Follow [past-session retro](references/audit.md#past-session-retro) (no `answers.md` written
  by the retro session; audit that session's transcript, run directory, diff, and prior `answers.md`).

## Reading a corpus

Run `Corpus` only when the user asks to inspect historical sessions. Never invoke `corpus` autonomously on a `Run` or
`Checkpoint` call. `retro.mjs corpus` and `retro.mjs measure` read Claude Code transcripts under
`$CLAUDE_CONFIG_DIR/projects` and attach linked Codex worker rollouts under `$CODEX_HOME/sessions`; they do not read
standalone native Codex sessions (whereas `Checkpoint` and `Run` work across Claude Code and Codex from passed
session/run paths).

1. Agree on the question and scope **before** reading any session logs. With no question, ask: where did the skill
   fail or limit the work, what worked, and what would improve it. Agree on the filters (`--plugin entrust|terse`,
   `--project <dir>`, `--since`/`--until` UTC dates, `--version <v>`, `--all-sessions`, or explicit `--session <id>`
   list; note that Claude Code deletes transcripts after 30 days unless `cleanupPeriodDays` changes it) and the planned
   readers (`source reader` batches <= 6, optional `recoder`, `refuter`, `privacy reader`),
   then wait for `"go"` before running `corpus`.
2. After `"go"`, build the private corpus using the script:

       node "<skill-dir>/scripts/retro.mjs" <command> …

   Run `corpus` with `--slug <slug>` and the agreed scope flags. By default the corpus picks every session that loaded
   the plugin; standalone runs of `retro` and historical `prepare-feedback` (sessions whose first plugin load is `retro`
   or `prepare-feedback`) are excluded and counted (`SELF_RUNS=`), while working sessions that loaded another skill
   first (such as `rnd`) and later invoked `retro` stay in scope. Show the returned counts (`PROJECT=`, `SESSIONS=`,
   `OLDEST=`, `SELF_RUNS=`, and `RUN=` for `<corpus>` at `<state>/retro/<date>-<slug>/`); if the scope needs narrowing before reading
   sessions, confirm and re-run `corpus` under a new `--slug`.
3. Run `timeline` once with `--run <corpus>` so `corpus/timeline.jsonl` indexes every task, owner turn, typed skill,
   skill load (`Skill` tool call), plugin read, draft, subagent, and fork by transcript address (`T3:282`, `T3.s2:198`,
   `T3.f1:40`; meta skill loads and linked Codex runs `run:T3.c1` stay indexed in `corpus/index.json` and
   `measures/process.json`). When the question concerns time, tokens, or coordinator context, run `process` with
   `--run <corpus>` to write `measures/process.json`. To
   measure an active Claude Code session directly without a corpus, run `measure` with `[--session <id>] --out <run dir>`
   (`CLAUDE_CODE_SESSION_ID` when `--session` is omitted; opens only that session and writes `process.json` without
   touching other sessions).
4. Give each `source reader` the question, its timeline slice, its transcript paths from `corpus/index.json`, and the
   version-matched skill and script text the session actually loaded when available (transcript capture, cached version
   snapshot, or verified git revision—never an unverified working-checkout file where `version` is `unknown`; in batches
   of at most 6). Record user-visible problems and surprises first (open coding) before diagnosing root cause, marking
   the first upstream failure in each trace (tag additional independent failures separately) and, for multi-step skills,
   recording `last successful step` -> `first failed step` (`start -> step 1` if step 1 failed; `none` on clean runs;
   `unknown` on truncated/incomplete traces or unverified step numbering). Require findings with exact addresses, kind
   (`skill text (specification)` when the loaded instructions are missing, ambiguous, or contradictory;
   `skill text (generalization)` when clear loaded instructions are still broken by the model; `skill text (unknown)`
   when no verified historical skill text is available—keeping the observed behavior; `script`; `environment`), and
   evidence level (`1` line resolves, `2` independent reader agrees, `3` behavior observed/reproduced). A transcript event
   or counter is a fact; a model's explanation of why it acted is a hypothesis and marked as one.
5. Synthesize `source reader` notes into a small set of binary failure modes with distinct, non-overlapping definitions
   (multiple modes may fire in one session) grounded strictly in those notes without inventing categories (axial coding;
   confirm boundaries with the user when ambiguous or exceeding five modes). When `recoder`'s condition holds, start it
   if step 1 approved it, skip it if step 1 declined it, or pause to offer `recoder` (`cheap` tier) when left
   undecided. Give each `recoder` (one per session, or per task in a long one, batches <= 6) only the finalized
   failure-mode definitions, its timeline slice, its transcript paths, and the version-matched skill and script files
   from step 4 when available (never `source reader` notes) to mark each mode `present` (with exact address), `absent`,
   `not applicable` (step/scope never arose), or `unknown` (missing or truncated evidence), and independently record
   that unit's per-skill step transition (`last successful step` -> `first failed step`, `none`, or `unknown`).
   Reconcile disagreements against the cited transcript address (or pass them to `refuter`) and count full-corpus
   `k / N` incidence per applicable scope or skill on a single consistent unit (sessions or tasks, never mixing both in
   one denominator—when reporting per session, roll task-split long sessions up as `present` if any task is `present`,
   else `unknown` if any is `unknown`, else `absent` if any task is `absent`, else `not applicable`; `N` = units marked
   `present` or `absent`; report `unknown` counts separately).

## The report

- For `Corpus`, run one [refuter](references/audit.md#the-refuter) per cluster of findings against its transcript
  addresses, and run `quotes` with `--run <corpus> --episodes <jsonl>` passing its cited address (`at`) and `role`
  (`"owner"` for owner quotes so `T<n>.s<k>` subagent briefs are flagged as `mismatch`, else `"user"` for subagent
  briefs, `"assistant"`, or `"tool_error"`) to verify every quoted line in `corpus/turns.jsonl` (`exact`, `near`,
  `missing`, or `mismatch`). For `near`, even at score 1, reread the cited turn and quote its exact words or omit
  the quote. Reject or correct any `mismatch` (label a `T<n>.s<k>` subagent brief as a coordinator brief or cite
  the verified owner turn) or `missing` attribution before emitting the report.
- Open with a title line, then: headline findings; each finding with what happened, addresses, the skill line or script
  line it bears on (or `unknown` when historical skill text is unavailable), kind, evidence level, and refuter verdict;
  what worked; proposals naming the finding each answers; and `scope and method` recording the sessions, readers,
  exclusions, and **observed models, effort, and host** (recording `unknown` when a host or transcript does not expose a
  field) for both the analyzed runs and the retro agents.
- Include the binary failure-mode counts: when `recoder` ran, report `k / N` over `present` + `absent` per applicable
  skill or scope with `unknown` reported separately; when `recoder` did not run (open-coding mentions only), report
  `k` mentions out of `M` applicable sessions or tasks and state that non-mentions are unchecked rather than verified
  `absent`. Include any per-skill transition failure table for multi-step skills (reporting `unknown` transition counts
  separately). Route `skill text (specification)` findings to text edits first; route `skill text (generalization)`
  findings to structural carriers (script gate, table, or narrow fresh agent) or automated evals rather than prose
  caveats.
- Run [the privacy reader](references/audit.md#the-privacy-reader) on every passage before output; summarize redactions
  beside the report by category and count (or local run-directory file and line), never echoing the redacted text.
- Output the report as the title on its own line followed by one fenced block whose outer fence is longer than any
  fence inside it. This skill publishes nothing; `<state>/retro/` keeps the private corpus, timeline, and telemetry,
  and `cleanup` neither lists nor removes it.
