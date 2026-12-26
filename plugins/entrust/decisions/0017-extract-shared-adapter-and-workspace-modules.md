# ADR-0017: Extract shared adapter and workspace modules

- **Status:** Accepted
- **Date:** 2026-12-10
- **Scope:** adapter, workspace, routing, orchestrate, cleanup
- **Stands at:** [DESIGN.md](../DESIGN.md), [adapter README](../plugin/modules/adapter/README.md), [external.md](../plugin/modules/adapter/external.md), [workspace README](../plugin/modules/workspace/README.md)

## Context & Motivation

Shared external-adapter runtime code (`adapters.mjs`, `adapter-status.mjs`, `agent-run.mjs`, `drivers.mjs`, `mailbox.mjs`, `json-schema.mjs`, `five-fields.schema.json`), the shared external lifecycle protocol (`external.md`), and cross-host model routing / per-invocation skills policy still lived inside `skills/orchestrate/` (a skill slated for replacement by `coordinate`). Every external adapter (`claude`, `codex`, `opencode`), `proxy`, `advisor`, `coordinate`, and `cleanup` depended on files under `skills/orchestrate/`, and `skills/keeper/` exposed a slash-command skill wrapper primarily to host `run.mjs`, `capture-check.mjs`, and `run.md`. Meanwhile, the experimental `swarm` skill had no active usage and carried the only remaining literal-fragment duplication (`evals/fragments.mjs`).

## Decision

1. **Introduce non-skill shared modules under `plugins/entrust/plugin/modules/`:**
   - `modules/adapter/`: canonical `README.md` (cross-host provider/model routing, unavailability/tiers/effort policy, per-invocation skills, module layout), `external.md` (external-agent lifecycle protocol using `<plugin-root>/modules/adapter/agent-run.mjs`), `adapters.mjs`, `adapter-status.mjs`, `agent-run.mjs`, `drivers.mjs`, `mailbox.mjs`, `json-schema.mjs`, and `five-fields.schema.json`.
   - `modules/workspace/`: canonical `README.md` (run workspace contract, `<run>/contract.md` schema, checkpoints/recovery, capture helper, cleanup retention), `run.mjs`, and `capture-check.mjs`.
2. **Convert `keeper` into non-skill `modules/workspace/` and delete unused `swarm`:** Remove `skills/keeper/` and `skills/swarm/` (along with `evals/swarm.test.mjs`, `evals/fragments.mjs`, `evals/fragments.test.mjs`, and `"swarm"` manifest/temp-kind entries) so shared modules do not pollute host skill catalogues with unused slash commands.
3. **Clean cut without compatibility shims:** Delete legacy forwarder stubs (`skills/orchestrate/scripts/temp-dir.mjs`, `capture-check.mjs`) and rename multi-agent external state directories cleanly from `<state>/orchestrate/<project-slug>/<run>/` to `<state>/external/<project-slug>/<run>/` across docs, `codex/scripts/driver.mjs`, and `cleanup.mjs`.
4. **Validate module docs like skill docs:** Narrow the `README.md` skip in `scripts/skills.test.mjs` and `skills/claude/scripts/check-skill.mjs` to the plugin root `README.md` so `modules/*/README.md` are checked by Rule 5/6/8/12, and keep `modules/adapter/README.md` free of a markdown link to `external.md` so lightweight callers (`coordinate`, `advisor`) do not transitively pull the full external lifecycle protocol.

## Rejected Alternatives

- **Keeping shared adapter runtime inside a new `skills/external/` skill or retaining `skills/keeper/` as a skill:** Exposes internal plumbing as user-facing slash commands in host catalogues, inflating listing overhead and blurring the boundary between user workflows and shared plugin infrastructure.
- **Naming the folder `shared/` or `driver/` with `module.md`:** `modules/{adapter,workspace}/README.md` uses standard markdown discovery conventions (`README.md`) while keeping runtime semantics clear (`adapter` for external execution + routing; `workspace` for run persistence + capture).
- **Retaining compatibility forwarders in `skills/orchestrate/scripts/` or dual `<state>/orchestrate` + `<state>/external` scanning in `cleanup.mjs`:** Keeps dead code paths alive right before retiring `orchestrate`; the owner explicitly preferred a clean cut with no backwards-compatibility shims.
- **Keeping `swarm` as an opt-in experiment:** Unused in practice, carried unresolved scale/plan-registration gaps, and forced extra adapter manifest fields, cleanup categories, and fragment-sync tests.

## Evidence

- `skills/orchestrate/scripts/` and `skills/orchestrate/references/external.md` were directly imported or linked across `claude`, `codex`, `opencode`, `proxy`, `advisor`, `coordinate`, and `cleanup` prior to extraction.
- `scripts/skills.test.mjs` Rule 6 enforces 1-hop reference acyclicity across files under `plugin/` outside `plugin/skills/`; excluding markdown links from `modules/adapter/README.md` to `external.md` keeps lightweight callers 1-hop clean while adapters directly link both files.
- `cleanup.mjs` already reserves `<tmp>/entrust/runs/<run>` for 2-level no-report runs, so `<state>/external/<project-slug>/<run>/` avoids namespace collision.

## Revisit When

When `skills/orchestrate/` is fully deleted (removing its remaining card/return/lint-draft scripts and `retro.mjs`'s card parser dependency), when a third shared non-skill module warrants formal module discovery metadata, or if high-fan-out batch map-reduce becomes an active workflow requirement again.
