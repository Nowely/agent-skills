# entrust — plugin instructions

Read alongside the root [`AGENTS.md`](../../AGENTS.md).

## Rules

- **Skill-check ownership:** Root `scripts/skills.test.mjs` imports the shared skill rules from `plugin/skills/rnd/scripts/check.mjs` and Claude-specific rules from `plugin/skills/claude/scripts/check-skill.mjs`. Changing either file changes repository-wide skill checks and ships with an `entrust` release.
- **Research runs (`rnd`):** An `rnd` run creates a folder under `plugins/entrust/research/<date>-<slug>/` only when it produces a record file ([`reflection.md#the-record`](plugin/skills/rnd/references/reflection.md#the-record)). Keep iterations as separate numbered files and commit each round's privacy-checked evidence before starting the next round.

## Checks

Run suites covering what you changed from `plugins/entrust/` (each suite's header states what it covers):

- After editing any `SKILL.md` or file it links: `node scripts/skills.test.mjs` (from repo root).
- After changing the Codex driver, protocol fixture, or conformance suite: `node evals/conformance.test.mjs` (uses local Codex CLI; skipped in CI).
- Full offline matrix: `node evals/run-all.mjs --skip-conformance`. PR CI uses it on Ubuntu and on macOS
  for changes outside review; review-only PRs use `node evals/run-all.mjs --macos-smoke` on macOS.
- Live/token-spending gates (`fidelity.test.mjs --require-live`, `orchestrate-live.test.mjs`) run only on explicit request.
