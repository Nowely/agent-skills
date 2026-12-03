status:    done
result:    Owner's 8 visual asks: works 2, partly 6, missing 0. Nothing works end to end on one page. The
           whole-skill review (iter2) shows routes, actors and agents, and the archived Change projection
           (iter4/change-graph) shows the phase flow. They were made by different versions, and neither has the other's view.
           Top defects of the pages (all level 3: made to happen in Chromium):
           1. Comparison: the 4 lost obligations (5 in the seeded copy) sit among 20 cards about 5,500 px tall. There is no
              count by fate and no filter, and "Потеряно" and "Изменено" share one style (`tag warn`, rgb 252,239,210).
              The verdict above does not say "4 lost".
           2. "Показать в Diff" from a script step (change-graph step 14, B25) sets #diff/b25 but stays at scrollY 0 on
              reflection.md, because check.mjs is in "По смыслу" mode and B25 is never rendered. For scripts, the path from
              a meaning to its lines is broken.
           3. Line excerpts in panels do not wrap and are cut after about 45 characters. On the script-contract finding, the
              one thing that differs (`--disposition` vs `--dispositions`) is cut off in both excerpts. The prose Diff
              strikes the old line but does not mark the one-character difference.
           4. "Как текст" orders blocks by id, not by line. B28 (reflection.md 1-18, 29-52, …) runs as one stream, so
              "…does an agent that follows what was delivered do what" runs straight into the reflection questions. Lines
              19-28 and the "The answers" heading appear further down as separate blocks. Checked against
              `git show 08ee1d4:…/reflection.md`.
           5. In the lanes view, the edges that carry the logic (exit 1 → fix and rerun, does not hold → restore) are
              cut to 178 px. They sit in a horizontally scrolled area (content 1,145-1,167 px in a 916 px pane), while every
              forward edge repeats "следующий шаг".
           6. Three numbering systems appear side by side: "1. 8 Проверить формат", "↶ 9 → 8: … повторить шаг 4",
              "шаг 7 из 12 · шаг 6: запускает ворота".
           7. The script card shows "НАЗНАЧЕНИЕ: строк во фрагментах Diff: 504" where the purpose belongs. Exit codes are
              raw `process.exit(...)` lines with no meaning.
           8. No page has a single link to a file or record: 0 non-# anchors on all 7 pages. The skill's own
              cross-references render as dead `<span class="pmd-link">` (runtime.js:1853) with the raw target printed.
           9. Code-review wording remains on skill reviews: "шаг за шагом по коду", "Неизменённый код", "Вне единиц кода",
              "Единицы кода".
           10. At 390 px the comparison overflows the page (scrollWidth 475). At 1440 px long paths bleed into the next
               column.
           Limits of the record, not of the page: R1 has no status, so "Не проверено" stands beside a verdict saying two
           readers checked. The H1s read "Приёмка PR #128 …". The map and decision-rehearsal pages carry the comparison's
           goal. Lost obligations have no currentStep. change-graph has no unit jobs for check.mjs. Phases exist only for
           the archived Change.
evidence:  I opened the 7 pages plus iter1 v0 and the mock-ups with Playwright Chromium: 1440×900, DSF 1, light and
           dark, and 390 px for change-graph and comparison. A sweep of 9 pages × 2 schemes × 2 widths × 7 hashes
           (summary, route, step, decisions, diff, details, coverage) found 0 console errors and 0 page errors. Each page
           loaded in 54-222 ms.
           Actions: Summary → route → Lanes/Flow/List; clicked steps (iter2 #summary/route2/step7, map step2,
           change-graph phase3 and step14); Show in Diff and back through a block chip ("Change #19" → step19); Diff in
           Как текст and Diff modes; the check.mjs card "По смыслу"; finding F1 → Исправить → Экспорт → Скачать JSON
           (got decisions-48ae575668.json, schema 9, with record_sha256 and diff_sha256); clicking a line number opened
           "Ваш комментарий к этой строке"; selecting prose and pressing c opened nothing; the obligation lists of the real
           and seeded copies compared item by item (only item 2 changes, Сохранено → Потеряно).
artifacts: /tmp/entrust/agent-skills/run-f9457f71c265/iter5/vq/return.md, shots/ (67 PNG), work/ (the scripts that
           produced them: shot.cjs, explore.cjs, links.cjs, sweep.cjs)
open:      Not checked: keyboard-only walk-through beyond reading the help; print/no-JS rendering; iter2 Decisions
           questions in depth; screen-reader semantics; whether "Изменено" and "Потеряно" are told apart anywhere other
           than in the text; a live owner session.

---

# 1. The owner's visual asks

Page names are short: v2 = iter2/review, map, cmp = comparison, seed = comparison/seeded, graph = change-graph,
sc = script-contract, dr = decision-rehearsal. All screenshots are in `shots/`.

| Ask | Mark | Where it shows, and what stops it | Screenshot |
|---|---|---|---|
| See how the skill works (routes, steps, who acts, agents, scripts) | works | v2 Summary: a route × step matrix with user waits, script calls, agent chips (FR, DR, RR, A, E), returns and counts. Gaps: the skill's description (when it triggers) is not on Summary; steps 5 and 7 are folded into chips, so the columns jump 4 → 6 → 8. | v2-summary-how.png, v2-dark-matrix.png |
| Its flow | partly | graph: a 5-phase graph, a phase opens its steps with actor chips, and "Ждём пользователя" is marked. v2 and map: Lanes and Flow views. The return conditions are cut to 178 px and pushed into a sideways scroll, and forward edges all say "следующий шаг". Phases exist only for the archived Change. | x-iter4_change-graph_review-summary.png, g-phase3.png, v2-route-change-lanes-part0.png, v2-route-change-lanes-right-crop.png, m-route-full.png |
| Its texts | partly | iter4 Diff › "Как текст" renders Markdown as readable prose. But blocks come out of line order (a sentence is spliced into a list), links are dead spans with raw anchors printed after them, the frontmatter and description collapse into one run-on line, and a table row shows raw pipes. In v2, text exists only as green `+` diff lines. | g-diff-check.png, g-prose-outoforder.png, v2-diff-top.png |
| Scripts by meaning | partly | The map's script step lists exits with their meaning ("Код 1 → шаг 3", "Код 0 → шаг 4"). The graph's "По смыслу" card shows commands from the docs, accepted options and route steps. But the purpose reads "строк во фрагментах Diff: 504", exits are raw `process.exit` lines, and exports are a bare name list. Mock-up (c) had the full contract per command. | m-script-step.png, g-diff-script-card.png, mk-c.png |
| Links (to other pages, skills, records) | partly | v2 Details › "Единицы кода" › Граф: a unit graph, but its edges are unlabeled and boxes overlap. The v2 step panel has "Цитируют" (a record that cites the line). There are 0 navigable links to files or records on any page, and the skill's own `[..](..)` links cannot be clicked. Mock-up (d) (DECISIONS, ISSUES, other skills) was not built. | v2-units-graph.png, g-prose-link-click.png, mk-d.png |
| Meaning → lines, lines on demand, and back | partly | A v2 step panel gives the meaning, the exact lines, Show in Diff (lands on B53) and Copy path:line, and a block chip leads back to its step. But excerpts are cut on the right; from a script step, Show in Diff lands nowhere; and the decisive characters of sc F1 are invisible. | v2-step-gate-panel-lines.png, g-step14-in-diff.png, sc-f1.png |
| Compare revisions without losing meaning | partly | cmp and seed: "Обязательства в двух ревизиях", 20 cards with fate, reason, and before/after quotes at revisions pinned by hash; a lost card shows the area searched after the change; the seeded loss is visible. There is no count by fate and no filter, lost looks the same as changed, nothing marks the graph's steps, there is no word-level highlight, and the scope is steps 6-7 only. | c-route.png, c-lost-card.png, s-seeded-lost.png |
| Act on what you see | works | Fix/Keep/Other/Defer by click or key; the export preview; Download JSON with record and diff hashes; line comments in Diff mode; dr shows an exported comment becoming a fulfilled requirement. Gaps: no comment on the prose view, answers live only in this browser, and dr's export.json is not linked. | sc-acted.png, sc-f1.png, dr-r2.png, g-line-comment.png |

Counts: works 2, partly 6, missing 0.

# 2. Defects, ranked by what they cost the owner

## Defects of the page

1. **Losses are buried in the comparison** (cmp, seed; level 3). I opened #summary/route1 and counted the
   `.skill-obligation` items: real 15 Сохранено / 1 Изменено / 4 Потеряно, seeded 14 / 1 / 5. The list is about
   5,500 px with no count and no filter. Изменено and Потеряно both use `tag warn` (computed background
   rgb(252, 239, 210)). Finding which of the 20 cards the seeded copy flipped took a script: it is item 2. The graph's steps carry no
   mark. Screens: c-route.png, c-lost-card.png, s-seeded-lost.png.
   *Smallest fix:* a line above the list giving counts by fate, with lost cards first or a filter by fate, and a style of
   its own for Потеряно.
2. **Show in Diff from a script step goes nowhere** (graph; level 3). I opened #summary/route1/step14 (B25,
   check.mjs +485-488), then Показать код and Показать в Diff. The hash became #diff/b25, but scrollY stayed 0, the first file
   (reflection.md) was on screen, and B25 had no visible element. The script file is in "По смыслу" mode, which does not
   render blocks. Screen: g-step14-in-diff.png.
   *Smallest fix:* when navigation targets a block in a file shown "По смыслу", switch that file to Код and scroll to
   the block, or render the block inside the card.
3. **The decisive characters are clipped and never marked** (sc, v2 panels; level 3). On #decisions/f1 both line
   excerpts end at `"<skill-dir>/scripts/check.mjs" <c` (unwrapped `pre` in a 400 px panel), so the finding's subject
   `--disposition` cannot be seen. In Diff › Как текст the old line is struck through and the new one plain, with no mark
   on the dropped "s". The same clipping appears in v2 step panels (`**Have the text read fresh** when the fr`).
   Screens: sc-f1.png, sc-diff.png, v2-step-gate-panel-lines.png.
   *Smallest fix:* wrap Markdown lines in panel excerpts, and highlight the changed characters within a paired −/+ line.
4. **The prose view reorders the skill's text** (graph Diff › Весь › Как текст; levels 3 and 1). B28's ranges
   (+1-18, 29-52, 56-72, …) render as one flow, so reflection.md:18 "…does an agent that follows what was delivered do
   what" continues directly with "1. What assumption is the whole approach built on". Lines 19-28 ("the user asked? …",
   "## The answers") appear about 3,000 px lower as B16 and B17, starting mid-sentence. The source order was confirmed with
   `git show 08ee1d4:plugins/entrust/plugin/skills/rnd/references/reflection.md`. Screens: g-diff-check.png,
   g-prose-outoforder.png.
   *Smallest fix:* render each file's segments in line order and split a non-contiguous block at its gaps.
5. **Flow conditions are hidden in Lanes** (v2, map; level 3). `.flow-scroll` is 1,167 (v2) or 1,145 (map) px wide in a
   916 px pane at 1440 px, because the side panel takes the rest. The four return labels of v2 Change, the ones carrying
   the gate loops ("выход 1: ответить на перечисленное и запускать снова", "`does not hold`: восстановить и снова шаг 6",
   …), are cut to 178 px and readable only by hovering or in the List view. Every forward edge is labelled "следующий шаг".
   In the map, the "Выполнена команда с `--against`" label overlaps the lane header. Screens:
   v2-route-change-lanes-part0.png, v2-route-change-lanes-right-crop.png, m-route-full.png.
   *Smallest fix:* leave plain next-step edges unlabelled and let branch labels wrap to full text, or fit the lanes to
   the column.
6. **Three numberings of one step** (graph, v2; level 3). A phase list row reads "1. 8 Проверить формат". Edges read
   "↶ 9 → 8: При нарушении после правки повторить шаг 4" and "14 → 12: … повторить 6". The v2 panel reads "шаг 7 из 12 /
   шаг 6: запускает ворота", and the v2 List view reads "4. шаг 3: копирует". The owner reading SKILL.md has to translate
   between them. Screens: g-phase3.png, g-step14.png, v2-step-gate-panel.png, v2-route-change-list-full.png.
   *Smallest fix:* number nodes by the skill's own step (5a, 5b for sub-actions) and drop the list ordinal.
7. **The script card has no meaning in its meaning slot** (graph; level 3, with labels.mjs:858 and runtime.js:1958 at
   level 1). "НАЗНАЧЕНИЕ: строк во фрагментах Diff: 504" is a fallback for when the record has no units. "ЗАВЕРШЕНИЕ
   ПРОЦЕССА: :452 process.exit(2); :487 …; :501 …" does not say what 0, 1 or 2 mean. "ЭКСПОРТИРУЕТ" lists 12 bare
   identifiers. Screen: g-diff-script-card.png. The map's step panel already says it well ("Код 1: неотвеченная потеря …
   → шаг 3"). *Smallest fix:* print "назначение не записано" and the script's header comment instead of a line count,
   and label each exit with its route link's condition.
8. **No navigable links** (all pages; level 3). `a[href]` not starting with `#` count 0 on v2, map, cmp, graph, sc, dr and
   the mock-ups. In prose, `[step 2](../SKILL.md#take-the-steps)` becomes `<span class="pmd-link">step 2 <span
   class="pmd-href">../SKILL.md#take-the-steps</span></span>` (runtime.js:1853); clicking it only selects the block
   (#diff/b28). The evidence named on the pages (sc "cli.txt:4–5", dr "export.json:24") is plain text. Screens:
   g-prose-link-click.png, sc-f1.png, dr-r2.png. *Smallest fix:* make a link to a page of the reviewed skill jump to that
   file's block (with the anchor's heading), and make a record path an `<a>` relative to the page.
9. **Code-review vocabulary on skill reviews** (v2, map, cmp, dr; level 1). "каждое поведение, которое добавляет
   изменение, шаг за шагом по коду" (labels.mjs:623), "Неизменённый код" (labels.mjs:628), "Вне единиц кода" (labels.mjs:535),
   "Единицы кода, как написано" (labels.mjs:682). v2's title is still "Ревью кода"; iter4 has "Ревью навыка". Screens:
   m-route.png, dr-r2.png, v2-details.png. *Smallest fix:* skill variants of these labels, chosen as the title already
   is.
10. **Narrow widths** (cmp, all Diff tabs; level 3). At 390 px, cmp and seed overflow (scrollWidth 475) with quotes and
    paths clipped. Every page's Diff tab overflows (graph 760, v2 780), and the tab strip hides "Подробности". At 1440 px,
    `…/review/references/report-data.md:381` runs under the next column. Screens: c-390-lost.png, c-lost-card.png. The
    phase graph and step panel fit at 390 (g-390-summary.png, g-390-step14.png). *Smallest fix:* `overflow-wrap:
    anywhere` on paths and `pre-wrap` on `.compare-source`.
11. **No comment on the readable text** (graph; level 3). Selecting a prose sentence and pressing `c` opened no field.
    Clicking a line number in Diff mode did ("Ваш комментарий к этой строке"). The page README lists paragraph comments for
    the verdict, steps and cards, not for the skill's prose. *Smallest fix:* let a selection in a prose block open a
    comment keyed to its source lines.
12. Minor: on graph Summary, "В маршруте, скрипт не нашёл: 3 из 3 шагов" explains a limit of the review tool, not
    the skill (g-notfound.png). Matrix column headers are cut at about 30 characters (v2-summary-how.png). The v2 unit graph's
    "Agents" box overlaps its neighbour's label (v2-units-graph.png).

## Limits of what the record holds (no page change fixes them)

- R1 "Сравнить две ревизии фрагмента rnd" has no status in cmp, seed, map and dr (`requirements[0].status` is None), so
  the page shows "Не проверено" under a verdict that says two independent readers checked it.
- Titles and goals: every iter4 H1 is "Приёмка PR #128 — …". map and dr carry cmp's goal ("Проверить, как сравнение
  маршрутов показывает изменение правила внутри шага.") and its R1.
- The comparison scope is steps 6-7 of Change, and no lost obligation has `currentStep`, so nothing ties a loss to a node.
- graph has no unit jobs for check.mjs, so the card has no purpose to show. The map's route has no exit-2 branch,
  though the README says the CLI returned 2.
- No whole-skill review was rendered by the merged version: v2 lacks phases, prose and the script card, and the phases
  exist only on the archived Change projection. Mock-ups (d) (records → skill link graph) and (f) (review by versions) have
  no counterpart in any record.
- Evidence is mostly "Прочитано". v2 Change has 2 run-confirmed transitions of 27 and map 2 of 18.
- The skill's description (its trigger) is not in any record's summary.

# 3. Keep in a redesign

1. **The phase graph with its step panel** (graph): five result-named phases, a user-wait badge, a click into a phase
   that lists steps with actor chips, and a step panel with incoming and outgoing conditions and their evidence. It reads
   at a glance and stacks cleanly at 390 px. g-phase3.png, g-step14.png, g-390-summary.png.
2. **One panel from meaning to lines and back**: a step or finding gives its meaning sentence, the exact lines,
   Показать в Diff and Скопировать путь:строку, and a block's route chip ("Change #19") returns to its step.
   v2-step-gate-panel-lines.png.
3. **The obligation card**: fate, "Основание", before and after quotes at revision-pinned addresses, and for a loss
   "Проверенная область после изменения". It makes a lost rule provable rather than asserted. s-seeded-lost.png.
