# agent-skills

Plugin marketplace `nowely` for Codex and Claude Code. Each plugin lives under `plugins/<name>/`:

- `plugins/<name>/plugin/` — the installed payload (`.claude-plugin/plugin.json`, `skills/`, optional shared non-skill resources such as `modules/`, `agents/`, `references/`, `scripts/`, plus `README.md`, `LICENSE`, `package.json`).
- `plugins/<name>/` — working files kept out of installs (`AGENTS.md`, `DESIGN.md`, `CHANGELOG.md`, `decisions/`, `ISSUES.md`, `evals/`, `research/`).

Release tags use `<name>@X.Y.Z`.

## Where to look

| Topic | File |
| --- | --- |
| Plugin-specific rules | [`plugins/entrust/AGENTS.md`](plugins/entrust/AGENTS.md), [`plugins/terse/AGENTS.md`](plugins/terse/AGENTS.md) (read when working on that plugin) |
| Plugin design, principles, and skill boundaries | [`plugins/entrust/DESIGN.md`](plugins/entrust/DESIGN.md), [`plugins/terse/DESIGN.md`](plugins/terse/DESIGN.md) (read before creating, changing, or reviewing skills) |
| Skill research, evaluation, or development | [`entrust:rnd`](plugins/entrust/plugin/skills/rnd/SKILL.md) |
| Earlier research and what it settled | `plugins/<name>/research/README.md` (the index of distilled notes; search it before a study or design) |
| Known open defects | `plugins/<name>/ISSUES.md`; read `CHANGELOG.md` by release heading, never whole |
| Releases and version bumps | [`RELEASING.md`](RELEASING.md) |
| Repository-level decisions (ADRs) | [`decisions/README.md`](decisions/README.md) (plugin decisions live in `plugins/<name>/decisions/README.md`) |
| Shared personal agent constitution | [`CONSTITUTION.md`](CONSTITUTION.md) (hosted here; `AGENTS.md` and `RELEASING.md` govern this repository's workflow, branching, and release rules) |

## Checks

Run the suites covering what you changed. PR CI runs the full offline suite on Ubuntu. Check macOS behaviour locally
when a change touches it; CI on `main` and manual runs cover both OSes.

| What changed | Command |
| --- | --- |
| Any `SKILL.md` or file it links | `node scripts/skills.test.mjs` |
| `scripts/release.mjs` | `node scripts/release.test.mjs` |
| `plugins/terse/` pages or scripts | `node plugins/terse/evals/pages.test.mjs && node plugins/terse/evals/content.selftest.mjs && node plugins/terse/plugin/skills/rewrite/scripts/selftest.mjs` |
| `DESIGN.md`, `decisions/`, or `plugins/<name>/research/` | `node scripts/knowledge.test.mjs` |
| Repository docs, manifests, READMEs, or hygiene rules | `node scripts/hygiene.test.mjs` |
| `plugins/entrust/` | Run affected suites in `plugins/entrust/evals/`; full offline run is `node evals/run-all.mjs --skip-conformance` from `plugins/entrust/` |

## Repository rules

- **Commits & PRs:** GitHub squash-merges copy the PR title and body into `main`, so commits and PRs share one format: `<type>(<scope>): <imperative summary>` (`types`: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `release`; `scopes`: plugin name such as `entrust` or `terse`, `constitution`, or `repo`), lowercase start after `: `, no trailing period, `<= 65` chars for PR titles (`<= 72` chars with ` (#N)`). One theme per commit; state what changed and why. Use [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md) (`## Why` and `## Changes`) for PR descriptions with concise facts or compact before/after tables (omit `## Verification` sections, test/validation logs, attribution trailers such as `Co-Authored-By:` or `Generated with`, `Known issues`/`ISSUES.md`, `research/`/`evals/`/`decisions/`/`DESIGN.md` path dumps, and internal IDs `E<n>`/`D<n>`/`ADR-<n>`); put verification logs and forensics in PR comments, `decisions/`, or `ISSUES.md`. Put version bumps in their own commit on the PR branch and keep changelog entries under `## Unreleased` until release.
- **Pushing & merging:** The owner's standing word: commit and push to the work's PR branch as the work goes, drafts included, so results are not lost; a merge, a tag, a release, a push to the default branch or a force-push needs the owner's word.
- **Release notes:** Write `## Unreleased` entries for plugin users — what was added, changed, fixed, or broken — as short scannable `-` bullets (<= 400 chars each), optionally under standard headings (`Breaking`, `Added`, `Changed`, `Fixed`, `Removed`, `Deprecated`, `Security`). Never include test/validation logs, `Known issues`, `research/`, `evals/`, `decisions/`, or `DESIGN.md` paths, or internal IDs (`E<n>`, `D<n>`, `ADR-<n>`); keep forensics in PR comments, `decisions/`, or `ISSUES.md`. Enforced by `scripts/release.mjs` and `scripts/hygiene.test.mjs`.
- **Repository hygiene:** Keep `.claude-plugin/marketplace.json`, `plugin.json`, plugin `README.md`, and cross-host `agents/openai.yaml` policies in sync in the same PR, and never commit local artifacts, dumps, or stray `node_modules/`. Verified by `node scripts/hygiene.test.mjs`.
- **Guardrails (80/20 Pareto):** Target ~80% coverage with cheap, high-leverage checks rather than chasing 100% enforcement; automate a new edge case only after it recurs (`>= 2` times) or breaks a release/install ([root ADR-0005](decisions/0005-prefer-pareto-guardrails-over-exhaustive-enforcement.md)). Applies only to guardrails/checks, never to architecture or clean refactoring.
- **Subagent fan-outs:** Agree roles, models and effort with the owner once, before the first launch or as part of the plan. Reuse approval within its scope across stages. Agent counts are estimates. Respect host capacity and explicit owner limits. A model above the cheapest tier the plan names is always named. The owner may ask to be asked. The rules stand in [`coordinate`](plugins/entrust/plugin/skills/coordinate/SKILL.md#agents) and [root ADR-0001](decisions/0001-agree-subagent-teams-once-and-push-work-continuously.md).
- **Portable workflows:** Keep shared skills and scripts host- and VCS-neutral. Put host- or VCS-specific commands, formats, and assumptions in the matching adapter ([root ADR-0006](decisions/0006-keep-workflows-vcs-neutral-with-git-fast-path.md)).
- **Out-of-scope defects:** Record defects found in passing in `plugins/<name>/ISSUES.md` (or a root `ISSUES.md` for repo-wide issues) instead of fixing them in the same change (a read-only agent reports it). Remove an entry when its fix lands and enters `CHANGELOG.md`.
- **Decisions:** Check the relevant ADR index ([`decisions/README.md`](decisions/README.md) or `plugins/<name>/decisions/README.md`) before proposing options on an architectural or workflow choice. Record new owner decisions as numbered ADRs only when they pass all three gates in [`decisions/README.md`](decisions/README.md).
- **Research efficiency:** Check `plugins/<name>/research/README.md` before designing a study so settled null results are not re-run under minor rewordings. Favor structural interventions (workflow boundaries, fresh blind contexts, executable or mutation checks, input/artifact wiring) over tuning prompt prose, and stop tuning prose after one null or regressive pilot. Evaluate the real delivered artifact after the workflow's own review and repair loop rather than spending sessions grading isolated text drafts. Verify the baseline actually reproduces the target failure on the pilot cases (`>= 50%` failure rate on the targeted defect) before running a comparison—never compare variants on a benchmark already at ceiling. Start with a bounded pilot (`3–4` real failure cases, `<= 2` runs per arm) with an explicit context/run budget and early-stop rule: trigger [`entrust:retro`](plugins/entrust/plugin/skills/retro/SKILL.md#choose-the-route) `Checkpoint` (`continue` / `narrow` / `stop`) on two consecutive null rounds, a ceiling baseline, or reaching the budget, and ask the owner before expanding ([research method](plugins/entrust/plugin/skills/rnd/references/research.md#keep-studies-lean)).
- **Research & privacy:** Empirical findings live as flat distilled notes under `plugins/<name>/research/YYYY-MM-DD-<slug>.md` (keep raw logs and scratch directories in OS temp storage outside git; track only material safe for the repository front page after a privacy read, excluding personal home paths, session IDs/titles, and verbatim owner quotes — aggregate/per-session metrics and stop-hook summaries are allowed).
