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
