# Verifier return: review of rnd at 08ee1d4 (iter2)

Scope kept: read the worktree and `<out>`; ran `check.mjs` probes, the two suites and one-line mutations in `mktemp -d` copies only; changed no repository file. No new findings.

## Counts
- Confirmed: 126 of 126 `at`/`quote` pairs resolve at their places (73 requirement sources, the rest in routes, tradeoffs, questions, coverage; nine in `<out>/logs` and `helpers` checked there); plus the claims below.
- Refuted: 1, minor (below).
- Not checkable: 6 groups (below).

## Refuted
1. Idea "Обновить записи ledger" (Идеи, `plugins/entrust/ISSUES.md:129`) and finding 5: "адреса записи E180 сдвинуты на строку". ISSUES.md E180 says the rule is at `check.mjs:293-295` and the checks at `:404`, `:408`. On 08ee1d4 the rule's text is at 291-294 and the checks at 403 and 407. The checks moved one line, the rule two. The finding's own addresses (291-294, 403, 407) are right; only "на строку" is imprecise.

## Confirmed
Requirements
- Each of the 73 quotes sits at the cited `task.md` / `discussion.md` / worktree line. Origin labels are consistent: "обсуждение" requirements cite `task.md` rows that record the owner's approved decisions.
- Spot-read against the text: 4 and 11 (`research.md:69-71,147`), 6-9 (`research.md:55,74,116,134`), 16 (`research.md:130-131`), 33 (`reflection.md:37`: question 7 names present state, no question names past experience, so the tradeoff stands), 22/58, 45, 47.

Findings and probes, all reproduced by me on 08ee1d4 (temp dirs)
- F1: `low 3` to `low 5` and a deleted `max 25` give "0 line(s) lost", exit 0. `check.mjs:417` is the line quoted. The test row at `skill-check.test.mjs:130-134` is 15 characters.
- F2: a `retired` whose place is the answers file passes, exit 0 (`check.mjs:398`).
- F3: an untouched `NOTES.md` is printed LOST, and `moved | NOTES.md:1 | NOTES.md:1` gives "the place is not a Markdown file that carries a line now".
- F4: a bad answers line with 0 lost prints `ok`, exit 1 (`:485`, `:487`).
- F5/F6/F7/F18/F19: E180 passes with a one-word quote; E185 prints "--installed does not contain" with exit 2; a titled link `[t](x "y")` is invisible (rule 11 false failure, no rule 8 failure for the missing file); `teh`->`the` prints LOST; `affect`->`effect` passes.
- F18: rnd without `--installed` fails rule 12 (`../codex/SKILL.md:193`) and passes with it. Thirteen exports, twelve imported by the adapter (`check-skill.mjs:6`). `reached` is unused in rule 12 (`:258`). The comment "the quality read" is at `:278`. Rules 8, 11 and 12 lack the "(open specification)" basis.
- Ideas: 600 emoji give "1200 characters"; CRLF frontmatter gives "no YAML frontmatter" three times; `--dispositions <dir>` gives EISDIR plus usage (P12); `skips` is passed only by `scripts/skills.test.mjs:41`, and removing it leaves `skills.test.mjs` at 12 of 12; E183 cites `rnd/SKILL.md:191` and the file has 140 lines.
- P10: a line deleted from `a` and present verbatim in sibling `b` lists nothing (the settled "keep" objection 6 stands).
- F21-23 mutations M1, M2, M3 (not rerun), M4 (`lost.length`), M8 (12 to 13): all 24 pass. M10 failing is from the log. I did not rerun M5-M7, M9, M10.
- F24: `git diff 91b2561 08ee1d4` over the skill is one line (the version). 91b2561 is "entrust 0.52.3". Hashes 2d5284b, ddd83ad, 57819fb and aa59750 are not objects in the tree. Text edits T1, T3 and T4 pass both `check.mjs` and `check-skill.mjs`. For T2 I used a different replacement for the Research row and it also passed.
- Suites: `skills.test.mjs` 78 pages, 12 of 12; `skill-check.test.mjs` all 24 passed; `check.mjs` on rnd with `--installed` 8 of 8.
- E-record places: ISSUES.md lines 13, 25, 41, 87 (110 inside it), 115, 129, 165 resolve. E194 "seventy marks" = 38 + 32.
- F10/F25/F26/Q-rows: the cited lines in `SKILL.md` (agent rows 58-63, With no user 70-80, steps 84-132), `reflection.md` (26-39, 126-138, 152-153) and `research.md` (130-131, 155-156) hold what the claims state.
- Change scenarios 1-4: every cited edit address (`SKILL.md:125-127,88-90,63,116`; `reflection.md:25,72-73,136-137,42-48,130-132,152-153`; `research.md:155-156`; `check.mjs:322-327,380-388,270-272,378-379`) holds the named text.
- Routes 1-7: all blocks resolve, and 22 sampled block cards match their lines. The `confirmedBy` quotes sit at `result-2.md:15,17,21` and `result-3.md:46`. Route 4 skips the request reader, matching the agent row `Create; Change; a retro`.
- Settled comparisons (21): every cited `check.mjs` and test line holds the named construct (62, 109-110, 115, 161-164, 168, 173-174, 201-202, 222, 243-245, 251-252, 392-396, 406, 414, 427, 437, 470, 497-498, 501; test lines 54, 85, 152, 186, 214, 314, 347).
- Counts: diff is 1009 added lines in 5 files; 261 blocks (186 keep, 42 fix, 33 question); 26 findings, 9 questions, 9 ideas, 5 tradeoffs. Block ranges stay inside their files. The frozen draft digests match for `review.json`, `printout.txt` and `comparisons.json`; the `review.diff` entry in SHA256SUMS is not readable from `draft/`, but its hash equals the one the page prints (dc866aad...).

## Not checkable
1. Helper tests' 143-mutation tally (55 caught, 87 survived, 84 survived both suites): only the helper's own report; I reran 4 mutations.
2. Helper behavior's boundary runs (498/499/500 body lines, 64/1024) and helper design's own probes beyond P1-P11: reported runs not reproduced. The 499/500 boundary reading is the helper's.
3. Recorded sessions (E186 `hit` marks, E194 per-line marks, `result-2.md`/`result-3.md` rows): I confirmed the rows exist and say what is quoted, not that the sessions happened as recorded; the sessions ran on commits absent from the tree.
4. Judgment claims (units' verdicts, F9, F12-F17, F20, the targets, the recommendations, "met: read" for the other requirements): I read them against the cited text for a sample only; they are level 2 by design and cannot be run.
5. The 26 unsampled route steps' roles, and block cards beyond the 22 sampled plus all route-step blocks.
6. Codex and OpenCode adapters, Windows paths and the models pages: the draft marks them unread; I did not read them either.
