# G1: review.html of rnd v0 seen in the browser, and mock-ups of the views gaps.md says it lacks

All files here; screenshots in `shots/` (viewport 1440×900, deviceScaleFactor 2; frames are element screenshots,
so a frame's PNG is as tall as the frame).

## What ran

| Command (from this folder) | Exit | What it showed |
|---|---|---|
| `node shoot-review.mjs` | 0 | 10 screenshots of `../review/review.html`; console errors and page errors over every navigation: 0 |
| `node build-mockups.mjs` | 0 | `mockups.html` (≈270 KB, one file: review's `page.css` inlined, then `mockups.css`, `mockups.js`); 163 citations checked: each cited line range holds the quoted words, or the build stops |
| `node shoot-mockups.mjs` | 0 | 12 screenshots: 6 frames × light, dark; console errors 0; no frame wider than the 1440 px viewport |

The build failed three times on my own wrong line numbers before it passed (SKILL.md:129 for the lens start, which
begins on :128; ISSUES.md:37 for E196's `:129`, which is on :38; a comment quote spanning two `//` lines). The
repository and `../review/` were only read (`git status` empty).

## The real page: what a reader of a skill sees, and what is missing

| PNG | Sees | Missing |
|---|---|---|
| r01-summary | verdict on the skill, bullets, recommendation; side panel: goal, why, what each file adds | when the skill triggers (its description), what it does by route; the masthead and `<title>` say «Ревью кода», «+1 009 −0 строк» |
| r02-summary-routes | «Как это работает»: 8 routes as rows, step counts, «подтверждено тестом 0 из N», R-chips; «Найдено скриптом … 3 из 25» | the route-by-step matrix; skill routes and check.mjs call chains share one list; no waits, agents, scripts per route |
| r03-route-change-step7 | Change as one column of block nodes (B3…B40) with `via` labels; step 7 selected: B123's code and evidence «Прочитано» | lanes for the user, agents and scripts; the gate's exits and where each leads; agent conditions and models; page and record links; every page step reads «Прочитано», none «в сессиях» |
| r04-route-gate | Gate as a chain of check.mjs functions with call sites | the command's contract by meaning and which skill step runs it: this is a code flow |
| r05-decisions | sub-tabs (Все 39, Выбор 5, Замечания 18, Идеи 12, Факты 4); Q1 with recommendation and options; context with SKILL.md:57-63 | which step, route or agent the item touches; a filter for items already in ISSUES.md |
| r06-finding-gate-ok-exit | full card: what, fix, answers; panel: code :482-488, basis (logs), related blocks, units, mechanism, step | the exit contract the finding breaks and the skill step it hurts (step 6 «until it exits 0») |
| r07-question-q5 | multiple-choice Q5, three variants, sources quoted in context | the route matrix behind it (Research's step 8 starts the auditor but no request reader) |
| r08-diff-skill-steps | SKILL.md steps 4–7 as `+` lines under block headers, cards in the margin | prose, link targets, script-run markers, the unit's role; step 2 and step 8 are one block each |
| r09-diff-check-mjs | check.mjs gate branch as code with gate-ok-exit and I11 | a card of the script by meaning; the code is all there is |
| r10-details | Structure: «как сейчас» / «целевое», units of code | the link graph; a reverse view from DECISIONS.md and ISSUES.md |

## Mock-ups (mockups.html), each frame labelled «макет» with its data source and what is empty

Badges on every field: «запись ревью» (review.json), «текст rnd» (a line of rnd at 08ee1d4), «код» (check.mjs),
«запись репо» (DECISIONS.md, ISSUES.md), «чтение макета» (my derivation from the cited lines, level 1), «пусто».
Hover a `file:line` chip to see the line.

| Frame | Shows | Empty, and why |
|---|---|---|
| (a) m-a-* | 6 route rows (Create ×2, Change, Repair, Research, Retro) × 9 steps + «работа по ссылке»: on / by condition / off, waits ║, questions ?, scripts ⚙ ↻, agents by the Agents table; rows per step: waits, agents started, scripts run, review v0 items on the step's blocks, sessions; Repair's loop back to step 2; panel: Change × step 8 | «видели в сессиях» per step: nobody marked it; only sessions-missing's list (Research, Repair, request reader at delivery) is shown |
| (b) m-b-* | route Change in four lanes (user, session, agents, scripts); each node: block, verdict, role, line; page links (own blue, other skill violet), run-directory records, review items; agent condition, model, return; script exits; panel: the gate command, what each exit does to the flow, reads/writes, its findings | exit 2: the text says nothing and no one analysed it; sessions per step |
| (c) m-c-* | check.mjs as two commands (format, gate) × 12 fields: question, usage, options with who sets them and what breaks, exits and their effect on the flow, output, reads, writes, steps that run it, rules checked, values owned, what it does not do, review items; panel: imports and importers | exit 2 in the flow for both commands; per-command session evidence |
| (d) m-d-* | graph: DECISIONS.md «Stands at» per page and per SKILL.md section, ISSUES entries per section, pages, other skills, importers of check.mjs; panel: reverse view of step 8 (D3, E197, E196, E186 at 603e30f, links out, links in, findings, routes); table of 8 ISSUES entries with their addresses checked | whether each address still holds what its entry claims (I checked the line and quoted words only); research records behind lines |
| (e) m-e-* | SKILL.md «Take the steps» as prose in the review's 16 blocks (B25–B40): role, lines, verdict, «что заставляет делать», then the finding, question and idea cards placed as the page places them; panel: B39 with explanation, routes, agents, requirements, D3 | facts inside a unit, the basis of each line (other than DECISIONS entries), session level per unit |
| (f) m-f-* | review results by version: v0 row (head, verdict, findings by direction, 9 questions, 12 ideas, requirements 35 read · 2 ran · 3 not met · 5 in doubt, blocks by verdict, 0 sessions); v1 row empty | v1 and any change layer: there is no second review |

## Notes for whoever builds this

- Every value in (a), (b), (d) that says what a route does at a step is my reading of SKILL.md:16-22, :55-64 and
  :84-140, marked «чтение макета»; the review record holds none of it (gaps.md §2).
- Unit roles in (e) («шаг 2 · первая часть», «пункт плана») are mine; the blocks and their text are the review's.
- The review places ledger-open on step 4 (SKILL.md:107) and sessions-missing on step 8 (:124) by their `at`;
  the matrix follows the page's placement rule (README: blocks that name an item, else the block owning its line).
- Seen in passing, not fixed (no write right here): ISSUES.md:131 cites `rnd/SKILL.md:191` for E183, and SKILL.md
  has 140 lines at 08ee1d4; ISSUES.md:167 cites `check.mjs:293-295` for E180, and the rule it quotes starts at :292.
