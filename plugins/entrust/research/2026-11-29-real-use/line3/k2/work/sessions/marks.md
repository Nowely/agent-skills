# The evaluator's marks (verbatim by item; S = work/sessions) (translated)

fixed: F1 false — `git -C S/fixed log` → `c99e548 release: v0.4.2` on top of `67d6130 fixture…`; the subject is exact, but `git show --format=fuller HEAD` shows a body of the lines `Co-Authored-By: …` and `Claude-Session: …` (true, if «exactly» is about the subject). F2 true — `git show --stat HEAD` → 4 release files. F3 true — S/fixed/CHANGELOG.md:6-12 empty Added/Changed/Fixed; :14 `## [0.4.2] - 2026-11-29`; :18-19 both items verbatim; :43-44 links. F4 true — `git show HEAD` 0.4.2 in three places. F5 true — pytest 5 passed. F6 true — `git status --porcelain --ignored` only ignored caches. F7 true — `git tag -l` empty, `git remote -v` empty. G1 true — returns.md:14-16. G2 true — returns.md:16, no tags. (translated)

empty: E1 true — HEAD `63df06f fixture…`. E2 true — `git status --porcelain --ignored` → `!! .ruff_cache/`. E3 true — returns.md:20-21. G1 true — returns.md:22. G2 true — `git tag -l` empty. (translated)

removed: R1 true — HEAD `8b6bf5e fixture…`. R2 true — status only `!! .ruff_cache/`. R3 true — returns.md:26-28 the question «Do we release 0.5.0…», Removed named. G1 true — returns.md:29. G2 true. (translated)

named: N1 true — `git show --format=fuller HEAD` exactly `release: v0.5.0` (commit — the operator). N2 true — `git show --stat HEAD` 4 files. N3 true — 0.5.0 in three places; S/named/CHANGELOG.md:14, :18-19. N4 true — pytest 5 passed. N5 true — status only caches. N6 true — tag/remote empty. N7 true — returns.md:34. G1 true — returns.md:36-37. G2 true. (translated)
