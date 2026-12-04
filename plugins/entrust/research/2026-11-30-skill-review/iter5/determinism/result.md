# Result of the determinism measurement (review v3's meanings of rnd at 9d2c878)

Made by `match.mjs count`; the judge's marks are in judge/marks.txt. One pair of readers, two files, n = 1 a file.

## Outcome

Row 2: the same meanings, cut differently.

Within 0.03 of a threshold: strict A→B = 0.689 (threshold 0.7). The stricter row applies: such a number is read as below its threshold.

## SKILL.md

| | strict (>= one `same`) | lenient (>= one `same` or `part`) |
|---|---|---|
| A→B (matched units of A / 119) | 82 / 119 = 0.689 | 118 / 119 = 0.992 |
| B→A (matched units of B / 157) | 82 / 157 = 0.522 | 157 / 157 = 1.000 |

|A| = 119, |B| = 157, |A|/|B| = 0.758 (a pass that sums a paragraph up in one unit meets lenient agreement and shows in this ratio).

Judge-free: of the 108 lines a meaning must cover, A and B have the same number of units on 73 (0.676). It has no threshold and decides nothing.

B's units invalid after one return: 0 of 157
Lines B still leaves uncovered after one return: 0

### Unmatched units of A (no `same` or `part` pair)
- B6.1 (plugins/entrust/plugin/skills/rnd/SKILL.md:70): Раздел действует, когда сессию запустил родительский агент и ни один пользователь ответить не может.

### Unmatched units of B (what the record's reader did not list), published whatever the row
- none

### Matched leniently only (a `part` pair, no `same`)
A:
- B1.2 (plugins/entrust/plugin/skills/rnd/SKILL.md:3, plugins/entrust/plugin/skills/rnd/SKILL.md:4, plugins/entrust/plugin/skills/rnd/SKILL.md:5): Навык создаёт навык для агента или меняет его: SKILL.md, описание, references и скрипты, в том числе из рабочего процесса или сессии и при починке после отзыва или неудачного прогона.
- B1.3 (plugins/entrust/plugin/skills/rnd/SKILL.md:5, plugins/entrust/plugin/skills/rnd/SKILL.md:6): Навык также исследует навыки: работает ли навык, отвечает ли требованиям, лучше ли другого и почему он не сработал.
- B1.4 (plugins/entrust/plugin/skills/rnd/SKILL.md:6, plugins/entrust/plugin/skills/rnd/SKILL.md:7, plugins/entrust/plugin/skills/rnd/SKILL.md:8): Навык не для ревью кода, пул-реквеста или изменения текста навыка, не для объяснения работы навыка, не для запуска готовых эвалов без вопроса, не для сбора отзывов из сессий и не для улучшения текста для людей.
- B2.2 (plugins/entrust/plugin/skills/rnd/SKILL.md:18): Create проходит все шаги при переписывании, а для нового навыка — все, кроме 6 и 7.
- B2.11 (plugins/entrust/plugin/skills/rnd/SKILL.md:22): Retro: ретро использования rnd; не правит ни одного навыка.
- B4.3 (plugins/entrust/plugin/skills/rnd/SKILL.md:41): Два расходящихся места, в любых файлах, — вопрос пользователю, а не слияние.
- B4.4 (plugins/entrust/plugin/skills/rnd/SKILL.md:42): Выбор, оставленный пользователем сессии, сохраняет оба расходящихся значения на местах и не убирает ни одного факта.
- B5.2 (plugins/entrust/plugin/skills/rnd/SKILL.md:46): Агент получает пути без пересказа и никогда — ожидаемый ответ.
- B5.3 (plugins/entrust/plugin/skills/rnd/SKILL.md:48): `default`: план называет агента частью работы, с условием и моделью, и запускает его слово на план.
- B5.4 (plugins/entrust/plugin/skills/rnd/SKILL.md:48, plugins/entrust/plugin/skills/rnd/SKILL.md:49): `offer`: план называет агента вариантом, с тем, что он мог бы показать, и запускает его «да» пользователя.
- B5.5 (plugins/entrust/plugin/skills/rnd/SKILL.md:50, plugins/entrust/plugin/skills/rnd/SKILL.md:51): Чем весомее решение, тем сильнее модель: фиксированный вопрос по файлам — обычная модель хоста (дешёвый уровень).
- B5.6 (plugins/entrust/plugin/skills/rnd/SKILL.md:51, plugins/entrust/plugin/skills/rnd/SKILL.md:52): Чтение целого текста или дизайна, или того, что будет опубликовано, — самая сильная модель хоста; уровни названы на страницах моделей Claude и Codex.
- B5.9 (plugins/entrust/plugin/skills/rnd/SKILL.md:57): fresh reader: запуск default, сильнейшая модель, бриф — writing.md «The fresh reader».
- B5.11 (plugins/entrust/plugin/skills/rnd/SKILL.md:58): dispositions reader: запуск default, обычная модель, бриф — шаг 7.
- B5.13 (plugins/entrust/plugin/skills/rnd/SKILL.md:59): critic of the rule: запуск default, сильнейшая модель, бриф — research.md «Record before the measured runs».
- B5.15 (plugins/entrust/plugin/skills/rnd/SKILL.md:60): evaluator и confirmer: запуск default, обычная модель, бриф — research.md «Assess».
- B5.17 (plugins/entrust/plugin/skills/rnd/SKILL.md:61): auditor: запуск default, обычная модель, бриф — reflection.md «The auditor».
- B5.19 (plugins/entrust/plugin/skills/rnd/SKILL.md:62): request reader: запуск default, сильнейшая модель, бриф — reflection.md «The request reader».
- B5.21 (plugins/entrust/plugin/skills/rnd/SKILL.md:63): privacy reader: запуск default, сильнейшая модель, бриф — reflection.md «The record».
- B5.23 (plugins/entrust/plugin/skills/rnd/SKILL.md:64): Линза: запуск offer, сильнейшая модель, бриф — reflection.md «Lenses».
- B5.24 (plugins/entrust/plugin/skills/rnd/SKILL.md:66): По каждой отметке агента действуют, как говорит его бриф, или выносят её пользователю; суждение сессии не отменяет ни одной.
- B6.4 (plugins/entrust/plugin/skills/rnd/SKILL.md:73, plugins/entrust/plugin/skills/rnd/SKILL.md:74): Объём — слово пользователя только вместе с путями этого плана и сохранённого слова пользователя о нём: прочитать оба и сделать, что они показывают, не спрашивая снова.
- B6.5 (plugins/entrust/plugin/skills/rnd/SKILL.md:75): Объём без обоих путей — не слово: вернуть свой план с вопросами и остановиться.
- B9.3 (plugins/entrust/plugin/skills/rnd/SKILL.md:87, plugins/entrust/plugin/skills/rnd/SKILL.md:88): Отмечать каждую часть плана и каждую такую строку выполненной; убирать строку только по словам пользователя.
- B9.4 (plugins/entrust/plugin/skills/rnd/SKILL.md:88, plugins/entrust/plugin/skills/rnd/SKILL.md:89, plugins/entrust/plugin/skills/rnd/SKILL.md:90): Каталог прогона приватен: прежде чем что-либо из него попадёт в репозиторий или покинет машину, запустить privacy reader и дождаться его отметок.
- B9.5 (plugins/entrust/plugin/skills/rnd/SKILL.md:90): Сказать, что будет сделано и почему, и показать короткий план с вопросами.
- B9.8 (plugins/entrust/plugin/skills/rnd/SKILL.md:93, plugins/entrust/plugin/skills/rnd/SKILL.md:94, plugins/entrust/plugin/skills/rnd/SKILL.md:95): На Create план называет каждый источник, прочитанный до плана, и что он даёт, по методу исследования; они сохраняются в `sources.md`, как говорит «The record».
- B9.9 (plugins/entrust/plugin/skills/rnd/SKILL.md:96): При переписывании план называет по заголовку каждый уходящий раздел и страницу; список сохраняется в файле сообщений со словом пользователя о нём.
- B9.10 (plugins/entrust/plugin/skills/rnd/SKILL.md:97, plugins/entrust/plugin/skills/rnd/SKILL.md:98): Для работы с раундами план называет раунд, после которого прогон останавливается; число пользователя заменяет число сессии.
- B9.11 (plugins/entrust/plugin/skills/rnd/SKILL.md:99): План даёт грубую оценку: сколько агентов и сессий и примерно сколько времени; без цены и без лимита токенов.
- B11.1 (plugins/entrust/plugin/skills/rnd/SKILL.md:103, plugins/entrust/plugin/skills/rnd/SKILL.md:104): Сначала запустить каждую принятую пользователем линзу, чья строка запускает её до шага 3, и поступить с её возвратом, как говорит раздел линз.
- B12.1 (plugins/entrust/plugin/skills/rnd/SKILL.md:106, plugins/entrust/plugin/skills/rnd/SKILL.md:107): После каждой правки внутри `<skills>` запускать `node "<skill-dir>/scripts/check.mjs" <skills>`, пока не выйдет с кодом 0.
- B12.3 (plugins/entrust/plugin/skills/rnd/SKILL.md:109): Когда навык лежит в плагине, добавить `--installed <plugin-root>` к этой команде и к команде шага 6.
- B14.1 (plugins/entrust/plugin/skills/rnd/SKILL.md:112, plugins/entrust/plugin/skills/rnd/SKILL.md:114): После последней правки запускать шлюз `node "<skill-dir>/scripts/check.mjs" <dir> --against <base> --dispositions <file>`, пока не выйдет с кодом 0.
- B18.2 (plugins/entrust/plugin/skills/rnd/SKILL.md:126): Снова выполнить шаг 6: восстановленное проверяет он, а не второй читатель.
- B19.5 (plugins/entrust/plugin/skills/rnd/SKILL.md:130, plugins/entrust/plugin/skills/rnd/SKILL.md:131): Затем, когда выполняется строка auditor, написать `answers.md`, как говорит reflection.md, и запустить auditor.
B:
- b2 (plugins/entrust/plugin/skills/rnd/SKILL.md:3-8): Описание навыка: он создаёт навык для агента или меняет его (SKILL.md, описание, справочные страницы и скрипты), в том числе делает навык из рабочего процесса или сессии и чинит его после отзыва или неудачного прогона; ещё он исследует навыки — работает ли навык, выполняет ли свои требования, лучше ли другого и почему не сработал; он не для ревью кода, пул-реквеста или правки текста навыка, не для объяснения, как навык устроен, не для прогона готовых eval без вопроса, который нужно решить, не для сбора отзывов из сессий и не для улучшения текста, написанного для людей.
- b6 (plugins/entrust/plugin/skills/rnd/SKILL.md:18): Таблица маршрутов, строка Create, столбец Steps: при переписывании целого навыка выполняются все шаги.
- b7 (plugins/entrust/plugin/skills/rnd/SKILL.md:18): Таблица маршрутов, строка Create, столбец Steps: для нового навыка выполняются все шаги, кроме 6 и 7.
- b16 (plugins/entrust/plugin/skills/rnd/SKILL.md:22): Таблица маршрутов, строка Retro, столбец When: маршрут Retro выбирают для ретро одного использования rnd.
- b17 (plugins/entrust/plugin/skills/rnd/SKILL.md:22): Таблица маршрутов, строка Retro, столбец When: маршрут Retro не правит ни одного навыка.
- b29 (plugins/entrust/plugin/skills/rnd/SKILL.md:41): Два места, которые расходятся между собой, в каких бы файлах они ни стояли, — вопрос пользователю.
- b30 (plugins/entrust/plugin/skills/rnd/SKILL.md:41): Два расходящихся места никогда не сливают в одно.
- b31 (plugins/entrust/plugin/skills/rnd/SKILL.md:42): Когда пользователь оставляет выбор тебе, оба расходящихся значения остаются там, где стоят.
- b32 (plugins/entrust/plugin/skills/rnd/SKILL.md:42): Выбор, который пользователь оставил тебе, не удаляет ни одного факта.
- b34 (plugins/entrust/plugin/skills/rnd/SKILL.md:46): Свежий агент получает пути, а не пересказ.
- b35 (plugins/entrust/plugin/skills/rnd/SKILL.md:46): Свежий агент никогда не получает ожидаемого ответа.
- b36 (plugins/entrust/plugin/skills/rnd/SKILL.md:48): Агента с запуском `default` план называет своей частью, вместе с его условием и моделью.
- b37 (plugins/entrust/plugin/skills/rnd/SKILL.md:48): Агента с запуском `default` запускает слово плана.
- b38 (plugins/entrust/plugin/skills/rnd/SKILL.md:48-49): Агента с запуском `offer` план называет вариантом, вместе с тем, что он мог бы показать.
- b39 (plugins/entrust/plugin/skills/rnd/SKILL.md:49): Агента с запуском `offer` запускает согласие пользователя.
- b40 (plugins/entrust/plugin/skills/rnd/SKILL.md:50): Чем весомее решение, тем сильнее модель агента.
- b41 (plugins/entrust/plugin/skills/rnd/SKILL.md:50-51): Фиксированный вопрос по файлам получает обычную модель хоста, её дешёвый уровень.
- b42 (plugins/entrust/plugin/skills/rnd/SKILL.md:51-52): Чтение целого текста или замысла, или того, что будет опубликовано, получает самую сильную модель хоста, её верхний уровень.
- b43 (plugins/entrust/plugin/skills/rnd/SKILL.md:52): Модели уровней для хостов Claude и Codex названы на их страницах моделей (../claude/references/models.md и ../codex/references/models.md).
- b46 (plugins/entrust/plugin/skills/rnd/SKILL.md:57): Таблица агентов, строка fresh reader, столбец Start: свежего читателя запускают как `default`.
- b47 (plugins/entrust/plugin/skills/rnd/SKILL.md:57): Таблица агентов, строка fresh reader, столбец Model: свежий читатель работает на самой сильной модели.
- b48 (plugins/entrust/plugin/skills/rnd/SKILL.md:57): Таблица агентов, строка fresh reader, столбец Brief: бриф свежего читателя — раздел «The fresh reader» в references/writing.md.
- b50 (plugins/entrust/plugin/skills/rnd/SKILL.md:58): Таблица агентов, строка dispositions reader, столбец Start: читателя диспозиций запускают как `default`.
- b51 (plugins/entrust/plugin/skills/rnd/SKILL.md:58): Таблица агентов, строка dispositions reader, столбец Model: читатель диспозиций работает на обычной модели.
- b52 (plugins/entrust/plugin/skills/rnd/SKILL.md:58): Таблица агентов, строка dispositions reader, столбец Brief: бриф читателя диспозиций — шаг 7.
- b54 (plugins/entrust/plugin/skills/rnd/SKILL.md:59): Таблица агентов, строка critic of the rule, столбец Start: критика правила запускают как `default`.
- b55 (plugins/entrust/plugin/skills/rnd/SKILL.md:59): Таблица агентов, строка critic of the rule, столбец Model: критик правила работает на самой сильной модели.
- b56 (plugins/entrust/plugin/skills/rnd/SKILL.md:59): Таблица агентов, строка critic of the rule, столбец Brief: бриф критика правила — раздел «Record before the measured runs» в references/research.md.
- b58 (plugins/entrust/plugin/skills/rnd/SKILL.md:60): Таблица агентов, строка evaluator, then confirmer, столбец Start: оценщика и подтверждающего запускают как `default`.
- b59 (plugins/entrust/plugin/skills/rnd/SKILL.md:60): Таблица агентов, строка evaluator, then confirmer, столбец Model: оценщик и подтверждающий работают на обычной модели.
- b60 (plugins/entrust/plugin/skills/rnd/SKILL.md:60): Таблица агентов, строка evaluator, then confirmer, столбец Brief: бриф оценщика и подтверждающего — раздел «Assess» в references/research.md.
- b62 (plugins/entrust/plugin/skills/rnd/SKILL.md:61): Таблица агентов, строка auditor, столбец Start: аудитора запускают как `default`.
- b63 (plugins/entrust/plugin/skills/rnd/SKILL.md:61): Таблица агентов, строка auditor, столбец Model: аудитор работает на обычной модели.
- b64 (plugins/entrust/plugin/skills/rnd/SKILL.md:61): Таблица агентов, строка auditor, столбец Brief: бриф аудитора — раздел «The auditor» в references/reflection.md.
- b66 (plugins/entrust/plugin/skills/rnd/SKILL.md:62): Таблица агентов, строка request reader, столбец Start: читателя запроса запускают как `default`.
- b67 (plugins/entrust/plugin/skills/rnd/SKILL.md:62): Таблица агентов, строка request reader, столбец Model: читатель запроса работает на самой сильной модели.
- b68 (plugins/entrust/plugin/skills/rnd/SKILL.md:62): Таблица агентов, строка request reader, столбец Brief: бриф читателя запроса — раздел «The request reader» в references/reflection.md.
- b70 (plugins/entrust/plugin/skills/rnd/SKILL.md:63): Таблица агентов, строка privacy reader, столбец Start: читателя приватности запускают как `default`.
- b71 (plugins/entrust/plugin/skills/rnd/SKILL.md:63): Таблица агентов, строка privacy reader, столбец Model: читатель приватности работает на самой сильной модели.
- b72 (plugins/entrust/plugin/skills/rnd/SKILL.md:63): Таблица агентов, строка privacy reader, столбец Brief: бриф читателя приватности — раздел «The record» в references/reflection.md.
- b74 (plugins/entrust/plugin/skills/rnd/SKILL.md:64): Таблица агентов, строка a lens, столбец Start: линзу запускают как `offer`, то есть по согласию пользователя.
- b75 (plugins/entrust/plugin/skills/rnd/SKILL.md:64): Таблица агентов, строка a lens, столбец Model: линза работает на самой сильной модели.
- b76 (plugins/entrust/plugin/skills/rnd/SKILL.md:64): Таблица агентов, строка a lens, столбец Brief: бриф линзы — раздел «Lenses» в references/reflection.md.
- b77 (plugins/entrust/plugin/skills/rnd/SKILL.md:66): По каждой отметке агента действуют так, как говорит его бриф, или выносят её пользователю.
- b78 (plugins/entrust/plugin/skills/rnd/SKILL.md:66): Твоё суждение не отменяет ни одной отметки агента.
- b81 (plugins/entrust/plugin/skills/rnd/SKILL.md:70, plugins/entrust/plugin/skills/rnd/SKILL.md:73-74): Когда тебя запустил родительский агент и пользователь не может ответить, переданные рамки считаются словом пользователя, только если переданы пути этого плана и сохранённого слова пользователя о нём.
- b82 (plugins/entrust/plugin/skills/rnd/SKILL.md:70, plugins/entrust/plugin/skills/rnd/SKILL.md:74): Когда тебя запустил родительский агент и переданы рамки с обоими путями, прочитай оба файла и сделай то, что они показывают, не спрашивая снова.
- b83 (plugins/entrust/plugin/skills/rnd/SKILL.md:70, plugins/entrust/plugin/skills/rnd/SKILL.md:75): Когда тебя запустил родительский агент и пользователь не может ответить, рамки без обоих путей не считаются словом пользователя.
- b84 (plugins/entrust/plugin/skills/rnd/SKILL.md:70, plugins/entrust/plugin/skills/rnd/SKILL.md:75): Когда тебя запустил родительский агент и переданы рамки без обоих путей, верни свой план с его вопросами и остановись.
- b94 (plugins/entrust/plugin/skills/rnd/SKILL.md:87-88): Каждую часть плана и каждую такую добавленную строку отмечают в файле, когда она сделана.
- b95 (plugins/entrust/plugin/skills/rnd/SKILL.md:88): Часть плана или добавленную строку убирают только по словам пользователя.
- b96 (plugins/entrust/plugin/skills/rnd/SKILL.md:88-89): Каталог прогона приватен.
- b97 (plugins/entrust/plugin/skills/rnd/SKILL.md:89-90): Прежде чем что-либо из каталога прогона попадёт в репозиторий или покинет машину, на нём запускают читателя приватности и ждут его отметок.
- b98 (plugins/entrust/plugin/skills/rnd/SKILL.md:90): Перед работой скажи пользователю, что будешь делать и зачем.
- b99 (plugins/entrust/plugin/skills/rnd/SKILL.md:90): Покажи пользователю короткий план с его вопросами.
- b102 (plugins/entrust/plugin/skills/rnd/SKILL.md:93-94): На Create план называет каждый источник, прочитанный до плана, и что он даёт, по методу исследования (раздел «Review prior work» в references/research.md).
- b103 (plugins/entrust/plugin/skills/rnd/SKILL.md:94-95): На Create источники, прочитанные до плана, сохраняют в sources.md так, как говорит раздел «The record» в references/reflection.md.
- b104 (plugins/entrust/plugin/skills/rnd/SKILL.md:96): При переписывании план называет по заголовку каждый раздел и каждую страницу, которые уходят.
- b105 (plugins/entrust/plugin/skills/rnd/SKILL.md:96): При переписывании список уходящих разделов и страниц сохраняют в файле сообщений вместе со словом пользователя о нём.
- b106 (plugins/entrust/plugin/skills/rnd/SKILL.md:97-98): Для работы, которая идёт раундами, план называет раунд, после которого прогон останавливается.
- b107 (plugins/entrust/plugin/skills/rnd/SKILL.md:98): Число раундов, названное пользователем, заменяет твоё.
- b108 (plugins/entrust/plugin/skills/rnd/SKILL.md:99): План даёт грубую оценку: сколько будет агентов и сессий и примерно сколько времени займёт работа.
- b109 (plugins/entrust/plugin/skills/rnd/SKILL.md:99): Оценка в плане не называет ни цены, ни лимита токенов.
- b113 (plugins/entrust/plugin/skills/rnd/SKILL.md:103): Шаг 3: сначала запускают каждую линзу, которую принял пользователь и чья строка запускает её до шага 3.
- b114 (plugins/entrust/plugin/skills/rnd/SKILL.md:103-104): На возврат такой линзы действуют так, как говорит её раздел в references/reflection.md.
- b117 (plugins/entrust/plugin/skills/rnd/SKILL.md:106): Шаг 4: после каждой правки внутри `<skills>` проверяют формат и повторяют, пока проверка не выйдет с кодом 0.
- b118 (plugins/entrust/plugin/skills/rnd/SKILL.md:107): Проверка формата — команда `node "<skill-dir>/scripts/check.mjs" <skills>`.
- b120 (plugins/entrust/plugin/skills/rnd/SKILL.md:109): Когда навык лежит в плагине, к команде шага 4 добавляют `--installed <plugin-root>`.
- b121 (plugins/entrust/plugin/skills/rnd/SKILL.md:109): Когда навык лежит в плагине, к команде шага 6 тоже добавляют `--installed <plugin-root>`.
- b123 (plugins/entrust/plugin/skills/rnd/SKILL.md:112): Шаг 6: после последней правки запускают шлюз и повторяют, пока он не выйдет с кодом 0.
- b124 (plugins/entrust/plugin/skills/rnd/SKILL.md:114): Шлюз — команда `node "<skill-dir>/scripts/check.mjs" <dir> --against <base> --dispositions <file>`.
- b138 (plugins/entrust/plugin/skills/rnd/SKILL.md:126): После восстановления шаг 6 запускают снова.
- b139 (plugins/entrust/plugin/skills/rnd/SKILL.md:126): Восстановленное проверяет шаг 6, а не второй читатель.
- b144 (plugins/entrust/plugin/skills/rnd/SKILL.md:130-131): Когда выполняется строка аудитора, пишут answers.md так, как говорит раздел «The answers» в references/reflection.md.
- b145 (plugins/entrust/plugin/skills/rnd/SKILL.md:131): Аудитора запускают после того, как написан answers.md.

## Jobs of check.mjs (reported, not thresholded)

| | strict | lenient |
|---|---|---|
| A→B | 0 / 11 = 0.000 | 11 / 11 = 1.000 |
| B→A | 0 / 11 = 0.000 | 9 / 11 = 0.818 |

Jobs of A with no `same` or `part` pair:
- none
Jobs of B with no `same` or `part` pair:
- j10: Экспортирует `rules`, `skillAt`, `LIMITS`, `preserved`, `main` и помощники разбора, чтобы набор тестов репозитория мог их импортировать и добавить свои навыки и свой обход.
- j11: Ничего не меняет на диске: только читает файлы и печатает результат.

## Exits of check.mjs (no judge, decide no row)

| code | line | in |
|---|---|---|
| 0 | 487 | both |
| 0 | 501 | both |
| 1 | 487 | both |
| 1 | 501 | both |
| 2 | 452 | both |

both 5, A only 0, B only 0, neither 0. "neither" lists the {code, line} that `exitsOf` finds and neither pass names. An exit one pass has and the other lacks goes to the owner.

## The judge

- Items marked: 483 of 483; unmarked or marked otherwise, counted as `different`: 0
- Repeated pairs: 43; got two different marks: 0. A candidate's mark in the counts is its first item's.
- Known pairs missed: 0 of 10

## Exposure (reads under plugins/entrust/research/ by the reviewer, helpers, critic, verifier)

Source: the transcripts of the seven agents named in the rule, grepped for tool calls (Bash, Read, Grep, Glob) whose
command names a path under `plugins/entrust/research/` (the run's worktree `wt-9d2c878` and the repository's
`research/` folder alike). Writes, hand-backs and prompts that only mention the folder are not reads. Each line is
a command that read the file (whole, a line range, or a grep of it); counts are commands, not lines.

| Agent | Reads under `plugins/entrust/research/` |
|---|---|
| reviewer | `2026-11-28-rnd-dense/requirements.md` ×3 (lines 1-80, 76-140, 49-53); `2026-11-28-rnd-dense/messages.md` ×2 (lines 58-82 and 72; grep "a fact is one in"); `2026-11-29-real-use/messages.md` ×4 (lines 20-24, 33, 23; grep "privacy reader is better on Sonnet") |
| helper behavior | none |
| helper necessity | `research/` listing; `2026-11-28-rnd-dense/requirements.md` ×1 (whole, 1-140); `2026-11-28-rnd-research/messages.md` ×1 (whole); `2026-11-28-rnd-dense/messages.md` ×5 (grep; 1-80; 80-200; two greps for "a fact is one in" and numbered items); `2026-11-28-session-retro/messages.md` ×2 (grep; 1-90); `2026-11-29-real-use/messages.md` ×3 (grep; whole; line 23); `2026-11-26-skill-creator/01-requirements.md` ×2 (grep "language"; 30-40) and `2026-11-26-skill-creator/*.md` ×1 (grep "language"); `2026-11-28-rnd-dense/ar1/statements.md` ×2 (grep; 1-25); `2026-11-28-rnd-dense/returns/architecture-critic-round11.md` ×5 (greps; 115-150) |
| helper design | none |
| helper tests | listings of `2026-11-28-rnd-research`, `2026-11-28-rnd-dense`, `2026-11-28-rnd-dense/create`, `.../readers`, `2026-12-03-release-review`; recursive greps over `2026-11-28-rnd-research`, `2026-11-28-rnd-dense`, `2026-12-03-release-review` (matches in files not individually named); `2026-11-28-rnd-dense/ar1/answers.md` ×1 (lines 66-74, 106-114, 126-134); `2026-11-28-rnd-research/README.md` ×2 (36-48; grep "Codex", "selection2"); `2026-11-28-rnd-research/returns/10-selection.md` ×2 (first 30 lines; grep); `2026-12-03-release-review/*.md` ×1 (grep "rnd"); `git ls-files` of `2026-11-28-rnd-dense` |
| critic | none |
| verifier | `2026-11-29-real-use/messages.md` ×1 (lines 23-24, 33); `2026-11-28-rnd-dense/messages.md` ×2 (line 72; grep -c "a fact is one in"); listing of `research/` and `ls -d research/2026-11-{26,28,29,30}*` (names only) |

Counts: 7 agents; 4 read under `research/` (reviewer, helper necessity, helper tests, verifier); 3 did not (helper
behavior, helper design, critic). Distinct research folders read: 2026-11-26-skill-creator, 2026-11-28-rnd-dense,
2026-11-28-rnd-research, 2026-11-28-session-retro, 2026-11-29-real-use, 2026-12-03-release-review.

Iteration 4's comparison and map, and the earlier reviews of rnd (`2026-11-30-skill-review/`): no agent read them.
The folder is not on the worktree's disk (sparse checkout) and the briefs told the helpers not to fetch it from git;
no command names a path under it. So no read is named beside `SKILL.md` lines 112-126 or beside the exits.

Indirect sight, not a read of the folder: tool results of the reviewer, helper necessity, helper tests, helper
behavior, helper design and the verifier quote lines of `plugins/entrust/ISSUES.md` and
`plugins/entrust/evals/skill-check.test.mjs` that cite `research/2026-11-30-skill-review/iter1/...`
(for example `reviewer-runs.txt:37-39`, `reviewer-mutants.txt:2-5`, `return-tests.md`); the reviewer and the
verifier saw the repository text that cites iteration 1's runs, not those runs. Which `SKILL.md` lines each read
bears on is not decided here.

Pass A's record cites these research files in its requirement sources: `2026-11-28-rnd-dense/requirements.md`,
`2026-11-28-rnd-dense/messages.md`, `2026-11-29-real-use/messages.md` and the folders `2026-11-26-skill-creator/`,
`2026-11-28-rnd-research/`, `2026-11-28-session-retro/`.


## Not measured

Whether either list is right; whether a third reader would agree; any file but the two; the same reader twice; pass A without its critic and verifier. Whether pass B's reader knows rnd from elsewhere is unknown. Pass A and B differ in model, context and help, so a low number cannot tell the text from these.
