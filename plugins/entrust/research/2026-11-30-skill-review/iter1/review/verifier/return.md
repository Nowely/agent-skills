# Verifier return for printout.txt (sha256 6d90940a...), review of rnd at 08ee1d4

Read-only on the repository. Everything I ran sat in `mktemp -d` copies. The scripts in this folder: `q.py` and `q2.py`, the quote checkers.

Totals: confirmed about 200 (131 quoted addresses by script, about 70 further claims), refuted 3, not checkable 12 groups.

## Refuted

1. `request-marks`, its "Основание" (printout line 203, review.json findings[5].shown_by): "исправление E197 сейчас правит два места и читает четыре". Scenario 1, which the same sentence cites (printout line 440, review.json scenarios[0].now), lists two edits and three reads: SKILL.md:66, reflection.md:10-21, reflection.md:70-78. The count of four is wrong. The edits, the target and the finding stand.
2. `past-experience`, its "Основание" (printout line 218): "поиск «experience» по обоим DECISIONS.md пуст". `DECISIONS.md` (root) holds "experience" at :61 (D5), :71 and :81 (links to `experience-note.md`) and :104. Those hits are about what a compaction loses, not about the reflection question O1. The substance holds: no decision names the past-experience question (`grep -n -i "past\|experience"` over `plugins/entrust/plugin/skills/rnd` is empty, and 14-reflection-questions.md:9 and :32 read as claimed). The claim "the search is empty" is false as worded and should be reworded.
3. `lens-offer` (printout line 207): «the plan names each … with what it could show» and «One the user accepts starts» are given with the address SKILL.md:49. Neither is at that address. They are reflection.md:82-83. SKILL.md:48-49 reads "the plan names it as an option, with what it could show … the user's yes starts it". Only SKILL.md:92 «whose condition holds or can come to hold» resolves. The duplication is a level-2 judgement (the same duty in other words), not a repeat of the same words. The finding's text should say so.

## Confirmed

Quotes and addresses:
- All 131 `path:line “quote”` pairs in the printout resolve, also under the strict test (inside the cited range plus one line). They cover task.md, discussion.md, AGENTS.md, SKILL.md, check.mjs, the test suite, DECISIONS.md (both), the research records, the logs and the helper returns.
- The other «…» quotes resolve (check.mjs:277-278, :291, :406, :7-8, :379; SKILL.md:116, :121, :63, :51). One drop: SKILL.md:51 reads "of what will be published, takes its strongest" (a comma), and the printout's Q1 option `both` quotes it without the comma.
- Block address ranges B1-B124 match the files (SKILL.md 1-140, reflection 1-155, research 1-156, writing 1-54, check.mjs 1-504), and each description matches its lines. Diff: 5 new files, 1009 lines; the sha256 of the diff (dc866aad...) and of review.json (80f2b2cc...) match the footer.
- 124 blocks: keep 101, fix 17, question 6; 81 documentation blocks and 43 code blocks; 187 non-empty code lines in the gate blocks, 16 other lines, 3 lines of the language rule. 12 mechanisms. 49 comparison pairs (34 paths, 15 structure; 29 to the author, 20 settled). The route steps' "Получает из" lines resolve (check.mjs :412 :417 :418 :420 :425 :467 :458 :490 :492 :494 :207 :174 :216 :235 :259 :504; check-skill.mjs :6 :12 :30 :36 :40 :42 :69 :70 :74 :86 :90 :95; skills.test.mjs :22 :48). The 3 of 25 places off any route are the three printed in logs/render.err.

Behaviour I made happen myself (level 3):
- `node scripts/skills.test.mjs`: 78 pages, 16 skills, 12 of 12 passed. `node plugins/entrust/evals/skill-check.test.mjs`: all 24 passed. `check.mjs` on rnd without `--installed`: FAIL 12 (codex/SKILL.md:193), exit 1; with `--installed plugins/entrust/plugin`: 8 of 8, exit 0; name 3/64, description 521/1024, body 128/499.
- gate-code-span: a changed value in a code span (`xhigh` to `medium`), answered `moved` with the new line, gives "0 line(s) lost, 1 answered", exit 0. The code-span mutant breaks exactly one case (the one at :173-176).
- gate-retired: `retired` quoting the copy from before (`../before/s/SKILL.md:6`) and quoting its own file (`d.md:1`) both give ok, exit 0.
- gate-ok-exit: an unparsed dispositions line with nothing lost prints BAD, then "ok … 0 line(s) lost", exit 1.
- Window: a quote one line above the named line is refused with "copy it from within five lines of that line"; one on the named line passes. The code reads the named line and the four after it (:402).
- Shared-word: a one-word overlap (`reader`) passes. Typo tolerance: the last `xhigh` changed to `high` lists nothing, exit 0.
- installed-missing-dir: three answers for a missing directory (`--installed does not contain` exit 2; `FAIL … no SKILL.md` exit 1; `--against` "does not exist" exit 2). E185 text matches.
- frontmatter-forms: `description: null` and `description: # comment` pass (lengths 4 and 9). links-forms: `[gone](references/gone.md "Gone")` passes with a missing file; `[x](<a b.md>)` is not read. A `<path>` link without a space is reported as "no such file" (a misread, not an unread form).
- Q4: a shared plugin page with a missing file and a missing anchor: 8 of 8, exit 0. G12 holds.
- Version bump: the gate against 91b2561 lists SKILL.md:10 `version: "0.52.3"`, exit 1. `git diff 91b2561 08ee1d4 -- rnd` is the version line only.
- Mutants on copies of plugins/entrust against the 24 cases: exit-ignores-problems, window two lines, :398-399 deleted, :407 deleted, `<=` body limit, unknown option not refused, `--installed` containment not refused, `--installed` existence check (:460) not refused, `onlyLinks` removed all pass; the code-span mutant fails 1 of 24. The reviewer's log matches. The "500 lines of body" case builds a 501-line body.
- Idea 2 (`skips`): with the option removed from the repository suite, 78 pages and 12 of 12 still pass. Idea 6: with directory expansion for all pages, rule 6 fails 12 times, all terse genre pages through `references/rules.md:21`.
- Exports: 13 in check.mjs, 12 imported by check-skill.mjs; the header names three (:23-25).
- The check-skill.mjs duplication of `field`, the try/catch and `room` (idea 3) exists.

Facts about the records:
- E180, E185, E186, E194, E196, E197 in plugins/entrust/ISSUES.md say what the printout says. E180's addresses are one line off (:404 and :408 now :403 and :407). E186 has 19 lines; E194 has 15 marks (1+9+5).
- D6, D12, D15, D16, D17 and root D4 carry what the printout cites. D17's rejected option is the second owner of "when a lens starts". The owner's word in real-use messages.md items 9, 13 and :48 (Sonnet privacy reader stopped, rerun on Opus) is as quoted. The "the model by weight stays" item sits under the 2026-11-29 heading. Opus is the strong tier between top (Fable) and cheap (Sonnet) in claude/references/models.md.
- rnd-dense rounds.md:16 (round 9): the dispositions reader marked 5 of 20 answers `does not hold`, the changed values. The five release deltas and the replay are in the necessity return, sections D and E (24 mutations).
- requirements.md:111 (R44): no message states the language rule. rnd-research README:44-45: the Codex pilot transcript was not read and Research route selection is unmeasured. 13-next.md:17-19 and :33-35 name the executor tier for audit, combinations, evidence and prior art. 10-v2.md:118-120 records the earlier code-span loss. protocol.md:3 links research.md.
- `baseline` occurs once in rnd (research.md:63). `close-out` occurs nowhere in rnd. "unknown" at SKILL.md:126 against reflection.md:136 differs as stated. The section "What a mark makes you do" is linked from no SKILL.md row or step, only from the reflection.md:7 contents.
- retro-restates: reflection.md:133 against :93; :130-132 against :42-48; :137-138 against :119-120, as stated.

## Confirmed with a note
- Вывод (printout line 146): "навык проходит собственную проверку формата" holds only with `--installed` (without it, FAIL 12); line 684 says so, the verdict line does not.
- Mechanism card "Около 190 строк кода и 36 строк комментария": the 187 lines already include the 36-line comment block (B108), so the two numbers overlap.

## Not checkable
1. Everything about what a session does with the text (no session on the head's text exists; the printout says so). This covers all `sessions-missing` items, R1 R2 R12 R15 R28 R45, the claim that no recorded Codex or Research session exists, and the claims about how a reader would read lines.
2. Objection 2: "записанные аудиты на Sonnet возвращали заполненные таблицы" (a claim about records I did not read).
3. Card cost "До семи агентов на один Change": it depends on which rows count.
4. The tests helper's 32 mutants (29 pass) and the design helper's G-series: I re-ran only the reviewer's nine.
5. The PyYAML comparison (helper B4).
6. "Squash merges removed commits" the research records cite: not tried.
7. That the review's passes, the critics and the readers it names read what it says (transcripts not in my inputs).
8. The sentence "ни одно решение его не отменяет" beyond the grep above: judgement over the whole decision set.
9. "Тесты … мутанты помощника по тестам проходят" for the cases tests-cli lists beyond my nine mutants (duplicate-heading numbering :134, code-span link skipping :119-121).
10. Idea 10 (helper B8, place bases) and the idea on `isBaseDir` beyond the mutant that I ran.
11. Q6/Q7/Q8 premises that rest on the absence of an owner message.
12. Binary and mode changes: the diff stat shows five new text files only; I did not inspect modes.
