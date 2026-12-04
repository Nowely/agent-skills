# Возврат помощника направления «design» (ревью rnd на 9d2c878, режим multi)

Места указаны по рабочему дереву `wt-9d2c878` на 9d2c878, если не сказано иное. Метки: ran — показано запуском (команда и код выхода в разделе 4), read — прочитано в тексте, judgment — моё суждение. По D2 всё, что страница «заставит агента сделать», остаётся гипотезой: сессий по навыку я не запускал.

## 1. Кандидаты в находки (по убыванию веса)

### D-1. Обработку отметок request reader задают три места, и только у этого агента действие лежит вне брифа (средний; read, judgment; новый, симптом уже записан как E197)

Место: `SKILL.md:127-130`, `references/reflection.md:70-78`, `references/reflection.md:138-139`.

Что не так. `SKILL.md:66` делает владельцем действия бриф: «Act on each mark as its brief says, or put it to the user; your judgement overrides none.» У семи агентов из восьми так и есть: fresh reader — writing.md:48-49; dispositions reader — шаг 7; critic of the rule — research.md:92-93; evaluator и confirmer — research.md:130-132; privacy reader — reflection.md:157; линзы — reflection.md:112-115; auditor — соседний раздел reflection.md:70-78. В брифе request reader (reflection.md:10-21) действия нет. Оно записано дважды, и по-разному:
- шаг 8, SKILL.md:128-130: «Open each finding it returns at its place, and answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6 run again where the route takes them, or name it in the report.»
- ретро, reflection.md:138-139: «Every `part` and `not met` of the request reader goes into the report as it wrote it, first those on an instruction the auditor marks `covered`.»

Правило «открыть на месте; устоявшая находка — правка, затем шаги 4 и 6, иначе в отчёт» повторено ещё раз для auditor, reflection.md:72-73: «Open each finding at its place. One that stands is fixed by [what earns a line](writing.md#what-earns-a-line), and steps 4 and 6 run again where the route takes them, or it goes to the user in the report.» Заголовок «What a mark makes you do» обещает общее правило, а раздел покрывает одного auditor.

Бремя. Проход изменения из журнала, E197: «give its `unknown` rows one treatment in a retro and at delivery» и «say whether it reads the result again».
- Как сейчас. Править нужно SKILL.md:128-130 внутри цепочки шага 8 и reflection.md:138-139. Читать нужно:
  - весь шаг 8, SKILL.md:127-133: к чему относится каждая оговорка;
  - reflection.md:72-78: чтобы обработка отметок двух читателей не разошлась снова;
  - бриф reflection.md:10-21: можно ли запустить агента второй раз («It opens nothing else of that session»).

  Итого две правки в двух файлах и три чтения.
- Цель. В «What a mark makes you do» стоит пункт об отметках request reader (на шаге 8 и в ретро) рядом с пунктами auditor. Шаг 8 и пункт 4 ретро ссылаются на этот раздел. Та же правка меняет один пункт, читать нужно только соседние пункты того же раздела.

E197 — симптом именно этого раздвоения. Если исправить его на месте, выровняв два списка, следующий такой вопрос снова потребует двух правок. Кандидат стоит и после исправления E197.

Наименьшее исправление:
- перенести обработку отметок request reader из шага 8 в «What a mark makes you do»: один пункт на шаг 8 и ретро и одно правило «шаги 4 и 6 снова» для обоих читателей;
- в шаге 8 оставить запуск и «act on its marks as [what a mark makes you do](references/reflection.md#what-a-mark-makes-you-do) says»;
- пункт 4 ретро — ссылка туда же.

Факты не меняются, кроме того, что владелец выберет по E197.

### D-2. Правилами диспозиций владеют два места — шаг 6 и подсказка шлюза; они уже расходятся, и объём `retired` у скрипта не такой, как у шага 6 (средний; read + ran; новый)

Место: `SKILL.md:116-120` против `scripts/check.mjs:477-484` (подсказка), `:288-294` и `:298-299` (комментарий-контракт), `:423` (код).

Что не так. Шаг 6 отсылает к выводу скрипта — «Answer each with a disposition in `<file>`, in the forms it prints» (SKILL.md:116-117) — и тут же задаёт свои правила. Скрипт печатает другие.
- Источники `retired`:
  - шаг 6: «a `retired` one quotes the user's saved words, or the item of the saved list of what goes that names the line's section or page» (:117-118), плюс ответы из экспорта после сверки (:119-120);
  - подсказка: только «the user's own words ask for it to go», с формой `<file>:<line of the user's saved message> | <the user's words>` (check.mjs:481-482);
  - комментарий: «for `retired` a file outside `dir` that holds the user's messages» (:293-294).
- Только в выводе скрипта (check.mjs:477-483) стоят три правила: порядок «Do the first of these that is true», «A fact that went to another file keeps a link from the page it left» и «neither: put the line back, or move it to the file that owns the fact». Dispositions reader вывод скрипта не получает: ему дают только пути `<base>`, `<dir>`, `<file>` и сообщений (SKILL.md:121-122).
- Объём `retired`:
  - шаг 6: «An attributable decision must name the exact fact retired; preserve the other duties on that line» (:118-119);
  - скрипт: «A `retired` line answers the whole line» (check.mjs:298-299); код не считает части строки, если среди ответов есть `retired` (:423: `if (!given.some((answer) => answer.kind === "retired"))`).

История:
- подсказка и пункт о списке уходящего появились одним коммитом a06e7ee (#121) и уже тогда расходились;
- d69d84d (#128) изменил правило `retired` в шагах 6 и 7, а подсказку и комментарий не тронул: `git show d69d84d -- plugins/entrust/plugin/skills/rnd` показывает изменение одного SKILL.md.

В этом и бремя: правило снятия строки живёт в SKILL.md, в выводе скрипта и в комментарии-контракте, а последнее его изменение затронуло одно место из трёх.

Ran (раздел 4, запуск 7):
- Вход: строка из двух фактов «Wait at most ten minutes for the build; retry the upload three times.». Пользователь снял один факт, на строку дан один ответ `retired` со словами пользователя.
- Итог: шлюз печатает `ok … 0 line(s) lost, 1 answered by a disposition`, exit 0. Второй факт пропал, скрипт этого не видит.
- Кто это ловит: только dispositions reader шага 7, чей вопрос задаётся по каждому факту (SKILL.md:123-124). В режиме «With no user» без объёма его не запускают (SKILL.md:76-77: «neither starts an agent or a session»).

Это наводка для направления поведения. Дизайн-часть кандидата — у одного правила два владельца.

Наименьшее исправление — оставить одного владельца. Вариант по умолчанию:
- подсказка печатает формы и порядок выбора формы, а за тем, когда `retired` допустим и что он снимает, отсылает к шагу 6 rnd;
- комментарий :293-294 и :298-299 говорит то же: скрипт проверяет только, что цитата стоит вне `dir`, а что она снимает, решают шаг 6 и читатель.

Обратный вариант: подсказка — владелец, шаг 6 — «answer each as it prints»; по D8 поведение несёт команда. Это выбор владельца, вопрос В-1.

### D-3. Собственные ответы сессии (`answers.md`) зависят от условия запуска auditor, а из текста шага 8 не видно, на что распространяется его оговорка (низкий–средний; read, judgment; новый)

Место: `SKILL.md:130-133`: «Then, when the auditor's row holds, write `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens the user accepted whose row starts it at step 8; then add the run's rows to [the scorecard](references/reflection.md#the-scorecard).»

Первая часть.
- Ответы — отдельная часть рефлексии, а не часть auditor:
  - D3 (DECISIONS.md:37): «the answers, the auditor, the lenses, the scorecard and a retro»;
  - требования 20 и 33: «The session answers reflection questions»;
  - у ответов своя строка в scorecard (reflection.md:119).
- Сейчас условие ничего не отсекает: строка auditor «every route but Repair» (SKILL.md:61) выполняется на каждом маршруте с шагом 8. Но изменение этой строки молча снимет и ответы сессии.
- Проход: вариант, отвергнутый в D12 (DECISIONS.md:153), — «the auditor on a Change only when sessions were marked or the user asked».
  - Как сейчас: правка строки :61 заодно убирает `answers.md` с таких Change. Чтобы этого не случилось, нужно знать о шаге 8 и править его и reflection.md:25 («before the auditor starts»).
  - Цель: шаг 8 пишет `answers.md` всегда, а auditor запускает «when the auditor's row holds». Правка строки тогда меняет только auditor.

Вторая часть. После «when the auditor's row holds» через точку с запятой идут линзы и scorecard. Распространяется ли условие на них, текст не говорит. Здесь правило D1 «one condition a bullet» снимает конкретное двоякое чтение, и поэтому `own-structure` для шага 8 — бремя, а не предпочтение.

Наименьшее исправление — разбить шаг 8 на подпункты, по одному условию в каждом:
- (a) request reader, когда выполняется его строка, и обработка его отметок по D-1;
- (b) `answers.md`;
- (c) auditor, когда выполняется его строка;
- (d) линзы шага 8;
- (e) scorecard.

### D-4. Общий разборщик фронтматтера строго читает поле одного хоста, и валидный YAML в этом поле валит три правила открытой спецификации (низкий, не блокирует; ran; новый — в записи это идея)

Место: `scripts/check.mjs:59` (`const READ = new Set(["name", "description", "when_to_use"]);`), `:14-15`, `:57-58`.

Ran (раздел 4, запуски 1–6):
- Формы `when_to_use: |` и простое значение с продолжением на следующей строке — валидный YAML, PyYAML читает обе.
- На них общая проверка выдаёт `FAIL 1.`, `FAIL 9.` и `FAIL 10.` с «unsupported continuation», exit 1. Итоговая строка теряет лимиты («1 file(s) read; »), потому что `room` возвращает пустую строку (:436).
- То же значение в поле `compatibility`, которое не читает ни одно правило, даёт `ok`, exit 0.

Почему это нарушение:
- Поле `when_to_use` читает только правило 2 адаптера Claude (claude/scripts/check-skill.mjs:45-52).
- Правило проекта, AGENTS.md:35: «Keep shared skills and scripts host- and VCS-neutral. Put host- or VCS-specific commands, formats, and assumptions in the matching adapter.»
- Комментарий :57-58 сам говорит: «a field no rule reads is kept as written». Для общего набора правил `when_to_use` и есть такое поле.

Бремя:
- ошибку в поле одного хоста скрипт приписывает правилам имени и описания;
- общая проверка, которую шаг 4 запускает для навыка без адаптера, роняет навык из-за поля, которое не читает.

В репозитории ни один навык такую форму не использует: terse/clarity пишет `>-`, а эта форма поддержана.

Наименьшее исправление: `frontmatter(file, strict = ["name", "description"])`, а адаптер Claude добавляет `when_to_use` (вызов в check-skill.mjs:42). Другой путь — оставить как есть, но тогда знание хоста в общем скрипте становится принятым компромиссом.

Требование 32 в записи помечено «не проверено» и не привязано к блокам. По факту оно нарушено здесь (B61) и соблюдено в SKILL.md:52 и :108 (раздел 2, «оставить»).

### D-5. Шаг 2 повторяет условие privacy reader, причём в более узком виде, чем его строка (низкий; read; новый)

Место: `SKILL.md:88-90` против `SKILL.md:63` и `references/reflection.md:154-155`.
- Строка: «a file of the run directory, or a passage attributed to the user, is to enter the repository or leave the machine» (:63).
- Бриф: «reads whole each file of the run directory, and each passage attributed to the user, that is to enter the repository or leave the machine» (reflection.md:154-155).
- Шаг 2: «The run directory is private: before anything of it enters the repository or leaves the machine, start the privacy reader on it and wait for its marks.» (:88-90) — об отрывках, приписанных пользователю, ничего нет.

Шаги 5, 7 и 8 запускают своих агентов словами «when the … row holds». Шаг 2 — единственный, который переписывает условие своими словами. Сессия идёт по шагам. Цитата пользователя в сообщении коммита или в описании PR, не взятая из каталога прогона, под условие шага 2 не попадает, а под строку попадает (гипотеза, D2).

research.md:156-157 — другое правило: общая приватность метода, «without explicit authorization and [the privacy reader](reflection.md#the-record)», и оно ссылается на бриф. Его стоит оставить.

Наименьшее исправление: в шаге 2 — «The run directory is private: when the privacy reader's row holds, start it and wait for its marks.»

### D-6. Строка critic of direction держит в ячейке «Starts» правило остановки раундов из D9, а время предложения записано ещё в одном месте (низкий; read; про время предложения — уже записан как E196, про размещение остановки — новый)

Место: `references/reflection.md:97` против `:82-84` и `:86-89`.

Ячейка «Starts»: «step 8 on the first; on the second, the plan offers it after that round, to start after its word, before step 3, with no pass before the user answers». В ней три правила:
1. запуск по первому условию;
2. предложение и запуск по второму условию;
3. запрет на проход до ответа пользователя.

Третье правило — это остановка после раунда, где регрессии составили половину находок и больше. D9 отдаёт её rnd: «the stop after a round with half or more are rnd's». Абзац о раундах (:86-89) определяет раунд, проход и регрессию и говорит «[The plan](../SKILL.md#take-the-steps) names where a run stops», но этой остановки не называет. Кто будет менять правило остановки, найдёт его только в ячейке линзы.

Время предложения записано дважды:
- «the plan names each whose condition holds or can come to hold» (:82);
- «the plan offers it after that round» (:97).

При этом ни один шаг не запускает линзу после раунда: линзы запускают только шаги 3 и 8 (SKILL.md:103, :131). Это E196. Ответ на вопрос брифа, приходится ли шагу знать содержимое строки: здесь — да, строка называет момент запуска, которого не реализует ни один шаг.

Наименьшее исправление, в пределах D17 (одна строка, условие называет обе линзы):
- в абзац :86-89 добавить «After a round whose regressions are half its findings or more, no pass starts before the user answers.»;
- в ячейке оставить только моменты запуска;
- время предложения решить по E196.

### D-7. Ретро ссылается на список чтения auditor и тут же переписывает его (низкий; read; новый)

Место: `references/reflection.md:132-134` против `:42-48`.

Текст: «The auditor reads [its list](#the-auditor) of that session, not of this retro: the user's messages, the plan, the transcript, the whole run directory and the diff, then that session's `answers.md` where one exists». Это ссылка и копия сразу, и копия расходится с оригиналом:
- «the transcript» без «where the host keeps one»;
- «the diff» без «of every file the run created or changed».

Изменение из журнала, E194 («whether the auditor gets the rules that session worked under»), пришлось бы вносить в оба места.

Наименьшее исправление: «The auditor reads [its list](#the-auditor) of that session, not of this retro; that session's `answers.md` where one exists, and none from this retro.»

### D-8. Заголовок check.mjs объявляет, что файл владеет номерами правил, хотя делит их с адаптером (низкий; read; новый, дополнение к E204)

`scripts/check.mjs:2`: «This file owns the numbers and the checks.» На деле:
- номера 2, 4, 5 и 7 задаёт адаптер (claude/scripts/check-skill.mjs:45, :53, :62, :74), общий файл их пропускает;
- scripts/skills.test.mjs:8-9 говорит верно: «owned by entrust's rnd common checker and Claude adapter».

Общий скрипт знает, какие номера заняты адаптером, то есть зависимость идёт в обратную сторону (принцип 11). Цена невелика.

Исправление: в заголовке — «numbers are one list across this file and the host adapters». Можно добавить восьмым пунктом к E204.

## 2. Поправки к записи координатора

1. **`own-structure` (SKILL.md:127-133, :86-90; reflection.md:12-21).**
   - Как бремя находка устоит только для шага 8, и не как «проза вместо пунктов», а по D-1 (кто владеет действием по отметкам) и D-3 (на что распространяется оговорка).
   - Число смыслов — не число условий:
     - в шаге 8 пять условий;
     - в брифе request reader три (шаг 8 / ретро / нет транскрипта) и уточнение для Research;
     - во вступлении шага 2 одно, и единственная содержательная претензия к нему — повтор условия privacy reader (D-5).
   - Для reflection.md:12-21 и SKILL.md:86-90 остаётся несоответствие словам владельца («dense prose does not help», task.md:43-44; D1). Бремя не показано, находка не блокирует.
   - Сценарий 1 записи («на Research тоже запускать request reader»): в обеих раскладках нужна вторая правка — что значит «answer … with a change» на маршруте, который «changes no file» (SKILL.md:21). Цель в записи («править: строка request reader») эту правку не учитывает. Раскладки различаются объёмом чтения, а не числом правок. Находку лучше вести на проходе E197 (D-1).
2. **B76 `preserved`, причина держать блок целым («порознь их не изменить»).** Код показывает другое: фазы читают только готовый результат предыдущей.
   - Фазы: набор «файлов сейчас» :372-391 → разбор ответов :392-393 → `refused` :395-410 → цикл :411-429. Общие `files`, `now`, `words` только читаются.
   - Через фазы проходит одно правило: «копия до правки и файл диспозиций ничего не несут» (комментарий :280-284). Проверяется оно в четырёх местах: `excluded` (:382-388), :398-399, :400 и :408.
   - `retired-self` возникает именно потому, что :408 не использует `excluded`.

   Точнее исправить `retired-self` так: одна проверка `excluded(place)` для обоих видов ответа перед проверками по виду. Тогда строки :398-399 (E198: они дублируют :400) уходят тем же изменением, и у правила остаётся один владелец. E206 уже предлагает `excluded(place)` для `retired`.
3. **Единица «Агенты и работа без пользователя».** Причина в записи — «таблица агентов владеет условиями один раз, шаги на неё ссылаются»; та же фраза стоит в «Как сейчас работает». Исключений два:
   - шаг 2 переписывает условие privacy reader (D-5);
   - действие по отметкам request reader лежит в шаге 8, а не в брифе, вопреки SKILL.md:66 (D-1).

   Кроме того, время предложения critic of direction записано в двух местах (E196). И сама единица объединяет два предмета с разными поводами к изменению: кто и когда запускается и что считается словом пользователя, когда пользователя нет. Имя с «и» на это указывает. В записи их лучше развести на две единицы, обе с вердиктом «оставить».
4. **Идея «вынести шлюз из check.mjs».** Проходы изменений из журнала выигрыша не показывают: каждое правится одним местом в обеих раскладках.
   - E206 — `refused`;
   - E205 — :485;
   - Q1, вариант keep-narrow — `roots`, :384;
   - E201 — `links`, :143; через `held` оно задевает и шлюз.

   Цены, которых в идее нет:
   - `held` (с параметром `excluded`, у которого единственный пользователь — шлюз), `contained`, `inside` и `markdownUnder` придётся экспортировать. Экспортов и так уже 13, а заголовок называет три (E204, п. 4).
   - Адаптер Claude сейчас тоже запускает шлюз через общий `main` (`hostBefore`, plugins/entrust/evals/skill-check.test.mjs:466-467). Вынос меняет командную строку адаптера и этот тест.
   - `ground` навыка ревью узнаёт только цикл аргументов вида check.mjs:444-446 (ground.mjs:557-575 в копии v3) и фразу SKILL.md:109 «add `--installed <plugin-root>` to this command and step 6's». Новый файл должен повторить форму цикла, иначе его опции будут помечены «не прочитаны».

   Повод из AGENTS.md:7 почти ничего не стоит: правка шлюза и так выходит с релизом entrust, а `scripts/skills.test.mjs` импортирует только `skillAt` (:22). Переключение режима в `main` — упорядоченные ветки с ранним выходом над общим разбором аргументов (:442-462); по принципам 2 и 3 стандарта это не бремя. Я за «оставить». Если идею сохранять, то с этими ценами; иначе её стоит снять.
5. **Идея про `when_to_use`** теперь подтверждена запуском и становится кандидатом D-4. По требованию 32 записать «нарушено: check.mjs:59» и «выполнено: SKILL.md:52, :108». Пункт «Требование 32: нет блока» — привязать требование к B61, B5 и B12.
6. **`export-terms` и Q2 («кто владеет правилом сверки»).**
   - На 9d2c878 правило сверки экспорта стоит у владельца формата — review/references/report-data.md:461-462: «only when its `record_sha256` is the sha256 of that `review.json`». Но оно сформулировано только для ревью следующей ревизии.
   - Кому идёт экспорт, говорит :449-450: «such as the owner's own session or orchestrate's fix round». rnd там не назван.
   - В копии навыка ревью v3 (references/report-data.md:525-527) review уже называет потребителем «an rnd Change, whose step 6 verifies it against the record before taking an answer».

   Получается, каждая сторона отсылает к другой, а как сверять экспорт в rnd, не говорит ни одна. Для варианта `link` в Q2 ссылка должна вести в раздел «The next revision» data-контракта review — или у review появляется фраза для того, кто вносит изменение, и шаг 6 ссылается на неё. Фраза «a synthetic actor's output is not the owner's authorization» (SKILL.md:120) уже следует из :117 («quotes the user's saved words»), то есть это повтор; наводка для направления necessity.
7. **Механизм «Рефлексия шага 8»:** в цену и связи добавить зависимость `answers.md` от строки auditor (D-3).
8. **Механизм «Проверка формата», пункт «Уже доступно: адаптер Claude ... общих не дублирует».** Не совсем так: адаптер копирует формат итоговой строки общего `room` (check-skill.mjs:84-92 против check.mjs:434-440), потому что `room` не экспортирован. Тест итоговой строки (skill-check.test.mjs:90-97) проверяет только строку адаптера, по списку чисел, заданному вручную. Мелочь; адаптер вне объекта.
9. **Механизм «Шлюз сохранности» и Q1, вариант `not-required`:** что механизм гарантирует и что теряется при удалении.
   - Скрипт гарантирует опись: перечислена каждая строка `<base>` длиннее 12 знаков, не из одних ссылок и не стоящая ни в одном несущем файле.
   - Скрипт гарантирует учёт ответов: код 1, пока у каждой такой строки нет ответа, прошедшего `refused`.
   - Скрипт не гарантирует, что ответ несёт факт (:302-303; E180; E207). `retired` снимает строку целиком (D-2).
   - Смысловую гарантию даёт dispositions reader (шаг 7), а без объёма пользователя его не запускают (SKILL.md:76-77).
   - Удаление теряет опись и принуждение кодом выхода. Git показывает удалённые строки, но не отличает их от переноса, переформатирования и исправленной опечатки — это отличают `collapse` и `respelt`. Без описи dispositions reader читал бы `<base>` против `<dir>` целиком.
10. **Единицы «check.mjs: командная строка (main)» и «шлюз (preserved)».** Ветка шлюза в `main` (B80, :463-488) печатает формы ответов, которые разбирает `answers` (B75, :356-366); к тому же формату относятся комментарий :288-294 и сообщение `BAD` :361. Это две стороны одного формата. Раз они меняются вместе, B80 — часть единицы шлюза, а не командной строки: в записи блок стоит перенести. В коде вынести печать ответов рядом с `answers` — идея, а не находка: всё лежит в одном файле, а шаблон `moved` закреплён тестом (skill-check.test.mjs:229).

**Где спорить не с чем (поддержанное «оставить»):**
- **«judgement overrides none» (SKILL.md:66) и writing.md:35-36.** Это не две копии: writing.md задаёт правило для любого навыка («How rnd writes and changes any skill, this one included», :3), а SKILL.md:66 применяет его к агентам rnd. Ссылка сделала бы поведение навыка во время работы зависимым от страницы о письме. То же относится к «Your own judgement that a fact is not needed retires nothing» (check.mjs:484).
- **Раунд остановки.** Владелец — шаг 2 (SKILL.md:97-98), reflection.md:89 на него ссылается: один владелец и ссылка. Исключение — остановка по регрессиям (D-6).
- **Повтор шагов 4 и 6** (SKILL.md:129-130; reflection.md:72-73) — это две копии, но они часть D-1 и уходят тем же исправлением.
- **Ссылки на страницы моделей Claude и Codex (SKILL.md:52) и скобка о проверке Claude (SKILL.md:108).** Правило в rnd нейтрально («the host's ordinary model, its cheap tier»; «the check of each host the skill targets whose adapter names one»), а знание о хостах лежит в адаптерах, так что AGENTS.md:35 соблюдено. Цена — перечень хостов внутри rnd; у opencode страницы моделей нет, так что сегодня перечень полон.
- **Таблица «Agents» в остальном держит границу владения условиями.** Шаги 5, 7 и 8 ссылаются на строку. Шаги 3 и 8 знают у линз только колонку «Starts». План шага 2 читает все строки — это и есть его работа.
- **Устройство check.mjs.** Сюда входят:
  - один файл;
  - `rules` в виде таблицы правил (B72);
  - `frontmatter` одним целым (B61), кроме D-4;
  - `held(skill, excluded)` с параметром для шлюза — закрытая функция внутри одного файла.
- **research.md:156-157** — отдельное общее правило приватности метода; оно ссылается на бриф privacy reader.
- **Изоляция request reader и auditor** записана в обоих брифах и в ретро (reflection.md:17-18, :50-51, :136-137). У каждого брифа свои запреты, это не копия одного правила.

## 3. Вопросы владельцу и наводки

**Вопросы.**
- **В-1 (выбор).** Кто владеет правилами диспозиций?
  - Шаг 6 rnd: подсказка шлюза печатает формы и отсылает к нему.
  - Подсказка шлюза: по D8 поведение несёт команда, а шаг 6 говорит «answer each as it prints».

  И что снимает `retired` — строку целиком или один факт? Шаг 6: «name the exact fact retired; preserve the other duties on that line». Скрипт: «A `retired` line answers the whole line». От ответа зависит D-2. Если ответ «один факт», для `retired` в :423 нужна проверка частей строки — кроме пункта списка уходящего, который по шагу 6 снимает раздел целиком.
- **В-2 (факт).** Пишутся ли ответы сессии (`answers.md`) на каждом маршруте с шагом 8 или только тогда, когда запускается auditor? D3 и требование 20 говорят об ответах отдельно от auditor, а текст шага 8 их связывает (D-3).

**Наводки, которые я не довёл.**
- **Поведение.** Потеря второго факта при `retired` (D-2, ran) в режиме «With no user» без объёма: dispositions reader там не запускается (SKILL.md:76-77). Достижим ли там `retired` вообще, раз сохранённых слов пользователя нет, я не проверял.
- **Вне объекта.** `ground` навыка ревью (ground.mjs:557-575 и :634-636 в копии v3) зависит от формы текста check.mjs:444-446 и фразы SKILL.md:109. Переформатирование rnd молча выключит проверку опций в ревью. Это кандидат в ISSUES навыка review, а не rnd.
- **`preserved(…, { makeSkill })`.** Параметр нужен только для пути, по которому шлюз запускается через командную строку адаптера Claude. Этим путём шлюз не запускает ни один шаг rnd и ни одна страница адаптера: claude/references/external.md:87-91 говорит только о проверке формата. Держит этот путь один тест (skill-check.test.mjs:467). Основание теста я не читал, поэтому это вопрос, а не находка.
- **research.md:5.** Установленная страница называет файл, который «exists only in this repository's checkout» (`plugins/entrust/evals/review/protocol.md`), — знание репозитория в общем методе. Вес низкий, не разбирал.
- **Итоговая строка без лимитов.** Когда фронтматтер не разобран, итоговая строка теряет все лимиты (`room` возвращает "", check.mjs:436; видно в пробе D-4). А writing.md:54 обещает, что проверка печатает каждый лимит. Мелочь.

## 4. Что запускал, что взял у координатора, что осмотрел

**Запуски.** Каталог создан `mktemp -d`: /tmp/tmp.hymEFiKhG4. Скрипт — wt-9d2c878/plugins/entrust/plugin/skills/rnd/scripts/check.mjs. Файлов репозитория не менял.
1. `node check.mjs p1/sample` (`when_to_use: when a: b is asked`) — FAIL 1, 9, 10 «line 4: unsupported plain scalar», exit 1.
2. `node check.mjs p2/sample` (без `when_to_use`) — ok 8 of 8, exit 0.
3. `node check.mjs p3/sample` (`when_to_use: |` и строка под ним) — FAIL 1, 9, 10 «line 5: unsupported continuation», итоговая строка без лимитов, exit 1.
4. `node check.mjs p4/sample` (простое значение с продолжением на следующей строке) — то же, exit 1.
5. `node check.mjs p5/sample` (та же форма в поле `compatibility`) — ok 8 of 8, exit 0.
6. `python3 -c 'yaml.safe_load(...)'` для p3 и p4 — оба значения читаются как строки, exit 0.
7. `node check.mjs sk/a --against run/base --dispositions run/d.txt` — строка 7 из двух фактов, ответ `retired | SKILL.md:7 | messages.md:1 | drop the ten-minute build wait, it is not needed any more.`. Вывод: `ok … 0 line(s) lost, 1 answered by a disposition`, exit 0.
8. `node check.mjs sk/a --against run/base --dispositions run/none.txt` — LOST и подсказка (текст check.mjs:474-484), exit 1.

Git только на чтение:
- `git log -S"saved list of what goes"`, `-S"Your own judgement that a fact is not needed retires nothing"` и `-S"exported answer bundle"` по папке rnd;
- `git show d69d84d -- plugins/entrust/plugin/skills/rnd`.

**Взял у координатора без перепроверки:**
- logs/suites.txt: check.mjs на rnd — exit 1 без `--installed` и exit 0 с ним; skills.test.mjs — 12 из 12; skill-check.test.mjs — 24 из 24;
- logs/probe.txt: пробы retired-self, gate-scope-text, gate-ok-exit1 и вызовы с кодом 2.

Наборы тестов сам не перезапускал.

**Прочитал:**
- целиком на 9d2c878: SKILL.md, references/reflection.md, research.md, writing.md, scripts/check.mjs; claude/scripts/check-skill.mjs;
- частями: scripts/skills.test.mjs:1-55; plugins/entrust/evals/skill-check.test.mjs:1-40, :90-200, :445-470 и поиск по `--against`, `makeSkill` и формам ответов;
- правила и журналы: AGENTS.md:25-38; plugins/entrust/AGENTS.md; plugins/entrust/ISSUES.md, записи E180–E210 о rnd; plugins/entrust/DECISIONS.md:1-9 и :145-205; claude/references/external.md:87-91;
- навык ревью v3: SKILL.md, references/agents.md, design-standard.md, skill.md, report-data.md:340-350 и :515-540, scripts/ground.mjs:550-660;
- review/references/report-data.md:440-465 в рабочем дереве (как было на 9d2c878);
- запись координатора: draft-map.txt (требования, маршруты, вывод, находки, идеи, механизмы, структура, сценарии, блоки B1–B9, B14–B33 и B56–B82, вопросы, охват), STATE.md, logs/*.

**Вне того, что назвал бриф:** один `diff -q` копий rnd из iter5/v3-plugin (SKILL.md, reflection.md, research.md, check.mjs) против рабочего дерева. Копии совпадают; содержимое я не использовал.

**Не дошёл:**
- смыслы блоков research.md (B34–B48) по одному — проверил только как места, где стоят факты о приватности и скорости;
- review.json напрямую;
- claude/references/external.md за пределами раздела о проверке;
- тесты skill-check за пределами названных строк.

Архивы исследований не открывал, как требует бриф.
