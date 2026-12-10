# Decisions: entrust

Owner decisions among options for entrust, kept so later sessions do not re-propose rejected options. D-numbers are
local to this file.

**Format:** `## D<n>. <one-sentence decision>`, then `Date`, `Word` (link to the owner's decision), `Stands at` (rule
file and heading, or `no rule`), `Rejected` (each rejected option and why), and `Evidence`. Link rules and records
rather than restating them; if a decision disagrees with a rule, the rule stands and this entry needs updating. A
reversal replaces the entry and lists the old decision under `Rejected`. Check privacy before committing.

## D1. A skill's text is dense and structured: every word carries weight, steps are numbered, one condition a bullet, a table for each choice, and the model is trusted even at a small cost in a run's score.

- Date: 2026-11-28
- Word: [rnd-dense/messages.md][dm] items 1 to 4, and item 13, rows 16 and 17
- Stands at: rnd's [writing.md][writing], "What earns a line", "Dense" and "Structured"
- Rejected: a caveat for each critic's or judge's finding, because the body grew from 9,221 to 19,825 characters over
  47 commits, most of its lines entering on a paper objection, with no outcome measured after v3; dense prose, because
  it does not help; a size check as the measure, because the text's quality and structure decide
- Evidence: [rnd-research/returns/11-direction-critic.md][rdc], sections 1 and 3; [rnd-dense/rounds.md][dr], rounds 1,
  2 and 4; the [ADR critic][adr]'s D1 and the [critic of direction][cod]'s D7

## D2. A reader's finding on paper is a hypothesis: a text is tested in sessions under a rule written first, and the fresh reader reads it once.

- Date: 2026-11-28
- Word: [rnd-dense/messages.md][dm] items 17 and 19
- Stands at: rnd's [reflection.md][reflection], "Lenses", for a round whose regressions are half its findings or more;
  rnd's [writing.md][writing], "What earns a line" and "The fresh reader", which names no second read;
  [research.md][research], "Record before the measured runs"
- Rejected: rewording until a fresh reader finds nothing, because the lines to change went 20, 26 and 19, 14 of round
  12's 19 on lines the previous pass wrote, and sessions then hit 2 of those 19; answering only the findings that
  change behaviour before any session, because choosing them was a guess and the three a critic would choose each
  needed a value from the owner
- Evidence: [rnd-dense/rounds.md][dr], rounds 10 to 13; [critic-of-direction-round12.md][cd12], "What the records show"
  and "The options judged"; [ISSUES.md][issues], E186; the [ADR critic][adr]'s D2 and the [critic of direction][cod]'s
  D1

## D3. Reflection is part of rnd: the answers, the auditor, the lenses, the scorecard and a retro, 17 of the old page's 20 parts.

- Date: 2026-11-28
- Word: [rnd-dense/messages.md][dm] items 7, 12 and 13, rows 32 to 34; [session-retro/messages.md][tm] item 6
- Stands at: rnd's [reflection.md][reflection]; [SKILL.md][skill], step 8 and the auditor's row of "Agents"
- Rejected: retiring it under the standing word of item 7, because that word was stretched to Create and Research,
  which no test covered; returning the scorecard alone, because 17 of the 20 parts had a run or the owner's words
  behind them; returning all 20, because the sealed answers do the planted false items' work, items 9 and 10 leave out
  the scorecard's tokens and minutes, and the Agents and lens tables own the steps by route
- Evidence: [rnd-dense/rounds.md][dr], rounds 8 and 9 and "Audit at delivery"; [architecture-critic-reflection.md][ar],
  "The parts"; the [ADR critic][adr]'s D3 and the [critic of direction][cod]'s D6 and D7

## D4. A rule written before the runs says what they show, and the owner decides the release: a cost or landing clause the session set for itself does not bind it, and a text is not frozen to ship, its rounds bounded by the owner's number when they give one.

- Date: 2026-11-28
- Word: [rnd-dense/messages.md][dm] items 9 and 10; [session-retro/messages.md][tm] item 1
- Stands at: rnd's [SKILL.md](plugin/skills/rnd/SKILL.md), step 2, for the round after which a run stops, the user's
  number replacing the session's; the rest: no rule
- Rejected: a frozen landing rule as the release gate, because v1, v2 and v3 each did not land by it and the owner
  approved proceeding past v3; a cost bound in the decision rule, because it failed by 0.004 USD, within what one more
  tool call moves, and the owner waived it; freezing the text to ship it, because quality is the aim
- Evidence: [skill-creator/README.md][sr], its Result, Version 2 and Version 3 paragraphs; [rnd-dense/rounds.md][dr],
  "Round 2: the held-out test" and "Round 4: the text as it ships"; [critic-of-direction-round12.md][cd12],
  "Recommendation"; the [ADR critic][adr]'s D4 and the [critic of direction][cod]'s D4

## D5. Spend is planned as a rough estimate of agents, sessions and time, with no price and no token limit; a sample is as large as the decision needs, and one session a side speaks for its case only.

- Date: 2026-11-28
- Word: [rnd-dense/messages.md][dm] item 10 and item 13, rows 6 and 20; [rnd-research/messages.md][rm], the direction
  comment and "The selection check's size"
- Stands at: rnd's [SKILL.md][skill], step 2, and [research.md][research], "Report"; the sample's size: no rule
- Rejected: prices and token limits enforced, because they cause friction; a fixed twenty-session selection check,
  because its size was excessive and unexplained and selection is not critical when a result on one model does not
  hold on others; a large measure for a small difference, because v3's 72 downstream runs found no margin; one run
  read as a verdict on the skill, because a single exploratory run is evidence about that run
- Evidence: [skill-creator/12-v3.md][s3], "The checks"; [rnd-dense/rounds.md][dr], the Limits of rounds 2, 4 and 7; the
  [ADR critic][adr]'s D5 and the [critic of direction][cod]'s D4 and D8

## D6. The weightier the decision, the stronger the model.

- Date: 2026-11-28
- Word: [rnd-dense/messages.md][dm] item 6, with item 10
- Stands at: rnd's [SKILL.md][skill], "Agents"
- Rejected: every role on the cheap tier, because the quality critic moved down found 7 of 21 holding objections
  against a rule of 16, and the case choice and the blind marks ran lighter than their weight; the strongest tier
  throughout, because spend is to be rational
- Evidence: [skill-creator/13-next.md][sn], "Results of items 2, 3, 5 and 6", Experiment A; [rnd-dense/rounds.md][dr],
  "Audit at delivery"; the [ADR critic][adr]'s D6

## D7. The run directory is temporary and outside the repository; `sources.md`, `scorecard.md` and `rounds.md` enter the skill's record from it through the privacy reader where the repository's rules keep one, and a run of rnd is a research run only when it has such a file.

- Date: 2026-11-28
- Word: [rnd-dense/messages.md][dm] items 16 and 18
- Stands at: rnd's [SKILL.md][skill], "Terms", and [reflection.md][reflection], "The record";
  [AGENTS.md][agents], "Research & privacy", and `plugins/entrust/AGENTS.md`, "Research runs"
- Rejected: the run directory where the repository's rules put the run, the coordinator's leaning, because its
  messages and base copy would be written into a committed folder before any privacy read; every Create and Change a
  research run, because the research index would become a log of edits that the commit and the changelog own; a later
  run writing `effect` into an earlier run's scorecard, because the run that tests a hypothesis reports its result and
  an earlier run's file is frozen
- Evidence: [round 11's brief][a11b], with the coordinator's analysis sealed before the critic returned; the
  [first][a11] and [third][a11c] architecture critics of round 11; [rnd-dense/rounds.md][dr], round 11; the
  [ADR critic][adr]'s D7 and the [critic of direction][cod]'s D5

## D8. Behaviour a session must show is carried by a narrow agent with one question, a plan row or a command, not by a sentence that asks for it.

- Date: 2026-11-28
- Word: [rnd-dense/messages.md][dm] item 5
- Stands at: rnd's [writing.md][writing], "A concern beside the work"; [SKILL.md][skill], "Agents"
- Rejected: a sentence in step 4 naming the judges as parts of the plan, because the session put them as a question,
  started none, and the sentence was taken out; a line in the body for each skipped duty, because the gate's command
  ran in 18 of 19 recorded Change sessions while the close-out the body asked for was written in 1 of 19
- Evidence: [rnd-research/README.md][rr], "The trials of Change and Create";
  [rnd-research/returns/11-direction-critic.md][rdc], section 1; [ISSUES.md][issues], E183; the
  [critic of direction][cod]'s D2

## D9. The round, its regressions and the stop after a round with half or more are rnd's; `AGENTS.md` says only where this repository keeps the records.

- Date: 2026-11-29
- Word: [session-retro/messages.md][tm] item 7
- Stands at: rnd's [reflection.md][reflection], "Lenses" and "The record"; [AGENTS.md][agents], "Research & privacy",
  and `plugins/entrust/AGENTS.md`, "Research runs"
- Rejected: the clause in `AGENTS.md` that sent such a round to the critic of direction, because a session following
  rnd in another repository never reads it; a second start of the critic "when the fresh reader runs twice", because
  the test did not need it and it dropped the offer's condition; a `default` start of the critic, because no words of
  the owner name it
- Evidence: [forks/candidate.md](research/2026-11-28-session-retro/forks/candidate.md);
  [forks/addendum.md](research/2026-11-28-session-retro/forks/addendum.md) and its marks; the
  [portable critic](research/2026-11-28-session-retro/forks/portable-critic.md); the
  [candidate's critic](research/2026-11-28-session-retro/forks/candidate-critic.md), section 1

## D10. The recoverer is not a carrier of behaviour: what a fresh agent recovers after a compaction is material for an observable condition and a move in rnd, not a note a session is given.

- Date: 2026-11-29
- Word: [session-retro/messages.md][tm] item 20
- Stands at: no rule
- Rejected:
  - the recovered return inline after the summary, because in the replay it changed how sessions asked but not into
    the owner's form, a critic and then a recommendation, and no session in any arm stated an end to the passes;
  - a further stage of the recoverer, because a host-neutral trigger is a line in rnd or nothing
- Evidence: [recover/stage2-result.md][s2r]; [recover/marks.md][rm1]; the [critic of direction][dir], section 3

## D11. Lines a fresh reader marked idle on one request stay.

- Date: 2026-11-29
- Word: [session-retro/messages.md][tm] item 20
- Stands at: rnd's [writing.md][writing], "The fresh reader": an `idle` line goes only on the user's word
- Rejected: removing round 10's idle lines, because a line idle on one request is not idle on another, and a fresh
  reader's marks over-report (E186: 2 of 13 reached marks hit)
- Evidence: [rnd-dense/07-fresh-reader-answered.md][rdf]; [ISSUES.md](ISSUES.md), E186

## D12. rnd's auditor runs on every Change, as on a Create.

- Date: 2026-11-29
- Word: [session-retro/messages.md][tm] items 20 and 21
- Stands at: rnd's [SKILL.md](plugin/skills/rnd/SKILL.md), "Agents", the auditor's row
- Rejected: the auditor on a Change only when sessions were marked or the user asked, because in the cold-start test
  no fresh session that finished a Change with no sessions offered a reflection, with the note or without it (C6), and
  the owner had asked for reflection unasked three to five times; an offer in place of a default, because an offer is
  a turn of the user's and the owner ranks reflection first
- Evidence: [cold/result.md](research/2026-11-28-session-retro/cold/result.md), C6; [refl2/audit.md](research/2026-11-28-session-retro/refl2/audit.md), finding 1 (the line is untested)

## D13. The asks a pass over all goals found dropped without the owner's word are closed, or made readings of the next real uses, each by the recommendation it carries.

- Date: 2026-11-29
- Word: [real-use/messages.md](research/2026-11-29-real-use/messages.md) item 9
- Stands at: no rule; the fourteen rows and what becomes of each are [goals-2.md](research/2026-11-29-real-use/pass/goals-2.md), section 4
- Rejected: leaving the rows as found, because the owner's doubt that something was forgotten was exactly this; a
  critic for each row, because their harm is hypothetical and closing is a real option by minimalism; a line in rnd
  that reads earlier runs' asks at the plan, because it is a second owner of what the ledger holds, and another user
  of rnd has no earlier runs
- Evidence: [pass/direction.md](research/2026-11-29-real-use/pass/direction.md), sections 2 and 3; [pass/goals.md](research/2026-11-29-real-use/pass/goals.md), section 2

## D14. Fewer decisions reaching the owner is not a central aim of rnd: it gets no line, no measurement and no candidate of its own.

- Date: 2026-11-29
- Word: [real-use/messages.md](research/2026-11-29-real-use/messages.md) item 10
- Stands at: no rule
- Rejected: a carrier for it in rnd, because the owner judged it not worth much effort, and root D4 already rejected
  three carriers on evidence; a count of questions that sends a candidate on a miss, for the same reason. A count
  taken in a run's readings is recorded and leads nowhere
- Evidence: [pass/direction.md](research/2026-11-29-real-use/pass/direction.md), section 3; [result-2.md](research/2026-11-29-real-use/result-2.md), reading 8

## D15. rnd is for reflection, the facts it keeps and the record, at an outcome no worse than the host's; its gain over the host is measured again only when a decision needs it.

- Date: 2026-11-29
- Word: [real-use/messages.md](research/2026-11-29-real-use/messages.md) items 11 and 12
- Stands at: no rule. A later real use reads cost beside its result, and a part of rnd goes when a use shows it idle
  (D16)
- Rejected: measuring the gain further, on harder cases or more sessions a side, because no reachable result changes
  a decision about values, and the marks read files and do not see reflection; cutting rnd to the parts a run has
  shown to carry, because its cost sits in reflection's agents, the owner's first aim, once cut and returned (D3), and
  no record gives a cost per part to cut by
- Evidence: [result-3.md](research/2026-11-29-real-use/result-3.md); [line3/parity-critic.md](research/2026-11-29-real-use/line3/parity-critic.md); [pass/direction.md](research/2026-11-29-real-use/pass/direction.md), section 4, test 4

## D16. One session's finding is enough to change rnd, above all when the change is potentially useful.

- Date: 2026-11-29
- Word: [real-use/messages.md](research/2026-11-29-real-use/messages.md) item 14
- Stands at: no rule
- Rejected: waiting for a finding to repeat in a second or third session before a line lands, because several
  sessions a finding make every comparison very costly, and then a single session has no point
- Evidence: [result-2.md](research/2026-11-29-real-use/result-2.md) and [result-3.md](research/2026-11-29-real-use/result-3.md), whose findings waited under the old practice

## D17. rnd's critic of direction is a row of the lens table, no longer evidence and from zero as one lens; its condition keeps naming both lenses.

- Date: 2026-11-29
- Word: [real-use/messages.md](research/2026-11-29-real-use/messages.md) items 8 and 13
- Stands at: rnd's [reflection.md](plugin/skills/rnd/references/reflection.md), "Lenses", the critic of direction's row
- Rejected: keeping the claim that the critic is evidence and from zero as one lens, because it left unsaid whether
  those two rows' own limits bind the critic, which two request readers marked `part`; reads and seals beside the
  sentences that offer it, with the five lines that start a lens by its row naming the critic too, because "when a
  lens starts" would then have two owners
- Evidence: [result-2.md](research/2026-11-29-real-use/result-2.md); [e190fix/](research/2026-11-29-real-use/e190fix/writer-return.md)

## D18. review's page calls the tab of changed lines «Diff» in both languages, with its links, its key and its names renamed with it.

- Date: 2026-11-29
- Word: the owner's approval of the audit plan's recommendations, the rename among them, and their word that backward
  compatibility and leftovers do not matter, as [PR 126][pr126]'s description records them
- Stands at: review's [page/README.md][page], «Diff» and «Links»; the key `g` then `f`
- Rejected: «Изменения» / «Changes», because the page calls the change under review «Изменение» / «Change» (the
  Summary panel's heading, «Карта изменений») and «Change» is also the button that changes an answer, so one word
  would name two things; «Файлы» / «Files», because «Показать в файлах» says less than a place in the diff, and the
  tab shows changed lines, not files; keeping «Code» / «Код», because the tab holds docs, config, styles and assets
  and none of the unchanged code, which the page itself calls «not in the diff»; keeping `#code` links and `g c`
  beside the new name, because the owner said compatibility does not matter, and one name for one thing is cleaner
- Evidence: [labels.mjs][labels]: `p.skip` «Skip to diff», `p.gap` «not in the diff», `p.report.diff` «Saved diff»,
  `change` and `p.change`; the outside critic's agreement and its advice to keep the old links, in [PR 126][pr126]'s
  description

## D19. The review summary opens a phase graph for a phased route, with the full route available through its phases.

- Date: 2026-12-01
- Word: the owner's choice after comparing the Summary layouts, «Граф явно лучше».
- Stands at: review's [page README][page], «Summary».
- Rejected: a step-by-step walkthrough as the opening view, because it hides the whole route; the route matrix as
  the opening view, because it compares shared steps across routes and does not show what happens next.
- Evidence: the [archived Change route](research/2026-11-30-skill-review/iter3/review-corrected.json) takes 27 steps
  and 40 links. Its five phases retain the user wait, the return after a loss and the return from the audit.

## D20. opencode resolves a named model family on the OpenCode catalogue, newest release first, and asks only when several providers offer it or the requested version is missing.

- Date: 2026-12-03
- Word: [release-review][relrev], «Owner decisions», items 1, 3, 9, 10, 11 and 14.
- Stands at: opencode's [SKILL.md](plugin/skills/opencode/SKILL.md), «Select and launch».
- Rejected: Desktop's stored list as the source, first in the order Desktop stores it (this entry's first form, the
  same day), because Desktop's picker also shows models it makes visible itself and sorts them by name, so Entrust's
  "first" could differ from what the user sees, and mirroring the picker would copy Desktop's interface rules;
  asking whenever a single route is visible (0.55.0's «A single visible route in a snapshot does not establish
  uniqueness»), because every request by family would open with a question; asking between two models of one
  provider's family, because the catalogue's order settles it; the first model by ID, because it usually names the
  oldest release (`glm-4.5` before `glm-5.1`); asking when the catalogue has not settled twice, because the owner
  prefers a choice from the last list with its incompleteness said; the variant Desktop keeps for a model, because
  Desktop's list is for display only (item 9) and the effort policy chooses among the variants the catalogue
  advertises; matching a family on the route text (`provider/model`), because a route such as `glm-gateway/deepseek-v3`
  matched «GLM» (the owner's second review, point 1) — the model's identity decides, the exact family line first;
  a newest-first rule across adapters, because each adapter keeps its own routing and D20 applies within OpenCode.
- Evidence: the owner's review of PR 140, point 3 (Desktop's visibility and ordering rules); the two disagreeing
  sentences of step 2 at entrust 0.55.0; [the catalogue measurements][occat].

## D21. In review, a coverage statement that names a folder follows only the citations from files under `research/`.

- Date: 2026-12-03
- Word: [release-review][relrev], «Owner decisions», item 5.
- Stands at: review's [data contract](plugin/skills/review/references/report-data.md), the citations of `ground`.
- Rejected: naming the exact file everywhere, because the archived skill reviews would turn about 1,680 followed
  citations into warnings and lose the page's summary of `research/` folders; any folder, as in 0.54.0, because a
  statement naming a broad folder such as `plugins` silenced every warning.
- Evidence: on the archived skill reviews (`research/2026-11-30-skill-review/iter2` and `iter3`) every citation
  followed only by a folder statement cites from `research/`, so the rule loses none of them.

## D22. review keeps «Confirmed by a run» («Подтверждено запуском») on every review, code reviews included.

- Date: 2026-12-03
- Word: [release-review][relrev], «Owner decisions», item 6.
- Stands at: review's [labels][labels].
- Rejected: «test» for a test's assertion and «run» for a recorded session, because one word for every confirming
  run was the intent of the 0.54.0 change.
- Evidence: the 0.54.0 changelog entry on `confirmedBy`.

## D23. orchestrate's single-worker route covers a mechanical edit, defined by its properties, not by a list of fields.

- Date: 2026-12-03
- Word: [release-review][relrev], «Owner decisions», item 12.
- Stands at: orchestrate's [SKILL.md](plugin/skills/orchestrate/SKILL.md), «The default team».
- Rejected: any one writable field (this pull request's first wording), because content such as an article body
  would skip independent verification (the owner's review, point 5); a list of fields such as title, label or tag,
  because a list does not say why those fields are safe and misses others that are.
- Evidence: [field-workflows](research/2026-12-01-field-workflows/README.md), the title edits it measured; the owner's
  review of PR 140, point 5.

## D24. "Executor" names the ordinary worker model, not a class of agents.

- Date: 2026-12-03
- Word: [decisions.md][dec24], "Executor names the model"
- Stands at: no rule. The wording of orchestrate's pages follows it
- Rejected: defining "executor" as every agent that is not the coordinator or a relay, because under it a top-tier
  critic is an executor and the line the owner asked to keep (a strong model is not used to run shell scripts) blurs
- Evidence: [decisions.md][dec24], "Executor names the model"

## D25. The run's brief checker, the draft linter's phase mode and a role-to-tier column on the models pages are not built.

- Date: 2026-12-04
- Word: [decisions.md][dec25], "Rejected builds"
- Stands at: no rule. Nothing is shipped for the three
- Rejected:
  - `check-brief.mjs`, because there is no brief format to check, it duplicates the external prompt check, and the plan's own cut order names it first. Reopen when briefs follow one format and a run shows a defect the prompt check cannot see;
  - `lint-draft --phase`, because the mode has no caller and the closed list of displays is already pinned by the page test. Reopen when a caller needs phase-specific linting and the page test cannot hold it;
  - a role-to-tier column on the models pages, because it restates the map orchestrate owns, in two more places that must agree. Reopen when a page that reads the models pages without orchestrate is shown choosing the wrong tier for lack of the map. The executor wording (D24) does not need it
- Evidence: [decisions.md][dec25], "Rejected builds"; the run's architecture critic, objections 4, 5 and 11

## D26. review reads a skill by its meanings, each with the lines that state it, and opens its pages on the meanings with the lines on demand; a script by its jobs and exits.

- Date: 2026-12-03
- Word: the owner's answer to Q4 of [the skill-review plan][srplan] (does "scripts by meaning" set the review's depth
  or only its presentation), iteration 5's item 26: work with meanings, mapped to the lines as review maps its blocks,
  the lines visible on demand; with item 7 on scripts: their meaning matters, not their code line by line. Both are
  paraphrased in [the request reader's table][rr5], rows 11, 17 and 18. The page calls them «Смыслы» / "Meanings",
  by the owner's approval of the architect's recommendations that [the plan][srplan]'s iteration 5 table records;
  the comparison of two revisions keeps its word for obligations.
- Stands at: review's [data contract][rdata], «Meanings»; its [skill reference][rskill], «Diff, task and blocks» and
  «Scripts by meaning»; the page in [page/README.md][page], «Diff».
- Rejected: lines first with one description beside them, the page at `ff7fa5b`, because a line belongs to one block,
  so a duty that shares its line with another is seen by neither and a later revision has no list to give fates to;
  a line-by-line reading of a skill's scripts, because the owner asked for their meaning, not their code (item 7).
- Evidence: [the request reader's table][rr5], rows 17 and 18 and finding 2: a mapping by meaning existed for one
  passage of one pair of revisions, and for Markdown the page showed the lines first; [the visual check][vq5], defect
  7: a skill's script card had no meaning in its meaning slot.

## D27. rnd meets its requirement row 30 as it stands: the auditor reads the plan against the user's messages after the work; no fresh agent reads the plan before the work, nor a Research answer.

- Date: 2026-12-04
- Word: the owner's answer to question 4 of [the review of rnd at `ff7fa5b`][run5], in a question dialog: rnd stays
  as it is, the coordinator's recommendation; [the skill-review messages][srmsg], item 37
- Stands at: rnd's [SKILL.md][skill], "Agents", the auditor's and the request reader's rows;
  [reflection.md][reflection], "The auditor"
- Rejected: a fresh reader of the plan before the work, and a fresh reader of a Research answer against the user's
  words, the two readings of row 30 the review asked about; the owner kept rnd as it is, where the auditor reads the
  plan on every route but Repair
- Evidence: [rnd-dense/requirements.md][dreq], row 30; the review's question 4, which cites the auditor's reading list
  and the request reader's row

## D28. rnd keeps both halves of its language rule: it writes to the user in the language of their messages, and a skill's files in the language of the skills beside it, else the user's.

- Date: 2026-12-04
- Word: the owner's answer to question 6 of [the review of rnd at `ff7fa5b`][run5], in a question dialog: both halves
  stay; [the skill-review messages][srmsg], item 37
- Stands at: rnd's [SKILL.md][skill], "Take the steps", the sentence before step 1
- Rejected: dropping the first half as what the model does unprompted, by [writing.md][writing], "Trust the model";
  dropping the rule as one no message of the owner had stated, which [rnd-dense/requirements.md][dreq], row 53,
  records; the owner's answer now states it
- Evidence: the review's question 6; [rnd-dense/requirements.md][dreq], row 53

## D29. rnd's privacy reader runs on the host's ordinary model, and its evaluator on the strongest.

- Date: 2026-12-04
- Word: [real-use/messages.md](research/2026-11-29-real-use/messages.md) item 9 (the privacy reader is better on
  Sonnet, the evaluator on Opus), which item 13 there left unanswered for rnd; taken as rnd's models when the owner,
  answering question 7 of [the review of rnd at `ff7fa5b`][run5] in a question dialog, chose his own words, the
  coordinator's recommendation, [the skill-review messages][srmsg] item 37; and kept `ordinary` when asked again with
  the fact the first dialog left out, item 39 of the same messages
- Stands at: rnd's [SKILL.md][skill], "Agents", the privacy reader's and the evaluator's rows: a model the user names
  replaces the weight rule of D6
- Rejected: the rows at `ff7fa5b`, the privacy reader on the strongest model and the evaluator on the ordinary one,
  set by the weight rule alone, because the owner named the two models; the privacy reader on the strong model, which
  the coordinator recommended when it asked again with the safeguards fact, because the owner kept `ordinary`
  ([the skill-review messages][srmsg], item 39)
- Evidence: the review's question 7, which found the table and the owner's recorded words saying the opposite; the
  rnd real-use record ([real-use/messages.md](research/2026-11-29-real-use/messages.md), its checklist of what was
  promised or started outside the plan) notes that the privacy reader on Sonnet was once stopped by the model's
  safeguards and rerun on Opus; the first dialog omitted it, and the owner kept `ordinary` after seeing it
  ([the skill-review messages][srmsg], item 39)

## D30. rnd's requirement row 7 is met by the checks made on earlier revisions; they are not run again for `ff7fa5b`.

- Date: 2026-12-04
- Word: the owner's answer to question 9 of [the review of rnd at `ff7fa5b`][run5], in a question dialog: the earlier
  checks suffice; [the skill-review messages][srmsg], item 37
- Stands at: no rule
- Rejected: running row 7's three checks (a practical Codex use, a comparison with an uncertain control, and a nearby
  ordinary review request that does not route to Research) again at `ff7fa5b`, which the review asked about after
  finding no test or run of them there; running them at the next edit of rnd that touches its routes or description,
  such as iteration 6's gate fixes, which the coordinator recommended in the dialog and the owner declined for the
  earlier checks (item 37)
- Evidence: the review's question 9; [rnd-dense/requirements.md][dreq], row 7; what the earlier record holds, read
  at `2270759` by [the first review's tests helper][r1t], R45: comparisons with an uncertain control in several
  rounds, a nearby review request at the 0.50.0 description, and no practical use in Codex

## D31. review's default Mode for an agent skill reviewed whole with no previous record to continue is `multi`: the map first, then the four direction helpers and the meanings helper; a code review, and a skill's review that continues a whole record, keep one reviewer.

- Date: 2026-12-04
- Word: [the skill-review messages][srmsg], items 8, 40 and 41: item 8, once the map is built, as in an ordinary
  review, several agents should work on different directions, for accuracy and quality; item 40, the owner's go for
  [plan 8][sr8], whose step 1 item 3 this is; item 41, the owner's yes to fixing the dearer update that iteration 6's
  critic of direction found, for the continuation's one reviewer
- Stands at: review's [SKILL.md][rsk], "Plan"; [plan.md][rplan], "Choices"; [skill.md][rskill], "Diff, task and
  blocks" and "Routes and map order"; [agents.md][ragents], "Direction helpers" and "Meanings helper"; orchestrate's
  [roles.md][roles], the cross-reviewer's and the review direction helper's rows
- Rejected: one reviewer as the default for a skill reviewed whole, review's default before iteration 6, because the
  owner asked for several agents by direction once the map is built (item 8); `multi` with five helpers as the
  default for the review that continues a whole record after an rnd Change, as iteration 6 first wrote it, because it
  made the update dearer than the whole review it continues, against the cheap update of item 32 (item 41)
- Evidence: the v3 run's log, [run.md][run5]: `multi` with four direction helpers after the map (:63, "Review's seven
  choices, as taken"), 2,252,026 tokens over 9 turns and about 58 minutes (:159, "v3 run log"); T2
  (`research/2026-11-30-skill-review/iter6/t2/return.md`): one reader of the v3 record's 351 meanings alone, blind to
  the review's findings, returned 20 findings on rnd's text, of which a verifier at `e7576fc` confirmed 12, whole or in
  part ([ISSUES.md][issues], E245)

[agents]: ../../AGENTS.md
[issues]: ISSUES.md
[skill]: plugin/skills/rnd/SKILL.md
[writing]: plugin/skills/rnd/references/writing.md
[research]: plugin/skills/rnd/references/research.md
[reflection]: plugin/skills/rnd/references/reflection.md
[dm]: research/2026-11-28-rnd-dense/messages.md
[dr]: research/2026-11-28-rnd-dense/rounds.md
[ar]: research/2026-11-28-rnd-dense/returns/architecture-critic-reflection.md
[a11b]: research/2026-11-28-rnd-dense/returns/architecture-critic-round11-brief.md
[a11]: research/2026-11-28-rnd-dense/returns/architecture-critic-round11.md
[a11c]: research/2026-11-28-rnd-dense/returns/architecture-critic-round11c.md
[cd12]: research/2026-11-28-rnd-dense/returns/critic-of-direction-round12.md
[rm]: research/2026-11-28-rnd-research/messages.md
[rr]: research/2026-11-28-rnd-research/README.md
[rdc]: research/2026-11-28-rnd-research/returns/11-direction-critic.md
[sr]: research/2026-11-26-skill-creator/README.md
[s3]: research/2026-11-26-skill-creator/12-v3.md
[sn]: research/2026-11-26-skill-creator/13-next.md
[tm]: research/2026-11-28-session-retro/messages.md
[adr]: research/2026-11-28-session-retro/adr-critic.md
[cod]: research/2026-11-28-session-retro/critic-of-direction.md
[s2r]: research/2026-11-28-session-retro/recover/stage2-result.md
[rm1]: research/2026-11-28-session-retro/recover/marks.md
[dir]: research/2026-11-28-session-retro/direction/critic.md
[rdf]: research/2026-11-28-rnd-dense/07-fresh-reader-answered.md
[page]: plugin/skills/review/scripts/page/README.md
[labels]: plugin/skills/review/scripts/labels.mjs
[pr126]: https://github.com/Nowely/agent-skills/pull/126
[relrev]: research/2026-12-03-release-review/README.md
[occat]: research/2026-12-03-opencode-catalogue/README.md
[srplan]: research/2026-11-30-skill-review/PLAN.md
[srmsg]: research/2026-11-30-skill-review/messages.md
[run5]: research/2026-11-30-skill-review/iter5/run/run.md
[dreq]: research/2026-11-28-rnd-dense/requirements.md
[r1t]: research/2026-11-30-skill-review/iter1/review/helpers/return-tests.md
[rr5]: research/2026-11-30-skill-review/iter5/rr/return.md
[vq5]: research/2026-11-30-skill-review/iter5/vq/return.md
[rdata]: plugin/skills/review/references/report-data.md
[rskill]: plugin/skills/review/references/skill.md
[rsk]: plugin/skills/review/SKILL.md
[rplan]: plugin/skills/review/references/plan.md
[ragents]: plugin/skills/review/references/agents.md
[roles]: plugin/skills/orchestrate/references/roles.md
[sr8]: research/2026-11-30-skill-review/plan-8.md
[dec24]: research/2026-12-03-coordinator-efficiency/decisions.md#executor-names-the-model
[dec25]: research/2026-12-03-coordinator-efficiency/decisions.md#rejected-builds
