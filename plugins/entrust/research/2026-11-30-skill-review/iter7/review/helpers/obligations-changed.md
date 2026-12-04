# Строки таблицы судеб, чья судьба не «preserved» (извлечено скриптом из draft/review.json, skillComparison)

Всего строк: 131 + 128 + 33 + 164 + 85 + 7; остальные — «preserved» сверкой строк скриптом (строки, которые утверждают смысл, стоят на 7a7c9d9 дословно).

## Маршрут 1: Create: новый навык или переписывание целиком

- **preserved** — Дать ему только пути `<base>`, `<dir>`, `<file>` и сообщений пользователя.
  - причина: Четыре пути те же; скобка после них ушла (см. следующую строку).
  - до (9d2c878): SKILL.md:121 «7. **Have the dispositions read** when the dispositions reader's row holds. Start it and give it only the paths of» | SKILL.md:122 «   `<base>`, `<dir>`, `<file>` and the user's messages (with the verified source record and exported answers when used).»
  - после (7a7c9d9): SKILL.md:125-126 «7. **Have the dispositions read** when the dispositions reader's row holds. Start it and give it only the paths of ⏎    `<base>`, `<dir>`, `<file>` and the user's messages.»

- **lost** — Когда использованы экспортированные ответы, дать также проверенную исходную запись и эти ответы.
  - причина: Скобка шага 7 «(with the verified source record and exported answers when used)» снята диспозицией `retired` первого Change по ответу на вопрос 2; владелец подтвердил снятие (change-2.md:15). Теперь dispositions reader получает только четыре пути; искал в шаге 7 и в строке агента: о записи и экспорте там ничего нет.
  - до (9d2c878): SKILL.md:122 «   `<base>`, `<dir>`, `<file>` and the user's messages (with the verified source record and exported answers when used).»
  - искал: plugins/entrust/plugin/skills/rnd/SKILL.md:125-130; plugins/entrust/plugin/skills/rnd/SKILL.md:58

- **changed** — Каждое `missing`, `part`, `left open`, `lost`, `differs` и `does not hold` идёт в отчёт так, как его написал auditor.
  - причина: Добавлено исключение: отметка по вопросу, уже решённому пользователем, в отчёт не идёт, а остаётся в возврате агента (612a802).
  - до (9d2c878): reflection.md:75 «- Every `missing`, `part`, `left open`, `lost`, `differs` and `does not hold` goes into the report as the auditor» | reflection.md:76 «  wrote it.»
  - после (7a7c9d9): reflection.md:79-80 «- Every `missing`, `part`, `left open`, `lost`, `differs` and `does not hold` goes into the report as the auditor ⏎   wrote it, except as the first bullet says.» | reflection.md:72-75 «- Wherever this page or [the steps](../SKILL.md#take-the-steps) send a mark to the user or into the report, a mark on ⏎   a matter the user already decided by an attributable decision stays in its agent's return instead, and the report ⏎   names that file. Only one that brings a fact the user did not have when deciding goes to them, with what that fact ⏎   could change.»

## Маршрут 2: Change: изменение инструкции или поведения скрипта

- **preserved** — Дать ему только пути `<base>`, `<dir>`, `<file>` и сообщений пользователя.
  - причина: Четыре пути те же; скобка после них ушла (см. следующую строку).
  - до (9d2c878): SKILL.md:121 «7. **Have the dispositions read** when the dispositions reader's row holds. Start it and give it only the paths of» | SKILL.md:122 «   `<base>`, `<dir>`, `<file>` and the user's messages (with the verified source record and exported answers when used).»
  - после (7a7c9d9): SKILL.md:125-126 «7. **Have the dispositions read** when the dispositions reader's row holds. Start it and give it only the paths of ⏎    `<base>`, `<dir>`, `<file>` and the user's messages.»

- **lost** — Когда использованы экспортированные ответы, дать также проверенную исходную запись и эти ответы.
  - причина: Скобка шага 7 «(with the verified source record and exported answers when used)» снята диспозицией `retired` первого Change по ответу на вопрос 2; владелец подтвердил снятие (change-2.md:15). Теперь dispositions reader получает только четыре пути; искал в шаге 7 и в строке агента: о записи и экспорте там ничего нет.
  - до (9d2c878): SKILL.md:122 «   `<base>`, `<dir>`, `<file>` and the user's messages (with the verified source record and exported answers when used).»
  - искал: plugins/entrust/plugin/skills/rnd/SKILL.md:125-130; plugins/entrust/plugin/skills/rnd/SKILL.md:58

- **changed** — Каждое `missing`, `part`, `left open`, `lost`, `differs` и `does not hold` идёт в отчёт так, как его написал auditor.
  - причина: Добавлено исключение: отметка по вопросу, уже решённому пользователем, в отчёт не идёт, а остаётся в возврате агента (612a802).
  - до (9d2c878): reflection.md:75 «- Every `missing`, `part`, `left open`, `lost`, `differs` and `does not hold` goes into the report as the auditor» | reflection.md:76 «  wrote it.»
  - после (7a7c9d9): reflection.md:79-80 «- Every `missing`, `part`, `left open`, `lost`, `differs` and `does not hold` goes into the report as the auditor ⏎   wrote it, except as the first bullet says.» | reflection.md:72-75 «- Wherever this page or [the steps](../SKILL.md#take-the-steps) send a mark to the user or into the report, a mark on ⏎   a matter the user already decided by an attributable decision stays in its agent's return instead, and the report ⏎   names that file. Only one that brings a fact the user did not have when deciding goes to them, with what that fact ⏎   could change.»

- **changed** — Версия в метаданных — 0.55.1.
  - причина: Значение версии сменилось с 0.55.1 на 0.57.0 коммитом релиза 162e621.
  - до (9d2c878): SKILL.md:9 «metadata:» | SKILL.md:10 «  version: "0.55.1"»
  - после (7a7c9d9): SKILL.md:9-10 «metadata: ⏎   version: "0.57.0"»

- **preserved** — Модель, названная пользователем, заменяет любую из двух.
  - причина: Предложение то же; на его строку дописано новое предложение об orchestrate.
  - до (9d2c878): SKILL.md:52 «  tier ([Claude](../claude/references/models.md), [Codex](../codex/references/models.md)). A model the user names» | SKILL.md:53 «  replaces either.»
  - после (7a7c9d9): SKILL.md:52-53 «  tier ([Claude](../claude/references/models.md), [Codex](../codex/references/models.md)). A model the user names ⏎   replaces either. When orchestrate is loaded too, this table rules its own rows and orchestrate's defaults the other roles.»

- **changed** — privacy reader: запуск default, сильнейшая модель, бриф — reflection.md «The record».
  - причина: Модель privacy reader сменилась с сильнейшей на обычную: ответ владельца на вопрос 7, подтверждённый во втором диалоге (пункт 39; решение D29). Прежнее значение снято диспозицией `retired`.
  - до (9d2c878): SKILL.md:63 «| privacy reader | a file of the run directory, or a passage attributed to the user, is to enter the repository or leave the machine | default | strongest | [reflection.md](references/reflection.md#the-record) |»
  - после (7a7c9d9): SKILL.md:63 «| privacy reader | a file of the run directory, or a passage attributed to the user, is to enter the repository or leave the machine | default | ordinary | [reflection.md](references/reflection.md#the-record) |»

- **changed** — По каждой отметке агента действуют, как говорит его бриф, или выносят её пользователю; суждение сессии не отменяет ни одной.
  - причина: «Вынести пользователю» теперь ограничено правилом reflection.md о решённых вопросах (612a802); запрет суждению сессии отменять отметки остался.
  - до (9d2c878): SKILL.md:66 «- Act on each mark as its brief says, or put it to the user; your judgement overrides none.»
  - после (7a7c9d9): SKILL.md:67-68 «- Act on each mark as its brief says, or put it to the user as ⏎   [reflection.md](references/reflection.md#what-a-mark-makes-you-do) allows; your judgement overrides none.»

- **preserved** — Без объёма ни та, ни другая инструкция не запускает агента или сессию.
  - причина: Предложение то же; на его строку дописано новое о списке шлюза (вопрос 3).
  - до (9d2c878): SKILL.md:77 «  instruction authorizes reading and an answer; neither starts an agent or a session.»
  - после (7a7c9d9): SKILL.md:78-79 «- With no scope, an instruction that names the edit to make authorizes that edit by steps 3, 4 and 6, and any other ⏎   instruction authorizes reading and an answer; neither starts an agent or a session. Each line the gate lists then»

- **preserved** — Атрибутируемое решение должно называть точный снятый факт.
  - причина: Предложение то же, перенесено по строкам.
  - до (9d2c878): SKILL.md:118 «   saved list of what goes that names the line's section or page. An attributable decision must name the exact fact» | SKILL.md:119 «   retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its»
  - после (7a7c9d9): SKILL.md:121-122 «   saved list of what goes that names the line's section or page. An attributable decision must name the exact fact ⏎    retired; preserve the other duties on that line. The script takes a `retired` as the answer to the whole line; the»

- **preserved** — Остальные обязанности на этой строке сохраняются.
  - причина: Предложение то же; за ним теперь стоит, кто проверяет остальные обязанности (вопрос 8).
  - до (9d2c878): SKILL.md:119 «   retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its»
  - после (7a7c9d9): SKILL.md:122 «   retired; preserve the other duties on that line. The script takes a `retired` as the answer to the whole line; the»

- **changed** — Когда решение приходит из экспортированного набора ответов, сначала проверить его целостность по соответствующей исходной записи.
  - причина: Сверка осталась, но сузилась и ушла по ссылке: «decision from an exported answer bundle … matching source record» стало «an answer from a review's export … checking it against its record», а само правило читается на странице формата ревью (ответ на вопрос 2, link).
  - до (9d2c878): SKILL.md:119 «   retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its» | SKILL.md:120 «   integrity against its matching source record first; a synthetic actor's output is not the owner's authorization.»
  - после (7a7c9d9): SKILL.md:123-124 «   dispositions reader checks its other duties. Take an answer from a review's export only after ⏎    [checking it against its record](../review/references/report-data.md#the-next-revision).» | report-data.md:556 «only when its `record_sha256` is the sha256 of that `review.json`; otherwise ask for the matching pair. A key the»

- **lost** — Вывод синтетического актора не является разрешением владельца.
  - причина: Предложение «a synthetic actor's output is not the owner's authorization» снято диспозицией `retired` первого Change по ответу владельца на вопрос 2 (link); спрошенный о нём отдельно, владелец возвращать его не стал (change-2.md:15). Искал в шаге 6, в разделе об отметках и в разделе страницы формата ревью, на который теперь ведёт ссылка: слова о синтетическом акторе нет ни там, ни где-либо в навыке (`grep -rn synthetic` по rnd и report-data.md пуст).
  - до (9d2c878): SKILL.md:120 «   integrity against its matching source record first; a synthetic actor's output is not the owner's authorization.»
  - искал: plugins/entrust/plugin/skills/rnd/SKILL.md:119-124; plugins/entrust/plugin/skills/rnd/references/reflection.md:72-75; plugins/entrust/plugin/skills/review/references/report-data.md:556

- **changed** — Находка читателя переформулирует, переносит или убирает строку.
  - причина: Находка читателя больше не убирает строку сама: «removes one only as Facts allows» (612a802). Раздел, на который ведёт ссылка, правила о снятии не содержит — находка facts-link.
  - до (9d2c878): writing.md:9 «- A reader's finding rewords, moves or removes a line. It adds one only with the run that showed the failure or the»
  - после (7a7c9d9): writing.md:9 «- A reader's finding rewords or moves a line, and removes one only as [Facts](../SKILL.md#facts) allows. It adds one»

## Маршрут 3: Repair: названная правка без изменения инструкций

## Маршрут 4: Research: вопрос о навыке без изменения файлов

- **changed** — Каждое `missing`, `part`, `left open`, `lost`, `differs` и `does not hold` идёт в отчёт так, как его написал auditor.
  - причина: Добавлено исключение: отметка по вопросу, уже решённому пользователем, в отчёт не идёт, а остаётся в возврате агента (612a802).
  - до (9d2c878): reflection.md:75 «- Every `missing`, `part`, `left open`, `lost`, `differs` and `does not hold` goes into the report as the auditor» | reflection.md:76 «  wrote it.»
  - после (7a7c9d9): reflection.md:79-80 «- Every `missing`, `part`, `left open`, `lost`, `differs` and `does not hold` goes into the report as the auditor ⏎   wrote it, except as the first bullet says.» | reflection.md:72-75 «- Wherever this page or [the steps](../SKILL.md#take-the-steps) send a mark to the user or into the report, a mark on ⏎   a matter the user already decided by an attributable decision stays in its agent's return instead, and the report ⏎   names that file. Only one that brings a fact the user did not have when deciding goes to them, with what that fact ⏎   could change.»

- **changed** — Research не меняет ни одного файла.
  - причина: Значение «changes no file» стало «changes no file of the skill»: ответ владельца на вопрос 5 прошлого ревью (экспорт, q5). Прежний факт снят диспозицией `retired` первого Change.
  - до (9d2c878): SKILL.md:21 «| Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1, 2, the work by [the research method](references/research.md), 8, 9 |»
  - после (7a7c9d9): SKILL.md:21 «| Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file of the skill | 1, 2, the work by [the research method](references/research.md), 8, 9 |»

- **changed** — evaluator и confirmer: запуск default, обычная модель, бриф — research.md «Assess».
  - причина: Модель evaluator и confirmer сменилась с обычной на сильнейшую: ответ владельца на вопрос 7 (экспорт, q7; решение D29). Прежнее значение снято диспозицией `retired`.
  - до (9d2c878): SKILL.md:60 «| evaluator, then confirmer | the work runs sessions whose outcomes are marked | default | ordinary | [research.md](references/research.md#assess) |»
  - после (7a7c9d9): SKILL.md:60 «| evaluator, then confirmer | the work runs sessions whose outcomes are marked | default | strongest | [research.md](references/research.md#assess) |»

- **changed** — Запись навыка — там, где правила репозитория хранят исследование навыка, который этот прогон создаёт или меняет; в ретро — навыка, который то использование создало или изменило, в репозитории, названном пользователем.
  - причина: Определение записи теперь покрывает и Research: «on Research the skill it studies» (ответ на вопрос 5).
  - до (9d2c878): reflection.md:146 «The skill's record is where the repository's rules keep the research of the skill this run makes or changes, on a» | reflection.md:147 «retro the skill that use made or changed in the repository the user names; `sources.md` and `scorecard.md` enter it»
  - после (7a7c9d9): reflection.md:150-151 «The skill's record is where the repository's rules keep the research of the skill this run makes or changes, on ⏎ Research the skill it studies, on a retro the skill that use made or changed in the repository the user names;»

## Маршрут 5: Retro: ретро использования rnd

- **changed** — Каждое `part` и `not met` от request reader идёт в отчёт так, как он его написал, сначала те, что на инструкции, которую auditor пометил `covered`.
  - причина: К `part` и `not met` добавлено `unknown`: в отчёт ретро идут три отметки request reader, как в шаге 8 (ответ на вопрос 11, three). Прежнее значение «две отметки» снято диспозицией `retired`.
  - до (9d2c878): reflection.md:138 «4. Every `part` and `not met` of the request reader goes into the report as it wrote it, first those on an» | reflection.md:139 «   instruction the auditor marks `covered`. Then add a row for each agent to [the scorecard](#the-scorecard); there»
  - после (7a7c9d9): reflection.md:142-143 «4. Every `part`, `not met` and `unknown` of the request reader goes into the report as it wrote it, first those on an ⏎    instruction the auditor marks `covered`. Then add a row for each agent to [the scorecard](#the-scorecard); there»

## Маршрут 6: Вызов check.mjs: проверка формата или шлюз
