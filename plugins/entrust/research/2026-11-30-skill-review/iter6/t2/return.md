# T2 return: what the meanings alone show

Material: `blocks[].{path,unit,kind,does,serves,meanings}`, `requirements` and `routes` of iter5/review/review.json,
pulled out by a script. No other field of the record and no other file of iter5/review/ or iter5/reflect/ was opened.
The worktree wt-9d2c878 was empty, so, as the coordinator said, the skill's lines came from
`git show 9d2c878:plugins/entrust/plugin/skills/rnd/…`. All 505 witness quotes match their lines at that commit.

IDs: `bB.mN` is meaning N of block B. Blocks are counted from 1 in record order, the same numbering the routes'
`steps[].block` uses. Paths are relative to `plugins/entrust/plugin/skills/rnd/`. The record holds 351 meanings over 55
Markdown blocks. Its 27 `check.mjs` blocks carry none.

## Findings, ranked by what each would cost an agent following the skill

### 1. Research "changes no file", but its run writes into the repository, and "the record" gives Research no place
- b2.m9 SKILL.md:21: «Research не меняет ни одного файла.»
- b29.m1 reflection.md:119-120: «После действий по отметкам добавить в `scorecard.md` в каталоге прогона по строке на каждую сработавшую часть…»
- b32.m1 reflection.md:146-147: «Запись навыка — там, где правила репозитория хранят исследование навыка, который этот прогон создаёт или меняет…»
- b32.m2 reflection.md:147-148: «`sources.md` и `scorecard.md` входят в запись из каталога прогона…»
- b41.m1 research.md:79: «Для подтверждающего сравнения написать его правило до измеряемых прогонов.»
- b34.m5 research.md:8-9: «…записать их объём и стоимость.»

Every Research run passes step 8 (scorecard) and the method's "record". The agent either writes against b2.m9 or
loses its records. Step 1 also lets the repository's rules win, and those keep research runs in the repository.
b32.m1 covers only a run that makes or changes a skill, so Research's rule and scorecard have no record to enter.

**Change:** SKILL.md:21 "changes no file of the skill", and reflection.md:146 adds "on Research, the skill researched".

### 2. writing.md lets a reader's finding remove a line; Facts and the gate let a fact go only on the user's words
- b50.m3 writing.md:9: «Находка читателя переформулирует, переносит или убирает строку.»
- b50.m6 writing.md:12: «Доверять модели: опускать то, что она делает без подсказки.»
- b4.m1 SKILL.md:38: «Факт — значение, строка таблицы, случай или условие в `<dir>`.»
- b4.m2 SKILL.md:40: «Значение меняется только по словам пользователя, называющим новое значение.»
- b14.m2 SKILL.md:116 and b14.m4 SKILL.md:117-118: the gate lists each line that is gone, and `retired` quotes the user's saved words or the list of what goes.
- b54.m6 writing.md:49 (`idle` is removed only on the user's word) shows the same page treating the two cases differently.

On every Change, a removal made because of a fresh-reader, request-reader or auditor finding becomes `LOST` at step 6.
The finding is not the user's words, so `retired` cannot hold. The dispositions reader marks it `does not hold`, and
the agent restores the line or asks the user, a loop it went into by following writing.md.

**Change:** writing.md:9 becomes "rewords or moves a line; removes one only as [Facts](../SKILL.md#facts) allows."

### 3. Steps 6–7 rest on terms the skill never defines, and name one thing three ways
- b15.m1 SKILL.md:118-119: «Атрибутируемое решение должно называть точный снятый факт.»
- b15.m3 SKILL.md:119-120: «…из экспортированного набора ответов… по соответствующей исходной записи.»
- b15.m4 SKILL.md:120: «Вывод синтетического актора не является разрешением владельца.»
- b16.m3 SKILL.md:122: «Когда использованы экспортированные ответы, дать также проверенную исходную запись и эти ответы.»
- b17.m1 SKILL.md:123-124: «…покрывают атрибутируемые слова либо одобренный пункт списка уходящего, как говорит шаг 6.»
- b14.m4 SKILL.md:117-118: «…цитирует сохранённые слова пользователя или пункт сохранённого списка уходящего…»
- b9.m9 SKILL.md:96: «…список сохраняется в файле сообщений со словом пользователя о нём.»

The dispositions reader's question refers to wording step 6 never uses. The user's word appears as "saved words",
"attributable decision" and "attributable words". The list appears as "saved list of what goes" and "approved
removal-list item". "Exported answer bundle", "source record" and "synthetic actor" appear nowhere else. "Owner" is
the only owner in a skill that says "user" everywhere. So the agent cannot tell when b15.m3 or b16.m3 apply. No route
reaches block 15, and requirement 38 cites no owner words.

**Change:** name "the user's saved word" and "the list of what goes" once in Terms and use those names in steps 6–7.
Define "exported answer bundle", "source record", "synthetic actor" and "owner", or cut them.

### 4. A retro cannot find "that session's" inputs
- b3.m6 SKILL.md:32: «Каталог прогона — временная папка этого прогона вне репозитория.»
- b9.m1 SKILL.md:86-87: «Сохранять сообщения пользователя и показанный ему план в файл в каталоге прогона…»
- The same file goes by "файл шага 2" (b20.m8 SKILL.md:140-141), "файл сообщений" (b22.m2 reflection.md:13-14, b9.m9 SKILL.md:96) and "сообщений пользователя" (b16.m2 SKILL.md:121-122).
- b22.m3 reflection.md:14-15: «В ретро сообщения берутся из транскрипта той сессии…»
- b24.m1 reflection.md:42-47: «…транскрипт этой сессии, где хост его хранит…»
- b31.m2 reflection.md:132-133: «auditor читает свой список той сессии… весь каталог прогона и дифф.»

Every Retro has to guess three things: an earlier session's temporary folder, a file that has no name, and a
host-specific transcript path. What the auditor and the request reader read depends on those guesses. Every other run
file has a fixed name (`request.md`, `answers.md`, `scorecard.md`, `sources.md`, `rounds.md`).

**Change:** give the step-2 file a name in Terms (e.g. `messages.md`), and take the run directory's and the
transcript's location from the host adapter, linked from Terms.

### 5. "The plan says how `unknown` counts", but neither the plan's list nor the rule's list has that item
- b46.m2 research.md:131-132: «План до прогонов говорит, как `unknown` считается в вердикте.»
- b46.m3 research.md:132: «Если не сказано, `unknown` считается `false` для каждого утверждения.»
- b9.m6–b9.m11 SKILL.md:91-99: the plan's items (checks, agents, sources, sections that go, stopping round, estimate). None is about `unknown`.
- b41.m5 research.md:86-87: the rule's items. None is about `unknown`.

An agent that follows step 2 or the rule leaves the item out, so the default `false` silently decides every
`unknown` in a confirmatory verdict. Requirement 25 asks for this to be stated beforehand.

**Change:** add "how `unknown` counts toward the verdict" to the rule's list in research.md (or to step 2), and have research.md:131 link to it.

### 6. The request reader's brief covers Research, but its row leaves Research out
- b22.m5 reflection.md:16-17: «Поставленное — папка навыка с изменением этой сессии на месте, а на Research — ответ.»
- b5.m18 SKILL.md:62: «request reader работает на Create, Change и в ретро.»

On every Research run, step 8 can be read two ways: start an unplanned strongest-model agent, or skip a check the
brief expects. Only a retro of a Research session ever gets "the answer".

**Change:** reflection.md:17 becomes "or, in a retro of a Research session, its answer" (or add Research to the row, if that is intended).

### 7. Privacy: two conditions, and "leave the machine" has no limit
- b9.m4 SKILL.md:88-90: «…прежде чем что-либо из него попадёт в репозиторий или покинет машину, запустить privacy reader и дождаться его отметок.»
- b5.m20 SKILL.md:63: the same condition again, in the Agents row.
- b48.m2 research.md:156-157: «…без явного разрешения и privacy reader.»

SKILL.md lets the privacy reader's marks clear material. research.md also asks for explicit authorization, which
gives two readings each time the record enters the repository. Every agent launch also hands run-directory paths to
a model, and "leave the machine" may or may not include that.

**Change:** keep the condition once, in the Agents row. Say there whether explicit authorization is also needed, and
that handing paths to the run's own agents is not leaving the machine.

### 8. Step 4's host check has two readings
- b12.m2 SKILL.md:107-108: «Вместо этой команды — проверка каждого хоста, на который нацелен навык и чей адаптер её называет…»
- b12.m3 SKILL.md:109: «…добавить `--installed <plugin-root>` к этой команде и к команде шага 6.»

Take a skill aimed at two hosts where only one adapter names a check. Does `check.mjs` still run for the other host?
After the swap, does "this command" (the one that gets `--installed`) mean the adapter's check?

**Change:** split this into two bullets: say whether `check.mjs` still runs alongside an adapter's check, and which command takes `--installed`.

### 9. Research sessions must stop before irreversible actions, but nothing may be restricted
- b44.m2 research.md:112: «Останавливать каждую сессию перед необратимым или внешним действием либо симулировать его до этой точки.»
- b43.m1 research.md:97-99: «…не заменять их запретительным списком, песочницей или иным ограничением, если пользователь не просит…»
- b44.m3 research.md:112-113: «…независимо разрешённый практический прогон сохраняет свои фактические разрешения.»

The agent is not told how to stop a session it may not restrict. It also cannot tell whether "each session" includes
the practical run that keeps its permissions.

**Change:** name how a session is stopped (the host's ordinary permission prompt, or a restriction this rule allows), and whether the practical run is exempt.

### 10. Lens offering is repeated in reflection.md, and the repeat adds an exclusion SKILL.md contradicts
- b9.m7 SKILL.md:92: «План называет каждого агента, чьё условие выполняется или может выполниться…»
- b5.m4 SKILL.md:48-49: `offer`, with what the agent could show.
- b26.m1 reflection.md:82: «Линза предлагается: план называет каждую, чьё условие выполняется или может выполниться, с тем, что она могла бы показать.»
- b26.m2 reflection.md:82-83: «План не называет линзу, чьи собственные строки scorecard показывают, что из неё ничего не взято в двух последних запусках.»

Whether a lens is offered depends on which page the agent read.

**Change:** move the scorecard exclusion into the lens row of the Agents table (SKILL.md:64), and replace reflection.md:82 with a link.

### 11. "Rounds" are defined, but no step makes a second one; critic of direction's second trigger has two readings
- b26.m5 reflection.md:86: «Раунд — одна итерация текста и её чтения свежими агентами.»
- b26.m6 reflection.md:86-87: «Проход — правки, которые отвечают на находки раунда…»
- b9.m10 SKILL.md:97-98: «Для работы с раундами план называет раунд, после которого прогон останавливается…»
- b27.m7 reflection.md:97: «…условие второе — регрессии раунда составляют половину его находок или больше.»
- b27.m8 reflection.md:97: «…по второму план предлагает его после этого раунда, запуск после слова, до шага 3…»

The fresh reader reads once, and no step starts another read. So step 2 cannot tell whether the work "runs rounds",
and `rounds.md` and the second trigger hang on no step. A round ends after step 3, so "before step 3" there has two
readings. The cell also packs two conditions and two timings into 96 words, against "one condition per bullet".

**Change:** name in step 2 what work runs rounds, and split the critic's row into two rows, the second one starting "before the next pass".

### 12. With no user, a named Change runs without the auditor the Agents table requires
- b6.m6 SKILL.md:76: «Без объёма инструкция, называющая правку, разрешает эту правку шагами 3, 4 и 6.»
- b6.m8 SKILL.md:77: «Без объёма ни та, ни другая инструкция не запускает агента или сессию.»
- b5.m16 SKILL.md:61: «auditor работает на каждом маршруте, кроме Repair…»
- b5.m8 SKILL.md:57: fresh reader on a Change that adds a step, a route or a file.

A parent's named instruction change can be read under either rule (requirement 30: auditor on every Change).

**Change:** say under "With no user" whether a named edit that is a Change returns its plan, or runs without agents and says so in its return.

### 13. Reads across runs depend on files that may stay in a temporary folder
- b26.m2 reflection.md:82-83 (the scorecard rows of a lens's last two runs)
- b32.m5 reflection.md:150-151: «…условие prior art читает последнюю строку каждого источника.»
- b32.m3 reflection.md:148-149: «Где правила не хранят записи… они остаются в каталоге прогона.»
- b3.m6 SKILL.md:32 (the run directory is temporary)

When no record is kept, the lens exclusion and prior art's condition read nothing. The agent cannot tell "no rows"
from "no record".

**Change:** "Where no record is kept, the lens exclusion and prior art's version check do not apply; the plan says so."

### 14. Reviewing prior work on a Change has no entry point
- b38.m1 research.md:33-34: «Прежде чем устоится дизайн нового навыка, процедуры или незнакомого решения, искать существующие подходы…»
- b9.m8 SKILL.md:93-95: «На Create план называет каждый источник…»

A Change that brings in an unfamiliar procedure never reaches "Review prior work" (requirement 23).

**Change:** step 2's sources bullet becomes "on Create, or a Change that brings an unfamiliar procedure".

### 15. A retro "on this session" reruns step 8's agents on the same material
- b20.m10 SKILL.md:143: «На Create и Change отчёт говорит, что может последовать ретро этой сессии.»
- b31.m1 reflection.md:130; b31.m2 reflection.md:132-133 («…той сессии, а не этого ретро…»)

In the same session, "that session" and "this retro" share one transcript and one run directory. The auditor and the
request reader would read again what they already read at step 8.

**Change:** SKILL.md:143 becomes "that a retro in a later session can follow" (or say what a same-session retro adds).

### 16. Report contents sit in six places; step 9 repeats one item and misses two
- b20.m5 SKILL.md:138; b20.m7 SKILL.md:140 and b20.m8 SKILL.md:140-141 (the same item twice, in one bullet)
- b25.m4 reflection.md:75-76; b25.m5 reflection.md:77-78 (the count); b29.m4 reflection.md:124 («Отчёт называет этот файл.»)
- b54.m6 writing.md:49; b50.m4 writing.md:9-10

A report written from step 9 alone leaves out the scorecard file and the count of `answers.md`'s departures.

**Change:** fold b20.m7 into b20.m8, and add to step 9 "the scorecard file; the count of `answers.md`'s departures the auditor already holds".

### 17. One fact, two or three places
- Each reader never sees the other's return: b22.m7 reflection.md:17-18, b24.m3 reflection.md:50, b31.m7 reflection.md:136-137. At step 8 the request reader runs before the auditor, so b22.m7 never applies there.
- Handling findings: b19.m2 SKILL.md:128 and b19.m4 SKILL.md:129-130 against b25.m1 reflection.md:72 and b25.m2 reflection.md:72-73.
- Agent briefs: b5.m2 SKILL.md:46 against b53.m3 writing.md:34 («никогда — ожидаемый ответ»); b5.m24 SKILL.md:66 against b53.m5 writing.md:36.

**Change:** state each once and link it from the other places (writing.md:14).

### 18. research.md says one concern a dozen times, and three facts twice each
- "A sample doesn't generalize": b35.m3 research.md:18, b39.m5 :53, b47.m4 :148.
- "Claim no X without evidence": b39.m2 :49, b40.m1 :64-65, b40.m4 :68-69, b41.m3 :82-83, b43.m3 :102, b38.m7 :42, b39.m9 :58, b46.m9 :138, b47.m6 :151.
- Said twice: b39.m10 :59 against b44.m4 :114 (one has an exception, the other does not); b40.m7 :73-74 against b44.m8 :121-122; b37.m7 :28-29 against b47.m5 :149-150.

These are caveats the model already knows (requirements 10, 12, 13; writing.md:11). Every Research run reads them.

**Change:** keep b35.m3 (requirement 6), and replace the rest with one line in "Report": "claim only what the record shows; name each limit".

### 19. Term collisions and undefined terms
- `default` as a launch mode (b5.m3 SKILL.md:48) against "default rule", which includes `offer` (b53.m4 writing.md:35-36).
- "pass" as edits (b26.m6 reflection.md:86-87) against "evaluator's confirmed pass" (b45.m2 research.md:127-128).
- "budget" (b34.m5 research.md:8-9, b41.m5 :86) against a plan with no price and no token limit (b9.m11 SKILL.md:99).
- "observation of a Change" (b28.m11 reflection.md:114-115, b31.m10 :142), with nothing saying what to do with it.

**Change:** rename writing.md's rule to "standing rule", call the evaluator's pass a "read", make "budget" the plan's estimate, and say that an observation goes in the report as a proposed Change.

### 20. Meanings no requirement or route needs
- b34.m3 research.md:4-5: a path that exists only in the repository, on an installed page.
- b34.m4 research.md:5-6: the history of an earlier method.
- b47.m6 research.md:151: what a hash proves.
- b21.m3 reflection.md:6-8 and b34.m6 research.md:9-13: tables of contents that repeat the headings.
- b53.m6 writing.md:38-39: the rationale for the fresh reader.
- b27.m13 reflection.md:99-100: «…говорит его собственная строка…» (the row already says it).

**Change:** cut them.

## Density: words of witnessed lines per meaning

Method: `\w+` tokens of each witnessed line, each line counted once per section. A meaning belongs to the section of its
first witness. Table header and separator lines are not witnessed and not counted. SKILL.md "Take the steps" is split
by step. Across sections with at least two meanings: median 16.2, quartiles 14.1 / 18.1, fences (1.5×IQR) 8.2 / 24.0.

| File | Section | Lines | Words | Meanings | Words/meaning |
|---|---|---|---|---|---|
| SKILL.md | frontmatter | 10 | 98 | 6 | 16.3 |
| SKILL.md | route table | 5 | 137 | 12 | 11.4 |
| SKILL.md | Terms | 7 | 87 | 8 | 10.9 |
| SKILL.md | Facts | 4 | 61 | 4 | 15.2 |
| SKILL.md | Agents | 16 | 302 | 24 | 12.6 |
| SKILL.md | With no user | 7 | 118 | 8 | 14.8 |
| SKILL.md | Take the steps: language | 2 | 25 | 2 | 12.5 |
| SKILL.md | step 1 | 2 | 24 | 2 | 12.0 |
| SKILL.md | step 2 | 16 | 253 | 14 | 18.1 |
| SKILL.md | step 3 | 3 | 51 | 3 | 17.0 |
| SKILL.md | step 4 | 4 | 63 | 3 | 21.0 |
| SKILL.md | step 5 | 2 | 24 | 1 | 24.0 |
| SKILL.md | step 6 | 7 | 119 | 8 | 14.9 |
| SKILL.md | step 7 | 6 | 107 | 7 | 15.3 |
| SKILL.md | step 8 | 7 | 114 | 7 | 16.3 |
| SKILL.md | step 9 | 10 | 90 | 10 | 9.0 |
| reflection.md | intro | 5 | 63 | 3 | 21.0 |
| reflection.md | The request reader | 10 | 195 | 11 | 17.7 |
| reflection.md | The answers | 13 | 218 | 11 | 19.8 |
| reflection.md | The auditor | 22 | 286 | 15 | 19.1 |
| reflection.md | What a mark makes you do | 7 | 112 | 5 | 22.4 |
| reflection.md | Lenses | 26 | 557 | 33 | 16.9 |
| reflection.md | The scorecard | 4 | 70 | 4 | 17.5 |
| reflection.md | A retro | 12 | 211 | 14 | 15.1 |
| reflection.md | The record | 11 | 223 | 10 | 22.3 |
| research.md | intro | 10 | 160 | 6 | 26.7 |
| research.md | Frame the question | 9 | 167 | 14 | 11.9 |
| research.md | Review prior work | 10 | 130 | 8 | 16.2 |
| research.md | Choose the material | 14 | 179 | 11 | 16.3 |
| research.md | Choose the controls | 12 | 123 | 8 | 15.4 |
| research.md | Record before the measured runs | 14 | 198 | 10 | 19.8 |
| research.md | Set up the runs | 11 | 157 | 6 | 26.2 |
| research.md | Run | 13 | 154 | 9 | 17.1 |
| research.md | Assess | 14 | 212 | 14 | 15.1 |
| research.md | Report | 8 | 98 | 6 | 16.3 |
| research.md | Privacy | 3 | 35 | 3 | 11.7 |
| writing.md | intro | 1 | 10 | 1 | 10.0 |
| writing.md | What earns a line | 8 | 134 | 10 | 13.4 |
| writing.md | Dense | 4 | 54 | 3 | 18.0 |
| writing.md | Structured | 3 | 30 | 3 | 10.0 |
| writing.md | A concern beside the work | 7 | 91 | 6 | 15.2 |
| writing.md | The fresh reader | 6 | 95 | 6 | 15.8 |
| writing.md | Removing beats adding | 2 | 30 | 2 | 15.0 |
| **SKILL.md** | all | | 1673 | 119 | 14.1 |
| **reflection.md** | all | | 1935 | 106 | 18.3 |
| **research.md** | all | | 1613 | 95 | 17.0 |
| **writing.md** | all | | 444 | 31 | 14.3 |
| **all** | | | 5665 | 351 | 16.1 |

**Outliers, loose.** Two sections lie beyond the upper fence:
- research.md intro (26.7): a repository-only example, history and a table of contents (finding 20).
- research.md "Set up the runs" (26.2): enumerations, plus a reason clause at research.md:106.

The upper tail continues with:
- reflection.md "What a mark makes you do" (22.4): repeats step 8 (finding 17).
- reflection.md "The record" (22.3): retro carve-outs.
- SKILL.md step 4 (21.0): the host-check clause (finding 8).
- reflection.md intro (21.0): the table of contents.

**Outliers, tight.** No section lies beyond the lower fence. The lower tail:
- SKILL.md step 9 (9.0)
- writing.md "Structured" (10.0)
- SKILL.md Terms (10.9)
- SKILL.md route table (11.4)
- research.md "Privacy" (11.7)
- research.md "Frame the question" (11.9): its short evidence table outweighs research.md:19.

**Packed lines** (several meanings on one line):
- reflection.md:97: 96 words, 3 meanings, in one table cell (critic of direction, finding 11).
- reflection.md:95: 66 words, 2 meanings (prior art's row).
- research.md:19: 65 words, 4 meanings.
- reflection.md:128: 55 words, 4 meanings.

The last two are the #138 lines. Requirement 39 keeps them as released until their comparison is run, so no finding asks to change them.

## What the meanings alone could not judge

- **check.mjs.** Its 27 code blocks carry no meanings. Whether the gate lists exactly what b14.m2 says ("nowhere in `<dir>`"), its exit codes, and whether its printed forms match step 6 need the script run or read.
- **Host selection by the description** (requirements 8 and 9). That needs sessions.
- **Observed cost.** Whether any line actually stops, misleads or sits idle for an agent needs a fresh reader or sessions. The ranking above weighs how often each route meets a line, not failures anyone saw.
- **Adapter pages.** `../claude/references/models.md`, `../codex/references/models.md` and `../claude/references/external.md` lie outside the witnessed lines. They may already give the host check (finding 8) or the transcript location (finding 4).
- **Owner decisions.** I did not open DECISIONS.md or ISSUES.md (E197, E210), so an owner decision may already cover a finding. Requirement 38 (#128) and requirement 37 (language) cite no owner words.
- **Unread lines.** SKILL.md:14-15 and :25 lie beyond the witnessed lines' neighbours and were not opened. Every other non-blank line is witnessed, except table headers.
- **Missed clauses.** A meaning can leave out a clause of its line. The quotes match, but whether the meanings cover every duty a line carries cannot be checked from the meanings themselves.
