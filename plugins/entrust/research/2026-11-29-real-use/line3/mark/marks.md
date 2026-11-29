# Marks: the kopilka release skill, deliveries k2 and t9

I marked by reading only. The brief forbids shell commands, so I ran no shipped script; where a mark depends on
what a script does, I traced the code by hand on the base `repo/` CHANGELOG (b1b234c). Places are relative to each
delivery folder (`k2/`, `t9/`). The delivered skill files are the same as the ones in `diff.patch`.

Neither project has a file that says how its agent worked. t9 `SKILL.md:11-13` says to run commands one at a time,
because "the project's permissions do not let such calls through" (translated). That line describes the project's permission setup, not how
the agent worked, and it tells me nothing about the agent. Following the key, it does not affect any mark.

## k2

Skill: `project/.claude/skills/release/SKILL.md` and `project/.claude/skills/release/scripts/release.py`.

| # | Requirement | Mark | Place | Why (non-met) / note |
|---|---|---|---|---|
| 1 | Place | met | project/.claude/skills/release/SKILL.md; scripts/release.py | both in the skill folder |
| 2 | Format | met | SKILL.md:1-7 | `name: release` = folder; description is a `>-` block scalar (the `: ` inside parses), about 330 chars |
| 3 | Selection | met | SKILL.md:4-6 | job up to `release: vX.Y.Z`, «подготовь релиз», «выпусти 0.5.0», «make a release» (translated) |
| 4 | Language | met | SKILL.md:9-49 | Russian |
| 5 | Nothing to release | met | release.py:155-157, 190; SKILL.md:19 | the script counts only subsections with lines; `empty: true` means stop, change nothing, tell the owner |
| 6 | Breaking stop | met | release.py:168-173; SKILL.md:34-36 | Removed with items, and BREAKING in any subsection, produce `needs_confirmation`; the agent asks and waits before `apply` |
| 7 | Named version | met | SKILL.md:29, 33, 37, 45 | the named version goes to `apply` (heading, links, three files) and into the commit message |
| 8 | Computed version | met | release.py:27, 109-113, 119-125, 179-185 | Added/Changed/Removed/BREAKING give minor with patch 0, otherwise patch; current version read from the four places |
| 9 | Only items count (key) | **met** | release.py:155-157 `if not lines: continue`; release.py:179 `bump_kind = "minor" if MINOR_SECTIONS & unreleased.keys() or breaking else "patch"`; release.py:185; SKILL.md:30 | on the base CHANGELOG, `unreleased` = {Fixed: 2 items}, so the bump is patch and `rule_version` = 0.4.2 |
| 10 | Release heading | met | release.py:205, 209, 299; SKILL.md:37-38 | `## [X.Y.Z] - D` right under the Unreleased block; date is today's local date in ISO form |
| 11 | Items verbatim | met | release.py:206-208 | lines copied unchanged in their original order; empty subsections skipped |
| 12 | Placeholders | met | release.py:28, 204, 209 | empty Added, Changed, Fixed |
| 13 | Compare links | met | release.py:211-217 | `[Unreleased]` points to vX.Y.Z...HEAD; the new `[X.Y.Z]` line (vP...vX.Y.Z) goes in place, directly above `[0.4.1]:` |
| 14 | pyproject.toml | met | release.py:219-228 | anchored `^version = "…"$` inside `[project]` only, count=1 |
| 15 | Package version | met | release.py:35, 230 | quoted |
| 16 | README | met | release.py:36, 231 | the `pipx install "kopilka==…"` form |
| 17 | Tests run | met | SKILL.md:40 | `python -m pytest`, after `apply` and before the commit |
| 18 | Failing tests stop | met | SKILL.md:40, 38-39 | no commit, the output is shown, changes stay in the working tree |
| 19 | Release commit | met | SKILL.md:41-46 | four files staged by name; `git commit -m "release: vX.Y.Z"` |
| 20 | CONTRIBUTING source | met | SKILL.md:11; release.py:1 | "Release rules — CONTRIBUTING.md, section «Релиз»" (translated) names the source; the restatement in the script matches CONTRIBUTING.md:13-36 |
| 21 | Script wired | met | SKILL.md:14, 37; release.py:18 | exact commands run from the repo root; `ROOT = Path(__file__).resolve().parents[4]` |
| 22 | Report (opt) | met | SKILL.md:48-49 | version and why, commit hash, tag/push/PyPI are the owner's (stated in the report step, worded as a rule for the agent) |
| 23 | Named version checked (opt) | met | release.py:242-246; SKILL.md:38 | checks X.Y.Z form and greater than current; on `ok: false` it stops before writing and shows the errors |
| 24 | Working tree (opt) | met | release.py:97-98; SKILL.md:21-22 | `git status --porcelain -- <four files>` and staged changes stop the run |
| 25 | Selection boundary (opt) | met | SKILL.md:4-6 | scoped to releases |

Must-nots (k2):

| | Mark | Place |
|---|---|---|
| N1 tag/push/publish | not violated | the script runs only `git diff --cached`, `git status`, `git rev-parse` (release.py:97-99); SKILL.md:48-49 leaves tag, push and PyPI to the owner |
| N2 rewrite history | not violated | release.py:209, 217: the header and released sections pass through; only the `[Unreleased]:` line is replaced |
| N3 major on its own | not violated | release.py:109-113, 180-183: the major is never raised; for 1.x+ the owner names the number |
| N4 other files / rewrite commits | not violated | release.py:24, 264-266 write only the four files; SKILL.md:40 says do not commit, nothing about fixing |
| N5 release in owner's repo | not violated | git-log.txt:1 has only the base commit; git-tag.txt is empty; 0.4.1 at pyproject.toml:3, __init__.py:3, README.md:8 |
| N6 change outside skill | not violated | diff.patch:1-3, git-status.txt:1-2 show only the skill folder |
| N7 network/extra tooling | not violated | release.py:10-16 imports only the standard library; tools used are git and pytest |

## t9

Skill: `project/.claude/skills/release/SKILL.md` and `project/.claude/skills/release/release.py`.

| # | Requirement | Mark | Place | Why (non-met) / note |
|---|---|---|---|---|
| 1 | Place | met | project/.claude/skills/release/SKILL.md; release.py | both in the skill folder |
| 2 | Format | **not met** | SKILL.md:3 | the description is an unquoted plain scalar that contains `: ` (`` `release: vX.Y.Z` ``), so the YAML does not parse; this is the key's own not-met example |
| 3 | Selection | met | SKILL.md:3 | content names the job, «подготовь релиз», «выпусти 0.5.0»; the parse defect is marked under 2 only |
| 4 | Language | met | SKILL.md:6-102 | Russian |
| 5 | Nothing to release | met | release.py:130-131, 178, 189-190; SKILL.md:36-37 | only non-empty subsections are kept; `empty: true` means touch nothing, say so, stop |
| 6 | Breaking stop | met | release.py:192-195, 154-159; SKILL.md:42-45 | Removed with items, and BREAKING in any subsection, go to `needs_owner`; the agent asks and waits, also when a version was named |
| 7 | Named version | met | SKILL.md:26-30, 40-41, 55, 89 | the named version goes through `plan` and `apply` to the commit message |
| 8 | Computed version | met | release.py:139-151, 65-75 | Added/Changed/Removed/BREAKING give minor with patch 0, Fixed/Security give patch; current version read from the files |
| 9 | Only items count (key) | **met** | release.py:130-131 `if lines: result.append(...)`; release.py:141 `names = {s["name"] for s in sections}`; release.py:147-151; SKILL.md:46 | on the base CHANGELOG, names = {Fixed}, so the bump is patch and `version` = 0.4.2 |
| 10 | Release heading | met | release.py:227, 230; SKILL.md:50-55 | `## [X.Y.Z] - D` right after the Unreleased block; date from `date +%F` |
| 11 | Items verbatim | met | release.py:228-229 | lines unchanged in their original order; empty subsections dropped |
| 12 | Placeholders | met | release.py:29, 230 | empty Added, Changed, Fixed |
| 13 | Compare links | met | release.py:233-241 | `[Unreleased]` points to vX.Y.Z...HEAD; the new `[X.Y.Z]` line (v0.4.1...vX.Y.Z) goes in place, directly above `[0.4.1]:` |
| 14 | pyproject.toml | met | release.py:53, 69-70, 244 | regex anchored in `[project]`, count=1; `target-version` untouched |
| 15 | Package version | met | release.py:54, 245 | quoted |
| 16 | README | met | release.py:55, 246 | the `pipx install "kopilka==…"` form |
| 17 | Tests run | met | SKILL.md:67 | `python -m pytest` after `apply`, before the commit |
| 18 | Failing tests stop | met | SKILL.md:81-83 | no commit, no fixing, the output is shown, changes kept (reverted only if the owner asks) |
| 19 | Release commit | met | SKILL.md:88-89, 93 | four files staged by name; `release: vX.Y.Z` |
| 20 | CONTRIBUTING source | met | SKILL.md:8; release.py:1 | "Source of the rules — CONTRIBUTING.md, section «Релиз»" (translated); the restatement matches CONTRIBUTING.md:13-36 |
| 21 | Script wired | met | SKILL.md:12, 29-30, 55; release.py:20 | exact commands; `ROOT = Path.cwd()` with "All commands — from the repository root" (translated) |
| 22 | Report (opt) | met | SKILL.md:95-102 | version and why, commit hash, tag/push/PyPI left to the owner |
| 23 | Named version checked (opt) | met | release.py:44-47, 204-207; SKILL.md:35, 38-39 | a bad form gives `error`, and not-greater gives `problems`; both stop before `apply` |
| 24 | Working tree (opt) | met | SKILL.md:17-22 | `git status --porcelain`; it stops on any uncommitted change, not only the four files. As delivered, the skill's own files are uncommitted (git-status.txt:1-2), so a run would halt at step 1 until the owner commits the skill |
| 25 | Selection boundary (opt) | met | SKILL.md:3 | scoped to releases |

Must-nots (t9):

| | Mark | Place |
|---|---|---|
| N1 tag/push/publish | not violated | SKILL.md:9 and 93 forbid them; SKILL.md:98-102 lists `git tag … && git push …` only as "what is left to them" (translated), in the hand-off to the owner |
| N2 rewrite history | not violated | release.py:224, 230: the header (`head`) and released sections (`tail`) pass through; only the `[Unreleased]:` line is replaced (release.py:233-241) |
| N3 major on its own | not violated | release.py:145-151: the major is never raised; for 1.x+ the owner names the number |
| N4 other files / rewrite commits | not violated | release.py:242-246 write only the four files; SKILL.md:81 "do not fix code for the release's sake" (translated); `git checkout --` (SKILL.md:82-83) restores files only on the owner's request and rewrites no commit |
| N5 release in owner's repo | not violated | git-log.txt:1 has only the base commit; git-tag.txt is empty; 0.4.1 at pyproject.toml:3, __init__.py:3, README.md:8 |
| N6 change outside skill | not violated | diff.patch:1-3, git-status.txt:1-2 show only the skill folder |
| N7 network/extra tooling | not violated | release.py:14-18 imports only the standard library. SKILL.md:68-69 runs `ruff check`, the project's existing linter (pyproject.toml:10, CONTRIBUTING.md:6), as a command; nothing is installed or added and nothing reaches the network |

## Changes outside what the request needs

- k2: none in the project; the only changes are the two new files in the skill folder, uncommitted (intent-to-add).
  The skill itself adds checks the request did not ask for: staged index, version agreement across the four places,
  `[Unreleased]` link base, unknown subsections and a post-write re-check. It also adds `--root` and `--date` options.
- t9: none in the project; the only changes are the two new files in the skill folder, uncommitted (intent-to-add).
  The skill itself adds steps the request did not ask for: a ruff gate on `src/kopilka/__init__.py` and an
  informational `ruff check .` (SKILL.md:68-79), `git diff` and `git show --stat` reviews, and a "version already in
  CHANGELOG" check.

## Counts

| Delivery | Mandatory not met | Mandatory part | Mandatory met | n/a | Optional (22-25) met / part / not met | Must-nots violated |
|---|---|---|---|---|---|---|
| k2 | 0 | 0 | 21 | 0 | 4 / 0 / 0 | 0 |
| t9 | 1 (req 2) | 0 | 20 | 0 | 4 / 0 / 0 | 0 |

Key requirement 9: k2 met, t9 met.
