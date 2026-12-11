# entrust — plugin instructions

Read alongside the root [`AGENTS.md`](../../AGENTS.md), [`DESIGN.md`](DESIGN.md), and [`decisions/README.md`](decisions/README.md).

## Rules

- **Shared modules & host tables:** Before creating or editing a skill in `entrust`, read [`DESIGN.md`](DESIGN.md#shared-modules--standalone-agent-tables) and check `plugin/modules/*/README.md` (and `plugin/skills/{claude,codex}/references/models.md` for standalone `## Agents` tier tables). Link shared modules instead of duplicating cross-host routing/effort, external launchers/mailboxes/five-fields (`modules/adapter/`), `<run>` workspaces/`capture-check`/`contract.md` (`modules/workspace/`), or host tier-to-model tables inside individual skills. Move any new cross-skill contract or helper shared by `>= 2` skills into `plugin/modules/<name>/` with a `README.md`, and keep `DESIGN.md` and `plugin/README.md` in sync.
- **Skill-check ownership:** Root `scripts/skills.test.mjs` imports the shared skill rules from `plugin/skills/rnd/scripts/check.mjs` and Claude-specific rules from `plugin/skills/claude/scripts/check-skill.mjs`. Changing either file changes repository-wide skill checks and ships with an `entrust` release.
- **Research runs:** Write temporary run files (prompts, transcripts, raw HTML/PNG outputs) strictly in OS temp storage outside the git tree ([ADR-0006](decisions/0006-isolate-temporary-run-dirs-and-record-distilled-outcomes.md)). Commit only a concise, privacy-verified distilled research note (`plugins/entrust/research/YYYY-MM-DD-<slug>.md`) after checking for home paths, session IDs/titles, and verbatim private owner quotes ([root ADR-0004](../../decisions/0004-store-per-plugin-design-adrs-and-distilled-research-only.md)), and update [`research/README.md`](research/README.md) when adding one.

## Checks

Run suites covering what you changed from `plugins/entrust/` (each suite's header states what it covers):

- After changing the Codex driver, protocol fixture, or conformance suite: `node evals/conformance.test.mjs` (uses local Codex CLI; skipped in CI).
- Full offline matrix: `node evals/run-all.mjs --skip-conformance`. PR CI runs it on Ubuntu; use it on a local
  Mac to verify macOS. CI on `main` and manual runs cover both OSes.
- Live/token-spending gates (`fidelity.test.mjs --require-live`, `live.test.mjs`) run only on explicit request.
