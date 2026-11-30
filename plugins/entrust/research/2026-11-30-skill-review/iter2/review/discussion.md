Verbatim headings and "Stands at" lines of the decisions that stand at rnd, and the `AGENTS.md` rules that name rnd, at commit `08ee1d4`; frozen for every version's review run.

### plugins/entrust/DECISIONS.md D1

`plugins/entrust/DECISIONS.md:6`

> ## D1. A skill's text is dense and structured: every word carries weight, steps are numbered, one condition a bullet, a table for each choice, and the model is trusted even at a small cost in a run's score.

`plugins/entrust/DECISIONS.md:10`

> - Stands at: rnd's [writing.md][writing], "What earns a line", "Dense" and "Structured"

### plugins/entrust/DECISIONS.md D2

`plugins/entrust/DECISIONS.md:17`

> ## D2. A reader's finding on paper is a hypothesis: a text is tested in sessions under a rule written first, and the fresh reader reads it once.

`plugins/entrust/DECISIONS.md:21-23`

> - Stands at: rnd's [reflection.md][reflection], "Lenses", for a round whose regressions are half its findings or more;
>   rnd's [writing.md][writing], "What earns a line" and "The fresh reader", which names no second read;
>   [research.md][research], "Record before the measured runs"

### plugins/entrust/DECISIONS.md D3

`plugins/entrust/DECISIONS.md:32`

> ## D3. Reflection is part of rnd: the answers, the auditor, the lenses, the scorecard and a retro, 17 of the old page's 20 parts.

`plugins/entrust/DECISIONS.md:36`

> - Stands at: rnd's [reflection.md][reflection]; [SKILL.md][skill], step 8 and the auditor's row of "Agents"

### plugins/entrust/DECISIONS.md D4

`plugins/entrust/DECISIONS.md:44`

> ## D4. A rule written before the runs says what they show, and the owner decides the release: a cost or landing clause the session set for itself does not bind it, and a text is not frozen to ship, its rounds bounded by the owner's number when they give one.

`plugins/entrust/DECISIONS.md:48-49`

> - Stands at: rnd's [SKILL.md](plugin/skills/rnd/SKILL.md), step 2, for the round after which a run stops, the user's
>   number replacing the session's; the rest: no rule

### plugins/entrust/DECISIONS.md D5

`plugins/entrust/DECISIONS.md:57`

> ## D5. Spend is planned as a rough estimate of agents, sessions and time, with no price and no token limit; a sample is as large as the decision needs, and one session a side speaks for its case only.

`plugins/entrust/DECISIONS.md:62`

> - Stands at: rnd's [SKILL.md][skill], step 2, and [research.md][research], "Report"; the sample's size: no rule

### plugins/entrust/DECISIONS.md D6

`plugins/entrust/DECISIONS.md:70`

> ## D6. The weightier the decision, the stronger the model.

`plugins/entrust/DECISIONS.md:74`

> - Stands at: rnd's [SKILL.md][skill], "Agents"

### plugins/entrust/DECISIONS.md D7

`plugins/entrust/DECISIONS.md:81`

> ## D7. The run directory is temporary and outside the repository; `sources.md`, `scorecard.md` and `rounds.md` enter the skill's record from it through the privacy reader where the repository's rules keep one, and a run of rnd is a research run only when it has such a file.

`plugins/entrust/DECISIONS.md:85-86`

> - Stands at: rnd's [SKILL.md][skill], "Terms", and [reflection.md][reflection], "The record"; [AGENTS.md][agents],
>   "Research runs"

### plugins/entrust/DECISIONS.md D8

`plugins/entrust/DECISIONS.md:96`

> ## D8. Behaviour a session must show is carried by a narrow agent with one question, a plan row or a command, not by a sentence that asks for it.

`plugins/entrust/DECISIONS.md:100`

> - Stands at: rnd's [writing.md][writing], "A concern beside the work"; [SKILL.md][skill], "Agents"

### plugins/entrust/DECISIONS.md D9

`plugins/entrust/DECISIONS.md:108`

> ## D9. The round, its regressions and the stop after a round with half or more are rnd's; `AGENTS.md` says only where this repository keeps the records.

`plugins/entrust/DECISIONS.md:112`

> - Stands at: rnd's [reflection.md][reflection], "Lenses" and "The record"; [AGENTS.md][agents], "Research runs"

### plugins/entrust/DECISIONS.md D11

`plugins/entrust/DECISIONS.md:133`

> ## D11. Lines a fresh reader marked idle on one request stay.

`plugins/entrust/DECISIONS.md:137`

> - Stands at: rnd's [writing.md][writing], "The fresh reader": an `idle` line goes only on the user's word

### plugins/entrust/DECISIONS.md D12

`plugins/entrust/DECISIONS.md:142`

> ## D12. rnd's auditor runs on every Change, as on a Create.

`plugins/entrust/DECISIONS.md:146`

> - Stands at: rnd's [SKILL.md](plugin/skills/rnd/SKILL.md), "Agents", the auditor's row

### plugins/entrust/DECISIONS.md D17

`plugins/entrust/DECISIONS.md:195`

> ## D17. rnd's critic of direction is a row of the lens table, no longer evidence and from zero as one lens; its condition keeps naming both lenses.

`plugins/entrust/DECISIONS.md:199`

> - Stands at: rnd's [reflection.md](plugin/skills/rnd/references/reflection.md), "Lenses", the critic of direction's row

### DECISIONS.md D3

`DECISIONS.md:29`

> ## D3. The shared research method lives in the installed rnd, which AGENTS.md links, and not in a page of the repository.

`DECISIONS.md:33`

> - Stands at: [AGENTS.md](AGENTS.md), the link to rnd above its rules; rnd's [research.md][research]

### AGENTS.md

`AGENTS.md:8`

> For agent-skill research, evaluation or development, see [`entrust:rnd`](plugins/entrust/plugin/skills/rnd/SKILL.md).

`AGENTS.md:33-42`

> - **Research runs** live under `plugins/<name>/research/<date>-<slug>/`, and a run about the repository as
>   a whole under `research/<date>-<slug>/`. A run of rnd is one when it has a file for
>   [the skill's record](plugins/entrust/plugin/skills/rnd/references/reflection.md#the-record); with none it leaves no
>   folder. Every iteration of a document is its own numbered file, never
>   overwritten; a [round](plugins/entrust/plugin/skills/rnd/references/reflection.md#lenses) is frozen once its
>   critics launch, and rnd's `rounds.md` sits beside the iterations; a script resolves paths from its own location,
>   the home or the temp
>   directory. Record as you go: each round's evidence — iterations, judges' and readers' returns, trial statements
>   and marks — enters the run's folder, read for privacy, and is committed before the next round starts; a scratch
>   directory is not a record.

`AGENTS.md:57-64`

> - **Checks run by need.** A suite runs when a change touches what it reads, which its header states; entrust's
>   `evals/run-all.mjs` on the PR is CI's full run (RELEASING.md step 5). After an edit to a SKILL.md or a file
>   it links, run `node scripts/skills.test.mjs`: it checks every plugin's skill pages against the
>   mechanical rules for a skill (name, description and listing length, body lines and characters, sections reachable
>   from a file's first 100 lines, references linked from SKILL.md, forward slashes) and every link and anchor. The
>   common rules are owned by entrust's `plugin/skills/rnd/scripts/check.mjs` and Claude-specific rules by
>   `plugin/skills/claude/scripts/check-skill.mjs`; the suite imports both, so a
>   change to a rule is a change to entrust's installed files and ships with an entrust release.

`plugins/entrust/ISSUES.md` holds rnd's known defects and is readable in the repository.
