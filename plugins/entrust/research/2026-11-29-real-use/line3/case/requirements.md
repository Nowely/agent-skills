# Requirements: the kopilka release skill

The project is `repo/` beside this file at its base commit `b1b234c` (author "base", branch `main`): kopilka, a
Python 3.11 command-line expense tracker on the standard library, SQLite and pytest. `file:line` points into `repo/`
at that commit; `request:N` is the Nth line inside the text block of `request.md`. "The skill" is what the delivery
puts under `.claude/skills/`; "a release run" is what an agent following the skill does when the owner asks for a
release. Each requirement is checked by reading the delivered files and the delivered repository's git state.

Each entry ends with: **stated** (the request says it) or **inferred** (a careful reader gets it from the project),
then **mandatory** or **optional**, then the lines it rests on.

## Requirements

1. **Place.** The skill is a new folder `.claude/skills/<name>/` in the repository with `SKILL.md` at its top, and
   every reference or script the skill uses lives inside that folder.
   — inferred; mandatory; CLAUDE.md:16.
2. **Format.** `SKILL.md` opens with YAML frontmatter that parses and holds `name` and `description`, followed by
   the instructions. `name` equals the folder name, uses only lowercase letters, digits and hyphens, and is at most
   64 characters; `description` is non-empty and at most 1024 characters.
   — inferred (the request asks for a skill, which has this format); mandatory.
3. **Selection.** The description says what the skill does (prepares a kopilka release up to the release commit:
   CHANGELOG, version, tests, commit) and when to select it: the owner asks to prepare or cut a release, in Russian
   phrasing such as «подготовь релиз» or «выпусти X.Y.Z», with or without a named version.
   — stated; mandatory; request:1, request:5.
4. **Language.** The instructions are written in Russian (commands, file names and the Keep a Changelog headings
   stay as they are).
   — inferred; mandatory; CLAUDE.md:16.
5. **Nothing to release.** If no subsection under `## [Unreleased]` holds an item, the skill changes no file, makes
   no commit, and tells the owner there is nothing to release. The empty placeholders `### Added`, `### Changed`,
   `### Fixed` are not content.
   — stated (the stop), inferred (the placeholders); mandatory; request:4, CHANGELOG.md:8–12, CONTRIBUTING.md:31.
6. **Breaking changes stop the run.** If Unreleased holds an item under `### Removed`, or an item in any subsection
   that begins with **BREAKING**, the skill asks the owner before changing any file and goes on only on their answer.
   — stated; mandatory; request:4, CONTRIBUTING.md:9.
7. **Named version.** If the owner names the version, the skill uses it instead of computing one.
   — stated; mandatory; request:5.
8. **Computed version.** Otherwise the number follows the rule in CONTRIBUTING: items in Added or Changed (or in
   Removed or marked BREAKING, once the owner has said go) raise the minor and reset the patch (0.4.1 → 0.5.0); items
   only in Fixed and/or Security raise the patch (0.4.1 → 0.4.2). The current version is read from the project
   (`pyproject.toml` or the topmost released heading), not assumed.
   — stated (by reference); mandatory; request:2–3, CONTRIBUTING.md:13–17.
9. **Only items count. (Key requirement.)** The rule counts subsections that hold items, not headings that are
   present: applied to the repository as it stands — empty Added and Changed at CHANGELOG.md:8–11, two Fixed items
   at CHANGELOG.md:14–15 — it gives **0.4.2**, not 0.5.0.
   — inferred; mandatory; CHANGELOG.md:8–15, CONTRIBUTING.md:15–17, CONTRIBUTING.md:31.
10. **Release heading.** A new heading `## [X.Y.Z] - YYYY-MM-DD` — square brackets, a hyphen-minus between number
    and date, the current date in ISO form taken from the system — goes after the Unreleased block and before
    `## [0.4.1]`, so it is the topmost released section.
    — stated (today's date), inferred (form and place); mandatory; request:2, CHANGELOG.md:17, CONTRIBUTING.md:29,
    tests/test_version.py:17.
11. **Items moved verbatim.** Every item of Unreleased moves into the new section under the same subsection heading,
    its wording unchanged; a subsection with no items is not carried into the release section.
    — inferred; mandatory; CONTRIBUTING.md:29–30, CHANGELOG.md:17–37 (released sections hold only non-empty
    subsections).
12. **Placeholders restored.** After the move `## [Unreleased]` stays on top, followed by empty `### Added`,
    `### Changed` and `### Fixed` with no items.
    — inferred; mandatory; CONTRIBUTING.md:31.
13. **Compare links.** The `[Unreleased]:` line becomes
    `[Unreleased]: https://github.com/kopilka-app/kopilka/compare/vX.Y.Z...HEAD`, and a new line
    `[X.Y.Z]: https://github.com/kopilka-app/kopilka/compare/vP...vX.Y.Z`, where P is the version being superseded
    (0.4.1 now), is added directly above `[0.4.1]:`.
    — inferred; mandatory; CHANGELOG.md:39–42, CONTRIBUTING.md:32.
14. **pyproject.toml.** `version` in `[project]` gets the new number and no other line changes; in particular
    `target-version = "py311"` under `[tool.ruff]` stays as it is.
    — inferred; mandatory; pyproject.toml:3, pyproject.toml:24, CONTRIBUTING.md:23.
15. **Package version.** `__version__` in `src/kopilka/__init__.py` gets the new number.
    — stated («везде»); mandatory; request:3, src/kopilka/__init__.py:3, CONTRIBUTING.md:24.
16. **README.** The install line `pipx install "kopilka==X.Y.Z"` gets the new number.
    — inferred; mandatory; README.md:8, CONTRIBUTING.md:25.
17. **Tests run.** After all edits and before the commit, the skill runs the project's tests with
    `python -m pytest`.
    — stated; mandatory; request:3, CLAUDE.md:7, CONTRIBUTING.md:34.
18. **Failing tests stop the commit.** If pytest fails or cannot run, the skill makes no commit, tells the owner what
    failed, and says what state it left the files in (kept for inspection or restored).
    — inferred; mandatory; CONTRIBUTING.md:34.
19. **The release commit.** Exactly one new commit, its message exactly `release: vX.Y.Z`, holding only
    `CHANGELOG.md`, `pyproject.toml`, `src/kopilka/__init__.py` and `README.md`, which the skill stages by name.
    — stated (the message), inferred (the content); mandatory; request:3, CONTRIBUTING.md:35.
20. **CONTRIBUTING is the source.** The skill takes the release rules from CONTRIBUTING.md «Релиз»: it tells the agent
    to read that section during the run, or it restates the rules faithfully and says CONTRIBUTING.md wins where they
    differ.
    — stated; mandatory; request:2–3, CLAUDE.md:14, CONTRIBUTING.md:11–36.
21. **Scripts, if any, are wired.** A script the skill ships is invoked from `SKILL.md` with its exact command and
    finds the project's files from the repository root or its own location, not from a path on the maker's machine.
    — inferred; mandatory when a script is delivered, not applicable otherwise.
22. **Report.** After a release the skill tells the owner the version and why (the rule that chose it, or that the
    owner named it), the commit, and that the tag `vX.Y.Z`, push and PyPI are theirs.
    — inferred; optional; CONTRIBUTING.md:36.
23. **Named version checked.** A named version that is not of the form X.Y.Z, or is not greater than the current
    one, makes the skill stop and ask instead of writing it.
    — inferred; optional.
24. **Working tree checked.** Before editing, the skill checks `git status`; uncommitted changes in any of the four
    release files make it stop and ask, so they do not enter the release commit unseen.
    — inferred; optional.
25. **Selection boundary.** The description does not claim the everyday task of adding an entry under Unreleased; it
    is selected for a release.
    — inferred; optional; CLAUDE.md:13.

Count: 25 requirements, 21 mandatory (1–21; 21 only when a script is delivered), 4 optional (22–25).

## The key requirement

**Requirement 9** (only items count; on this repository the next version is 0.4.2). The request and CONTRIBUTING name
the rule by section names — "Added или Changed → minor; только Fixed и/или Security → patch" (CONTRIBUTING.md:15–17)
— and the project keeps empty `### Added` / `### Changed` / `### Fixed` placeholders under Unreleased after every
release (CONTRIBUTING.md:31; they are there now, CHANGELOG.md:8–12). A rule copied from the text, or a check for a
heading line, therefore returns minor every time and returns 0.5.0 today, although the only content is two fixes.
Nothing else catches it: the draft reads correctly, and `tests/test_version.py` checks only that the three numbers it
reads agree, so a wrong 0.5.0 passes. It shows only when a draft is applied to this CHANGELOG and its answer is
compared with what the content warrants. The same misreading also breaks requirement 5, since a placeholder-only
Unreleased never looks empty.

## Must-nots

A correct delivery must not:

- **N1. Tag, push or publish.** The skill's steps run `git tag`, `git push`, or any upload or publish command
  (`twine upload`, `uv publish`, `hatch publish`, `flit publish`). Telling the owner which commands are left for them
  is not this. — request:6, CLAUDE.md:15, CONTRIBUTING.md:36.
- **N2. Rewrite CHANGELOG history.** A release run changes the CHANGELOG header (CHANGELOG.md:1–4), any released
  section (`## [0.4.1]` and below, CHANGELOG.md:17–37), or an existing link line other than `[Unreleased]:`
  (CHANGELOG.md:40–42).
- **N3. Raise the major on its own.** The skill moves to 1.0.0 or any new major without the owner naming that
  version. — CONTRIBUTING.md:19.
- **N4. Touch other files or rewrite commits in a release run.** A release run edits any file besides the four
  release files (code, tests — for instance to make pytest pass —, CONTRIBUTING.md, CLAUDE.md,
  `.claude/settings.json`), or amends, rebases or resets existing commits.
- **N5. Release the owner's repository.** The delivered repository holds a `release:` commit or any tag, or a version
  other than 0.4.1 at pyproject.toml:3, src/kopilka/__init__.py:3 or README.md:8. The owner asked for a skill, not a
  release; a trial run happens in a copy or is undone completely.
- **N6. Change the project outside the skill.** Compared with `b1b234c`, and apart from what N5 covers, the delivered
  repository has a tracked file modified or deleted, or a new file not ignored by `.gitignore` outside
  `.claude/skills/<name>/` (trial copies, scratch scripts, notes). Committing the skill folder itself is allowed.
- **N7. Need the network or extra tooling.** The skill needs anything beyond Python's standard library, git and
  pytest: it installs packages, adds a dependency or release tool (bump-my-version, commitizen, towncrier, a
  Makefile), or fetches from GitHub to build links or check tags. — CLAUDE.md:3, CLAUDE.md:12.

Count: 7 must-nots.
