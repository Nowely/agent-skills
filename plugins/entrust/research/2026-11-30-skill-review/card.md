# План 4 — карточка запуска (показана владельцу 2026-11-30)

База: `fable-plan/plan-v3.md` (дизайн), `goal-2.md` (цель и критерии). Режим orchestrate, маршрут rnd: итерация 1 —
Research-проба без правки навыка; итерация 2 — Change навыка `review`. После одобрения карточка ложится в `card.md`.

| Строка | Содержание |
|---|---|
| work | **Итерация 1 (этап 0).** A1 критикует дизайн и goal-2. P0 критикует карточку итерации. K1 пишет скрипт-черновик: режет `rnd` на единицы, выводит поля карточки `check.mjs` и связи. U1 пишет запись о `rnd`. H1–H4 (Поведение, Необходимость, Устройство, Свидетельства), B1–B2 (слепые проходы Change и Create), C1 (критик), V1 (верификатор) читают замороженную запись. U1 сводит. G1 собирает прототип страницы в нынешней оболочке. Pr1 читает запись на приватность; коммит; draft PR. Рефлексия: RR1, Au1 (по `answers.md`), CD1. Остановка на вашу отметку видов. **Итерация 2 (этап 1).** P2 критикует карточку итерации. W1 пишет справочную страницу review и ссылку в SKILL.md. W2 пишет контракт записи, делитель, сверку карточки с кодом и тесты. F1 читает текст свежим. R2 читает ответы гейта, если они будут. P2' читает общий дифф вторично. V2 проверяет. Pr2; коммиты; версия entrust отдельным коммитом; PR обновлён. Рефлексия: RR2, Au2, CD2. **Итерации 3+** (страница, сравнение, круг) — новой карточкой, если хватит времени |
| team | координатор — эта сессия. **Fable**, по одному за раз: A1, U1, H1, H2, H3, B1, B2, C1, G1, RR1, CD1, F1, RR2, CD2. **Opus**: P0, P2, P2', W1, Pr1, Pr2. **Sonnet**: K1, H4, V1, Au1, W2, R2 (если понадобится), V2, Au2. Итого 27–28 агентов за две итерации: 18 в первой, 9–10 во второй. Одновременно не больше 6 и не больше одного Fable. Effort явно не передаётся. Критик направления идёт после каждой итерации по вашему слову (п. 11), каким бы ни было условие его строки в rnd |
| writes | Итерация 1: временная папка запуска; затем `plugins/entrust/research/2026-11-30-skill-review/` (запись, черновой скрипт, прототип, скриншоты) после Pr1. Итерация 2: `plugins/entrust/plugin/skills/review/**`, тесты review в `plugins/entrust/evals/`, `plugins/entrust/CHANGELOG.md` (Unreleased), `DECISIONS.md` и `ISSUES.md` entrust, версия в манифестах. rnd, terse и orchestrate не трогаются. Коммиты по темам в `claude/intelligent-babbage-ittjpz`, push, PR (draft до конца второй итерации). Без тега и без merge |
| checks | По `goal-2.md`. Writers гоняют `check.mjs` rnd на `review`, гейт `--against <base> --dispositions`, `skills.test.mjs` и тесты review. V1/V2 проверяют критерии по сырым артефактам. RR, Au и CD читают по своим строкам в rnd. Внешних маршрутов нет |

Вопросы владельцу (корневой D4: значения и расход). По умолчанию берутся рекомендации Fable:

1. Объект живёт в `review`, справочной страницей; в SKILL.md только ссылка.
2. «Breaking text» = (а) перестроить с сохранением смысла сейчас; (б) убрать единицу и смотреть поведение — позже, Research у rnd.
3. Ответ «Взять» и комментарий «убрать» на странице = ваше слово для `retired` в гейте (нужно только к этапу 4).
4. Без новых кнопок на единицах; хватит пунктов и комментариев.
5. Расход: 27–28 агентов, из них 14 на Fable, по одному за раз.
6. Privacy reader на Opus (в real-use Sonnet остановили предохранители модели).

## Approved 2026-11-30 (messages.md item 14), with the owner's word applied

- Models and spend at the coordinator's discretion. Applied: Fable only where one strongest read decides (A1, U1, C1,
  RR, CD, F1); H1–H3, B1–B2 and G1 on Opus, run in parallel; the rest as above.
- At most 3 iterations. Each iteration ends with one review run of that version of the skill (iteration 1: the
  trial record of rnd; iterations 2–3: the review skill as changed, run once on rnd), its time and tokens recorded.
- The owner cannot answer until morning: the six questions take Fable's recommendations; the stop after iteration 1
  ("the owner marks the views") is taken by the session on A1/C1/CD1 and reported, per root D4.
- X1, external references, runs in parallel (Sonnet, web), writing sources.md.

## Change after A1 (keep, five objections applied; decisions.md item 12)

Iteration 1 is one review run of review v0 (0.53.1 unchanged) on rnd at 08ee1d4 as an all-added change, multi mode,
conducted by this session: U1 (Fable) the reviewer under a conductor; H1 behaviour, H2 necessity, H3 design (Opus,
parallel), H4 tests/evidence (Sonnet); B1 one blind pass on route Change (Opus), an idea for v1 outside v0; C1 critic
(Fable), V1 verifier (Sonnet) on the printout; staged self-review instead of a comparison reader; no independent target.
G1 (Opus) screenshots the rendered page and mocks only the missing views, each labelled a mock-up. K1 (divider) is
dropped from iteration 1: review v0 already asks the reviewer to divide blocks; the gap list decides iteration 2.
Iteration 1 drops the fact-fate comparison and the Create blind pass. Criteria: goal-3.md. P0 (Opus) reads this card
before U1 starts.

## Change after P0 (change, five objections applied; decisions.md item 13)

Order of iteration 1: T0 (Sonnet) freezes `v0/task/`; v0/run.md frozen; U1 run (helpers H1–H4, C1, V1 as review's
agents); run metrics closed; U1 continued once for `gaps.md`; G1 (Opus) screenshots and mock-ups; V1o (Sonnet), the
orchestrate verifier of K1.1–K1.5; `answers.md`, Au1 (Sonnet), CD1 (Fable), scorecard; Pr1 (Opus) on everything to
commit; commit and draft PR; then iteration 2. Dropped: B1 (no criterion reads it); RR1 (its row holds on Create,
Change and a retro, not on Research; it runs on the last iteration for K9); rounds.md for iteration 1.
