# Этап 2: пути и потребители

34 ключа автоматического вида по check.mjs. Для каждой альтернативы прослежен результат до потребителя. Этап добавил в находки о тестах три незакреплённые ветви: нумерацию повторных заголовков (:134), отказы «is not a file» (:404) и «too short» (:405).

- `b8b78beeb3f45205bc88` check.mjs:51 / check.mjs:51 — result across alternatives for installed — /findings/5
- `a25feee70d3d6c369bf9` check.mjs:78 / check.mjs:78 — result across alternatives for n.length === 1 — settled: Свёртка по YAML: одиночный перевод строки — пробел, n переводов — n-1; описание самого rnd прочитано как 521 знак (logs/reviewer-runs.txt:12).
- `c6c7710e0d5ca3de58d7` check.mjs:79 / check.mjs:79 — result across alternatives for raw === ">" — settled: `>` оставляет завершающий перевод строки, `>-` нет, как в YAML; правило 10 и сводка считают длину после trim (check.mjs:251, :437), так что в объекте обе формы дают одно число. Адаптер в правиле 2 считает без trim (check-skill.mjs:50) — вне diff, разница в один знак.
- `e1e87097d2ad054d0ee4` check.mjs:109 / check.mjs:109 — result across alternatives for lines[0] === "---" — settled: Без frontmatter телом считается весь файл (check.mjs:109-110); правила 1, 9, 10 тогда падают на «no YAML frontmatter» (check.mjs:62), так что навык не проходит молча.
- `7c204ac9fe2dd4315fed` check.mjs:110 / check.mjs:110 — result across alternatives for end < 0 — settled: То же ветвление, что e1e87097: смещение тела 0 без frontmatter, иначе за закрывающей строкой.
- `f1303a294dc0b42720ba` check.mjs:115 / check.mjs:115 — result across alternatives for text === "" — settled: Пустое тело — 0 строк, иначе число строк без одного завершающего перевода; сводка самого rnd: body 128/499 (logs/reviewer-runs.txt:12).
- `9177aa40d940fc63d502` check.mjs:134 / check.mjs:134 — result across alternatives for n — /findings/13
- `f36f456dfef08d4690ac` check.mjs:162 / check.mjs:164 — result across alternatives for dest && fs.existsSync(dest) && fs.statSync(dest).isDirectory() — settled: Каталог даёт свои Markdown-файлы, иначе сама цель; закреплено случаем набора (skill-check.test.mjs:314).
- `dda5064a8f5f3caa3ee8` check.mjs:168 / check.mjs:168 — result across alternatives for d && contained(skill.installed, d) && skill.follows(d) — settled: Раскрытие только внутри установки и по `follows`, иначе цель как есть; тот же случай набора :314 и :347.
- `cad246548c20325dd3bc` check.mjs:174 / check.mjs:174 — result across alternatives for from === skill.file — /ideas/6
- `b79ef8354e8eb473e9f3` check.mjs:201 / check.mjs:201 — result across alternatives for !fs.existsSync(dir) — settled: Нет каталога — пустой список; иначе рекурсия. Потребители — правило 11 и список сохранности.
- `6d28810abc704cc6b1a6` check.mjs:202 / check.mjs:202 — result across alternatives for f.isDirectory() — settled: Каталог обходится рекурсивно; символическая ссылка не каталог для dirent и не обходится (случай набора :411).
- `6ddfa3cd087feb1d0f00` check.mjs:202 / check.mjs:202 — result across alternatives for f.isFile() && f.name.endsWith(".md") — settled: Берутся только обычные файлы .md.
- `144997577a794a0d71eb` check.mjs:222 / check.mjs:222 — result across alternatives for typeof fm.name === "string" && /^[a-z0-9-]+$/.test(fm.name) — settled: Нестроковое имя даёт нарушение с его JSON; правило 9 для того же случая сообщает пустое имя (check.mjs:243) — оба правила падают, навык не проходит.
- `589e1660d1a13a49fb4f` check.mjs:227 / check.mjs:227 — result across alternatives for n < LIMITS.bodyLines — /findings/13
- `3f8e0d74420270e585af` check.mjs:243 / check.mjs:243 — result across alternatives for typeof fm.name === "string" — settled: См. 14499757: нестроковое имя читается как пустое и нарушает правило 9.
- `7dc87c836b5e23ab3bd7` check.mjs:251 / check.mjs:251 — result across alternatives for typeof fm.description === "string" — /findings/10
- `b851247b5624120c6efe` check.mjs:253 / check.mjs:253 — result across alternatives for d.length <= LIMITS.description — /findings/13
- `bdcc4d04894f52357e37` check.mjs:384 / check.mjs:384 — result across alternatives for isSkill — settled: Для одного навыка читаются и соседние папки с SKILL.md, для папки навыков — её навыки: удалённый дубль, чей владелец — страница соседа, не потерян (writing.md:53; случай набора :326).
- `a4a951b44137da5f04b9` check.mjs:392 / check.mjs:393 — result across alternatives for dispositions && fs.existsSync(dispositions) — settled: Отсутствующий файл ответов читается как пустой, и об этом печатается note (check.mjs:470; случай набора :228).
- `f2c6632c1d8a2c56e407` check.mjs:396 / check.mjs:396 — result across alternatives for answer.kind === "moved" — /ideas/9
- `ecf8654920f0f0f641ac` check.mjs:402 / check.mjs:402 — result across alternatives for fs.existsSync(place) && fs.statSync(place).isFile() — /findings/4
- `c514ca9e7a5a2815e7cb` check.mjs:404 / check.mjs:405 — result across alternatives for window === null — /findings/12
- `7e913d20be76ead9065c` check.mjs:405 / check.mjs:406 — result across alternatives for quote.length <= 12 — /findings/12
- `2aa7b4561d9f47ef6db9` check.mjs:406 / check.mjs:407 — result across alternatives for !stands(window, quote) — /findings/4
- `c5223f72a44c042e85ce` check.mjs:407 / check.mjs:408 — result across alternatives for answer.kind === "moved" && longWords(line).size && !shared — /questions/1
- `d23ebe0e89781ca6f801` check.mjs:408 / check.mjs:409 — result across alternatives for answer.kind === "retired" && within(root, place) — /findings/1
- `9045b973e427d0466364` check.mjs:414 / check.mjs:414 — result across alternatives for files.includes(same) — settled: Если файла строки больше нет, `here` пуст и `respelt` не срабатывает: строка удалённого файла всегда кандидат (случай набора :139).
- `e1687647a9b01b40a18e` check.mjs:427 / check.mjs:427 — result across alternatives for candidate.parts.length — /findings/0
- `b077ba541826b608829e` check.mjs:437 / check.mjs:437 — result across alternatives for typeof v === "string" — settled: Нестроковое значение даёт 0 в сводке; правила сообщают о нём отдельно.
- `e1e753cfc2a470baa338` check.mjs:485 / check.mjs:485 — result across alternatives for lost.length — /findings/2
- `fb4b0324343ecf6eb766` check.mjs:487 / check.mjs:487 — result across alternatives for lost.length || problems.length — /findings/2
- `dc6241039d4556d684f7` check.mjs:498 / check.mjs:498 — result across alternatives for bad.length — settled: В режиме формата слово и счётчик `failed` выбираются по одному `bad.length` (check.mjs:497-498), расхождения, как в gate, нет.
- `b682e418f432c171d20a` check.mjs:501 / check.mjs:501 — result across alternatives for failed — settled: Код 1 при любом упавшем навыке, включая каталог без SKILL.md (check.mjs:493); что это не код 2, сказано в находке installed-missing-dir.
