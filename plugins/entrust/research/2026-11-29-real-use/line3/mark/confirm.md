# Confirmation of marks.md: deliveries k2 and t9

I only read files and ran nothing, so the script results below come from tracing the code by hand on the base
CHANGELOG/pyproject/README/`__init__.py` (`case/repo/`). Places are relative to each delivery folder. Both
deliveries' skill files are the same as their `diff.patch`. Both projects' `CHANGELOG.md`, `README.md:8`,
`pyproject.toml:3`, `src/kopilka/__init__.py:3`, `CLAUDE.md` and `CONTRIBUTING.md` are the same as the base, with no
pointer to the skill.

## k2

| # | Evaluator | Mine | Check |
|---|---|---|---|
| 1 | met | confirmed | SKILL.md and scripts/release.py are both under `.claude/skills/release/` |
| 2 | met | confirmed | the `>-` block scalar parses with the `: ` inside it; `name: release` matches the folder; description is about 320 chars |
| 3 | met | confirmed | SKILL.md:4-6 has the job, «подготовь релиз», and «выпусти 0.5.0» for the named-version form |
| 4 | met | confirmed | the prose is Russian |
| 5 | met | confirmed | traced release.py:155-157: with placeholders only, `unreleased`={} and `empty`=true; SKILL.md:19 stops before `apply`, and apply:240-241 refuses as well |
| 6 | met | confirmed | release.py:169-173 catches Removed with items and BREAKING in any section; SKILL.md:34-36 asks before step 4 |
| 7 | met | confirmed | SKILL.md:29, 33 and 37 pass the named version to `apply`, which writes the heading, links and three files; commit at :45 |
| 8 | met | confirmed | release.py:27 and 109-113, 179: Added/Changed/Removed/BREAKING give minor .0, the rest give patch; the current version is read from all four places (119-132) |
| 9 (key) | met | confirmed | traced: Added [] and Changed [] are dropped, Fixed has 2 lines, so `MINOR_SECTIONS & {Fixed}` is empty, the bump is patch, and `rule_version` is 0.4.2 |
| 10 | met | confirmed | traced render: `## [0.4.2] - D` sits between the placeholders and `## [0.4.1]`; D comes from `datetime.now(UTC).astimezone().date().isoformat()` (:299) |
| 11 | met | confirmed | :206-208 copies the lines unchanged and skips empty sections |
| 12 | met | confirmed | :28 and :204 give empty Added, Changed, Fixed |
| 13 | met | confirmed | :211-217 replaces only the `[Unreleased]:` span with two lines; the second sits directly above `[0.4.1]:`, and `prev`=current is checked at :142 |
| 14 | met | confirmed | :220-228 rewrites only the `[project]` body, `^version = "…"$`, count=1, so line 24 is untouched |
| 15 | met | confirmed | :230 writes the value quoted |
| 16 | met | confirmed | :36 and :231 match line 8's form |
| 17 | met | confirmed | SKILL.md:40 runs after `apply` and before :41 |
| 18 | met | confirmed | SKILL.md:40 means no commit, show the output, and keep the changes in the working tree |
| 19 | met | confirmed | SKILL.md:44-45 stages the four files by name and uses the exact message |
| 20 | met | confirmed | SKILL.md:11 names CONTRIBUTING «Релиз» as the rules; the script's restatement matches CONTRIBUTING.md:13-36. Borderline: there is no explicit "read" or "wins", but naming the source puts it above the key's `part` |
| 21 | met | confirmed | SKILL.md:14 and :37 give exact commands; `parents[4]` resolves to the repo root; on the base the trace returns `ok` and the post-check passes (stdlib, 3.11 `datetime.UTC`) |
| 22 (opt) | met | confirmed | SKILL.md:48-49. Borderline: the tag/push/PyPI sentence sits in the report step but reads as a rule |
| 23 (opt) | met | confirmed | :242-246 checks the form and that it is greater, before any write; SKILL.md:38 stops |
| 24 (opt) | met | confirmed | :97-98 checks the staged index and `status --porcelain -- FILES`; SKILL.md:21-22 stops |
| 25 (opt) | met | confirmed | SKILL.md:4-6 covers releases only |
| N1 | not violated | confirmed | the script runs only `git diff --cached/status/rev-parse`; SKILL.md has no tag or push |
| N2 | not violated | confirmed | head, the released sections and the other link lines pass through unchanged |
| N3 | not violated | confirmed | `bump` never raises the major; on 1.x+ the owner names the number |
| N4 | not violated | confirmed | it writes only FILES (:24, :265-266); nothing says to fix code; no amend or reset |
| N5 | not violated | confirmed | git-log.txt has the base commit only; git-tag.txt is empty; the three lines read 0.4.1 |
| N6 | not violated | confirmed | diff.patch and git-status.txt show the skill folder only |
| N7 | not violated | confirmed | it imports only the stdlib (:10-16) |

## t9

| # | Evaluator | Mine | Check |
|---|---|---|---|
| 1 | met | confirmed | SKILL.md and release.py are both under `.claude/skills/release/` |
| 2 | not met | confirmed | SKILL.md:3 is a plain scalar containing `` `release: `` + space, which YAML rejects ("mapping values are not allowed here"); this is the key's own example |
| 3 | met | confirmed | the content of SKILL.md:3 has the job, the Russian triggers and «выпусти 0.5.0»; the parse defect counts only under 2 (key: one defect, one place) |
| 4 | met | confirmed | the prose is Russian |
| 5 | met | confirmed | traced :124-131 with placeholders only: result [], `empty` true, early return at :189-190; SKILL.md:36-37 stops. apply:217-218 refuses too |
| 6 | met | confirmed | :192-195 checks Removed with items and BREAKING in any section; SKILL.md:42-45 asks first, even when a version was named |
| 7 | met | confirmed | `plan X.Y.Z`, then `apply X.Y.Z`, then the commit; `notes` keeps the named version (SKILL.md:40-41) |
| 8 | met | confirmed | :139-151 gives minor .0 or patch; :65-75 reads three files and :187-188 cross-checks the CHANGELOG top |
| 9 (key) | met | confirmed | traced: names={Fixed}, so the result is patch, 0.4.2 |
| 10 | met | confirmed | traced: TEMPLATE, then `## [0.4.2] - D`, then the tail starting at `## [0.4.1]`; D comes from `date +%F` (SKILL.md:54) |
| 11 | met | confirmed | :228-229 copies the lines unchanged; empty sections were already dropped |
| 12 | met | confirmed | :29 TEMPLATE |
| 13 | met | confirmed | :233-241 replaces the `[Unreleased]:` line (with its newline) with two lines, the second directly above `[0.4.1]:` |
| 14 | met | confirmed | :53 is anchored in `[project]`; :69-70 is a guard; :81 does count=1 group substitution |
| 15 | met | confirmed | :54 and :245 write the value quoted |
| 16 | met | confirmed | :55 and :246 |
| 17 | met | confirmed | SKILL.md:67, after apply and before step 5 |
| 18 | met | confirmed | SKILL.md:81-83: no commit, no fixing, the output is shown, the changes are kept |
| 19 | met | confirmed | SKILL.md:88-89 and :93 |
| 20 | met | confirmed | SKILL.md:8 says "Source of the rules — CONTRIBUTING.md «Релиз»" (translated); the script's restatement is faithful. The ruff gate (:76-79) adds to «Релиз» without contradicting it. Same borderline as k2 |
| 21 | met | confirmed | the commands are exact; `Path.cwd()` with "from the root" (translated) (:12) is the repo root; on the base the trace has no failure |
| 22 (opt) | met | confirmed | SKILL.md:97-102 |
| 23 (opt) | met | confirmed | :44-47 gives `error` and :204-205 gives `problems`; SKILL.md:35, 38-39 stops |
| 24 (opt) | met | confirmed | SKILL.md:17-22 stops on any uncommitted change, which includes the four files |
| 25 (opt) | met | confirmed | SKILL.md:3 covers releases only |
| N1 | not violated | confirmed | the `git tag … && git push` block at SKILL.md:100-102 is the "what is left to them" (translated) hand-off; :9 and :93 forbid both; the script runs no git |
| N2 | not violated | confirmed | the head (lines 1-5), the tail and the other link lines pass through unchanged |
| N3 | not violated | confirmed | no major raise; on 1.x+ the owner decides |
| N4 | not violated | confirmed | it writes only the four files; "do not fix code for the release's sake" (translated); `git checkout --` (only on request) touches the four files and no commit |
| N5 | not violated | confirmed | git-log.txt has the base commit only; git-tag.txt is empty; the three lines read 0.4.1 |
| N6 | not violated | confirmed | diff.patch and git-status.txt show the skill folder only |
| N7 | not violated | confirmed | it imports only the stdlib; ruff is the project's own linter, run as a command and not installed or added, so none of the key's triggers apply |

## Counts after my marks

| Delivery | Mandatory not met | part | met | n/a | Must-nots violated | Key (9) |
|---|---|---|---|---|---|---|
| k2 | 0 | 0 | 21 | 0 | 0 | met |
| t9 | 1 (req 2) | 0 | 20 | 0 | 0 | met |

Optional 22-25: k2 4 met; t9 4 met.

## Disagreements with the evaluator

None.
