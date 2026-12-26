# entrust — Design & Architectural Boundaries

Subagent orchestration, independent verification, and skill engineering across Claude Code, Codex, and OpenCode.

## Mission

Enable a single session coordinator to plan multi-step work, delegate bounded execution to host-native or external agents, verify claims through fresh-context readers that did not author the work, and synthesize attributed results without silent guesswork or cross-host vendor lock-in.

## Core Principles

1. **Plan and team agreement before fan-out.** Agree roles, models and effort once within the approved scope. Let the coordinator schedule independent work within host capacity and explicit owner limits. Confirm changes to the agreement and irreversible actions.
2. **Independent verification by default.** Send code edits, document rewrites and review artifacts to fresh verifiers or critics who did not author them, with explicit acceptance criteria. In `orchestrate`, the primary engineer handles small edits and quick checks directly. For substantial changes, one fresh reviewer compares ordinary use and complexity before checking behaviour and regressions.
3. **Decision weight sets model strength.** Reserve top-tier models for architecture, judgment, adversarial review, and nuanced evaluation; keep mechanical exploration, relays, and deterministic checks on ordinary or cheap tiers unless the owner specifies otherwise.
4. **Structural reliability over prose rules.** Enforce recurring invariants through scripts, bounded wrappers, and narrow single-question agent prompts rather than adding cautionary prose after every paper objection.
5. **Host-neutral workflows, explicit host adapters.** Keep core workflows (`orchestrate`, `review`, `rnd`, `retro`) independent of any single harness. Isolate CLI protocols, model resolution, sandboxing, and resume mechanics inside host adapters (`claude`, `codex`, `opencode`).
6. **Empirical feedback loop.** Treat paper review notes and skill critiques as hypotheses; validate instructions against runnable eval fixtures, blind checks, and distilled session retros before baking rules in permanently.
7. **Isolated scratch, clean repository.** Keep ephemeral run directories, prompts, and intermediate dumps in OS temp storage outside the repo; commit only privacy-verified artifacts, durable ADRs, and concise distilled findings.

## Non-Goals

- **Bundling external credentials or replacing host runtimes.** `entrust` drives installed CLIs (`claude`, `codex`, `opencode`); it does not embed vendor SDKs or wrap the official Codex plugin where external receipts and per-call rights require direct CLI control (see [why-not-the-plugin.md](plugin/skills/codex/references/why-not-the-plugin.md)).
- **Auto-enforcing hard dollar or token caps.** Spend is controlled through planned agent counts, model tiers, and turn caps rather than brittle price cutoffs inside prompts.
- **Writing or rewriting general user prose.** Prose clarity and document architecture belong to `terse`; `entrust` formats review reports and skill specs to serve verification and execution.
- **Unbounded autonomous repository mutation.** Merges, tags, releases, default-branch pushes, and history rewrites always require explicit owner instruction.

## Skill Map & Boundaries

### Shared Modules & Standalone Agent Tables

Shared non-skill modules live under `plugin/modules/` alongside `agents/` and `skills/`, each with a canonical `README.md` entry point and zero slash-command surface:

| Module | Entry point | Responsibility |
| --- | --- | --- |
| [`adapter`](plugin/modules/adapter/README.md) | `modules/adapter/README.md` + `external.md` | Cross-host provider/model routing, tier/effort/unavailability policy, per-invocation skills, adapter discovery (`adapters.mjs`, `adapter-status.mjs`), shared launcher (`agent-run.mjs`), driver primitives (`drivers.mjs`), approval mailbox (`mailbox.mjs`), and five-field schema (`json-schema.mjs`, `five-fields.schema.json`). |
| [`engineering`](plugin/modules/engineering/README.md) | `modules/engineering/README.md` | Compare designs on the same input and check the first working change (equivalent inputs, sibling effects, enclosing-module types, test sensitivity, unrequested restrictions, unused ceremony). Give independent reviewers the same transition, invariant, anti-bloat and test checks as standalone review. No new role, file or runtime is required for a task. |
| [`workspace`](plugin/modules/workspace/README.md) | `modules/workspace/README.md` | Shared run-workspace lifecycle (`run.mjs`), command output capture (`capture-check.mjs`), `<run>/` file contract (`contract.md`, `requirements.md`, `state.md`, `plan.md`, `review.json`, `answers.md`, `scorecard.md`), and checkpoint/recovery conventions. |

Skills with defined roles (`retro`, `analyst`, `architect`, `rnd`) keep their own domain `## Agents` table (`| Agent | Runs when | Start | Tier | Brief |`) mapped directly to the host adapters' tier tables (`claude/references/models.md`, `codex/references/models.md`: `bulk`, `cheap`, `strong`, `top`) and cross-host routing in `modules/adapter/README.md`. `orchestrate` and `dispatch` map work directly to the shared tiers. Add a rule to `orchestrate` only for an observed problem caused by delegation.

### Coordination & Delegation

| Skill | Responsibility | Boundary |
| --- | --- | --- |
| [`orchestrate`](plugin/skills/orchestrate/SKILL.md) | The primary engineer owns the core change and delegates independent work. | Explicit invocation. Reuses `analyst` for open requirements. Can offer a fresh handoff with owner agreement. Fresh review on cumulative diffs after structural rework. No separate planning files or runtime. |
| [`dispatch`](plugin/skills/dispatch/SKILL.md) | Explicit delegation that keeps the main conversation focused on decisions. | One engineer per coupled outcome through revisions; changing engineers requires owner agreement. Rechecks disputes on the final revision and uses a fresh reviewer for cumulative diffs and disputes after structural rework. No automatic routing from `orchestrate`. |
| [`analyst`](plugin/skills/analyst/SKILL.md) | `top`-tier model-invocable task analysis (`Interactive` or `Delegated`): verifies sources and design feedback, stress-tests consumer APIs and responsive UI flows, and maintains the user-facing task in `<run>/requirements.md`. The contract links to the task and records decisions. The parent links the same document and relays open choices. | Strictly read-only on repository files; produces no implementation plan or code diffs. |
| [`architect`](plugin/skills/architect/SKILL.md) | `top`-tier model-invocable iterative architecture exploration (`Interactive` or opt-in `Delegated`): compares current, simpler/deletion, and alternative designs on real callers using isolated reversible probes/prototypes in OS temp storage outside the repository. | Never mutates the active working tree, never creates a mandatory `architect.md` or edits `requirements.md`, and stays strictly opt-in (distinct from read-only `analyst`, counsel-only `advisor`, and independent `review`). |
| [`proxy`](plugin/skills/proxy/SKILL.md) | Explicit `/entrust:proxy` (Claude Code) or `$entrust:proxy` (Codex) handoff owning `scripts/main-proxy.mjs`, `references/main-proxy.md`, and `schemas/proxy-reply.schema.json` for Claude-only execution while relaying messages in the active session journal. | Executes only on Claude models after explicit confirmation via `modules/adapter/agent-run.mjs`; does not replace multi-host planning. |
| [`advisor`](plugin/skills/advisor/SKILL.md) | Standing top-tier second-opinion thread consulted across all material decisions in scope without per-question approval, routing opt-in external providers through `modules/adapter/README.md`. | Advisory only; mutates no files and manages no worker lifecycle. |

### Review, UI & Skill Engineering

| Skill | Responsibility | Boundary |
| --- | --- | --- |
| [`review`](plugin/skills/review/SKILL.md) | Evidence-grounded review across behavior, necessity, design, and tests (`multi` by default for unreviewed whole skills; single reviewer for code or continuation updates), consuming `<run>/contract.md` when present, with optional interactive HTML UI. | Evaluates changes and skill meanings without silently rewriting the author's branch. |
| [`rnd`](plugin/skills/rnd/SKILL.md) | Track each goal across changes of direction. A fresh consumer tests substantial deliveries. A separate critic reviews stalled or expanding studies. | Diagnosis leaves the skill untouched. The lead acts within approval and reviews outgoing material for privacy. Host tools own delegation. The format checker remains shared with repository tests and Claude. |
| [`design-to-code`](plugin/skills/design-to-code/SKILL.md) | Numeric layout/frame verification loop comparing live renders against design packs, overflow sweeps, and explicit deviation ledgers, reading settled flows/states from `<run>/contract.md` or invoking `analyst` when unframed. | Targets Figma/screenshot fidelity and CSS layout invariants; does not invent visual design. |
| [`retro`](plugin/skills/retro/SKILL.md) | Autonomous, agent- and user-invocable skill for mid-run direction zoom-out checkpoints (`Checkpoint`), post-run audits (`Run`), single-session Claude Code telemetry (`Measure`), and user-confirmed multi-session retrospectives (`Corpus`: Claude Code transcripts + attached Codex worker rollouts) with independent privacy checks. | Standalone; edits no skill/code files; `Corpus`/`Measure` do not inspect standalone native Codex sessions; `Corpus` requires scope agreement and `"go"` before reading logs. |
| [`cleanup`](plugin/skills/cleanup/SKILL.md) | Enumerates and removes stale `entrust` temp/state artifacts (`<state>/external/`, standalone reports, scratch leaves) and user-selected inactive `<run>` workspaces on the local machine with user confirmation. | Local maintenance only; never alters git working trees, plugin installations, `.cleanup/` snapshots, or `<state>/retro/` corpora. |

### Host Adapters

| Adapter | Responsibility | Boundary |
| --- | --- | --- |
| [`claude`](plugin/skills/claude/SKILL.md) | Claude Code model-tier map, native subagent mechanics, and external `claude -p` execution plus shared skill lint rules. | Owns Claude-specific behavior and `check-skill.mjs`; delegates shared external lifecycle to `modules/adapter/` and never leaks Claude assumptions into `codex`/`opencode`. |
| [`codex`](plugin/skills/codex/SKILL.md) | External Codex execution with isolated `CODEX_HOME`, explicit filesystem/network rights, git worktrees, and JSON receipts. | Direct CLI driver using `modules/adapter/`; intentionally independent of the official OpenAI Codex plugin. |
| [`opencode`](plugin/skills/opencode/SKILL.md) | OpenCode V2 server lifecycle, catalogue-based model family resolution (newest release first), permissions, and question callbacks. | Talks exclusively to OpenCode V2 HTTP/OpenAPI surfaces using `modules/adapter/`; never scrapes desktop UI state. |

## Where Decisions & Evidence Live

- **Workflow & architectural decisions:** [decisions/README.md](decisions/README.md) (ADR index with context, rejected alternatives, and revisit conditions).
- **Empirical findings:** [research/README.md](research/README.md) (distilled notes from host probes, skill reviews, and coordinator trials).
- **Plugin dev rules & open defects:** [AGENTS.md](AGENTS.md) and [ISSUES.md](ISSUES.md); install overview in [plugin/README.md](plugin/README.md).
