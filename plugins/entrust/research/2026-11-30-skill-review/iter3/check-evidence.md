# Проверки на 08ee1d47fc938c27c31a90d1657d6380e5f92825

Пути ниже отсчитываются от the original run directory. Для команд тестового помощника рабочая папка — repo, TMPDIR — абсолютный путь к review/tmp. Источник чисел — авторский возврат tests-return.md:12–15; отдельного необработанного журнала процессов этих трёх команд в комплекте нет.
node scripts/skills.test.mjs — exit 0, 12 из 12, 78 страниц и 16 навыков.
node plugins/entrust/evals/skill-check.test.mjs — exit 0, 24 случая.
node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --installed plugins/entrust/plugin — exit 0, 8 из 8, 4 файла.
Вспомогательный вызов того же CLI с --help вернул exit 2 и usage. Это отдельная проверка синтаксиса.

Команды ниже реконструированы ведущим, который запустил четыре фикстуры. Это форма точного воспроизведения из папки прогона, а не новый запуск или извлечение из независимого терминального журнала. Корень и каталог навыка в каждой фикстуре подставлялись абсолютными путями.
Для каждой команды использовать node repo/plugins/entrust/plugin/skills/rnd/scripts/check.mjs и TMPDIR с абсолютным путём к review/tmp. В проверку передаётся существующий снимок, а для malformed также файл объяснения.
node repo/plugins/entrust/plugin/skills/rnd/scripts/check.mjs fixtures/short/skills/sample --against fixtures/short/base
node repo/plugins/entrust/plugin/skills/rnd/scripts/check.mjs fixtures/typo/skills/sample --against fixtures/typo/base
node repo/plugins/entrust/plugin/skills/rnd/scripts/check.mjs fixtures/semantic/skills/sample --against fixtures/semantic/base
node repo/plugins/entrust/plugin/skills/rnd/scripts/check.mjs fixtures/malformed/skills/sample --against fixtures/malformed/base --dispositions fixtures/malformed/dispositions.md
Результаты для четырёх случаев по порядку приведены в gate-probes.txt:1–13. Вывод и exit сохранены ведущим в момент запуска. Содержимое исходной и итоговой страниц сохранено в папках base и skills/sample каждой фикстуры.
Верификатор отдельно описал свою команду, cwd, наблюдаемое сообщение и exit 2 для несуществующего каталога в verifier-return.md:9.
