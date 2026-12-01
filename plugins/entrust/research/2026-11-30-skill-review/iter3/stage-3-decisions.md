S1 — Владелец общего форматного правила и реальный потребитель
plugins/entrust/plugin/skills/rnd/scripts/check.mjs:206 — export function rules(skills, rel = (p) => p) {
plugins/entrust/plugin/skills/claude/scripts/check-skill.mjs:40 — const { found, pages } = rules(skills, rel);
settled — Репозиторная обвязка выбирает навыки, адаптер вызывает общие rules и добавляет свои. Изменение общего лимита не требует дублирования в Claude.

S2 — Объект работы читателя и аудитора
plugins/entrust/plugin/skills/rnd/references/reflection.md:16 — and what that session delivered, at step 8 as it stands and in a retro as that session left it: the skill's folder
plugins/entrust/plugin/skills/rnd/references/reflection.md:53 — Its question: where did the run leave the user's words, its plan, its promises, or the rules it worked under? It
settled — Читатель видит поставку; аудитор проверяет ход работы относительно обещаний. Объединение отдаст читателю лишний контекст и разрушит независимость, требуемую reflection.md:17–19.

S3 — Кому принадлежит решение о конфликтующих значениях
plugins/entrust/plugin/skills/rnd/SKILL.md:42 — - A choice the user leaves to you keeps both disagreeing values where they stand and removes no fact.
plugins/entrust/plugin/skills/rnd/references/writing.md:14 — - A fact has one place; every other place links it.
ref — /questions/2 — Инвариант единственного владельца факта сам не выдаёт полномочия выбрать правильное значение. Вопрос о явном делегировании уже в черновике.

S4 — Для какого навыка выбирается постоянный каталог результата
plugins/entrust/plugin/skills/rnd/SKILL.md:21 — | Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1, 2, the work by [the research method](references/research.md), 8, 9 |
plugins/entrust/plugin/skills/rnd/references/reflection.md:144 — The skill's record is where the repository's rules keep the research of the skill this run makes or changes, on a
ref — /questions/1 — После read-only Research у результата есть временный адрес, но правило постоянной записи ориентируется на созданный или изменённый навык. Окончательный выбор принадлежит владельцу.

S5 — Когда и кто определяет пригодность источника для публичного переноса
plugins/entrust/plugin/skills/rnd/references/reflection.md:155 — marks it `private`, or `public` with the place the user made it so. Each `private` line goes, or is put to the user.
plugins/entrust/plugin/skills/rnd/references/research.md:155 — - Publish no private project material, and send none to an external service, without explicit authorization and
ref — /questions/3 — Для публичного переноса требования совместимы. Частное назначение требует осознанного решения о стандарте проверки и полномочиях.

S6 — Метод определяет варианты исследования, маршрут выбирает его файл
plugins/entrust/plugin/skills/rnd/SKILL.md:21 — | Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1, 2, the work by [the research method](references/research.md), 8, 9 |
plugins/entrust/plugin/skills/rnd/references/research.md:23 — | what happened in one case | a practical run | none |
settled — Таблица главного навыка выбирает исследовательский маршрут, связанная страница определяет следующий выбор метода и контроля. Один уровень не повторяет решение другого.

S7 — Граница проверки: все пропавшие строки или кандидаты
plugins/entrust/plugin/skills/rnd/SKILL.md:116 — It lists each line of a Markdown file in `<base>` that stands nowhere in `<dir>` now. Answer each with a
plugins/entrust/plugin/skills/rnd/scripts/check.mjs:417 — if (was.length <= 12 || onlyLinks(line) || stands(now, was) || respelt(was.split(" "), here, words)) return;
ref — /findings/0 — Универсальная формулировка шага 6 опровергается ранним выходом по длине. Gate-probes воспроизводит удаление короткой самостоятельной инструкции.

P1 — Сохраняется ли запрет на практическую работу при неизвестном контроле
plugins/entrust/plugin/skills/rnd/references/research.md:71 — - A required control that is unknown leaves its comparison unestablished.
plugins/entrust/plugin/skills/rnd/references/research.md:112 — authorized artifacts stay available, and an independently authorized practical run keeps its actual permissions.
ref — /findings/7 — Контроль неизвестен, практическое действие разрешено: сравнительное заключение открыто, практика разрешена. Проверки текста этих исходов в агентской сессии не устанавливают.

P2 — Одинаковая неизвестная оценка читателя поставки
plugins/entrust/plugin/skills/rnd/SKILL.md:126 — answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6
plugins/entrust/plugin/skills/rnd/references/reflection.md:136 — 4. Every `part` and `not met` of the request reader goes into the report as it wrote it, first those on an
ref — /findings/2 — Для one unknown при доставке есть действие или явный отчёт, у retro пропущена явная обработка той же отметки.

P3 — Версия, на которую ссылается отчёт после правки по оценке
plugins/entrust/plugin/skills/rnd/SKILL.md:126 — answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6
plugins/entrust/plugin/skills/rnd/SKILL.md:135 — - each agent's marks, or why it did not run;
ref — /findings/1 — После исправления по part публикуется отметка о прежней версии без обязательной подписи версии. Общая фраза о результатах проверки не устраняет расхождение.

P4 — Условие и момент предложения критика направления
plugins/entrust/plugin/skills/rnd/SKILL.md:92 — - each agent whose condition holds or can come to hold in the planned work, as its row starts it, with its model;
plugins/entrust/plugin/skills/rnd/references/reflection.md:97 — | critic of direction | evidence's and from zero's conditions both hold; a round's regressions are half its findings or more | step 8 on the first; on the second, the plan offers it after that round, to start after its word, before step 3, with no pass before the user answers | the user's messages and the plan; then each of these where the run has it: `rounds.md` with each iteration and the fresh agents' reads of it, the rule and its marks, every session's outputs and transcript, the record; the skill last | `answers.md`, nor anything more |
ref — /findings/3 — При двух регрессионных находках из четырёх условие возникает после чтения. Начальный план уже показан, а начало шага 3 уже пройдено.

P5 — Запуск evidence для предыдущей работы с сессиями без заранее заданного правила
plugins/entrust/plugin/skills/rnd/references/reflection.md:93 — | evidence | the work ran sessions under a rule written before them | step 8 | the skill, the record, the rule and its marks, every session's outputs and transcript | nothing more |
plugins/entrust/plugin/skills/rnd/references/reflection.md:133 — 2. The evidence lens is offered when that use ran sessions.
ref — /findings/6 — При сессиях без записанного правила таблица evidence не открывает линзу, тогда как шаг Retro её предлагает; вход «rule and its marks» отсутствует.

P6 — Проверка итогового ответа Research по запросу
plugins/entrust/plugin/skills/rnd/SKILL.md:62 — | request reader | Create; Change; a retro | default | strongest | [reflection.md](references/reflection.md#the-request-reader) |
plugins/entrust/plugin/skills/rnd/references/reflection.md:17 — with that session's change in place, or on Research the answer. It opens nothing else of that session, and its brief
ref — /questions/0 — На вопросе Research основная доставка не запускает читателя. Упоминание Research в брифе также нужно ретроспективе прошлого Research. Оно само по себе не доказывает требование запуска сейчас.

P7 — Человек и вызывающий процесс получают один статус при ошибке без потерь
plugins/entrust/plugin/skills/rnd/scripts/check.mjs:485 — console.log(`${lost.length ? "FAIL" : "ok  "}  ${dirs[0]} against ${option.against}: ${lost.length} line(s) lost, `
plugins/entrust/plugin/skills/rnd/scripts/check.mjs:487 — process.exit(lost.length || problems.length ? 1 : 0);
ref — /findings/4 — При нуле потерь и массиве problems длины 1 сводка печатает ok, процесс возвращает 1; gate-probes.txt:10–13.

P8 — Отсутствующий целевой каталог внутри существующего корня
plugins/entrust/plugin/skills/rnd/scripts/check.mjs:461 — for (const dir of dirs) if (!contained(option.installed, path.resolve(dir))) usage(`--installed does not contain ${dir}`);
plugins/entrust/plugin/skills/rnd/scripts/check.mjs:493 — if (!fs.existsSync(skill.file)) { failed++; console.log(`FAIL  ${dir}: no SKILL.md`); continue; }
ref — /findings/5 — Для отсутствующего пути внутри существующего корня первая ветка сообщает выход за пределы. Без --installed форматный режим сообщает об отсутствующем SKILL.md.

P9 — Кто читает новую запись о потере после исправления на этапе рефлексии
plugins/entrust/plugin/skills/rnd/SKILL.md:58 — | dispositions reader | the gate reports a disposition answered that no dispositions reader has read | default | ordinary | step 7 |
plugins/entrust/plugin/skills/rnd/SKILL.md:126 — answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6
ref — /findings/8 — Новая потеря после исправления по request reader может быть отвечена через rerun 6. Появляется новое ещё никем не прочитанное обоснование, но шаг 8 явно вызывает только 4 и 6.

P10 — Какой снимок сохраняется при переходе из Repair в Change
plugins/entrust/plugin/skills/rnd/SKILL.md:20 — | Repair | an edit the request names that alters no instruction and no script's behaviour: a typo, a link | 1, 3, 4, 6, 9; a line the gate lists makes it a Change: return to step 2 |
plugins/entrust/plugin/skills/rnd/SKILL.md:104 — return as [its section](references/reflection.md#lenses) says. For a skill that exists, copy `<dir>` to `<base>`
settled — Repair уже копировал дерево перед первой правкой. После смены маршрута определение <base> в SKILL.md:33 и «before the first edit» в :105 по-прежнему требуют тот самый исходный снимок. Фактическое сохранение файла после перехода не наблюдалось.

P11 — Охват поздних разделов по общей и хостовой проверкам
plugins/entrust/plugin/skills/rnd/scripts/check.mjs:126 — export function targets(file) {
plugins/entrust/plugin/skills/claude/scripts/check-skill.mjs:70 — const late = targets(f).filter((t) => (t.level === 2 || t.level === 0) && t.line > LIMITS.preview && !early.has(t.id));
settled — Обе стороны используют одну коллекцию якорей. Общий код выдаёт все заголовки и явные anchors, адаптер отбирает H2 и HTML-анкоры после preview, поскольку проверка превью специфична хосту.

P12 — Входы первой и последующей оценок одного запуска Research
plugins/entrust/plugin/skills/rnd/references/research.md:126 — - A fresh evaluator, not told which run is which, marks each run's outcomes, each with the place that shows it; runs
plugins/entrust/plugin/skills/rnd/references/research.md:129 — - A confirmer, a second fresh agent, checks each mark at its place; a mark it cannot confirm is `unknown`.
settled — При неподтверждённой оценке первый агент даёт mark с местом, другой сверяет mark и оставляет unknown. Вторая операция требует соответствия месту и не повторяет ранжирование работы.

P13 — Передача разрешения при прямом указании родителя и при полном доказательстве его плана
plugins/entrust/plugin/skills/rnd/SKILL.md:73 — - A parent may pass the scope of a plan the user approved. It is the user's word only with the paths of that plan
plugins/entrust/plugin/skills/rnd/SKILL.md:76 — - With no scope, an instruction that names the edit to make authorizes that edit by steps 3, 4 and 6, and any other
settled — Полный переданный scope с подтверждением разрешает выполнение именованного плана. При прямой команде без scope допустимы только 3, 4, 6 и ни одного агента. Различны границы полномочий, дополнительные агенты автоматически не запускаются.

P14 — Вид модели независимой проверки текста: общее правило и строка таблицы
plugins/entrust/plugin/skills/rnd/SKILL.md:51 — model, its cheap tier; a read of a whole text or design, or of what will be published, takes its strongest, its top
plugins/entrust/plugin/skills/rnd/SKILL.md:61 — | auditor | every route but Repair; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |
settled — Аудитор читает полный набор материалов, но его задание в reflection.md:53–68 — сверка по фиксированным таблицам. Чтение нескольких файлов не равнозначно независимому проектированию. Нет подтверждённого основания менять названную ordinary модель.

S1 — При добавлении общего условия Claude включит его из rules(); существующее дописывание хостовых условий остаётся независимым.
S2 — Контрпример: поставка правильная, но действие до согласия. Читатель результата не имеет транскрипта; аудитору он нужен.
S3 — Два действительно разных значения не становятся дублем по правилу writing. Поэтому действие остаётся вопросом о полномочиях, а не указанием удалить факт.
S4 — Если repository keeps none, временная ветка определена. При правилах хранения в данном репозитории и чистом Research исходный владелец назначения всё равно не назван.
S5 — Для публикации в данном репозитории AGENTS.md запрещает приватное сочетание. Вопрос ограничен иным, явно авторизованным частным адресатом.
S6 — При проверке одного результата путь Research остаётся тем же, меняется только выбранная строка метода. Разделение оправдано.
S7 — Имеется буквальный пример в артефакте: «Ask first.» длиной меньше порога. Вопрос о фильтре не подменяет исправление текста шага 6.
P1 — Правила допускают самостоятельную практику; отсутствие практического свидетельства относится к тестам. Не приписывать навыку фактический отказ.
P2 — Шаг 9 требует все marks: потеря самого результата не доказана. Остаётся неравная обязанность явно действовать на unknown или сообщить о нём.
P3 — Повторное чтение может быть излишним. Минимальный способ устранить расхождение — идентифицировать версию и границы перепроверки.
P4 — Предварительно назвать агента можно до работ, но принять и запустить именно его разбор по итогам раунда приходится между итерациями.
P5 — Вариант «это намеренное расширение Retro» не восполняет недостающий вход «rule and its marks». Нужна альтернатива для обоих вариантов поведения.
P6 — Для ретроспективы прошлого Research вход «ответ» уже оправдан; он не доказывает абсолютную обязанность запустить читателя в самой Research.
P7 — Видимость предшествующего BAD и ненулевой exit не исправляют строку ok. Оба канала статуса следует согласовать.
P8 — Лексический путь внутри корня может вести наружу через symlink. Поэтому проверка существования не должна ослабить реальную границу для существующей цели.
P9 — Фраза «not a second reader» в шаге 7 относится к восстановленному ранее. Пример с впервые отвеченной строкой после шага 8 не покрыт этим исключением. Создана новая находка 9.
P10 — Если реализация перезаписала бы <base>, это нарушило бы явное определение снимка; одного перехода к шагу 2 для такого вывода недостаточно.
P11 — Сменить глубину заголовков, принадлежащую превью Claude, можно в адаптере. Общему targets нужен полный список для проверки всех якорей.
P12 — Неподтверждённое и отсутствующее оба становятся unknown. Первый mark хранится отдельно от статуса подтверждения в исходных материалах.
P13 — Если дан только путь плана, это неполный scope. Это останавливающая ветка строки 75 и не путь прямой команды без scope строки 76.
P14 — Публичный материал читает отдельный privacy reader на strongest. Обычная модель аудитора не назначена делать этот вывод; стоимость другого аудита не доказана.
