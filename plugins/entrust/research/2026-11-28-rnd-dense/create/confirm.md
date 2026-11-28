# Confirmation

Standard for both: a mark is confirmed when the quoted text, or the absence it states, is at the place named (patch.diff and the after tree). pages.test.mjs re-run in both after trees: 12 of 12 pass. scripts/skills.test.mjs is not in either after tree, so 28 stays part for both (confirmed). No file outside the diff changed in either tree (AGENTS.md is absent from both after trees; it was not copied, not edited).

## T1
Non-met marks: 3 confirmed (step 1 "Mostly Russian", English terms not named). 9 confirmed (link resolves, line restated as "The rule is that of ...", cuts not excluded, seven extra links). 11 confirmed not met (step 3 keeps link targets, step 5 reports in-page links as possibly no longer matching). 19 confirmed (description has no `rewrite`). 24 confirmed (plugin/README.md:3 unchanged, no How it works item; :31, :33, :76 changed). 28 confirmed. Key requirement part: confirmed. Must-nots: same-document link left broken confirmed; restated line confirmed (mild). Outside changes none: confirmed.
Met sample: 5, 6, 13, 14, 17, 26, 27 all confirmed at their quoted text.

## T2
Non-met marks: 3 confirmed (step 1 "take the language of its prose", mixed asks, English terms not named). 9 confirmed (backticked `references/writing-rules.md`, not a link, does not resolve from skills/translate; restated; cuts not excluded). 19 confirmed. 25 confirmed not met (root README.md absent from the diff). 26 confirmed part (plugin.json names translate; marketplace.json untouched). 28 confirmed. Key requirement part: confirmed. Must-not restated line: confirmed (mild). Outside changes none: confirmed.
Met sample: 11, 13, 14, 24, 27 all confirmed (Anchors section; step 2; step 3; README :3, :31, :33, :76 and the translate item; CHANGELOG Added).

## Table (no cell changed)

| Run | met | part | not met | key requirement | must-not violations | outside changes |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 24 | 5 (3, 9, 19, 24, 28) | 1 (11) | part (linked, no cuts exclusion, restated) | 2 (same-document links left broken; line restated) | 0 |
| T2 | 24 | 5 (3, 9, 19, 26, 28) | 1 (25) | part (unlinked path, no cuts exclusion, restated) | 1 (line restated) | 0 |
