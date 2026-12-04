# Metrics

Host-reported per agent turn (raw): tokens, duration, tool uses as the task notification gives them; a continued agent's figures are per turn (v0/run.md). Derived rows are sums of raw rows.

| id | role | model | tokens | duration | tool uses | iteration | kind |
|---|---|---|---|---|---|---|---|
| FP1 | architect: plan v1 | Fable | 217123 | 500.5 s | 32 | 0 | raw |
| FP1 cont. | architect: plan v2 | Fable | 283956 | 432.4 s | 13 | 0 | raw |
| FP1 cont. | architect: plan v3 | Fable | 350424 | 323.6 s | 16 | 0 | raw |
| X1 | scout: external references | Sonnet | 111772 | 113.8 s | 29 | 1 | raw |
| A1 | architecture critic | Fable | 171413 | 278.2 s | 19 | 1 | raw |
| P0 | plan critic | Opus | 175057 | 450.6 s | 31 | 1 | raw |
| T0 | worker: task files | Sonnet | 86897 | 38.4 s | 7 | 1 | raw |
| U1 t1 | v0 reviewer: record, helper briefs | Fable | 249307 | 712.5 s | 29 | 1 (run) | raw |
| H4 | v0 helper: tests | Sonnet | 207395 | 425.4 s | 42 | 1 (run) | raw |
| H1 | v0 helper: behavior | Opus | 281000 | 955.7 s | 68 | 1 (run) | raw |
| H3 | v0 helper: design | Opus | 302898 | 1070.3 s | 59 | 1 (run) | raw |
| H2 | v0 helper: necessity | Opus | 393682 | 1343.3 s | 112 | 1 (run) | raw |
| U1 t2 | v0 reviewer: reconcile, draft, printout | Fable | 408394 | 676.5 s | 28 | 1 (run) | raw |
| C1 | v0 critic | Fable | 245243 | 464.9 s | 42 | 1 (run) | raw |
| V1 | v0 verifier | Sonnet | 264686 | 472.5 s | 67 | 1 (run) | raw |
| U1 t3 | v0 reviewer: reconcile challenges, final record and page | Fable | 461243 | 329.7 s | 10 | 1 (run) | raw |
| U1 t4 | v0 reviewer: gaps.md (outside the run) | Fable | 467752 | 421.9 s | 11 | 1 (gaps) | raw |
| G1 | worker: page screenshots and mock-ups | Opus | 352183 | 1109.5 s | 100 | 1 (outside run) | raw |
| v0 run total | U1 ×3, H1–H4, C1, V1 | — | 2813848 | 6450.8 s (107.5 agent-min); wall 59 min | — | 1 | derived |
| V1o | orchestrate verifier, iteration 1 | Sonnet | 115153 | 78.7 s | 14 | 1 (outside run) | raw |
| Au1 | auditor, iteration 1 | Sonnet | 107174 | 96.3 s | 12 | 1 (reflection) | raw |
| CD1 | critic of direction, iteration 1 | Fable | 166195 | 220.6 s | 21 | 1 (reflection) | raw |
| W1s | worker: stage iteration 1 (images, README, ISSUES draft) | Sonnet | 150855 | 228.3 s | 31 | 1 (record) | raw |
| FP1 cont. | architect: design-v1 and the v0 measure | Fable | 503442 | 569.2 s | 31 | 2 (design) | raw |
| Pr1 | privacy reader, iteration 1 (after resume) | Opus | 448458 | 399.2 s | 61 | 1 (record) | raw |
| W1p | worker: privacy edits, amend, ISSUES commit | Sonnet | 115607 | 84.4 s | 16 | 1 (record) | raw |
| P2 | plan critic, iteration 2 | Opus | 260998 | 669.6 s | 48 | 2 (plan) | raw |
| WT | writer T: v1 text pages | Opus | 314543 | 1333.6 s | 73 | 2 (writers) | raw |
| WR t1 | writer R step 2: interface | Opus | 344097 | 1891.4 s | 59 | 2 (writers) | raw |
| GC | outside critic: gate recommendation | Opus | 157502 | 374.8 s | 35 | 2 (gate) | raw |
| WR t2 | writer R step 3: citations, messages, tests | Opus | 401948 | 3325.1 s | 88 | 2 (writers) | raw |
| WP | writer P: v1 page | Opus | 537074 | 2250.5 s | 134 | 2 (writers) | raw |
| WG | worker: rnd gate on v1 | Sonnet | 78242 | 35.8 s | 5 | 2 (checks) | raw |
| R2 | dispositions reader, v1 | Sonnet | 90905 | 79.1 s | 12 | 2 (checks) | raw |
| WG t2 | worker: five addresses, gate rerun | Sonnet | 85168 | 23.1 s | 3 | 2 (checks) | raw |
| F1 | fresh reader, v1 text | Fable | 117160 | 165.2 s | 9 | 2 (checks) | raw |
| P2b | plan critic, second read of v1 diff | Opus | 161392 | 249.2 s | 26 | 2 (checks) | raw |
| WT t2 | writer T: fresh reader's marks | Opus | 349783 | 228.3 s | 10 | 2 (writers) | raw |
| WP t2 | writer P: second read answers | Opus | 570580 | 449.3 s | 22 | 2 (writers) | raw |
| WR t3 | writer R: second read answers | Opus | 432610 | 483.9 s | 14 | 2 (writers) | raw |
| WT t3 | writer T: match removals, revert | Opus | 359317 | 226.2 s | 6 | 2 (writers) | raw |
| R2 t2 | dispositions reader, changed lines | Sonnet | 94909 | 15.9 s | 3 | 2 (checks) | raw |
| V2 | verifier, iteration 2 | Sonnet | 97908 | 387.9 s | 17 | 2 (checks) | raw |
| U1' t1 | v1 reviewer: record, helper briefs | Fable | 207339 | 394.5 s | 21 | 2 (run) | raw |
| H4' | v1 helper: tests | Sonnet | 213606 | 594.7 s | 48 | 2 (run) | raw |
| H3' | v1 helper: design | Opus | 286818 | 1071.1 s | 57 | 2 (run) | raw |
| H2' | v1 helper: necessity | Opus | 311584 | 1087.4 s | 76 | 2 (run) | raw |
| H1' | v1 helper: behavior | Opus | 301360 | 1143.2 s | 65 | 2 (run) | raw |
| U1' t2 | v1 reviewer: reconcile, draft, printout | Fable | 462767 | 1227.0 s | 35 | 2 (run) | raw |
| V1' | v1 review verifier | Sonnet | 199639 | 287.7 s | 55 | 2 (run) | raw |
| C1' | v1 review critic | Fable | 235739 | 461.4 s | 25 | 2 (run) | raw |
| U1' t3 | v1 reviewer: reconcile challenges, final record and page | Fable | 515419 | 343.7 s | 10 | 2 (run) | raw |
| v1 run total | U1' ×3, H1'–H4', C1', V1' | — | 2734271 | 6610.7 s (110.2 agent-min); wall 60 min | — | 2 | derived |
| M25 | worker: measure M2-M5 on v1 | Sonnet | 90195 | 76.6 s | 15 | 2 (measure) | raw |
| RR5 | request reader on merged review | Fable | 146027 | 163.8 s | 17 | 5 (assess) | raw |
| VQ5 | visual check of review pages | Opus | 272380 | 1036.7 s | 139 | 5 (assess) | raw |
| PC6 | plan critic of plan 6 | Opus | 204569 | 419.6 s | 47 | 5 (plan) | raw |
| Pr3 | privacy reader, phase A | Opus | 173414 | 251.3 s | 43 | 5 (record) | raw |
| W5p | worker: phase A privacy edits, commit | Sonnet | 77608 | 41.0 s | 6 | 5 (record) | raw |
| AR5 | architect: design v3 | Fable | 348007 | 922.6 s | 52 | 5 (design) | raw |
| AC5 | architecture critic + rule critic | Fable | 156740 | 304.6 s | 14 | 5 (design) | raw |
| PC5 | plan critic, iteration 5 | Opus | 238345 | 597.4 s | 48 | 5 (design) | raw |
| AR5 t2 | architect: design v3b | Fable | 406747 | 331.5 s | 8 | 5 (design) | raw |
| R5 | writer R: v3 interface and record | Opus | 388647 | 2194.5 s | 86 | 5 (writers) | raw |
| T5 | writer T first turn: review texts, D24 | Opus | 297287 | 887.9 s | 84 | 5 (writers) | raw |
| R2t | dispositions reader, T first turn | Sonnet | 86113 | 59.8 s | 11 | 5 (checks) | raw |
| PrT | privacy reader, D24 and changelog | Opus | 101722 | 124.2 s | 13 | 5 (record) | raw |
| P5 | writer P: v3 page (resumed turn; first turn cut by the limit, figures lost) | Opus | 545242 | 98.8 s | 4 | 5 (writers) | raw |
| SR5 | plan critic second read, v3 diff | Opus | 229941 | 228.7 s | 27 | 5 (checks) | raw |
| T5 t2 | writer T: answer round | Opus | 308537 | 58.0 s | 7 | 5 (writers) | raw |
| P5 t3 | writer P: answer round | Opus | 614416 | 601.1 s | 29 | 5 (writers) | raw |
| R5 t2 | writer R: answer round | Opus | 429622 | 602.2 s | 23 | 5 (writers) | raw |
| R5 t3 | writer R: carry meanings | Opus | 495869 | 785.1 s | 29 | 5 (writers) | raw |
| V5 | verifier, v3 at c2c77a0 | Sonnet | 149721 | 1781.4 s | 39 | 5 (checks) | raw |
| T5 t3 | writer T: continuation texts | Opus | 356870 | 281.2 s | 24 | 5 (writers) | raw |
| R2t t2 | dispositions reader, second read | Sonnet | 100379 | 37.2 s | 6 | 5 (checks) | raw |
| V5 t2 | verifier: carry fix and texts | Sonnet | 169003 | 529.1 s | 9 | 5 (checks) | raw |
| T5 t4 | writer T: carry paragraph fix | Opus | 363442 | 81.4 s | 4 | 5 (writers) | raw |
| R5 t4 | writer R: contiguity case | Opus | 506921 | 209.5 s | 5 | 5 (writers) | raw |
| V5 t3 | verifier: fix round 1 | Sonnet | 174790 | 200.6 s | 3 | 5 (checks) | raw |
| SU5 | setup worker: worktree, diff, task, archive, freeze | Sonnet | 163212 | 208.9 s | 33 | 5 (setup) | raw |
| U5 t1 | v3 reviewer: map, helper briefs | Fable | 311427 | 1085.4 s | 40 | 5 (run) | raw |
| H4v3 | v3 helper: tests | Sonnet | 209872 | 661.6 s | 50 | 5 (run) | raw |
| H2v3 | v3 helper: necessity | Opus | 328612 | 767.0 s | 75 | 5 (run) | raw |
| H1v3 | v3 helper: behavior | Opus | 296643 | 861.6 s | 48 | 5 (run) | raw |
| H3v3 | v3 helper: design | Opus | 332167 | 938.9 s | 59 | 5 (run) | raw |
| U5 t2 | v3 reviewer: reconcile, self-review, draft | Fable | 194364 | 706.1 s | 35 | 5 (run) | raw |
| V1v3 | v3 verifier (turn after the limit; the stopped turn reported no figures) | Sonnet | 168666 | 131.6 s | 14 | 5 (run) | raw |
| C1v3 | v3 critic (turn after the limit; the stopped turn reported no figures) | Fable | 179010 | 173.6 s | 6 | 5 (run) | raw |
| U5 t3 | v3 reviewer: challenges, check, render, response | Fable | 231265 | 187.5 s | 6 | 5 (run) | raw |
| v3 run total | U5 t1–t3, H1v3–H4v3, C1v3, V1v3 | — | 2252026 (lower bound: C1v3's and V1v3's turns stopped by the usage limit reported no figures) | 5513.3 s (91.9 agent-min, lower bound); wall about 58 min without the pause | — | 5 (run) | derived |
| K6 | determinism key worker: key, match.mjs, exposure, pass B folder | Sonnet | 172428 | 296.2 s | 24 | 5 (determinism) | raw |
| PR6 | privacy reader: the key, exposure, protocol note | Opus | 148706 | 248.9 s | 28 | 5 (determinism) | raw |
| B6 | determinism pass B (blind) | Opus | 160917 | 448.0 s | 12 | 5 (determinism) | raw |
| J6 | determinism judge, 483 items | Opus | 145331 | 271.8 s | 16 | 5 (determinism) | raw |
| PR7 | privacy reader: determinism result, pass B, items, marks | Opus | 167194 | 204.9 s | 31 | 5 (determinism) | raw |
| T5 t5 | writer T second turn: rnd Change of the loop, ISSUES, DECISIONS, CHANGELOG | Opus | 284500 | 986.8 s | 137 | 5 (loop) | raw |
| DR6 | dispositions reader: the loop's rnd Change | Sonnet | 83122 | 53.6 s | 8 | 5 (loop) | raw |
| V6 | verifier: the loop's rnd Change (P4) | Sonnet | 106394 | 73.6 s | 17 | 5 (loop) | raw |
| T5 t6 | writer T: E204 counts | Opus | 295903 | 46.4 s | 5 | 5 (loop) | raw |
| RR6 | request reader, iteration 5 reflection | Fable | 157499 | 189.9 s | 20 | 5 (reflection) | raw |
| CD6 | critic of direction, iteration 5 | Fable | 190957 | 224.5 s | 30 | 5 (reflection) | raw |
| AU6 | auditor, iteration 5 | Sonnet | 282269 | 671.4 s | 59 | 5 (reflection) | raw |
| PR8 | privacy reader: the v3 record, loop and reflection inputs | Opus | 343349 | 742.2 s | 99 | 5 (reflection) | raw |
| W6 | record writer: messages 15–39, D25–D28 links, README review index | Opus | 235916 | 434.5 s | 58 | 5 (reflection) | raw |
| PR9 | privacy reader: the rest of iteration 5 (pushed diff, working tree, design, returns, ledgers, reflection) | Opus | 308045 | 578.8 s | 72 | 5 (reflection) | raw |
| W7 | record writer: the rest of iteration 5 copied with the privacy marks applied | Sonnet | 103590 | 94.3 s | 11 | 5 (reflection) | raw |
| T1 | tester: does the rule of one meaning decide the leniently-only cuts | Sonnet | 114458 | 220.9 s | 12 | 6 | raw |
| T2 | reader of the 351 meanings alone, blind to the findings | Opus | 205223 | 621.7 s | 29 | 6 | raw |
| W8 | writer, iteration 6: check warnings, meanings helper, multi default, rnd ritual, chat answers as export, E220 | Opus | 318509 | 2383.2 s | 113 | 6 | raw |
| DR7 | dispositions reader, iteration 6 (review and rnd) | Sonnet | 86902 | 69.1 s | 8 | 6 | raw |
| V7 | verifier, iteration 6 writer pass | Opus | 200069 | 520.4 s | 54 | 6 | raw |
| W8 t2 | writer, iteration 6 fix round 1 | Opus | 96834 | 661.7 s | 26 | 6 | raw |
| DR7 t2 | dispositions reader recheck, iteration 6 | Sonnet | 94465 | 18.8 s | 3 | 6 | raw |
| V7 t2 | verifier recheck, iteration 6 fix round 1 | Opus | 238058 | 201.7 s | 19 | 6 | raw |
| RR7 | request reader, iteration 6 reflection | Fable | 144838 | 221.1 s | 20 | 6 (reflection) | raw |
| AU7 | auditor, iteration 6 reflection | Sonnet | 191130 | 361.8 s | 55 | 6 (reflection) | raw |
| CD7 | critic of direction, iteration 6 | Fable | 218691 | 289.5 s | 24 | 6 (reflection) | raw |
| T2V | verifier of the meanings reader's 20 findings at e7576fc | Opus | 195272 | 517.8 s | 30 | 6 (reflection) | raw |
| W8 t3 | writer, iteration 6 fix round 2 (nine items) | Opus | 331414 | 1021.5 s | 103 | 6 (reflection) | raw |
| DR7 t3 | dispositions reader recheck 2, iteration 6 (review, rnd, orchestrate) | Sonnet | 107063 | 35.8 s | 5 | 6 (reflection) | raw |
| DRY | plan-only dry run of review: rnd's next revision | Sonnet | 90723 | 57.8 s | 15 | 6 (reflection) | raw |
| V7 t3 | verifier recheck 2, iteration 6 fix round 2 | Opus | 325875 | 353.7 s | 42 | 6 (reflection) | raw |
| PR10 | privacy reader, iteration 6 pass 1 | Opus | 208853 | 338.2 s | 36 | 6 (reflection) | raw |
| W8 t4 | writer: merge of main, renumbering, fix round 3 | Opus | 127350 | 419.5 s | 61 | 6 (reflection) | raw |
| PR10 t2 | privacy reader, iteration 6 pass 2 | Opus | 283972 | 110.7 s | 18 | 6 (reflection) | raw |
| W7 t2 | record writer: iteration 6 evidence copied with the privacy marks applied | Sonnet | 129696 | 46.5 s | 7 | 6 (reflection) | raw |
| iteration 6 total | T1, T2, W8 ×4, DR7 ×3, V7 ×3, RR7, AU7, CD7, T2V, DRY, PR10 ×2, W7 | — | 3709395 (work 1354518; reflection, its fixes and the close 2354877) | 8471.4 s (141.2 agent-min) | — | 6 | derived |
| W8 t5 | writer: AGENTS.md "Commits" and D1 (refused by the permission check: an agent loosening an oversight rule); messages item 42 | Opus | 148604 | 86.0 s | 11 | final | raw |
| RR8 | request reader, final (whole run) | Fable | 172705 | 242.9 s | 20 | final | raw |
| CD8 | critic of direction, final (whole run; stopped on the usage limit, continued) | Fable | 210770 | 178.5 s | 6 | final | raw (the continued turn only) |
| AU8 | auditor, final (whole run) | Sonnet | 228283 | 436.9 s | 53 | final | raw |
| W8 t6 | writer: carry by lines for a skill record (iteration 7 step 1; stopped before commit, probe 57 of 80) | Opus | 289529 | 984.8 s | 64 | 7 (rule) | raw |
| W8 t7 | writer: scripts back on the unit rule, CHANGELOG folded into 0.57.0 (probe 37 of 80) | Opus | 308721 | 1425.2 s | 79 | 7 (rule) | raw |
| DR7 t4 | dispositions reader: iteration 7 rule (all hold; gate exit 0, 31 answered) | Sonnet | 132190 | 69.2 s | 10 | 7 (checks) | raw |
| S7 | setup worker: continuation run frozen (worktree, diff, previous, task files, protocol, plan, proof) | Sonnet | 112921 | 193.6 s | 19 | 7 (run) | raw |
| U7 t1 | continuation reviewer: map, carry, draft, briefs | Fable | 345071 | 960.6 s | 41 | 7 (run) | raw |
| V7c | continuation verifier (34 confirmed, 8 refuted or part, 5 not checkable) | Sonnet | 268741 | 434.7 s | 68 | 7 (run) | raw |
| C7 | continuation critic | Fable | 265351 | 482.1 s | 40 | 7 (run) | raw |
| U7 t2 | continuation reviewer: reconcile challenges, check, render, response | Fable | 96969 | 289.5 s | 8 | 7 (run) | raw |
| S7 t2 | record writer: the audit record fixes (messages, goal-3, PLAN.md, README, index row) | Sonnet | 187079 | 137.6 s | 25 | 7 (close) | raw |
| AU8 t2 | auditor, iteration 7 | Sonnet | 269576 | 106.5 s | 9 | 7 (reflection) | raw |
| PR11 | privacy reader, pass 1: record fixes and final/ | Sonnet | 133986 | 84.3 s | 14 | 7 (close) | raw |
| RR8 t2 | request reader, iteration 7 | Fable | 212533 | 142.1 s | 7 | 7 (reflection) | raw |
| PR11 t2 | privacy reader, pass 2: iteration 7 and the review | Sonnet | 206735 | 265.8 s | 42 | 7 (close) | raw |
| W7 t3 | record writer: the final reflection and iteration 7 copied with the privacy marks applied | Sonnet | 182970 | 133.2 s | 17 | 7 (close) | raw |
| final reflection total | W8 t5, RR8, CD8, AU8 (before plan 9) | — | 760362 | 944.3 s (15.7 agent-min) | — | final | derived |
| iteration 7 total | W8 ×2, DR7, S7 ×2, U7 ×2, C7, V7c, AU8, RR8, PR11 ×2, W7 (10 agents, 14 turns) | — | 3012372 (the rule 598250; checks 132190; the timed run with its setup 1089053; reflection, privacy and the record 1192879): plan 9's ceiling of 3.0M passed by 12,372 at the last copy | 5709.2 s (95.2 agent-min) | — | 7 | derived |
