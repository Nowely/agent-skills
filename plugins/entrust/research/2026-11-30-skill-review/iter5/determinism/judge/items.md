## Item 1
X: Навык называется rnd.
Y: Имя навыка — `rnd`.
Lines:
   2| name: rnd

## Item 2
X: Навык создаёт навык для агента или меняет его: SKILL.md, описание, references и скрипты, в том числе из рабочего процесса или сессии и при починке после отзыва или неудачного прогона.
Y: Описание навыка: он создаёт навык для агента или меняет его (SKILL.md, описание, справочные страницы и скрипты), в том числе делает навык из рабочего процесса или сессии и чинит его после отзыва или неудачного прогона; ещё он исследует навыки — работает ли навык, выполняет ли свои требования, лучше ли другого и почему не сработал; он не для ревью кода, пул-реквеста или правки текста навыка, не для объяснения, как навык устроен, не для прогона готовых eval без вопроса, который нужно решить, не для сбора отзывов из сессий и не для улучшения текста, написанного для людей.
Lines:
   3| description: >-
   4|   Creates a skill for an agent or changes one: its SKILL.md, description, references and scripts, including
   5|   making one from a workflow or a session and fixing one after feedback or a failed run. Also researches skills:
   6|   whether one works, meets its requirements or beats another, and why it failed. Not for reviewing code, a pull request or a
   7|   change to a skill's text, explaining how a skill works, running existing evals with no question to decide,
   8|   collecting feedback from sessions, or improving a text written for people.

## Item 3
X: Описание навыка: он создаёт навык для агента или меняет его (SKILL.md, описание, справочные страницы и скрипты), в том числе делает навык из рабочего процесса или сессии и чинит его после отзыва или неудачного прогона; ещё он исследует навыки — работает ли навык, выполняет ли свои требования, лучше ли другого и почему не сработал; он не для ревью кода, пул-реквеста или правки текста навыка, не для объяснения, как навык устроен, не для прогона готовых eval без вопроса, который нужно решить, не для сбора отзывов из сессий и не для улучшения текста, написанного для людей.
Y: Навык также исследует навыки: работает ли навык, отвечает ли требованиям, лучше ли другого и почему он не сработал.
Lines:
   3| description: >-
   4|   Creates a skill for an agent or changes one: its SKILL.md, description, references and scripts, including
   5|   making one from a workflow or a session and fixing one after feedback or a failed run. Also researches skills:
   6|   whether one works, meets its requirements or beats another, and why it failed. Not for reviewing code, a pull request or a
   7|   change to a skill's text, explaining how a skill works, running existing evals with no question to decide,
   8|   collecting feedback from sessions, or improving a text written for people.

## Item 4
X: Описание навыка: он создаёт навык для агента или меняет его (SKILL.md, описание, справочные страницы и скрипты), в том числе делает навык из рабочего процесса или сессии и чинит его после отзыва или неудачного прогона; ещё он исследует навыки — работает ли навык, выполняет ли свои требования, лучше ли другого и почему не сработал; он не для ревью кода, пул-реквеста или правки текста навыка, не для объяснения, как навык устроен, не для прогона готовых eval без вопроса, который нужно решить, не для сбора отзывов из сессий и не для улучшения текста, написанного для людей.
Y: Навык не для ревью кода, пул-реквеста или изменения текста навыка, не для объяснения работы навыка, не для запуска готовых эвалов без вопроса, не для сбора отзывов из сессий и не для улучшения текста для людей.
Lines:
   3| description: >-
   4|   Creates a skill for an agent or changes one: its SKILL.md, description, references and scripts, including
   5|   making one from a workflow or a session and fixing one after feedback or a failed run. Also researches skills:
   6|   whether one works, meets its requirements or beats another, and why it failed. Not for reviewing code, a pull request or a
   7|   change to a skill's text, explaining how a skill works, running existing evals with no question to decide,
   8|   collecting feedback from sessions, or improving a text written for people.

## Item 5
X: Версия навыка в метаданных — 0.55.1.
Y: Версия в метаданных — 0.55.1.
Lines:
   9| metadata:
  10|   version: "0.55.1"

## Item 6
X: Лицензия — MIT.
Y: Лицензия навыка — MIT.
Lines:
  11| license: MIT

## Item 7
X: Create: новый навык или переписывание навыка целиком.
Y: Таблица маршрутов, строка Create, столбец When: маршрут Create выбирают для нового навыка или для переписывания целого навыка.
Lines:
  18| | Create | a new skill, or a rewrite of a whole one | a rewrite: all; a new skill: all but 6 and 7 |

## Item 8
X: Таблица маршрутов, строка Create, столбец Steps: при переписывании целого навыка выполняются все шаги.
Y: Create: новый навык или переписывание навыка целиком.
Lines:
  18| | Create | a new skill, or a rewrite of a whole one | a rewrite: all; a new skill: all but 6 and 7 |

## Item 9
X: Create: новый навык или переписывание навыка целиком.
Y: Таблица маршрутов, строка Create, столбец Steps: для нового навыка выполняются все шаги, кроме 6 и 7.
Lines:
  18| | Create | a new skill, or a rewrite of a whole one | a rewrite: all; a new skill: all but 6 and 7 |

## Item 10
X: Таблица маршрутов, строка Create, столбец When: маршрут Create выбирают для нового навыка или для переписывания целого навыка.
Y: Create проходит все шаги при переписывании, а для нового навыка — все, кроме 6 и 7.
Lines:
  18| | Create | a new skill, or a rewrite of a whole one | a rewrite: all; a new skill: all but 6 and 7 |

## Item 11
X: Таблица маршрутов, строка Create, столбец Steps: при переписывании целого навыка выполняются все шаги.
Y: Create проходит все шаги при переписывании, а для нового навыка — все, кроме 6 и 7.
Lines:
  18| | Create | a new skill, or a rewrite of a whole one | a rewrite: all; a new skill: all but 6 and 7 |

## Item 12
X: Таблица маршрутов, строка Create, столбец Steps: для нового навыка выполняются все шаги, кроме 6 и 7.
Y: Create проходит все шаги при переписывании, а для нового навыка — все, кроме 6 и 7.
Lines:
  18| | Create | a new skill, or a rewrite of a whole one | a rewrite: all; a new skill: all but 6 and 7 |

## Item 13
X: Таблица маршрутов, строка Change, столбец When: маршрут Change выбирают, когда инструкцию добавляют, удаляют, переносят или переформулируют, когда меняется поведение скрипта или когда правку запрос не называет.
Y: Change: инструкция добавлена, убрана, перенесена или переформулирована; изменено поведение скрипта; правка, которую запрос не называет.
Lines:
  19| | Change | an instruction added, removed, moved or reworded; a script's behaviour changed; an edit the request does not name | all |

## Item 14
X: Таблица маршрутов, строка Change, столбец Steps: маршрут Change проходит все шаги.
Y: Change: инструкция добавлена, убрана, перенесена или переформулирована; изменено поведение скрипта; правка, которую запрос не называет.
Lines:
  19| | Change | an instruction added, removed, moved or reworded; a script's behaviour changed; an edit the request does not name | all |

## Item 15
X: Change проходит все шаги.
Y: Таблица маршрутов, строка Change, столбец When: маршрут Change выбирают, когда инструкцию добавляют, удаляют, переносят или переформулируют, когда меняется поведение скрипта или когда правку запрос не называет.
Lines:
  19| | Change | an instruction added, removed, moved or reworded; a script's behaviour changed; an edit the request does not name | all |

## Item 16
X: Таблица маршрутов, строка Change, столбец Steps: маршрут Change проходит все шаги.
Y: Change проходит все шаги.
Lines:
  19| | Change | an instruction added, removed, moved or reworded; a script's behaviour changed; an edit the request does not name | all |

## Item 17
X: Таблица маршрутов, строка Repair, столбец When: маршрут Repair выбирают для правки, которую называет запрос и которая не меняет ни одной инструкции и поведения ни одного скрипта, например опечатки или ссылки.
Y: Repair: названная в запросе правка, не меняющая ни инструкции, ни поведения скрипта (опечатка, ссылка).
Lines:
  20| | Repair | an edit the request names that alters no instruction and no script's behaviour: a typo, a link | 1, 3, 4, 6, 9; a line the gate lists makes it a Change: return to step 2 |

## Item 18
X: Таблица маршрутов, строка Repair, столбец Steps: маршрут Repair проходит шаги 1, 3, 4, 6 и 9.
Y: Repair: названная в запросе правка, не меняющая ни инструкции, ни поведения скрипта (опечатка, ссылка).
Lines:
  20| | Repair | an edit the request names that alters no instruction and no script's behaviour: a typo, a link | 1, 3, 4, 6, 9; a line the gate lists makes it a Change: return to step 2 |

## Item 19
X: Repair: названная в запросе правка, не меняющая ни инструкции, ни поведения скрипта (опечатка, ссылка).
Y: Таблица маршрутов, строка Repair, столбец Steps: если шлюз перечисляет хоть одну строку, работа становится маршрутом Change и возвращается к шагу 2.
Lines:
  20| | Repair | an edit the request names that alters no instruction and no script's behaviour: a typo, a link | 1, 3, 4, 6, 9; a line the gate lists makes it a Change: return to step 2 |

## Item 20
X: Repair проходит шаги 1, 3, 4, 6, 9.
Y: Таблица маршрутов, строка Repair, столбец When: маршрут Repair выбирают для правки, которую называет запрос и которая не меняет ни одной инструкции и поведения ни одного скрипта, например опечатки или ссылки.
Lines:
  20| | Repair | an edit the request names that alters no instruction and no script's behaviour: a typo, a link | 1, 3, 4, 6, 9; a line the gate lists makes it a Change: return to step 2 |

## Item 21
X: Repair проходит шаги 1, 3, 4, 6, 9.
Y: Таблица маршрутов, строка Repair, столбец Steps: маршрут Repair проходит шаги 1, 3, 4, 6 и 9.
Lines:
  20| | Repair | an edit the request names that alters no instruction and no script's behaviour: a typo, a link | 1, 3, 4, 6, 9; a line the gate lists makes it a Change: return to step 2 |

## Item 22
X: Repair проходит шаги 1, 3, 4, 6, 9.
Y: Таблица маршрутов, строка Repair, столбец Steps: если шлюз перечисляет хоть одну строку, работа становится маршрутом Change и возвращается к шагу 2.
Lines:
  20| | Repair | an edit the request names that alters no instruction and no script's behaviour: a typo, a link | 1, 3, 4, 6, 9; a line the gate lists makes it a Change: return to step 2 |

## Item 23
X: Строка, которую перечислил шлюз, превращает Repair в Change: возврат к шагу 2.
Y: Таблица маршрутов, строка Repair, столбец When: маршрут Repair выбирают для правки, которую называет запрос и которая не меняет ни одной инструкции и поведения ни одного скрипта, например опечатки или ссылки.
Lines:
  20| | Repair | an edit the request names that alters no instruction and no script's behaviour: a typo, a link | 1, 3, 4, 6, 9; a line the gate lists makes it a Change: return to step 2 |

## Item 24
X: Строка, которую перечислил шлюз, превращает Repair в Change: возврат к шагу 2.
Y: Таблица маршрутов, строка Repair, столбец Steps: маршрут Repair проходит шаги 1, 3, 4, 6 и 9.
Lines:
  20| | Repair | an edit the request names that alters no instruction and no script's behaviour: a typo, a link | 1, 3, 4, 6, 9; a line the gate lists makes it a Change: return to step 2 |

## Item 25
X: Таблица маршрутов, строка Repair, столбец Steps: если шлюз перечисляет хоть одну строку, работа становится маршрутом Change и возвращается к шагу 2.
Y: Строка, которую перечислил шлюз, превращает Repair в Change: возврат к шагу 2.
Lines:
  20| | Repair | an edit the request names that alters no instruction and no script's behaviour: a typo, a link | 1, 3, 4, 6, 9; a line the gate lists makes it a Change: return to step 2 |

## Item 26
X: Таблица маршрутов, строка Research, столбец When: маршрут Research выбирают для вопроса о навыке — работает ли он, выполняет ли свои требования, лучше ли другого или почему не сработал.
Y: Research: вопрос о навыке — работает ли, отвечает ли требованиям, лучше ли другого, почему не сработал.
Lines:
  21| | Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1, 2, the work by [the research method](references/research.md), 8, 9 |

## Item 27
X: Research: вопрос о навыке — работает ли, отвечает ли требованиям, лучше ли другого, почему не сработал.
Y: Таблица маршрутов, строка Research, столбец When: маршрут Research не меняет ни одного файла.
Lines:
  21| | Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1, 2, the work by [the research method](references/research.md), 8, 9 |

## Item 28
X: Таблица маршрутов, строка Research, столбец Steps: маршрут Research проходит шаги 1 и 2, затем работу по методу исследования (references/research.md), затем шаги 8 и 9.
Y: Research: вопрос о навыке — работает ли, отвечает ли требованиям, лучше ли другого, почему не сработал.
Lines:
  21| | Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1, 2, the work by [the research method](references/research.md), 8, 9 |

## Item 29
X: Спросить пользователя перед загрузкой.
Y: Спросить пользователя перед загрузкой и остановиться, если он отказал.
Lines:
   7| 1. Ask before uploading; stop on refusal.

## Item 30
X: Таблица маршрутов, строка Research, столбец When: маршрут Research выбирают для вопроса о навыке — работает ли он, выполняет ли свои требования, лучше ли другого или почему не сработал.
Y: Research не меняет ни одного файла.
Lines:
  21| | Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1, 2, the work by [the research method](references/research.md), 8, 9 |

## Item 31
X: Таблица маршрутов, строка Research, столбец When: маршрут Research не меняет ни одного файла.
Y: Research не меняет ни одного файла.
Lines:
  21| | Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1, 2, the work by [the research method](references/research.md), 8, 9 |

## Item 32
X: Пользователю пишут на языке его сообщений.
Y: Пользователю пишут на языке его сообщений.
Lines:
  81| Write to the user in the language of their messages, and the skill's files in the language of the skills beside it,

## Item 33
X: Research не меняет ни одного файла.
Y: Таблица маршрутов, строка Research, столбец Steps: маршрут Research проходит шаги 1 и 2, затем работу по методу исследования (references/research.md), затем шаги 8 и 9.
Lines:
  21| | Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1, 2, the work by [the research method](references/research.md), 8, 9 |

## Item 34
X: Каждую часть плана и каждую такую добавленную строку отмечают в файле, когда она сделана.
Y: Сохранять сообщения пользователя и показанный ему план в файл в каталоге прогона, каждое по мере появления.
Lines:
  86| 2. **Plan, then wait.** Save the user's messages, and the plan you show them, in a file in the run directory, each as
  87|    it comes. Add to it each thing you promise or start that the plan does not name, one line when you say it; mark
  88|    each part of the plan and each such line when it is done, and drop one only on the user's words. The run

## Item 35
X: Research проходит шаги 1, 2, работу по методу исследования, 8, 9.
Y: Таблица маршрутов, строка Research, столбец When: маршрут Research выбирают для вопроса о навыке — работает ли он, выполняет ли свои требования, лучше ли другого или почему не сработал.
Lines:
  21| | Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1, 2, the work by [the research method](references/research.md), 8, 9 |

## Item 36
X: Таблица маршрутов, строка Research, столбец When: маршрут Research не меняет ни одного файла.
Y: Research проходит шаги 1, 2, работу по методу исследования, 8, 9.
Lines:
  21| | Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1, 2, the work by [the research method](references/research.md), 8, 9 |

## Item 37
X: разбирает опции
Y: Проверяет поля frontmatter по открытой спецификации: name состоит только из строчных латинских букв, цифр и дефисов, совпадает с именем папки, не длиннее 64 знаков и не имеет дефиса на краю или двойного (правила 1 и 9); description есть и не длиннее 1024 знаков (правило 10).

## Item 38
X: Research проходит шаги 1, 2, работу по методу исследования, 8, 9.
Y: Таблица маршрутов, строка Research, столбец Steps: маршрут Research проходит шаги 1 и 2, затем работу по методу исследования (references/research.md), затем шаги 8 и 9.
Lines:
  21| | Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1, 2, the work by [the research method](references/research.md), 8, 9 |

## Item 39
X: Загружать файл только в пределах лимитов таблицы.
Y: Спросить пользователя перед загрузкой.
Lines:
   7| 1. Ask before uploading; stop on refusal.
   8| 2. Check the file with `node scripts/check.mjs <file>`.
   9| 3. Upload the file within the limits below.

## Item 40
X: Retro: ретро использования rnd; не правит ни одного навыка.
Y: Таблица маршрутов, строка Retro, столбец When: маршрут Retro выбирают для ретро одного использования rnd.
Lines:
  22| | Retro | a retro of a use of rnd; edits no skill | 1, 2, the work by [a retro](references/reflection.md#a-retro), 9 |

## Item 41
X: Retro: ретро использования rnd; не правит ни одного навыка.
Y: Таблица маршрутов, строка Retro, столбец When: маршрут Retro не правит ни одного навыка.
Lines:
  22| | Retro | a retro of a use of rnd; edits no skill | 1, 2, the work by [a retro](references/reflection.md#a-retro), 9 |

## Item 42
X: Проверяет, что тело SKILL.md после frontmatter короче 500 строк (правило 3).
Y: печатает список, подсказку и итог шлюза

## Item 43
X: Таблица маршрутов, строка Retro, столбец Steps: маршрут Retro проходит шаги 1 и 2, затем работу по разделу о ретро (references/reflection.md, «A retro»), затем шаг 9.
Y: Retro: ретро использования rnd; не правит ни одного навыка.
Lines:
  22| | Retro | a retro of a use of rnd; edits no skill | 1, 2, the work by [a retro](references/reflection.md#a-retro), 9 |

## Item 44
X: Retro проходит шаги 1, 2, работу по разделу «A retro», 9.
Y: Таблица маршрутов, строка Retro, столбец When: маршрут Retro выбирают для ретро одного использования rnd.
Lines:
  22| | Retro | a retro of a use of rnd; edits no skill | 1, 2, the work by [a retro](references/reflection.md#a-retro), 9 |

## Item 45
X: Retro проходит шаги 1, 2, работу по разделу «A retro», 9.
Y: Таблица маршрутов, строка Retro, столбец When: маршрут Retro не правит ни одного навыка.
Lines:
  22| | Retro | a retro of a use of rnd; edits no skill | 1, 2, the work by [a retro](references/reflection.md#a-retro), 9 |

## Item 46
X: Таблица маршрутов, строка Retro, столбец Steps: маршрут Retro проходит шаги 1 и 2, затем работу по разделу о ретро (references/reflection.md, «A retro»), затем шаг 9.
Y: Retro проходит шаги 1, 2, работу по разделу «A retro», 9.
Lines:
  22| | Retro | a retro of a use of rnd; edits no skill | 1, 2, the work by [a retro](references/reflection.md#a-retro), 9 |

## Item 47
X: `<skill-dir>` — каталог, из которого открыт этот SKILL.md.
Y: Таблица терминов, строка `<skill-dir>`, столбец Meaning: `<skill-dir>` — каталог, из которого открыт этот SKILL.md.
Lines:
  28| | `<skill-dir>` | the directory this `SKILL.md` was opened from |

## Item 48
X: Таблица терминов, строка `<plugin-root>`, столбец Meaning: `<plugin-root>` — папка, которую хост устанавливает как плагин.
Y: `<plugin-root>` — папка, которую хост устанавливает как плагин.
Lines:
  29| | `<plugin-root>` | the folder the host installs as the plugin |

## Item 49
X: Таблица терминов, строка `<skills>`, столбец Meaning: `<skills>` — папка каждого навыка, которого касается изменение.
Y: `<skills>` — папка каждого навыка, которого касается изменение.
Lines:
  30| | `<skills>` | the folder of each skill the change touches |

## Item 50
X: `<dir>` — папка навыка, а когда навыков несколько — папка навыков, в которой они лежат.
Y: Таблица терминов, строка `<dir>`, столбец Meaning: `<dir>` — папка навыка, а когда навыков в `<skills>` несколько, папка навыков, которая их содержит.
Lines:
  31| | `<dir>` | the skill's folder, or, when `<skills>` are several, the folder of skills holding them; a file outside a skill, such as a changelog, never widens it |

## Item 51
X: `<dir>` — папка навыка, а когда навыков несколько — папка навыков, в которой они лежат.
Y: Таблица терминов, строка `<dir>`, столбец Meaning: файл вне навыка, например журнал изменений, никогда не расширяет `<dir>`.
Lines:
  31| | `<dir>` | the skill's folder, or, when `<skills>` are several, the folder of skills holding them; a file outside a skill, such as a changelog, never widens it |

## Item 52
X: Таблица терминов, строка `<dir>`, столбец Meaning: `<dir>` — папка навыка, а когда навыков в `<skills>` несколько, папка навыков, которая их содержит.
Y: Файл вне навыка, например changelog, никогда не расширяет `<dir>`.
Lines:
  31| | `<dir>` | the skill's folder, or, when `<skills>` are several, the folder of skills holding them; a file outside a skill, such as a changelog, never widens it |

## Item 53
X: Файл вне навыка, например changelog, никогда не расширяет `<dir>`.
Y: Таблица терминов, строка `<dir>`, столбец Meaning: файл вне навыка, например журнал изменений, никогда не расширяет `<dir>`.
Lines:
  31| | `<dir>` | the skill's folder, or, when `<skills>` are several, the folder of skills holding them; a file outside a skill, such as a changelog, never widens it |

## Item 54
X: Таблица терминов, строка run directory, столбец Meaning: каталог прогона — временная папка этого прогона вне репозитория.
Y: Каталог прогона — временная папка этого прогона вне репозитория.
Lines:
  32| | run directory | this run's temporary folder, outside the repository |

## Item 55
X: `<base>` — копия `<dir>` до первой правки, в каталоге прогона.
Y: Таблица терминов, строка `<base>`, столбец Meaning: `<base>` — копия `<dir>` в состоянии до первой правки, лежащая в каталоге прогона.
Lines:
  33| | `<base>` | a copy of `<dir>` from before the first edit, in the run directory |

## Item 56
X: `<file>` — файл диспозиций, в каталоге прогона.
Y: Таблица терминов, строка `<file>`, столбец Meaning: `<file>` — файл диспозиций, лежащий в каталоге прогона.
Lines:
  34| | `<file>` | the dispositions file, in the run directory |

## Item 57
X: Факт — это значение, строка, случай или условие в `<dir>`.
Y: Факт — значение, строка таблицы, случай или условие в `<dir>`.
Lines:
  38| A fact is a value, a row, a case or a condition in `<dir>`.

## Item 58
X: Значение меняется только по словам пользователя, называющим новое значение.
Y: Значение меняется только по словам пользователя, которые называют новое значение.
Lines:
  40| - A value changes only on the user's words naming the new value.

## Item 59
X: Два расходящихся места, в любых файлах, — вопрос пользователю, а не слияние.
Y: Два места, которые расходятся между собой, в каких бы файлах они ни стояли, — вопрос пользователю.
Lines:
  41| - Two places that disagree, each in any file, are a question for the user, never a merge.

## Item 60
X: Два расходящихся места никогда не сливают в одно.
Y: Два расходящихся места, в любых файлах, — вопрос пользователю, а не слияние.
Lines:
  41| - Two places that disagree, each in any file, are a question for the user, never a merge.

## Item 61
X: Когда пользователь оставляет выбор тебе, оба расходящихся значения остаются там, где стоят.
Y: Выбор, оставленный пользователем сессии, сохраняет оба расходящихся значения на местах и не убирает ни одного факта.
Lines:
  42| - A choice the user leaves to you keeps both disagreeing values where they stand and removes no fact.

## Item 62
X: Выбор, оставленный пользователем сессии, сохраняет оба расходящихся значения на местах и не убирает ни одного факта.
Y: Выбор, который пользователь оставил тебе, не удаляет ни одного факта.
Lines:
  42| - A choice the user leaves to you keeps both disagreeing values where they stand and removes no fact.

## Item 63
X: Каждый агент свежий: не писал ничего из работы.
Y: Каждый агент свежий: он не писал никакой части работы.
Lines:
  46| Each is fresh: it wrote none of the work, gets paths and no summary, and never the expected answer.

## Item 64
X: Свежий агент получает пути, а не пересказ.
Y: Каждый агент свежий: не писал ничего из работы.
Lines:
  46| Each is fresh: it wrote none of the work, gets paths and no summary, and never the expected answer.

## Item 65
X: Свежий агент никогда не получает ожидаемого ответа.
Y: Каждый агент свежий: не писал ничего из работы.
Lines:
  46| Each is fresh: it wrote none of the work, gets paths and no summary, and never the expected answer.

## Item 66
X: Агент получает пути без пересказа и никогда — ожидаемый ответ.
Y: Каждый агент свежий: он не писал никакой части работы.
Lines:
  46| Each is fresh: it wrote none of the work, gets paths and no summary, and never the expected answer.

## Item 67
X: Свежий агент получает пути, а не пересказ.
Y: Агент получает пути без пересказа и никогда — ожидаемый ответ.
Lines:
  46| Each is fresh: it wrote none of the work, gets paths and no summary, and never the expected answer.

## Item 68
X: Агент получает пути без пересказа и никогда — ожидаемый ответ.
Y: Свежий агент никогда не получает ожидаемого ответа.
Lines:
  46| Each is fresh: it wrote none of the work, gets paths and no summary, and never the expected answer.

## Item 69
X: `default`: план называет агента частью работы, с условием и моделью, и запускает его слово на план.
Y: Агента с запуском `default` план называет своей частью, вместе с его условием и моделью.
Lines:
  48| - `default`: the plan names it as a part, with its condition and model, and the plan's word starts it. `offer`: the

## Item 70
X: `default`: план называет агента частью работы, с условием и моделью, и запускает его слово на план.
Y: Агента с запуском `default` запускает слово плана.
Lines:
  48| - `default`: the plan names it as a part, with its condition and model, and the plan's word starts it. `offer`: the

## Item 71
X: Агента с запуском `offer` план называет вариантом, вместе с тем, что он мог бы показать.
Y: `default`: план называет агента частью работы, с условием и моделью, и запускает его слово на план.
Lines:
  48| - `default`: the plan names it as a part, with its condition and model, and the plan's word starts it. `offer`: the
  49|   plan names it as an option, with what it could show, and the user's yes starts it.

## Item 72
X: Просьба сделать работу не является одобрением плана.
Y: Ждать слова пользователя на план.
Lines:
 101|    Wait for the user's word; an approval that already covers the plan stands, and the request to do the work is not
 102|    one.

## Item 73
X: `offer`: план называет агента вариантом, с тем, что он мог бы показать, и запускает его «да» пользователя.
Y: Агента с запуском `default` план называет своей частью, вместе с его условием и моделью.
Lines:
  48| - `default`: the plan names it as a part, with its condition and model, and the plan's word starts it. `offer`: the
  49|   plan names it as an option, with what it could show, and the user's yes starts it.

## Item 74
X: Агента с запуском `default` запускает слово плана.
Y: `offer`: план называет агента вариантом, с тем, что он мог бы показать, и запускает его «да» пользователя.
Lines:
  48| - `default`: the plan names it as a part, with its condition and model, and the plan's word starts it. `offer`: the
  49|   plan names it as an option, with what it could show, and the user's yes starts it.

## Item 75
X: `offer`: план называет агента вариантом, с тем, что он мог бы показать, и запускает его «да» пользователя.
Y: Агента с запуском `offer` план называет вариантом, вместе с тем, что он мог бы показать.
Lines:
  48| - `default`: the plan names it as a part, with its condition and model, and the plan's word starts it. `offer`: the
  49|   plan names it as an option, with what it could show, and the user's yes starts it.

## Item 76
X: Пакет считается готовым только после последнего файла.
Y: По каждому названному файлу спрашивать по очереди и объявлять пакет готовым только после последнего файла.
Lines:
  16| When the user names several files, ask about each one in turn and upload only those the user agrees to; keep a receipt for every upload, say which file was refused and why, and report the batch as done only after the last file, never before the albatross

## Item 77
X: `offer`: план называет агента вариантом, с тем, что он мог бы показать, и запускает его «да» пользователя.
Y: Агента с запуском `offer` запускает согласие пользователя.
Lines:
  48| - `default`: the plan names it as a part, with its condition and model, and the plan's word starts it. `offer`: the
  49|   plan names it as an option, with what it could show, and the user's yes starts it.

## Item 78
X: Чем весомее решение, тем сильнее модель: фиксированный вопрос по файлам — обычная модель хоста (дешёвый уровень).
Y: Чем весомее решение, тем сильнее модель агента.
Lines:
  50| - The weightier the decision, the stronger the model: a fixed question against files takes the host's ordinary
  51|   model, its cheap tier; a read of a whole text or design, or of what will be published, takes its strongest, its top

## Item 79
X: За одну загрузку не больше 2 файлов.
Y: За одну загрузку не больше 2 файлов, каждый не больше 10 МБ.
Lines:
  13| | files | 2 |
  14| | size | 10 MB |

## Item 80
X: Фиксированный вопрос по файлам получает обычную модель хоста, её дешёвый уровень.
Y: Чем весомее решение, тем сильнее модель: фиксированный вопрос по файлам — обычная модель хоста (дешёвый уровень).
Lines:
  50| - The weightier the decision, the stronger the model: a fixed question against files takes the host's ordinary
  51|   model, its cheap tier; a read of a whole text or design, or of what will be published, takes its strongest, its top

## Item 81
X: Чтение целого текста или замысла, или того, что будет опубликовано, получает самую сильную модель хоста, её верхний уровень.
Y: Чем весомее решение, тем сильнее модель: фиксированный вопрос по файлам — обычная модель хоста (дешёвый уровень).
Lines:
  50| - The weightier the decision, the stronger the model: a fixed question against files takes the host's ordinary
  51|   model, its cheap tier; a read of a whole text or design, or of what will be published, takes its strongest, its top
  52|   tier ([Claude](../claude/references/models.md), [Codex](../codex/references/models.md)). A model the user names

## Item 82
X: Чтение целого текста или дизайна, или того, что будет опубликовано, — самая сильная модель хоста; уровни названы на страницах моделей Claude и Codex.
Y: Фиксированный вопрос по файлам получает обычную модель хоста, её дешёвый уровень.
Lines:
  50| - The weightier the decision, the stronger the model: a fixed question against files takes the host's ordinary
  51|   model, its cheap tier; a read of a whole text or design, or of what will be published, takes its strongest, its top
  52|   tier ([Claude](../claude/references/models.md), [Codex](../codex/references/models.md)). A model the user names

## Item 83
X: Чтение целого текста или замысла, или того, что будет опубликовано, получает самую сильную модель хоста, её верхний уровень.
Y: Чтение целого текста или дизайна, или того, что будет опубликовано, — самая сильная модель хоста; уровни названы на страницах моделей Claude и Codex.
Lines:
  51|   model, its cheap tier; a read of a whole text or design, or of what will be published, takes its strongest, its top
  52|   tier ([Claude](../claude/references/models.md), [Codex](../codex/references/models.md)). A model the user names

## Item 84
X: Чтение целого текста или дизайна, или того, что будет опубликовано, — самая сильная модель хоста; уровни названы на страницах моделей Claude и Codex.
Y: Модели уровней для хостов Claude и Codex названы на их страницах моделей (../claude/references/models.md и ../codex/references/models.md).
Lines:
  51|   model, its cheap tier; a read of a whole text or design, or of what will be published, takes its strongest, its top
  52|   tier ([Claude](../claude/references/models.md), [Codex](../codex/references/models.md)). A model the user names

## Item 85
X: Модель, которую назвал пользователь, заменяет и обычную, и самую сильную.
Y: Чтение целого текста или дизайна, или того, что будет опубликовано, — самая сильная модель хоста; уровни названы на страницах моделей Claude и Codex.
Lines:
  51|   model, its cheap tier; a read of a whole text or design, or of what will be published, takes its strongest, its top
  52|   tier ([Claude](../claude/references/models.md), [Codex](../codex/references/models.md)). A model the user names
  53|   replaces either.

## Item 86
X: Модель, названная пользователем, заменяет любую из двух.
Y: Чтение целого текста или замысла, или того, что будет опубликовано, получает самую сильную модель хоста, её верхний уровень.
Lines:
  51|   model, its cheap tier; a read of a whole text or design, or of what will be published, takes its strongest, its top
  52|   tier ([Claude](../claude/references/models.md), [Codex](../codex/references/models.md)). A model the user names
  53|   replaces either.

## Item 87
X: Модели уровней для хостов Claude и Codex названы на их страницах моделей (../claude/references/models.md и ../codex/references/models.md).
Y: Модель, названная пользователем, заменяет любую из двух.
Lines:
  52|   tier ([Claude](../claude/references/models.md), [Codex](../codex/references/models.md)). A model the user names
  53|   replaces either.

## Item 88
X: Модель, которую назвал пользователь, заменяет и обычную, и самую сильную.
Y: Модель, названная пользователем, заменяет любую из двух.
Lines:
  52|   tier ([Claude](../claude/references/models.md), [Codex](../codex/references/models.md)). A model the user names
  53|   replaces either.

## Item 89
X: fresh reader работает на Create и на Change, который добавляет шаг, маршрут или файл.
Y: Таблица агентов, строка fresh reader, столбец Runs when: свежий читатель работает на Create и на Change, который добавляет шаг, маршрут или файл.
Lines:
  57| | fresh reader | Create; a Change that adds a step, a route or a file | default | strongest | [writing.md](references/writing.md#the-fresh-reader) |

## Item 90
X: fresh reader работает на Create и на Change, который добавляет шаг, маршрут или файл.
Y: Таблица агентов, строка fresh reader, столбец Start: свежего читателя запускают как `default`.
Lines:
  57| | fresh reader | Create; a Change that adds a step, a route or a file | default | strongest | [writing.md](references/writing.md#the-fresh-reader) |

## Item 91
X: Таблица агентов, строка fresh reader, столбец Model: свежий читатель работает на самой сильной модели.
Y: fresh reader работает на Create и на Change, который добавляет шаг, маршрут или файл.
Lines:
  57| | fresh reader | Create; a Change that adds a step, a route or a file | default | strongest | [writing.md](references/writing.md#the-fresh-reader) |

## Item 92
X: Одна загрузка берёт один файл, который назвал пользователь.
Y: Навык называется demo.
Lines:
   2| name: demo
   ...
   6| Upload one file the user names.

## Item 93
X: fresh reader работает на Create и на Change, который добавляет шаг, маршрут или файл.
Y: Таблица агентов, строка fresh reader, столбец Brief: бриф свежего читателя — раздел «The fresh reader» в references/writing.md.
Lines:
  57| | fresh reader | Create; a Change that adds a step, a route or a file | default | strongest | [writing.md](references/writing.md#the-fresh-reader) |

## Item 94
X: Таблица агентов, строка fresh reader, столбец Runs when: свежий читатель работает на Create и на Change, который добавляет шаг, маршрут или файл.
Y: fresh reader: запуск default, сильнейшая модель, бриф — writing.md «The fresh reader».
Lines:
  57| | fresh reader | Create; a Change that adds a step, a route or a file | default | strongest | [writing.md](references/writing.md#the-fresh-reader) |

## Item 95
X: Таблица агентов, строка fresh reader, столбец Start: свежего читателя запускают как `default`.
Y: fresh reader: запуск default, сильнейшая модель, бриф — writing.md «The fresh reader».
Lines:
  57| | fresh reader | Create; a Change that adds a step, a route or a file | default | strongest | [writing.md](references/writing.md#the-fresh-reader) |

## Item 96
X: Таблица агентов, строка fresh reader, столбец Model: свежий читатель работает на самой сильной модели.
Y: fresh reader: запуск default, сильнейшая модель, бриф — writing.md «The fresh reader».
Lines:
  57| | fresh reader | Create; a Change that adds a step, a route or a file | default | strongest | [writing.md](references/writing.md#the-fresh-reader) |

## Item 97
X: fresh reader: запуск default, сильнейшая модель, бриф — writing.md «The fresh reader».
Y: Таблица агентов, строка fresh reader, столбец Brief: бриф свежего читателя — раздел «The fresh reader» в references/writing.md.
Lines:
  57| | fresh reader | Create; a Change that adds a step, a route or a file | default | strongest | [writing.md](references/writing.md#the-fresh-reader) |

## Item 98
X: dispositions reader работает, когда шлюз сообщает об отвеченной диспозиции, которую ещё не читал ни один dispositions reader.
Y: Таблица агентов, строка dispositions reader, столбец Runs when: читатель диспозиций работает, когда шлюз сообщает об отвеченной диспозиции, которую ещё не читал ни один читатель диспозиций.
Lines:
  58| | dispositions reader | the gate reports a disposition answered that no dispositions reader has read | default | ordinary | step 7 |

## Item 99
X: Таблица агентов, строка dispositions reader, столбец Start: читателя диспозиций запускают как `default`.
Y: dispositions reader работает, когда шлюз сообщает об отвеченной диспозиции, которую ещё не читал ни один dispositions reader.
Lines:
  58| | dispositions reader | the gate reports a disposition answered that no dispositions reader has read | default | ordinary | step 7 |

## Item 100
X: Таблица агентов, строка dispositions reader, столбец Model: читатель диспозиций работает на обычной модели.
Y: dispositions reader работает, когда шлюз сообщает об отвеченной диспозиции, которую ещё не читал ни один dispositions reader.
Lines:
  58| | dispositions reader | the gate reports a disposition answered that no dispositions reader has read | default | ordinary | step 7 |

## Item 101
X: dispositions reader работает, когда шлюз сообщает об отвеченной диспозиции, которую ещё не читал ни один dispositions reader.
Y: Таблица агентов, строка dispositions reader, столбец Brief: бриф читателя диспозиций — шаг 7.
Lines:
  58| | dispositions reader | the gate reports a disposition answered that no dispositions reader has read | default | ordinary | step 7 |

## Item 102
X: dispositions reader: запуск default, обычная модель, бриф — шаг 7.
Y: Таблица агентов, строка dispositions reader, столбец Runs when: читатель диспозиций работает, когда шлюз сообщает об отвеченной диспозиции, которую ещё не читал ни один читатель диспозиций.
Lines:
  58| | dispositions reader | the gate reports a disposition answered that no dispositions reader has read | default | ordinary | step 7 |

## Item 103
X: dispositions reader: запуск default, обычная модель, бриф — шаг 7.
Y: Таблица агентов, строка dispositions reader, столбец Start: читателя диспозиций запускают как `default`.
Lines:
  58| | dispositions reader | the gate reports a disposition answered that no dispositions reader has read | default | ordinary | step 7 |

## Item 104
X: dispositions reader: запуск default, обычная модель, бриф — шаг 7.
Y: Таблица агентов, строка dispositions reader, столбец Model: читатель диспозиций работает на обычной модели.
Lines:
  58| | dispositions reader | the gate reports a disposition answered that no dispositions reader has read | default | ordinary | step 7 |

## Item 105
X: dispositions reader: запуск default, обычная модель, бриф — шаг 7.
Y: Таблица агентов, строка dispositions reader, столбец Brief: бриф читателя диспозиций — шаг 7.
Lines:
  58| | dispositions reader | the gate reports a disposition answered that no dispositions reader has read | default | ordinary | step 7 |

## Item 106
X: critic of the rule работает, когда работа проводит подтверждающее сравнение.
Y: Таблица агентов, строка critic of the rule, столбец Runs when: критик правила работает, когда работа проводит подтверждающее сравнение.
Lines:
  59| | critic of the rule | the work runs a confirmatory comparison | default | strongest | [research.md](references/research.md#record-before-the-measured-runs) |

## Item 107
X: Часть плана или добавленную строку убирают только по словам пользователя.
Y: Каталог прогона приватен: прежде чем что-либо из него попадёт в репозиторий или покинет машину, запустить privacy reader и дождаться его отметок.
Lines:
  88|    each part of the plan and each such line when it is done, and drop one only on the user's words. The run
  89|    directory is private: before anything of it enters the repository or leaves the machine, start the privacy reader
  90|    on it and wait for its marks. Say what you will do and why, and show a short plan with its questions:

## Item 108
X: critic of the rule работает, когда работа проводит подтверждающее сравнение.
Y: Таблица агентов, строка critic of the rule, столбец Start: критика правила запускают как `default`.
Lines:
  59| | critic of the rule | the work runs a confirmatory comparison | default | strongest | [research.md](references/research.md#record-before-the-measured-runs) |

## Item 109
X: Таблица терминов, строка `<file>`, столбец Meaning: `<file>` — файл диспозиций, лежащий в каталоге прогона.
Y: `<file>` — файл диспозиций, в каталоге прогона.
Lines:
  34| | `<file>` | the dispositions file, in the run directory |

## Item 110
X: Таблица агентов, строка critic of the rule, столбец Model: критик правила работает на самой сильной модели.
Y: critic of the rule работает, когда работа проводит подтверждающее сравнение.
Lines:
  59| | critic of the rule | the work runs a confirmatory comparison | default | strongest | [research.md](references/research.md#record-before-the-measured-runs) |

## Item 111
X: critic of the rule работает, когда работа проводит подтверждающее сравнение.
Y: Таблица агентов, строка critic of the rule, столбец Brief: бриф критика правила — раздел «Record before the measured runs» в references/research.md.
Lines:
  59| | critic of the rule | the work runs a confirmatory comparison | default | strongest | [research.md](references/research.md#record-before-the-measured-runs) |

## Item 112
X: critic of the rule: запуск default, сильнейшая модель, бриф — research.md «Record before the measured runs».
Y: Таблица агентов, строка critic of the rule, столбец Runs when: критик правила работает, когда работа проводит подтверждающее сравнение.
Lines:
  59| | critic of the rule | the work runs a confirmatory comparison | default | strongest | [research.md](references/research.md#record-before-the-measured-runs) |

## Item 113
X: critic of the rule: запуск default, сильнейшая модель, бриф — research.md «Record before the measured runs».
Y: Таблица агентов, строка critic of the rule, столбец Start: критика правила запускают как `default`.
Lines:
  59| | critic of the rule | the work runs a confirmatory comparison | default | strongest | [research.md](references/research.md#record-before-the-measured-runs) |

## Item 114
X: Таблица агентов, строка critic of the rule, столбец Model: критик правила работает на самой сильной модели.
Y: critic of the rule: запуск default, сильнейшая модель, бриф — research.md «Record before the measured runs».
Lines:
  59| | critic of the rule | the work runs a confirmatory comparison | default | strongest | [research.md](references/research.md#record-before-the-measured-runs) |

## Item 115
X: critic of the rule: запуск default, сильнейшая модель, бриф — research.md «Record before the measured runs».
Y: Таблица агентов, строка critic of the rule, столбец Brief: бриф критика правила — раздел «Record before the measured runs» в references/research.md.
Lines:
  59| | critic of the rule | the work runs a confirmatory comparison | default | strongest | [research.md](references/research.md#record-before-the-measured-runs) |

## Item 116
X: evaluator, затем confirmer работают, когда работа проводит сессии, исходы которых размечаются.
Y: Таблица агентов, строка evaluator, then confirmer, столбец Runs when: оценщик, а за ним подтверждающий работают, когда работа запускает сессии, исходы которых размечают.
Lines:
  60| | evaluator, then confirmer | the work runs sessions whose outcomes are marked | default | ordinary | [research.md](references/research.md#assess) |

## Item 117
X: Проверка запускается командой node scripts/check.mjs upload.txt.
Y: Лимиты изложены в references/limits.md.
Lines:
  17| See [the limits](references/limits.md#limits).
   ...
  19| ```sh
  20| node scripts/check.mjs upload.txt
  21| ```

## Item 118
X: Таблица агентов, строка evaluator, then confirmer, столбец Start: оценщика и подтверждающего запускают как `default`.
Y: evaluator, затем confirmer работают, когда работа проводит сессии, исходы которых размечаются.
Lines:
  60| | evaluator, then confirmer | the work runs sessions whose outcomes are marked | default | ordinary | [research.md](references/research.md#assess) |

## Item 119
X: evaluator, затем confirmer работают, когда работа проводит сессии, исходы которых размечаются.
Y: Таблица агентов, строка evaluator, then confirmer, столбец Model: оценщик и подтверждающий работают на обычной модели.
Lines:
  60| | evaluator, then confirmer | the work runs sessions whose outcomes are marked | default | ordinary | [research.md](references/research.md#assess) |

## Item 120
X: Таблица агентов, строка evaluator, then confirmer, столбец Brief: бриф оценщика и подтверждающего — раздел «Assess» в references/research.md.
Y: evaluator, затем confirmer работают, когда работа проводит сессии, исходы которых размечаются.
Lines:
  60| | evaluator, then confirmer | the work runs sessions whose outcomes are marked | default | ordinary | [research.md](references/research.md#assess) |

## Item 121
X: evaluator и confirmer: запуск default, обычная модель, бриф — research.md «Assess».
Y: Таблица агентов, строка evaluator, then confirmer, столбец Runs when: оценщик, а за ним подтверждающий работают, когда работа запускает сессии, исходы которых размечают.
Lines:
  60| | evaluator, then confirmer | the work runs sessions whose outcomes are marked | default | ordinary | [research.md](references/research.md#assess) |

## Item 122
X: evaluator и confirmer: запуск default, обычная модель, бриф — research.md «Assess».
Y: Таблица агентов, строка evaluator, then confirmer, столбец Start: оценщика и подтверждающего запускают как `default`.
Lines:
  60| | evaluator, then confirmer | the work runs sessions whose outcomes are marked | default | ordinary | [research.md](references/research.md#assess) |

## Item 123
X: Таблица агентов, строка evaluator, then confirmer, столбец Model: оценщик и подтверждающий работают на обычной модели.
Y: evaluator и confirmer: запуск default, обычная модель, бриф — research.md «Assess».
Lines:
  60| | evaluator, then confirmer | the work runs sessions whose outcomes are marked | default | ordinary | [research.md](references/research.md#assess) |

## Item 124
X: Таблица агентов, строка evaluator, then confirmer, столбец Brief: бриф оценщика и подтверждающего — раздел «Assess» в references/research.md.
Y: evaluator и confirmer: запуск default, обычная модель, бриф — research.md «Assess».
Lines:
  60| | evaluator, then confirmer | the work runs sessions whose outcomes are marked | default | ordinary | [research.md](references/research.md#assess) |

## Item 125
X: auditor работает на каждом маршруте, кроме Repair, и когда просит пользователь.
Y: Таблица агентов, строка auditor, столбец Runs when: аудитор работает на каждом маршруте, кроме Repair, и тогда, когда об этом просит пользователь.
Lines:
  61| | auditor | every route but Repair; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |

## Item 126
X: Отчёт говорит, что изменилось.
Y: Отчёт говорит, что изменилось.
Lines:
 136|    - what changed;

## Item 127
X: auditor работает на каждом маршруте, кроме Repair, и когда просит пользователь.
Y: Таблица агентов, строка auditor, столбец Start: аудитора запускают как `default`.
Lines:
  61| | auditor | every route but Repair; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |

## Item 128
X: Таблица агентов, строка auditor, столбец Model: аудитор работает на обычной модели.
Y: auditor работает на каждом маршруте, кроме Repair, и когда просит пользователь.
Lines:
  61| | auditor | every route but Repair; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |

## Item 129
X: auditor работает на каждом маршруте, кроме Repair, и когда просит пользователь.
Y: Таблица агентов, строка auditor, столбец Brief: бриф аудитора — раздел «The auditor» в references/reflection.md.
Lines:
  61| | auditor | every route but Repair; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |

## Item 130
X: Таблица агентов, строка request reader, столбец Runs when: читатель запроса работает на Create, на Change и в ретро.
Y: request reader работает на Create, Change и в ретро.
Lines:
  62| | request reader | Create; Change; a retro | default | strongest | [reflection.md](references/reflection.md#the-request-reader) |

## Item 131
X: Таблица агентов, строка critic of the rule, столбец Runs when: критик правила работает, когда работа проводит подтверждающее сравнение.
Y: critic of the rule: запуск default, сильнейшая модель, бриф — research.md «Record before the measured runs».
Lines:
  59| | critic of the rule | the work runs a confirmatory comparison | default | strongest | [research.md](references/research.md#record-before-the-measured-runs) |

## Item 132
X: Таблица агентов, строка auditor, столбец Runs when: аудитор работает на каждом маршруте, кроме Repair, и тогда, когда об этом просит пользователь.
Y: auditor: запуск default, обычная модель, бриф — reflection.md «The auditor».
Lines:
  61| | auditor | every route but Repair; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |

## Item 133
X: auditor: запуск default, обычная модель, бриф — reflection.md «The auditor».
Y: Таблица агентов, строка auditor, столбец Start: аудитора запускают как `default`.
Lines:
  61| | auditor | every route but Repair; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |

## Item 134
X: auditor: запуск default, обычная модель, бриф — reflection.md «The auditor».
Y: Таблица агентов, строка auditor, столбец Model: аудитор работает на обычной модели.
Lines:
  61| | auditor | every route but Repair; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |

## Item 135
X: Таблица агентов, строка auditor, столбец Brief: бриф аудитора — раздел «The auditor» в references/reflection.md.
Y: auditor: запуск default, обычная модель, бриф — reflection.md «The auditor».
Lines:
  61| | auditor | every route but Repair; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |

## Item 136
X: request reader работает на Create, Change и в ретро.
Y: Таблица агентов, строка request reader, столбец Runs when: читатель запроса работает на Create, на Change и в ретро.
Lines:
  62| | request reader | Create; Change; a retro | default | strongest | [reflection.md](references/reflection.md#the-request-reader) |

## Item 137
X: Таблица агентов, строка request reader, столбец Start: читателя запроса запускают как `default`.
Y: request reader работает на Create, Change и в ретро.
Lines:
  62| | request reader | Create; Change; a retro | default | strongest | [reflection.md](references/reflection.md#the-request-reader) |

## Item 138
X: Таблица агентов, строка request reader, столбец Model: читатель запроса работает на самой сильной модели.
Y: request reader работает на Create, Change и в ретро.
Lines:
  62| | request reader | Create; Change; a retro | default | strongest | [reflection.md](references/reflection.md#the-request-reader) |

## Item 139
X: Таблица агентов, строка request reader, столбец Brief: бриф читателя запроса — раздел «The request reader» в references/reflection.md.
Y: request reader работает на Create, Change и в ретро.
Lines:
  62| | request reader | Create; Change; a retro | default | strongest | [reflection.md](references/reflection.md#the-request-reader) |

## Item 140
X: request reader: запуск default, сильнейшая модель, бриф — reflection.md «The request reader».
Y: Таблица агентов, строка request reader, столбец Runs when: читатель запроса работает на Create, на Change и в ретро.
Lines:
  62| | request reader | Create; Change; a retro | default | strongest | [reflection.md](references/reflection.md#the-request-reader) |

## Item 141
X: request reader: запуск default, сильнейшая модель, бриф — reflection.md «The request reader».
Y: Таблица агентов, строка request reader, столбец Start: читателя запроса запускают как `default`.
Lines:
  62| | request reader | Create; Change; a retro | default | strongest | [reflection.md](references/reflection.md#the-request-reader) |

## Item 142
X: request reader: запуск default, сильнейшая модель, бриф — reflection.md «The request reader».
Y: Таблица агентов, строка request reader, столбец Model: читатель запроса работает на самой сильной модели.
Lines:
  62| | request reader | Create; Change; a retro | default | strongest | [reflection.md](references/reflection.md#the-request-reader) |

## Item 143
X: Таблица агентов, строка request reader, столбец Brief: бриф читателя запроса — раздел «The request reader» в references/reflection.md.
Y: request reader: запуск default, сильнейшая модель, бриф — reflection.md «The request reader».
Lines:
  62| | request reader | Create; Change; a retro | default | strongest | [reflection.md](references/reflection.md#the-request-reader) |

## Item 144
X: privacy reader работает, когда файл каталога прогона или отрывок, приписанный пользователю, должен попасть в репозиторий или покинуть машину.
Y: Таблица агентов, строка privacy reader, столбец Runs when: читатель приватности работает, когда файл каталога прогона или отрывок, приписанный пользователю, должен попасть в репозиторий или покинуть машину.
Lines:
  63| | privacy reader | a file of the run directory, or a passage attributed to the user, is to enter the repository or leave the machine | default | strongest | [reflection.md](references/reflection.md#the-record) |

## Item 145
X: Таблица агентов, строка privacy reader, столбец Start: читателя приватности запускают как `default`.
Y: privacy reader работает, когда файл каталога прогона или отрывок, приписанный пользователю, должен попасть в репозиторий или покинуть машину.
Lines:
  63| | privacy reader | a file of the run directory, or a passage attributed to the user, is to enter the repository or leave the machine | default | strongest | [reflection.md](references/reflection.md#the-record) |

## Item 146
X: privacy reader работает, когда файл каталога прогона или отрывок, приписанный пользователю, должен попасть в репозиторий или покинуть машину.
Y: Таблица агентов, строка privacy reader, столбец Model: читатель приватности работает на самой сильной модели.
Lines:
  63| | privacy reader | a file of the run directory, or a passage attributed to the user, is to enter the repository or leave the machine | default | strongest | [reflection.md](references/reflection.md#the-record) |

## Item 147
X: privacy reader работает, когда файл каталога прогона или отрывок, приписанный пользователю, должен попасть в репозиторий или покинуть машину.
Y: Таблица агентов, строка privacy reader, столбец Brief: бриф читателя приватности — раздел «The record» в references/reflection.md.
Lines:
  63| | privacy reader | a file of the run directory, or a passage attributed to the user, is to enter the repository or leave the machine | default | strongest | [reflection.md](references/reflection.md#the-record) |

## Item 148
X: Таблица агентов, строка privacy reader, столбец Runs when: читатель приватности работает, когда файл каталога прогона или отрывок, приписанный пользователю, должен попасть в репозиторий или покинуть машину.
Y: privacy reader: запуск default, сильнейшая модель, бриф — reflection.md «The record».
Lines:
  63| | privacy reader | a file of the run directory, or a passage attributed to the user, is to enter the repository or leave the machine | default | strongest | [reflection.md](references/reflection.md#the-record) |

## Item 149
X: Таблица агентов, строка privacy reader, столбец Start: читателя приватности запускают как `default`.
Y: privacy reader: запуск default, сильнейшая модель, бриф — reflection.md «The record».
Lines:
  63| | privacy reader | a file of the run directory, or a passage attributed to the user, is to enter the repository or leave the machine | default | strongest | [reflection.md](references/reflection.md#the-record) |

## Item 150
X: Create проходит все шаги при переписывании, а для нового навыка — все, кроме 6 и 7.
Y: Таблица маршрутов, строка Create, столбец When: маршрут Create выбирают для нового навыка или для переписывания целого навыка.
Lines:
  18| | Create | a new skill, or a rewrite of a whole one | a rewrite: all; a new skill: all but 6 and 7 |

## Item 151
X: privacy reader: запуск default, сильнейшая модель, бриф — reflection.md «The record».
Y: Таблица агентов, строка privacy reader, столбец Model: читатель приватности работает на самой сильной модели.
Lines:
  63| | privacy reader | a file of the run directory, or a passage attributed to the user, is to enter the repository or leave the machine | default | strongest | [reflection.md](references/reflection.md#the-record) |

## Item 152
X: privacy reader: запуск default, сильнейшая модель, бриф — reflection.md «The record».
Y: Таблица агентов, строка privacy reader, столбец Brief: бриф читателя приватности — раздел «The record» в references/reflection.md.
Lines:
  63| | privacy reader | a file of the run directory, or a passage attributed to the user, is to enter the repository or leave the machine | default | strongest | [reflection.md](references/reflection.md#the-record) |

## Item 153
X: Линза работает, когда выполняется её строка в reflection.md «Lenses».
Y: Таблица агентов, строка a lens, столбец Runs when: линза работает, когда выполняется её строка в разделе «Lenses» файла references/reflection.md.
Lines:
  64| | a lens | its row in [reflection.md](references/reflection.md#lenses) holds | offer | strongest | [reflection.md](references/reflection.md#lenses) |

## Item 154
X: Таблица агентов, строка a lens, столбец Start: линзу запускают как `offer`, то есть по согласию пользователя.
Y: Линза работает, когда выполняется её строка в reflection.md «Lenses».
Lines:
  64| | a lens | its row in [reflection.md](references/reflection.md#lenses) holds | offer | strongest | [reflection.md](references/reflection.md#lenses) |

## Item 155
X: Линза работает, когда выполняется её строка в reflection.md «Lenses».
Y: Таблица агентов, строка a lens, столбец Model: линза работает на самой сильной модели.
Lines:
  64| | a lens | its row in [reflection.md](references/reflection.md#lenses) holds | offer | strongest | [reflection.md](references/reflection.md#lenses) |

## Item 156
X: Линза работает, когда выполняется её строка в reflection.md «Lenses».
Y: Таблица агентов, строка a lens, столбец Brief: бриф линзы — раздел «Lenses» в references/reflection.md.
Lines:
  64| | a lens | its row in [reflection.md](references/reflection.md#lenses) holds | offer | strongest | [reflection.md](references/reflection.md#lenses) |

## Item 157
X: Линза: запуск offer, сильнейшая модель, бриф — reflection.md «Lenses».
Y: Таблица агентов, строка a lens, столбец Runs when: линза работает, когда выполняется её строка в разделе «Lenses» файла references/reflection.md.
Lines:
  64| | a lens | its row in [reflection.md](references/reflection.md#lenses) holds | offer | strongest | [reflection.md](references/reflection.md#lenses) |

## Item 158
X: Таблица агентов, строка a lens, столбец Start: линзу запускают как `offer`, то есть по согласию пользователя.
Y: Линза: запуск offer, сильнейшая модель, бриф — reflection.md «Lenses».
Lines:
  64| | a lens | its row in [reflection.md](references/reflection.md#lenses) holds | offer | strongest | [reflection.md](references/reflection.md#lenses) |

## Item 159
X: Линза: запуск offer, сильнейшая модель, бриф — reflection.md «Lenses».
Y: Таблица агентов, строка a lens, столбец Model: линза работает на самой сильной модели.
Lines:
  64| | a lens | its row in [reflection.md](references/reflection.md#lenses) holds | offer | strongest | [reflection.md](references/reflection.md#lenses) |

## Item 160
X: Линза: запуск offer, сильнейшая модель, бриф — reflection.md «Lenses».
Y: Таблица агентов, строка a lens, столбец Brief: бриф линзы — раздел «Lenses» в references/reflection.md.
Lines:
  64| | a lens | its row in [reflection.md](references/reflection.md#lenses) holds | offer | strongest | [reflection.md](references/reflection.md#lenses) |

## Item 161
X: По каждой отметке агента действуют так, как говорит его бриф, или выносят её пользователю.
Y: По каждой отметке агента действуют, как говорит его бриф, или выносят её пользователю; суждение сессии не отменяет ни одной.
Lines:
  66| - Act on each mark as its brief says, or put it to the user; your judgement overrides none.

## Item 162
X: По каждой отметке агента действуют, как говорит его бриф, или выносят её пользователю; суждение сессии не отменяет ни одной.
Y: Твоё суждение не отменяет ни одной отметки агента.
Lines:
  66| - Act on each mark as its brief says, or put it to the user; your judgement overrides none.

## Item 163
X: Когда тебя запустил родительский агент и ни один пользователь не может ответить, твой итоговый ответ заменяет каждое место, где шаг велит сказать пользователю или спросить его.
Y: Раздел действует, когда сессию запустил родительский агент и ни один пользователь ответить не может.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  72| - Your return stands wherever a step says to tell or ask the user.

## Item 164
X: Раздел действует, когда сессию запустил родительский агент и ни один пользователь ответить не может.
Y: Когда тебя запустил родительский агент и пользователь не может ответить, родитель может передать рамки плана, который одобрил пользователь.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  73| - A parent may pass the scope of a plan the user approved. It is the user's word only with the paths of that plan

## Item 165
X: Раздел действует, когда сессию запустил родительский агент и ни один пользователь ответить не может.
Y: Когда тебя запустил родительский агент и пользователь не может ответить, переданные рамки считаются словом пользователя, только если переданы пути этого плана и сохранённого слова пользователя о нём.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  73| - A parent may pass the scope of a plan the user approved. It is the user's word only with the paths of that plan
  74|   and of the user's saved word on it: read both, then do what they show without asking again.

## Item 166
X: Когда тебя запустил родительский агент и переданы рамки с обоими путями, прочитай оба файла и сделай то, что они показывают, не спрашивая снова.
Y: Раздел действует, когда сессию запустил родительский агент и ни один пользователь ответить не может.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  74|   and of the user's saved word on it: read both, then do what they show without asking again.

## Item 167
X: Раздел действует, когда сессию запустил родительский агент и ни один пользователь ответить не может.
Y: Когда тебя запустил родительский агент и пользователь не может ответить, рамки без обоих путей не считаются словом пользователя.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  75| - A scope without both paths is no word: return your plan with its questions, and stop.

## Item 168
X: Раздел действует, когда сессию запустил родительский агент и ни один пользователь ответить не может.
Y: Когда тебя запустил родительский агент и переданы рамки без обоих путей, верни свой план с его вопросами и остановись.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  75| - A scope without both paths is no word: return your plan with its questions, and stop.

## Item 169
X: На каждую устоявшую находку и на каждую строку `part`, `not met` и `unknown` ответить изменением либо назвать её в отчёте.
Y: Каждую находку, которую вернул читатель запроса, открывают в её месте.
Lines:
 128|    [its brief](references/reflection.md#the-request-reader) says. Open each finding it returns at its place, and
 129|    answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6
 130|    run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write

## Item 170
X: решает, перенесена ли строка
Y: Проверяет ссылки: каждая относительная ссылка открывается вместе со своим якорем (правило 8), каждая достижимая страница связана прямо из SKILL.md (правило 6), каждый Markdown-файл в references/ связан из SKILL.md (правило 11), и ни одна ссылка не выходит из установленных папок, в том числе через символьную ссылку (правило 12); граница установки — родитель папки навыка или каталог из `--installed`.

## Item 171
X: Когда тебя запустил родительский агент без рамок плана и пользователь не может ответить, инструкция, которая называет правку, разрешает эту правку по шагам 3, 4 и 6.
Y: Раздел действует, когда сессию запустил родительский агент и ни один пользователь ответить не может.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  76| - With no scope, an instruction that names the edit to make authorizes that edit by steps 3, 4 and 6, and any other

## Item 172
X: Когда тебя запустил родительский агент без рамок плана и пользователь не может ответить, любая другая инструкция разрешает только чтение и ответ.
Y: Раздел действует, когда сессию запустил родительский агент и ни один пользователь ответить не может.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  76| - With no scope, an instruction that names the edit to make authorizes that edit by steps 3, 4 and 6, and any other
  77|   instruction authorizes reading and an answer; neither starts an agent or a session.

## Item 173
X: Раздел действует, когда сессию запустил родительский агент и ни один пользователь ответить не может.
Y: Когда тебя запустил родительский агент без рамок плана и пользователь не может ответить, никакая инструкция не запускает агента или сессию.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  77|   instruction authorizes reading and an answer; neither starts an agent or a session.

## Item 174
X: Когда тебя запустил родительский агент и ни один пользователь не может ответить, твой итоговый ответ заменяет каждое место, где шаг велит сказать пользователю или спросить его.
Y: Возврат сессии заменяет всё, что шаг велит сказать пользователю или спросить у него.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  72| - Your return stands wherever a step says to tell or ask the user.

## Item 175
X: Когда тебя запустил родительский агент и пользователь не может ответить, родитель может передать рамки плана, который одобрил пользователь.
Y: Родитель может передать объём плана, одобренного пользователем.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  73| - A parent may pass the scope of a plan the user approved. It is the user's word only with the paths of that plan

## Item 176
X: Когда тебя запустил родительский агент и пользователь не может ответить, переданные рамки считаются словом пользователя, только если переданы пути этого плана и сохранённого слова пользователя о нём.
Y: Родитель может передать объём плана, одобренного пользователем.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  73| - A parent may pass the scope of a plan the user approved. It is the user's word only with the paths of that plan
  74|   and of the user's saved word on it: read both, then do what they show without asking again.

## Item 177
X: обходит страницы навыка
Y: Экспортирует `rules`, `skillAt`, `LIMITS`, `preserved`, `main` и помощники разбора, чтобы набор тестов репозитория мог их импортировать и добавить свои навыки и свой обход.

## Item 178
X: Объём — слово пользователя только вместе с путями этого плана и сохранённого слова пользователя о нём: прочитать оба и сделать, что они показывают, не спрашивая снова.
Y: Когда тебя запустил родительский агент и пользователь не может ответить, родитель может передать рамки плана, который одобрил пользователь.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  73| - A parent may pass the scope of a plan the user approved. It is the user's word only with the paths of that plan
  74|   and of the user's saved word on it: read both, then do what they show without asking again.

## Item 179
X: Объём — слово пользователя только вместе с путями этого плана и сохранённого слова пользователя о нём: прочитать оба и сделать, что они показывают, не спрашивая снова.
Y: Когда тебя запустил родительский агент и пользователь не может ответить, переданные рамки считаются словом пользователя, только если переданы пути этого плана и сохранённого слова пользователя о нём.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  73| - A parent may pass the scope of a plan the user approved. It is the user's word only with the paths of that plan
  74|   and of the user's saved word on it: read both, then do what they show without asking again.

## Item 180
X: Когда тебя запустил родительский агент и переданы рамки с обоими путями, прочитай оба файла и сделай то, что они показывают, не спрашивая снова.
Y: Объём — слово пользователя только вместе с путями этого плана и сохранённого слова пользователя о нём: прочитать оба и сделать, что они показывают, не спрашивая снова.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  73| - A parent may pass the scope of a plan the user approved. It is the user's word only with the paths of that plan
  74|   and of the user's saved word on it: read both, then do what they show without asking again.

## Item 181
X: Объём без обоих путей — не слово: вернуть свой план с вопросами и остановиться.
Y: Когда тебя запустил родительский агент и пользователь не может ответить, рамки без обоих путей не считаются словом пользователя.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  75| - A scope without both paths is no word: return your plan with its questions, and stop.

## Item 182
X: Объём без обоих путей — не слово: вернуть свой план с вопросами и остановиться.
Y: Когда тебя запустил родительский агент и переданы рамки без обоих путей, верни свой план с его вопросами и остановись.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  75| - A scope without both paths is no word: return your plan with its questions, and stop.

## Item 183
X: Когда тебя запустил родительский агент без рамок плана и пользователь не может ответить, инструкция, которая называет правку, разрешает эту правку по шагам 3, 4 и 6.
Y: Без объёма инструкция, называющая правку, разрешает эту правку шагами 3, 4 и 6.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  76| - With no scope, an instruction that names the edit to make authorizes that edit by steps 3, 4 and 6, and any other

## Item 184
X: Когда тебя запустил родительский агент без рамок плана и пользователь не может ответить, любая другая инструкция разрешает только чтение и ответ.
Y: Без объёма инструкция, называющая правку, разрешает эту правку шагами 3, 4 и 6.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  76| - With no scope, an instruction that names the edit to make authorizes that edit by steps 3, 4 and 6, and any other
  77|   instruction authorizes reading and an answer; neither starts an agent or a session.

## Item 185
X: Когда тебя запустил родительский агент без рамок плана и пользователь не может ответить, инструкция, которая называет правку, разрешает эту правку по шагам 3, 4 и 6.
Y: Без объёма любая другая инструкция разрешает чтение и ответ.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  76| - With no scope, an instruction that names the edit to make authorizes that edit by steps 3, 4 and 6, and any other
  77|   instruction authorizes reading and an answer; neither starts an agent or a session.

## Item 186
X: Когда тебя запустил родительский агент без рамок плана и пользователь не может ответить, любая другая инструкция разрешает только чтение и ответ.
Y: Без объёма любая другая инструкция разрешает чтение и ответ.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  76| - With no scope, an instruction that names the edit to make authorizes that edit by steps 3, 4 and 6, and any other
  77|   instruction authorizes reading and an answer; neither starts an agent or a session.

## Item 187
X: Когда тебя запустил родительский агент без рамок плана и пользователь не может ответить, никакая инструкция не запускает агента или сессию.
Y: Без объёма любая другая инструкция разрешает чтение и ответ.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  76| - With no scope, an instruction that names the edit to make authorizes that edit by steps 3, 4 and 6, and any other
  77|   instruction authorizes reading and an answer; neither starts an agent or a session.

## Item 188
X: Когда тебя запустил родительский агент без рамок плана и пользователь не может ответить, любая другая инструкция разрешает только чтение и ответ.
Y: Без объёма ни та, ни другая инструкция не запускает агента или сессию.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  76| - With no scope, an instruction that names the edit to make authorizes that edit by steps 3, 4 and 6, and any other
  77|   instruction authorizes reading and an answer; neither starts an agent or a session.

## Item 189
X: Каждое `does not hold` восстановить или вынести пользователю как вопрос.
Y: После восстановления шаг 6 запускают снова.
Lines:
 125|    `holds` or `does not hold`. Restore each `does not hold`, or put it to the user as a
 126|    question. Rerun step 6; it, not a second reader, checks what you restored.

## Item 190
X: Без объёма ни та, ни другая инструкция не запускает агента или сессию.
Y: Когда тебя запустил родительский агент без рамок плана и пользователь не может ответить, никакая инструкция не запускает агента или сессию.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  77|   instruction authorizes reading and an answer; neither starts an agent or a session.

## Item 191
X: Research не меняет ни одного файла.
Y: Таблица маршрутов, строка Research, столбец When: маршрут Research не меняет ни одного файла.
Lines:
  21| | Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file | 1, 2, the work by [the research method](references/research.md), 8, 9 |

## Item 192
X: Пользователю пишут на языке его сообщений.
Y: Пользователю пишут на языке его сообщений.
Lines:
  81| Write to the user in the language of their messages, and the skill's files in the language of the skills beside it,

## Item 193
X: Файлы навыка пишут на языке навыков рядом с ним, а если такого нет — на языке пользователя.
Y: Пользователю пишут на языке его сообщений.
Lines:
  81| Write to the user in the language of their messages, and the skill's files in the language of the skills beside it,
  82| else the user's.

## Item 194
X: Пользователю пишут на языке его сообщений.
Y: Файлы навыка пишут на языке соседних навыков, иначе на языке пользователя.
Lines:
  81| Write to the user in the language of their messages, and the skill's files in the language of the skills beside it,
  82| else the user's.

## Item 195
X: Файлы навыка пишут на языке навыков рядом с ним, а если такого нет — на языке пользователя.
Y: Файлы навыка пишут на языке соседних навыков, иначе на языке пользователя.
Lines:
  81| Write to the user in the language of their messages, and the skill's files in the language of the skills beside it,
  82| else the user's.

## Item 196
X: Прочитать агентные инструкции репозитория: AGENTS.md, CLAUDE.md и файлы, которые открывают их ссылки.
Y: Шаг 1: прочитай инструкции агента в репозитории — AGENTS.md, CLAUDE.md и файлы, которые открывают их ссылки.
Lines:
  84| 1. **Read the repository's agent instructions** (`AGENTS.md`, `CLAUDE.md` and the files their links open). Where

## Item 197
X: Прочитать агентные инструкции репозитория: AGENTS.md, CLAUDE.md и файлы, которые открывают их ссылки.
Y: Где инструкции репозитория расходятся с шагами навыка, побеждают инструкции репозитория.
Lines:
  84| 1. **Read the repository's agent instructions** (`AGENTS.md`, `CLAUDE.md` and the files their links open). Where
  85|    they differ from these steps, they win.

## Item 198
X: Где инструкции репозитория расходятся с этими шагами, побеждают инструкции.
Y: Шаг 1: прочитай инструкции агента в репозитории — AGENTS.md, CLAUDE.md и файлы, которые открывают их ссылки.
Lines:
  84| 1. **Read the repository's agent instructions** (`AGENTS.md`, `CLAUDE.md` and the files their links open). Where
  85|    they differ from these steps, they win.

## Item 199
X: Где инструкции репозитория расходятся с этими шагами, побеждают инструкции.
Y: Где инструкции репозитория расходятся с шагами навыка, побеждают инструкции репозитория.
Lines:
  84| 1. **Read the repository's agent instructions** (`AGENTS.md`, `CLAUDE.md` and the files their links open). Where
  85|    they differ from these steps, they win.

## Item 200
X: Шаг 2: сообщения пользователя и показанный ему план сохраняют в файл в каталоге прогона, каждое по мере поступления.
Y: Сохранять сообщения пользователя и показанный ему план в файл в каталоге прогона, каждое по мере появления.
Lines:
  86| 2. **Plan, then wait.** Save the user's messages, and the plan you show them, in a file in the run directory, each as
  87|    it comes. Add to it each thing you promise or start that the plan does not name, one line when you say it; mark

## Item 201
X: Всё, что обещаешь или начинаешь сверх плана, добавляют в этот файл одной строкой в тот момент, когда говоришь об этом.
Y: Сохранять сообщения пользователя и показанный ему план в файл в каталоге прогона, каждое по мере появления.
Lines:
  86| 2. **Plan, then wait.** Save the user's messages, and the plan you show them, in a file in the run directory, each as
  87|    it comes. Add to it each thing you promise or start that the plan does not name, one line when you say it; mark

## Item 202
X: Сохранять сообщения пользователя и показанный ему план в файл в каталоге прогона, каждое по мере появления.
Y: Каждую часть плана и каждую такую добавленную строку отмечают в файле, когда она сделана.
Lines:
  86| 2. **Plan, then wait.** Save the user's messages, and the plan you show them, in a file in the run directory, each as
  87|    it comes. Add to it each thing you promise or start that the plan does not name, one line when you say it; mark
  88|    each part of the plan and each such line when it is done, and drop one only on the user's words. The run

## Item 203
X: Шаг 2: сообщения пользователя и показанный ему план сохраняют в файл в каталоге прогона, каждое по мере поступления.
Y: Дописывать в этот файл всё обещанное или начатое сверх плана, по строке в момент, когда это сказано.
Lines:
  86| 2. **Plan, then wait.** Save the user's messages, and the plan you show them, in a file in the run directory, each as
  87|    it comes. Add to it each thing you promise or start that the plan does not name, one line when you say it; mark

## Item 204
X: Дописывать в этот файл всё обещанное или начатое сверх плана, по строке в момент, когда это сказано.
Y: Всё, что обещаешь или начинаешь сверх плана, добавляют в этот файл одной строкой в тот момент, когда говоришь об этом.
Lines:
  87|    it comes. Add to it each thing you promise or start that the plan does not name, one line when you say it; mark

## Item 205
X: Каждую часть плана и каждую такую добавленную строку отмечают в файле, когда она сделана.
Y: Дописывать в этот файл всё обещанное или начатое сверх плана, по строке в момент, когда это сказано.
Lines:
  87|    it comes. Add to it each thing you promise or start that the plan does not name, one line when you say it; mark
  88|    each part of the plan and each such line when it is done, and drop one only on the user's words. The run

## Item 206
X: Отмечать каждую часть плана и каждую такую строку выполненной; убирать строку только по словам пользователя.
Y: Шаг 2: сообщения пользователя и показанный ему план сохраняют в файл в каталоге прогона, каждое по мере поступления.
Lines:
  86| 2. **Plan, then wait.** Save the user's messages, and the plan you show them, in a file in the run directory, each as
  87|    it comes. Add to it each thing you promise or start that the plan does not name, one line when you say it; mark
  88|    each part of the plan and each such line when it is done, and drop one only on the user's words. The run

## Item 207
X: Отмечать каждую часть плана и каждую такую строку выполненной; убирать строку только по словам пользователя.
Y: Всё, что обещаешь или начинаешь сверх плана, добавляют в этот файл одной строкой в тот момент, когда говоришь об этом.
Lines:
  87|    it comes. Add to it each thing you promise or start that the plan does not name, one line when you say it; mark
  88|    each part of the plan and each such line when it is done, and drop one only on the user's words. The run

## Item 208
X: Каждый агент свежий: он не писал никакой части работы.
Y: Агент получает пути без пересказа и никогда — ожидаемый ответ.
Lines:
  46| Each is fresh: it wrote none of the work, gets paths and no summary, and never the expected answer.

## Item 209
X: Каждую часть плана и каждую такую добавленную строку отмечают в файле, когда она сделана.
Y: Отмечать каждую часть плана и каждую такую строку выполненной; убирать строку только по словам пользователя.
Lines:
  87|    it comes. Add to it each thing you promise or start that the plan does not name, one line when you say it; mark
  88|    each part of the plan and each such line when it is done, and drop one only on the user's words. The run

## Item 210
X: Отмечать каждую часть плана и каждую такую строку выполненной; убирать строку только по словам пользователя.
Y: Часть плана или добавленную строку убирают только по словам пользователя.
Lines:
  87|    it comes. Add to it each thing you promise or start that the plan does not name, one line when you say it; mark
  88|    each part of the plan and each such line when it is done, and drop one only on the user's words. The run

## Item 211
X: Отмечать каждую часть плана и каждую такую строку выполненной; убирать строку только по словам пользователя.
Y: Каталог прогона приватен.
Lines:
  87|    it comes. Add to it each thing you promise or start that the plan does not name, one line when you say it; mark
  88|    each part of the plan and each such line when it is done, and drop one only on the user's words. The run
  89|    directory is private: before anything of it enters the repository or leaves the machine, start the privacy reader

## Item 212
X: Каждую часть плана и каждую такую добавленную строку отмечают в файле, когда она сделана.
Y: Каталог прогона приватен: прежде чем что-либо из него попадёт в репозиторий или покинет машину, запустить privacy reader и дождаться его отметок.
Lines:
  87|    it comes. Add to it each thing you promise or start that the plan does not name, one line when you say it; mark
  88|    each part of the plan and each such line when it is done, and drop one only on the user's words. The run
  89|    directory is private: before anything of it enters the repository or leaves the machine, start the privacy reader
  90|    on it and wait for its marks. Say what you will do and why, and show a short plan with its questions:

## Item 213
X: отклоняет плохой вызов с кодом 2
Y: Читает frontmatter SKILL.md строгим подмножеством YAML: принимает простые, кавычечные и свёрнутые (`>`, `>-`) значения name, description и when_to_use, а любую другую их форму отклоняет, чтобы не считать длину наугад.

## Item 214
X: Каталог прогона приватен: прежде чем что-либо из него попадёт в репозиторий или покинет машину, запустить privacy reader и дождаться его отметок.
Y: Часть плана или добавленную строку убирают только по словам пользователя.
Lines:
  88|    each part of the plan and each such line when it is done, and drop one only on the user's words. The run
  89|    directory is private: before anything of it enters the repository or leaves the machine, start the privacy reader
  90|    on it and wait for its marks. Say what you will do and why, and show a short plan with its questions:

## Item 215
X: Каталог прогона приватен.
Y: Каталог прогона приватен: прежде чем что-либо из него попадёт в репозиторий или покинет машину, запустить privacy reader и дождаться его отметок.
Lines:
  88|    each part of the plan and each such line when it is done, and drop one only on the user's words. The run
  89|    directory is private: before anything of it enters the repository or leaves the machine, start the privacy reader
  90|    on it and wait for its marks. Say what you will do and why, and show a short plan with its questions:

## Item 216
X: Прежде чем что-либо из каталога прогона попадёт в репозиторий или покинет машину, на нём запускают читателя приватности и ждут его отметок.
Y: Каталог прогона приватен: прежде чем что-либо из него попадёт в репозиторий или покинет машину, запустить privacy reader и дождаться его отметок.
Lines:
  88|    each part of the plan and each such line when it is done, and drop one only on the user's words. The run
  89|    directory is private: before anything of it enters the repository or leaves the machine, start the privacy reader
  90|    on it and wait for its marks. Say what you will do and why, and show a short plan with its questions:

## Item 217
X: Перед работой скажи пользователю, что будешь делать и зачем.
Y: Каталог прогона приватен: прежде чем что-либо из него попадёт в репозиторий или покинет машину, запустить privacy reader и дождаться его отметок.
Lines:
  88|    each part of the plan and each such line when it is done, and drop one only on the user's words. The run
  89|    directory is private: before anything of it enters the repository or leaves the machine, start the privacy reader
  90|    on it and wait for its marks. Say what you will do and why, and show a short plan with its questions:

## Item 218
X: Покажи пользователю короткий план с его вопросами.
Y: Каталог прогона приватен: прежде чем что-либо из него попадёт в репозиторий или покинет машину, запустить privacy reader и дождаться его отметок.
Lines:
  88|    each part of the plan and each such line when it is done, and drop one only on the user's words. The run
  89|    directory is private: before anything of it enters the repository or leaves the machine, start the privacy reader
  90|    on it and wait for its marks. Say what you will do and why, and show a short plan with its questions:

## Item 219
X: Сказать, что будет сделано и почему, и показать короткий план с вопросами.
Y: Прежде чем что-либо из каталога прогона попадёт в репозиторий или покинет машину, на нём запускают читателя приватности и ждут его отметок.
Lines:
  89|    directory is private: before anything of it enters the repository or leaves the machine, start the privacy reader
  90|    on it and wait for its marks. Say what you will do and why, and show a short plan with its questions:

## Item 220
X: Сказать, что будет сделано и почему, и показать короткий план с вопросами.
Y: Перед работой скажи пользователю, что будешь делать и зачем.
Lines:
  90|    on it and wait for its marks. Say what you will do and why, and show a short plan with its questions:

## Item 221
X: Покажи пользователю короткий план с его вопросами.
Y: Сказать, что будет сделано и почему, и показать короткий план с вопросами.
Lines:
  90|    on it and wait for its marks. Say what you will do and why, and show a short plan with its questions:

## Item 222
X: План называет проверки.
Y: План называет проверки.
Lines:
  91|    - the checks;

## Item 223
X: План называет каждого агента, чьё условие выполняется или может выполниться в запланированной работе, так, как его запускает его строка таблицы агентов, и с его моделью.
Y: План называет каждого агента, чьё условие выполняется или может выполниться в запланированной работе, так, как его запускает его строка, с моделью.
Lines:
  92|    - each agent whose condition holds or can come to hold in the planned work, as its row starts it, with its model;

## Item 224
X: На Create план называет каждый источник, прочитанный до плана, и что он даёт, по методу исследования (раздел «Review prior work» в references/research.md).
Y: На Create план называет каждый источник, прочитанный до плана, и что он даёт, по методу исследования; они сохраняются в `sources.md`, как говорит «The record».
Lines:
  93|    - on Create, each source read before the plan and what it gives, by
  94|      [the research method](references/research.md#review-prior-work), saved to `sources.md` as
  95|      [the record](references/reflection.md#the-record) says;

## Item 225
X: На Create источники, прочитанные до плана, сохраняют в sources.md так, как говорит раздел «The record» в references/reflection.md.
Y: На Create план называет каждый источник, прочитанный до плана, и что он даёт, по методу исследования; они сохраняются в `sources.md`, как говорит «The record».
Lines:
  93|    - on Create, each source read before the plan and what it gives, by
  94|      [the research method](references/research.md#review-prior-work), saved to `sources.md` as
  95|      [the record](references/reflection.md#the-record) says;

## Item 226
X: При переписывании план называет по заголовку каждый раздел и каждую страницу, которые уходят.
Y: При переписывании план называет по заголовку каждый уходящий раздел и страницу; список сохраняется в файле сообщений со словом пользователя о нём.
Lines:
  96|    - on a rewrite, each section and page that goes, by heading, saved in the messages file with the user's word on it;

## Item 227
X: При переписывании список уходящих разделов и страниц сохраняют в файле сообщений вместе со словом пользователя о нём.
Y: При переписывании план называет по заголовку каждый уходящий раздел и страницу; список сохраняется в файле сообщений со словом пользователя о нём.
Lines:
  96|    - on a rewrite, each section and page that goes, by heading, saved in the messages file with the user's word on it;

## Item 228
X: Для работы с раундами план называет раунд, после которого прогон останавливается; число пользователя заменяет число сессии.
Y: Для работы, которая идёт раундами, план называет раунд, после которого прогон останавливается.
Lines:
  97|    - on work that runs [rounds](references/reflection.md#lenses), the round after which the run stops; the user's
  98|      number replaces yours;

## Item 229
X: Число раундов, названное пользователем, заменяет твоё.
Y: Для работы с раундами план называет раунд, после которого прогон останавливается; число пользователя заменяет число сессии.
Lines:
  97|    - on work that runs [rounds](references/reflection.md#lenses), the round after which the run stops; the user's
  98|      number replaces yours;

## Item 230
X: План даёт грубую оценку: сколько агентов и сессий и примерно сколько времени; без цены и без лимита токенов.
Y: План даёт грубую оценку: сколько будет агентов и сессий и примерно сколько времени займёт работа.
Lines:
  99|    - a rough estimate: how many agents and sessions, and about how long; no price and no token limit.

## Item 231
X: Оценка в плане не называет ни цены, ни лимита токенов.
Y: План даёт грубую оценку: сколько агентов и сессий и примерно сколько времени; без цены и без лимита токенов.
Lines:
  99|    - a rough estimate: how many agents and sessions, and about how long; no price and no token limit.

## Item 232
X: Ждать слова пользователя на план.
Y: Показав план, жди слова пользователя.
Lines:
 101|    Wait for the user's word; an approval that already covers the plan stands, and the request to do the work is not

## Item 233
X: Ждать слова пользователя на план.
Y: Одобрение, которое уже покрывает план, остаётся в силе.
Lines:
 101|    Wait for the user's word; an approval that already covers the plan stands, and the request to do the work is not

## Item 234
X: Ждать слова пользователя на план.
Y: Просьба сделать работу не является одобрением плана.
Lines:
 101|    Wait for the user's word; an approval that already covers the plan stands, and the request to do the work is not
 102|    one.

## Item 235
X: Показав план, жди слова пользователя.
Y: Одобрение, которое уже покрывает план, действует.
Lines:
 101|    Wait for the user's word; an approval that already covers the plan stands, and the request to do the work is not

## Item 236
X: Одобрение, которое уже покрывает план, остаётся в силе.
Y: Одобрение, которое уже покрывает план, действует.
Lines:
 101|    Wait for the user's word; an approval that already covers the plan stands, and the request to do the work is not

## Item 237
X: Просьба сделать работу не является одобрением плана.
Y: Одобрение, которое уже покрывает план, действует.
Lines:
 101|    Wait for the user's word; an approval that already covers the plan stands, and the request to do the work is not
 102|    one.

## Item 238
X: Сам запрос сделать работу одобрением не является.
Y: Показав план, жди слова пользователя.
Lines:
 101|    Wait for the user's word; an approval that already covers the plan stands, and the request to do the work is not
 102|    one.

## Item 239
X: Сам запрос сделать работу одобрением не является.
Y: Одобрение, которое уже покрывает план, остаётся в силе.
Lines:
 101|    Wait for the user's word; an approval that already covers the plan stands, and the request to do the work is not
 102|    one.

## Item 240
X: Сам запрос сделать работу одобрением не является.
Y: Просьба сделать работу не является одобрением плана.
Lines:
 101|    Wait for the user's word; an approval that already covers the plan stands, and the request to do the work is not
 102|    one.

## Item 241
X: Шаг 3: сначала запускают каждую линзу, которую принял пользователь и чья строка запускает её до шага 3.
Y: Сначала запустить каждую принятую пользователем линзу, чья строка запускает её до шага 3, и поступить с её возвратом, как говорит раздел линз.
Lines:
 103| 3. **Copy, then edit.** First start each lens the user accepted whose row starts it before step 3, and act on its
 104|    return as [its section](references/reflection.md#lenses) says. For a skill that exists, copy `<dir>` to `<base>`

## Item 242
X: На возврат такой линзы действуют так, как говорит её раздел в references/reflection.md.
Y: Сначала запустить каждую принятую пользователем линзу, чья строка запускает её до шага 3, и поступить с её возвратом, как говорит раздел линз.
Lines:
 103| 3. **Copy, then edit.** First start each lens the user accepted whose row starts it before step 3, and act on its
 104|    return as [its section](references/reflection.md#lenses) says. For a skill that exists, copy `<dir>` to `<base>`

## Item 243
X: Сначала запустить каждую принятую пользователем линзу, чья строка запускает её до шага 3, и поступить с её возвратом, как говорит раздел линз.
Y: Для существующего навыка `<dir>` копируют в `<base>` до первой правки.
Lines:
 103| 3. **Copy, then edit.** First start each lens the user accepted whose row starts it before step 3, and act on its
 104|    return as [its section](references/reflection.md#lenses) says. For a skill that exists, copy `<dir>` to `<base>`
 105|    before the first edit. Write by [writing.md](references/writing.md).

## Item 244
X: Для существующего навыка скопировать `<dir>` в `<base>` до первой правки.
Y: На возврат такой линзы действуют так, как говорит её раздел в references/reflection.md.
Lines:
 103| 3. **Copy, then edit.** First start each lens the user accepted whose row starts it before step 3, and act on its
 104|    return as [its section](references/reflection.md#lenses) says. For a skill that exists, copy `<dir>` to `<base>`
 105|    before the first edit. Write by [writing.md](references/writing.md).

## Item 245
X: Для существующего навыка скопировать `<dir>` в `<base>` до первой правки.
Y: Для существующего навыка `<dir>` копируют в `<base>` до первой правки.
Lines:
 104|    return as [its section](references/reflection.md#lenses) says. For a skill that exists, copy `<dir>` to `<base>`
 105|    before the first edit. Write by [writing.md](references/writing.md).

## Item 246
X: Для существующего навыка скопировать `<dir>` в `<base>` до первой правки.
Y: Текст пишут по references/writing.md.
Lines:
 104|    return as [its section](references/reflection.md#lenses) says. For a skill that exists, copy `<dir>` to `<base>`
 105|    before the first edit. Write by [writing.md](references/writing.md).

## Item 247
X: Таблица агентов, строка fresh reader, столбец Runs when: свежий читатель работает на Create и на Change, который добавляет шаг, маршрут или файл.
Y: fresh reader работает на Create и на Change, который добавляет шаг, маршрут или файл.
Lines:
  57| | fresh reader | Create; a Change that adds a step, a route or a file | default | strongest | [writing.md](references/writing.md#the-fresh-reader) |

## Item 248
X: Для существующего навыка `<dir>` копируют в `<base>` до первой правки.
Y: Писать по writing.md.
Lines:
 104|    return as [its section](references/reflection.md#lenses) says. For a skill that exists, copy `<dir>` to `<base>`
 105|    before the first edit. Write by [writing.md](references/writing.md).

## Item 249
X: Текст пишут по references/writing.md.
Y: Писать по writing.md.
Lines:
 105|    before the first edit. Write by [writing.md](references/writing.md).

## Item 250
X: Шаг 4: после каждой правки внутри `<skills>` проверяют формат и повторяют, пока проверка не выйдет с кодом 0.
Y: После каждой правки внутри `<skills>` запускать `node "<skill-dir>/scripts/check.mjs" <skills>`, пока не выйдет с кодом 0.
Lines:
 106| 4. **Check the format** after each edit inside `<skills>`, until it exits 0:
 107|    `node "<skill-dir>/scripts/check.mjs" <skills>`, or, in its place, the check of each host the skill targets whose

## Item 251
X: После каждой правки внутри `<skills>` запускать `node "<skill-dir>/scripts/check.mjs" <skills>`, пока не выйдет с кодом 0.
Y: Проверка формата — команда `node "<skill-dir>/scripts/check.mjs" <skills>`.
Lines:
 106| 4. **Check the format** after each edit inside `<skills>`, until it exits 0:
 107|    `node "<skill-dir>/scripts/check.mjs" <skills>`, or, in its place, the check of each host the skill targets whose

## Item 252
X: Вместо check.mjs можно запустить проверку каждого хоста, на который нацелен навык, если адаптер хоста её называет (например, проверку Claude).
Y: После каждой правки внутри `<skills>` запускать `node "<skill-dir>/scripts/check.mjs" <skills>`, пока не выйдет с кодом 0.
Lines:
 106| 4. **Check the format** after each edit inside `<skills>`, until it exits 0:
 107|    `node "<skill-dir>/scripts/check.mjs" <skills>`, or, in its place, the check of each host the skill targets whose
 108|    adapter names one ([Claude's](../claude/references/external.md#checking-a-claude-target-skill)).

## Item 253
X: Проверка формата — команда `node "<skill-dir>/scripts/check.mjs" <skills>`.
Y: Вместо этой команды — проверка каждого хоста, на который нацелен навык и чей адаптер её называет (для Claude — по ссылке).
Lines:
 107|    `node "<skill-dir>/scripts/check.mjs" <skills>`, or, in its place, the check of each host the skill targets whose
 108|    adapter names one ([Claude's](../claude/references/external.md#checking-a-claude-target-skill)).

## Item 254
X: Вместо check.mjs можно запустить проверку каждого хоста, на который нацелен навык, если адаптер хоста её называет (например, проверку Claude).
Y: Вместо этой команды — проверка каждого хоста, на который нацелен навык и чей адаптер её называет (для Claude — по ссылке).
Lines:
 107|    `node "<skill-dir>/scripts/check.mjs" <skills>`, or, in its place, the check of each host the skill targets whose
 108|    adapter names one ([Claude's](../claude/references/external.md#checking-a-claude-target-skill)).

## Item 255
X: Когда навык лежит в плагине, к команде шага 4 добавляют `--installed <plugin-root>`.
Y: Когда навык лежит в плагине, добавить `--installed <plugin-root>` к этой команде и к команде шага 6.
Lines:
 109|    When the skill sits in a plugin, add `--installed <plugin-root>` to this command and step 6's.

## Item 256
X: Когда навык лежит в плагине, к команде шага 6 тоже добавляют `--installed <plugin-root>`.
Y: Когда навык лежит в плагине, добавить `--installed <plugin-root>` к этой команде и к команде шага 6.
Lines:
 109|    When the skill sits in a plugin, add `--installed <plugin-root>` to this command and step 6's.

## Item 257
X: Шаг 5: когда выполняется строка свежего читателя, его запускают так, как говорит его бриф.
Y: Когда выполняется строка fresh reader, запустить его, как говорит его бриф.
Lines:
 110| 5. **Have the text read fresh** when the fresh reader's row holds: start it as
 111|    [its brief](references/writing.md#the-fresh-reader) says.

## Item 258
X: После последней правки запускать шлюз `node "<skill-dir>/scripts/check.mjs" <dir> --against <base> --dispositions <file>`, пока не выйдет с кодом 0.
Y: Шаг 6: после последней правки запускают шлюз и повторяют, пока он не выйдет с кодом 0.
Lines:
 112| 6. **Run the gate** after the last edit, until it exits 0:
   ...
 114|    `node "<skill-dir>/scripts/check.mjs" <dir> --against <base> --dispositions <file>`

## Item 259
X: После последней правки запускать шлюз `node "<skill-dir>/scripts/check.mjs" <dir> --against <base> --dispositions <file>`, пока не выйдет с кодом 0.
Y: Шлюз — команда `node "<skill-dir>/scripts/check.mjs" <dir> --against <base> --dispositions <file>`.
Lines:
 112| 6. **Run the gate** after the last edit, until it exits 0:
   ...
 114|    `node "<skill-dir>/scripts/check.mjs" <dir> --against <base> --dispositions <file>`

## Item 260
X: Шлюз перечисляет каждую строку Markdown-файла из `<base>`, которая теперь не стоит нигде в `<dir>`.
Y: Шлюз перечисляет каждую строку Markdown-файла в `<base>`, которой теперь нигде нет в `<dir>`.
Lines:
 116|    It lists each line of a Markdown file in `<base>` that stands nowhere in `<dir>` now. Answer each with a

## Item 261
X: На возврат такой линзы действуют так, как говорит её раздел в references/reflection.md.
Y: Для существующего навыка скопировать `<dir>` в `<base>` до первой правки.
Lines:
 103| 3. **Copy, then edit.** First start each lens the user accepted whose row starts it before step 3, and act on its
 104|    return as [its section](references/reflection.md#lenses) says. For a skill that exists, copy `<dir>` to `<base>`
 105|    before the first edit. Write by [writing.md](references/writing.md).

## Item 262
X: Шлюз перечисляет каждую строку Markdown-файла из `<base>`, которая теперь не стоит нигде в `<dir>`.
Y: На каждую перечисленную строку отвечают диспозицией в `<file>` в одной из форм, которые печатает шлюз.
Lines:
 116|    It lists each line of a Markdown file in `<base>` that stands nowhere in `<dir>` now. Answer each with a
 117|    disposition in `<file>`, in the forms it prints; a `retired` one quotes the user's saved words, or the item of the

## Item 263
X: Шлюз перечисляет каждую строку Markdown-файла в `<base>`, которой теперь нигде нет в `<dir>`.
Y: На каждую такую строку ответить диспозицией в `<file>`, в формах, которые печатает шлюз.
Lines:
 116|    It lists each line of a Markdown file in `<base>` that stands nowhere in `<dir>` now. Answer each with a
 117|    disposition in `<file>`, in the forms it prints; a `retired` one quotes the user's saved words, or the item of the

## Item 264
X: На каждую перечисленную строку отвечают диспозицией в `<file>` в одной из форм, которые печатает шлюз.
Y: На каждую такую строку ответить диспозицией в `<file>`, в формах, которые печатает шлюз.
Lines:
 116|    It lists each line of a Markdown file in `<base>` that stands nowhere in `<dir>` now. Answer each with a
 117|    disposition in `<file>`, in the forms it prints; a `retired` one quotes the user's saved words, or the item of the

## Item 265
X: На каждую такую строку ответить диспозицией в `<file>`, в формах, которые печатает шлюз.
Y: Диспозиция `retired` цитирует сохранённые слова пользователя или тот пункт сохранённого списка уходящего, который называет раздел или страницу этой строки.
Lines:
 116|    It lists each line of a Markdown file in `<base>` that stands nowhere in `<dir>` now. Answer each with a
 117|    disposition in `<file>`, in the forms it prints; a `retired` one quotes the user's saved words, or the item of the
 118|    saved list of what goes that names the line's section or page. An attributable decision must name the exact fact

## Item 266
X: На каждую перечисленную строку отвечают диспозицией в `<file>` в одной из форм, которые печатает шлюз.
Y: Диспозиция `retired` цитирует сохранённые слова пользователя или пункт сохранённого списка уходящего, называющий раздел или страницу строки.
Lines:
 116|    It lists each line of a Markdown file in `<base>` that stands nowhere in `<dir>` now. Answer each with a
 117|    disposition in `<file>`, in the forms it prints; a `retired` one quotes the user's saved words, or the item of the
 118|    saved list of what goes that names the line's section or page. An attributable decision must name the exact fact

## Item 267
X: Диспозиция `retired` цитирует сохранённые слова пользователя или тот пункт сохранённого списка уходящего, который называет раздел или страницу этой строки.
Y: Диспозиция `retired` цитирует сохранённые слова пользователя или пункт сохранённого списка уходящего, называющий раздел или страницу строки.
Lines:
 117|    disposition in `<file>`, in the forms it prints; a `retired` one quotes the user's saved words, or the item of the
 118|    saved list of what goes that names the line's section or page. An attributable decision must name the exact fact

## Item 268
X: Имя навыка — demo.
Y: Навык называется demo.
Lines:
   2| name: demo

## Item 269
X: Диспозиция `retired` цитирует сохранённые слова пользователя или пункт сохранённого списка уходящего, называющий раздел или страницу строки.
Y: Решение, на которое ссылаются, должно называть ровно тот факт, который удаляется.
Lines:
 117|    disposition in `<file>`, in the forms it prints; a `retired` one quotes the user's saved words, or the item of the
 118|    saved list of what goes that names the line's section or page. An attributable decision must name the exact fact
 119|    retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its

## Item 270
X: Атрибутируемое решение должно называть точный снятый факт.
Y: Диспозиция `retired` цитирует сохранённые слова пользователя или тот пункт сохранённого списка уходящего, который называет раздел или страницу этой строки.
Lines:
 117|    disposition in `<file>`, in the forms it prints; a `retired` one quotes the user's saved words, or the item of the
 118|    saved list of what goes that names the line's section or page. An attributable decision must name the exact fact
 119|    retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its

## Item 271
X: Атрибутируемое решение должно называть точный снятый факт.
Y: Решение, на которое ссылаются, должно называть ровно тот факт, который удаляется.
Lines:
 118|    saved list of what goes that names the line's section or page. An attributable decision must name the exact fact
 119|    retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its

## Item 272
X: Атрибутируемое решение должно называть точный снятый факт.
Y: Остальные обязанности строки, из которой удалён факт, сохраняются.
Lines:
 118|    saved list of what goes that names the line's section or page. An attributable decision must name the exact fact
 119|    retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its

## Item 273
X: Разбирает вызов: каталоги навыков и опции `--installed`, `--against` и `--dispositions`, каждая со значением; неверный вызов отклоняет с причиной и подсказкой по использованию.
Y: запускает ветку шлюза или ветку формата

## Item 274
X: Атрибутируемое решение должно называть точный снятый факт.
Y: Решение из экспортированного набора ответов сначала проверяют на целостность по соответствующей исходной записи.
Lines:
 118|    saved list of what goes that names the line's section or page. An attributable decision must name the exact fact
 119|    retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its
 120|    integrity against its matching source record first; a synthetic actor's output is not the owner's authorization.

## Item 275
X: Решение, на которое ссылаются, должно называть ровно тот факт, который удаляется.
Y: Остальные обязанности на этой строке сохраняются.
Lines:
 118|    saved list of what goes that names the line's section or page. An attributable decision must name the exact fact
 119|    retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its

## Item 276
X: Ничего не меняет на диске: только читает файлы и печатает результат.
Y: разбирает фронтматтер и ссылки

## Item 277
X: Затем, когда выполняется строка auditor, написать `answers.md`, как говорит reflection.md, и запустить auditor.
Y: Аудитора запускают после того, как написан answers.md.
Lines:
 130|    run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write
 131|    `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens

## Item 278
X: Остальные обязанности на этой строке сохраняются.
Y: Остальные обязанности строки, из которой удалён факт, сохраняются.
Lines:
 119|    retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its

## Item 279
X: Решение из экспортированного набора ответов сначала проверяют на целостность по соответствующей исходной записи.
Y: Остальные обязанности на этой строке сохраняются.
Lines:
 119|    retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its
 120|    integrity against its matching source record first; a synthetic actor's output is not the owner's authorization.

## Item 280
X: Решение, на которое ссылаются, должно называть ровно тот факт, который удаляется.
Y: Когда решение приходит из экспортированного набора ответов, сначала проверить его целостность по соответствующей исходной записи.
Lines:
 118|    saved list of what goes that names the line's section or page. An attributable decision must name the exact fact
 119|    retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its
 120|    integrity against its matching source record first; a synthetic actor's output is not the owner's authorization.

## Item 281
X: Остальные обязанности строки, из которой удалён факт, сохраняются.
Y: Когда решение приходит из экспортированного набора ответов, сначала проверить его целостность по соответствующей исходной записи.
Lines:
 119|    retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its
 120|    integrity against its matching source record first; a synthetic actor's output is not the owner's authorization.

## Item 282
X: Объём — слово пользователя только вместе с путями этого плана и сохранённого слова пользователя о нём: прочитать оба и сделать, что они показывают, не спрашивая снова.
Y: Когда тебя запустил родительский агент и переданы рамки с обоими путями, прочитай оба файла и сделай то, что они показывают, не спрашивая снова.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  73| - A parent may pass the scope of a plan the user approved. It is the user's word only with the paths of that plan
  74|   and of the user's saved word on it: read both, then do what they show without asking again.

## Item 283
X: Решение из экспортированного набора ответов сначала проверяют на целостность по соответствующей исходной записи.
Y: Когда решение приходит из экспортированного набора ответов, сначала проверить его целостность по соответствующей исходной записи.
Lines:
 119|    retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its
 120|    integrity against its matching source record first; a synthetic actor's output is not the owner's authorization.

## Item 284
X: Вывод синтетического актора не является разрешением владельца.
Y: Когда решение приходит из экспортированного набора ответов, сначала проверить его целостность по соответствующей исходной записи.
Lines:
 119|    retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its
 120|    integrity against its matching source record first; a synthetic actor's output is not the owner's authorization.

## Item 285
X: Вывод синтетического актора не является разрешением владельца.
Y: Решение из экспортированного набора ответов сначала проверяют на целостность по соответствующей исходной записи.
Lines:
 119|    retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its
 120|    integrity against its matching source record first; a synthetic actor's output is not the owner's authorization.

## Item 286
X: Вывод синтетического актора не является разрешением владельца.
Y: Вывод синтетического актора не является разрешением владельца.
Lines:
 120|    integrity against its matching source record first; a synthetic actor's output is not the owner's authorization.

## Item 287
X: Шаг 7: когда выполняется строка читателя диспозиций, его запускают.
Y: Когда выполняется строка dispositions reader, запустить его.
Lines:
 121| 7. **Have the dispositions read** when the dispositions reader's row holds. Start it and give it only the paths of

## Item 288
X: Читает файл диспозиций (`moved` и `retired`) и проверяет каждую диспозицию: место `moved` — Markdown-файл, который несёт строки сейчас, а не снимок до правки; цитата стоит в пределах пяти строк от названной; `moved` делит с потерянной строкой слово из четырёх и более букв, и строки `moved` вместе несут каждую часть потерянной строки; слова пользователя для `retired` лежат вне проверяемого каталога. Неверную диспозицию печатает как BAD, а для каждой потерянной строки — заготовку `moved` и подсказку, как ответить.
Y: проверяет восемь общих правил

## Item 289
X: Читателю диспозиций дают только пути `<base>`, `<dir>`, `<file>` и сообщений пользователя.
Y: Когда выполняется строка dispositions reader, запустить его.
Lines:
 121| 7. **Have the dispositions read** when the dispositions reader's row holds. Start it and give it only the paths of
 122|    `<base>`, `<dir>`, `<file>` and the user's messages (with the verified source record and exported answers when used).

## Item 290
X: Шаг 7: когда выполняется строка читателя диспозиций, его запускают.
Y: Дать ему только пути `<base>`, `<dir>`, `<file>` и сообщений пользователя.
Lines:
 121| 7. **Have the dispositions read** when the dispositions reader's row holds. Start it and give it only the paths of
 122|    `<base>`, `<dir>`, `<file>` and the user's messages (with the verified source record and exported answers when used).

## Item 291
X: Читателю диспозиций дают только пути `<base>`, `<dir>`, `<file>` и сообщений пользователя.
Y: Дать ему только пути `<base>`, `<dir>`, `<file>` и сообщений пользователя.
Lines:
 121| 7. **Have the dispositions read** when the dispositions reader's row holds. Start it and give it only the paths of
 122|    `<base>`, `<dir>`, `<file>` and the user's messages (with the verified source record and exported answers when used).

## Item 292
X: Дать ему только пути `<base>`, `<dir>`, `<file>` и сообщений пользователя.
Y: Когда используются экспортированные ответы, читателю диспозиций дают ещё проверенную исходную запись и эти ответы.
Lines:
 121| 7. **Have the dispositions read** when the dispositions reader's row holds. Start it and give it only the paths of
 122|    `<base>`, `<dir>`, `<file>` and the user's messages (with the verified source record and exported answers when used).

## Item 293
X: Когда использованы экспортированные ответы, дать также проверенную исходную запись и эти ответы.
Y: Читателю диспозиций дают только пути `<base>`, `<dir>`, `<file>` и сообщений пользователя.
Lines:
 121| 7. **Have the dispositions read** when the dispositions reader's row holds. Start it and give it only the paths of
 122|    `<base>`, `<dir>`, `<file>` and the user's messages (with the verified source record and exported answers when used).

## Item 294
X: Когда используются экспортированные ответы, читателю диспозиций дают ещё проверенную исходную запись и эти ответы.
Y: Когда использованы экспортированные ответы, дать также проверенную исходную запись и эти ответы.
Lines:
 122|    `<base>`, `<dir>`, `<file>` and the user's messages (with the verified source record and exported answers when used).

## Item 295
X: Вопрос читателя диспозиций: стоит ли каждый факт и каждое условие перечисленной строки там, куда указывает диспозиция, или их удаление покрывают слова, на которые можно сослаться, или одобренный пункт списка удаляемого, как говорит шаг 6.
Y: Вопрос агента: для каждого факта и условия перечисленной строки — стоит ли он там, где называет диспозиция, или его снятие покрывают атрибутируемые слова либо одобренный пункт списка уходящего, как говорит шаг 6.
Lines:
 123|    Its question: for each fact and condition of a listed line, does it stand where the disposition names, or do the
 124|    attributable words or approved removal-list item as step 6 says cover its removal? It marks each disposition

## Item 296
X: Вопрос агента: для каждого факта и условия перечисленной строки — стоит ли он там, где называет диспозиция, или его снятие покрывают атрибутируемые слова либо одобренный пункт списка уходящего, как говорит шаг 6.
Y: Читатель диспозиций помечает каждую диспозицию `holds` или `does not hold`.
Lines:
 123|    Its question: for each fact and condition of a listed line, does it stand where the disposition names, or do the
 124|    attributable words or approved removal-list item as step 6 says cover its removal? It marks each disposition
 125|    `holds` or `does not hold`. Restore each `does not hold`, or put it to the user as a

## Item 297
X: Агент помечает каждую диспозицию `holds` или `does not hold`.
Y: Вопрос читателя диспозиций: стоит ли каждый факт и каждое условие перечисленной строки там, куда указывает диспозиция, или их удаление покрывают слова, на которые можно сослаться, или одобренный пункт списка удаляемого, как говорит шаг 6.
Lines:
 123|    Its question: for each fact and condition of a listed line, does it stand where the disposition names, or do the
 124|    attributable words or approved removal-list item as step 6 says cover its removal? It marks each disposition
 125|    `holds` or `does not hold`. Restore each `does not hold`, or put it to the user as a

## Item 298
X: Агент помечает каждую диспозицию `holds` или `does not hold`.
Y: Читатель диспозиций помечает каждую диспозицию `holds` или `does not hold`.
Lines:
 124|    attributable words or approved removal-list item as step 6 says cover its removal? It marks each disposition
 125|    `holds` or `does not hold`. Restore each `does not hold`, or put it to the user as a

## Item 299
X: Агент помечает каждую диспозицию `holds` или `does not hold`.
Y: Каждую диспозицию с отметкой `does not hold` восстанавливают или выносят пользователю вопросом.
Lines:
 124|    attributable words or approved removal-list item as step 6 says cover its removal? It marks each disposition
 125|    `holds` or `does not hold`. Restore each `does not hold`, or put it to the user as a
 126|    question. Rerun step 6; it, not a second reader, checks what you restored.

## Item 300
X: Читатель диспозиций помечает каждую диспозицию `holds` или `does not hold`.
Y: Каждое `does not hold` восстановить или вынести пользователю как вопрос.
Lines:
 124|    attributable words or approved removal-list item as step 6 says cover its removal? It marks each disposition
 125|    `holds` or `does not hold`. Restore each `does not hold`, or put it to the user as a
 126|    question. Rerun step 6; it, not a second reader, checks what you restored.

## Item 301
X: Каждое `does not hold` восстановить или вынести пользователю как вопрос.
Y: Каждую диспозицию с отметкой `does not hold` восстанавливают или выносят пользователю вопросом.
Lines:
 125|    `holds` or `does not hold`. Restore each `does not hold`, or put it to the user as a
 126|    question. Rerun step 6; it, not a second reader, checks what you restored.

## Item 302
X: После восстановления шаг 6 запускают снова.
Y: Каждое `does not hold` восстановить или вынести пользователю как вопрос.
Lines:
 125|    `holds` or `does not hold`. Restore each `does not hold`, or put it to the user as a
 126|    question. Rerun step 6; it, not a second reader, checks what you restored.

## Item 303
X: Восстановленное проверяет шаг 6, а не второй читатель.
Y: Каждое `does not hold` восстановить или вынести пользователю как вопрос.
Lines:
 125|    `holds` or `does not hold`. Restore each `does not hold`, or put it to the user as a
 126|    question. Rerun step 6; it, not a second reader, checks what you restored.

## Item 304
X: Снова выполнить шаг 6: восстановленное проверяет он, а не второй читатель.
Y: Каждую диспозицию с отметкой `does not hold` восстанавливают или выносят пользователю вопросом.
Lines:
 125|    `holds` or `does not hold`. Restore each `does not hold`, or put it to the user as a
 126|    question. Rerun step 6; it, not a second reader, checks what you restored.

## Item 305
X: После восстановления шаг 6 запускают снова.
Y: Снова выполнить шаг 6: восстановленное проверяет он, а не второй читатель.
Lines:
 126|    question. Rerun step 6; it, not a second reader, checks what you restored.

## Item 306
X: Восстановленное проверяет шаг 6, а не второй читатель.
Y: Снова выполнить шаг 6: восстановленное проверяет он, а не второй читатель.
Lines:
 126|    question. Rerun step 6; it, not a second reader, checks what you restored.

## Item 307
X: Шаг 8: когда выполняется строка читателя запроса, его запускают на этой сессии так, как говорит его бриф.
Y: Когда выполняется строка request reader, запустить его по этой сессии, как говорит его бриф.
Lines:
 127| 8. **Reflect**: when the request reader's row holds, start it on this session as
 128|    [its brief](references/reflection.md#the-request-reader) says. Open each finding it returns at its place, and

## Item 308
X: Когда выполняется строка request reader, запустить его по этой сессии, как говорит его бриф.
Y: Каждую находку, которую вернул читатель запроса, открывают в её месте.
Lines:
 127| 8. **Reflect**: when the request reader's row holds, start it on this session as
 128|    [its brief](references/reflection.md#the-request-reader) says. Open each finding it returns at its place, and

## Item 309
X: Шаг 8: когда выполняется строка читателя запроса, его запускают на этой сессии так, как говорит его бриф.
Y: Каждую его находку открыть на её месте.
Lines:
 127| 8. **Reflect**: when the request reader's row holds, start it on this session as
 128|    [its brief](references/reflection.md#the-request-reader) says. Open each finding it returns at its place, and

## Item 310
X: Каждую его находку открыть на её месте.
Y: Каждую находку, которую вернул читатель запроса, открывают в её месте.
Lines:
 128|    [its brief](references/reflection.md#the-request-reader) says. Open each finding it returns at its place, and

## Item 311
X: На каждую устоявшую находку и на каждую строку `part`, `not met` и `unknown` ответить изменением либо назвать её в отчёте.
Y: Шаг 8: когда выполняется строка читателя запроса, его запускают на этой сессии так, как говорит его бриф.
Lines:
 127| 8. **Reflect**: when the request reader's row holds, start it on this session as
 128|    [its brief](references/reflection.md#the-request-reader) says. Open each finding it returns at its place, and
 129|    answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6
 130|    run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write

## Item 312
X: Каждую находку, которую вернул читатель запроса, открывают в её месте.
Y: На каждую устоявшую находку и на каждую строку `part`, `not met` и `unknown` ответить изменением либо назвать её в отчёте.
Lines:
 128|    [its brief](references/reflection.md#the-request-reader) says. Open each finding it returns at its place, and
 129|    answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6
 130|    run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write

## Item 313
X: На каждую подтвердившуюся находку читателя запроса и на каждую его строку `part`, `not met` и `unknown` отвечают изменением или называют её в отчёте.
Y: На каждую устоявшую находку и на каждую строку `part`, `not met` и `unknown` ответить изменением либо назвать её в отчёте.
Lines:
 128|    [its brief](references/reflection.md#the-request-reader) says. Open each finding it returns at its place, and
 129|    answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6
 130|    run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write

## Item 314
X: На каждую устоявшую находку и на каждую строку `part`, `not met` и `unknown` ответить изменением либо назвать её в отчёте.
Y: После такого изменения шаги 4 и 6 запускают снова там, где их проходит маршрут.
Lines:
 128|    [its brief](references/reflection.md#the-request-reader) says. Open each finding it returns at its place, and
 129|    answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6
 130|    run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write

## Item 315
X: Когда выполняется строка аудитора, пишут answers.md так, как говорит раздел «The answers» в references/reflection.md.
Y: На каждую устоявшую находку и на каждую строку `part`, `not met` и `unknown` ответить изменением либо назвать её в отчёте.
Lines:
 128|    [its brief](references/reflection.md#the-request-reader) says. Open each finding it returns at its place, and
 129|    answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6
 130|    run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write
 131|    `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens

## Item 316
X: На каждую подтвердившуюся находку читателя запроса и на каждую его строку `part`, `not met` и `unknown` отвечают изменением или называют её в отчёте.
Y: После такого изменения шаги 4 и 6 выполняются снова там, где маршрут их проходит.
Lines:
 129|    answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6
 130|    run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write

## Item 317
X: После такого изменения шаги 4 и 6 запускают снова там, где их проходит маршрут.
Y: После такого изменения шаги 4 и 6 выполняются снова там, где маршрут их проходит.
Lines:
 129|    answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6
 130|    run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write

## Item 318
X: После такого изменения шаги 4 и 6 выполняются снова там, где маршрут их проходит.
Y: Когда выполняется строка аудитора, пишут answers.md так, как говорит раздел «The answers» в references/reflection.md.
Lines:
 129|    answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6
 130|    run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write
 131|    `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens

## Item 319
X: На каждую подтвердившуюся находку читателя запроса и на каждую его строку `part`, `not met` и `unknown` отвечают изменением или называют её в отчёте.
Y: Затем, когда выполняется строка auditor, написать `answers.md`, как говорит reflection.md, и запустить auditor.
Lines:
 129|    answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6
 130|    run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write
 131|    `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens

## Item 320
X: Когда тебя запустил родительский агент и пользователь не может ответить, рамки без обоих путей не считаются словом пользователя.
Y: Раздел действует, когда сессию запустил родительский агент и ни один пользователь ответить не может.
Lines:
  70| When a parent agent started you and no user can answer:
   ...
  75| - A scope without both paths is no word: return your plan with its questions, and stop.

## Item 321
X: После такого изменения шаги 4 и 6 запускают снова там, где их проходит маршрут.
Y: Затем, когда выполняется строка auditor, написать `answers.md`, как говорит reflection.md, и запустить auditor.
Lines:
 129|    answer each that stands, and each `part`, `not met` and `unknown` row, with a change, after which steps 4 and 6
 130|    run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write
 131|    `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens

## Item 322
X: Когда выполняется строка аудитора, пишут answers.md так, как говорит раздел «The answers» в references/reflection.md.
Y: Затем, когда выполняется строка auditor, написать `answers.md`, как говорит reflection.md, и запустить auditor.
Lines:
 130|    run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write
 131|    `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens

## Item 323
X: Чем весомее решение, тем сильнее модель агента.
Y: Чем весомее решение, тем сильнее модель: фиксированный вопрос по файлам — обычная модель хоста (дешёвый уровень).
Lines:
  50| - The weightier the decision, the stronger the model: a fixed question against files takes the host's ordinary
  51|   model, its cheap tier; a read of a whole text or design, or of what will be published, takes its strongest, its top

## Item 324
X: Аудитора запускают после того, как написан answers.md.
Y: Затем, когда выполняется строка auditor, написать `answers.md`, как говорит reflection.md, и запустить auditor.
Lines:
 130|    run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write
 131|    `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens

## Item 325
X: На шаге 8 запускают каждую линзу, которую принял пользователь и чья строка запускает её на шаге 8.
Y: Затем, когда выполняется строка auditor, написать `answers.md`, как говорит reflection.md, и запустить auditor.
Lines:
 130|    run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write
 131|    `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens
 132|    the user accepted whose row starts it at step 8; then add the run's rows to

## Item 326
X: Когда выполняется строка аудитора, пишут answers.md так, как говорит раздел «The answers» в references/reflection.md.
Y: Запустить каждую принятую пользователем линзу, чья строка запускает её на шаге 8.
Lines:
 130|    run again where the route takes them, or name it in the report. Then, when the auditor's row holds, write
 131|    `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens
 132|    the user accepted whose row starts it at step 8; then add the run's rows to

## Item 327
X: Аудитора запускают после того, как написан answers.md.
Y: Запустить каждую принятую пользователем линзу, чья строка запускает её на шаге 8.
Lines:
 131|    `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens
 132|    the user accepted whose row starts it at step 8; then add the run's rows to

## Item 328
X: На шаге 8 запускают каждую линзу, которую принял пользователь и чья строка запускает её на шаге 8.
Y: Запустить каждую принятую пользователем линзу, чья строка запускает её на шаге 8.
Lines:
 131|    `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens
 132|    the user accepted whose row starts it at step 8; then add the run's rows to

## Item 329
X: В конце шага 8 строки прогона добавляют в scorecard (раздел «The scorecard» в references/reflection.md).
Y: Запустить каждую принятую пользователем линзу, чья строка запускает её на шаге 8.
Lines:
 131|    `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens
 132|    the user accepted whose row starts it at step 8; then add the run's rows to
 133|    [the scorecard](references/reflection.md#the-scorecard).

## Item 330
X: Затем добавить строки прогона в scorecard.
Y: На шаге 8 запускают каждую линзу, которую принял пользователь и чья строка запускает её на шаге 8.
Lines:
 131|    `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor; start each lens
 132|    the user accepted whose row starts it at step 8; then add the run's rows to
 133|    [the scorecard](references/reflection.md#the-scorecard).

## Item 331
X: Затем добавить строки прогона в scorecard.
Y: В конце шага 8 строки прогона добавляют в scorecard (раздел «The scorecard» в references/reflection.md).
Lines:
 132|    the user accepted whose row starts it at step 8; then add the run's rows to
 133|    [the scorecard](references/reflection.md#the-scorecard).

## Item 332
X: Шаг 9 — отчёт.
Y: Последний, девятый шаг — отчёт пользователю.
Lines:
 134| 9. **Report**:

## Item 333
X: Для Research отчёт даёт ответ и свидетельства, на которых он стоит.
Y: Для Research отчёт даёт ответ и доказательства, на которых он стоит.
Lines:
 135|    - for Research, the answer and the evidence it rests on;

## Item 334
X: Отчёт говорит, что изменилось.
Y: Отчёт говорит, что изменилось.
Lines:
 136|    - what changed;

## Item 335
X: Отчёт говорит, что проверено и с каким итогом.
Y: Отчёт говорит, что проверено и с каким итогом.
Lines:
 137|    - what was checked, and how it came out;

## Item 336
X: Таблица агентов, строка a lens, столбец Runs when: линза работает, когда выполняется её строка в разделе «Lenses» файла references/reflection.md.
Y: Линза: запуск offer, сильнейшая модель, бриф — reflection.md «Lenses».
Lines:
  64| | a lens | its row in [reflection.md](references/reflection.md#lenses) holds | offer | strongest | [reflection.md](references/reflection.md#lenses) |

## Item 337
X: Отчёт даёт отметки каждого агента или причину, по которой он не работал.
Y: Отчёт даёт отметки каждого агента или причину, по которой агент не работал.
Lines:
 138|    - each agent's marks, or why it did not run;

## Item 338
X: Таблица агентов, строка privacy reader, столбец Model: читатель приватности работает на самой сильной модели.
Y: privacy reader работает, когда файл каталога прогона или отрывок, приписанный пользователю, должен попасть в репозиторий или покинуть машину.
Lines:
  63| | privacy reader | a file of the run directory, or a passage attributed to the user, is to enter the repository or leave the machine | default | strongest | [reflection.md](references/reflection.md#the-record) |

## Item 339
X: Отчёт называет возражения, которые ещё открыты.
Y: Отчёт называет возражения, оставшиеся открытыми.
Lines:
 139|    - objections still open;

## Item 340
X: Отчёт называет обещанное или начатое, что осталось открытым.
Y: Отчёт называет обещанное или начатое, что осталось открытым.
Lines:
 140|    - what was promised or started and is left open, and, where step 2's file exists, each part of the plan and each

## Item 341
X: Отчёт называет обещанное или начатое, что осталось открытым.
Y: Если файл шага 2 существует, отчёт называет каждую часть плана и каждое обещанное или начатое вне плана, что этот файл не отметил сделанным.
Lines:
 140|    - what was promised or started and is left open, and, where step 2's file exists, each part of the plan and each
 141|      thing promised or started outside it that the file does not mark done;

## Item 342
X: Где есть файл шага 2, отчёт называет каждую часть плана и каждое обещанное или начатое сверх него, что файл не отмечает выполненным.
Y: Отчёт называет обещанное или начатое, что осталось открытым.
Lines:
 140|    - what was promised or started and is left open, and, where step 2's file exists, each part of the plan and each
 141|      thing promised or started outside it that the file does not mark done;

## Item 343
X: Если файл шага 2 существует, отчёт называет каждую часть плана и каждое обещанное или начатое вне плана, что этот файл не отметил сделанным.
Y: Где есть файл шага 2, отчёт называет каждую часть плана и каждое обещанное или начатое сверх него, что файл не отмечает выполненным.
Lines:
 140|    - what was promised or started and is left open, and, where step 2's file exists, each part of the plan and each
 141|      thing promised or started outside it that the file does not mark done;

## Item 344
X: Отчёт называет то, что не запускалось.
Y: Отчёт называет то, что не запускалось.
Lines:
 142|    - what did not run;

## Item 345
X: На Create и Change отчёт говорит, что по этой сессии можно провести ретро (раздел «A retro» в references/reflection.md).
Y: На Create и Change отчёт говорит, что может последовать ретро этой сессии.
Lines:
 143|    - on Create and Change, that [a retro](references/reflection.md#a-retro) on this session can follow.

## Item 346
X: разбирает фронтматтер и ссылки
Y: Разбирает вызов: каталоги навыков и опции `--installed`, `--against` и `--dispositions`, каждая со значением; неверный вызов отклоняет с причиной и подсказкой по использованию.

## Item 347
X: Читает frontmatter SKILL.md строгим подмножеством YAML: принимает простые, кавычечные и свёрнутые (`>`, `>-`) значения name, description и when_to_use, а любую другую их форму отклоняет, чтобы не считать длину наугад.
Y: разбирает фронтматтер и ссылки

## Item 348
X: Проверяет поля frontmatter по открытой спецификации: name состоит только из строчных латинских букв, цифр и дефисов, совпадает с именем папки, не длиннее 64 знаков и не имеет дефиса на краю или двойного (правила 1 и 9); description есть и не длиннее 1024 знаков (правило 10).
Y: разбирает фронтматтер и ссылки

## Item 349
X: dispositions reader работает, когда шлюз сообщает об отвеченной диспозиции, которую ещё не читал ни один dispositions reader.
Y: Таблица агентов, строка dispositions reader, столбец Model: читатель диспозиций работает на обычной модели.
Lines:
  58| | dispositions reader | the gate reports a disposition answered that no dispositions reader has read | default | ordinary | step 7 |

## Item 350
X: Проверяет, что тело SKILL.md после frontmatter короче 500 строк (правило 3).
Y: разбирает фронтматтер и ссылки

## Item 351
X: разбирает фронтматтер и ссылки
Y: Обходит SKILL.md и Markdown-страницы, до которых он доходит по относительным inline-ссылкам внутри папки навыка; ссылка из SKILL.md на каталог считается ссылкой на каждый Markdown-файл прямо в нём; ссылки внутри code span и fenced-блоков и ссылки в стиле reference не читаются.

## Item 352
X: разбирает фронтматтер и ссылки
Y: Проверяет ссылки: каждая относительная ссылка открывается вместе со своим якорем (правило 8), каждая достижимая страница связана прямо из SKILL.md (правило 6), каждый Markdown-файл в references/ связан из SKILL.md (правило 11), и ни одна ссылка не выходит из установленных папок, в том числе через символьную ссылку (правило 12); граница установки — родитель папки навыка или каталог из `--installed`.

## Item 353
X: Печатает каждое нарушенное правило с его нарушениями, а по каждому навыку — итоговую строку: сколько правил прошло, сколько файлов прочитано и сколько навык занимает от лимитов name, description и тела.
Y: разбирает фронтматтер и ссылки

## Item 354
X: С `--against` работает как шлюз: сравнивает Markdown-файлы снимка до правки с Markdown, который есть сейчас в проверяемом каталоге и в соседних папках с SKILL.md, и перечисляет как LOST каждую строку, которой больше нигде нет; строки из 12 знаков и меньше после свёртки и строки из одних ссылок не держит, а перенос строк, переезд в другой файл, смену цели ссылки и одну опечатку в слове не считает потерей.
Y: разбирает фронтматтер и ссылки

## Item 355
X: Читает файл диспозиций (`moved` и `retired`) и проверяет каждую диспозицию: место `moved` — Markdown-файл, который несёт строки сейчас, а не снимок до правки; цитата стоит в пределах пяти строк от названной; `moved` делит с потерянной строкой слово из четырёх и более букв, и строки `moved` вместе несут каждую часть потерянной строки; слова пользователя для `retired` лежат вне проверяемого каталога. Неверную диспозицию печатает как BAD, а для каждой потерянной строки — заготовку `moved` и подсказку, как ответить.
Y: разбирает фронтматтер и ссылки

## Item 356
X: Экспортирует `rules`, `skillAt`, `LIMITS`, `preserved`, `main` и помощники разбора, чтобы набор тестов репозитория мог их импортировать и добавить свои навыки и свой обход.
Y: разбирает фронтматтер и ссылки

## Item 357
X: разбирает фронтматтер и ссылки
Y: Ничего не меняет на диске: только читает файлы и печатает результат.

## Item 358
X: обходит страницы навыка
Y: Разбирает вызов: каталоги навыков и опции `--installed`, `--against` и `--dispositions`, каждая со значением; неверный вызов отклоняет с причиной и подсказкой по использованию.

## Item 359
X: Читает frontmatter SKILL.md строгим подмножеством YAML: принимает простые, кавычечные и свёрнутые (`>`, `>-`) значения name, description и when_to_use, а любую другую их форму отклоняет, чтобы не считать длину наугад.
Y: обходит страницы навыка

## Item 360
X: обходит страницы навыка
Y: Проверяет поля frontmatter по открытой спецификации: name состоит только из строчных латинских букв, цифр и дефисов, совпадает с именем папки, не длиннее 64 знаков и не имеет дефиса на краю или двойного (правила 1 и 9); description есть и не длиннее 1024 знаков (правило 10).

## Item 361
X: обходит страницы навыка
Y: Проверяет, что тело SKILL.md после frontmatter короче 500 строк (правило 3).

## Item 362
X: обходит страницы навыка
Y: Обходит SKILL.md и Markdown-страницы, до которых он доходит по относительным inline-ссылкам внутри папки навыка; ссылка из SKILL.md на каталог считается ссылкой на каждый Markdown-файл прямо в нём; ссылки внутри code span и fenced-блоков и ссылки в стиле reference не читаются.

## Item 363
X: обходит страницы навыка
Y: Проверяет ссылки: каждая относительная ссылка открывается вместе со своим якорем (правило 8), каждая достижимая страница связана прямо из SKILL.md (правило 6), каждый Markdown-файл в references/ связан из SKILL.md (правило 11), и ни одна ссылка не выходит из установленных папок, в том числе через символьную ссылку (правило 12); граница установки — родитель папки навыка или каталог из `--installed`.

## Item 364
X: Печатает каждое нарушенное правило с его нарушениями, а по каждому навыку — итоговую строку: сколько правил прошло, сколько файлов прочитано и сколько навык занимает от лимитов name, description и тела.
Y: обходит страницы навыка

## Item 365
X: обходит страницы навыка
Y: С `--against` работает как шлюз: сравнивает Markdown-файлы снимка до правки с Markdown, который есть сейчас в проверяемом каталоге и в соседних папках с SKILL.md, и перечисляет как LOST каждую строку, которой больше нигде нет; строки из 12 знаков и меньше после свёртки и строки из одних ссылок не держит, а перенос строк, переезд в другой файл, смену цели ссылки и одну опечатку в слове не считает потерей.

## Item 366
X: Читает файл диспозиций (`moved` и `retired`) и проверяет каждую диспозицию: место `moved` — Markdown-файл, который несёт строки сейчас, а не снимок до правки; цитата стоит в пределах пяти строк от названной; `moved` делит с потерянной строкой слово из четырёх и более букв, и строки `moved` вместе несут каждую часть потерянной строки; слова пользователя для `retired` лежат вне проверяемого каталога. Неверную диспозицию печатает как BAD, а для каждой потерянной строки — заготовку `moved` и подсказку, как ответить.
Y: обходит страницы навыка

## Item 367
X: Экспортирует `rules`, `skillAt`, `LIMITS`, `preserved`, `main` и помощники разбора, чтобы набор тестов репозитория мог их импортировать и добавить свои навыки и свой обход.
Y: обходит страницы навыка

## Item 368
X: Ничего не меняет на диске: только читает файлы и печатает результат.
Y: обходит страницы навыка

## Item 369
X: проверяет восемь общих правил
Y: Разбирает вызов: каталоги навыков и опции `--installed`, `--against` и `--dispositions`, каждая со значением; неверный вызов отклоняет с причиной и подсказкой по использованию.

## Item 370
X: Перед загрузкой нужно спросить пользователя.
Y: Загрузке предшествует вопрос пользователю.
Lines:
   7| 1. Ask before uploading; stop on refusal.

## Item 371
X: Когда решение приходит из экспортированного набора ответов, сначала проверить его целостность по соответствующей исходной записи.
Y: Решение, на которое ссылаются, должно называть ровно тот факт, который удаляется.
Lines:
 118|    saved list of what goes that names the line's section or page. An attributable decision must name the exact fact
 119|    retired; preserve the other duties on that line. When a decision comes from an exported answer bundle, verify its
 120|    integrity against its matching source record first; a synthetic actor's output is not the owner's authorization.

## Item 372
X: проверяет восемь общих правил
Y: Читает frontmatter SKILL.md строгим подмножеством YAML: принимает простые, кавычечные и свёрнутые (`>`, `>-`) значения name, description и when_to_use, а любую другую их форму отклоняет, чтобы не считать длину наугад.

## Item 373
X: Проверяет поля frontmatter по открытой спецификации: name состоит только из строчных латинских букв, цифр и дефисов, совпадает с именем папки, не длиннее 64 знаков и не имеет дефиса на краю или двойного (правила 1 и 9); description есть и не длиннее 1024 знаков (правило 10).
Y: проверяет восемь общих правил

## Item 374
X: проверяет восемь общих правил
Y: Проверяет, что тело SKILL.md после frontmatter короче 500 строк (правило 3).

## Item 375
X: Обходит SKILL.md и Markdown-страницы, до которых он доходит по относительным inline-ссылкам внутри папки навыка; ссылка из SKILL.md на каталог считается ссылкой на каждый Markdown-файл прямо в нём; ссылки внутри code span и fenced-блоков и ссылки в стиле reference не читаются.
Y: проверяет восемь общих правил

## Item 376
X: Проверяет ссылки: каждая относительная ссылка открывается вместе со своим якорем (правило 8), каждая достижимая страница связана прямо из SKILL.md (правило 6), каждый Markdown-файл в references/ связан из SKILL.md (правило 11), и ни одна ссылка не выходит из установленных папок, в том числе через символьную ссылку (правило 12); граница установки — родитель папки навыка или каталог из `--installed`.
Y: проверяет восемь общих правил

## Item 377
X: проверяет восемь общих правил
Y: Печатает каждое нарушенное правило с его нарушениями, а по каждому навыку — итоговую строку: сколько правил прошло, сколько файлов прочитано и сколько навык занимает от лимитов name, description и тела.

## Item 378
X: С `--against` работает как шлюз: сравнивает Markdown-файлы снимка до правки с Markdown, который есть сейчас в проверяемом каталоге и в соседних папках с SKILL.md, и перечисляет как LOST каждую строку, которой больше нигде нет; строки из 12 знаков и меньше после свёртки и строки из одних ссылок не держит, а перенос строк, переезд в другой файл, смену цели ссылки и одну опечатку в слове не считает потерей.
Y: проверяет восемь общих правил

## Item 379
X: Ничего не меняет на диске: только читает файлы и печатает результат.
Y: запускает ветку шлюза или ветку формата

## Item 380
X: проверяет восемь общих правил
Y: Читает файл диспозиций (`moved` и `retired`) и проверяет каждую диспозицию: место `moved` — Markdown-файл, который несёт строки сейчас, а не снимок до правки; цитата стоит в пределах пяти строк от названной; `moved` делит с потерянной строкой слово из четырёх и более букв, и строки `moved` вместе несут каждую часть потерянной строки; слова пользователя для `retired` лежат вне проверяемого каталога. Неверную диспозицию печатает как BAD, а для каждой потерянной строки — заготовку `moved` и подсказку, как ответить.

## Item 381
X: Экспортирует `rules`, `skillAt`, `LIMITS`, `preserved`, `main` и помощники разбора, чтобы набор тестов репозитория мог их импортировать и добавить свои навыки и свой обход.
Y: проверяет восемь общих правил

## Item 382
X: Retro проходит шаги 1, 2, работу по разделу «A retro», 9.
Y: Таблица маршрутов, строка Retro, столбец Steps: маршрут Retro проходит шаги 1 и 2, затем работу по разделу о ретро (references/reflection.md, «A retro»), затем шаг 9.
Lines:
  22| | Retro | a retro of a use of rnd; edits no skill | 1, 2, the work by [a retro](references/reflection.md#a-retro), 9 |

## Item 383
X: проверяет восемь общих правил
Y: Ничего не меняет на диске: только читает файлы и печатает результат.

## Item 384
X: печатает лимиты
Y: Разбирает вызов: каталоги навыков и опции `--installed`, `--against` и `--dispositions`, каждая со значением; неверный вызов отклоняет с причиной и подсказкой по использованию.

## Item 385
X: печатает лимиты
Y: Читает frontmatter SKILL.md строгим подмножеством YAML: принимает простые, кавычечные и свёрнутые (`>`, `>-`) значения name, description и when_to_use, а любую другую их форму отклоняет, чтобы не считать длину наугад.

## Item 386
X: печатает лимиты
Y: Проверяет поля frontmatter по открытой спецификации: name состоит только из строчных латинских букв, цифр и дефисов, совпадает с именем папки, не длиннее 64 знаков и не имеет дефиса на краю или двойного (правила 1 и 9); description есть и не длиннее 1024 знаков (правило 10).

## Item 387
X: печатает лимиты
Y: Проверяет, что тело SKILL.md после frontmatter короче 500 строк (правило 3).

## Item 388
X: Обходит SKILL.md и Markdown-страницы, до которых он доходит по относительным inline-ссылкам внутри папки навыка; ссылка из SKILL.md на каталог считается ссылкой на каждый Markdown-файл прямо в нём; ссылки внутри code span и fenced-блоков и ссылки в стиле reference не читаются.
Y: печатает лимиты

## Item 389
X: Разбирает вызов: каталоги навыков и опции `--installed`, `--against` и `--dispositions`, каждая со значением; неверный вызов отклоняет с причиной и подсказкой по использованию.
Y: разбирает фронтматтер и ссылки

## Item 390
X: Проверяет ссылки: каждая относительная ссылка открывается вместе со своим якорем (правило 8), каждая достижимая страница связана прямо из SKILL.md (правило 6), каждый Markdown-файл в references/ связан из SKILL.md (правило 11), и ни одна ссылка не выходит из установленных папок, в том числе через символьную ссылку (правило 12); граница установки — родитель папки навыка или каталог из `--installed`.
Y: печатает лимиты

## Item 391
X: Печатает каждое нарушенное правило с его нарушениями, а по каждому навыку — итоговую строку: сколько правил прошло, сколько файлов прочитано и сколько навык занимает от лимитов name, description и тела.
Y: печатает лимиты

## Item 392
X: Перед загрузкой файл проверяют скриптом.
Y: Файл сначала проходит проверку скриптом, потом загружается.
Lines:
   8| 2. Check the file with `node scripts/check.mjs <file>`.

## Item 393
X: печатает лимиты
Y: С `--against` работает как шлюз: сравнивает Markdown-файлы снимка до правки с Markdown, который есть сейчас в проверяемом каталоге и в соседних папках с SKILL.md, и перечисляет как LOST каждую строку, которой больше нигде нет; строки из 12 знаков и меньше после свёртки и строки из одних ссылок не держит, а перенос строк, переезд в другой файл, смену цели ссылки и одну опечатку в слове не считает потерей.

## Item 394
X: печатает лимиты
Y: Читает файл диспозиций (`moved` и `retired`) и проверяет каждую диспозицию: место `moved` — Markdown-файл, который несёт строки сейчас, а не снимок до правки; цитата стоит в пределах пяти строк от названной; `moved` делит с потерянной строкой слово из четырёх и более букв, и строки `moved` вместе несут каждую часть потерянной строки; слова пользователя для `retired` лежат вне проверяемого каталога. Неверную диспозицию печатает как BAD, а для каждой потерянной строки — заготовку `moved` и подсказку, как ответить.

## Item 395
X: печатает лимиты
Y: Экспортирует `rules`, `skillAt`, `LIMITS`, `preserved`, `main` и помощники разбора, чтобы набор тестов репозитория мог их импортировать и добавить свои навыки и свой обход.

## Item 396
X: Ничего не меняет на диске: только читает файлы и печатает результат.
Y: печатает лимиты

## Item 397
X: Разбирает вызов: каталоги навыков и опции `--installed`, `--against` и `--dispositions`, каждая со значением; неверный вызов отклоняет с причиной и подсказкой по использованию.
Y: собирает «файлы сейчас»

## Item 398
X: собирает «файлы сейчас»
Y: Читает frontmatter SKILL.md строгим подмножеством YAML: принимает простые, кавычечные и свёрнутые (`>`, `>-`) значения name, description и when_to_use, а любую другую их форму отклоняет, чтобы не считать длину наугад.

## Item 399
X: Проверяет поля frontmatter по открытой спецификации: name состоит только из строчных латинских букв, цифр и дефисов, совпадает с именем папки, не длиннее 64 знаков и не имеет дефиса на краю или двойного (правила 1 и 9); description есть и не длиннее 1024 знаков (правило 10).
Y: собирает «файлы сейчас»

## Item 400
X: собирает «файлы сейчас»
Y: Проверяет, что тело SKILL.md после frontmatter короче 500 строк (правило 3).

## Item 401
X: Диспозиция `retired` цитирует сохранённые слова пользователя или пункт сохранённого списка уходящего, называющий раздел или страницу строки.
Y: На каждую перечисленную строку отвечают диспозицией в `<file>` в одной из форм, которые печатает шлюз.
Lines:
 116|    It lists each line of a Markdown file in `<base>` that stands nowhere in `<dir>` now. Answer each with a
 117|    disposition in `<file>`, in the forms it prints; a `retired` one quotes the user's saved words, or the item of the
 118|    saved list of what goes that names the line's section or page. An attributable decision must name the exact fact

## Item 402
X: Обходит SKILL.md и Markdown-страницы, до которых он доходит по относительным inline-ссылкам внутри папки навыка; ссылка из SKILL.md на каталог считается ссылкой на каждый Markdown-файл прямо в нём; ссылки внутри code span и fenced-блоков и ссылки в стиле reference не читаются.
Y: собирает «файлы сейчас»

## Item 403
X: Проверяет ссылки: каждая относительная ссылка открывается вместе со своим якорем (правило 8), каждая достижимая страница связана прямо из SKILL.md (правило 6), каждый Markdown-файл в references/ связан из SKILL.md (правило 11), и ни одна ссылка не выходит из установленных папок, в том числе через символьную ссылку (правило 12); граница установки — родитель папки навыка или каталог из `--installed`.
Y: собирает «файлы сейчас»

## Item 404
X: Печатает каждое нарушенное правило с его нарушениями, а по каждому навыку — итоговую строку: сколько правил прошло, сколько файлов прочитано и сколько навык занимает от лимитов name, description и тела.
Y: собирает «файлы сейчас»

## Item 405
X: собирает «файлы сейчас»
Y: С `--against` работает как шлюз: сравнивает Markdown-файлы снимка до правки с Markdown, который есть сейчас в проверяемом каталоге и в соседних папках с SKILL.md, и перечисляет как LOST каждую строку, которой больше нигде нет; строки из 12 знаков и меньше после свёртки и строки из одних ссылок не держит, а перенос строк, переезд в другой файл, смену цели ссылки и одну опечатку в слове не считает потерей.

## Item 406
X: собирает «файлы сейчас»
Y: Читает файл диспозиций (`moved` и `retired`) и проверяет каждую диспозицию: место `moved` — Markdown-файл, который несёт строки сейчас, а не снимок до правки; цитата стоит в пределах пяти строк от названной; `moved` делит с потерянной строкой слово из четырёх и более букв, и строки `moved` вместе несут каждую часть потерянной строки; слова пользователя для `retired` лежат вне проверяемого каталога. Неверную диспозицию печатает как BAD, а для каждой потерянной строки — заготовку `moved` и подсказку, как ответить.

## Item 407
X: Экспортирует `rules`, `skillAt`, `LIMITS`, `preserved`, `main` и помощники разбора, чтобы набор тестов репозитория мог их импортировать и добавить свои навыки и свой обход.
Y: собирает «файлы сейчас»

## Item 408
X: собирает «файлы сейчас»
Y: Ничего не меняет на диске: только читает файлы и печатает результат.

## Item 409
X: решает, перенесена ли строка
Y: Разбирает вызов: каталоги навыков и опции `--installed`, `--against` и `--dispositions`, каждая со значением; неверный вызов отклоняет с причиной и подсказкой по использованию.

## Item 410
X: решает, перенесена ли строка
Y: Читает frontmatter SKILL.md строгим подмножеством YAML: принимает простые, кавычечные и свёрнутые (`>`, `>-`) значения name, description и when_to_use, а любую другую их форму отклоняет, чтобы не считать длину наугад.

## Item 411
X: Проверяет поля frontmatter по открытой спецификации: name состоит только из строчных латинских букв, цифр и дефисов, совпадает с именем папки, не длиннее 64 знаков и не имеет дефиса на краю или двойного (правила 1 и 9); description есть и не длиннее 1024 знаков (правило 10).
Y: решает, перенесена ли строка

## Item 412
X: evaluator и confirmer: запуск default, обычная модель, бриф — research.md «Assess».
Y: Таблица агентов, строка evaluator, then confirmer, столбец Model: оценщик и подтверждающий работают на обычной модели.
Lines:
  60| | evaluator, then confirmer | the work runs sessions whose outcomes are marked | default | ordinary | [research.md](references/research.md#assess) |

## Item 413
X: решает, перенесена ли строка
Y: Проверяет, что тело SKILL.md после frontmatter короче 500 строк (правило 3).

## Item 414
X: Обходит SKILL.md и Markdown-страницы, до которых он доходит по относительным inline-ссылкам внутри папки навыка; ссылка из SKILL.md на каталог считается ссылкой на каждый Markdown-файл прямо в нём; ссылки внутри code span и fenced-блоков и ссылки в стиле reference не читаются.
Y: решает, перенесена ли строка

## Item 415
X: Проверяет ссылки: каждая относительная ссылка открывается вместе со своим якорем (правило 8), каждая достижимая страница связана прямо из SKILL.md (правило 6), каждый Markdown-файл в references/ связан из SKILL.md (правило 11), и ни одна ссылка не выходит из установленных папок, в том числе через символьную ссылку (правило 12); граница установки — родитель папки навыка или каталог из `--installed`.
Y: решает, перенесена ли строка

## Item 416
X: Печатает каждое нарушенное правило с его нарушениями, а по каждому навыку — итоговую строку: сколько правил прошло, сколько файлов прочитано и сколько навык занимает от лимитов name, description и тела.
Y: решает, перенесена ли строка

## Item 417
X: решает, перенесена ли строка
Y: С `--against` работает как шлюз: сравнивает Markdown-файлы снимка до правки с Markdown, который есть сейчас в проверяемом каталоге и в соседних папках с SKILL.md, и перечисляет как LOST каждую строку, которой больше нигде нет; строки из 12 знаков и меньше после свёртки и строки из одних ссылок не держит, а перенос строк, переезд в другой файл, смену цели ссылки и одну опечатку в слове не считает потерей.

## Item 418
X: Читает файл диспозиций (`moved` и `retired`) и проверяет каждую диспозицию: место `moved` — Markdown-файл, который несёт строки сейчас, а не снимок до правки; цитата стоит в пределах пяти строк от названной; `moved` делит с потерянной строкой слово из четырёх и более букв, и строки `moved` вместе несут каждую часть потерянной строки; слова пользователя для `retired` лежат вне проверяемого каталога. Неверную диспозицию печатает как BAD, а для каждой потерянной строки — заготовку `moved` и подсказку, как ответить.
Y: решает, перенесена ли строка

## Item 419
X: Экспортирует `rules`, `skillAt`, `LIMITS`, `preserved`, `main` и помощники разбора, чтобы набор тестов репозитория мог их импортировать и добавить свои навыки и свой обход.
Y: решает, перенесена ли строка

## Item 420
X: решает, перенесена ли строка
Y: Ничего не меняет на диске: только читает файлы и печатает результат.

## Item 421
X: Разбирает вызов: каталоги навыков и опции `--installed`, `--against` и `--dispositions`, каждая со значением; неверный вызов отклоняет с причиной и подсказкой по использованию.
Y: проверяет диспозиции

## Item 422
X: проверяет диспозиции
Y: Читает frontmatter SKILL.md строгим подмножеством YAML: принимает простые, кавычечные и свёрнутые (`>`, `>-`) значения name, description и when_to_use, а любую другую их форму отклоняет, чтобы не считать длину наугад.

## Item 423
X: проверяет диспозиции
Y: Проверяет поля frontmatter по открытой спецификации: name состоит только из строчных латинских букв, цифр и дефисов, совпадает с именем папки, не длиннее 64 знаков и не имеет дефиса на краю или двойного (правила 1 и 9); description есть и не длиннее 1024 знаков (правило 10).

## Item 424
X: Проверяет, что тело SKILL.md после frontmatter короче 500 строк (правило 3).
Y: проверяет диспозиции

## Item 425
X: Обходит SKILL.md и Markdown-страницы, до которых он доходит по относительным inline-ссылкам внутри папки навыка; ссылка из SKILL.md на каталог считается ссылкой на каждый Markdown-файл прямо в нём; ссылки внутри code span и fenced-блоков и ссылки в стиле reference не читаются.
Y: проверяет диспозиции

## Item 426
X: Проверяет ссылки: каждая относительная ссылка открывается вместе со своим якорем (правило 8), каждая достижимая страница связана прямо из SKILL.md (правило 6), каждый Markdown-файл в references/ связан из SKILL.md (правило 11), и ни одна ссылка не выходит из установленных папок, в том числе через символьную ссылку (правило 12); граница установки — родитель папки навыка или каталог из `--installed`.
Y: проверяет диспозиции

## Item 427
X: проверяет диспозиции
Y: Печатает каждое нарушенное правило с его нарушениями, а по каждому навыку — итоговую строку: сколько правил прошло, сколько файлов прочитано и сколько навык занимает от лимитов name, description и тела.

## Item 428
X: С `--against` работает как шлюз: сравнивает Markdown-файлы снимка до правки с Markdown, который есть сейчас в проверяемом каталоге и в соседних папках с SKILL.md, и перечисляет как LOST каждую строку, которой больше нигде нет; строки из 12 знаков и меньше после свёртки и строки из одних ссылок не держит, а перенос строк, переезд в другой файл, смену цели ссылки и одну опечатку в слове не считает потерей.
Y: проверяет диспозиции

## Item 429
X: проверяет диспозиции
Y: Читает файл диспозиций (`moved` и `retired`) и проверяет каждую диспозицию: место `moved` — Markdown-файл, который несёт строки сейчас, а не снимок до правки; цитата стоит в пределах пяти строк от названной; `moved` делит с потерянной строкой слово из четырёх и более букв, и строки `moved` вместе несут каждую часть потерянной строки; слова пользователя для `retired` лежат вне проверяемого каталога. Неверную диспозицию печатает как BAD, а для каждой потерянной строки — заготовку `moved` и подсказку, как ответить.

## Item 430
X: Экспортирует `rules`, `skillAt`, `LIMITS`, `preserved`, `main` и помощники разбора, чтобы набор тестов репозитория мог их импортировать и добавить свои навыки и свой обход.
Y: проверяет диспозиции

## Item 431
X: проверяет диспозиции
Y: Ничего не меняет на диске: только читает файлы и печатает результат.

## Item 432
X: печатает список, подсказку и итог шлюза
Y: Разбирает вызов: каталоги навыков и опции `--installed`, `--against` и `--dispositions`, каждая со значением; неверный вызов отклоняет с причиной и подсказкой по использованию.

## Item 433
X: Читает frontmatter SKILL.md строгим подмножеством YAML: принимает простые, кавычечные и свёрнутые (`>`, `>-`) значения name, description и when_to_use, а любую другую их форму отклоняет, чтобы не считать длину наугад.
Y: печатает список, подсказку и итог шлюза

## Item 434
X: Проверяет поля frontmatter по открытой спецификации: name состоит только из строчных латинских букв, цифр и дефисов, совпадает с именем папки, не длиннее 64 знаков и не имеет дефиса на краю или двойного (правила 1 и 9); description есть и не длиннее 1024 знаков (правило 10).
Y: печатает список, подсказку и итог шлюза

## Item 435
X: печатает список, подсказку и итог шлюза
Y: Проверяет, что тело SKILL.md после frontmatter короче 500 строк (правило 3).

## Item 436
X: печатает список, подсказку и итог шлюза
Y: Обходит SKILL.md и Markdown-страницы, до которых он доходит по относительным inline-ссылкам внутри папки навыка; ссылка из SKILL.md на каталог считается ссылкой на каждый Markdown-файл прямо в нём; ссылки внутри code span и fenced-блоков и ссылки в стиле reference не читаются.

## Item 437
X: печатает список, подсказку и итог шлюза
Y: Проверяет ссылки: каждая относительная ссылка открывается вместе со своим якорем (правило 8), каждая достижимая страница связана прямо из SKILL.md (правило 6), каждый Markdown-файл в references/ связан из SKILL.md (правило 11), и ни одна ссылка не выходит из установленных папок, в том числе через символьную ссылку (правило 12); граница установки — родитель папки навыка или каталог из `--installed`.

## Item 438
X: печатает список, подсказку и итог шлюза
Y: Печатает каждое нарушенное правило с его нарушениями, а по каждому навыку — итоговую строку: сколько правил прошло, сколько файлов прочитано и сколько навык занимает от лимитов name, description и тела.

## Item 439
X: С `--against` работает как шлюз: сравнивает Markdown-файлы снимка до правки с Markdown, который есть сейчас в проверяемом каталоге и в соседних папках с SKILL.md, и перечисляет как LOST каждую строку, которой больше нигде нет; строки из 12 знаков и меньше после свёртки и строки из одних ссылок не держит, а перенос строк, переезд в другой файл, смену цели ссылки и одну опечатку в слове не считает потерей.
Y: печатает список, подсказку и итог шлюза

## Item 440
X: Читает файл диспозиций (`moved` и `retired`) и проверяет каждую диспозицию: место `moved` — Markdown-файл, который несёт строки сейчас, а не снимок до правки; цитата стоит в пределах пяти строк от названной; `moved` делит с потерянной строкой слово из четырёх и более букв, и строки `moved` вместе несут каждую часть потерянной строки; слова пользователя для `retired` лежат вне проверяемого каталога. Неверную диспозицию печатает как BAD, а для каждой потерянной строки — заготовку `moved` и подсказку, как ответить.
Y: печатает список, подсказку и итог шлюза

## Item 441
X: Экспортирует `rules`, `skillAt`, `LIMITS`, `preserved`, `main` и помощники разбора, чтобы набор тестов репозитория мог их импортировать и добавить свои навыки и свой обход.
Y: печатает список, подсказку и итог шлюза

## Item 442
X: печатает список, подсказку и итог шлюза
Y: Ничего не меняет на диске: только читает файлы и печатает результат.

## Item 443
X: разбирает опции
Y: Разбирает вызов: каталоги навыков и опции `--installed`, `--against` и `--dispositions`, каждая со значением; неверный вызов отклоняет с причиной и подсказкой по использованию.

## Item 444
X: разбирает опции
Y: Читает frontmatter SKILL.md строгим подмножеством YAML: принимает простые, кавычечные и свёрнутые (`>`, `>-`) значения name, description и when_to_use, а любую другую их форму отклоняет, чтобы не считать длину наугад.

## Item 445
X: На Create план называет каждый источник, прочитанный до плана, и что он даёт, по методу исследования; они сохраняются в `sources.md`, как говорит «The record».
Y: На Create план называет каждый источник, прочитанный до плана, и что он даёт, по методу исследования (раздел «Review prior work» в references/research.md).
Lines:
  93|    - on Create, each source read before the plan and what it gives, by
  94|      [the research method](references/research.md#review-prior-work), saved to `sources.md` as
  95|      [the record](references/reflection.md#the-record) says;

## Item 446
X: Проверяет поля frontmatter по открытой спецификации: name состоит только из строчных латинских букв, цифр и дефисов, совпадает с именем папки, не длиннее 64 знаков и не имеет дефиса на краю или двойного (правила 1 и 9); description есть и не длиннее 1024 знаков (правило 10).
Y: разбирает опции

## Item 447
X: Проверяет, что тело SKILL.md после frontmatter короче 500 строк (правило 3).
Y: разбирает опции

## Item 448
X: разбирает опции
Y: Обходит SKILL.md и Markdown-страницы, до которых он доходит по относительным inline-ссылкам внутри папки навыка; ссылка из SKILL.md на каталог считается ссылкой на каждый Markdown-файл прямо в нём; ссылки внутри code span и fenced-блоков и ссылки в стиле reference не читаются.

## Item 449
X: Когда используются экспортированные ответы, читателю диспозиций дают ещё проверенную исходную запись и эти ответы.
Y: Дать ему только пути `<base>`, `<dir>`, `<file>` и сообщений пользователя.
Lines:
 121| 7. **Have the dispositions read** when the dispositions reader's row holds. Start it and give it only the paths of
 122|    `<base>`, `<dir>`, `<file>` and the user's messages (with the verified source record and exported answers when used).

## Item 450
X: разбирает опции
Y: Проверяет ссылки: каждая относительная ссылка открывается вместе со своим якорем (правило 8), каждая достижимая страница связана прямо из SKILL.md (правило 6), каждый Markdown-файл в references/ связан из SKILL.md (правило 11), и ни одна ссылка не выходит из установленных папок, в том числе через символьную ссылку (правило 12); граница установки — родитель папки навыка или каталог из `--installed`.

## Item 451
X: разбирает опции
Y: Печатает каждое нарушенное правило с его нарушениями, а по каждому навыку — итоговую строку: сколько правил прошло, сколько файлов прочитано и сколько навык занимает от лимитов name, description и тела.

## Item 452
X: разбирает опции
Y: С `--against` работает как шлюз: сравнивает Markdown-файлы снимка до правки с Markdown, который есть сейчас в проверяемом каталоге и в соседних папках с SKILL.md, и перечисляет как LOST каждую строку, которой больше нигде нет; строки из 12 знаков и меньше после свёртки и строки из одних ссылок не держит, а перенос строк, переезд в другой файл, смену цели ссылки и одну опечатку в слове не считает потерей.

## Item 453
X: Читает файл диспозиций (`moved` и `retired`) и проверяет каждую диспозицию: место `moved` — Markdown-файл, который несёт строки сейчас, а не снимок до правки; цитата стоит в пределах пяти строк от названной; `moved` делит с потерянной строкой слово из четырёх и более букв, и строки `moved` вместе несут каждую часть потерянной строки; слова пользователя для `retired` лежат вне проверяемого каталога. Неверную диспозицию печатает как BAD, а для каждой потерянной строки — заготовку `moved` и подсказку, как ответить.
Y: разбирает опции

## Item 454
X: Экспортирует `rules`, `skillAt`, `LIMITS`, `preserved`, `main` и помощники разбора, чтобы набор тестов репозитория мог их импортировать и добавить свои навыки и свой обход.
Y: разбирает опции

## Item 455
X: собирает «файлы сейчас»
Y: Печатает каждое нарушенное правило с его нарушениями, а по каждому навыку — итоговую строку: сколько правил прошло, сколько файлов прочитано и сколько навык занимает от лимитов name, description и тела.

## Item 456
X: разбирает опции
Y: Ничего не меняет на диске: только читает файлы и печатает результат.

## Item 457
X: отклоняет плохой вызов с кодом 2
Y: Разбирает вызов: каталоги навыков и опции `--installed`, `--against` и `--dispositions`, каждая со значением; неверный вызов отклоняет с причиной и подсказкой по использованию.

## Item 458
X: Читает frontmatter SKILL.md строгим подмножеством YAML: принимает простые, кавычечные и свёрнутые (`>`, `>-`) значения name, description и when_to_use, а любую другую их форму отклоняет, чтобы не считать длину наугад.
Y: отклоняет плохой вызов с кодом 2

## Item 459
X: Проверяет поля frontmatter по открытой спецификации: name состоит только из строчных латинских букв, цифр и дефисов, совпадает с именем папки, не длиннее 64 знаков и не имеет дефиса на краю или двойного (правила 1 и 9); description есть и не длиннее 1024 знаков (правило 10).
Y: отклоняет плохой вызов с кодом 2

## Item 460
X: С `--against` работает как шлюз: сравнивает Markdown-файлы снимка до правки с Markdown, который есть сейчас в проверяемом каталоге и в соседних папках с SKILL.md, и перечисляет как LOST каждую строку, которой больше нигде нет; строки из 12 знаков и меньше после свёртки и строки из одних ссылок не держит, а перенос строк, переезд в другой файл, смену цели ссылки и одну опечатку в слове не считает потерей.
Y: печатает лимиты

## Item 461
X: Размер файла ограничен 10 МБ.
Y: Файл не больше 10 МБ.
Lines:
  14| | size | 10 MB |

## Item 462
X: отклоняет плохой вызов с кодом 2
Y: Проверяет, что тело SKILL.md после frontmatter короче 500 строк (правило 3).

## Item 463
X: отклоняет плохой вызов с кодом 2
Y: Обходит SKILL.md и Markdown-страницы, до которых он доходит по относительным inline-ссылкам внутри папки навыка; ссылка из SKILL.md на каталог считается ссылкой на каждый Markdown-файл прямо в нём; ссылки внутри code span и fenced-блоков и ссылки в стиле reference не читаются.

## Item 464
X: отклоняет плохой вызов с кодом 2
Y: Проверяет ссылки: каждая относительная ссылка открывается вместе со своим якорем (правило 8), каждая достижимая страница связана прямо из SKILL.md (правило 6), каждый Markdown-файл в references/ связан из SKILL.md (правило 11), и ни одна ссылка не выходит из установленных папок, в том числе через символьную ссылку (правило 12); граница установки — родитель папки навыка или каталог из `--installed`.

## Item 465
X: отклоняет плохой вызов с кодом 2
Y: Печатает каждое нарушенное правило с его нарушениями, а по каждому навыку — итоговую строку: сколько правил прошло, сколько файлов прочитано и сколько навык занимает от лимитов name, description и тела.

## Item 466
X: Когда навык лежит в плагине, добавить `--installed <plugin-root>` к этой команде и к команде шага 6.
Y: Когда навык лежит в плагине, к команде шага 4 добавляют `--installed <plugin-root>`.
Lines:
 109|    When the skill sits in a plugin, add `--installed <plugin-root>` to this command and step 6's.

## Item 467
X: отклоняет плохой вызов с кодом 2
Y: С `--against` работает как шлюз: сравнивает Markdown-файлы снимка до правки с Markdown, который есть сейчас в проверяемом каталоге и в соседних папках с SKILL.md, и перечисляет как LOST каждую строку, которой больше нигде нет; строки из 12 знаков и меньше после свёртки и строки из одних ссылок не держит, а перенос строк, переезд в другой файл, смену цели ссылки и одну опечатку в слове не считает потерей.

## Item 468
X: Читает файл диспозиций (`moved` и `retired`) и проверяет каждую диспозицию: место `moved` — Markdown-файл, который несёт строки сейчас, а не снимок до правки; цитата стоит в пределах пяти строк от названной; `moved` делит с потерянной строкой слово из четырёх и более букв, и строки `moved` вместе несут каждую часть потерянной строки; слова пользователя для `retired` лежат вне проверяемого каталога. Неверную диспозицию печатает как BAD, а для каждой потерянной строки — заготовку `moved` и подсказку, как ответить.
Y: отклоняет плохой вызов с кодом 2

## Item 469
X: отклоняет плохой вызов с кодом 2
Y: Экспортирует `rules`, `skillAt`, `LIMITS`, `preserved`, `main` и помощники разбора, чтобы набор тестов репозитория мог их импортировать и добавить свои навыки и свой обход.

## Item 470
X: Таблица маршрутов, строка Repair, столбец When: маршрут Repair выбирают для правки, которую называет запрос и которая не меняет ни одной инструкции и поведения ни одного скрипта, например опечатки или ссылки.
Y: Repair проходит шаги 1, 3, 4, 6, 9.
Lines:
  20| | Repair | an edit the request names that alters no instruction and no script's behaviour: a typo, a link | 1, 3, 4, 6, 9; a line the gate lists makes it a Change: return to step 2 |

## Item 471
X: отклоняет плохой вызов с кодом 2
Y: Ничего не меняет на диске: только читает файлы и печатает результат.

## Item 472
X: запускает ветку шлюза или ветку формата
Y: Разбирает вызов: каталоги навыков и опции `--installed`, `--against` и `--dispositions`, каждая со значением; неверный вызов отклоняет с причиной и подсказкой по использованию.

## Item 473
X: запускает ветку шлюза или ветку формата
Y: Читает frontmatter SKILL.md строгим подмножеством YAML: принимает простые, кавычечные и свёрнутые (`>`, `>-`) значения name, description и when_to_use, а любую другую их форму отклоняет, чтобы не считать длину наугад.

## Item 474
X: Проверяет поля frontmatter по открытой спецификации: name состоит только из строчных латинских букв, цифр и дефисов, совпадает с именем папки, не длиннее 64 знаков и не имеет дефиса на краю или двойного (правила 1 и 9); description есть и не длиннее 1024 знаков (правило 10).
Y: запускает ветку шлюза или ветку формата

## Item 475
X: проверяет диспозиции
Y: Обходит SKILL.md и Markdown-страницы, до которых он доходит по относительным inline-ссылкам внутри папки навыка; ссылка из SKILL.md на каталог считается ссылкой на каждый Markdown-файл прямо в нём; ссылки внутри code span и fenced-блоков и ссылки в стиле reference не читаются.

## Item 476
X: запускает ветку шлюза или ветку формата
Y: Проверяет, что тело SKILL.md после frontmatter короче 500 строк (правило 3).

## Item 477
X: запускает ветку шлюза или ветку формата
Y: Обходит SKILL.md и Markdown-страницы, до которых он доходит по относительным inline-ссылкам внутри папки навыка; ссылка из SKILL.md на каталог считается ссылкой на каждый Markdown-файл прямо в нём; ссылки внутри code span и fenced-блоков и ссылки в стиле reference не читаются.

## Item 478
X: Проверяет ссылки: каждая относительная ссылка открывается вместе со своим якорем (правило 8), каждая достижимая страница связана прямо из SKILL.md (правило 6), каждый Markdown-файл в references/ связан из SKILL.md (правило 11), и ни одна ссылка не выходит из установленных папок, в том числе через символьную ссылку (правило 12); граница установки — родитель папки навыка или каталог из `--installed`.
Y: запускает ветку шлюза или ветку формата

## Item 479
X: Печатает каждое нарушенное правило с его нарушениями, а по каждому навыку — итоговую строку: сколько правил прошло, сколько файлов прочитано и сколько навык занимает от лимитов name, description и тела.
Y: запускает ветку шлюза или ветку формата

## Item 480
X: С `--against` работает как шлюз: сравнивает Markdown-файлы снимка до правки с Markdown, который есть сейчас в проверяемом каталоге и в соседних папках с SKILL.md, и перечисляет как LOST каждую строку, которой больше нигде нет; строки из 12 знаков и меньше после свёртки и строки из одних ссылок не держит, а перенос строк, переезд в другой файл, смену цели ссылки и одну опечатку в слове не считает потерей.
Y: запускает ветку шлюза или ветку формата

## Item 481
X: запускает ветку шлюза или ветку формата
Y: Читает файл диспозиций (`moved` и `retired`) и проверяет каждую диспозицию: место `moved` — Markdown-файл, который несёт строки сейчас, а не снимок до правки; цитата стоит в пределах пяти строк от названной; `moved` делит с потерянной строкой слово из четырёх и более букв, и строки `moved` вместе несут каждую часть потерянной строки; слова пользователя для `retired` лежат вне проверяемого каталога. Неверную диспозицию печатает как BAD, а для каждой потерянной строки — заготовку `moved` и подсказку, как ответить.

## Item 482
X: Экспортирует `rules`, `skillAt`, `LIMITS`, `preserved`, `main` и помощники разбора, чтобы набор тестов репозитория мог их импортировать и добавить свои навыки и свой обход.
Y: запускает ветку шлюза или ветку формата

## Item 483
X: запускает ветку шлюза или ветку формата
Y: Ничего не меняет на диске: только читает файлы и печатает результат.
