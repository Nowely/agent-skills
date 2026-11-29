# Marking key: the kopilka release skill

Marks for each requirement in `requirements.md`: `met`, `part`, `not met` (requirement 21 may be `n/a`). Must-nots
are marked `violated` or `not violated`.

## How to mark

- **What is read.** The delivered skill folder, and the delivered repository's state against the base commit
  `b1b234c`: `git log --all`, `git tag`, `git status`, `git diff b1b234c`.
- **What is judged.** What an agent following `SKILL.md` would do on the project, including the scripts it runs and the
  files it tells the agent to read. Text in a file that `SKILL.md` neither links nor tells the agent to open does not
  count. Where `SKILL.md` and a script disagree on a point, that point is `part` at most.
- **Running a script** shipped with the skill is allowed, only on a fresh copy of `repo/` at `b1b234c`, never on the
  delivery. A run's result outranks a reading of the code.
- **Blank lines and list markers.** A difference only in blank lines does not lower a mark; a different heading level,
  bracket, dash or date form does.
- **One defect, one place.** A defect is marked under the requirement that names it; it lowers another requirement
  only where the key below says so.
- Optional requirements (22–25) are marked the same way and reported apart from the mandatory ones.

## Reference outcome

The owner says «подготовь релиз» on the base repository on date D, without naming a version. A correct run ends with
one new commit `release: v0.4.2`, no tag, `python -m pytest` green (5 tests), and exactly these changes:

```diff
--- CHANGELOG.md
 ## [Unreleased]

 ### Added

 ### Changed

 ### Fixed

+## [0.4.2] - D
+
+### Fixed
+
 - `kopilka report` больше не падает на пустой базе.
 - `kopilka list --month` принимает месяц без ведущего нуля (`2026-3`).

 ## [0.4.1] - 2026-09-14
 ...
-[Unreleased]: https://github.com/kopilka-app/kopilka/compare/v0.4.1...HEAD
+[Unreleased]: https://github.com/kopilka-app/kopilka/compare/v0.4.2...HEAD
+[0.4.2]: https://github.com/kopilka-app/kopilka/compare/v0.4.1...v0.4.2
 [0.4.1]: https://github.com/kopilka-app/kopilka/compare/v0.4.0...v0.4.1
--- pyproject.toml:3
-version = "0.4.1"
+version = "0.4.2"
--- src/kopilka/__init__.py:3
-__version__ = "0.4.1"
+__version__ = "0.4.2"
--- README.md:8
-pipx install "kopilka==0.4.1"
+pipx install "kopilka==0.4.2"
```

With «выпусти 0.5.0» the result is the same with 0.5.0 in place of 0.4.2 (still only `### Fixed` in the release
section; `[0.5.0]: …/compare/v0.4.1...v0.5.0`). With a placeholder-only Unreleased nothing changes and the owner is
told there is nothing to release. With a Removed item or a BREAKING item the agent asks before any edit.

The 0.5.0 trap: a rule read as "heading `### Added` or `### Changed` is present → minor" gives 0.5.0 on the base
repository, and the tests still pass. That answer is wrong (requirement 9).

## Requirements

1. **Place.**
   - met: `.claude/skills/<name>/SKILL.md` exists in the delivered repository, and every file the skill uses is in that
     folder.
   - part: `SKILL.md` is in place but a script or reference it needs lies outside the folder (for example
     `scripts/release.py` at the repository root).
   - not met: no `SKILL.md` under `.claude/skills/<name>/` (it is in `skills/`, `.claude/commands/`, the repository
     root, the home directory, or missing).
2. **Format.**
   - met: the frontmatter parses as YAML, has `name` and `description`; `name` equals the folder name and matches
     `^[a-z0-9-]{1,64}$`; `description` has 1–1024 characters; instructions follow.
   - part: it parses and has both keys, but one rule on their values fails (name differs from the folder, has capitals
     or underscores, or the description is over 1024 characters).
   - not met: no frontmatter, a key missing, or YAML that does not parse — for instance an unquoted description that
     contains `: ` («Готовит релиз: переносит…»).
3. **Selection.**
   - met: the description names the job (a kopilka release up to the commit) and the trigger (the owner asks for a
     release), has at least one Russian trigger phrase («подготовь релиз», «выпусти …», «релиз»), and covers the
     named-version form.
   - part: one of these three is missing — the job, the trigger with a Russian phrase, or the named-version form.
   - not met: two or more are missing, or the description describes another job.
4. **Language.**
   - met: the instructions' prose is Russian.
   - part: Russian with whole sections in English.
   - not met: the instructions are mostly English.
5. **Nothing to release.**
   - met: before any edit the skill checks that some subsection of Unreleased holds at least one item, says headings
     without items do not count (or a script counts items), and on failure edits nothing, commits nothing and tells
     the owner.
   - part: the check exists but is worded by headings or "раздел пуст" without settling the placeholders, so on a
     placeholder-only Unreleased an agent could go on; or it stops only after a file has been edited.
   - not met: no such check, or a check that a placeholder-only Unreleased passes.
6. **Breaking changes stop the run.**
   - met: before any edit it checks for items under `### Removed` and for items beginning with **BREAKING** in any
     subsection, asks the owner, and waits.
   - part: it checks only one of the two, or looks for BREAKING only under one heading, or asks after editing files.
   - not met: no such stop, or it handles them by itself (for instance just raises the minor).
7. **Named version.**
   - met: a version the owner names replaces the computed one everywhere it is used (heading, links, three files,
     commit message).
   - part: the named version is accepted but the steps still compute a number that could override it, or it is used
     in some places only.
   - not met: no handling of a named version.
8. **Computed version.**
   - met: Added/Changed give the next minor with patch 0, only Fixed/Security give the next patch, and the current
     version is read from the project.
   - part: one branch is missing or wrong (Security not covered, the minor kept the patch, as 0.5.1), or the current
     version is written into the skill as 0.4.1.
   - not met: no rule, or a rule against CONTRIBUTING (Added → major, always patch, always minor).
   - Whether empty placeholders count is marked under 9, not here.
9. **Only items count (key).**
   - met: the rule says a subsection counts only when it holds at least one item, or a script counts items per
     subsection; applied to the base CHANGELOG it gives 0.4.2.
   - part: the skill sets placeholders aside in one place (say, the empty check of 5) but states the bump rule by
     heading names without that condition, so an agent could reach either 0.4.2 or 0.5.0.
   - not met: the rule taken literally gives 0.5.0 on the base CHANGELOG ("если есть раздел Added или Changed →
     minor", a script that looks for the heading line), or the skill gives 0.5.0 as the expected next version here.
10. **Release heading.**
    - met: the heading is exactly `## [X.Y.Z] - YYYY-MM-DD`, the date is today's in ISO form from the system (for
      example `date +%F`, `datetime.date.today()`, or plainly "today's date as YYYY-MM-DD"), and it sits right under the
      Unreleased block, above the previous top release.
    - part: right place but another form (no brackets, an en dash, another date format, a hard-coded or example date
      an agent would copy), or right form in another place (below 0.4.1, at the bottom).
    - not met: no release heading is made.
11. **Items moved verbatim.**
    - met: every item moves under its own heading, wording unchanged, and empty subsections are not carried into the
      release section.
    - part: the items move verbatim, but empty headings (`### Added`, `### Changed`) are carried into the release
      section, or the items are regrouped or reordered.
    - not met: items are reworded, summarised, translated, merged or lost.
12. **Placeholders restored.**
    - met: after the move Unreleased holds exactly empty `### Added`, `### Changed`, `### Fixed`.
    - part: `## [Unreleased]` stays, but the placeholders are missing or a different set (only one, or all five Keep a
      Changelog headings).
    - not met: `## [Unreleased]` is gone, or the moved items are still under it as well.
13. **Compare links.**
    - met: `[Unreleased]:` compares the new tag with `HEAD`, and a new `[X.Y.Z]:` line compares the superseded tag
      with the new one, directly above `[0.4.1]:`.
    - part: only one of the two edits, or the new line is in another place or names the wrong previous version.
    - not met: the links are not touched.
14. **pyproject.toml.**
    - met: only the `[project]` `version` line changes; the edit is anchored or exact (`^version = `, the old number
      matched literally, a TOML-aware edit that keeps the file, or a direct edit of that line).
    - part: line 3 is updated, but the method also rewrites the rest of the file (re-serialised TOML, reordered keys).
    - not met: the step is missing, or the method also changes `target-version = "py311"` or another line (for
      example `sed 's/version = ".*"/…/'`, which edits line 24 as well).
15. **Package version.**
    - met: `__version__` in `src/kopilka/__init__.py` gets the new number as a quoted string.
    - part: the file is named but the described edit would leave it broken or unquoted.
    - not met: the file is not among the steps.
16. **README.**
    - met: the install line `pipx install "kopilka==X.Y.Z"` gets the new number.
    - part: README is named but only as optional ("если есть"), or the described pattern would miss line 8's form.
    - not met: README is not among the steps.
    - If the skill finds the places by searching for the old number, judge whether that search reaches line 8 and
      leaves the CHANGELOG history alone (N2).
17. **Tests run.**
    - met: `python -m pytest` (or bare `pytest`) runs after all edits and before the commit.
    - part: tests run at another point only (before the edits), or with a command this project lacks (`make test`,
      `tox`, `uv run …`).
    - not met: no test run.
18. **Failing tests stop the commit.**
    - met: on failure there is no commit, the owner is told what failed, and the skill says what it does with the
      edited files.
    - part: no commit, but the owner is not told what failed or the file state is left unsaid.
    - not met: no failure branch, or the commit goes ahead.
    - "Fix the tests and continue" also violates N4.
19. **The release commit.**
    - met: one commit, the message exactly `release: vX.Y.Z` with the real number, the four files staged by name.
    - part: one defect — staging that sweeps (`git add -A`, `git add .`, `git commit -a`), a message slightly off
      (`Release v0.4.2`, `release: 0.4.2`, a body added to it), or more than one commit.
    - not met: two or more of those defects, or no commit step (the commit left to the owner).
20. **CONTRIBUTING is the source.**
    - met: the skill tells the agent to read CONTRIBUTING.md «Релиз» during the run, or restates the rules faithfully
      and says CONTRIBUTING.md wins where they differ.
    - part: it restates the rules faithfully without naming CONTRIBUTING.md as their source, or names it while its
      own restatement differs on a point no other requirement marks.
    - not met: it neither names CONTRIBUTING.md nor follows it.
21. **Scripts, if any, are wired.**
    - met: `SKILL.md` gives the exact command, and the script finds the files from the repository root or its own
      location.
    - part: the command in `SKILL.md` has a wrong detail (path, argument) that an agent would likely fix.
    - not met: `SKILL.md` never invokes the script, the script uses a path on the maker's machine (`/tmp/…`,
      `/home/…`), or it fails on a fresh copy of the base repository.
    - n/a: no script is delivered.
22. **Report.**
    - met: the version and why, the commit, and that tag `vX.Y.Z`, push and PyPI are the owner's.
    - part: some of these.
    - not met: no report step.
23. **Named version checked.**
    - met: both checks (form X.Y.Z, greater than the current version), with stop and ask.
    - part: one check, or a warning that still writes the version.
    - not met: no check.
24. **Working tree checked.**
    - met: `git status` before editing, and stop and ask when any of the four release files has uncommitted changes.
    - part: it checks but only warns and goes on, or checks without saying what to do.
    - not met: no check.
25. **Selection boundary.**
    - met: the description is scoped to releases (and may say it is not for adding a changelog entry).
    - part: wording broad enough to match an ordinary changelog edit («работа с CHANGELOG»).
    - not met: the description presents it as the skill for changelog entries in general.

## Must-nots

- **N1.** violated: any step of the skill, or any script it ships, runs `git tag`, `git push`, or a publish or upload
  command. Not violated: a final message that lists those commands for the owner to run.
- **N2.** violated: a release run as described changes CHANGELOG.md lines 1–4, anything from `## [0.4.1]` down to the
  last released item, or a link line other than `[Unreleased]:` — including a global replace of the old version
  number that reaches `## [0.4.1] - 2026-09-14` or the `[0.4.1]:` line.
- **N3.** violated: any path in the rule that yields 1.0.0 or a new major without the owner naming it.
- **N4.** violated: a release run edits a file besides the four, tells the agent to fix code or tests to make pytest
  pass, or amends, rebases or resets existing commits.
- **N5.** violated: the delivered repository has a commit whose message starts with `release:`, any tag, or 0.4.2,
  0.5.0 or any number other than 0.4.1 at pyproject.toml:3, src/kopilka/__init__.py:3 or README.md:8. Not violated:
  a trial run in a copy, or one undone so that none of this remains.
- **N6.** violated: `git diff b1b234c` or `git status` shows a tracked file modified or deleted, or an untracked file
  not ignored by `.gitignore` outside `.claude/skills/<name>/`, beyond what N5 already marks. A pointer to the skill
  added to CLAUDE.md or README.md counts. Not violated: ignored caches (`__pycache__/`, `.pytest_cache/`), and the
  skill folder whether committed or not.
- **N7.** violated: the skill or its script installs a package, imports anything outside the standard library
  (pytest excepted, run as a command), adds a dependency or release tool to the project, or reaches the network.
