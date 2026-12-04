# Цель и критерии приёмки, итерация 3 (координатор, 2026-11-30)

Что изменилось от goal-2 и почему: архитектурный критик A1 вернул `keep` с пятью возражениями (`a1/return.md`).
Каждое опирается на место, которое координатор прочёл: `review.mjs:1-2`, `AGENTS.md:62-64`,
`report-data.md:163-174, 199-209, 353-355`, `rnd/SKILL.md:6-7, 38-40`. Принято:

- Навык ревьюится как изменение «всё добавлено» (пустое дерево → навык). Запись остаётся обычным `review.json`, её
  держат `report.mjs check / ground / render`. Новых видов записи нет. Шесть понятий садятся на существующие поля:
  единица → блок, объяснение → `does`, основание → `serves` и источники требований, флоу → route, скрипт → units,
  mechanisms и блок `whole`, найденное скриптом → `ground.json`, нетронутое → `carry`.
- Расхождение текста и скрипта — находка о навыке, а не негодная запись. `ground` называет место, а `check`
  предупреждает, пока на место не сослалась находка или вопрос.
- Факты и их судьба не вводятся вторым владельцем рядом с гейтом rnd. Сравнение ревизий проектируется только тогда,
  когда проба покажет, что гейт пропускает.
- rnd не узнаёт про review: экспорт доходит до rnd как сообщение владельца (`report-data.md:353-355`).

Отсюда устройство итераций: **каждая итерация — один прогон ревью текущей версии навыка `review` на одном и том же
материале** (`rnd` на `08ee1d4` как изменение «всё добавлено»). Время и токены прогона записываются, результаты
смотрятся, по ним делается следующая версия. Так владелец видит результат ревью каждой версии.

Цель и требования T1–T12 не изменились (`goal-1.md`).

## Итерация 1 — ревью версии v0 (`review` 0.53.1 как есть) на `rnd`

| # | Критерий | Требования | Как проверить |
|---|---|---|---|
| K1.1 | запись о `rnd` сделана командами `report.mjs` (scaffold на изменении «всё добавлено», ground, check, render); `check` выходит с 0 или его отказы перечислены как пробелы v0 | T2 | V1: команды и их exit-коды в записи |
| K1.2 | режим multi: направления (поведение, необходимость, устройство, тесты/свидетельства), критик и верификатор по `review/references/agents.md`; плюс проба одного слепого прохода по маршруту Change как идея для v1 | T8 | возвраты в записи; ни одной правки навыка (`git diff` по `skills/` пуст) |
| K1.3 | список пробелов v0: что запись, `check` и страница не смогли выразить для навыка (единицы мельче заголовка, флоу шагов и агентов, скрипты по смыслу, связи) с местом каждого | T1–T7 | файл в записи; каждый пробел с адресом |
| K1.4 | настоящая страница из `render` и макеты недостающих видов (карта маршрутов, дорожки с агентами и скриптами, карточка скрипта, «как текст», связи) на данных записи, каждый подписан «макет»; скриншоты | T3, T4, T7 | Playwright, без ошибок консоли |
| K1.5 | время и токены прогона ревью и каждого агента в `metrics.md` | п. 14 | файл |
| K1.6 | после итерации: request reader, `answers.md` и auditor, критик направления; `rounds.md`, `scorecard.md`; запись прочитана privacy reader и закоммичена в `plugins/entrust/research/2026-11-30-skill-review/`; draft PR | T11, T12 | auditor; `git log`; PR |

## Итерация 2 — версия v1: навык как объект `review` по списку пробелов

Объём берётся из K1.3, рефлексии и критика направления итерации 1. Ориентиры по плану Fable и A1:

| # | Критерий | Требования |
|---|---|---|
| K2.1 | справочная страница `review` о навыке как изменении «всё добавлено»; в SKILL.md только ссылка; `check.mjs` rnd на `review`, `skills.test.mjs`, тесты review и гейт `--against <base>` выходят с 0 | T1, T9 |
| K2.2 | делитель единиц мельче заголовка для текста навыка, по месту, которое укажет проба (scaffold или шаг рецензента); новых полей ровно столько, сколько требует проба, каждое по правилу Flags | T2 |
| K2.3 | `ground` называет расхождение текста и скрипта местом; `check` предупреждает, пока на него не сослалась находка; тест проверяет оба состояния | T5, T7 |
| K2.4 | один прогон ревью v1 на том же материале; время и токены; сравнение с v0 | п. 14 |
| K2.5 | рефлексия и критик направления; версия entrust отдельным коммитом; PR обновлён | T11 |

## Итерация 3 — версия v2 (если хватит времени)

Виды страницы, которых не хватило (по K1.4 и итерации 2), и один прогон ревью v2 с метриками. Сравнение ревизий по
фактам — только если пробы показали, что гейт rnd пропускает потерю.

## Для всех итераций

- K9: на последней итерации request reader даёт по каждому из T1–T12 `met` или место, где не выполнено.

## Amendment after Au1 (2026-11-30)

K1.6 names a request reader; card.md "Change after P0" dropped it for iteration 1 (its rnd row does not hold on
Research). K1.6 is read without it; the request reader runs on the last iteration for K9. The audit's finding 1 (no
answer yet to meaning-preserving rewrites and determinism) stands for iterations 2–3.

## Amendment after P2, before any v1 writer (2026-11-30)

This amendment was made during the run, in the coordinator's working copy of this file, and committed here at the
run's end with the rest of the record; until then the committed copy still listed K2.2 and K2.3 as written above. It is
copied as the run wrote it. The amendment after Au1 above is the committed text; the working copy's last sentence
quotes two of the owner's phrases, which this public copy keeps as the English paraphrase.

Iteration 2's criteria are the design's changes, `iter2/design-v1.md` C1–C3 with their tests, and its measure:

| # | Criterion | Check |
|---|---|---|
| K2.1 | review's SKILL.md links `references/skill.md`; the description and the "Analyse" sentence changed as `design-v1.md` says; rnd's `check.mjs` on review with `--installed plugins/entrust/plugin`, `node scripts/skills.test.mjs`, review-report whole, review-page, review-page-browser (run, not skipped), review-eval and review-decisions exit 0; the gate against `iter2/base/review/` exits 0 with dispositions read | V2: commands and exit codes |
| K2.2 | C1: `actor` on a route step with its Flags sentence in report-data.md; `laneOf`, `edgesOf`, `routeMatrix`; the page draws Lanes and the route-by-step matrix; a record with no `actor` renders as before except the reworded words | tests; V2 renders the themed record |
| K2.3 | C2: a recorded session confirms a page step through `confirmedBy`; no flow label says test where a run is meant | tests; V2 greps both catalogs |
| K2.4 | C3: `ground.json` lists `citations` of the diff's lines from outside it and those past a file's end; `check` warns until each is answered | tests |
| K2.5 | one review run of v1 by `v0/run.md` with its amendments; M1–M5 computed for v1 the same way as for v0; metrics | V2 and the counter |
| K2.6 | reflection: request reader with a row for each of T1–T12, `answers.md`, auditor, critic of direction, scorecard; record privacy-read and committed; PR updated | auditor; PR |

Dropped on judgement, citing `design-v1.md` "What v1 leaves out": the Markdown divider (former K2.2) and the
text-and-script mismatch in `ground` (former K2.3). The version bump moves to the PR's last iteration
(`RELEASING.md` step 1).

## Acceptance for iterations 5 to 7

This file's tables stop at iteration 3; the later iterations' criteria were written in their plans. Where each lives,
and how each ended:

| Iteration | Criteria live in | How it ended |
|---|---|---|
| 5 (review v3, meanings, the loop on rnd) | [plan-7.md](plan-7.md), parts 0 to 4, with the plan critic's "Checks, part by part" in [iter5/pc6/return.md](iter5/pc6/return.md) | Done except the page's Lanes and 390 px views (VQ 5, VQ 10), deferred in the plan itself; one v3 run on rnd (82 blocks, 351 meanings, 6 routes, 20 findings, 11 questions), the owner's answers and rnd's Change; determinism measured once, below its threshold ([PLAN.md](PLAN.md), "Iteration 5") |
| 6 (a change of review, no run) | [plan-8.md](plan-8.md), steps 0 to 3 (it has no criteria table; "Step 2: checks" names the suites and gates) | Done: T1 and T2, the writer's changes, the gate with its dispositions reader, reflection and its fix rounds, 0.57.0 prepared; the real-use items left by the owner's word ([PLAN.md](PLAN.md), "Iteration 6") |
| 7 (the carry rule and a timed continuation on rnd) | [plan-9.md](plan-9.md), steps 1 to 4, and its amendment after step 1 (threshold: 90% of the blocks the rule can carry) | The rule: 37 of the 38 blocks it can carry, carried (commit `1ff22e1`). The timed continuation: 28 min 15 s against about 58, 976,132 tokens against at least 2,252,026; all six retired facts have a fate; neither refutation holds ([PLAN.md](PLAN.md), "Iteration 7"; [README.md](README.md)) |

The final request reader's K9 row (a mark for each of T1 to T12) was not asked in those words; the final stage's rows
follow the owner's messages instead.
