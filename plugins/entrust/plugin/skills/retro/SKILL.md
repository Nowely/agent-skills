---
name: retro
description: >-
  Audits runs and host sessions without changing skill or project files: mid-run direction zoom-out checkpoints,
  post-run audits of user requests, plans, and sealed assumptions, single-session telemetry measurement, and
  explicitly requested multi-session retrospectives across entrust or terse sessions.
metadata:
  version: "0.58.5"
license: MIT
---

Independent retrospective and audit workflow for single runs and session corpora. Edits no skill or code files.
`<skill-dir>` is the directory this `SKILL.md` was opened from.

## Choose the route

| Route | When | Steps |
|---|---|---|
| Checkpoint | mid-run zoom-out after a round (regressions half of findings or more, or a planned checkpoint) to pause local tweaks and assess direction | read the user's messages, plan, `rounds.md`, rule/marks, and skill; start `critic of direction`; return ranked hypotheses and wait before another pass |
| Run | post-run audit of the active session (e.g. from `rnd` step 8), or a past session the user named | active session: write `answers.md`, run `request reader` and `auditor`, accepted lenses, `scorecard.md`, `privacy reader`; past session: [audit.md](references/audit.md#past-session-retro) |
| Corpus | multi-session feedback across local Claude Code and Codex logs; runs only on explicit user request, never unprompted by an agent | build corpus, wait for `"go"`, run `timeline`/`process`, `source reader` batches, `refuter`, `quotes`, `privacy reader`, return report |
| Measure | process telemetry (`process.json`) of one in-progress session without building a corpus | `retro.mjs measure [--session <id>] --out <run dir> [--card <card.md>]` |

## Agents

Start each agent fresh in the host's native delegation: it wrote none of the work, gets only the paths it needs (no
coordinator summary, never the expected answer), and runs no edits or external mutations.

- `default`: the route starts it when its condition holds. `offer`: proposed in the plan or checkpoint and started
  only on the user's confirmation.
- Map `Tier` through the active host's adapter ([Claude](../claude/references/models.md),
  [Codex](../codex/references/models.md)). A model the user names replaces the tier. When `orchestrate` is already
  loaded in the session, this table governs its own rows.
- In `Corpus`, run `source reader` in batches of at most 6 sessions at a time.

| Agent | Runs when | Start | Tier | Brief |
|---|---|---|---|---|
| `request reader` | `Run` (active or past session) | default | top | [audit.md](references/audit.md#the-request-reader) |
| `auditor` | `Run` (active or past session) | default | cheap | [audit.md](references/audit.md#the-auditor) |
| `evidence` | `Run`: the work ran sessions under a pre-registered rule | offer | top | [audit.md](references/audit.md#lenses) |
| `combinations` | `Run`: the auditor's table lists a thing dropped on judgement | offer | top | [audit.md](references/audit.md#lenses) |
| `critic of direction` | `Checkpoint`: regressions >= 50% of a round's findings or planned zoom-out; `Run`: `evidence` and `from zero` conditions both hold | offer | top | [audit.md](references/audit.md#lenses) |
| `source reader` | `Corpus`: one per session (or per task in a long one), batches <= 6 | default | cheap | [Reading a corpus](#reading-a-corpus) |
| `refuter` | `Corpus`: one per cluster of findings | default | top | [The report](#the-report) |
| `privacy reader` | any run-directory artifact, user passage, or `Corpus` report leaves the run directory or enters a repository | default | cheap | [audit.md](references/audit.md#the-privacy-reader) |

Act on marks as [what a mark makes you do](references/audit.md#what-a-mark-makes-you-do) requires; your judgement
overrides none.

## Checkpoint and Run audit

- **Checkpoint:** Pass `rounds.md`, each iteration diff and fresh-reader output, the user's messages, the plan, any
  rule and marks, and finally the skill text to `critic of direction` (never `answers.md`). Present its ranked
  hypotheses to the user and pause the edit loop until they choose what to pursue or drop.
- **Run (active session):** Start `request reader` first and apply or record its findings (re-running format/gate checks
  if edits are made). After the last change, write `answers.md` in the run directory from memory without opening files;
  then start `auditor` (without sharing `request reader`'s return) and any accepted post-run lenses, recount any
  touched results, update `scorecard.md`, and run `privacy reader` on any file moving into a repository record.
- **Run (past session):** Follow [past-session retro](references/audit.md#past-session-retro) (no `answers.md` written
  by the retro session; audit that session's transcript, run directory, diff, and prior `answers.md`).

## Reading a corpus

Run `Corpus` only when the user asks to inspect historical sessions. Never invoke `corpus` autonomously on a `Run` or
`Checkpoint` call.

1. Take the user's question. With none, ask: where did the skill fail or limit the work, what worked, and what would
   improve it.
2. Build the private corpus using the script:

       node "<skill-dir>/scripts/retro.mjs" <command> …

   Run `corpus` with `--slug <slug>` and the scope from the user's words: `--session <id>` (repeatable) for named
   sessions; `--plugin entrust|terse`; `--version <v>`, `--since`, `--until` (UTC dates) and `--project <dir>` to
   narrow; `--all-sessions` for every session with a user message. By default the corpus picks every session that
   loaded the plugin; runs of `retro` and historical `prepare-feedback` are excluded and counted (`SELF_RUNS=`). It
   prints one `PROJECT=` line per project, summary counts, and `RUN=`, the private folder `<state>/retro/<date>-<slug>/`.
3. Show the user the sessions in scope (count, projects, `OLDEST=`, and note that Claude Code deletes transcripts after
   30 days unless `cleanupPeriodDays` changes it), the question, and the planned readers (`source reader` batches <= 6,
   `refuter`, `privacy reader`). Wait for `"go"`. A scope changed after approval needs a new `corpus` and a new `--slug`.
4. Run `timeline` once with `--run <run>` so `corpus/timeline.jsonl` indexes every task, owner turn, typed skill, skill
   load, plugin read, draft, subagent, and fork by transcript address (`T3:282`, `T3.s2:198`, `T3.f1:40`, `run:T3.c1`).
   When the question concerns time, tokens, or coordinator context, run `process` with `--run <run>` (add `--card <card.md>`
   if auditing an `orchestrate` card) to write `measures/process.json`. To measure an active session directly without
   a corpus, run `measure` with `[--session <id>] --out <run dir>` (`CLAUDE_CODE_SESSION_ID` when `--session` is omitted;
   opens only that session and writes `process.json` without touching other sessions).
5. Give each `source reader` the question, its timeline slice, and its transcript paths from `corpus/index.json` (in
   batches of at most 6). Require findings with exact addresses, kind (`skill text`, `script`, `environment`), and
   evidence level (`1` line resolves, `2` independent reader agrees, `3` behavior observed/reproduced). A transcript
   event or counter is a fact; a model's explanation of why it acted is a hypothesis and marked as one.

## The report

- For `Corpus`, run one `refuter` per cluster of findings against its transcript addresses, and run `quotes` with
  `--run <run> --episodes <jsonl>` to verify every quoted line (`exact`, `near`, or `missing`).
- Open with a title line, then: headline findings; each finding with what happened, addresses, the skill line or script
  line it bears on, kind, evidence level, and refuter verdict; what worked; proposals naming the finding each answers;
  and `scope and method` recording the sessions, readers, exclusions, and **observed models, effort, and host** for both
  the analyzed runs and the retro agents.
- Run [the privacy reader](references/audit.md#the-privacy-reader) on every passage before output; list removed private
  lines beside the report.
- Output the report as the title on its own line followed by one fenced block whose outer fence is longer than any
  fence inside it. This skill publishes nothing; `<state>/retro/` keeps the private corpus, timeline, and telemetry,
  and `cleanup` neither lists nor removes it.
