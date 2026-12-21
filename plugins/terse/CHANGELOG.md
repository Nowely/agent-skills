# Changelog

Hand-written per release from the tagged git log. Dates are the tagged commit dates; detailed
forensics remain in the repository references and release notes.

## 0.7.5 — 2026-12-21

### Changed

- `latest --root` also lists `requirements.md` so a resumed task can follow its upstream description.
- Remove hardcoded numeric limits, dated host measurements, and cross-plugin paths from `references/genres/skill-page.md`, stating structural skill-page rules qualitatively and deferring exact caps to vendor documentation and the Agent Skills open specification.

## 0.7.4 — 2026-12-10

### Changed

- Move default `terse` run directories from `<tmp>/terse-<uuid>-<slug>` to `<tmp>/terse/<project>/run-<slug>-<hex>/`, require `RUN_ROOT` to be absolute, add `latest [--slug <slug>]` recovery surfacing upstream `contract.md` and `purpose.md`, and distinguish verified facts and owner decisions from unconfirmed `draft`/`gaps` proposals.

## 0.7.3 — 2026-12-10

### Changed

- Remove orphaned `references/benchmark.md` and the unedited `references/practices-full.md` survey dump (~335 KB) from the installed payload, and update historical provenance citations to point to git history.

## 0.7.2 — 2026-12-10

### Changed

- Describe `clarity` in `plugin.json` and `.claude-plugin/marketplace.json` as explicitly invoked, matching its host invocation policy.

## 0.7.1 — 2026-12-05

### Changed

- The genre note for skill pages says that Claude Code re-attaches an invoked skill after a compaction only in the
  process that invoked it: on 2.1.330, n=1 each, one process brought the skill back whole, and a session resumed in
  a new process brought none. Before, it said only that the most recent invocation of each skill is re-attached.

## 0.7.0 — 2026-10-21

### Breaking

- `clarity` now requires explicit invocation in Codex and Claude Code (`$terse:clarity` or `/terse:clarity`); it no longer starts automatically.

### Changed

- All four skills use native Codex and Claude Code host instructions for model tiers, batched critics, same-writer continuation, and temporary-by-default run storage (`RUN_ROOT`/`RUN`).
- Updated skill-page guidance with Claude Code's 5,000-token per-skill compaction retention cap (within 25,000 shared tokens), Anthropic's structural limits, and rules for keeping edits lossless when cutting pages.

### Fixed

- Link `writing-rules.md`, `curse-of-knowledge.md`, `genres/code-comments.md`, `measurements.md`, and `truth.md` directly from `audit`, `clarity`, and `rethink`, and add a Contents list at the top of `references/roles.md`.
- Keep Node 22+ requirements in sync between `package.json` (`engines.node`) and README.

## 0.6.0 — 2026-09-30

### Changed

- `clarity` now clarifies expected return values, asks the user instead of guessing when ownership or next steps are ambiguous, and applies its pre-writing questions during revisions too.
- `clarity` closes its pre-writing checks by picking the document structure (`rules.md`) for how readers scan it, treats a list-shaped answer directly as the conclusion, and quotes source text inline rather than pointing elsewhere.
- `rules.md` recommends numbered lists for three or more steps and keeps list enumerations below tables instead of raw `<br>` HTML tags in cells.
- Moved silent-check instructions from `clarity`'s always-loaded description into its body so they load only on invocation.

### Fixed

- Link `writing-rules.md`, `curse-of-knowledge.md`, and `truth.md` directly in `rewrite` where critic briefs consume them.
- Add a top-level index of all 34 entries in `references/measurements.md` and document Node 22+ where `rewrite` runs its section script.

## 0.5.0 — 2026-09-28

### Added

- Add `references/genres/skill-page.md` (linked from `clarity` and `agent-brief.md`) covering vendor guidance for skill pages and standing agent instructions, including Claude Code's post-compaction skill retention limit.

### Fixed

- Simplify the README update instruction to a single `claude plugin update terse@nowely` command, which refreshes the marketplace automatically.

## 0.4.0 — 2026-09-28

### Breaking

- `audit` now asks in step 1 whether to write reports to a repo folder (`audits/` by default) or its run directory, and `rewrite` takes the report path instead of the audit run directory.

### Added

- Add genre notes (linked from `clarity`) for review comments, tickets/issues, and UI text/error messages.

### Changed

- Make each `audit` run standalone without storing regression scores, and update `rewrite` to score existing vs. rewritten text side-by-side against the audit questions (or 3–5 fresh questions when run standalone).

### Fixed

- Update `rewrite`'s section report to compare drafts against repairs directly without hand-maintained `budgets.json` keys, and count CJK/Thai text using `Intl.Segmenter` word segmentation.
- Request raw source text rather than raw markdown in the genre scout brief, and keep `task-reader` commands scoped to `$TMPDIR`.
- Document actual run lifetime and `~/.claude` data-directory permissions in `references/run.md`, and align `references/prior-art.md` survey counts.
- Add pushback guidance directly in `clarity` to recheck disputed facts at their source before conceding, and freeze `writing-rules.md` block formatting accurately without changing its SHA-256 hash.

## 0.3.0 — 2026-09-28

### Added

- Add `clarity`, a lightweight skill for everyday developer writing (commits, review comments, replies) with six genre notes and examples in `examples.md`.

### Changed

- Restructure installed plugin layout to `plugins/terse/plugin/` (`skills/`, `references/`, `README.md`, `LICENSE`, `package.json`), keeping changelogs and authoring files outside installs.
- Update `audit`, `rewrite`, and `rethink` to deliver conclusions with supporting evidence and dated rationale (`measurements.md`), applying writing principles with reader judgment.

### Fixed

- Fix links, measurement descriptions (`writing-rules.md`, `practices-full.md`), and README documentation covering skill overrides, run storage, and approvals.

## 0.2.0 — 2026-09-26

### Added

- Add genre notes in `references/genres/` for plugin/skill-library and CLI-tool READMEs, plus an automatic genre scout fallback for uncovered document types.
- Add `references/benchmark.md` for benchmarking skills against unguided agents.

### Changed

- Streamline `rewrite` and `rethink` from iterative bake-off rounds into a single writer pass, parallel critics, one targeted repair, and post-edit verification.
- Run `audit` and `rewrite` in light (read-only) mode by default, running runnable verification (`task-reader`) only in full mode.
- Update `rethink` to stop at an interactive plan screen (context, sections, devices, budgets), and update `audit` to lead with cold-reader readability notes.
- Reframe `references/rules.md` as two core requirements (readability and truth within scope) plus cited recommendations rather than rigid quotas.
- Consolidate shared references (`roles.md`, `rules.md`, `truth.md`, `run.md`, `writing-rules.md`, `curse-of-knowledge.md`, `measurements.md`) under `references/`, store runs outside the repo, and refresh the README.

### Removed

- Remove legacy round-loop scripts and pages (`ledger.mjs`, `round.mjs`, `dup.mjs`, `rule1.mjs`, `loop.md`, `critic-briefs.md`, `bake-off.md`, `rethink`'s `stages.md`).

### Fixed

- Fix `rewrite`, `audit`, and `rethink` script and run-directory resolution when installed as a plugin (`${CLAUDE_SKILL_DIR}/scripts`, plugin data directory, and distinct run directories).

## 0.1.1 — 2026-09-17

### Changed

- Update critic briefs, worked examples, and instructions to match the rename from `codex-delegate` to `entrust` (`entrust:codex`, `entrust:codex-agent`, `RIGHTS:` header instead of `SEAT:`), and replace "seat" terminology with agent/critic/reader.

## 0.1.0 — 2026-09-12

### Added

- Initial release with three user-invoked skills (`audit`, `rethink`, and `rewrite`) that require approval before writing to files.
- `audit` builds a reader profile, derives verification questions from code, and reports readability and accuracy findings without suggesting edits.
- `rethink` determines document structure, terminology, and ordering from genre patterns and stops at a skeleton for approval.
- `rewrite` drafts and refines text against a skeleton or audit report through non-overlapping critic passes, structural scripts, and frozen reference blocks.
