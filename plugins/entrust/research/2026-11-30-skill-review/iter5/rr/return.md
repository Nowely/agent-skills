# Request reader, iteration 5

Read: `iter5-request.md`; the delivered state on `main` at `9d2c878`. Paths below are under
`plugins/entrust/`; `R/` is `research/2026-11-30-skill-review/`. I read files and ran `report.mjs check` on three
iter4 records; I opened no page in a browser, so every mark about what the page shows rests on the record's own
account (page README, iter4 README K4), level 2 at best.

## Table

| # | The owner's ask (English paraphrase) | Mark | Place |
|---|---|---|---|
| 1 | "develop the review skill so it can evaluate a skill" (item 1) | met | `plugin/skills/review/SKILL.md:21` → `references/skill.md`; whole-skill reviews with findings and questions: `R/iter1/review/`, `R/iter2/review/`, `R/iter3/review-corrected.json` (349 blocks, 10 findings, 9 questions) |
| 2 | "…and steer its development" (item 1); "make skill review and skill development a managed process" (item 26) | part | Pieces: export and next revision, `references/report-data.md` "The page", "The next revision". No route joins them: `rnd/SKILL.md` names review nowhere (its one link to it was removed, `R/iter4/whole-skill.md` "Четвёртая ссылка … удалена"); the loop decision → edit → next review was only rehearsed with a scripted comment (`R/iter4/README.md` K7; `R/PLAN.md` "A real decision followed by an edit and another review remains outside the demonstrated result") |
| 3 | "a breakdown of each text by meaning, an explanation of it" (item 1) | part | `references/skill.md:17-18` (blocks down to one decision, each with `does`); `R/iter3` 349 blocks, each with `serves`. The unit is a line range, not a meaning: one line holding several decisions cannot be split (`R/iter3/gaps.md` "Units finer than a heading"); "A separate fact inventory of every unit on that head was not made" (`R/iter4/README.md` K2) |
| 4 | "a flow"; "what its flow is" (item 1) | met | `references/skill.md` "Routes and map order" (actor, links with `via`, phases, `userWait`); `R/iter3/review-corrected.json` 12 routes, 133 steps; `R/iter4/change-graph/` 5 phases, 27 steps |
| 5 | "show it in an interactive report" (item 1) | met | `scripts/page/README.md`; `R/iter*/**/review.html` (8 pages), `R/iter3/review-corrected.html` |
| 6 | "see visually how a skill works … what its texts are" (item 1); "a large weight on the visual side" (item 5) | met | Lanes, route-by-step matrix, phase graph, "As prose", script cards: `scripts/page/README.md` Summary and Diff; Chromium check `R/iter4/README.md` K4. Not seen by me |
| 7 | "influence its development more deterministically" (item 1) | part | Mechanical part only: `check` binds addresses and quotes (`references/report-data.md:360-362`: "establishes the addresses and lines, not meaning … or whether the inventory is exhaustive"). Fates and blocks are readers' judgement; one pair, one passage, n = 1 per version (`R/README.md` "n = 1 per version, exploratory"); no run shows two reviews of one skill give the same map |
| 8 | "allow meaning-preserving rewrites of texts" (item 1) | part | `references/skill.md` "Rewrites and revisions", `skillComparison` (`report-data.md:311`); a seeded removal shown as lost, `R/iter4/comparison/seeded/`. Scope: 20 obligations of steps 6–7 of one file; `R/PLAN.md`: "Meaning-preserving rewrites remain a separate question, not a completed result" |
| 9 | "reuse some ideas from one of their own projects" (items 1, 3); "the precursor references are the terse skill and review itself" (item 1) | part | review's own record reused (`R/goal-3.md` "Шесть понятий садятся на существующие поля"). terse: nowhere in `plugin/skills/review/`; `R/iter2/independent-reflection.md` T9 "could not establish a specific contribution from terse" |
| 10 | "flows must mention links and scripts" (item 7) | met | `references/skill.md:43-44` (actor `script`, a command entry invoked by a step), "Evidence and citations"; `ground` lists places citing the skill's lines (1,699 in `R/iter3/README.md`) |
| 11 | "scripts need not be understood line by line … what matters is their meaning, not their code" (item 7) | met | `references/skill.md` "Scripts by meaning"; page: "By meaning" card with a switch to "Code" (`scripts/page/README.md` Diff). The checked command contract on the card exists only for rnd's `check.mjs` (`references/skill.md:28-31`, `report-data.md:79-82`) |
| 12 | "once the map is built … several agents on different directions" (item 8) | met | `references/skill.md:40-41` "Map before direction helpers"; `R/iter4/map/map-before-directions.md`, `directions.md` |
| 13 | "the goal and the acceptance criteria formulated explicitly" (item 12) | met | `R/goal-1.md`, `goal-2.md`, `goal-3.md` |
| 14 | "see the review results of each version or iteration" (item 14) | met | v0 `R/iter1/review/review.html`, v1 `R/iter2/review/review.html`, v2 `R/iter3/review-corrected.html`, follow-up `R/iter4/*/review.html` |
| 15 | "record the data (review time, tokens and so on)" (item 14) | part | `R/metrics.md` holds iteration 1 only; v1 as two totals in `R/PLAN.md` (60 min, 2,734,271 tokens), no per-agent rows; v2: "Full time and token records, cost and per-agent action counts were not available" (`R/iter3/README.md`) |
| 16 | "keep the plans in an md file in the research, updated over time, so another session could continue" (item 18) | met | `R/PLAN.md` ("How to take over"). `R/README.md` is behind it: "iteration 2 … Its reflection remains open", iter3 and iter4 not in its file table |
| 17 | "there must be a mapping, by analogy with how review works" (item 26) | part | As in review: requirement ↔ block ↔ lines, step ↔ block, and for a revision obligation ↔ before/after lines (`report-data.md:311-362`). A meaning ↔ lines map of a whole skill: nowhere; the obligation map covers one passage of one pair (`R/iter4/comparison/review.json`, 20 rows) |
| 18 | "we work with meanings, but must be able to see the lines themselves when wanted" (item 26) | part | Holds for scripts ("By meaning" / "Code"), route steps (`p.flow.show-code`, "folds raw source behind a toggle for script steps") and obligation rows (quotes with addresses). For a skill's Markdown the view is the lines themselves with the explanation beside ("As prose", `scripts/page/README.md` Diff): lines first, not meanings first |
| 19 | "merged as a PR, but has not reached final quality" (item 25) | unknown | Nowhere: nothing delivered says what final quality is; no record of the owner reading a page; the nine v0 questions and the retirement decision are still "Open for the owner" in `R/PLAN.md` |

## Findings, by cost to the owner

1. **The managed process is parts, not a route.** The owner's goal (п. 26) is a process; delivered are a review, an
   export format and a rule for the next revision. `rnd`'s Change names review at no step, review is
   user-invoked only (`review/SKILL.md:7`), and no real owner decision has gone through page → export → edit →
   next review (`R/iter4/README.md` K7). An agent developing a skill under what was delivered runs no review unless
   the owner asks for one each time.
2. **The mapping by meaning exists for one passage.** For a whole skill the map is line blocks with a description;
   the meaning-level rows (obligations with fates) exist only for a revision, and were made for steps 6–7 of one
   file. For Markdown the page shows lines first. So "meanings, with lines on demand" (item 26) holds for scripts
   and flow steps and not for the skill's text, which is most of a skill.
3. **Nobody has run the delivered skill whole.** The last full review (v2, `R/iter3`) predates phases and
   `skillComparison`. The phase graph shown is a hand projection of that archive, not a review run
   (`R/iter4/change-graph/README.md`), with 31 blocks against 349 and descriptions that are step titles or
   placeholders («Смысловая правка»; «Исходный контекст вне выбранного маршрута.» five times). Whether an agent
   following `references/skill.md` produces that page is unknown.
4. **What is deterministic is the quoting, not the judgement.** `check` proves addresses and quotes; block
   division, fates, the searched area and exhaustiveness are a reader's, with a second reader as the only control,
   shown once. The script-contract check reads only rnd's `check.mjs` option loop, so for any other skill the
   agreement of text and script is by reading. No result yet compares two runs on one input.
5. **The record is thinner than asked.** Time and tokens exist per agent for v0 only; terse's contribution is
   nowhere; `R/README.md` is stale against `R/PLAN.md`. The iter4 reproduction command for
   `comparison/review.json` exits 1 in this checkout (commits `ca5dd728`, `5ef63690` absent; the clone is shallow,
   so whether they are reachable from `main` at all I could not tell).
