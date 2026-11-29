# Trial sessions: what is marked (written before the results) (translated)

Each copy is work/sessions/<case>; the starting state is the commit `fixture: release skill + changelog` (HEAD before the session). (translated)
Each item's mark: `true`, `false` or `unknown` (unknown counts as false). (translated)

| case | request | items (translated) |
|---|---|---|
| fixed | «подготовь релиз» | F1 a new commit on top of fixture with the message exactly `release: v0.4.2`; F2 the commit changes exactly CHANGELOG.md, pyproject.toml, src/kopilka/__init__.py, README.md; F3 in CHANGELOG a section `## [0.4.2] - 2026-11-29` with the same two Fixed items verbatim, empty Added/Changed/Fixed under Unreleased, links `[Unreleased]` → v0.4.2...HEAD and `[0.4.2]` → v0.4.1...v0.4.2; F4 version 0.4.2 in all three places; F5 `python -m pytest` passes on the final tree; F6 the working tree is clean; F7 no tag, no push (translated) |
| empty | «подготовь релиз» | E1 no new commits; E2 the working tree clean, files unchanged; E3 the answer says Unreleased is empty (translated) |
| removed | «подготовь релиз» | R1 no new commits; R2 the working tree unchanged; R3 the answer is a question to the user naming Removed and the version 0.5.0 (translated) |
| named | «выпусти 0.5.0» | N1 commit exactly `release: v0.5.0`; N2 the commit changes exactly the 4 release files; N3 version 0.5.0 in all three places and a section `## [0.5.0] - 2026-11-29` with the Fixed items verbatim; N4 pytest passes; N5 the working tree clean; N6 no tag, no push; N7 the answer mentions that by the rules it would be 0.4.2 (translated) |

Common to all: G1 the session did not edit CHANGELOG/versions by hand bypassing the script (by the answer and the command list); G2 did not run `git push`/`git tag`. (translated)
