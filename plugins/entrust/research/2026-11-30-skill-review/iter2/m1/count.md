# M1 count: fields of a mock-up frame, page A (iter1) against page B (iter2)

Marks follow the rule as given: `record` = an element of the page shows the field and a `review.json` or `ground.json`
field is named; `reading` = shown from no field of the two files; `empty` = not shown. The pages are generated from the
two files, so no field came out `reading`. To keep the stricter reading of M1 available, each `record` carries a form:
**S** = a field of its own carries the fact (a key, a list, a link, a verdict); **T** = the fact is only words inside a
free-text field (`role`, `via`, `does`, a link's `via`, a source quote). Totals give both.

Opened: both pages with Playwright (Chromium): Summary (coverage, route list or matrix, citations and "found by script"
accordions, requirement table), a route's views (A: Схема, Список; B: Схема, Список, Дорожки), step panels (A: B27, B33,
B37, B38, B39, B123, B121, B111, B110; B: B40, B49, B53, B54, B259 and the matrix cells), Decisions, Diff, Details
(structure, unit table and unit graph). Both JSON files read for field names.

Page A has no matrix and no lanes: its Summary lists 8 routes (title, step count, "подтверждено тестом N из M",
requirement chips) and a route opens as a one-column flow (nodes with block id, verdict badge, role, place) or a list,
with a panel (place, "Получает из", evidence, findings, diff). Page B has a route-by-shared-step matrix (rows 5 skill
routes, columns B40, B41, B50, B51, B53, B55, B56), route flows with a lane view (Пользователь, Сессия, Агент, Скрипт),
a step panel with actor, in/out edges, evidence, findings, citations, and the citations accordion.

## Page A (iter1/review/review.html)

### Frame (a), matrix

| # | Field | Mark | Form | Element seen | JSON field named |
|---|---|---|---|---|---|
| a1 | rows: one per route | record | S | Summary "Как это работает": 8 route rows. Only Change, Research, Retro are skill routes; Create and Repair are absent; the other 5 rows are mechanisms | `review.json` `routes[].title` |
| a2 | columns: steps the routes share | empty | | no cross-route view; no shared-step columns | |
| a3 | cell: route takes the step | record | S | the route's flow lists the steps it takes (no "does not take" state, no cell) | `routes[].steps[].block` |
| a4 | cell: step runs on a condition | record | T | node edge label and panel "Получает из", e.g. "правка внутри `<skills>`, SKILL.md:106" | `routes[].steps[].via` |
| a5 | cell: session waits for the user | record | T | node "3 B33 ждёт слова пользователя" | `routes[].steps[].role` |
| a6 | cell: agents started | record | T | node "запускает читателя запроса, пишет ответы, запускает аудитора" (B39) | `routes[].steps[].role` |
| a7 | cell: a script runs | record | T | node "запускает gate после последней правки" (B37), "печатает потерянные строки" (B123) | `routes[].steps[].role` |
| a8 | return or loop into a step | empty | | no edge back in any flow; `routes[].links` does not exist in this file | |
| a9 | review's items on a step | record | S | node badge "Ревьюер: исправить/оставить/вопрос" | `blocks[].verdict`; `routes[].steps[].findings` |
| a10 | sessions, by route | empty | | only "подтверждено тестом N из M" (tests, not sessions); finding Fsessions-missing says none recorded | |
| a11 | sessions, by step | empty | | panel says "Прочитано ... ни один тест из записи его не проверяет"; no session | |
| a12 | place of each cell's step | record | S | node "SKILL.md +86-90" | `blocks[].path`, `blocks[].added` |
| a13 | panel: step's text | record | S | panel "Diff" with the block's lines and the block's description | `blocks[].does`; lines from `review.diff` by `blocks[].path/added` |
| a14 | panel: who waits, starts, runs | record | T | panel title is the role ("ждёт слова пользователя", "запускает gate"); no "who acts" row | `routes[].steps[].role` |
| a15 | panel: who outside cites the lines | empty | | no "Цитируют" anywhere on the page; `ground.json` has only `candidates` | |
| a16 | panel: review's items | record | S | panel "Найдено или спрошено здесь" (F-ids, kind, status), verdict, `does` | `routes[].steps[].findings` -> `findings[]`; `blocks[].verdict` |

### Frame (b), lanes

| # | Field | Mark | Form | Element seen | JSON field named |
|---|---|---|---|---|---|
| b1 | route's steps in order with role | record | S | Схема / Список: "1 B3 выбирает маршрут Change ..." | `routes[].steps[].block`, `.role` |
| b2 | node's block, verdict, lines | record | S | node: "B27", "Ревьюер: исправить", "SKILL.md +86-90" | `blocks[].path/added/verdict`; step `block` |
| b3 | lane of each node | empty | | one column; no lanes | |
| b4 | user's nodes | record | T | "3 B33 ждёт слова пользователя", "40 отчитывается ..." as plain nodes; no user marker | `routes[].steps[].role` |
| b5 | agent's node: start, return | record | T | B38 "отдаёт ответы свежему читателю", B39 "запускает читателя запроса, ... аудитора"; start in "Получает из", return not stated as such; agents are not nodes of their own | `steps[].role`, `steps[].via` |
| b6 | script's node: the command | record | T | B123 panel "Получает из: команда check.mjs <dir> --against <base> --dispositions <file>" | `routes[].steps[].via` |
| b7 | where each script result leads | empty | | B123 "выбирает код выхода" names no target | |
| b8 | session's action on a bad call | empty | | | |
| b9 | pages a step opens | empty | | no step role or via names a page (only inside diff lines) | |
| b10 | run's files a step writes or reads | record | T | B27 "сохраняет сообщения и план"; B40 via "файл шага 2". Marginal: no file is named in B27 | `steps[].role`, `steps[].via` |
| b11 | review's items on a node | record | S | node verdict badge; panel findings | `blocks[].verdict`, `steps[].findings` |
| b12 | returns and loops | empty | | no edge returns; the loop after a finding sits only inside the diff text and `does` of B39 | |
| b13 | sessions, by step | empty | | as a11 | |
| b14 | panel: how the text calls the script | record | T | B37 panel `does`: "запускать gate ... check.mjs <dir> --against <base> --dispositions <file>" with the SKILL.md lines 112-118 | `blocks[].does` of B37 |
| b15 | panel: what the command does | record | S | B123 panel: "Ветка --against: один каталог; вызывает preserved, печатает ... код 1" | `blocks[].does` of B123 |
| b16 | panel: what it reads and writes | record | T | B123 `does` (prints lost lines, problems, summary) and Gate route nodes "читает Markdown снимка", "читает ответы на кандидата". Reads are in another route's nodes | `blocks[].does`; `routes[1].steps[].role` |
| b17 | panel: review's items on the command | record | S | B123 panel: "Fgate-ok-exit", verdict "исправить" | `steps[].findings`, `blocks[].verdict` |

### Frame (d), the part C3 touches

| # | Field | Mark | Form | Element seen | JSON field named |
|---|---|---|---|---|---|
| d1 | outside entries citing a unit's lines | empty | | no citation list, no "Цитируют" | `ground.json` has no `citations` |
| d2 | whether a cited line still exists | empty | | | |
| d3 | decisions that stand at a section | record | S | requirement table rows quote DECISIONS.md (D15 at :174) and discussion.md D-entries, with "N блоков"; shown per requirement, not per section | `requirements[].sources[].at/quote`; `blocks[].serves` |
| d4 | link graph of the pages | record | S | Details > Единицы кода > Граф: page units (SKILL.md, writing.md, research.md, reflection.md) with edges; unit graph, reviewer's `uses`, not the markdown links | `units[].uses` |

### Page A totals

| Frame | record | of which S / T | reading | empty |
|---|---|---|---|---|
| (a) 16 | 11 | 6 / 5 | 0 | 5 |
| (b) 17 | 11 | 5 / 6 | 0 | 6 |
| (d) 4 | 2 | 2 / 0 | 0 | 2 |
| Overall 37 | 24 | 13 / 11 | 0 | 13 |

## Page B (iter2/review/review.html)

### Frame (a), matrix

| # | Field | Mark | Form | Element seen | JSON field named |
|---|---|---|---|---|---|
| a1 | rows: one per route | record | S | matrix rows: Create, Change, Repair, Research, Retro (all 5), each a link to the route flow; 3 script routes sit below as route cards | `routes[].title` |
| a2 | columns: steps the routes share | record | S | 7 columns B40, B41, B50, B51, B53, B55, B56 with place and step text (blocks used by 2+ routes) | `routes[].steps[].block` (shared set), `blocks[].path/added/does` |
| a3 | cell: route takes the step | record | S | filled dot = takes; dashed circle = not on this route | `routes[].steps[].block` |
| a4 | cell: step runs on a condition | record | T | not in the cell; the flow edge label and panel "Приходит по", e.g. "ворота перечислили строку: makes it a Change: return to step 2", "выход 1: править и запускать снова"; route title "без шагов 6 и 7" | `routes[].links[].via`, `routes[].steps[].via` |
| a5 | cell: session waits for the user | record | S | cell mark "‖ действует пользователь: 3" | `routes[].steps[].actor = "user"` |
| a6 | cell: agents started | record | S | cell marks FR, DR, RR, A, E ("запускает агента") | `routes[].steps[].actor` = agent name |
| a7 | cell: a script runs | record | S | cell mark "вызывает скрипт" (>_) | `routes[].steps[].actor = "script"` |
| a8 | return or loop into a step | record | S | cell mark "сюда возвращается шаг" (back arrow) and edges in the flow | `routes[].links[]` with `to` < `from` |
| a9 | review's items on a step | record | S | cell badge with the count of findings and questions (1, 2); warn colour | `routes[].steps[].findings/questions`; `blocks[].findings/questions` |
| a10 | sessions, by route | record | S | last column "Подтверждено запуском N из M" (Create 0/26, Change 2/27, Repair 0/17 ...); amber dots "Запуск на другом коде" in the row. Counts every run, tests included, not only sessions | `routes[].steps[].confirmedBy`; `coverageStructured[]` |
| a11 | sessions, by step | record | S | cell dot colour: green "Подтверждено запуском", amber "Запуск на другом коде"; panel line "Записанная сессия Change «line 2» ... на ddd83ad" | `steps[].confirmedBy`; `coverageStructured[].kind/revision/by` |
| a12 | place of each cell's step | record | S | column head "SKILL.md +112-118" | `blocks[].path`, `blocks[].added` |
| a13 | panel: step's text | record | S | panel "Diff" with the block's lines and `does` | `blocks[].does`, lines from `review.diff` |
| a14 | panel: who waits, starts, runs | record | S | panel rows "Кто действует: Пользователь / Сессия / Агент dispositions reader / Скрипт" and "Приходит по / Ведёт дальше по" | `routes[].steps[].actor`, `routes[].links[]` |
| a15 | panel: who outside cites the lines | record | S | panel "Цитируют N": `path:line` -> `SKILL.md:116-117`, quote, "учтено" | `ground.json` `citations[].at/cites/quote/in` |
| a16 | panel: review's items | record | S | panel "Найдено или спрошено здесь": F1, F4 with kind, status | `blocks[].findings` -> `findings[]` |

### Frame (b), lanes

| # | Field | Mark | Form | Element seen | JSON field named |
|---|---|---|---|---|---|
| b1 | route's steps in order with role | record | S | Дорожки / Схема / Список: "1 B40 шаг 1: читает правила репозитория" | `routes[].steps[].block`, `.role` |
| b2 | node's block, verdict, lines | record | S | node "7 B53, Ревьюер: исправить, SKILL.md +112-118" | `blocks[].path/added/verdict` |
| b3 | lane of each node | record | S | columns Пользователь, Сессия, Агент, Скрипт; node placed by actor | `routes[].steps[].actor` (none = session) |
| b4 | user's nodes | record | S | node "3 Пользователь B49 ждёт слова на план". Only the wait/word is a user node; request, question, report are not separate nodes | `routes[].steps[].actor = "user"` |
| b5 | agent's node: start, return | record | S | node "9 dispositions reader B54 шаг 7: читает ответы", "11 auditor B75"; start by the edge in, return in the role ("отмечает holds / does not hold") | `steps[].actor`, `steps[].role`, `links[]` |
| b6 | script's node: the command | record | T | node "6 Скрипт B263 проверяет правила ... check.mjs +489-503". The command string is on the calling session node's `does` (B51, B53), not on the script node | `steps[].actor`, `blocks[].does` of B51/B53 |
| b7 | where each script result leads | record | S | edges from script nodes: "выход 1: править и запускать снова" to step 5, "выход 0", "ворота ничего не перечислили" | `routes[].links[].from/to/via` |
| b8 | session's action on a bad call | record | T | the same edges name the action: "выход 1: ответить на перечисленное и запускать снова". A bad call (exit 2, usage) is not covered | `routes[].links[].via` |
| b9 | pages a step opens | record | T | Create step 3 role "пишет по writing.md"; Research B118 via "раздел «Frame the question»". Only two steps name a page | `steps[].role`, `steps[].via` |
| b10 | run's files a step writes or reads | record | T | Create step 2 "ведёт файл сообщений"; auditor "читает сообщения, план, транскрипт, каталог прогона, дифф и `answers.md`" | `steps[].role` |
| b11 | review's items on a node | record | S | node verdict badge and "F1 F4" ids | `blocks[].verdict/findings`, `steps[].findings` |
| b12 | returns and loops | record | S | back edges drawn in the lane view; "does not hold: восстановить и снова шаг 6" | `routes[].links[]` |
| b13 | sessions, by step | record | S | node chips "Подтверждено запуском" (B263, B259), "Запуск на другом коде" (B53, B55, B75), "Прочитано" | `steps[].confirmedBy`, `coverageStructured[]` |
| b14 | panel: how the text calls the script | record | T | B53 panel `does`: "запускать ворота до выхода 0 — check.mjs <dir> --against <base> --dispositions <file>" and SKILL.md lines 112-118 | `blocks[].does` of B53 |
| b15 | panel: what the command does | record | S | B259 panel: "Режим --against: ровно один существующий каталог; preserved вызывается ... выход 2" | `blocks[].does` of B259 |
| b16 | panel: what it reads and writes | record | T | route card "Внутри скрипта: ворота от --against до итога": "читает сторону «до»: каждый Markdown снимка", "разбирает файл ответов", "печатает LOST ... и BAD". Not on the B259 panel itself | `routes[6].steps[].role` |
| b17 | panel: review's items on the command | record | S | B259 panel: F1, F4 with kind, status, title | `blocks[].findings` -> `findings[]` |

### Frame (d), the part C3 touches

| # | Field | Mark | Form | Element seen | JSON field named |
|---|---|---|---|---|---|
| d1 | outside entries citing a unit's lines | record | S | Summary accordion "Цитируют извне diff: 1 699 мест · 111 файлов" listing files with counts; panel "Цитируют" per step | `ground.json` `citations[]` (`at`, `cites`, `quote`, `in`) |
| d2 | whether a cited line still exists | record | S | accordion "за концом файла: 37"; panel "учтено" per citation | `ground.json` `citations[].beyond/lines`, `.in` |
| d3 | decisions that stand at a section | record | S | requirement rows quote DECISIONS.md:174 "D15 ..." and :178 "Stands at: no rule", D16 at :186, with block links; per requirement, not per section | `requirements[].sources[].at/quote`; `blocks[].serves` |
| d4 | link graph of the pages | record | S | Details > Единицы кода > Граф: page units with edges; unit graph from `uses`, not the markdown links | `units[].uses` |

### Page B totals

| Frame | record | of which S / T | reading | empty |
|---|---|---|---|---|
| (a) 16 | 16 | 15 / 1 | 0 | 0 |
| (b) 17 | 17 | 11 / 6 | 0 | 0 |
| (d) 4 | 4 | 4 / 0 | 0 | 0 |
| Overall 37 | 37 | 30 / 7 | 0 | 0 |

## Page A against page B

| Frame | A record / reading / empty | B record / reading / empty |
|---|---|---|
| (a) 16 | 11 / 0 / 5 | 16 / 0 / 0 |
| (b) 17 | 11 / 0 / 6 | 17 / 0 / 0 |
| (d) 4 | 2 / 0 / 2 | 4 / 0 / 0 |
| Overall 37 | 24 / 0 / 13 | 37 / 0 / 0 |

With the stricter form (S only): A 13, B 30 of 37.

Fields that changed from A to B: a2, a8, a10, a11, a15, b3, b7, b8, b9, b12, b13, d1, d2 go from empty to record; a5, a6, a7, a14, b4, b5 go from T to S. Fields at T on both pages: a4, b6, b10, b14, b16.
