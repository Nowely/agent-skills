# Помощник по направлению «необходимость»: отчёт

Объект: `plugins/entrust/plugin/skills/rnd/` на `08ee1d4`, всё добавлено. Все пути — в рабочем дереве `wt-08ee1d4`.
`SKILL.md`, `references/…` и `scripts/check.mjs` — под этим каталогом; `ISSUES.md`, `DECISIONS.md`, `CHANGELOG.md`,
`evals/…` и `research/…` — под `plugins/entrust/`, и там же сокращения `rnd-dense/`, `rnd-research/`,
`session-retro/`, `real-use/` = `research/2026-11-28-rnd-dense/`, `…-rnd-research/`, `…-session-retro/`,
`research/2026-11-29-real-use/`; `claude/…`, `codex/…` — под `plugins/entrust/plugin/skills/`; `scripts/skills.test.mjs`,
`AGENTS.md` и файлы с пометкой «корневой» — в корне. Требования — по номерам `work/requirements.md` координатора. Всё, что говорит о том, что страница заставляет агента делать, — `read`: сессий я не запускал и не
читал их транскриптов.

Итог одной строкой: почти каждый механизм страницы опирается на слово владельца или на прогон, но заметная часть этих
слов не попала в `task.md`/`discussion.md`/`requirements.md` координатора (поправка К1) — без них эти механизмы
ошибочно ушли бы владельцу как «никем не требуемые». Без чьего-либо слова остаются: первая половина четвёртого пункта
«With no user», правило языка, около 25 пунктов `research.md` (из них шесть — оговорки), опция `skips` и
symlink-защиты `check.mjs`. Повторы одного факта в двух-четырёх местах — четыре случая на страницах навыка и шесть
внутри `research.md`.

## 1. Кандидаты

### N1. Комментарий к поблажке на опечатку называет страховку, которой в rnd нет, и на Repair её ничто не заменяет

- Место: `scripts/check.mjs:277-278` — «changed into its neighbour (`affect`, `effect`) passes that test only when the
  old word was the last of its» / «kind in the tree; the quality read is what catches it.»
- Что не так и для кого. `respelt`/`oneSlip` (`:329-354`) нужны маршруту Repair: тест
  `evals/skill-check.test.mjs:143-150` с причиной «the route for a typo or a link runs this list, so an edit of that kind
  that listed a line would have no route left». Комментарий признаёт дыру (настоящее слово, заменённое соседним, проходит)
  и называет страховку — «the quality read». Такого чтения в rnd нет: в навыке слово «quality read» стоит только здесь
  (`grep -rn -i "quality read"` по `rnd/`); строка перенесена из check.mjs до плотной переписки (`git show
  a06e7ee^:.../check.mjs`, строка 279), когда в rnd был quality critic (CHANGELOG 0.49.0: «has a quality critic, a
  check and a verifier judge the result»; 0.52.0 удаляет страницу critics). На Repair (`SKILL.md:20`: шаги «1, 3, 4, 6,
  9») не идёт ни fresh reader (`:57`: «Create; a Change that adds a step, a route or a file»), ни auditor (`:61`:
  «every route but Repair»). Вход → путь → результат: правка на Repair, меняющая `affect` на `effect` в строке, где
  старое слово было единственным → `respelt` засчитывает её как опечатку → ворота дают 0 потерянных → ничто её не
  читает. Пробой (ниже, §8) `preserved` на такой паре вернул `lost= []`.
- Уровень: `ran` (поведение поблажки) + `read` (отсутствие чтения на Repair; устаревшая ссылка).
- Требование: нет номера; принцип корневого `AGENTS.md` «a page says what the code does» (Design principles).
- Опровержение. Repair — «an edit the request names» (`SKILL.md:20`): правку называет сам пользователь, так что
  риск — только правка, которую агент сам счёл опечаткой; это снижает вес до несрочного. Тест `:143-150` («a value one
  letter away» → listed) ловит лишь случай, когда старое слово ещё есть в дереве. Записи в `ISSUES.md` нет.
- Наименьшая правка: в комментарии назвать то, что есть: на Repair поблажку ничто не читает, на Change дифф читает
  auditor (`references/reflection.md:47`). Новый механизм не нужен, пока владелец не решит, что такая подмена на
  Repair должна ловиться.

### N2. Модель оценщика (`ordinary`) расходится со свидетельством D6 и со словом владельца; вопрос владельцу открыт

- Место: `SKILL.md:60` — «| evaluator, then confirmer | the work runs sessions whose outcomes are marked | default |
  ordinary | [research.md](references/research.md#assess) |».
- Что не так. Ячейка следует правилу `SKILL.md:50-51` («a fixed question against files takes the host's ordinary
  model, its cheap tier»). Но D6, стоящее именно на «Agents», отвергло дешёвый уровень для всех ролей, среди прочего
  потому, что «the case choice and the blind marks ran lighter than their weight» (`DECISIONS.md:75-76`; источник —
  `research/2026-11-28-rnd-dense/rounds.md:94` «The case choice and the blind marks ran on a lighter model than their
  weight.»). Слепые отметки — работа оценщика (`references/research.md:126`). Владелец позже сказал «the evaluator
  better on Opus» (`research/2026-11-29-real-use/messages.md:23-25`, item 9), а item 13 (`:32-33`) фиксирует: «The
  question of rnd's models for the privacy reader and the evaluator was not answered.» Обещание того прогона открыто:
  «[ ] the models of rnd's Agents table for the privacy reader and the evaluator, after item 9: put to the owner
  whether rnd's table follows» (`:46`).
- Уровень: `read`.
- Требование: 22 («The weightier the decision, the stronger the model»).
- Опровержение. Item 9 дан о «line 1's list and line 3's count» того прогона, а не о таблице rnd; по правилу Facts
  (`SKILL.md:40`) значение меняется только по словам, называющим новое значение, — поэтому это вопрос, не правка.
  Для privacy reader (`:63`, `strongest`) item 9 говорит обратное («better on Sonnet»), но там же Sonnet-читатель был
  остановлен ограничениями модели и перезапущен на Opus (`messages.md:48`) — свидетельство в обе стороны.
- Наименьшая правка: вынести владельцу оба значения с этими тремя местами (В2); до ответа ячейки не трогать.

### N3. Условие старта privacy reader стоит в двух местах `SKILL.md` — строке таблицы и шаге 2

- Места: `SKILL.md:63` (строка агента: «a file of the run directory, or a passage attributed to the user, is to enter
  the repository or leave the machine») и `SKILL.md:88-90` — «The run» / «directory is private: before anything of it
  enters the repository or leaves the machine, start the privacy reader» / «on it and wait for its marks.»
- Что не так. По D8 (`DECISIONS.md:96-100`, стоит на «Agents») поведение несёт строка агента, а не фраза, просящая
  его; фраза шага 2 повторяет условие строки. Дальше два исхода, и оба — дефект «одного факта в двух местах»
  (`references/writing.md:14`): если фраза — тот же старт, она лишняя; если она должна запускать читателя, когда план
  его не назвал (тот случай, что E183 оставил открытым: `ISSUES.md:161-163`, «It does not cover an agent the plan does
  not name, which is round 13's Create case (the privacy reader)»), — она спорит с правилом `default` (`:48`: «the
  plan's word starts it»). Собственная работа фразы — только «The run directory is private»: в «Terms» (`:32`) этого
  нет.
- Уровень: `read`.
- Требование: 17, 21.
- Опровержение. E186 (`ISSUES.md:110-113`) показывает, что вокруг старта privacy reader сессия трижды просила слово, —
  то есть место реально проблемное; это довод решить, какое из двух мест — владелец, а не оставить оба.
- Наименьшая правка: «private» перенести в строку «run directory» раздела «Terms»; из шага 2 убрать повтор условия,
  либо, если нужен старт вне плана, сказать это в строке агента (одно место).

### N4. Предложение линзы сказано в `SKILL.md` и повторено в `reflection.md`; E196 показывает цену

- Места: `SKILL.md:48-49` («`offer`: the plan names it as an option, with what it could show, and the user's yes starts
  it.»), `SKILL.md:92` («each agent whose condition holds or can come to hold in the planned work, as its row starts it,
  with its model;») и `references/reflection.md:82-84` — «A lens is offered: the plan names each whose condition holds
  or can come to hold, with what it could show, and» / «none whose own rows of [the scorecard](#the-scorecard) show
  nothing taken in its last two runs. One the user accepts starts» / «when its row says, and no lens reads another's
  return.»
- Что не так: собственная работа абзаца `reflection.md:82-84` — исключение по scorecard и «no lens reads another's
  return»; остальное повторяет `SKILL.md`. E196 (`ISSUES.md:25-39`) цитирует оба места (`SKILL.md:92`;
  `reflection.md:82`) как источник двух времён предложения critic of direction.
- Уровень: `read`.
- Требование: 17; `writing.md:14` («A fact has one place; every other place links it»).
- Опровержение: D17 (`DECISIONS.md:200-203`) отверг как раз второго владельца «when a lens starts» — довод за одно
  место. Само правило «holds or can come to hold» — слово владельца (`research/2026-11-28-rnd-dense/messages.md:62`),
  правка его не трогает.
- Наименьшая правка: `reflection.md:82-84` → «The plan names no lens whose own rows of the scorecard show nothing
  taken in its last two runs, and no lens reads another's return.»

### N5. Как поступать с находкой, сказано дважды: в шаге 8 и в «What a mark makes you do»

- Места: `SKILL.md:125-127` — «Open each finding it returns at its place, and» / «answer each that stands, and each
  `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6» / «run again where the route takes
  them, or name it in the report.»; `references/reflection.md:72-73` — «- Open each finding at its place. One that stands
  is fixed by [what earns a line](writing.md#what-earns-a-line), and» / «steps 4 and 6 run again where the route takes
  them, or it goes to the user in the report.»
- Что не так: одно правило для двух читателей (request reader и auditor) записано дважды с расхождением («fixed by what
  earns a line» есть только во втором). Рядом E197 (`ISSUES.md:13-23`) — о том же месте шага 8.
- Уровень: `read`. Требование: 17; `writing.md:14`.
- Наименьшая правка: сделать первый пункт «What a mark makes you do» общим для находок request reader и auditor; шаг 8
  ссылается на него и оставляет только свою часть (строки `part`/`not met`/`unknown`).

### N6. `research.md:3-5` — установленная страница называет файл только этого репозитория, а тот уже ссылается на метод

- Место: `references/research.md:3-5` — «The general method for research across the marketplace. … An experiment's own
  protocol adds details, such as the review skill's» / «`plugins/entrust/evals/review/protocol.md`, which exists only in
  this repository's checkout.»
- Что не так. Зависимость идёт от протокола к методу: `plugins/entrust/evals/review/protocol.md:3` — «This protocol
  specializes the repository's [research method](../../plugin/skills/rnd/references/research.md)». Обратный указатель
  ничего не даёт читателю установленного rnd в другом репозитории; корневой D3 отверг корневой `RESEARCH.md` потому,
  что «rnd may link nothing outside its installed files» (корневой `DECISIONS.md`, D3) — здесь это не ссылка (кодовый
  спан, правило 12 её не видит), но тот же факт репозитория. «across the marketplace» — та же рамка. Развивает
  заметку координатора 10.
- Уровень: `read`. Требование: 5; корневой `AGENTS.md` «Portable workflows».
- Опровержение: PR 120 велел «Existing live references will move with the method» — это про ссылки на метод (их
  протокол и имеет), а не про ссылку метода на протокол.
- Наименьшая правка: оставить «An experiment's own protocol adds details.»; пример и «across the marketplace» убрать.

### N7. `research.md`: повторы одного факта внутри страницы

Каждый — `read`, требование 17 и `writing.md:14`; правка — оставить одно место.

| Факт | Места |
|---|---|
| частное наблюдение — не утверждение о повторном использовании (треб. 11) | `:18`, `:147`, и `:52` («does not … represent a production population») |
| итоговый вопрос не выдаётся за заданный заранее | `:27-28`, `:148-149` |
| разведка записывает свои изменения | `:27-28` («changes of interpretation»), `:51` («records each change in selection») |
| участнику не дают критериев оценки | `:58-59` (во входах), `:113` (в ходе прогона) |
| не утверждать одинаковый контекст / изоляцию | `:67-68`, `:81-82`, `:101` |
| записать, чего не видно | `:65-66` («explain what cannot be observed»), `:122` |

### N8. Опция `skips` у `skillAt` ничего не меняет на нынешних входах; по правилу Flags решает значение по умолчанию

- Места: `scripts/skills.test.mjs:41` — «skips: agent,» (единственный вызывающий; в тестах `skips` нет: `grep` по
  `plugins/*/evals`, `scripts`); `scripts/check.mjs:47`, `:50`, `:193`, `:194`, `:212`.
- Что делает: `follows`, который передаёт тот же вызывающий (`skills.test.mjs:42`), уже исключает `agents/`, а
  `heldFollows` при переданном `follows` равен ему (`check.mjs:53`) — значит в `held` (`:193-194`) `skips` избыточен;
  действует он только в `:212` (прямые ссылки SKILL.md попадают в `pages`). Ни одна страница навыка не ссылается в
  `plugin/agents/` (`grep`), единственный агентский файл `plugins/entrust/plugin/agents/relay.md` — 26 строк без
  разделов после 100-й, то есть и по правилу 5 он бы прошёл.
- Уровень: `ran` — копия набора без `skips: agent` даёт вывод, идентичный исходному (exit 0, 78 страниц, 12 из 12);
  `read` — остальное.
- Правило: корневой `AGENTS.md` «Flags» («born only with a sentence that names who sets it, why the default cannot
  decide, and what breaks without it; when that sentence cannot be written, the default decides»); «minimalism …
  closing an entry is a real option when its harm is hypothetical».
- Опровержение: `skills.test.mjs:14` заявляет намерение «agent files (plugins/*/plugin/agents/*.md) are not read» — это
  намерение, не поломка; без `skips` прямо прилинкованный агентский файл попал бы в `pages`, и его ссылки проверяло бы
  правило 8 — вреда в этом нет.
- Наименьшая правка (если владелец/координатор согласны): убрать `skips` из `skillAt` (`:47`, `:50`) и три проверки
  (`:193`, `:194`, `:212`), строку `skills.test.mjs:41` и оговорку про агентские файлы в `skills.test.mjs:14`;
  `agent` в `follows` (`:33`, `:42`) остаётся. Иначе — записать для опции предложение по правилу Flags.

### N9. Неиспользуемое связывание `reached` в правиле 12

- Место: `scripts/check.mjs:258` — «… () => walks.flatMap(({ skill, reached }) =>»; в теле `:259-261` `reached` нет.
- Уровень: `read`. `contradicted`: убрать `reached` из деструктуризации. Не блокирует (заметка координатора
  подтверждается).

### N10. У `--installed` нет полного предложения по правилу Flags

- Место: `scripts/check.mjs:46` — «The default installation boundary is the skill's parent. Callers that know a wider
  installed root pass it.»; шапка `:17-20` даёт полное предложение только для `--against` и `--dispositions`.
- Что не так: кто ставит и почему умолчание не решает — есть; «what breaks without it» — нет. Предложение написать
  можно: тест `evals/skill-check.test.mjs:447-470` показывает, что без него общий `check.mjs` роняет правило 12 на
  ссылке на общий файл плагина («unmarked … FAIL  12»), а с ним — exit 0.
- Уровень: `read` (+ тест, прошедший в моём прогоне). Правило: корневой `AGENTS.md` «Flags». Флаг нужен (`needed`).
- Наименьшая правка: одна фраза в шапке: без `--installed` ссылка на общий файл плагина нарушает правило 12, а строка,
  перенесённая в такой файл, считается потерянной.

### N11. Шапка `check.mjs` говорит о коде не то, что он делает

- `scripts/check.mjs:22` — «Each rule's title names what it rests on: the open specification …, or one host's
  documented behaviour.» — у правил 8 (`:235`), 11 (`:255`) и 12 (`:258`) в заголовке основания нет (их основание —
  корневой `AGENTS.md:59-61`, «references linked from SKILL.md … and every link and anchor»).
- `:23-25` — «`rules`, `skillAt` and `LIMITS` are exported, so that …» — экспортов 13; адаптер импортирует 12
  (`claude/scripts/check-skill.mjs:6`), тест — ещё `preserved` (`evals/skill-check.test.mjs:20`). Неиспользуемых
  экспортов нет.
- Уровень: `read`. Не блокирует; принцип «a page says what the code does».

## 2. Механизмы страницы: посылка, вердикт, `instead`

`needed` — со словом владельца, решением, правилом или прогоном; `unknown` — основание только у автора.

| Механизм | Место | Посылка (чьё слово) | Вердикт | `instead` |
|---|---|---|---|---|
| маршрут Repair | `SKILL.md:20` | владелец снял close-out «from the small route» (`research/2026-11-28-rnd-research/messages.md:44-46`; треб. 15) — слово предполагает малый маршрут; тест `evals/skill-check.test.mjs:143-150` | needed | Change (`:19`) — с планом, ожиданием, auditor (D12) и request reader: для опечатки дороже |
| «Facts» | `SKILL.md:36-42` | D15 «rnd is for reflection, the facts it keeps and the record» (`DECISIONS.md:174`; real-use item 11); dense item 16 «a fact is one in `<dir>`» (`rnd-dense/messages.md:72`); корневой D4: владельца спрашивают «only for a value, a merge» (корневой `DECISIONS.md:40`); E186 update: строка Facts — `hit` в сессии (`ISSUES.md:110-113`) | needed | ворота ловят потерянную строку, но не «значение меняется только по словам пользователя» под `moved`; нет |
| fresh reader | `:57`, шаг 5 | треб. 30, 39; D2, D11 | needed; узкое условие для Change («adds a step, a route or a file») — источника не нашёл, авторское | нет: `writing.md:38-39` ведёт сюда же |
| dispositions reader | `:58`, шаг 7 | dense item 11 (22 строки «not held» — `rnd-dense/messages.md:31-32`); E180 (`ISSUES.md:165-176`) | needed | ворота проверяют лишь общее слово (`check.mjs:403`, `:407`) |
| critic of the rule | `:59`; `research.md:89-92` | D2 стоит на «Record before the measured runs»; CHANGELOG 0.52.1: нашёл 3 и 7 ошибок правил | needed | нет |
| evaluator, then confirmer | `:60`; `research.md:126-131` | треб. 7, 16 (confirmer — «a mark that is not confirmed»); CHANGELOG 0.52.1 (31/1/0 против 27/5/0) | needed; модель — N2 | нет в установленных файлах (`evals/review/judge.md` — только репозиторий) |
| auditor | `:61`; `reflection.md:40-68` | D3, D12 | needed | первая таблица частично совпадает с request reader, но читает другое |
| request reader | `:62`; `reflection.md:10-21` | real-use item 13 «include the request reader at delivery» (`real-use/messages.md:32-33`); треб. 31; CHANGELOG 0.52.1 (5 из 5 против 2 из 5) | needed; исключение Research — В3 | первая таблица auditor — свидетельство 0.52.1 показывает, что её не хватает |
| privacy reader | `:63`; `reflection.md:152-155` | корневой `AGENTS.md` «Everything gathered for research is private by default»; D7 | needed; модель — В2; повтор условия — N3 | `AGENTS.md:41` требует «read for privacy», но читателя не определяет |
| линзы (строка) | `:64` | D3; dense item 15 (`rnd-dense/messages.md:61-65`) | needed | нет |
| evidence | `reflection.md:93` | D3; D17 (условие critic называет evidence) | needed | нет |
| from zero | `:94` | D3; dense item 15 («start after the plan's word and before step 3») | needed | нет |
| prior art | `:95` | треб. 36; dense items 15, 17 | needed | нет |
| combinations | `:96` | dense item 17 («combinations starts at step 8, after the auditor returns») | needed | нет |
| critic of direction | `:97` | треб. 34; D9, D17; dense item 19; session-retro item 20 «the threshold of half or more stays» | needed | нет |
| «With no user», п. 1 | `SKILL.md:72` | старый rnd (`git show a06e7ee^:…/SKILL.md`, «your return stands where a step says to tell the user»), принят общим словом (`rnd-research/messages.md:26`); треб. 12 | needed | нет |
| п. 2–3 | `:73-75` | accepted 5 (`rnd-research/messages.md:32`); строка 23 `requirements.md` репозитория (`:51`) | needed | корневой `AGENTS.md` «Fan-outs» — только для этого репозитория |
| п. 4 | `:76-77` | вторая половина — треб. 2; первая — старый `plan.md:192-193` (`git show a06e7ee^`), переформулирован по находке 25 fresh reader (`research/2026-11-28-rnd-dense/04-fresh-reader.md:31`) | первая половина `unknown` → В1 | «neither starts an agent» уже следует из `default` (`:48`) |
| файл сообщений и плана с отметками | шаг 2, `:86-88` | потребители: `request.md` (`reflection.md:13`), таблицы auditor (`:44-45`, `:57-58`), dispositions reader (`:120`), `retired` (`:117-118`), «With no user» (`:73-74`), шаг 9 (`:137-138`); CHANGELOG 0.52.3 (result-3, reading 4); D16 | needed | транскрипт хоста — не на каждом хосте (`research/2026-11-26-skill-creator/13-next.md:217-219`; `reflection.md:46` «where the host keeps one») |
| список уходящего при переписке | `:96` | dense item 12; `retired` по пункту списка (`:117-118`) | needed | нет |
| раунд остановки | `:97-98` | D4; session-retro items 20–21 | needed | нет |
| грубая оценка | `:99` | треб. 25; D5 | needed | нет |
| `sources.md` | `:93-95`; `reflection.md:147-149` | D7; dense item 16; потребитель — условие prior art (`:95`, `:149`) | needed | нет |
| ворота и файл ответов | шаги 6–7 | D15; тест `evals/skill-check.test.mjs:130` («both sessions that followed the page dropped rows»); D8 («the gate's command ran in 18 of 19 recorded Change sessions») | needed | `git diff` показывает удалённое, но не перенос |
| `answers.md` и семь вопросов | `reflection.md:23-38` | D3; треб. 32–33 | needed (пробел «past experience» — заметка координатора 3) | нет |
| scorecard и правило двух прогонов | `reflection.md:82-83`, `:117-124` | D3; dense item 15 «one whose scorecard rows show nothing taken in two runs is left out»; dense item 18 (колонка `effect` убрана) | needed; инертно, где правила не хранят записи (`:146-147`) | нет |
| `rounds.md` | `reflection.md:86-89` | D7, D9; корневой `AGENTS.md:38` | needed | нет |
| правило языка | `SKILL.md:81-82` | нет: `research/2026-11-28-rnd-dense/requirements.md:111` — «no message of the sources above states it»; перенесено из старого rnd | `unknown` → В4 | первая половина — поведение модели по умолчанию (`writing.md:12`) |
| шаг 1 | `:84-85` | старый rnd; треб. 5 | needed | частично хост: корневой файл инструкций он грузит сам, «the files their links open» — нет |

## 3. `references/research.md`: пункты по основанию

63 пункта, три строки таблицы, два вводных абзаца. Требования — номера координатора; «репо N» — строка
`research/2026-11-28-rnd-dense/requirements.md`. Разрешение 23 (dense item 7) позволяет отправить на покой строки
старого rnd, а `research.md` им был к моменту переписки; решение 12 не называет `research.md` среди принятых удалений и
не делает оставшееся обязательным. Маршрут Research не тестировался (треб. 23; репо 8).

| Есть основание | Строки |
|---|---|
| треб. 3, 4, 25 | `:8-9`, таблица `:19-25`, `:71`, `:96-98`, `:111-112` |
| треб. 6, 7, репо 41, 49 | `:63-64`, `:65-66`, `:72-73`, `:74`, `:87-88`, `:104-106`, `:116-117`, `:118-119`, `:120-121`, `:136`, `:143-144` |
| треб. 8, репо 48 | `:55`, `:134-135` |
| треб. 9, 25; D5 | `:145-146` |
| треб. 10 | `:69-70`, `:99-100` |
| треб. 11 | `:18`, `:147` |
| треб. 16 | `:129`, `:130-131` (умолчание «unsaid, it counts as `false`» — авторское) |
| треб. 36; D7 | `:32-33`, `:35`, `:39-40` |
| треб. 39; D2, D4 | `:78`, `:80`, `:85-86`, `:89-92`, `:148-149`; `:49-50` (первая половина) |
| приватность (корневой `AGENTS.md`) | `:42`, `:102`, `:154`, `:155-156` |
| механическое (правило 5 адаптера: разделы после строки 100) | содержание `:9-13` |
| термины | `:3-4` (exploratory / confirmatory) |

Без чьего-либо слова (основание — только перенос метода): `:5-6`, `:17`, `:27-28`, `:36`, `:37-38`, `:41`, `:46-47`
(частично dense 12), `:48`, `:51`, `:52`, `:53-54`, `:56`, `:57`, `:58-59`, `:67-68`, `:81-82` (вторая половина),
`:83-84`, `:101` (вторая половина), `:103`, `:110`, `:113`, `:114-115`, `:122`, `:132`, `:133`, `:137`, `:138-139`,
`:150` — около 35 строк. Из них оговорки «X не доказывает Y», которые ничего наблюдаемого не велят (`writing.md:18`):
`:37-38` (вторая половина), `:52`, `:57`, `:67-68`, `:137`, `:150`. Цена каждой — одна-две строки; без них
теряется предостережение от переоценки в отчёте, которое модель знает (`writing.md:12`). Владельцу — В5. Уровень:
`read`/`judgment`.

## 4. `scripts/check.mjs`: защиты, опции, обёртки

| Механизм | Место | Посылка / вызывающий / тест | Вердикт |
|---|---|---|---|
| `contained`, лексическая часть | `:36`, `:39` | все обходы; тесты `:237`, `:283`, `:326` | needed |
| `contained`, realpath и `catch → false` | `:40-43` | тесты `:411`, `:433` с общими причинами («resolved targets must remain installed»), без прогона; `find plugins -type l` — ни одной ссылки; цена — E185 (`ISSUES.md:115-127`) | правило 12: правдоподобно (установка плагина не унесёт цель симлинка) — `unknown`; `preserved` (`:382-383`, `:386`, `:399`): `unknown` → В6 |
| `skillAt` `bound` | `:47`, `:50`, `:212`, `:494` | `scripts/skills.test.mjs:39`; `ran`: без него из страниц выпадает `plugins/entrust/plugin/README.md` (78 → 77; ссылка из `codex/SKILL.md:193`), и правила 7–8 перестают проверять его ссылки | needed |
| `follows` | `:52` | `skills.test.mjs:42` (чужие папки навыков, README, агенты) | needed |
| `skips` | `:50`, `:193-194`, `:212` | только `skills.test.mjs:41`; `ran`: без него вывод тот же | N8 |
| `installed` | `:51`, `:458-461` | `skills.test.mjs:40`, `check-skill.mjs:36`, тест `:447` | needed |
| `heldFollows` | `:53` | тест `:381` (правило 12 идёт дальше обхода, когда `follows` не дан) | needed |
| отказы `frontmatter`/`scalar` | `:60-104` | шапка `:14-15` («so that no length is counted on a guess»); тест `:50` («a description the reader cannot count» → [1, 2, 9, 10]); `ran`: 16 SKILL.md используют только plain, `>-` и вложенный `metadata:` | needed как замысел; ветви `>`, кавычки, дубль ключа, отступы — входа нет, цена мала, оставить |
| `listed` и ссылка на каталог | `:159-164`, `:173-174` | находка 7 владельца к PR 118 (`research/2026-11-26-skill-creator/13-next.md:193-195`); реальный вход — terse (`rewrite/SKILL.md:63`, `rethink/SKILL.md:23`, `references/rules.md:21`); тесты `:314`, `:347` | needed |
| `held` против `walk` | `:167-199` | тест `:347` («and is not added to the walk») | needed |
| `respelt`/`oneSlip` | `:329-354` | Repair; тест `:143` | needed; комментарий — N1 |
| `stands` с десятичными | `:313-320` | находка 2 владельца к PR 118 (whole-token); тесты `:303`, `:359`, `:370`, `:401` | needed |
| `parts` | `:309-310` | тест `:186` («a pilot session answered a row of two facts with the place of one») | needed |
| окно «within five lines» | `:401-402` | теста на границу нет; `ran`: +4 принято, +5 отказ; у числа нет причины | `unknown` → наводка Н4 |
| `quote.length <= 12` | `:405` | теста нет; `ran`: цитата из 11 знаков с общим словом отказана; единственная защита сверх одного общего слова (E180) | needed по E180; теста не хватает |
| `onlyLinks`, порог 12 знаков | `:305`, `:417` | `ran`: удалённая строка оглавления не перечислена; короткие заголовки покрыты тестом `:130` («a file deleted») | needed |
| `apart`/`excluded` | `:377`, `:382` | тест `:265` («a run kept its copy … inside the folder it checked») | needed |
| `near` (соседние навыки как носители) | `:380-381` | тест `:326` («a stray notes.md silently stood for a disposition») | needed |
| место `moved` — файл, несущий строку сейчас | `:400` | находка 1 владельца к PR 118; тест `:283` | needed |
| `before()` — только снимок каталога | `:322-327` | E179 (переносимость, PR 118); тест `:277` | needed |
| ошибка в строке ответов → exit 1 | `:361`, `:487` | тест `:152` («free word») | needed |
| `try/catch` в `rules` → «threw» | `:262-264` | теста нет; держит остальные правила в выводе; адаптер повторяет (`check-skill.mjs:78-80`) | needed, мало |
| `catch` в `main` → usage, exit 2 | `:467-468` | тест `:214` («no base» → exit 2); ловит и любой другой сбой | needed; ширина — наводка Н6 |
| инъекции `main({ check, makeSkill, describe })` | `:442` | `claude/scripts/check-skill.mjs:95` | needed |
| экспорты (13) | — | адаптер — 12 (`check-skill.mjs:6`), `skills.test.mjs:22` — `skillAt`, тест `:20` — `preserved`, `rules`, `skillAt` | все используются; шапка — N11 |
| `--against`, `--dispositions` | `:17-20` | предложение по Flags есть | needed |
| `--installed` | `:46` | N10 | needed |

## 5. Поправки к заметкам и требованиям

- **К1. В задаче не хватает слов владельца, на которых стоят механизмы.** `discussion.md` берёт только решения,
  «стоящие на» rnd, а `references/skill.md` ревью определяет задачу как «the owner's words on what the skill is for,
  with the decisions recorded about it». Не вошли: D15 (`DECISIONS.md:174`, основание «Facts» и записи), D16 (`:186`,
  «One session's finding is enough to change rnd» — основание «A failure a run showed» в `writing.md:7`), D13, D14;
  корневой D4 (корневой `DECISIONS.md:40`: значение и слияние — владельцу; основание Facts `:40-41` и ожидания шага 2);
  dense items 14–19 (`rnd-dense/messages.md:60-81`: правила старта линз, исключение по scorecard, prior art на
  переписке, combinations после auditor, `sources.md` через privacy reader, critic of direction «somewhat more often»);
  session-retro items 6, 17, 20, 21 (`session-retro/messages.md:23-25`, `:49-50`, `:57-70`); real-use items 5, 9, 11,
  13, 14 (`real-use/messages.md`). Из `requirements.md` репозитория не вошли строки 23–24 (`:51-52`), 41 (`:89`),
  47–49 (`:95-97`), 51 (`:104`), 53 (`:111`). Без них строки таблицы из §2 ушли бы владельцу как «никем не требуемые».
- **К2. Заметка 1 (треб. 28).** `research.md:63-64` («never call it instruction-free because one skill was absent») —
  не «обратное по тону», а носитель строки репо 41 («never assume it lacked the skill», PR 120; PR 118, находка 6).
  Треб. 28 по существу несут `:96-98` (обычная конфигурация хоста) и `:101` (без отдельной изоляции); строки, которая
  говорила бы его прямо, нет — оставить вопросом поведения, а не дефектом.
- **К3. Заметка 5.** Строка 41 несётся `research.md:63-64`; 48 — `:134-135`; 49 — `:120-121` и `:72-73`. Строки 47
  (floor) и 24 (читатели источников) носителя не имеют: их страницы (`checks.md`, `analysis.md`) удалены по dense item
  12. Строка 53 (язык) — без слова владельца.
- **К4. Заметка 7.** «or on Research the answer» (`reflection.md:16-17`) достижимо только в ретро использования, которое
  было Research (на шаге 8 Research строка request reader не выполняется), и для него нужно. Вопрос — в самом
  исключении (В3).
- **К5. Заметка 12.** Происхождение п. 4: старый `plan.md:192-195` (`git show a06e7ee^`), переформулирован по находке
  25 fresh reader (`research/2026-11-28-rnd-dense/04-fresh-reader.md:31`). Accepted 5 говорит «otherwise it returns its
  plan» (`rnd-research/messages.md:32`).
- **К6. Заметка 13 («у шага 6 замены нет»).** Замена есть в коде: `main` адаптера принимает `--against` и строит навык
  через `claudeSkillAt` (`claude/scripts/check-skill.mjs:95`; `check.mjs:467`); тест `evals/skill-check.test.mjs:467`
  (`hostBefore`) проходит без `--installed` в плагине с манифестом. Страница её не называет (`SKILL.md:107-109`,
  `:114`); `--installed` для шага 6 нужен общей команде, а не адаптеру.
- **К7. Последняя заметка по скрипту.** Общих для двух дел функций больше: ещё `skillAt` (как `makeSkill`), `read`,
  `inside`.

## 6. Вопросы владельцу

- **В1. П. 4 «With no user»** (`SKILL.md:76-77`). Без scope и при инструкции, называющей правку, ребёнок делает её
  шагами 3, 4 и 6 — также когда правка меняет инструкцию (Change по `:19`): без плана, без fresh reader, dispositions
  reader и auditor, вопреки D12 («auditor runs on every Change») и шире accepted 5 («otherwise it returns its plan»).
  Без первой половины ребёнок вернул бы план, а родитель получил бы слово пользователя. Делать ли так названную правку
  без scope, или возвращать план? Прочитано: старый `plan.md:192-195`, accepted 5, D12, CHANGELOG 0.52.0 (там
  упомянута только вторая половина).
- **В2. Модели privacy reader и evaluator** (`SKILL.md:63`, `:60`): N2. Сохранить таблицу или следовать item 9?
- **В3. Request reader на Research.** Строка (`:62`) исключает Research, хотя владелец велел «include the request
  reader at delivery» (real-use item 13) без исключений, а бриф уже знает, как читать ответ Research
  (`reflection.md:17`). Цена — один агент на strongest модели на каждый Research.
- **В4. Правило языка** (`SKILL.md:81-82`): слова владельца нет (`requirements.md:111` репозитория). Первая половина —
  поведение модели по умолчанию (`writing.md:12`); вторая («the skill's files in the language of the skills beside it,
  else the user's») работу несёт. Оставить вторую, первую убрать?
- **В5. Пункты `research.md` без слова** (§3). Отправить на покой сейчас по dense item 7 (хотя бы шесть оговорок и
  повторы N7) или ждать отложенного теста Research (репо 8)?
- **В6. Защиты от симлинков в воротах** (`check.mjs:382-383`, `:386`, `:399`) и `catch → false` в `contained`
  (цена — E185). Прогона, где сессия сделала симлинк, нет; ни одного симлинка в `plugins/`. Закрыть как
  гипотетический вред (минимализм) или оставить?

## 7. Наводки и идеи

- **Н1.** Шестая таблица auditor (`reflection.md:63-64`) без набора отметок, и её не читает ни одно правило «What a
  mark makes you do»; она часть D3 («17 of the old page's 20 parts»).
- **Н2.** Колонки scorecard «what only this part found» и «outcome» (`reflection.md:122`) внутри rnd никто не читает
  (исключение по двум прогонам читает «what stood or was taken»); их читатель — владелец (D15, «a part of rnd goes
  when a use shows it idle»).
- **Н3.** Ценность `answers.md` меряется дважды: строка ответов в scorecard (`reflection.md:124`) и подсчёт в «What a
  mark makes you do» (`:77-78`); обе служат треб. 33.
- **Н4.** «within five lines» (`check.mjs:291`, `:401-402`) — число без причины и без теста на границе (тесты-помощнику).
- **Н5.** Взаимная изоляция request reader и auditor сказана трижды: `reflection.md:17-18`, `:50-51`, `:134-135`.
- **Н6.** `catch` в `main` (`check.mjs:467-468`) делает любой сбой `preserved` «bad call» с exit 2.
- **Н7.** `skills.test.mjs:13-14` — «README.md … is checked as a link target and not followed», но с `bound: plugin`
  README плагина entrust входит в `pages`, и правила 7–8 проверяют его собственные ссылки (§4, `ran`).
- **Н8.** Пункты шага 9 частично перекрываются: «what was promised or started and is left open» и «each part of the
  plan … that the file does not mark done» (`SKILL.md:137-138`); «what was checked» и «what did not run».
- **Н9.** Умолчание «unsaid, it counts as `false`» (`research.md:131`) — авторское; вместе с critic of the rule
  (`:89-92`, вопрос «leave either undecided») это два механизма на один пробел, но критик идёт только на
  confirmatory, так что умолчание работу несёт.

## 8. Что запускал и что не охватил

Запускал я, в `wt-08ee1d4`; писал только в `mktemp -d` (`/tmp/tmp.47ewcdvrwN`) и в этот отчёт. `git status
--porcelain` после — пусто.

- `node scripts/skills.test.mjs` — exit 0, «78 pages read, 16 skills; 12 of 12 passed».
- `node plugins/entrust/evals/skill-check.test.mjs` — exit 0, «all 24 passed».
- `node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --installed
  plugins/entrust/plugin` — exit 0, 8 of 8, 4 файла.
- Копии `scripts/skills.test.mjs` в `mktemp -d` с абсолютными импортами: исходная, без `bound: plugin`, без
  `skips: agent`, без обоих — все exit 0; без `bound` — 77 страниц вместо 78 (выпал
  `plugins/entrust/plugin/README.md`); без `skips` — вывод идентичен.
- Проба `preserved` в `mktemp -d`: цитата «The timeout» (11 знаков) — «the quote is too short to find»; цитата на 4
  строки ниже названной — принята, на 5 — отказ; удалённая строка-оглавление — не перечислена; `affect` → `effect`
  при единственном старом слове — `lost= []`.
- Только чтение: подсчёт форм frontmatter во всех 16 SKILL.md; `grep` ссылок на каталог и в `plugin/agents/`;
  `find plugins -type l` (пусто); `git log -S` и `git show a06e7ee^:…` (история сжата в коммиты релизов).
- `node <skill-dir>/scripts/report.mjs lines …/review.json` — exit 0 (адреса блоков).

Прогоны координатора не заимствовал; его пробы в `notes.md` не перепроверял, кроме тех, что повторены выше.

Не охвачено: ни одной сессии и транскрипта — всё, что страница заставляет делать, это `read`; статус записей E186,
E188, E194, E196 на `08ee1d4` (направление поведения); `writing.md` — только по ходу; ветви `frontmatter` по одной
(кроме подсчёта форм); проверка у адаптера Codex (её нет в `codex/scripts/`); записи прогонов (`rounds.md`, `returns/`)
дальше файлов сообщений и нескольких строк, названных выше.
