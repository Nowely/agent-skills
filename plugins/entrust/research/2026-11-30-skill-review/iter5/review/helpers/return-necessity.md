# Возврат помощника направления «necessity» (rnd @ 9d2c878)

Обозначения: **ran** — показано запуском (команда, код выхода); **read** — прочитано в тексте, с цитатой; **judgment** — моё суждение. Пробы P1–P6 — в каталоге `mktemp -d` `/tmp/tmp.OgkaDnASOC`, скрипт — `check.mjs` из `wt-9d2c878`; пути `pN/...` относительны этого каталога. «Новый» / «уже записан как E…» — после сверки с `plugins/entrust/ISSUES.md` на 9d2c878.

## 1. Кандидаты в находки (по убыванию веса)

### N1. Порог «12 знаков» в шлюзе пропускает короткие строки-факты, в том числе две обязанности самого rnd — новый

- Место: `plugins/entrust/plugin/skills/rnd/scripts/check.mjs:417` (`if (was.length <= 12 || onlyLinks(line) || …) return;`), основание в комментарии `:273-274`: «Not held to it: a line of 12 characters or fewer once collapsed (a rule, a short heading)».
- Что не так: посылка порога — «короткая строка — это разделитель или короткий заголовок». Её опровергает сам навык: `SKILL.md:38` «A fact is a value, a row, a case or a condition in `<dir>`», а шлюз создан ради выпавших строк таблиц (`plugins/entrust/evals/skill-check.test.mjs:131` «both sessions that followed the page dropped rows of a table while merging two files, and nothing listed them»). Короткая строка таблицы, короткий пункт списка и строка с числом выпадают молча.
- Чем показано (ran):
  - P1: из навыка удалены `- Stop at 3.`, `- Wait 10 min.`, `| Haiku | 3 |`, `| Sonnet | 5 |`; `node check.mjs p1/inst/skills/a --against p1/run/base --dispositions p1/run/d.txt` перечислил только `LOST  SKILL.md:9: - Wait 10 min.`, exit 1. Три остальные (в свёрнутом виде 12, 7 и 8 знаков) не перечислены.
  - P6: копия rnd с удалёнными `references/reflection.md:45` «2. the plan;» (auditor читает план — это требование 18 записи) и `:110` «- its cost.» (поле гипотезы линзы); `node check.mjs p6/plugin/skills/rnd --against p6/run/base --dispositions p6/run/d.txt --installed p6/plugin` → `ok … 0 line(s) lost`, exit 0.
  - (read) обход страниц навыков репозитория `awk` по правилу `collapse`: такие строки есть и в других навыках — заголовки таблиц `codex/references/parity.md:86`, `orchestrate/SKILL.md:65` и др.
- Наименьшее исправление: пропускать строку по форме, которую называет комментарий (заголовок `#`, строка-разделитель таблицы, горизонтальная черта), а не по длине; добавить в набор случаи «короткая строка таблицы» и «короткий пункт списка» как потерянные. Цена (judgment, не измерено): больше строк в списке при правке обёрнутых абзацев (короткие «хвосты» вроде `wanted one.`), если меняется само предложение.
- Связь: решение по объёму шлюза — вопрос Q1 координатора; но это расхождение со собственным обещанием шага 6 (`SKILL.md:116` «each line of a Markdown file in `<base>` that stands nowhere in `<dir>` now»), показанное запуском, поэтому кандидат в находку.

### N2. `near` для одного навыка: соседний навык «несёт» строку без ссылки — посылка решения владельца (факт — один в `<dir>`) нарушена — E204 п. 6 записывает только текст; угол решения владельца и замена через `held` — новые

- Место: `check.mjs:384` (`const roots = (isSkill ? [root, ...near(path.dirname(root))] : near(root))`), функция `near` `:380-381`, комментарий `:272` («and inside the folders beside it that hold a SKILL.md when `dir` is a skill»).
- Посылка, которая требует `near` в ветке `isSkill`: «строка, перенесённая в соседний навык, не потеряна». Источники ей противоречат:
  - решение владельца: `plugins/entrust/research/2026-11-28-rnd-dense/messages.md:72` (п. 16) «a fact is one in `<dir>`» — владелец принял вариант C критика архитектуры, и посылка этого варианта — `returns/architecture-critic-round11.md:134` «yes: the gate already checks exactly `<dir>`» и `:126` «the gate (step 6) compares `<dir>` with `<base>` only». Код этого не делает;
  - собственное правило шлюза: `check.mjs:480` «A fact that went to another file keeps a link from the page it left» — для соседа ссылка не требуется, строка просто не перечисляется;
  - `writing.md:14` «A fact has one place; every other place links it».
- Чем показано (ran), все три с `--installed <inst>`:
  - P2: строка ушла из `a`, стоит в соседнем `skills/b`, `a` на `b` не ссылается → `ok … 0 line(s) lost`, exit 0;
  - P3: те же слова в странице `inst/shared/b.md`, не соседний навык, без ссылки → `LOST  SKILL.md:8`, exit 1;
  - P4: та же страница, `a` на неё ссылается → `ok`, exit 0; проверка формата `a` с `--installed` → 8 of 8, exit 0.
  Итог: «несёт ли» решает соседство папок, а не то, дойдёт ли до факта читатель `a`; связанный случай уже несёт `held` (`:387`) без `near`.
- Что существует только ради ветки соседей (judgment по чтению): часть `...near(path.dirname(root))`, полфразы комментария `:272`, утверждения `skill-check.test.mjs:283`/`:299` («the quote is in a sibling skill's page» → `[]`) и `:326`/`:343` («a sibling skill's page» → `[]`); причина теста `:327` говорит о свободном `notes.md`, а не о том, зачем соседу нести строку. Остаются с собственной работой: `near(root)` для `<dir>` — папки навыков (`SKILL.md:31`), фильтры `contained(dir, …/SKILL.md)` и `excluded` в `roots`.
- Наименьшее исправление: ветка `isSkill` → `[root]`; два утверждения теста перевернуть; удаление дубликата, чей владелец — соседний навык, проходит ссылкой на владельца (P4), без диспозиции.

### N3. «With no user», четвёртый пункт: названная правка без объёма разрешает Change без плана и без агентов — основание только у автора, противоречит D12 и пересказу «accepted 5» — новый

- Место: `SKILL.md:76-77` «With no scope, an instruction that names the edit to make authorizes that edit by steps 3, 4 and 6, and any other instruction authorizes reading and an answer; neither starts an agent or a session.»
- Посылки (read):
  - вторая половина («any other instruction authorizes reading and an answer») — needed: `task.md:17` «A research-only request does not authorize changing the skill.»;
  - первая половина пришла текстом PR 120 (`git show 4accfe8:…/rnd/references/plan.md:192-193` «With no scope claimed, an instruction that names an edit authorizes that edit … and no agent or session»). Владелец дал общее слово на список координатора, где это правило пересказано иначе: `research/2026-11-28-rnd-research/messages.md:32` «with no user, a child carries out a passed scope when it holds the paths of the plan and of the user's saved word; otherwise it returns its plan»; так же `research/2026-11-28-rnd-dense/requirements.md:51` (строка 23). «Otherwise it returns its plan» покрывает и «нет объёма».
  - D12 (`plugins/entrust/DECISIONS.md:148`, Rejected: «the auditor on a Change only when sessions were marked or the user asked») — а этот пункт даёт Change без auditor, без fresh reader и без dispositions reader; на этом пути дыру `retired` (E206, находка координатора retired-self) никто не читает.
- Что теряется без первой половины: одна лишняя ходка — ребёнок возвращает план, родитель получает слово. Цена с ней: Change без рефлексии и без чтения диспозиций.
- Владельцу вопросом: оставить ли разрешение правки без объёма (и тогда записать исключение из D12) или по «accepted 5» возвращать план.

### N4. Хвост шага 6 из #128: «attributable decision must name the exact fact» сужает принятый владельцем путь, а сверка экспорта уже принадлежит review — дополнение к export-terms/Q2, новый

- Место: `SKILL.md:118-120`.
- (read) `SKILL.md:118-119` «An attributable decision must name the exact fact retired» — основание только у автора #128 (требование 38). Владелец же снимал строки общим словом, не называющим факт: `research/2026-11-28-rnd-dense/messages.md:15` (п. 7) «lines of the old `rnd` may be retired by the rewrite unless …» и `:31-32` (п. 11) «the 22 old lines … are re-answered as retired, under the standing word». По нынешнему тексту такое «постоянное слово» строку не снимает (пункт списка уходящего по-прежнему снимает, `SKILL.md:117-118`). Сужение принятого пути без слова владельца — вопрос.
- (read) `SKILL.md:119-120` «verify its integrity against its matching source record first» — правило уже есть у владельца формата: `plugins/entrust/plugin/skills/review/references/report-data.md:461-464` «only when its `record_sha256` is the sha256 of that `review.json`; otherwise ask for the matching pair … On a digest mismatch stop before mapping any response». Значит, вариант «link» вопроса Q2 имеет точную цель; rnd уже ссылается на соседние навыки (`SKILL.md:52`), так что связь допустима правилом 12 с `--installed`.
- «a synthetic actor's output is not the owner's authorization» — термин нигде не определён (подтверждаю export-terms: `grep` по всем `plugins/entrust/plugin/skills/**/*.md` вне rnd не находит «answer bundle», «synthetic actor», «attributable», «source record»).

### N5. `makeSkill` в `preserved` служит пути, который не называет ни одна страница — новый, низкий вес

- Место: `check.mjs:371` (`{ installed, makeSkill = skillAt }`), `:387` (`held(makeSkill(dir, { installed }), excluded)`), `:467` (`main` передаёт `makeSkill`).
- (read) В шлюз `claudeSkillAt` попадает только при запуске адаптера с `--against`. Шаг 6 называет общий скрипт (`SKILL.md:114`), адаптер назван только для проверки формата (`claude/references/external.md:89` «After each edit, run `node "<skill-dir>/../claude/scripts/check-skill.mjs" <target-skill-directory>`»); `grep` по Markdown вне `research/` не находит адаптера с `--against`. Закреплено одним утверждением теста: `skill-check.test.mjs:467-468` (`hostBefore`). С `--installed <plugin-root>`, которого требует `SKILL.md:109`, результат тот же.
- Вердикт: `unknown` → идея/вопрос: убрать параметр, передачу на `:467` и утверждение `hostBefore`, или назвать запуск адаптера с `--against` на странице адаптера. `check`, `makeSkill`, `describe` в самом `main` — needed: `claude/scripts/check-skill.mjs:95`.

### N6. Строка о языке (`SKILL.md:81-82`) — уточнение Q5, низкий вес

- (read) Слов владельца нет: `research/2026-11-28-rnd-dense/requirements.md:111` «no message of the sources above states it»; строка пришла из первого rnd (`git log -S` → 4595405) и вернулась по списку пробелов координатора (`research/2026-11-28-rnd-dense/ar1/statements.md:10` «the language rule is absent»). В `AGENTS.md` и `plugins/entrust/AGENTS.md` правила о языке нет.
- (judgment) Первая половина («Write to the user in the language of their messages») — то, что модель делает без подсказки: её опровергает собственное правило rnd `writing.md:12` «Trust the model: leave out what it does unprompted» и решение владельца D1. Вторая половина (файлы — на языке соседних навыков) работу имеет: пользователь пишет по-русски в репозитории с английскими навыками. Владельцу: оставить вторую половину, первую снять.

### N7. Отказ «the quote is too short to find» (`check.mjs:405`) — основание не названо; частично E200

- (ran) P5: в `messages.md` пользователь написал только «Drop that.»; `retired | SKILL.md:8 | messages.md:1 | Drop that.` → `BAD … the quote is too short to find`, exit 1. Подлинное короткое слово пользователя строку не снимает; обойти можно только цитатой с окружающим текстом в окне пяти строк.
- Вердикт `unknown`: ни источник, ни случай набора порог не держат (E200: «"the quote is too short to find" (`:405`) have no case»). Вопрос или идея, не находка.

## 2. Поправки к записи координатора

1. **Требование 18 и Q3.** Строку 30 («a fresh agent checks the plan and the delivery against the user's messages») выполняет auditor на всех маршрутах, кроме Repair, и на Research тоже: он читает «1. the user's messages; 2. the plan; … 4. the run directory and the diff» (`reflection.md:44-47`), а первые две таблицы отмечают «each instruction, question and idea of the user» и «each part of the plan» (`reflection.md:56-58`). Статус — «выполнено, прочитано»; Q3 сужается до одного: значит ли «checks the plan» проверку до работы.
2. **Требование 20 — «part», а не «выполнено».** Строка 33 требует вопросов о том, как «its past experience and its present state shape its reading». Нынешнее состояние спрашивает вопрос 7 (`reflection.md:37-38`); о прошлом опыте не спрашивает ни один из семи (`reflection.md:29-38`). Набор семи вопросов сам по себе опирается на D3 и на `returns/architecture-critic-round11.md:62` «the choice of seven questions from twenty-two rested on scorecards».
3. **B4 и Q1: «Facts» — не только основа шлюза.** У B4.1 есть слово владельца: `rnd-dense/messages.md:72` «a fact is one in `<dir>`». B4.2 и B4.3 согласны с корневым D4 (`discussion.md:45` «asks the owner only for a value, …»), а таблица критика, принятая п. 16, держит правило значения прогоном: `returns/architecture-critic-round11.md:136` «removes the one line e117 shows carrying the result». Эти правила ограничивают любую правку значения, со шлюзом или без него. Предлагаю разделить Q1 на «Facts» (поддержанное «оставить») и «шлюз» (шаги 6–7, `--against`, dispositions reader).
4. **Q1, рекомендация keep-wide** переворачивает посылку п. 16 (см. N2). А последствие keep-narrow («удаление дубликата … начнёт требовать диспозиции») преувеличено: дубликат, вместо которого стоит ссылка на владельца, проходит через `held` без диспозиции (P4).
5. **gate-scope-text:** «Поведение скрипта намеренное и покрыто тестом» — тест `skill-check.test.mjs:326-327` закрепляет сосед-исключение, но его причина говорит только о свободном `notes.md`; нужды для соседа нигде не названо.
6. **Требование 36:** владелец пользуется словарём шлюза, но шлюза не требует: «retired» в п. 7, dispositions reader в п. 11, «retiring it under the standing word» в D3 Rejected (`DECISIONS.md:37-45`), посылка «the gate already checks exactly `<dir>`» в п. 16. Основание из прогона есть только в изложении автора: причина теста `skill-check.test.mjs:131`; сами сессии я не проверял. Статус «существующее поведение, на которое опирались» верен.
7. **M1 «Уже доступно» — дополнить.** `git diff --color-moved` метит дословно перенесённые строки, но привязан к git, а шлюз нейтрален к системе версий по `AGENTS.md:35`; тест `skill-check.test.mjs:277` «a revision is not a directory snapshot» / «the shared checker accepts portable snapshots». Сравнение обязанностей в навыке review (`review/references/skill.md:55`, «Rewrites and revisions») делает ту же работу читателями, но его запускает пользователь, внутри прогона rnd его нет.
8. **M2 «Уже доступно» — дополнить:** правило целостности экспорта у review, `report-data.md:461-464` (см. N4).
9. **M4, цена:** «два агента … на каждом маршруте, кроме Repair» неверно для Research. Строка request reader — «Create; Change; a retro» (`SKILL.md:62`), так что на Research шаг 8 даёт один агент (auditor) и `answers.md`.
10. **M5, основание — дополнить словами владельца:** `rnd-dense/messages.md:62` (п. 15: «a lens is offered when its condition holds or can come to hold, and one whose scorecard rows show nothing taken in two runs is left out»; время from zero и prior art; условие prior art), `:73` (п. 17: prior art на новом навыке не идёт; combinations — на шаге 8 после auditor), `:81` (п. 19: critic of direction полезен, звать чаще), D3, D9, D17. Правило «двух последних запусков» — принятое владельцем, не авторское.
11. **B6 («With no user»):** обслуживает также `requirements.md:51-52` (строки 23, 24; «accepted 5, 6»). Пункты 1–3 — оставить. Пункт 4 — вопрос (N3), а не «Оставить».
12. **B7/Q5:** см. N6, половины разной судьбы.
13. **B61 (`when_to_use`):** строгое чтение нужно правилу 2 адаптера (`check-skill.mjs:45-52`). Без `when_to_use` в `READ` ветка `check.mjs:83-85` взяла бы у свёрнутого значения сырое `>-`, и правило 2 насчитало бы 2 знака (read). Место знания — идея координатора; само поведение — needed.
14. **B78:** `makeSkill` доходит и до `preserved` (`:467`), на пути без страницы (N5).
15. **B76/`refused`, по ветвям:**
    - `:398-399` — contradicted, `:400` отклоняет то же (`files` уже без `apart`, `:382-388`): уже E198;
    - `:400` — needed (`skill-check.test.mjs:283`);
    - `:404` — needed: без него `stands(null, …)` упал бы на месте `retired`, которого нет; случая нет, E200;
    - `:405` — unknown (N7);
    - `:406` — needed (`skill-check.test.mjs:164`, `:169`);
    - `:407` — needed: свою работу делает только для строки, чьи длинные слова все в кодовых спанах — там `parts` (`:309`) пуст и `:423-426` ничего не проверяет. Для одной строки `moved` с другими словами строку и так поймает `parts`, поэтому мутант без `:407` проходит набор: E200;
    - `:408` — needed (`skill-check.test.mjs:181`), но недостаточен: E206.
16. **B76, прочее:** `apart` — needed (причина теста `skill-check.test.mjs:266` о реальном прогоне); `held`/shared — needed (P4, тест «linked installed shared pages carry lines»); `respelt` — needed маршрутом Repair (причина теста `skill-check.test.mjs:144` «the route for a typo or a link runs this list»); `onlyLinks` — unknown, низкий вес: защищает оглавления от шума, случая нет (E200).

## 3. Вопросы владельцу и наводки

- **В1 (N1):** шлюз пропускает строки ≤12 знаков. Считать ли короткую строку таблицы и короткий пункт фактом, то есть пропускать по форме, а не по длине?
- **В2 (N2, к Q1):** сузить «файлы сейчас» до `<dir>` и связанных страниц, как обещает посылка п. 16, или изменить п. 16 и текст шага 6?
- **В3 (N3):** правка без объёма у ребёнка — разрешить (исключение из D12) или возвращать план (accepted 5)?
- **В4 (N4):** снимает ли «постоянное слово» владельца строку после #128 и кто владеет правилом сверки экспорта (ссылка на `review/references/report-data.md:461-464`)?
- **В5 (наводка, Agents):** модели двух строк таблицы расходятся со словом владельца. В `real-use/messages.md:23` (п. 9) владелец сказал: «the privacy reader is better on Sonnet, and the evaluator better on Opus». В таблице privacy reader — «strongest» (Fable, `claude/references/models.md:9`), evaluator — «ordinary» (Sonnet, `:11`); уровня «strong» (Opus) правило моделей rnd (`SKILL.md:50-53`) не знает. Вопрос открыт в самих записях: `real-use/messages.md:33` «was not answered», `:46` `- [ ]`. На Sonnet privacy reader остановили защитные механизмы модели (`:48`). В ISSUES не записано.
- **Наводка (Q4):** на Research строки `scorecard.md` попадают в запись, только если её определение (`reflection.md:146`, «the skill this run makes or changes») покрывает Research. Иначе у них один читатель — отчёт, и правило «двух последних запусков» (п. 15) их не видит.
- **Наводка, вне rnd:** в `plugins/entrust/ISSUES.md` номер E198 занят дважды (`:10` и `:228`).
- **Не доведено:** сколько лишних строк даст пропуск по форме на реальных правках — не мерил (нужен мутант, вне разрешённых запусков). Сессии, на которые ссылается причина теста `:131`, не открывал.

## 4. Что запускал, что взял, что осмотрел

- **Запуски** в `wt-9d2c878`, `git status --porcelain` пуст до и после:
  - `node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --installed plugins/entrust/plugin` → 8 of 8, exit 0;
  - `node scripts/skills.test.mjs` → 12 of 12, exit 0;
  - `node plugins/entrust/evals/skill-check.test.mjs` → all 24 passed, exit 0.
- **Пробы** (`check.mjs` из worktree, фикстуры в `/tmp/tmp.OgkaDnASOC`):
  - P1 — exit 1, перечислена одна строка из четырёх;
  - P2 — exit 0;
  - P3 — exit 1;
  - P4 — exit 0, формат 8 of 8, exit 0;
  - P5 — exit 1;
  - P6 — exit 0.
- **Вне списка:** один `node -e`, считавший копию регулярного выражения `collapse` (`check.mjs:304`) на пяти строках без чтения файлов; `awk` по страницам навыков (только чтение). Git — только на чтение: `log -S`, `show 4accfe8`, `show 4595405`, `show a06e7ee`, `show d69d84d`.
- **Взято у координатора без перепроверки:**
  - `logs/probe.txt` (retired-self, ok при exit 1, плохие вызовы);
  - `logs/suites.txt`: rnd без `--installed` падает на правиле 12; я запускал только с `--installed`;
  - свидетельства уровня 3 в записях E198–E207, которые ссылаются на прежнее ревью (по брифу его не читал).
- **Прочитал целиком:**
  - пять файлов rnd;
  - `scripts/skills.test.mjs`, `claude/scripts/check-skill.mjs`, `plugins/entrust/evals/skill-check.test.mjs`;
  - записи rnd в `ISSUES.md`;
  - `research/2026-11-28-rnd-dense/requirements.md`, четыре файла `messages.md` (rnd-research, rnd-dense, session-retro, real-use);
  - D3, D11, D12, D16 `plugins/entrust/DECISIONS.md`.
- **Прочитал частично:**
  - `returns/architecture-critic-round11.md:55-150` (источник п. 16) и `ar1/statements.md:1-25` (источник строки 53);
  - `review/references/report-data.md:414-500`, `claude/references/external.md:87-91`, `claude/references/models.md:1-16`;
  - описания всех 82 блоков карты, требования, механизмы, находки, вопросы.
- **Не дошёл:**
  - не проверил по отдельности все 351 смысл;
  - не читал другие возвраты критиков из `rnd-dense/returns/`;
  - сессий по навыку не запускал: всё о поведении агента — read.
