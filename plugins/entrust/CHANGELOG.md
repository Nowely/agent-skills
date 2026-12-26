# Changelog

Hand-written per release from the tagged git log. Dates are the tagged commit dates; detailed
forensics remain in the repository references and release notes.

## Unreleased

### Added

- In review reports, **Changes only** shows added and removed lines across filtered files with their totals. Return to the previous reading position, or resize the file tree by dragging its divider or using the keyboard.
- Summary shows the upcoming decision and the current and proposed designs. Open the corresponding blocks from the verdict legend. A target reference goes to the proposed unit and links back to the options that cite it.

### Changed

- When you request a code review without HTML, `review` asks whether to keep the record and diff for a later revision or answer only in chat. Both cover behavior, necessity, design and tests.
- Structural recommendations compare one real edit across both designs, including the cost and behavior to preserve. When you request PR comments, the reviewer checks which actions are already covered by existing discussions.

### Fixed

- In review reports, navigation uses the latest file filter and search. Marking a file viewed respects what is on screen. Evidence marks stay in sync between Decisions, Diff and the export.
- Review keeps pending line comments when you switch lines, flags unsaved comments before export, and preserves deferred answers on empty submission. Conditional answers keep their dependency when a parent is deferred. Keyboard focus stays with the current decision or open panel.
- Back from a line restores the filtered reading view. The structure graph labels each unit with its own verdict and shows block verdicts in the bar. Scenarios distinguish an unspecified reading list from an empty one.

## 0.68.1 — 2026-12-23

### Changed

- Engineering design and review guidance (`engineering` module and `architect`) now checks first-time-reader clarity, explicit names/states, and deep boundaries (linking `architect` to the design standard) while generalizing transition and re-invocation checks beyond UI-specific phrasing.
- `analyst` now keeps implementation details out of requirements while explicitly settling or surfacing material user- or caller-visible boundaries (such as error/recovery surface, in-flight behavior, or message granularity) when relevant to a confirmed scenario.
- `rnd` checkpoints (`gatekeeper` / `critic of direction`) now include an adversarial blind-spot pass covering environment/harness confounds, prior null results, overfitting beyond the active benchmark, and sibling artifacts.
- Simplified delegated brief wording in `orchestrate` and `dispatch` to omit rejected methods, unapproved size targets, or leading hints.

## 0.68.0 — 2026-12-23

- Added `architect`, an iterative, experiment-driven architecture skill (`Interactive` or opt-in `Delegated`) that compares the current design, simpler/deletion paths, and alternatives using real code and isolated reversible prototypes outside the repository without mutating the active working tree.
- Engineering design and review guidance now flags unrequested restrictions and unused ceremony, checks delayed responses, callback/caller churn, caller-context switches, equivalent normalized inputs, dependent post-write step failures, observers after an unrelated edit, multi-cause aggregate flags, and unchanged callers (preserving explicit baseline continuations).
- `orchestrate` and `dispatch` now require neutral briefs free of rejected methods, unsolicited hints and leading nudges, update linked tasks before dependent work proceeds, require owner agreement before switching engineers, and run a fresh reviewer on cumulative post-rework diffs; `dispatch` also rechecks disputes on final revisions.
- `analyst` and contract handoffs now record what evidence establishes and where it applies, track assumptions separately from verified facts, document pass/fail boundaries, limit acceptance criteria to confirmed requirements and caller guarantees (omitting details a valid alternative can skip), and record approved technical decisions with scope.

## 0.67.0 — 2026-12-22

- When an engineer cannot open `contract.md`, `dispatch` relays applicable decisions and exclusions verbatim with their status and scope, and shares permitted facts separately with their sources. The analyst distinguishes confirmed and proposed exclusions. Review and design keep proposals optional at any status.
- For changes to shared or disputed boundaries, user steps or state transitions, `orchestrate` and `dispatch` compare the current behavior, the engineer’s recommendation and a simpler option on one example. The engineer checks the first working change against the plan before building on it.
- `review` and reviewers working with `orchestrate` or `dispatch` now trace relevant transitions through the test setup and assertions. They flag inputs or event orders that can hide regressions, including failed refreshes and calls from existing consumers.

## 0.66.0 — 2026-12-21

- Use `dispatch` for long tasks when you want the lead to coordinate decisions and hand implementation and checks to subagents. The existing `orchestrate` mode still keeps the lead on the core change.
- `orchestrate` and `dispatch` now ask reviewers to check what users can see or do while a response is pending. `review` includes this in its behavior checks.

## 0.65.0 — 2026-12-21

- `analyst` maintains one `requirements.md` with relevant images and source links. `orchestrate` links to the updated description, summarizes changes and relays decisions. Ask for inline text to get the same wording in chat.
- Separate review handoffs keep authorized supporting files with the task and identify unavailable sources.
- `rnd` tracks open goals across changes of direction and reuses approved evidence. `retro` now collects the auditor’s own findings before disclosing the lead’s assessment.

## 0.64.0 — 2026-12-20

### Changed

- `rnd` distinguishes a local repair, a diagnosis, a skill change and a controlled comparison. Repeated failures under a clear rule prompt a change in how the work is done.
- A fresh recipient tests substantial handoffs. When a study stalls or would expand, a separate critic first considers the request and agreed conditions, then reviews the proposed next step. Work continues within existing approvals.
- Skill development no longer requires a line-by-line account of lost text or an automatic post-run audit. The format checker, comparison commands and standalone `retro` remain available.
- `retro` checks complete outgoing files and comments for private information. Local scratch files that stay in the run directory are excluded.

## 0.63.0 — 2026-12-20

### Added

- Invoke `/entrust:orchestrate` or `$entrust:orchestrate` to keep the main agent on the core change and delegate when it saves time or keeps noisy output out of context. It reuses `analyst` for open requirements. One fresh reviewer checks complexity and behaviour on substantial changes by default.

### Changed

- `analyst` now leads with a draft you can share. It checks linked decisions and design comments, keeps supporting detail with the relevant change, and asks about choices that affect the outcome. When you answer, it updates the same draft. Settled tasks need no separate wording confirmation. In long handoffs it sends the draft’s location and keeps questions inline when they fit.

### Removed

- Removed the legacy `coordinate` skill; use `/entrust:orchestrate` or `$entrust:orchestrate` for native subagent delegation.

## 0.62.0 — 2026-12-18

### Changed

- For material choices, `coordinate` compares a narrow fix with one independent design before asking for a decision. It explains the consequences for the same caller and keeps equivalent implementation choices with the team.
- `analyst` distinguishes confirmed commitments from existing behaviour. The coordinator keeps unresolved choices open, preserves agreed placement and updates affected checks when a decision changes.
- The first `critic` review receives decisions and expected outcomes separately from design advice. The `verifier` probes risky conditions, reports gaps covered only temporarily and checks neighbouring tests when permanent coverage changes. The coordinator resolves blockers and reports remaining gaps before handoff.
- `rnd` adds lean study guardrails: check prior null results first, favor structural changes over prose tuning, keep candidate wording task-neutral, verify baselines fail before comparing variants, measure delivered artifacts end to end, and pre-approve `critic of direction` for auto-triggered Checkpoints.
- `retro` extends `Checkpoint` (`critic of direction`) to trigger on consecutive null rounds, ceiling baselines, or budget limits and return an explicit `continue` / `narrow` / `stop` gate verdict.

## 0.61.1 — 2026-12-15

### Breaking

- Require explicit six-column rows (`id | adapter | model | role | writes | tokens`) in `agent-run.mjs --plan`, declare Codex models native-capable alongside Claude so `native` works under both hosts, and include the adapter in `AGENT=` output lines.

### Changed

- `coordinate` agrees roles, models and effort once. Independent tasks can run in parallel, including multiple top-tier agents, within host capacity and explicit owner limits. Estimates no longer become launch budgets.
- Coordinators delegate complete questions, reuse current evidence across handoffs and inspect the sources needed for their decisions without a reading quota.
- A delegated analyst may use one inexpensive, read-only helper for broad searches outside the direct team. The helper cannot delegate further. Explicit limits on the whole team still apply.
- `coordinate` now assigns code, refactoring and test changes to a top-tier model by default, even when the coordinator uses a lighter model. Mechanical work keeps its lower-cost default.
- Make `codex/references/models.md` the single source of truth for Codex effort defaults (setting `Sol` review, refutation, and judgement to `high` and replacing the duplicated table in `codex/references/parity.md` with a link).
- Frame `review`'s `diff --git` patch requirement and diff/archive hints VCS-neutrally (`git`, `jj diff --git`, `hg diff --git`, or equivalent for other VCSes).

### Fixed

- When a correction cannot reach an active external worker, `coordinate` verifies that it stopped and checks partial changes before passing the correction to the next authorized run.
- Owner corrections supersede earlier decisions in the shared contract. Affected agents receive the update, handoffs lead with blocking gaps even after a positive review, and syntheses retain a reviewer's alternative and verification limits when a later decision diverges.
- `coordinate` keeps agreed outcomes and role restrictions across handoffs and task switches. It flags checks that can pass while the requested behaviour still fails.
- `retro` now counts writes against confirmed workspaces. A failed `init --run`, an unrelated command's output, or an external ledger no longer makes the project itself a run directory.
- `retro` checks all exact quote matches before considering approximate ones. Reviewers verify approximate matches against the original turn before quoting it.
- `coordinate` asks for team approval before the first agent starts, including a critic consulted before the implementation plan.
- `rnd` checks the file and anchor of Markdown links with titles. A link correction that preserves the visible text no longer counts as a lost line.
- `rnd` reports a missing description for YAML nulls and comment-only values. Quoted and folded text stays literal.
- Remove hardcoded Codex host model naming from the shared `proxy` skill and reference pages.
- Remove the inaccurate "no state directory" exit-2 claim from `cleanup.mjs --help` (`--list` exits 0 when no state directory exists).

## 0.61.0 — 2026-12-11

### Breaking

- Retire and remove the `orchestrate` skill (`coordinate` is now the single primary coordinator workflow).
- Remove `--card` and card-row auditing from `retro.mjs` (`process` and `measure`), replacing card-path run detection with `run.mjs`, `capture-check`, and `--out` workspace detection, and drop `card.md` from `modules/workspace/run.mjs`.
- Remove the `/entrust:orchestrate` auto-trigger from `claude` and the `## The foreman` sections from `claude` and `codex`.

### Changed

- Add lean host- and VCS-neutral guards to `coordinate`: concurrency caps (`<= 6` active, `<= 1` `top`) with 3x/99% pause triggers, parallel-writer checkout safety with immediate temporary worktree cleanup, `unknown` handling for cut returns and unexecuted checks, fresh-only verification/critique, and unanimous-batch spot-checks.
- Update `cleanup` session detection to match both `entrust-live-*` and historical `orchestrate-live-*` live-test scratch directories.
- Add a dedicated `refuter` brief (`stands`/`weakened`/`refuted`/`unknown` verdicts and mark-handling rules) in `retro`, and require re-running `request reader` on the updated delivery after step-8 edits before sealing `answers.md`.

### Fixed

- Check supplied `at` addresses, speaker `role` (including `"owner"` rejecting `T<n>.s<k>` subagent briefs), and `transcript_kind` in `retro.mjs quotes`, flagging attribution mismatches and preventing earlier duplicate phrases from shadowing cited turns.
- Fix `rnd`'s `check.mjs` gate to refuse `retired` citations pointing into the before-edit copy or dispositions file, print `FAIL` on unparsed dispositions even with zero lost lines, report missing skill directories before `--installed` containment checks, and clarify the quote line-window direction.

## 0.60.1 — 2026-12-11

### Changed

- Upgrade `retro` corpus and run audits with open-to-axial coding, first-upstream-failure attribution, optional `recoder` (`present`/`absent`/`not applicable`/`unknown`) and step-transition tables, `specification` vs. `generalization` triage, post-edit gating before sealing `answers.md`, and accurate `timeline`/`quotes` scope notes.
- Expand `rnd` research, writing, and reflection steps with synthetic `dimensions -> tuples -> inputs` cases, minimal agentic repros, criteria-drift caution, `dev`/`held-out` LLM-judge `TPR`/`TNR` validation (keeping `unknown` in denominators and min class support), out-of-scope defect triage, and flat-note record mapping.

## 0.60.0 — 2026-12-10

### Breaking

- Remove the unused `swarm` skill and move multi-agent external run state directories from `<state>/orchestrate/<project-slug>/<run>/` to `<state>/external/<project-slug>/<run>/`, dropping legacy forwarder stubs under `skills/orchestrate/scripts/`.

### Added

- Add model-invocable `analyst` (`top`-tier task analysis, real API/UX stress-testing, decision-tree grilling, and persistent `<run>/contract.md` output for `coordinate`, `design-to-code`, and `review`).
- Add non-skill shared modules under `modules/adapter/` (cross-host model routing, external launcher, drivers, mailbox, five-field schema) and `modules/workspace/` (run workspaces, `capture-check.mjs`, checkpoint and recovery conventions).

### Changed

- Rewire `codex`, `claude`, `opencode`, `proxy`, `advisor`, `coordinate`, `orchestrate`, `analyst`, `design-to-code`, `review`, `rnd`, `retro`, and `cleanup` to `modules/adapter/` and `modules/workspace/`; confirm with the user before `coordinate` launches `analyst`, and consume `<run>/contract.md` when present in `coordinate`, `design-to-code`, and `review`.
- Teach `/entrust:cleanup` to surface inactive `<run>` workspaces for user-selected deletion (auto-suggesting only empty scratch shells and keeping `.cleanup/` snapshots and active workspaces), move `proxy`'s script, reference, and schema into `skills/proxy/`, and isolate `latest`/`list` from scratch-only temp runs.
- Preserve `Status` and provenance (owner decisions, verified facts, and unconfirmed proposals) across `<run>/contract.md` handoffs into `coordinate`, `design-to-code`, and `review`, add an interactive `Status: draft` pause in `analyst`, justify `analyst` offers in one sentence, and align `rnd` research records with each repository's storage format.

## 0.59.0 — 2026-12-10

### Breaking

- Rename `prepare-feedback` to `retro` (removing the old skill name), move private corpus storage to `<state>/retro/`, and allow agents to invoke `retro` for in-session checkpoints and post-run audits while keeping multi-session corpus scans gated on explicit user approval.

### Changed

- Extract post-run reflection, direction critique, and privacy checks from `rnd` into standalone `retro` without loading `orchestrate`, unify `rnd` and `retro` agent tables around host adapter tiers (`cheap`, `top`), and require research reports to record observed models, effort, and host.
- Align `coordinate` with the shared `## Agents` table format and resolve its model tiers through the `claude` and `codex` adapter model tables instead of duplicating model names inline.

### Fixed

- Sync `entrust` manifest and `README.md` descriptions with current skills (`retro`, `coordinate`, `$entrust:` Codex triggers, and `cleanup` leaving `<state>/retro/` untouched), remove a repo-local path from `rnd`, and clarify historical research pointers.

## 0.58.5 — 2026-12-10

- Add `agents/openai.yaml` (`allow_implicit_invocation: false`) to the six explicit-only skills (`advisor`, `cleanup`, `coordinate`, `prepare-feedback`, `review`, `swarm`) so Codex matches `disable-model-invocation: true`.
- List `coordinate` in `plugins/entrust/plugin/README.md`.

## 0.58.4 — 2026-12-08

- Clarify direct-first design and scoped checks for approved `entrust:coordinate` follow-ups, including when a critic or verifier is needed.

## 0.58.3 — 2026-12-07

- Ground `entrust:coordinate` plans in real consumer calls, separate requirements from implementation proposals, and clarify critic inputs and when to reassess a verdict.

## 0.58.2 — 2026-12-05

- Update `entrust:coordinate` to review direction, blast radius, and readability before line-level correctness, and stop fix rounds that grow the diff, touch adjacent code or shared helpers, or inflate tests.

## 0.58.1 — 2026-12-05

- Refine `entrust:coordinate` role tiers and reasoning effort, preserve approved file placement in briefs, and strengthen verification and code review.

## 0.58.0 — 2026-12-05

- Add the user-invoked `entrust:coordinate` skill alongside `entrust:orchestrate` for side-by-side field testing.

## 0.57.0 — 2026-12-04

### Added

- Support semantic `meanings` tracking for skill Markdown pages (with `witnesses`, `report.mjs witness`, `check` coverage warnings on new lines/tables/frontmatter, and per-block printout totals) plus script job and `process.exit(...)` coverage checks in skill reviews.
- Add semantic continuation baselines (`previous`) for whole-skill reviews so `carry` preserves moved Markdown blocks cleanly by line mapping without forcing full re-reviews when linked units change.
- Add `report.mjs export <review.json> <answers.json>` for idempotent export generation from chat answers, alongside decision cards (variants + recommendations) for owner choices and fact/evidence cards for non-owner resolvers.

### Changed

- Default whole-skill reviews without a prior baseline to `multi` mode with an independent meanings helper, while defaulting continuations (including after `rnd` changes) to single-reviewer continuation.
- Connect `rnd` and `review` into a mutual cycle (step 7 offers a review; step 6 verifies exported review answers), tighten `rnd`'s preservation gate to count only `<dir>` and linked skill pages (excluding sibling skills), and avoid re-opening decided matters without new facts.

## 0.56.1 — 2026-12-04

### Added

- Add `prepare-feedback measure --session <id> --out <dir>` (defaulting to `CLAUDE_CODE_SESSION_ID`) to extract single-session `process.json` telemetry directly without a full corpus scan.

### Changed

- Split `orchestrate` guidance by workflow phase (`SKILL.md`, `launch.md`, `results.md`, `answer.md`, `plan-cases.md`, `mechanical-edit.md`), store plans and standing permissions in the run card (`init --plan`, `add standing`, `NEXT=` hints), version per-attempt hand-off files, and track `stopped`/`idle`/`ended` states.
- Structure worker briefs into four concise sections, keep user-requested team sizes and standing lines, resolve contradictory open items before committing/pushing, and prevent shared-checkout workers from running repo-wide commands.
- Expand `prepare-feedback process` metrics (`input_share`, card-to-launch joins, hand-back events, redirect/`tee` write detection, real command checks vs. prose mentions) while excluding expected `return.mjs` and `entrust:relay` calls from top-tier noise warnings.

### Fixed

- Resolve `capture-check.mjs` runs cleanly from ledger paths or `ENTRUST_TEMP_CONTEXT` using `node`-prefixed commands, validate full `return.mjs` status fields strictly, and detect `fork` subagents accurately in `prepare-feedback measure`.

## 0.56.0 — 2026-12-04

### Added

- Add `card.mjs` (`init`, `add`, `show`, `check`) for structured `orchestrate` run cards with a compact resume view and completion checks, and record verbatim user requests (`card.mjs add request`) alongside temp-dir brief files.
- Add `return.mjs` (`--file`) to enforce five-label agent returns inside temporary run directories, paired with concise hand-backs (`roles.md`).
- Add `prepare-feedback process --card <card.md>` transcript-to-card launch parity checks alongside per-category coordinator context and per-agent tier, fork, return-size, and cache-pause reports.

### Changed

- Agree approvals once on `plan.md` with cheap read-only roles covered as standing approvals, adopt "executor" (cheap tier) and "source reader" roles, default advisors to top tier under `orchestrate`, run verifiers before commits, and measure runs where supported before final answers.
- Forbid `fork` subagents and redundant Agent effort parameters in the Claude adapter, refine `results.md` continue-or-fresh rules, and move `orchestrate` temporary files/briefs out of persistent coordinator context.

## 0.55.1 — 2026-12-03

### Added

- Support OpenCode Desktop CLI discovery and model-store reading across Linux, Windows, and multi-app macOS installs, plus `--catalogue` and `--family <name>` flags on OpenCode `status`.
- Add an owner-selected single-worker `orchestrate` route for small reversible metadata edits.

### Changed

- Wait up to five seconds for cold OpenCode 2.4 model catalogues to settle in `status` and worker checks (`CATALOGUE_SETTLED`, `DESKTOP_NOT_OFFERED`), retry transient HTTP 503 errors, make `MODEL: inherit` wait for the exact configured model, and resolve named model families from live catalogue metadata.
- Clarify `review` coverage-statement scope citations and route named `orchestrate` models through the owning adapter's model catalogue.

### Fixed

- Correct `0.55.0` notes: reproducing-action handoffs, keyboard phase focus, and the `<= 12`-step per-phase cap shipped in `0.54.0`, while `0.55.0` introduced the single-worker mechanical-edit route in `orchestrate`.

## 0.55.0 — 2026-12-02

- On macOS, Entrust can start OpenCode with only Desktop installed. If both installations are available, it uses the bundled Desktop CLI when its stable version is newer. Status and run reports show the selected CLI.
- OpenCode workers retry catalogue reads for up to five seconds when the requested model or variant has not loaded. `status --catalogue` refreshes the snapshot and reports that its completeness is unknown.

- In a retro, rnd checks whether the question studied could change the outcome the owner wanted. For a speedup, it bounds the possible saving against the elapsed path to acceptance.

- Review handoffs carry the reproducing action and expected consumer result into the fix plan.
  Orchestrated deliveries tie promised evidence to the revision handed over. Design work traces a
  named behavioural reference through its interaction and leaves unobserved states open.
- Opening a phase step or transition with the keyboard focuses the revealed answer and scrolls its heading into view.
- Added review exercises for rechecking findings after a revision, verifying the evidence behind a keep decision and distinguishing a callback observation from a downstream result.

## 0.54.0 — 2026-12-01

### Added

- Add whole-skill review support (`references/skill.md`) with "As prose" Markdown views, "By meaning" script cards (flags, exits, calling steps), skill revision obligation-loss tracking, `actor` lanes/matrices (`user`, `session`, `script`, agents), session `confirmedBy` run evidence, and outside line citations via `report.mjs ground`.
- Show verdicts and a route picker at the top of Review summaries, with phase-grouped steps, conditions, returns, obligation losses, and responsive narrow-screen stacking.

### Changed

- Extend `report.mjs ground` to catch unsupported options in closed-parser Node examples (including conditional flags like `--installed`), compact Lanes helper steps alongside session rows, match retitled routes across revisions, collapse bulk citation folders, and localize built-in route actors in Russian printouts.
- Require attributable fact-level retirement decisions and exported answer integrity checks in `rnd/SKILL.md`, and enforce `<= 12`-step compact phases for skill reviews in `review/SKILL.md`.

### Fixed

- Preserve keyboard focus and accessible expanded state on the review route picker, support indented headings in the prose view, and stop `carry` from assigning stale verdicts to ambiguous duplicated blocks across revisions.

## 0.53.2 — 2026-11-30

- orchestrate presents plans with short bold section labels and nested lists, and lists each agent by model and effort before its
  role, ordered within the model family's tiers. The live gate checks registered agent IDs without requiring fixed
  section labels, so it no longer reports missing labels; it counts numbered agents beside tables and effort text.
- Plans number main steps, split independent actions, results and constraints into list items, group related
  constraints, start actions with concrete verbs, keep role names brief, omit the default profile and inapplicable
  critics, and link the card with a short label while retaining its exact path. Plans show the concrete effort,
  proposing one for approval if the inherited value is unknown.
- Plan boundaries separate read and write permissions, list applicable shell and tool restrictions, and place the
  card link with temporary writes. Actions beyond those permissions require approval before execution.

## 0.53.1 — 2026-11-30

### Changed

- Display idea proposals and recorded sources directly beside answer controls and in the context panel, keep unchanged code quotes single-line with horizontal scroll, and clarify Decisions sub-tab accessible count labels in English and Russian.

### Fixed

- Restrict Diff keyboard shortcuts to visible headings below sticky headers, cancel pending scroll/focus transitions during navigation or cancelled searches, and walk `j`/`k` cleanly across non-adjacent multi-block items.
- Fix "Show all files" to clear hidden-file filters, open known blocks for not-applicable Show in Diff links without answering them, and avoid unbounded diff iteration on out-of-range addresses.

## 0.53.0 — 2026-11-29

### Changed

- Rename the Review "Code" tab to "Diff" (`#diff/...`, `g` then `f`; `#code/...` links no longer open it) and standardize "Proposed fix" («Исправление») labels across margins, cards, and printouts.
- Redesign Summary and typography to open with verdict, recommendation, and separated requirement states on a 5-step type scale (`12`–`22` px) with `76`-char prose measures and horizontally scrollable code excerpts.
- Replace stacked buttons on finding and idea cards with compact inline answer buttons, keep full card text visible instead of truncating at three lines, and highlight kept blocks that still hold open review items.

### Fixed

- Unify directory-first file ordering across the tree, Diff view, `j`/`Shift+J` navigation, search, and no-JS output, and anchor unattached items to changed blocks so they remain reachable in keyboard navigation.
- Fix live open-decision counts in Decisions sub-tabs, stop hiding "Viewed" files that still have open decisions, show "Export answers" once all items are decided, and emit canonical ASCII line ranges (`path:3 (base)`, `path:12-14`) in exports.

## 0.52.3 — 2026-11-29

### Added

- Run `rnd`'s request reader independently at step 8 of Create and Change workflows before `answers.md`, resolving or reporting every standing `part`, `not met`, or `unknown` row.

### Changed

- Track unplanned promises and started side-work as persistent lines in the step-2 messages file and verify completion of both planned and ad-hoc items with the `rnd` auditor before closeout.
- List the direction critic as a triggered row in `reflection.md`'s lens table with explicit read boundaries instead of running it as evidence.

## 0.52.2 — 2026-11-29

### Added

- Add an explicit `rnd` Retro route (steps 1, 2, "A retro", and step 9) that leaves studied skill files unchanged, records `scorecard.md` in the target skill record or run directory, and drops the upfront `prepare-feedback` prompt.

### Changed

- Require iterative `rnd` plans to state an explicit stopping round (user-overridable) and run the completion auditor after writing `answers.md` on every Change workflow.
- Record English paraphrases of user messages cleanly during research runs and keep owner quotes exact with unconfirmed check status preserved in retro reader outputs.

## 0.52.1 — 2026-11-29

### Added

- Add an independent request reader (`request.md` vs. delivered artifact) to `rnd` retros so `part` and `not met` gaps lead the report.
- Require a pre-run rule critic on the strongest tier before confirmatory `rnd` comparisons to catch confounding criteria.

### Changed

- Track round regressions in `rounds.md`, invoke the direction critic before another pass when regressions reach half of findings, compare evaluations only within a single evaluator pass, and exclude `DECISIONS.md` from installed plugin packages.

## 0.52.0 — 2026-11-28

### Breaking

- Rewrite `rnd` compactly (~8,200 chars vs. ~19,900) and consolidate references into `writing.md`, `research.md`, and `reflection.md`, removing `analysis.md`, `checks.md`, `critics.md`, `hosts.md`, `plan.md`, and `structure.md` (links to removed pages break).

### Changed

- Keep `rnd` run directories strictly in temporary folders outside the repository, run a privacy check before exporting/publishing artifacts, resolve `<skill-dir>` from the opened `SKILL.md`, and track `sources.md`/`scorecard.md` per run without mutating prior runs.
- Streamline `rnd` subagents into one Agents table, run a single fresh-reader pass plus conditional reflection lenses and prepare-feedback retro guidance (`reflection.md`), state default `unknown` handling in `research.md`, and enforce fact preservation rules and per-host format checks.

## 0.51.0 — 2026-11-28

### Breaking

- Advance review exports to schema 9, adding `revision` and `checks` (`Your check results`, recording Pass/Fail/Could not run/Observed results and notes separately from decision counts).

### Added

- Support execution flows and state machines (`links`, `kind: "states"`, `stops`, `findings`, `questions`, `confirmedBy`) in `review.json` with interactive flow diagrams and state tables (`#summary/route1/step2`) in Summary › How it works.
- Add `report.mjs ground <review.json> <repo>` to verify record quotes against exact git commits and compare changed production entry points against documented routes.

### Changed

- Confirm test checks only when their revision matches the passport `head`, display `whole` explanations beside verdicts and in printouts, pass explicit checkout paths to `check`/`render`, and warn cleanly on `existing` units.

### Fixed

- Fix quote matching inside strings and prose apostrophes, route diagram back-edge anchoring, `Ff_` ID prefixes, narrow-viewport Details table scrolling, and cross-module member-call tracking in `ground`.

## 0.50.0 — 2026-11-28

- rnd adds a research-only route and an installed research method, with comparison guidance and support for delegated approved plans.
- The repository rules file is named `AGENTS.md`, the name hosts load, with the pointer line kept.
- rnd keeps a record of the research run: the owner's direction, the decisions and the dispositions of the preservation gate.
- rnd's checks run when their result could change an answer or the plan, give every check session its own copy of the tree, leave a practical run on the user's task where the task is, and fix an impossible statement before the other sessions start.
- rnd counts an unconfirmed mark as `unknown` with its effect on the verdict stated beforehand, and the review protocol stops again to agree on a next step.
- rnd's Research route shows its plan and waits for the user's word before any session or agent, changes no file of the skill, opens its result with the answer and what it rests on, and runs the reader of the user's words.
- rnd's description names research, evaluation and comparison of skills and lists what it is not for; its scope line covers research about skills.
- rnd asks about words of the user that do not fit the design, and a child agent passed a scope needs the paths of the approved plan and of the user's saved word, else it returns its plan with its questions.
- rnd's Create step 3 and step 4 hold only their gates, with the list of what a plan shows, a parent's scope and the architecture critic's verdicts on plan.md and critics.md.
- rnd writes Change's finish as its own step 9, with the judge's brief as three paths and the correction's limit. Two trial Change sessions, one without and one with a sentence in the plan naming the judges, still delivered without their judges and close-out.
- rnd's description puts creating and developing a skill before researching one.
- rnd's selection check runs only when the skill must be selected unnamed, once for each kind of request on the host and model in use, and its result holds for them only.
- rnd's small change no longer writes a close-out, which held nothing the result's first bullet lacks.

## 0.49.0 — 2026-11-28

### Added

- Add `rnd` skill (`skills/rnd/`) for creating, updating, and researching skills: structured Create, Change, Repair, and Research routes with user-message tracking, source provenance, architecture/quality critics, fresh-reader verification, and post-run reflection (`references/reflection.md`, `analysis.md`, `checks.md`, `critics.md`, `plan.md`).
- Add `rnd/scripts/check.mjs` checking common and host-specific (`Claude`) skill rules plus pre-edit snapshot preservation (`--against <directory snapshot>` requiring `moved` or user-approved `retired` dispositions for removed lines).

### Changed

- Share `rnd` common and Claude skill validation rules with `scripts/skills.test.mjs`, enforcing `name`/`description` spec bounds, direct `SKILL.md` links to every file in `references/`, and package containment.
- Add user-request coverage checks at delivery across routes (except Repair), flag missing evidence as `unknown`, track `questions.md` self-audit and lens scorecards, and reply in the user's message language.

## 0.48.0 — 2026-11-27

### Breaking

- Require every review requirement to quote its source (`{at, quote}` or mockup ref), keep unconfirmed `author`/`contract`/`assumption`/`question` sources distinct, require variant recommendations (`No clear recommendation` if none), and require `does` on every block.
- Advance review exports to schema 8 (`end`, `from`, `to`, and `quote` on passage selections) while retaining stored `0.47` page answers, and remove the full-file audit print view (the saved diff and record form the trail).

### Added

- Add continuation reviews via `report.mjs carry <previous/review.json> <review.json>` to reuse unchanged kept blocks (`carried`), re-check modified files/units, carry over matching local answers, and record `replies` to prior comments.
- Add end-to-end behavior `routes` (`#summary/route1` flow diagrams and linked step navigation) plus selection comments (`c` shortcut) spanning diff lines or report paragraphs.

### Changed

- Streamline the Code toolbar, collapsible «Files» rail, single-line file header, requirement route/unit panels, picture viewer fit/close interaction, Coverage breakdown, and `whole` justification for large uniform blocks; move detailed review planning into `references/plan.md`.

## 0.47.3 — 2026-11-26

### Changed

- Run `orchestrate`'s plan critic on the host's strong model (`Opus` in Claude Code, `Sol` in Codex) for both pre-work planning and a fresh post-worker diff read (keeping workers, verifiers, and foreman on the executor tier).
- Continue verifier threads on fix rounds to check only each fix's diff and before/after test evidence, and inspect cited code before overriding critic objections.

## 0.47.2 — 2026-11-24

### Changed

- Challenge unrequested concepts against existing code via the plan critic (pre-work for multi-worker plans; after diffs introducing concepts on single-worker plans) with concrete failing acceptance checks.
- Focus verifiers on breaking changed behavior (up to 3 attempts), checking narrowed/removed behavior, and reporting unrelated defects separately, while passing verbatim user requests to critic and verifier briefs.

## 0.47.1 — 2026-11-24

### Changed

- Default standard orchestration roles to `Terra` (Codex) and `Sonnet` (Claude Code) inheriting the coordinator's effort regardless of coordinator model (asking when effort is unknown), and drop repeated `card.md` paths from phase updates.

## 0.47.0 — 2026-11-23

### Breaking

- Require a `sameAsFresh` consumer lifecycle journey (or an explicit `"lifecycle"` reason in `design.json`) for complete `design-to-code` checks, and update width/opener diagnostics (`journeys[].failed` now names the `sweep.from` start width).

### Added

- Support attributing column shifts across adjacent landmarks cleanly, matching unique single-digit landmarks to nearest bounding boxes, verifying data lifecycles via `dataFields`, and mapping opener targets via Playwright accessibility snapshots.
- Allow reporting verified external blockers alongside actual `fail` status without marking work done, stop invalid ledger entries from marking journeys, and move `card`/`stateful` benches into the offline test suite.

## 0.46.2 — 2026-11-22

### Changed

- Consolidate `orchestrate` Verification rules (and link them from the OpenCode adapter) so verifiers never receive writers' returns on edits and independently re-derive workers' findings on read-only tasks.
- Explicitly include the minimum plan critic and verifier alongside targeted review in the speed profile (`references/plan.md`), and note dropped roles on cards when approved by the user.

## 0.46.1 — 2026-11-22

### Added

- Add real-run setup and collection helpers (`setup`, `collect`) to hash baselines outside the project, launch Chromium cleanly, wait for active checks, diff changes, and capture Codex rollouts.

### Changed

- Group design-to-code deviation entries per cause across frames using `landmark` lists, and propagate missing-text vertical shifts (`presence` entries) down affected columns within matching width bounds.
- Instruct Codex sessions to wait a full estimated check duration when polling `design.mjs check` instead of issuing short 1-second loops.

## 0.46.0 — 2026-11-22

### Breaking

- Restrict `/entrust:orchestrate` strictly to coordination (planning, briefing, decisions, synthesis); coordinators no longer read files whole, edit trees, or run project tests directly, and persist approved cards/decisions in `$TMPDIR/card.md`.
- Replace split and completeness critics with a mandatory pre-write plan critic plus post-work verifier (and an architecture critic for new concepts, contract changes, irreversible actions, or multi-option designs).
- Invoke external providers/models only when explicitly named by the user (`adapter-status.mjs` runs only on demand), remove forced cross-provider quotas, and simplify answer checks to two reads max without `sha256` manifests.

### Changed

- Condense `orchestrate/SKILL.md` from 15,507 to 7,997 characters across `plan.md`, `roles.md`, and `external.md`, and document in README to re-run `/entrust:orchestrate` if Claude Code resumes in a new process.

## 0.45.0 — 2026-11-22

### Added

- Add experimental `entrust:design-to-code` skill and optional Chromium layout/width-sweep/journey checker (`scripts/design.mjs check design.json`, `boxes`, `--quick`, `sameAsFresh`, `out/handoff.md`) for matching Figma specs or screenshots across breakpoints and overlays.
- Require single-DOM elements with container-query breakpoints and component-scoped CSS (no global kit overrides), logging spec/data gaps in `deviations.json` (`pending` until owner decision).

## 0.44.0 — 2026-11-20

### Breaking

- Advance review exports to schema 7 (`multiple: true` checkboxes exporting multi-pick `variants`), while keeping local browser storage decoupled so `0.43.0` saved answers still load.
- Reject self-referential citations in `check` (claims must cite external evidence or code rather than their own entry text or descriptions).

### Added

- Support incremental re-reviews against prior review records and owner exports (`range-diff`, preserved retirements, carried tradeoffs), and treat package lockfiles and generated files as single manifest-checked blocks.
- Separate fact/evidence counts (`answered N of M, not verified`) from decision counts (`Decided N of M`), protect unreadable saved browser answers with explicit copy-before-overwrite controls, and scope multi-reviewer mode by risk rather than diff size.

### Fixed

- Close the Code purpose menu on Esc cleanly, update group and Code open counts dynamically on conditional answers, wrap long unbroken paths/code spans, and show both total and filtered block counts per question.

## 0.43.0 — 2026-11-20

### Breaking

- Require at least two variants with documented consequences on every decision question (`check` fails otherwise).
- Redesign review HTML reports (`scripts/page/runtime.js`, `page.css`, `decisions.mjs`) into Summary, Decisions cards, Code margin diff (`j`/`k`/Viewed), and Details tabs; replace free-text selection annotations (`annotations.mjs`) with diff-line and paragraph comments.
- Advance export to schema 6 (`review-report:6:<key>`, discarding pre-0.43 stored answers) and replace custom JSON catalogs with built-in English/Russian localization (`language`, `report.mjs labels` removed).

### Changed

- Support staged comparison across source contracts, peer code, and test claims in `entrust:review`, shrink report HTML (~56% smaller via CSS token classes and bounded DOM virtualization), unify no-JS/print document rendering, escape arbitrary IDs safely, and handle question-less records cleanly.

## 0.42.0 — 2026-11-18

### Breaking

- Advance review exports to schema 5: require an explicit `kind` on every question, read comments from `notes` (dropping `questions[id].note`), replace `counters`/`remainingCount` with `choiceStats` and `validAccept`/`validDefer`, and export passages as `{quote, where, note, proof}` instead of `anchor`.
- Require custom language catalogs to translate updated storage/counter/tree/Code-navigation labels, `source.each`, `annotation.added`, `choice.filter-editing`, `export.storage-explanation`, and `decision.*` keys, and reject invalid language tags instead of falling back to English.

### Changed

- Redesign interactive review reports around a warmer editorial layout with a 1600 px diff canvas, compact 90 ch choice prose, visible attention code without expanding every block, Code navigation by file or recorded unit, and shared non-empty source-set grouping.
- Track `waitingForParent` and `factAnswerStatuses` separately from deferrals and drafts in schema-5 exports, keep focused cards anchored during state updates, deduplicate controls behind `choiceStats`, and compact file-tree lines with persistent resize state.

## 0.41.0 — 2026-11-17

### Breaking

- Advance decision export schema to schema 4 (`variant_draft`, `applyWithoutVariant`, `factAnswers`, drafts, not-applicable children, zones, and passage/card comments); records using new fields require translated UI catalog keys.
- Align plugin version `0.41.0` across `plugin.json`, every `SKILL.md`, and the driver.

### Added

- Redesign `entrust:review` interactive reports around owner decisions: unified Choices workflow (direct radio decisions, compact inline comments, `factAnswers`, and subtabs), Overview passport/architecture summary, Checks, deep links, full no-JS change map, and owner/auditor print profiles.
- Bundle offline Shiki syntax highlighting (`scripts/vendor/shiki.mjs`, light/dark/auto themes), add multi-select purpose filters across tree and map, copyable `path:line (revision)` source popovers, screenshot viewer, and a unified header export dialog (preview, plain text, and JSON).

### Changed

- Update reviewer briefs and `check` validation to classify questions (`decision`/`fact`/`evidence`) with self-sufficient context, confirmed consequences, bases, and explicit unverified limits without mutating legacy records.

## 0.40.1 — 2026-11-16

### Changed

- Format `entrust:review` plans for fast scanning: one-line task/source, diff summary with short hashes, decision table with alternatives, explicit agent models, named checks, output/snapshot handling, limits, and measured sample costs without internal scheduling clutter.

## 0.40.0 — 2026-11-16

### Breaking

- Require a supplied two-sided text diff saved inside `review.json` (`report.mjs scaffold` no longer creates Git snapshots and flags binary, empty, or mode-changed files upfront; older records must be regenerated).

### Added

- Present a concrete mode/scope/agent approval plan before `entrust:review`, add an independent pre-change target-sketch agent and post-refutation critic/verifier (`challenge` entries), and total shared weighed mechanisms.

### Changed

- Evaluate "cleanest" by the resulting design rather than the smallest diff, require unit `reason` explanations (or `question` when unread), treat unapproved author claims as assumptions, recognize project instructions as requirements, and return partial reviews rather than marking unread code `keep`.
- Print only non-kept or unlinked blocks in text summaries while keeping the full map in the HTML report.

### Fixed

- Restore checking that Codex read-run `$TMPDIR` paths resolve to valid directories.

## 0.39.0 — 2026-11-16

### Changed

- Require `entrust:review` to present scope, mode, permissions, and output format for approval before substantive work (reusing prior approvals in `orchestrate`).
- Evaluate "smallest" by resulting structural burden/tradeoffs, require a `reason` on each changed unit (with optional scenarios), analyze connected behavior before mapping lines, return bounded partial reviews when incomplete, and allow explicit multi-reviewer mode alongside the single-reviewer default.
- Label blocks without recorded requirements as unlinked rather than claiming they are unused or safe to delete.

## 0.38.0 — 2026-11-14

### Breaking

- Require `instead` with source citations on added or changed mechanisms in review records (older records without it no longer pass validation).

### Changed

- Verify related changed and unchanged code against shared invariants, separate line counts (`diff`/`test`/`other`) from benefit/tradeoff analysis, and show mechanism cards collapsed by default with recommendations and weight summaries.
- Add passage comment editing, source citations, full-text export, and deletion undo while keeping legacy unanchored comments readable.

### Fixed

- Report Codex runs whose timeout fires during a setup request as timeouts instead of usage errors, wrap long prose on narrow viewports, expand annotation hit targets to 24 px, and add dismiss buttons and hover-pause to notifications.

## 0.37.0 — 2026-11-13

### Added

- Add explicit `entrust:review` skill (and shared `orchestrate` cross-review workflow) to evaluate behavior, necessity, design, and tests across connected code with refuted findings.
- Generate canonical `review.json` records (requirements, current/target architecture, changed-line blocks, mechanisms, findings, open questions, manual checks) and optional standalone interactive HTML reports with file tree, diagrams, choices, passage comments, and English/Russian UI catalogs.

## 0.36.0 — 2026-11-11

### Breaking

- Remove `codexVersionPinned` from Codex reports (`codexVersion` continues to identify the observed server).

### Changed

- Remove checked-in Codex protocol schemas and pinned CLI version in favor of generating schemas dynamically from the local Codex CLI, and include the user's request, route, and approved scope in direct OpenCode and Codex relay contexts.

### Fixed

- Separate schema-checked messages from unmapped responses in conformance totals.

## 0.35.0 — 2026-11-11

### Changed

- Fall back to checking OpenCode for requested Claude models when native Claude and the Claude CLI are unavailable, while preserving explicitly named routes and model versions.
- Add `--catalogue` to OpenCode `status.mjs` to list the full enabled model catalogue when a model is absent from the Desktop picker.

## 0.34.0 — 2026-11-05

### Breaking

- OpenCode `EXPECT` now exits 5 (`unknown`) when no unclipped match proves success and any output may be truncated (`(no output)` matches only when distinguished from an empty string).

### Changed

- Expose owner-backed live OpenCode status and paginated on-demand transcripts, enable skills in new sessions (preserving rules on resume), share available skills with workers by default, and honor requested advisor/effort settings without forcing max effort.

### Fixed

- Preserve OpenCode model variants across continuations, cleanly stop child server processes on disconnect, strip provider internals from short errors, flush large relay output before exit, discover Codex worker skills without full config copies, and preserve Claude `SAFE_MODE` on resume.

## 0.33.0 — 2026-10-22

### Breaking

- Migrate the OpenCode adapter to OpenCode's V2 API (sessions, create-time permission rulesets `{action, resource, effect}`, `{id, text}` prompts, form questions, and `GET /api/info` auth); continuations against V1 reports are refused.
- Replace OpenCode's saved `model.json` lookup with `status.mjs` (`schemaVersion` 2: `models`, `default`) querying a private server for Desktop picker entries or catalogue models (`MODEL: inherit` fails if unconfigured).

### Fixed

- Answer OpenCode subagent permissions/questions on subagent sessions, paginate past 50 subagents, attribute only post-prompt replies, treat idle interrupts as stops, type-match form answers, isolate server passwords, and read only run-owned messages.
- Include OpenCode and Claude agent worktrees in `/entrust:cleanup` listings with repository-scoped removal commands.

## 0.32.0 — 2026-10-20

### Breaking

- Remove the host-executed proxy protocol (`catalogue`, `begin`, `bind`, `record`, `results`, agent orders, coordinator profiles, and `ATTACHMENTS`); the direct proxy relays text messages through a full Claude Code session.
- Reject runtime state from Entrust 0.31 or earlier; start fresh in a new state directory.

### Changed

- Run the main proxy as a full Claude Code session with native tools, configured MCP servers, plugins, skills, and memory (with Chrome integration and requested `bypassPermissions`).
- Reuse the observed Claude session across subsequent user messages after closed/stopped rounds without automatic replay; ensure active rounds finish or stop cleanly before ending the mode.

### Fixed

- Keep valid final answers when individual proxy tool calls encounter policy denials, and avoid marking failed proxy rounds permanently `resumeUnavailable`.

## 0.31.0 — 2026-10-17

### Breaking

- Replace `main-proxy.mjs init` with `propose` and `confirm` inside explicit-only `entrust:proxy` (orders publish unbegun until `begin`, and Codex/OpenCode coordinator profiles are removed).
- Remove default 30-minute wall-clock cutoffs for OpenCode and external Claude runs (`--timeout` defaults to 0; idle timeouts 600 s and 900 s), pausing clocks during approval waits and reporting `limits`, `cancellation.kind`, and `longestSilenceMs`.

### Added

- Add explicit-only `entrust:proxy` skill switching sessions to a confirmed Claude coordinator on explicit consent (strictly sandboxed via `--tools ""`, `--safe-mode`, and `--strict-mcp-config`, with image block support and incremental catalogues).
- Add `agent-run.mjs --stop` (verified command-line driver signaling) and `--handback` verification, `lifecycle.jsonl` run journaling, and a 180 s relay-loss timeout (`stopped=relay-lost`) for host-interrupted relays.

### Changed

- Expand OpenCode `status.mjs` recent models from two to three, and keep Codex-hosted proxies routed to Luna `medium`.

### Fixed

- Install OpenCode Stop handlers before PID announcement so pre-prompt stops close cleanly at exit 3 (`turnStatus: aborted`, `partial: true`, server stopped) without affecting prior busy sessions, and verify full driver command lines to avoid PID-reuse races.

## 0.30.1 — 2026-10-15

### Fixed

- Deliver terminal main-proxy worker replies inline with content and SHA-256 without a separate collect call, reporting missing or unreadable replies as `delivery_error`.

## 0.30.0 — 2026-10-15

### Changed

- **Main proxy state mutations are serialized and batches publish once.** Status reconciles lost stdout;
  catalogue generation and string-input invoke support raw native tools. Collect requires a terminal status,
  and explicit worker defaults must still be runtime-advertised.
- **Claude can coordinate main proxy sessions.** A runtime capability catalogue governs invoke and explicit
  worker model/effort selection; main-proxy.mjs preserves messages, complete outcomes and report lineage.
  Claude submits a root-combinator-free schema copy and validates the original contract locally, with schema
  hashes and invocation timestamps in its report.
- **Entrust OpenCode sessions read outside the working directory without path prompts.** `RIGHTS` scopes writes,
  not reads. Bash also runs without prompts and is not limited by the session's file or network tool scopes.
- **External worker names and relays have clearer contracts.** Names use model family, stable id and role, and a
  supported native follow-up reuses its relay task. OpenCode diff reviews receive their patch inside the brief,
  so the worker does not need the worktree's shared Git metadata.

### Breaking

- The per-worker agent type is now `entrust:relay`; rename `entrust:proxy` in saved Workflow scripts and prompts.
- Main proxy delegate orders require a catalogue-listed worker model and effort, supplied explicitly or by an
  explicit mode default; neither is inherited.
- Custom Claude `OUTPUT_SCHEMA` files must use the local validator's supported subset and an explicit root
  object type. An unsupported schema fails preflight (exit 2) before launch.
- Claude reports set `outputSchemaOk` only after validation against the original schema. A complete, otherwise
  successful structured answer that fails the original schema exits 13.

## 0.29.0 — 2026-10-10

### Changed

- Standardize external proxy behavior across all hosts: every `--run` call runs in a fresh small proxy agent that returns status without deciding approvals, keeping all decisions on the coordinator (with operational proxy reserved for main proxy mode).
- Brief OpenCode and Claude read agents to use file read/search tools instead of `capture-check.mjs` (putting read inputs inside their working root), while the coordinator pre-runs any required shell checks.
- Clarify native subagent constraints, per-agent `$TMPDIR` rules, completeness-critic text matching, parallel post-pilot scaling, and per-unit token stops (`3×` pilot median tokens per unit).
- Treat approved plans or requests naming an adapter/model as permission to send files cleanly without extra chat prompts; escalate Codex proxy runs under Seatbelt (which now refuses sandboxed `--run` calls cleanly), poll via `write_stdin`, and omit `ENTRUST_*`/`TMPDIR` prefix clutter.

### Fixed

- Reference `REQUEST_BODY<<` / `REQUEST_BODY>>` markers when `--decide --accept` rejects typed OpenCode/Claude restatements, and report the exit code and stderr tail when an OpenCode loopback server exits before serving.

## 0.28.0 — 2026-10-09

### Breaking

- Remove driver flags and fields unreachable through the single-call launcher: Codex `--verify`, `--verify-sandboxed`, `--allow-prompt-verify`, `VERIFY`, exit codes 9 and 12, wall-clock wrap-up steering, `--answer-json`, and OpenCode `--verify`.
- Remove OpenCode V2 API (`API_FAMILY`, `AGENT`, `--api-family`, `--agent`) and remote-server attachment (`ENTRUST_OPENCODE_URL`, `ENTRUST_OPENCODE_CONNECTION`), keeping managed loopback servers (`status.mjs --format` only).
- Remove dead OpenCode state (`report.runtime.json`, `runtimePath`), redundant Codex report fields (`expectationOk`, `commentaryOnly`, `answerPhase`, `answerPartialPath`, `receiptOriginator`, `receiptModelProvider`, `receiptCwd`, `unparsedLines`, `schemaSizeCaps`, `worktreeDiffStat`, `worktreeFleet`), and constant echoes (`costSource`, `schemaOverflow`, `approvalsAutoAccepted`, `invocationId`).
- Remove the macOS `plutil` policy reader (`ENTRUST_POLICY_SEAM`), redundant approval counters (`approvalsStale`, `approvalsLate`, `approvalsDuplicate`), and mailbox `owner.json` claims.
- Standardize `RESUME:` across adapters on a prior `REPORT=` path (`RESUME: last` refused), enforce unified evidence checks (`exit 5` across shell/file tools unless `ALLOW_NO_COMMANDS: yes`), and reject overlapping `write` or `live tree` plan rows across every adapter.

### Added

- Consolidate unified external call steps (`orchestrate/references/external.md`, `agents/proxy.md`), shared standing rules/path checks (`drivers.mjs`), and one shared approval mailbox (`mailbox.mjs`).
- Normalize core report fields (`adapter`, `error`, `rights`, `requestedModel`) and enforce 1,000-call/command cutoffs, busy/idle timers paused during approvals, and runtime permission verification (`exit 4` on mismatch) across Codex, OpenCode, and Claude.

### Changed

- Offer OpenCode file edits outside declared roots via the approval mailbox (`CAUSE=outside`) while declining edits inside state/CLI config directories, and remove the V2 pilot log from the installed plugin.
- Trim Codex driver `--help` to 80 lines (removing `--help-all`), trim launcher `--help` to 65 lines, auto-select `--new` adapter from plan rows, default bare prompts to read-only across all adapters, and normalize boolean fields (`yes/true/1`, `no/false/0`).

### Fixed

- Return decline reasons as feedback to OpenCode agents instead of aborting turns mid-flight, persist mailbox settlement records before sending allow replies in Claude/OpenCode, and stop documenting `--decline` as a way to stop runs.
- Validate Codex `WRITABLE:` roots against plan rows, preserve rights across continuations, run `--run` in the `--new` working/state directory, harden shared `git()` worktree commands, carry `model_provider` configs into isolated Codex homes, record `correction` on OpenCode reports, and fix headless proxy final messages.

## 0.27.0 — 2026-10-08

### Breaking

- Under a registered plan, bind Codex prompts to their plan row's model and write paths at `--new` (matching OpenCode and Claude); omitting `MODEL:` or `RIGHTS:` inherits the plan row's values across all three adapters.
- Reject plan rows mixing an adapter with another adapter's model (such as `codex` with `opus`), and align exported Codex `EXIT` constants with shared driver names (`SUCCESS`, `MODEL`, `COMMANDS`, `APPROVAL`, `NEEDS_INPUT`, `VERIFY_UNMEASURED`).

### Added

- Add external `claude` adapter (`claude -p` via `claude/scripts/agent-run.mjs` and `approvals.mjs` MCP server) supporting `RIGHTS`, `MODEL`, `EFFORT`, `OUTPUT_SCHEMA`, `RESUME`, and `SAFE_MODE: yes` for non-Claude hosts or cross-host advisors (requires Claude Code `>= 2.1.259`).

### Changed

- Extract shared exit codes, `RIGHTS` parsing and scoping, `resolveModel`, and `makeWorktree` into `orchestrate/scripts/drivers.mjs`, shared by OpenCode, Codex, and Claude adapters (with Codex `--new` now writing `agent/backend.json`).

### Fixed

- Diff worktrees against their recorded base commit instead of the index so committed OpenCode and Claude work appears in reports, and validate missing `read`/`write` or `RESUME` directories in `--check-prompt-file` before launch.

## 0.26.0 — 2026-10-08

### Breaking

- Remove the `/entrust:experiment` skill and its record script; experiment protocols and instructions stay in `orchestrate` planning guidance and repository docs.
- Unify `entrust:codex-agent` and `entrust:opencode-agent` relays into a single `entrust:proxy` agent (update Workflow scripts or saved prompts using old agent names).
- Store runtime state in `<tmp>/entrust-state` (or absolute `ENTRUST_STATE_DIR`) instead of `~/.claude/plugins/data/entrust-nowely/`; finish or clean up `0.25.x` runs beforehand (`/entrust:cleanup` lists legacy dirs).
- Relocate shared paths (`orchestrate/schemas/five-fields.schema.json`, `cleanup/scripts/cleanup.mjs`, `orchestrate/scripts/agent-orders.mjs`, `orchestrate/scripts/agent-run.mjs`, `skills/<id>/adapter.json`), require `--adapter <id>` on `swarm.mjs`, and remove `parts`/`add`/`coverage`/`tokens`/`export` from `prepare-feedback.mjs`.

### Added

- Add the `claude` adapter skill owning Claude tiers, Agent invocation/waiting rules, Workflow guidance, foreman launches, and data-dir policy; update the scout role to gather planner context into a shared directory.
- Declare adapters via `skills/<id>/adapter.json` and switch shared skills from hard-coded model names to tier names (each adapter maintains its `references/models.md`).

### Changed

- Streamline the README into a focused install/skills guide, condense `prepare-feedback` into an interactive session-reflection tool, deduplicate rules across `orchestrate`/`cleanup`/`swarm`, and share `orchestrate/scripts/agent-run.mjs` across adapters.

### Fixed

- Write per-report OpenCode artifacts (`report.answer.txt`, `report.transcript.json`, `report.runtime.json`) to avoid continuation overwrites, preserve partial answers on admitted mid-turn OpenCode failures, give Claude subagents isolated `mktemp -d` directories, return `"already settled"` when `--decide` races settlement, and fix README lock/skill docs.

## 0.25.1 — 2026-10-06

### Changed

- Collect read-only status from registered adapters before planning (`--skip codex` skips external Codex when running natively).
- Limit passive OpenCode status checks to cached recent model references and configured endpoints without starting a local server or querying model catalogues.
- Consolidate adapter-specific model selection guidance inside each adapter skill.

## 0.25.0 — 2026-10-06

### Changed

- Add OpenCode `"Прокси на GLM"` coordinator mode (`oneOf` validator for agent orders vs. final answers, using one Luna medium proxy per session with full reply forwarding and callback authorization).
- Authorize explicit advisor invocations without an extra pause, keep standing advisors scoped across decisions without preset turn counts, simplify approval cards to balanced/speed/quality profiles, and require approval for unavailable-model fallbacks.

### Fixed

- Preserve the latest full OpenCode reply in answer artifacts, including failed corrections or partial replies after completed steps.

## 0.24.2 — 2026-10-05

### Changed

- Update the advisor workflow to check available host resources, propose its route and model roster for approval, use every listed turn for material decisions, and omit provisional coordinator answers from prompts.

## 0.24.1 — 2026-10-03

### Changed

- Default OpenCode workers to starting/stopping a private loopback server from the installed CLI using existing configuration and credentials (remote endpoints remain explicit), preserving mode across resumed ephemeral sessions.
- Route requests for named non-Codex/non-Claude models directly to OpenCode once exact model IDs resolve before launch.

## 0.24.0 — 2026-10-02

### Added

- Add `/entrust:opencode` external worker adapter (`skills/opencode/SKILL.md`, `references/parity.md`) supporting isolated sessions, recent-model selection, continuation, question/permission callbacks, Stop, attributable reports, and native V2 alongside Codex.

### Changed

- Advance the pinned `codex-cli` schema from `0.155.1` to `0.159.3`.
- Group temporary run artifacts under `<temp>/entrust/<project>/<run>/` (with `.cleanup/` snapshots and exclusive per-agent `$TMPDIR`).
- Decouple native `orchestrate` delegation and the draft linter from requiring the external `codex` adapter, while keeping `orchestrate` explicit-only on Codex hosts.
- Reorganize `codex/SKILL.md`, `orchestrate/SKILL.md` (split into `plan.md`, `results.md`, `approvals.md`, and `answer.md`), and `prepare-feedback` (`references/commands.md`) within Claude Code's compaction retention cap.

### Fixed

- Fix stop and liveness instructions in `codex` and `orchestrate` to parse the PID from `entrust: pid=<n> ...` lines instead of passing the full header line to `kill`.

## 0.23.0 — 2026-09-30

### Breaking

- Create each Codex run's private `$TMPDIR` at `<tmp>/entrust/<rel>` (or `<tmp>/entrust/runs/<startedAtMs>-<pid>`) instead of `<state>/tmp`, isolating concurrent agents and leaving legacy `<state>/tmp` dirs removable via `/entrust:cleanup`.
- Consolidate approval request `sandbox` and `policy` causes into `asked` across reports, request files, and `CAUSE=`, and exit 2 if a mailbox already has an `owner.json`.

### Added

- Add `/entrust:prepare-feedback` and `prepare-feedback.mjs` (`corpus`, `timeline`, `process`, `quotes`) to compile session timelines, token/time breakdowns, and feedback issue drafts for `entrust` or `terse`.
- Run `scripts/status.mjs` automatically on `entrust:codex` load to detect installed/signed-in Codex status and available model families (`Astra`, `Sol`, `Terra`, `Luna`), substituting lower listed models (`EFFORT: xhigh` when standing in for Astra) or skipping Codex when unavailable.
- Allow `/entrust:orchestrate` plans to launch swarms (`swarm.mjs`) for bulk verdict or fixed-schema extraction batches (foreground under headless sessions), and add a page dry-run role in `roles.md`.

### Changed

- Pilot bulk batches first with a per-agent token stop line (3× pilot median), set `EFFORT: high` for bulk extraction, classification, and verification (`low` for mechanical work), verify output paths against writable roots, and scope writer checks to changed files.
- Update completeness critic to propose diff hunks in a draft copy (capped at 3 passes) over a manifest including runner logs/ledgers, require option analyses on recommendations, and have `/entrust:advisor` report checked vs. assumed premises in `evidence`.
- Teach `/entrust:cleanup` to remove finished `<tmp>/entrust/<rel>` temp folders alongside runs and legacy `<state>/tmp` dirs; trim `codex/SKILL.md` and `orchestrate/SKILL.md` into focused references (`incidents.md`, contents lists) within compaction limits.

### Fixed

- Limit wrapper retries strictly to `RUNNING=` or background-move notices, allow `agent-run.mjs --plan` to accept any non-empty role, recommend `max_output_tokens` at 10,000 for file reads, and fix `agent-run.mjs` symlink launches and `lint-draft.mjs` conditional false positives.

## 0.22.0 — 2026-09-28

### Breaking

- Remove runtime permission widening (`request_permissions_tool`, `exec_permission_approvals`, and `experimentalApi: false`), dropping `sandboxWidened`, `experimentalApi`, `featuresRequested`, `serverWarnings`, `permissions`, `granted`, `repeatOf`, `ACCESS=`, `NETWORK=`, `REPEAT_OF=`, `FILES=`, and `KIND=`.
- Decline file changes outside declared writable roots and incoming permissions requests (`cause: "outside"`, exit 6).
- Require `agent-run.mjs --decide ID --accept` to restate the exact approved command on stdin (using unique heredoc delimiters); mismatches or empty stdin fail with `REFUSED=ID`.

### Changed

- Allow `/entrust:orchestrate` coordinators to approve `kill` signals targeting child processes under the agent's own driver and plan-named `codex sandbox` checks directly, keeping unrelated signals and nested Codex runs with the owner.

### Fixed

- Simplify the README update command to `claude plugin update entrust@nowely`.

## 0.21.0 — 2026-09-28

### Breaking

- `claude plugin install` (`entrust@nowely`) is now the only supported install method; the clone-and-symlink `~/.claude/skills/` and `~/.claude/agents/` setup is removed, and `plugins/entrust/plugin/` holds only the installed runtime payload.
- Change on-disk lock layout from regular files to relative symlinks pointing to 0600 owner files with descriptor-based updates and reclaim markers; upgrade all drivers sharing a state directory together.
- Reject `--writable` roots at or above `~/.codex` or the state directory (`--writable ~/.claude` now exits 2 on plugin installs), and refuse runs whose state directory equals or lies inside `$TMPDIR`.
- Exit 6 now triggers only when an approval request is declined or expires unanswered (never when accepted); remove `--approval-timeout` in favor of a fixed 30-minute driver timeout.

### Added

- Add optional foreman delegation in `/entrust:orchestrate` (3+ workers): an Opus foreman briefs/runs workers and returns one summary while the orchestrator retains planning, synthesis, and the completeness critic (`references/foreman.md`).
- Add approval mailbox support in `agent-run.mjs` (`--new`, `--pending`, `--decide ID --accept|--decline`) under a detached keeper so runs survive wrapper hand-backs and pause cleanly on pending requests (`WAITING=`).
- Auto-enable Codex `request_permissions_tool`, `exec_permission_approvals`, and `experimentalApi` when available to prefer turn-scoped sandbox widenings over unsandboxed command escapes.
- Auto-approve file edits whose resolved non-symlink paths stay strictly within declared writable roots (`by: "driver"`, `cause: "rights"`, skipping `.git`, `.codex`, and `.agents`).
- Add `driver.mjs --check-prompt-file <path>` preflight (used automatically by `agent-run.mjs --new`) and `--plan` / `--plan --amend` registration (`plan.txt`, `<id>-<n>` continuations) enforcing approved agents and writes.
- Ship `skills/codex/schemas/five-fields.schema.json` with enforced default caps, one corrective retry on overflow, `.attempt1.md` retention, and `schemaOverflow` clipping.
- Add `skills/orchestrate/scripts/capture-check.mjs` (capped 20-line tail, full log in `$TMPDIR`, `--ledger`, `--summary`) and `skills/orchestrate/scripts/lint-draft.mjs` (checks jargon leaks, attribution, receipt backing, and 400-word cap).
- Register a sixth protocol in `skills/experiment/references/protocols.md` comparing a strong alternate-family reader against the full orchestration policy.

### Changed

- Update pinned `codex-cli` protocol schemas from `0.153.4` to `0.155.1`.
- Resolve short model family names (`astra`, `sol`, `terra`, `luna`) in `MODEL:` and `--model` to the newest visible matching version in `model/list`.
- Plan `/entrust:orchestrate` from `references/codex-composition.md` and load `entrust:codex` only when Codex agents appear in the plan.
- Start `/entrust:advisor` immediately on invocation (`MODEL: astra`, shipped five-field schema) with `"no advisor"` / `"ask the advisor"` mid-run toggles.
- Replace removed `TaskOutput` polling with completion notifications and background exit/approval polling; run single waited-on agents and headless sessions in the foreground.
- Pass resolved writable roots and `ENVIRONMENT:` details into Codex briefs, draft worker briefs from split-critic output, return `unknown` when checks cannot run, freeze critic manifests with `shasum -a 256`, and report one verified summary per phase.
- Teach `/entrust:cleanup` the new lock layout and `plan.txt` ownership; return `DRIVER_EXIT=running` (`RUNNING=...`) after 570 s in `agent-run.mjs --run` so long turns continue across calls.
- Expand `escalations` entries with full unclipped `detail`, `cause`, `settled.decisionFile`, and `approvalsDuplicate`.

### Fixed

- Fix `advisor`, `experiment`, and `swarm` to load `entrust:codex` instead of explicit-only `orchestrate`, clarify `WEB_SEARCH:` vs. default sandbox network access, and fail closed on invalid policy plists.
- Prevent foreign `agent-run.mjs --run` calls from writing into another run's directory or forwarding signals without matching report paths, and remove stale protocol counts in `skills/experiment/SKILL.md`.

## 0.20.0 — 2026-09-18

### Added

- Add explicit `/entrust:experiment` skill (`scripts/experiment.mjs`: `init`, `arm`, `add`, `export`, `list`) for running blinded, create-only experiments under `<state>/experiments/` and exporting them as dated study folders, with five registered protocols in `references/protocols.md`.
- Add explicit `/entrust:advisor` skill to keep one standing top-tier advisor from the alternate model family for key plan, split, verdict, and stall decisions without writing files or grading its own advice.
- Add explicit `/entrust:swarm` skill (`scripts/swarm.mjs`) to run up to 50 concurrent Luna/Terra read agents over a unit file with bounded concurrency (`--concurrency`), atomic agent directories, and signal cancellation.
- Add `skills/orchestrate/references/roles.md` cataloguing 19 orchestrator, advisor, critic, writer, and reducer roles with permissions, returns, and tiers.

### Changed

- Model slot caps now count only turns actively in progress rather than waiting threads, and plans may use `fable` agents or propose custom per-run caps with justification.
- Run the completeness critic once per orchestrated run before delivering a final answer or publication, using a fresh strong-tier reader.
- Tighten `orchestrate` rules: run decisive checks before commissioning panels, mark verdicts missing decisive checks `unknown` (`EXPECT:`), stop after two rounds on the same blocker, verify command rights before presenting plans, inspect assembled briefs before fan-outs, number alternatives with cost, derive bulk counts, and drop unmeasured Luna comparison claims.

## 0.19.0 — 2026-09-18

### Changed

- Run single waited-on Agent calls in the foreground so completion lands in one coordinator turn without duplicate task notifications, while keeping parallel fan-outs in the background.
- Add `agent-run.mjs --new --report-file R` to read the prompt on stdin and create `agent/` beside the report (`--run` and `--status` infer `--dir`), removing `mktemp` boilerplate and letting `/entrust:cleanup` distinguish finished or unstarted runs cleanly.
- Repeat the wrapper's four execution steps inside the launch message alongside `agents/codex-agent.md` for consistent subagent execution.

## 0.18.1 — 2026-09-17

### Changed

- Consolidate the `codex-agent` wrapper to invoke `scripts/agent-run.mjs --run` once per wait window and repeat only until `REPORT=` appears.
- Omit permissions summaries from user-facing plan prose for read-only tasks that require no write or network approvals.

## 0.18.0 — 2026-09-17

### Changed

- Move driver launch and status formatting into `scripts/agent-run.mjs`, halving coordinator launch boilerplate and adding exit-marker guards plus signal forwarding.
- Emit short model names (`model=Terra`) in status output and include agent short names in prompts so replies format cleanly as `"Codex <Model> <id>"` without leaking model slugs or wrapper narration.

## 0.17.0 — 2026-09-17

### Changed

- Align `codex` skill `EFFORT:` table and `--help` with model-catalogue values (`none` and `minimal` remain rejected at exit 2 pre-turn), require explicit per-agent `EFFORT:` below the top row in `orchestrate`, and require a fresh `<DIR>` per launch or relaunch.
- Expand wrapper hand-back to 10 lines (`ANSWER=`, `ERROR=`, `RECEIPT=`, `PATH=`) with a fixed closing line, avoiding extra turns just to read short answers or pre-turn refusals.
- Trigger `codex` automatically when users address Codex models by short name (`Astra`, `Sol`, `Terra`, `Luna`).

## 0.16.0 — 2026-09-17

### Breaking

- Rename the plugin from `codex-delegate` to `entrust` (`entrust@nowely`, `/entrust:codex`, `/entrust:orchestrate`, `/entrust:cleanup`, `entrust:codex-agent`, `~/.claude/plugins/data/entrust-nowely/`, `ENTRUST_*` env vars, `refs/entrust/*`, `entrust_read`, and `entrust@*` tags). Migrate `codex-delegate-nowely` via `--keep-data` or remove it with `/entrust:cleanup`.
- Replace "seat" terminology with "agent": skill directory `skills/codex/`, header `RIGHTS: read | worktree <repo> | write <dir>` (old `SEAT:` exits 2), flags `--prompt-file`/`--allow-prompt-verify`, report field `promptFileFields`, and cleanup kind `agent`.

### Changed

- Poll `orchestrate` Codex agents via their driver exit marker instead of blocking `TaskOutput` on the wrapper, and standardize agent status sentences (`"Codex Sol R1 ..."`) without exposing model slugs or wrapper internals.

### Fixed

- Name answer, partial, and commentary files by run (`<threadId>-<startedAtMs>`) so `--resume` does not overwrite earlier turns' `answerPath`.
- Separate `commandsDeclined` from `commandsFailed` (keeping `escalations` for approval requests), clarify that `tokenUsage.total` is per-turn rather than thread-cumulative, read `answerJson.result` for wrapper `FIRST=` under `OUTPUT_SCHEMA:`, and align README/`parity.md` with `codex-agent`.

## 0.15.0 — 2026-09-13

### Changed

- Update `orchestrate` to critique decomposition before fan-outs and restrict bulk workers to single structured claim verdicts reviewed before tallying.
- Update cleanup to list standalone `<state>/reports/` rows (selectable, never auto-proposed, protected while in flight) and show `<state>/answers/` as kept.
- Set `sandbox_workspace_write.exclude_slash_tmp=true` and `exclude_tmpdir_env_var=false` on write seats, create a private 0700 `$TMPDIR` when unset at both levels, and clarify `escalations` docs and 200-char `detail` truncation.

### Fixed

- Use `${CLAUDE_SKILL_DIR}/../seat/scripts/cleanup.mjs` and fall back to `os.tmpdir()` when `TMPDIR` is unset or empty in cleanup; update source-install path docs (`agent-skills/plugins/codex-delegate`), `CODEX_HOME` account checks, and `codex exec` comparisons.
- Decide worktree preservation before publishing pre-turn failure/cut reports (`worktreePath`, `worktreePreserved`), clarify stdout vs. `--report-file` exit-2 behavior, and assert `excludeSlashTmp` in read-level handshakes.
- Correlate wrapper waits with driver exit (`DRIVER_EXIT`, `PATH=own|taken|none`) including startup failures, narrow lock-update/release race windows with start-time identity checks, and update seat docs.

## 0.14.0 — 2026-09-12

### Added

- Launch Codex seats through the Haiku `codex-delegate:codex-seat` wrapper (`agents/codex-seat.md`) for agent cards, Stop propagation, single completion notifications, and `RESUME:` thread continuation.
- Add a bulk model tier (`Luna` / `Haiku`, up to 50 concurrent) for wide low-risk tasks outside the top-tier cap, plus parallel-writer collision resolution steps.

### Changed

- Restructure the repository as a marketplace under `plugins/codex-delegate/` (`Nowely/agent-skills`, `codex-delegate@*` tags, root `.claude-plugin/marketplace.json`), and format user-facing labels as `Codex <Model> <id>: <task>`.
- Clarify composition gates, bounded scouting, skipped vs. failed steps, `VERIFY`/`modelMs` definitions, and worktree recovery steps.

### Fixed

- Keep standalone report files outside `$TMPDIR` and require distinct report paths for relaunches and `RESUME:` runs.
- Fix worktree build/resume provenance (no stash input; resumed trees start at recorded base) and clarify post-turn exit-2 reports, `EXPECT:` success filtering, verifier exit codes (`9`/`12`), and exit-6 declined-approval reports.
- Remove unsafe lock-deletion advice for live or unreadable locks, and report tree-killed seats during a cut as `interrupted` (exit 1) rather than crash (exit 4).

## 0.13.0 — 2026-09-10

### Changed

- Enable network egress and loopback TCP binding by default for both read and write seats; pass `NETWORK: no` (`--no-network`) to block sandbox egress.
- Keep `WEB_SEARCH:` and `NETWORK: no` independent; `--verify-sandboxed` inherits the seat's network settings while `--verify` keeps coordinator network access.
- Document `dev:ino` snapshot identity limits for cleanup directory verification.

## 0.12.0 — 2026-09-10

### Breaking

- Rename the marketplace from `codex-delegate` to `nowely` (`codex-delegate@nowely`), moving plugin data to `~/.claude/plugins/data/codex-delegate-nowely/`. Upgrading requires removing the old marketplace, re-adding `Nowely/agent-skills`, and moving the data dir while idle.
- Rename user-facing skills and commands: main skill is now `codex-delegate:seat`, and cleanup is `/codex-delegate:cleanup` (`scripts/cleanup.mjs`, `CODEX_DELEGATE_CLEANUP_PS`/`_COLUMNS`).

### Added

- Add user-invoked `codex-delegate:cleanup` and `cleanup.mjs` (`--list`, `--list --json`, `--delete --from <listing.json> <number>...`) to remove unused run, scratch, and test transcript directories safely.
- Protect active seats, runs, jobs, unreadable trees, and symlinked paths (`kept` status) with live process checks, `dev:ino` snapshot verification, and single-quoted manual shell commands (`rm -rf`, `find`).

### Changed

- Simplify orchestrator output, Bash task descriptions, and cleanup prompts to write concise prose in the user's language without raw seat headers or local paths, while explaining approval rights clearly.

## 0.11.1 — 2026-09-09

### Breaking

- Raise the minimum supported Node.js version to Node 22 (`package.json` `engines`, CI tested on Node 22 and 24; Node 18 dropped). Driver behavior is unchanged.

## 0.11.0 — 2026-09-09

### Breaking

- Retire the `codex-seat` agent and detached relay transport (`--relay`, `--relay-collect`, `--detach`, `--run-dir`, `--wait`, `--wait-timeout`, `--jobs`, `--cancel`, `CODEX_DELEGATE_RELAY_WAIT_S`, and `runs/`). Launch seats directly via background Bash tasks with `--report-file <path>`.
- Require `--report-file FILE` as a CLI option (exits 2 if relative, existing, or given as `REPORT_FILE:`); atomic 0600 temp+link write records pre-turn refusals too and exits 4 on race conflicts.
- Remove unused flags and headers (`--fork`, `--fork-through`, `--compact`, `--reasoning-summary`, `--mcp-server`, `--ephemeral`, `--steer-file`, `--progress`, `--review`/`REVIEW:`, `--mcp`, `--commit`/`COMMIT:`, `scripts/stop-gate.mjs`). Use `WRITABLE: <repo>/.git` when commit access is needed.
- Retire exit code 11 (`COMMAND_FAILED`) and `--allow-failed-commands`/`ALLOW_FAILED_COMMANDS:`; completed turns exit 0 regardless of failed commands, verified via `--expect-command` (exit 5) or `--verify` (exit 9/12).
- Require `CODEX_DELEGATE_STATE_DIR` or `CLAUDE_PLUGIN_DATA` as an absolute path (dropping built-in `~/.codex-delegate`, old data not migrated), replace `--mcp` homes with `--host-home` plus one shared home, default headers without `SEAT` to read mode, and trim unused module exports.

### Changed

- Move orchestrate run directories to `${CLAUDE_PLUGIN_DATA}/orchestrate/<project-slug>/<run>/` so target repos stay untouched, and store seat temp files under `$TMPDIR`.
- `--resume last` now picks the most recently started run for `--cwd` (or repo with `--worktree`) rather than the most recently written run.
- Prefer parallel background Agent calls over Workflow in orchestrate mode for incremental completion visibility, and unify Codex/Claude task descriptions and summaries.

### Fixed

- Scope `TMPPREFIX` inside the run's `TMPDIR` so zsh here-documents succeed inside seats; harden fresh state symlink creation, `.json.bad` worktree ledger quarantining, and resumed-thread timestamp resets.

## 0.10.0 — 2026-09-07

### Added

- Add explicit user-invoked `codex-delegate:orchestrate` skill for scoped planning, rights approval, parallel read/write delegation, bounded cross-review, and isolated `.orchestrate/<run>/` artifacts.

### Changed

- Update pinned `codex-cli` schemas from `0.150.1` to `0.153.4`, and send `excludeTurns: true` on `thread/resume` and `thread/fork` to shrink resume payloads.

### Fixed

- Record `request_user_input_async` question payloads as exit 7 interactions instead of treating them as final answers.
- Quote scoped `@scope/pkg` MCP server names in TOML and track Codex subagent threads via `subAgentActivity` for accurate liveness and exit-5 reporting.

## 0.9.1 — 2026-09-03

- `--help` and `--help-all` no longer call `process.exit()` behind the write: on an asynchronous pipe
  (macOS) that truncated the text when the reader was slower than the exit. Found by CI on the 0.9.0
  release commit (macOS, Node 18); Linux and Node 24 did not show it. The process now exits on its own
  once stdout has drained, as every other refusal path already did.

## 0.9.0 — 2026-09-03

### Breaking

- Reject `--json` and `--footer` as unknown flags; JSON is now the sole report format.

### Changed

- Split CLI help into coordinator-facing flags (`--help`) and full flags/environment reference (`--help-all`); keep shipped `codex-seat` relay agent pinned to Sonnet.
- Consolidate 11 reference files into six guides (`environment-and-internals.md`, `parity.md`, and focused topic docs).

## 0.8.0 — 2026-09-03

### Breaking

- Remove token budgets (`budget` report key, budget steering, and cut mode) in favor of native limits (900 s silence timeout and 1,000 commands).
- Reduce seat-file headers from 23 fields to 15 case-sensitive upper-case fields (512 KB cap; `TIMEOUT`, `IDLE_TIMEOUT`, `MAX_COMMANDS`, `DETACH`, `WAIT_TIMEOUT`, `COLLECT`, and `PROGRESS` are CLI-only and exit 2 in headers).
- Remove the `npx skills` install route and replace the relay's three return shapes with one driver-rendered text envelope.

### Added

- Add `--relay <file>` and `--relay-collect <threadId>` to launch detached seats from unified header+prompt files.

### Changed

- Make read-level `--cwd` optional (creating private `<state>/tmp/<runId>` when `TMPDIR` is unset), simplify the relay agent to three steps, and trim `SKILL.md` to core mechanics.

## 0.7.0 — 2026-09-02

### Added

- Add detached seats (`--wait`, `--wait-timeout`, `--jobs`, `--cancel`, `DETACH`/`WAIT_TIMEOUT`/`COLLECT`), mid-flight progress, wrap-up cut preservation, sandboxed `--verify`, and live-turn fidelity checks.
- Add `thread/fork`, model/effort catalogue preflight, rate-limit snapshots, compaction continuation, turn diffs, reasoning-summary controls, MCP-server subsets, strict review parity, and `--allow-failed-commands`.

### Changed

- Default `--timeout` to 0 (no wall clock; bounded by 900 s silence and 1,000 commands), make relay headers optional, allow `TIMEOUT` above 560, and move relay agent under `codex-delegate:codex-seat`.
- Expand JSON reports with `commands[].actions`, `cut`, `timing`, `budget`, `answerPartial`, `commentaryPath`, `configInherited`, `codexVersion`, `commandsPipedToPager`, `verify.*`, `resumedFrom`, `worktreeBase/Restored`, `rateLimits`, `turnDiffPath`, and `driverVersion`.
- Rebuild `SKILL.md` as a compact entrypoint with focused parity/incident references, and unify test suites behind `npm test`.

### Fixed

- Classify parsed command actions rather than shell wrappers, stream loud verifier output past 64 MB, and harden signal teardown, lock/worktree process-group reclamation (`appServerPgid`), config inheritance, and hook-immune git worktrees.

## 0.6.0 — 2026-09-01

- Completed a documentation-only best-practice pass: corrected eleven drifted claims, reduced the
  entrypoint, defined terms, and moved conditional detail into focused references.
- Documented the non-zero-result trap, pasted-image handling, and relay-agent precision without
  changing the driver.
- Added license metadata to the plugin manifest and tightened the shipped relay-agent contract.

## 0.5.0 — 2026-09-01

- Added driver-owned worktree harvest and disposal, including staged work, untracked archives, crash
  ledger reconciliation, and retained refs for clean seats that commit.
- Added attachments, pasted-image relay, progress, job records and `--resume last`, native review,
  live steering, and optional isolated MCP-server carry-through.
- Added bounded transient retry, clean interruption, richer activity reporting, two contract suites,
  and extensive corrections from independent review.
- Measured `codex mcp-server` against this driver and documented why it is still not a substitute.

## 0.4.0 — 2026-09-01

- Hardened seat files: `SEAT` must be first, relayed `VERIFY` needs command-line authorization, and
  declared fields are reported.
- Made strict output schemas an admission rule, made an unmeasured verifier exit 12, and validated
  rollout receipts by opening their `session_meta` record.
- Added a `SIGHUP` handler and a full report on every signal, protected relocated state and worktree
  destinations, and isolated eval state. This release changed the signal, seat-file verifier, and
  strict-schema contracts.
- Corrected lock, token, verifier, answer-log, worktree, and protected-root documentation; added the
  coordinator-side background-load warning.

## 0.3.0 — 2026-08-31

- Shipped the repository as a Claude Code plugin with the `codex-seat` relay agent.
- Added `--seat-file` so wrappers pass literal fields instead of interpolating user values into a shell
  command; unknown and repeated fields are rejected.
- Added identity-based root guards, strict schema-verdict handling, and report integrity after a refused
  retry, with adversarial contract tests.

## 0.2.0 — 2026-08-31

- Made the driver wait for its child process group and own the managed-worktree lifecycle.
- Added rollout receipt location (`receiptPath`, `receiptOk`) and made JSON the default report output.
- Reworked installation and operating documentation, moving incident and plugin forensics into
  references and reducing the skill entrypoint.

## 0.1.0 — 2026-08-31

- Introduced the one-file Node app-server driver with per-call read/write rights, worktree support,
  cwd locking, evidence-derived exit codes, and commit/network controls.
- Added private `CODEX_HOME` isolation while inheriting resolved model, effort, personality, and service
  tier through `config/read`.
- Added web-search modes, JSON answers, answer logging, protocol and lock suites, and the first
  fidelity suite against codex-cli 0.150.1.
- Reshaped the returned report to match subagent handoff needs, capping the inline answer while the
  full text stays at `answerPath`.
