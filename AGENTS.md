# agent-skills

Plugin marketplace `nowely` for Codex and Claude Code. Each plugin lives under `plugins/<name>/`:

- `plugins/<name>/plugin/` — the installed payload (`plugin.json`, `skills/`, `README.md`, `LICENSE`, `package.json`).
- `plugins/<name>/` — working files kept out of installs (`AGENTS.md`, `CHANGELOG.md`, `DECISIONS.md`, `ISSUES.md`, `evals/`, `research/`).

Release tags use `<name>@X.Y.Z`.

## Where to look

| Topic | File |
| --- | --- |
| Plugin-specific rules | `plugins/<name>/AGENTS.md` (read when working on that plugin) |
| Skill research, evaluation, or development | [`entrust:rnd`](plugins/entrust/plugin/skills/rnd/SKILL.md) |
| Releases and version bumps | [`RELEASING.md`](RELEASING.md) |
| Repository-level decisions | [`DECISIONS.md`](DECISIONS.md) |

## Checks

Run the suites covering what you changed. PR CI runs the full offline suite on Ubuntu. Check macOS behaviour locally
when a change touches it; CI on `main` and manual runs cover both OSes.

| What changed | Command |
| --- | --- |
| Any `SKILL.md` or file it links | `node scripts/skills.test.mjs` |
| `scripts/release.mjs` | `node scripts/release.test.mjs` |
| `plugins/terse/` pages or scripts | `node plugins/terse/evals/pages.test.mjs && node plugins/terse/plugin/skills/rewrite/scripts/selftest.mjs` |
| `plugins/entrust/` | Run affected suites in `plugins/entrust/evals/`; full offline run is `node evals/run-all.mjs --skip-conformance` from `plugins/entrust/` |

## Repository rules

- **Commits:** One theme per commit; state what changed and why. Put version bumps in their own commit on the PR branch, keep changelog entries under `## Unreleased` until release, and omit attribution trailers.
- **Subagent fan-outs:** State the agent count and models before spawning and wait for approval. An approved plan naming them (or a reply delegating the choice) counts as approval; editing the plan after approval voids it.
- **Portable workflows:** Keep shared skills and scripts host- and VCS-neutral. Put host- or VCS-specific commands, formats, and assumptions in the matching adapter.
- **Out-of-scope defects:** Record defects found in passing in `plugins/<name>/ISSUES.md` (or a root `ISSUES.md` for repo-wide issues) instead of fixing them in the same change. Remove an entry when its fix lands and enters `CHANGELOG.md`.
- **Decisions:** Check the relevant `DECISIONS.md` (root or `plugins/<name>/DECISIONS.md`) before proposing options on a recurring architectural or workflow choice. Record new owner decisions there when a future session might otherwise re-propose a rejected option (format is in the file header).
- **Research & privacy:** Research runs live under `plugins/<name>/research/<date>-<slug>/` (or `research/<date>-<slug>/`). Everything gathered for research is private by default: track only material safe to publish on this repository's front page, including details private only in combination with public ones.
