# Помощник по направлению «поведение»: отчёт

Объект: `plugins/entrust/plugin/skills/rnd/` на `08ee1d4`, рабочее дерево `wt-08ee1d4`. Пути `SKILL.md`, `references/…`,
`scripts/check.mjs` лежат под `plugins/entrust/plugin/skills/rnd/`; остальные пути даны от корня рабочего дерева.
Цитаты навыка и кода приведены дословно. Уровни свидетельства: `ran` — запустил сам (команда и код выхода в §6),
`read` — прослежено по тексту или коду, `judgment` — суждение. Ни один из пунктов ниже не проверен сессией, которая
следовала навыку: всё, что касается поведения сессии, — `read`.

## 1. Кандидаты, по убыванию влияния

### К1. Ворота молча пропускают короткую строку таблицы: значение в ней меняется или строка удаляется, а ворота выходят с 0

- Место: `scripts/check.mjs:417`, `if (was.length <= 12 || onlyLinks(line) || stands(now, was) || …) return;`; обещание
  на стороне страницы: `SKILL.md:116`, «It lists each line of a Markdown file in `<base>` that stands nowhere in `<dir>`
  now», и `SKILL.md:38-40`, «A fact is a value, a row, a case or a condition in `<dir>`. / - A value changes only on the
  user's words naming the new value.»
- Что не так. После `collapse` строка `| low | 3 |` превращается в `low 3`, это 5 символов, и в список она не попадает. Путь
  такой: Change (или Repair) правит таблицу значений, шаг 6, `preserved` (`:412-417`), затем `0 line(s) lost` и выход 0.
  Изменённое значение (`low 3` → `low 5`) и удалённая строка (`| max | 25 |`) не показываются ни шагу 6, ни читателю
  распоряжений на шаге 7, потому что тот читает только перечисленные строки (`SKILL.md:119-122`). Пострадает тот, кто
  правит навык с короткой таблицей лимитов, уровней или моделей. Правило Facts на такой правке ничем не поддержано.
- Свидетельство: `ran`. Проба `s/` описана в §6: выход 0, `0 line(s) lost`.
- Требование: прямо ни одно из 1–47. Затронуто правило Facts навыка, которое несёт механизм сохранности (и требование 23 в
  списке координатора: старые строки уходят только по слову).
- Почему кандидат может быть неверен, и что нашлось. Шапка документирует порог: «Not held to it: a line of 12 characters
  or fewer once collapsed (a rule, a short heading)» (`:273-274`). Однако в примерах названы линия и короткий
  заголовок, а не строка таблицы. Тест «a table row cut from a skill is listed as lost»
  (`plugins/entrust/evals/skill-check.test.mjs:130-141`) берёт строку `| \`low\` | fact lookup |`: после сжатия это
  15 символов, чуть выше порога. Его повод («both sessions … dropped rows of a table while merging two files, and nothing
  listed them») относится ровно к этому классу. Решения в `DECISIONS.md` и записи в `ISSUES.md` нет. Кандидат стоит.
- Наименьшая правка: держать каждую строку таблицы, кроме строки-разделителя `|---|`, независимо от длины. Альтернатива —
  держать без порога каждую строку, в которой есть цифра.

### К2. Repair превращается в Change на исправлении опечатки, которое ворота не узнают

- Место: `SKILL.md:20`, «| Repair | an edit the request names that alters no instruction and no script's behaviour: a
  typo, a link | 1, 3, 4, 6, 9; a line the gate lists makes it a Change: return to step 2 |»; `scripts/check.mjs:350`
  (`a[2].length >= 4 && oneSlip(…) && !words.has(a[2])`).
- Что не так. Опечатка считается исправленной только в слове из 4 букв и больше, только одна на строку и только если
  старого написания больше нет нигде в дереве. Ворота перечисляют строку, если исправлено `teh`→`the` (3 буквы), если в
  одной строке исправлены две опечатки или если исправлено одно из двух вхождений `Recieve`. Каждый такой случай по
  строке маршрута становится Change: шаг 2 (план и ожидание слова), request reader (strongest), аудитор (D12), читатель
  распоряжений и scorecard (в этом репозитории ещё и папка исследования, см. К8). Пользователь, попросивший исправить
  опечатку, получает план и полный набор агентов.
- Свидетельство: `ran` для срабатывания ворот (пробы `g/` и `h/`, выход 1, перечислены `SKILL.md:6`, `:7`, `:9`), `read`
  для перехода маршрута.
- Почему кандидат может быть неверен. Порог в 4 буквы защищает от подмены `not`→`now`. Снижать его нельзя, и шапка
  (`:274-278`) это оговаривает. Тест `skill-check.test.mjs:143-150` проверяет только `recieve`→`receive` (7 букв, одно
  вхождение). Его причина («the route for a typo or a link runs this list, so an edit of that kind that listed a line
  would have no route left») написана до того, как у Repair появился переход в Change. Теперь маршрут у такой правки
  есть, но это самый дорогой маршрут. Решения владельца о цене этого перехода не нашёл.
- Требование: ни одно прямо. Затронуты принцип минимализма из `AGENTS.md` и решение D5 (трата соразмерна решению).
- Наименьшая правка (`judgment`): в строке Repair написать «a line the gate lists beyond the named edit makes it a
  Change». Строку, которую дала сама названная правка, ответить `moved` и показать читателю распоряжений, то есть добавить
  шаг 7 в Repair.

### К3. Ворота печатают итог `ok`, но выходят с 1, если строка файла ответов неверна

- Место: `scripts/check.mjs:485`, `console.log(\`${lost.length ? "FAIL" : "ok  "}  …\`)`, против `:487`,
  `process.exit(lost.length || problems.length ? 1 : 0);`.
- Что не так. В файле распоряжений есть строка без `#`, которая не является распоряжением (заметка, опечатка в пути,
  пробел в `<file>:<line>`), а потерянных строк ноль. Тогда печатаются строка `BAD …` и итог
  `ok … 0 line(s) lost`, а код выхода 1. Шаг 6 говорит «until it exits 0» (`SKILL.md:112`). Агент, который смотрит на
  итоговую строку, видит `ok`.
- Свидетельство: `ran` (проба `k/`, G5: выход 1 при итоге `ok`). Ответ на строку, которая не потеряна, с неверной
  цитатой молча игнорируется (G5b: выход 0). Это безвредно.
- Наименьшая правка: в `:485` взять то же условие, что в `:487`.

### К4. Ворота считают «нынешним текстом» соседние навыки и связанные страницы вне `<dir>`, а страница обещает `<dir>`

- Место: `SKILL.md:116`, «stands nowhere in `<dir>` now». Код: `scripts/check.mjs:384-388`
  (`isSkill ? [root, ...near(path.dirname(root))] : …`, затем `shared = … held(makeSkill(dir, { installed }), excluded)`).
- Что не так. Строку удалили из навыка `a`, но она дословно стоит в соседнем навыке `b`. Тогда ворота её не перечисляют
  (выход 0), хотя сессия, которая следует `a`, этот факт больше не читает. Распоряжения тоже нет, поэтому шаг 7 его не
  видит.
- Свидетельство: `ran` (проба `h/`: строка `- Keep the existing safety limits and apply exceptions alike.` удалена из
  `a` и не перечислена).
- Почему кандидат может быть неверен. Это задумано: шапка `:271-272` говорит «and inside the folders beside it that hold a
  SKILL.md when `dir` is a skill: re-wrapping, a move to another file … list nothing», а тест
  `skill-check.test.mjs:326-345` утверждает перенос в соседний навык, правда с распоряжением `d.md`. Случай «без
  распоряжения, совпадение уже было в соседе» тестом не покрыт. Расхождение между обещанием страницы и кодом остаётся.
  На этом дереве риск мал, на адаптерах (`claude`, `codex`, `opencode`) с общими фразами он выше.
- Наименьшая правка: либо `SKILL.md:116` называет фактическую область («in `<dir>` or a skill beside it»), либо соседний
  навык учитывается как нести только по ответу `moved`.

### К5. После правки на шаге 8 читатель распоряжений не перезапускается, хотя условие его строки выполняется

- Место: `SKILL.md:126-127`, «answer each that stands, and each `part`, `not met` and `unknown` row, with a change,
  after which steps 4 and 6 run again where the route takes them»; `references/reflection.md:72-73`, «One that stands
  is fixed by [what earns a line](writing.md#what-earns-a-line), and steps 4 and 6 run again where the route takes
  them»; строка агента `SKILL.md:58`, «| dispositions reader | the gate reports a disposition answered that no
  dispositions reader has read | default | ordinary | step 7 |».
- Что не так. Правка по находке request reader или аудитора теряет строку, сессия отвечает `moved`, ворота сообщают
  распоряжение, которого никто не читал, и строка агента выполняется. Однако текст отсылает только к шагам 4 и 6, а
  стартует агента шаг 7. Сессия, которая идёт по шагам, отдаёт непрочитанное распоряжение. Сессия, которая идёт по
  таблице, его прочтёт. Два места говорят разное.
- Свидетельство: `read`. Это родственно E197 (там речь о том, что request reader не перечитывает), но про читателя
  распоряжений E197 не пишет.
- Наименьшая правка: в обоих местах написать «steps 4, 6 and 7 run again». Шаг 5 не добавлять: по D2 свежий читатель
  читает один раз.

### К6. «Unsaid, it counts as `false` for every statement»: значение по умолчанию зависит от того, как сформулировано утверждение

- Место: `references/research.md:130-131`, «As a mark it is neither a pass nor a failure; the plan says before the runs
  how `unknown` counts toward the verdict, and unsaid, it counts as `false` for every statement.»
- Что не так. Для утверждения-требования («сессия сделала X») `false` означает провал, это консервативно. Для
  утверждения, истинность которого плоха (блокирующее утверждение, вред по `research.md:145`), `false` означает «вреда
  нет», то есть пропуск. Путь: Research или оценка без правила, где план про `unknown` молчит. Подтверждающий не может
  подтвердить отметку о вреде, получается `unknown`, вердикт считает это «не было», и прогон проходит. Собственное
  правило владельца в раунде 13 трактовало это иначе: «`unknown` on a blocking statement goes to one further fresh
  reader … if that reader also returns `unknown`, it goes to the owner» и только «On a P statement it counts as
  `false`» (`plugins/entrust/research/2026-11-28-rnd-dense/r13/statements.md:96-98`).
- Свидетельство: `read`/`judgment`.
- Требование 16. Решение (b), которое `task.md:35` передаёт «to the review», состоит в том, что `unknown` остаётся
  отметкой и план говорит заранее. Значение по умолчанию добавил автор (`plugins/entrust/CHANGELOG.md:191-193`), слова
  владельца на него нет. Требование 7 (неизвестное видно) выполнено: отметка остаётся.
- Почему кандидат может быть неверен. Критик правила (`research.md:89-92`) ловит молчащий план на подтверждающем
  сравнении, но только там. Строка 49 rnd-dense («unobserved selection is `unknown`, not a confirmed miss») закрыта
  владельцем (D13, см. §2), так что с ней спора больше нет.
- Наименьшая правка (`judgment`): «unsaid, it counts against the claim the verdict would make». Другой вариант —
  вопрос владельцу (В5).

### К7. «The user asks» в строке аудитора срабатывает только на Repair, а на Repair некому и не с чем его запускать

- Место: `SKILL.md:61`, «| auditor | every route but Repair; the user asks | default | …»; `SKILL.md:20` (шаги Repair:
  «1, 3, 4, 6, 9»); `SKILL.md:48`, «`default`: the plan names it as a part, with its condition and model, and the plan's
  word starts it.»
- Что не так. На всех маршрутах, кроме Repair, первое условие уже выполняется, так что второе имеет смысл только на
  Repair. А на Repair нет шага 2 (плана, слово которого стартует агента `default`, и файла сообщений, который аудитор
  читает первым, `references/reflection.md:44`), нет шага 8, который стартует аудитора и пишет `answers.md` (последняя
  таблица аудитора, `:65-66`). Пользователь на Repair просит аудит, и маршрут не даёт ни шага, ни входов.
- Свидетельство: `read`.
- Наименьшая правка: в строке Repair написать «a line the gate lists, or the user's ask for the auditor, makes it a
  Change: return to step 2». Либо убрать «; the user asks» (минимализм).

### К8. Каждый Create и Change в этом репозитории становится исследовательским прогоном, хотя D7 этот вариант отверг. При другом прочтении scorecard теряется

- Место: `SKILL.md:127-130` (scorecard на шаге 8, когда выполняется строка аудитора, то есть на каждом маршруте, кроме
  Repair, по D12); `references/reflection.md:119-120`, «add one row for each part that ran … to `scorecard.md` in the
  run directory»; `references/reflection.md:144-146`, «The skill's record is where the repository's rules keep the
  research of the skill this run makes or changes … `sources.md` and `scorecard.md` enter it from the run directory, and
  a later run reads them there»; `AGENTS.md:34-35`, «A run of rnd is one when it has a file for [the skill's
  record]…; with none it leaves no folder».
- Что не так. Определение замкнуто (это E186, находка 13, которая `hit` в раунде 13), и у него две неподвижные точки:
  - (а) scorecard есть у каждого Create и Change, значит каждый из них становится исследовательским прогоном с папкой в
    `plugins/<name>/research/` и privacy reader (strongest). Это ровно отвергнутый вариант D7: «every Create and Change a
    research run, because the research index would become a log of edits that the commit and the changelog own»
    (`plugins/entrust/DECISIONS.md:88-90`). D12 (аудитор на каждом Change) принят на день позже D7 и этих последствий не
    взвешивает (`:147-151`). Для ретро это последствие было названо заранее: «the retro is then a research run with a
    folder; … it is the dearest consequence» (`plugins/entrust/research/2026-11-28-session-retro/e192/design.md:107-109`).
    Для Change такой записи не нашёл.
  - (б) у обычного Change записи нет, scorecard остаётся во временном каталоге. Тогда правило линз «none whose own rows
    of the scorecard show nothing taken in its last two runs» (`references/reflection.md:82-83`) читать нечего, а
    одобренная владельцем рекомендация «the scorecard keeps or adapts them [вопросы рефлексии] by what they find»
    (`plugins/entrust/research/2026-11-29-real-use/pass/goals-2.md:54`; согласие в
    `plugins/entrust/research/2026-11-29-real-use/messages.md:23-24`, D13) лишается данных.
  Сессия этого репозитория уже читала (а): «`AGENTS.md:25-28` … makes a run of rnd with a file for the record a research
  run with a folder» (`plugins/entrust/research/2026-11-28-session-retro/retro/key.md:119-120`).
- Свидетельство: `read` (уровень 2).
- Требования 41 (D7), 47, 32.
- По правилу Decisions из `AGENTS.md` правило стоит, а запись становится дефектом. Значит, нужно либо обновить D7, либо
  сузить, когда scorecard входит в запись. Это вопрос владельцу (В1).

### К9. Требование 4 выполнено наполовину: половина «проверка всё равно идёт» не стоит там, где выбирают работу

- Место: `references/research.md:71`, «A required control that is unknown leaves its comparison unestablished.»;
  `:23`, «| what happened in one case | a practical run | none |»; `:111-112`, «Ordinary reading and authorized
  artifacts stay available, and an independently authorized practical run keeps its actual permissions.»
- Что не так. Первая половина («непригодный контроль ограничивает сравнение») сказана в `:69-71`. Вторая («независимо
  полезная разрешённая проверка всё равно идёт») стоит только в разделе Run, а он о правах во время прогона, не о том,
  запускать ли прогон. Таблица `:21-25` сопоставляет практический прогон с другим вопросом. На запрос «лучше ли X, чем
  Y» с неясным контролем текст разрешает вывод «сравнение не установлено, запускать нечего», а это ровно тот провал,
  который владелец назвал в `task.md:11`.
- Свидетельство: `read`/`judgment`. Сессионная проверка («a comparison with an uncertain control») закрыта владельцем
  (`goals-2.md:42`, № 1 B9, D13), так что поведение не наблюдалось.
- Наименьшая правка: одна строка в «Choose the controls»: «An unsuitable or unknown control limits only its comparison;
  a practical run or an assessment the question also needs still runs.»

### К10. Шаг 6 разрешает `retired` по пункту списка раздела, а вопрос шага 7 спрашивает о «that very line»

- Место: `SKILL.md:117-118`, «a `retired` one quotes the user's saved words, or the item of the saved list of what goes
  that names the line's section or page»; `SKILL.md:120-121`, «does every fact and condition of each listed line stand at
  the place its disposition names, or do the user's quoted words ask for that very line to go?»
- Что не так. При переписывании (Create, все шаги) каждая строка удалённого раздела получает `retired` с цитатой пункта
  списка. Этот пункт написан словами сессии и одобрен пользователем (`:96`), и он называет раздел, а не строку. Буквальный
  читатель отмечает `does not hold`, после чего сессия восстанавливает строку или спрашивает пользователя
  (`:122-123`). Широкий читатель отмечает `holds`. Два прочтения.
- Свидетельство: `judgment`. Ворота такое `retired` принимают: проба `m/` прошла, и `CHANGELOG.md:204-205` пишет «the
  gate accepts it (made to happen on a copy)». Читателя никто не проверял.
- Наименьшая правка: в вопросе шага 7 написать «ask for that very line, or its section or page, to go».

## 2. Поправки к заметкам координатора и к требованиям

- Заметка 1 (требование 28). `research.md:63-64` не противоречит строке 20. Строка говорит, что база проверяет
  добавку при фактических условиях, и только запрещает называть её «instruction-free». Суть строки 20 (особый чистый
  контроль не нужен, прогон без навыка уже база) несут `research.md:96-98` («Start from the user's ordinary host
  configuration … do not replace them with a deny-by-default allowlist, sandbox») и `:101` («Build no separate
  isolation system by default»). D5 держит строку 20 в «Word» («item 13, rows 6 and 20»), а про размер выборки пишет «no
  rule» (`DECISIONS.md:60-62`). Итог: `met: read` по сути, отдельной строки нет.
- Заметка 2 (требование 29). Это не находка, а компромисс, который принял владелец: `goals-2.md:51` (№ 10, B22: «a critic
  of the approach, of architecture or quality, in the Agents table | a reading in line 3 …; no row now»), согласие в
  `real-use/messages.md:23-24` (п. 9, «Taken as agreement with each of the fourteen recommendations»), D13
  (`DECISIONS.md:153-162`). Часть «on the word, the session launches its own» выполнена механизмом `default`
  (`SKILL.md:48`).
- Заметка 3 (требование 33). Владелец согласился «keep the seven questions as they stand» (`goals-2.md:54`, № 13, A3; п. 9;
  D13). Но формулировка просьбы в §4 («reflection's questions taken from classical psychology, the most productive kept
  and adapted») опускает «past experience», которое есть в строке A3 (`pass/goals.md:27`). Значит, слово владельца на
  эту половину косвенное. Это вопрос В6, не находка.
- Заметка 5 (строки rnd-dense 41, 47–49, 53):
  - 47 и 49 закрыл владелец: `goals-2.md:43` (№ 2, B14: «the floor rules, `not needed`, an unobserved selection as
    `unknown` | close»), п. 9, D13;
  - 48 несёт `research.md:134-135` («report absolute compliance apart from relative differences»; B13 `part`,
    `pass/goals.md:56`), не закрыта;
  - 41 выполнена частично: `research.md:63-64`, `:74`, `:87-88`. Формулы «name an arm by what it had available … never
    assume it lacked the skill» в тексте нет (B11 `part`, `pass/goals.md:54`, в §4 не попала, значит не закрыта);
  - 53 выполнена: `SKILL.md:81-82`.
- Заметка 6. Подтверждаю. Тот же разрыв есть у аудитора (`reflection.md:72-73`: правка после «the run's last change»,
  `:25`, и после запечатанного `answers.md`). Дополнительно его продолжает К5 (читатель распоряжений).
- Заметка 7. Request reader на шаге 8 маршрута Research не запускается: его строка «Create; Change; a retro»
  (`SKILL.md:62`). Слова «or on Research the answer» (`reflection.md:16-17`) достижимы только в ретро использования
  Research. Противоречия нет. На Research свежую сверку со словами пользователя несёт первая таблица аудитора
  (`reflection.md:56`). Это поддержанное «оставить как есть». Остаётся наводка Н4.
- Заметка 8 (Retro). `request.md` пишет сама ретро-сессия из транскрипта той сессии (`reflection.md:12-15`). Scorecard
  ведётся в каталоге прогона ретро и входит в запись навыка, который та сессия сделала или изменила (`:144-146`). Что
  не сходится: «After acting on the marks» (`:119`) и столбцы «what stood or was taken», «outcome for the part: adopt,
  adjust or drop» (`:122`) не заполнить в ретро, которое ни на что не действует («What they return is the observation of
  a Change to rnd», `:140`). Строку для ответов (`:124`) ретро не добавляет («add a row for each agent», `:137`), хотя
  аудитор ставит отметки `answers.md` той сессии (`:131-132`). Это наводка, ближе к E186 № 27.
- Заметка 9. E196 держится, E186 держится частично, E188 держится по тексту (подробно в §5).
- Заметка 12 (With no user и Change). Без scope названная правка разрешена «by steps 3, 4 and 6» (`SKILL.md:76-77`). Шаги
  5, 7 и 8 стартуют агентов и не идут («neither starts an agent or a session»), так что ответ ворот остаётся
  непрочитанным, и это должно попасть в «what did not run» (`:139`). Для `retired` нужны «the user's saved words»
  (`:117`), а у ребёнка без пользователя есть только инструкция родителя, и скрипт не может проверить, чьи это слова
  (`check.mjs:302-303`). Маршрут не останавливается, но ответ держится на допущении. См. В4.
- Заметка 13. Дефекта нет. Ворота от хоста не зависят, а `main` адаптера Claude обслуживает и `--against`
  (`plugins/entrust/plugin/skills/claude/scripts/check-skill.mjs:94-95` передаёт `makeSkill`). `external.md:89` называет
  одну папку, `main` принимает несколько.
- Заметки о скрипте. Подтверждаю: `:258` `reached` не используется; `:467-468` превращает любой сбой `preserved` в
  «bad call» с кодом 2 (шапка `:9` обещает 2 только «on a bad call»); ответ на непотерянную строку игнорируется (G5b).
  Добавляю К3: итог `ok` при выходе 1.
- E180 в заметках («`:403`, `:407`, `:424-425`») верно. В самой записи ISSUES адреса сдвинуты на строку, см. §5.

## 3. Вопросы владельцу

- **В1 (выбор; К8).** На этом репозитории каждый Create и Change оставляет `scorecard.md`. Варианты:
  - (а) обновить D7: каждый Create и Change становится исследовательским прогоном с папкой, и scorecard копится для
    правила линз и для отбора вопросов;
  - (б) scorecard входит в запись, только если у прогона есть другой файл записи (`sources.md`, `rounds.md`) или
    прогон запускал сессии, а иначе остаётся в каталоге прогона. Тогда правило «last two runs» и отбор вопросов
    работают только на таких прогонах.
  Прочитано: D7, D12, D13, `reflection.md:82-83`, `:119-124`, `:144-150`, `AGENTS.md:33-42`, `e192/design.md:107-109`.
  Рекомендация, на основе прочитанного: (б) убирает журнал правок, который отвергает D7, и не трогает D12. Но решать
  владельцу.
- **В2 (выбор).** Маршрут Research не оставляет записи: запись определена только для «the skill this run makes or
  changes» (`reflection.md:144-145`), а строка Research говорит «changes no file» (`SKILL.md:21`). По `AGENTS.md:34-35`
  такой прогон не оставляет папки, поэтому правило, отметки и сессии сравнения пропадают вместе с временным каталогом. Так
  и задумано («read-only Research route», `task.md:13`), или исследование навыка должно попадать в запись этого навыка?
  От ответа зависят строка rnd-dense 50 и повторное использование базы (`research.md:69-70`).
- **В3 (факт или выбор).** Модели privacy reader и evaluator. В `SKILL.md:60` evaluator «ordinary», в `:63` privacy reader
  «strongest». Владелец в `real-use/messages.md:23` (п. 9) сказал «the privacy reader is better on Sonnet, and the
  evaluator better on Opus», а в п. 13 (`:32-33`) записано «The question of rnd's models for the privacy reader and the
  evaluator was not answered». Финальный request reader отметил это `not met` и указал «No entry of `ISSUES.md` holds
  the question» (`real-use/final/request-reader.md:16-17`, `:26-31`). На `08ee1d4` записи в ISSUES по-прежнему нет. По
  Facts (`SKILL.md:40`) значение меняется только по слову, называющему новое значение, поэтому это вопрос, а не правка.
- **В4 (выбор).** Ребёнок без пользователя, если ему передали scope без путей, останавливается и возвращает план
  (`SKILL.md:75`). Если же scope нет совсем, он делает названную правку или читает и отвечает (`:76-77`). Получается, что
  родитель, передавший больше контекста, получает меньше работы. Принятый пункт 5 говорит «otherwise it returns its plan»
  (`rnd-research/messages.md:32`). Покрывает ли «otherwise» и случай без scope? Пункт об отсутствии scope добавил автор
  после замечания читателя (`CHANGELOG.md:187`), слова владельца на него нет.
- **В5 (выбор; К6).** Как `unknown` считается, когда план молчит: `false` для каждого утверждения (сейчас), «против
  утверждения, которое делает вердикт» или «вердикт не решён, вопрос владельцу» (как в правиле раунда 13)?
- **В6 (факт).** Покрывает ли «keep the seven questions as they stand» (п. 9, `goals-2.md:54`) и то, что вопроса о прошлом
  опыте нет (строка 33 rnd-dense: «how its past experience and its present state shape its reading»)? Вопрос 7
  (`reflection.md:37-38`) называет только нынешнее состояние.

## 4. Наводки и идеи

- **Н1.** В `reflection.md:72-73` на Research: «One that stands is fixed by what earns a line» вне правила маршрута. Только
  «steps 4 and 6» оговорены «where the route takes them». Строка Research «changes no file» стоит выше по течению,
  поэтому до кандидата не дотягивает (требование 2).
- **Н2.** `research.md:3-5` называет путь этого репозитория («`plugins/entrust/evals/review/protocol.md`, which exists only
  in this repository's checkout») на установленной странице, а правило Portable workflows в `AGENTS.md` этого не любит. В
  чужом репозитории «this repository» читается двояко.
- **Н3.** «leave the machine» (`SKILL.md:63`, `:89`): буквально каждый старт субагента отправляет файлы каталога прогона
  (`request.md`, `answers.md`) провайдеру модели. Буквальный читатель может требовать privacy reader перед каждым
  агентом. Ни один шаг не говорит, когда `sources.md` и `scorecard.md` входят в запись (E186 № 13/14 держатся).
- **Н4.** На Research ответ пишется на шаге 9, то есть после аудитора. Аудитор увидит ответ, только если «report» из
  метода (`research.md:141-150`) лёг в каталог прогона или транскрипт (`reflection.md:46-47`). Свежую сверку самого ответа
  со словами пользователя на Research ничто не гарантирует (требование 31).
- **Н5.** Ретро: каталог прогона временный (`SKILL.md:32`), а ретро «after a use of rnd» (`reflection.md:128`) ищет его
  позже. Где его найти, не сказано (E186 № 29 держится). Правило линз читает scorecard прошлых прогонов, место которого не
  названо (E186 № 15).
- **Н6.** `check.mjs` считает длину описания в единицах UTF-16. 600 эмодзи печатаются как «1200 characters» и
  проваливают правило 10 (`ran`, проба `b/emoji`). Спецификация говорит о символах. Редкий вход.
- **Н7.** Если frontmatter в CRLF (Windows с autocrlf, а `.gitattributes` в репозитории нет), выдаётся «no YAML
  frontmatter» трижды (правила 1, 9, 10), и сообщение вводит в заблуждение (`ran`, `b/crlf`). Windows в CI нет.
- **Н8.** Шапка `:12` перечисляет, что не читается, но пропускает ссылки с заголовком и в угловых скобках (проба
  координатора, регулярное выражение `:143`).
- **Н9.** Окно цитаты `:402` смотрит только вперёд (строки `line … line+4`), а при `:0` берётся последняя строка файла.
  Если одно из двух распоряжений строки неверно, теряется вся строка и печатается новый шаблон `moved` (G6). Это
  консервативно и не дефект.
- **Н10.** Удалённый или изменённый скрипт ворота не видят (только Markdown), а Change включает «a script's behaviour
  changed» (`SKILL.md:19`). Это несут request reader и аудитор через дифф (`reflection.md:47`). Поддержанное «оставить».
- **Н11.** `SKILL.md:84-85` («Where they differ from these steps, they win») против Facts и Agents. На этом репозитории
  противоречия, меняющего поведение, не нашёл: Fan-outs (`AGENTS.md:69-72`) согласован с шагом 2 и `default`, а «Research
  runs» обсуждается в К8. Поддержанное «оставить».

## 5. Маршруты: шаги в том порядке, в каком их встречает сессия

Общая преамбула для всех маршрутов: выбор маршрута `SKILL.md:14-22`, Terms `:24-34`, Facts `:36-42`, Agents `:44-66`
(запуск `:48-49`, модели `:50-53`, таблица `:55-64`, «Act on each mark» `:66`), With no user `:68-77` (только для
ребёнка), язык `:81-82`.

**Create, переписывание** (все шаги):

1. `:84-85` — прочитать `AGENTS.md` и `CLAUDE.md`.
2. `:86-102`:
   - сохранить сообщения и план (`:86-88`), привратник приватности (`:88-90`);
   - пункты плана `:91-99`: агенты `:92` по строкам `:57-64` (fresh reader, dispositions reader, auditor, request reader,
     privacy reader; critic of the rule и evaluator, если работа их запускает); линзы предлагаются по
     `reflection.md:82-84` (from zero `:94`, prior art `:95` при строке `sources.md`, прочитанной частично, evidence `:93`,
     combinations `:96`, critic of direction `:97`); источники `:93-95` → `research.md:30-42`, `reflection.md:147-149`;
     уходящие разделы `:96`; остановка раундов `:97-98`; оценка `:99`;
   - ждать слова `:101-102`, actor user.
3. `:103-105`:
   - запустить принятые from zero и prior art («after the plan's word, before step 3», `reflection.md:94-95`);
   - выбор пользователя `reflection.md:112-115`: выбранное до шага 3 становится изменённым планом и снова идёт к
     пользователю;
   - скопировать `<dir>` в `<base>` и писать по `writing.md:5-27`.
4. `:106-109` → `check.mjs main` (`:442-502`) и `rules` (`:206-266`) или `claude/scripts/check-skill.mjs`; повторять до
   выхода 0 после каждой правки.
5. `:110-111` → fresh reader `writing.md:41-49`: `stops`, `guesses`, `two readings` → правка по `writing.md:5-14` (снова
   шаг 4); `idle` → отчёт (`:49`).
6. `:112-118` → `main --against` (`:463-488`) → `preserved` (`:371-431`); распоряжения в `<file>`; повторять до выхода 0.
7. `:119-123` → читатель распоряжений: `does not hold` → восстановить или спросить пользователя → снова шаг 6 (`:123`).
8. `:124-130`:
   - request reader: `request.md` по `reflection.md:12-13`, бриф `:10-21`; ответ правкой → шаги 4 и 6 (`:126-127`;
     шага 7 нет, см. К5) или отчёт;
   - `answers.md` `reflection.md:23-38` → аудитор `:40-68` → «What a mark makes you do» `:70-78`: правка → шаги 4 и 6
     или отчёт;
   - линзы шага 8 (evidence `:93`, critic of direction `:97` по первому условию, combinations `:96` после аудитора) →
     пользователь выбирает (`:112-115`);
   - scorecard `:117-124`;
   - privacy reader до входа `sources.md` и `scorecard.md` в запись (`SKILL.md:88-90`; `reflection.md:144-155`); какой шаг
     переносит их в запись, не сказано.
9. `:131-140` → отчёт, включая предложение ретро (`:140`).

**Create, новый навык.** Те же шаги без 6 и 7 (`:18`). На шаге 3 копии нет («For a skill that exists», `:104`). From zero
и prior art не выполняются (`reflection.md:94-95`). На шаге 8 после правки повторяется только шаг 4.

**Change.** Все шаги. Fresh reader нужен только если правка добавляет шаг, маршрут или файл (`:57`). Prior art — если
Change сделан из-за источника, которого нет в `sources.md` или который новее (`reflection.md:95`). Пункт об уходящих
разделах (`:96`) не применяется.

**Repair.**

1. `:84-85`.
2. Шаг 3 `:103-105`: плана нет, поэтому линз нет; копия `<base>`.
3. Шаг 4 `:106-109`.
4. Шаг 6 `:112-118`. Если ворота перечислили строку → это Change, возврат к шагу 2 (`:20`), дальше путь Change; на
   переход наталкиваются К2 и К7.
5. Иначе шаг 9 `:131-140`.

**Research.**

1. `:84-85`.
2. Шаг 2 `:86-102`:
   - агенты: critic of the rule `:59`, evaluator и confirmer `:60`, auditor `:61`, privacy reader `:63` (если что-то
     уходит с машины), линза evidence `reflection.md:93`;
   - request reader нет (`:62`);
   - сессии только по слову (`research.md:8-9`).
3. Работа по `research.md` в порядке `:9-13`:
   - framing `:15-28`, prior work `:30-42`, material `:44-59`, controls `:61-74`;
   - правило и critic of the rule `:76-92`;
   - set up `:94-106`, run `:108-122`;
   - assess (evaluator, confirmer) `:124-139`;
   - report `:141-150`, privacy `:152-156`.
4. Шаг 8 `:124-130`: request reader пропускается; `answers.md`, аудитор, линзы шага 8, scorecard (запись не определена,
   см. В2).
5. Шаг 9 `:132`: «for Research, the answer and the evidence it rests on».

**Retro.**

1. `:84-85`.
2. Шаг 2: аудитор и request reader (`default`), evidence по предложению, privacy reader.
3. Работа по «A retro» `reflection.md:126-140`:
   - аудитор читает список той сессии (`:130-132`);
   - evidence (`:133`);
   - request reader по транскрипту той сессии (`:134-135`, `:12-17`);
   - строки `part` и `not met` идут в отчёт (`:136-137`);
   - строки scorecard (`:137-138`) → запись (`:144-147`) через privacy reader (`:152-155`).
4. Шаг 9.

**Петли.**

- Repair, ворота перечислили строку → шаг 2 (`SKILL.md:20`).
- `does not hold` → восстановить → шаг 6 (`:122-123`).
- Находка request reader (`:126-127`) или аудитора (`reflection.md:72-73`) → шаги 4 и 6.
- Второе условие critic of direction → предложение «after that round … before step 3» (`reflection.md:97`); шага,
  который его стартует, нет (E196).

## 6. Требования 1–16, 28–44, 47 (`work/requirements.md`)

| № | Где выполнено (`met: read`), или чего не хватает |
|---|---|
| 1 | `SKILL.md:21`, `:5-6` |
| 2 | `SKILL.md:21` («changes no file»); `:76-77`. Наводка Н1 |
| 3 | `research.md:19-25` |
| 4 | частично, К9 (`research.md:69-71`, `:111-112`) |
| 5 | `AGENTS.md:8`; `research.md` в установленном rnd. Наводка Н2 |
| 6 | `research.md:74`, `:87-88`, `:120-121` |
| 7 | `research.md:116-117`, `:120-121`, `:129-131`, `:138-139` |
| 8 | `research.md:55`, `:134-135` |
| 9 | `research.md:145-146` |
| 10 | `research.md:69-70` |
| 11 | `research.md:18`, `:147` |
| 12 | `SKILL.md:73-75`; см. В4 |
| 13 | `SKILL.md:6-7`; поведение не наблюдалось (проверка B9 закрыта владельцем) |
| 14 | фиксированного числа проверки выбора нет нигде; выполнено отсутствием |
| 15 | закрывающего шага нет; `SKILL.md:20`, `:131-140` |
| 16 | `research.md:129-131`; добавка «false» — К6 и В5 |
| 28 | по сути выполнено (`research.md:96-101`, `:63-64`; D5), отдельной строки нет (поправка к заметке 1) |
| 29 | `SKILL.md:48`; критиков качества и архитектуры нет, это принял владелец (B22, D13) |
| 30 | `SKILL.md:48-49`, столбец Start `:55-64` |
| 31 | `reflection.md:18-19` (request reader), `:44-45`, `:56-58` (аудитор); на Research — Н4 |
| 32 | `SKILL.md:124-130`, `:61-62`, `:140`; D12 |
| 33 | частично: `reflection.md:29-38`, нынешнее состояние в `:37-38`, прошлого опыта нет; В6 |
| 34 | `reflection.md:97`, `:99-100` |
| 35 | `SKILL.md:22`; `reflection.md:126-140` |
| 36 | `research.md:30-42`; `SKILL.md:93-95`; `reflection.md:95` |
| 37 | `SKILL.md:4-5`, `:16-22` |
| 38 | касается того, как строили навык, а не строки навыка; `writing.md:7-8` («a source the plan names»), `research.md:35-41`; «where experience comes from» закрыто (B33, `goals-2.md:44`) |
| 39 | `writing.md:9-10`, `:41-49` (второго чтения нет); `research.md:76-92` |
| 40 | `SKILL.md:97-98` |
| 41 | `SKILL.md:32`, `:63`, `:88-90`; `reflection.md:144-150`. Последствия — К8 и В2 |
| 42 | `reflection.md:86-89`, `:97` (остановка: «with no pass before the user answers»); E196 |
| 43 | `writing.md:49` |
| 44 | `SKILL.md:61` |
| 47 | `reflection.md:87-89`, `:149-150`; нумерованные итерации задаёт только `AGENTS.md:36`, а побеждает он по `SKILL.md:84-85` |

## 7. Известные дефекты на `08ee1d4`

- **E197 держится.** `SKILL.md:126-127` — «answer each that stands, and each `part`, `not met` and `unknown` row, with a
  change, after which steps 4 and 6 / run again», повторного чтения нет. `:135` — «each agent's marks, or why it did not
  run;». `reflection.md:136` — «Every `part` and `not met` of the request reader goes into the report», `unknown` нет.
  Адреса записи разрешаются. Расширение — К5.
- **E196 держится.**
  - `SKILL.md:92`: «each agent whose condition holds or can come to hold in the planned work».
  - `reflection.md:82`: «the plan names each whose condition holds or can come to hold».
  - `reflection.md:97`: «on the second, the plan offers it after that round, to start after its word, before step 3».
  - Стартуют линзы только `SKILL.md:103` («First start each lens … before step 3») и `:129` («… at step 8»).
  Адреса разрешаются.
- **E194 держится по трём названным примерам.** В списке чтения аудитора нет правил (`reflection.md:42-48`), хотя вопрос
  и таблица о них (`:53`, `:59`). У «the rule and its marks» линзы evidence (`:93`) нет места в папке сессии, а линзу
  предлагают в ретро (`:133`). `SKILL.md:8` («collecting feedback from sessions») против строки Retro (`:22`). Все 70 меток
  по одной не проверял.
- **E188 держится по тексту** (`SKILL.md:28`, `:107`, `:114` в той же форме). Поведение подтверждено сессией только в
  записи, на старой версии, а сессий мне запускать нельзя.
- **E186.** Адреса привязаны к `603e30f` (запись так и говорит). Обе метки `hit` раунда 13 держатся: № 4 (`SKILL.md:38`
  «in `<dir>`» рядом с `:41` «each in any file») и № 13 (`reflection.md:144-147` ↔ `AGENTS.md:33-35`, замкнутое
  определение; К8 его расширяет). № 9 (сообщения и план — один файл или два), по-видимому, снят: «in a file»
  (`SKILL.md:86`). Остальные по одной не переносил.
- **E185 держится** (`ran`): `--installed` и несуществующая папка дают выход 2 и «--installed does not contain …»; то же с
  `--against`. Адрес `:461` и ссылка на `:465` разрешаются.
- **E183 в записанном виде не держится.** `rnd/SKILL.md:191` не существует (140 строк). Судей, закрывающего шага и
  `result.md` нет, старты принадлежат таблице Agents. Остаток («an agent the plan does not name … the privacy reader»)
  сужен: план называет агентов, чьё условие «can come to hold» (`SKILL.md:92`), а `:88-90` прямо стартует privacy reader.
  `CHANGELOG.md` (0.52.3) пишет, что две реальные сессии запустили аудитора сами. Это прочитано, не проверено. Запись
  стоит закрыть или переписать, и это решает владелец ISSUES.
- **E180 держится по сути** (`ran`, проба `m/`). Цитата «The model for every reader is chosen by weight.» отвечает строке
  «The dispositions reader takes the ordinary model.» (общие слова «model», «reader»), и факт «ordinary» теряется. В
  строке из двух частей «Wait at most ten minutes … ; then stop and report» ответ «Stop and report once the reviewer has
  answered.» проходит, а «ten minutes» теряется. Адреса записи сдвинуты на строку: правило теперь `:292-293` (запись
  говорит `:293-295`), проверка `:403` и `:407` (запись — `:404` и `:408`). Проверка по частям (`:296-299`, `:423-426`)
  сужает дефект до одного общего слова на часть.

## 8. Что запускал и что не охватил

Всё запускал я сам, в рабочем дереве или во временном каталоге `/tmp/tmp.x7rqc7xBwH` (сделан `mktemp -d`). Ни одного
файла репозитория не менял: `git status --short` пуст.

- `node <skill-dir>/scripts/report.mjs lines …/review.json` — выход 0.
- `check.mjs` на границах:
  - имя: 64 символа — 0, 65 — 1;
  - описание: 1024 — 0, 1025 — 1;
  - тело: 498 и 499 строк — 0, 500 строк — 1 (и с последним переводом строки, и без него);
  - 600 эмодзи — 1, «1200 characters»;
  - CRLF — 1, «no YAML frontmatter»; без frontmatter — 1;
  - повторённый ключ — 1, «duplicate key»;
  - `description: |` — 1, «unsupported continuation»;
  - пустое описание — 1.
- Ворота:
  - `g/`, `h/` — выход 1, перечислены `teh`→`the`, две опечатки в строке, одно из двух `Recieve`; строка, стоящая в
    соседнем навыке, не перечислена;
  - `k/`: G5 — выход 1 при итоге `ok`; G5b — 0; без `--dispositions` — 1;
  - `m/` — 0, «3 answered»: E180 и `retired` по пункту списка;
  - `m/` с одним неверным из двух `moved` — 1;
  - `s/` (короткие строки таблицы) — 0, «0 line(s) lost».
- `node …/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --installed plugins/entrust/plugin` — 0, 8 из 8.
- `node plugins/entrust/plugin/skills/claude/scripts/check-skill.mjs plugins/entrust/plugin/skills/rnd` — 0, 12 из 12.
- Ворота rnd против его неизменённой копии с `--installed` — 0.
- E185: `…/skills/nosuch --installed plugins/entrust/plugin` — 2; без `--installed` — 1 («no SKILL.md»); с `--against` и
  `--installed` — 2.
- `node scripts/skills.test.mjs` — 0 (12 из 12, 78 страниц, 16 навыков).
- `node plugins/entrust/evals/skill-check.test.mjs` — 0 (24 из 24).

Заимствованных прогонов нет. Пробу координатора со ссылками с заголовком и в угловых скобках не повторял и упоминаю как
его (Н8).

Не охвачено:
- поведение сессий: ни одна сессия не запускалась, всё о том, что делает сессия, — `read`;
- адаптеры Codex и OpenCode;
- 19 строк E186 и 70 меток E194 по одной;
- корневой `DECISIONS.md` (кроме D3 по `discussion.md`);
- история папок исследований сверх процитированных файлов;
- направления других помощников.
