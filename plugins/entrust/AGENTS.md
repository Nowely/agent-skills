# entrust — plugin instructions

Read alongside the root [`AGENTS.md`](../../AGENTS.md).

## Rules

- **Skill-check ownership:** Root `scripts/skills.test.mjs` imports the shared skill rules from `plugin/skills/rnd/scripts/check.mjs` and Claude-specific rules from `plugin/skills/claude/scripts/check-skill.mjs`. Changing either file changes repository-wide skill checks and ships with an `entrust` release.
- **Research runs:** A run (of `rnd`, or any research under `orchestrate`) creates a folder under `plugins/entrust/research/<date>-<slug>/` only when it produces a record file ([`reflection.md#the-record`](plugin/skills/rnd/references/reflection.md#the-record)), writes it in the run's temporary directory, and moves it into the tree after the privacy read. Keep iterations as separate numbered files; where the owner has allowed commits, commit each round's evidence before the next round. Add the run's row to [`research/README.md`](research/README.md) in the same commit.

## Checks

Run suites covering what you changed from `plugins/entrust/` (each suite's header states what it covers):

- After changing the Codex driver, protocol fixture, or conformance suite: `node evals/conformance.test.mjs` (uses local Codex CLI; skipped in CI).
- Full offline matrix: `node evals/run-all.mjs --skip-conformance`. PR CI runs it on Ubuntu; use it on a local
  Mac to verify macOS. CI on `main` and manual runs cover both OSes.
- Live/token-spending gates (`fidelity.test.mjs --require-live`, `orchestrate-live.test.mjs`) run only on explicit request.
