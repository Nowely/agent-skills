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
| Earlier research and what it settled | `plugins/<name>/research/README.md` (the index; search it before a study or a design) |
| Known open defects | `plugins/<name>/ISSUES.md`; read `CHANGELOG.md` by release heading, never whole |
| Releases and version bumps | [`RELEASING.md`](RELEASING.md) |
| Repository-level decisions | [`DECISIONS.md`](DECISIONS.md) |

## Checks

Run the suites covering what you changed. PR CI runs the full offline suite on Ubuntu. Check macOS behaviour locally
when a change touches it; CI on `main` and manual runs cover both OSes.

| What changed | Command |
| --- | --- |
| Any `SKILL.md` or file it links | `node scripts/skills.test.mjs` |
| `scripts/release.mjs` | `node scripts/release.test.mjs` |
| `plugins/terse/` pages or scripts | `node plugins/terse/evals/pages.test.mjs && node plugins/terse/evals/content.selftest.mjs && node plugins/terse/plugin/skills/rewrite/scripts/selftest.mjs` |
| `plugins/<name>/research/` (a run added or renamed) | `node scripts/research-index.test.mjs` |
| Repository docs, manifests, READMEs, or hygiene rules | `node scripts/hygiene.test.mjs` |
| `plugins/entrust/` | Run affected suites in `plugins/entrust/evals/`; full offline run is `node evals/run-all.mjs --skip-conformance` from `plugins/entrust/` |

## Repository rules

- **Commits:** GitHub squash-merges copy the PR title and body into `main`, so commits and PRs share one format: `<type>(<scope>): <imperative summary>` (`types`: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `release`; `scopes`: plugin name such as `entrust` or `terse`, `constitution`, or `repo`), lowercase start after `: `, no trailing period, `<= 65` chars for PR titles (`<= 72` chars with ` (#N)`). One theme per commit; state what changed and why. Use [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md) (`## Why` and `## Changes`) for PR descriptions with concise facts or compact before/after tables (omit `## Verification` sections, test/validation logs, attribution trailers such as `Co-Authored-By:` or `Generated with`, `Known issues`/`ISSUES.md`, `research/`/`evals/` path dumps, and internal IDs `E<n>`/`D<n>`); put verification logs and forensics in PR comments, `DECISIONS.md`, or `ISSUES.md`. Put version bumps in their own commit on the PR branch and keep changelog entries under `## Unreleased` until release. The owner's standing word: commit and push to the work's PR branch as the work goes, drafts included, so results are not lost; a merge, a tag, a release, a push to the default branch or a force-push needs the owner's word.
- **Release notes:** Write `## Unreleased` entries for plugin users — what was added, changed, fixed, or broken — as short scannable `-` bullets (<= 400 chars each), optionally under standard headings (`Breaking`, `Added`, `Changed`, `Fixed`, `Removed`, `Deprecated`, `Security`). Never include test/validation logs, `Known issues`, `research/` or `evals/` paths, or internal IDs (`E<n>`, `D<n>`); keep forensics in PR comments, `DECISIONS.md`, or `ISSUES.md`. Enforced by `scripts/release.mjs` and `scripts/hygiene.test.mjs`.
- **Repository hygiene:** Keep `.claude-plugin/marketplace.json`, `plugin.json`, plugin `README.md`, and cross-host `agents/openai.yaml` policies in sync in the same PR, and never commit local artifacts, dumps, or stray `node_modules/`. Verified by `node scripts/hygiene.test.mjs`.
- **Subagent fan-outs:** Agree the team (agents, models, a ceiling) with the owner once: at the start, when the need appears, or before a new milestone; not for each launch. A model above the cheapest tier the plan names is always named. The owner may ask to be asked. The lists are in [`plan.md`](plugins/entrust/plugin/skills/orchestrate/references/plan.md#approvals-agreed-once) and [`DECISIONS.md`](DECISIONS.md) D1.
- **Portable workflows:** Keep shared skills and scripts host- and VCS-neutral. Put host- or VCS-specific commands, formats, and assumptions in the matching adapter.
- **Out-of-scope defects:** Record defects found in passing in `plugins/<name>/ISSUES.md` (or a root `ISSUES.md` for repo-wide issues) instead of fixing them in the same change (a read-only agent reports it). Remove an entry when its fix lands and enters `CHANGELOG.md`.
- **Decisions:** Check the relevant `DECISIONS.md` (root or `plugins/<name>/DECISIONS.md`) before proposing options on a recurring architectural or workflow choice. Record new owner decisions there when a future session might otherwise re-propose a rejected option (format is in the file header).
- **Research & privacy:** Research runs live under `plugins/<name>/research/<date>-<slug>/` (or `research/<date>-<slug>/`). Everything gathered for research is private by default: track only material safe to publish on this repository's front page, including details private only in combination with public ones. A run's files enter the tree after the privacy read, in the turn of the commit that takes them. Public scope: [`DECISIONS.md`](DECISIONS.md) D8.
