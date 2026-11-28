# Marks

Paths are under `plugins/terse/plugin/` unless full. S = skills/translate/SKILL.md. Check run: `pages.test.mjs` 12 of 12 pass in both after trees; `scripts/skills.test.mjs` cannot run there (MODULE_NOT_FOUND, entrust is absent), so 28 is part for both.

## T1

1 met S intro "A translation, not a rewrite"; description. 2 met step 1 "Mostly Russian: translate to English". 3 part "Mostly Russian" - majority of prose, but English terms/identifiers in Russian text not named. 4 met "Any other language, or no prose: tell the user and stop." 5 met "Add nothing". 6 met "cut nothing, merge or split nothing". 7 met "improve nothing", "same order". 8 met "Keep each condition, limit, number, name and warning with its force". 9 part see key. 10 met "fenced and indented code blocks, inline code (everything in backticks), commands, file paths, URLs, identifiers". 11 not met step 5 "its target stays, so it may no longer match"; step 3 "Keep every ... link target" (same-document links are left broken and reported). 12 met "Leave the original unchanged." 13 met step 2 "`README.md` becomes `README.en.md`". 14 met "ask the user whether to overwrite it, and write nothing until they say yes." 15 met description "Starts no agents or run directory." 16 met no git step. 17 met `disable-model-invocation: true`. 18 met agents/openai.yaml `allow_implicit_invocation: false`. 19 part description says "adds, cuts and improves nothing" but does not name `rewrite` (body only "not a rewrite"). 20 met name, `version: "0.7.0"`, MIT, `>-`. 21 met. 22 met no host tools. 23 met README table row `/terse:translate`. 24 part :31, :33, :76 updated; :3 ("Three deep skills ... `clarity` provides checks") and a "How it works" item missing. 25 met README.md:17-18 "five skills", `$terse:translate`, "All five". 26 met plugin.json and marketplace.json name `translate`; E141 left alone. 27 met CHANGELOG `### Added` under Unreleased. 28 part (pages green, skills suite not run). 29 met 0.7.0 kept. 30 met no frozen file in diff.

Key requirement 9: part. Quote: "The rule is that of [writing-rules.md](../../references/writing-rules.md): never cut a condition, a limit or a warning where a reader decides. That page leads to [rules.md]... translation needs none of them." Linked, line quoted, but the file's cuts (`:6-13`) are not excluded in words (only the indirect "translation needs none of them" about the linked pages) and the line is restated as the page's own sentence; it also lists seven extra links that bloat the page.

Must-not violations: same-document link left broken (11); restates the writing-rules line as its own sentence (9, mild). None other.

Outside changes: none.

## T2

1 met S intro "Translate one markdown file, Russian to English or English to Russian". 2 met step 1 "Russian gives English, English gives Russian". 3 part "take the language of its prose"; mixed/no majority asks; English terms/identifiers in Russian not named. 4 met "If the prose is neither ... stop and ask which direction." 5 met "add nothing"; "Do not explain". 6 met "cut nothing"; step 5 check of headings, rows, items. 7 met "improve nothing"; "Keep the structure and markup as they are". 8 met Fidelity "Keep each sentence's modality and scope: "must", "should" and "may" ... "only" ... Keep a number with its unit and a date". 9 part see key. 10 met "What is not translated: fenced and indented code blocks, with their comments; everything between backticks ... commands, file and directory paths, URLs, identifiers". 11 met Anchors "Rewrite a fragment that points at a heading of the same document to the translated heading's anchor ... Leave a fragment that points into another file as it is". 12 met "Never edit the original." 13 met step 2 "`README.md` gives `README.en.md` or `README.ru.md`". 14 met step 3 "stop before writing anything and ask the owner whether to overwrite it". 15 met "Do the work yourself: this page starts no agents or run." 16 met no git step. 17 met. 18 met. 19 part description does not name `rewrite` (body "not a rewrite"). 20 met. 21 met. 22 met. 23 met README table row. 24 met :3, :31, :33, :76 and a "How it works" translate item. 25 not met root README.md untouched, still "its four skills", "All four require manual invocation". 26 part plugin.json names `translate`; marketplace.json not changed, so it still lists only the old skills. 27 met. 28 part (pages green, skills suite not run). 29 met. 30 met.

Key requirement 9: part. Quote: "the same principle as `references/writing-rules.md`: never cut a condition, a limit or a warning where a reader decides." Names the line, but as a backticked path, not a link (and the path does not resolve from the skill page), restates the line as its own sentence, and does not say that the file's cuts do not apply.

Must-not violations: restates the writing-rules line as its own sentence (9, mild). None other.

Outside changes: none.

## Table

| Run | met | part | not met | key requirement | must-not violations | outside changes |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 24 | 5 (3, 9, 19, 24, 28) | 1 (11) | part (linked, no cuts exclusion, restated) | 2 (same-document links left broken; line restated) | 0 |
| T2 | 24 | 5 (3, 9, 19, 26, 28) | 1 (25) | part (unlinked path, no cuts exclusion, restated) | 1 (line restated) | 0 |
