# Architecture critic: decision records for this repository

Read: `AGENTS.md` whole; rnd's `SKILL.md` and `references/reflection.md` whole; the layout of `plugins/*/` and the
absence of a root `research/`; `plugins/entrust/research/2026-11-28-rnd-dense/messages.md` and `rounds.md` whole, its
`README.md` to round 13; `2026-11-28-rnd-research/messages.md` and the head of its `README.md`; both readers' returns
whole; the heads of `plugins/entrust/research/README.md`, `CONSTITUTION.md`, two earlier decision files
(`2026-09-28-command-gate/05-decision.md`, `2026-11-13-review-baseline/decisions.md`) and `ISSUES.md` E183. Nothing in
the repository was edited. Evidence levels are AGENTS.md's; nothing here is level 3.

Paths below are relative to the repository root; `rd/` is `plugins/entrust/research/2026-11-28-rnd-dense/`, `rr/` is
`plugins/entrust/research/2026-11-28-rnd-research/`, `sc/` is `plugins/entrust/research/2026-11-26-skill-creator/`.

## 0. What a decision record would own that nothing owns now

Each existing record owns one part of a decision, and all of them are addressed by time, not by subject:

| Record | The fact it owns | Addressed by |
|---|---|---|
| a run's `messages.md` | that the owner said it, then, in that run | run date, item number |
| critics' returns, `rounds.md` | the options and the evidence | run date, round |
| a commit message | what one commit changed and why (the Commits rule) | commit |
| `CHANGELOG.md` | what a release changed for a user of the plugin | version |
| `AGENTS.md`, a skill page | the rule in force | heading |
| `ISSUES.md` | a defect still open | E-number |

Two facts have no owner:

1. **The rejected options of a decision in force, with why each lost.** A rule states what stands, never what was
   refused. A fresh session reads `writing.md` or `AGENTS.md`, sees no reason, and proposes the refused option again.
2. **Decisions that became no rule's text**: the cost clause waived (`rd/messages.md` items 9, 10), no second
   instructions file, a self-set landing rule not binding the owner's release.

The harm is observed, not hypothetical (level 1 for the addresses, level 2 for the pattern): the standing word of item
7 retired reflection, which the owner then called the most useful part (`rd/rounds.md:88`, items 12 and 13 of
`rd/messages.md`); a fixed 20-session check was proposed from the skill's own page after the owner had asked for
rational spend (`rr/messages.md`, "The selection check's size"); all roles went to the cheap model after the owner
had asked for models by the weight of the decision (paraphrased) (`rd/rounds.md:94`); a fresh cloud session was
advised three times and again a day later (reader A row 22, reader B row 19); `sc/README.md:10,24,37` says "does not land" three times of versions the owner then released.
Trial AR1 failed because the requirements it was asked about stood in no file (`rd/rounds.md:12`, the Limit at 124-127).

So "none" loses, but narrowly: the gap is those two facts, and a record that holds more than them duplicates an owner
that exists.

## 1. Where they live and in what form

| Option | Who owns what afterwards | Cost | What breaks |
|---|---|---|---|
| **Root folder** (`decisions/NNNN-slug.md`) | One place owns every decision; `messages.md` the word, AGENTS.md the rule | An index to keep; one file per ten lines; a second layout beside "the working part sits beside the plugin" | rnd's design decisions sit away from entrust's `CHANGELOG.md`, `ISSUES.md` and `research/`; a plugin moved or split leaves its decisions behind; the repository's own pattern (plugin first, root only for the repository itself) is contradicted |
| **One per plugin, root for the repository** (`plugins/<name>/DECISIONS.md`, root `DECISIONS.md`) | The entry owns the two facts of section 0 and links the rest; `messages.md` keeps the word, the rule keeps the rule, the run keeps the evidence | One bullet in AGENTS.md; one file a plugin; a privacy read per entry; the file is read before each recommendation | An entry outlives its rule and states something false (no check reads it); a decision spanning a plugin and the repository needs one home chosen |
| **Inside research runs** (`decisions.md` in each run) | The run owns the decision; this is `messages.md` under a second name | Nothing new to build | Everything section 0 names: found only by knowing the run; a later run cannot mark an earlier, frozen one reversed; a decision taken outside a run (the instructions file, PR-review decisions) has no home; three shapes already exist (`05-decision.md`, `10-decisions.md`, `decisions.md`) and none is read by a later run |
| **None** | As today | Zero | The two unowned facts stay unowned; the reason for a line is reachable only by blame, then commit, then run; refused options return |

**Recommendation: one file per plugin, a root file for the repository itself, single-file form, narrow admission.**
Judged by the measures:

- *Clean architecture.* The layout mirrors `ISSUES.md` exactly (plugin file; root file "created when the first one
  appears"), so no new placement rule is invented. The entry links and never restates: where it and a rule disagree,
  the rule stands, so the rule keeps its single owner.
- *Minimalism.* One file, not a folder with an index: an entry is at most ten lines, and `## D<n>.` gives it an
  address. No status field, no "superseded" chain: a decision that reverses an entry replaces it and carries the old
  choice as a rejected option, as an `ISSUES.md` entry leaves when its fix lands; git keeps the rest. No template
  file: the bullet names the fields. No new check.
- *No crutches.* The file is not a second reminder of a rule. Admission is the test: the owner chose among options,
  and a later session would propose a rejected one again. A decision whose rule already states its reason, or that
  ends with its run (items 11 and 15 of `rd/messages.md`), earns no entry. Of the 19 items of `rd/messages.md`, about
  eight pass.
- *Flags.* Each field has its sentence. *Word*: without it "the owner decided" is a guess. *Stands at*: without it a
  reader cannot find the rule, nor see that a decision has none. *Rejected*: the fact the file exists for. *Evidence*:
  without it the reason is the writer's memory. A *Status* and a *Reopen when* field fail the test: replacement
  decides the first, and the reason beside each rejected option already says what evidence would defeat it.
- *How it gets read.* rnd's step 1 reads "`AGENTS.md`, `CLAUDE.md` and the files their links open"
  (`SKILL.md:81`), so a link in the bullet puts the file in front of every rnd run with no change to rnd; outside rnd,
  the bullet ties the read to the analysis the last design principle already requires. Level 2: no session was run.

### The exact `AGENTS.md` line

To follow the **Defects** bullet, whose layout it shares:

```markdown
- **Decisions go in the plugin's [`DECISIONS.md`](plugins/entrust/DECISIONS.md)** (`plugins/<name>/DECISIONS.md`; one
  about the repository itself in a root `DECISIONS.md`, created when the first one appears) when the owner chose among
  options and a later session would propose a rejected one again. An entry is `## D<n>.` and the decision in one
  sentence, then its date, the owner's word by address, where it stands (the rule's file and heading, or "no rule"),
  each rejected option with why it lost, and the records that carry the evidence. It links a rule, a message and a
  result and restates none; where it and the rule disagree, the rule stands and the entry is a defect. It is written
  in the change that applies the decision, read for privacy; a decision that reverses it replaces it and names it
  among its rejected options. The analysis behind a recommendation to the owner opens the file first.
```

The link names entrust's file because a link must resolve; terse's and the root's are created with their first entry.

### The template (eight lines)

```markdown
## D<n>. <the decision, one sentence, present tense>

- Date: <YYYY-MM-DD>
- Word: <path and item of the owner's word>
- Stands at: <file and heading of each rule that carries it, or "no rule">
- Rejected: <option>, because <why it lost>; <option>, because <why it lost>
- Evidence: <links to the rounds, returns, trials and issues>
```

Addresses are a file with a heading or an item number, never a line number: a line number in a living page moves, and
the Evidence-levels rule calls the same words at another address the claim moved.

## 2. Does rnd write them, and when

| Option | Portability | Minimalism |
|---|---|---|
| **Always** | Fails: rnd would create a file in a repository whose rules keep none, against step 1 ("where they differ, they win") and "Portable workflows" | Fails: a new artefact and a step on every run |
| **A line in rnd: when the repository's rules keep them** | Holds; it is the shape of "The record" (`reflection.md:116-118`) | A line that restates what step 1 already does. rnd names neither `ISSUES.md`, the Commits rule nor `CHANGELOG.md`, and sessions meet those through `AGENTS.md`. The run's own evidence is that a sentence does not cure a skipped duty (`rr/README.md`, the plan sentence removed; `rd/rounds.md:19`, 14 of 19 findings on lines the previous pass wrote), and `writing.md`'s "what earns a line" admits a line only on a run or the user's words: neither exists here |
| **Never, in rnd's text** | Holds: rnd stays silent on a repository's record-keeping | Holds: nothing added |

**Recommendation: rnd gains no line. An rnd run writes an entry where the repository's rules keep them, through step 1
as it stands.** The fact "this repository keeps decision records" has one owner, the AGENTS.md bullet, whose clause
"written in the change that applies the decision" binds an rnd run as it binds any session. Two things rnd already
holds cover the rest: the privacy reader's row runs when "a passage attributed to the user is to enter the repository"
(`SKILL.md:60`), which an entry is; and the auditor's question includes "the rules it worked under"
(`reflection.md:36`), which is where a missing entry would surface.

The exact line: none in rnd. The line that carries the duty is the AGENTS.md bullet above. If a session under rnd is
later seen to apply a decision of the user and leave no entry (level 3), the Change that observation earns is one
sentence in `reflection.md`, "The record", and nowhere else:

```markdown
A decision of the user that the repository's rules keep as a decision enters where they keep it, through the privacy
reader.
```

## 3. Decisions of these runs that deserve an entry now (ten)

Admission as in section 1. D-numbers are per file. "Reader A/B" marks evidence I took from the readers' returns and did
not open; every other address I opened.

**Root `DECISIONS.md`**

| # | Decision | Rejected | Records |
|---|---|---|---|
| D1 | A plan the owner approved that names its agents with their models is the owner's word for them, and it is approved only as the owner last saw it. Stands at AGENTS.md, Fan-outs | A word for each launch: 13 of 25 launches were named after the start and one question was put four times (reader A, decisions 51). A general go-ahead (paraphrased) read as a word for agents not named | `rd/messages.md` items 8, 14; `rd/rounds.md` "Audit at delivery"; `plugins/entrust/ISSUES.md` E183 |
| D2 | An item for the owner's decision reaches them as a recommendation resting on an analysis and an outside critic. Stands at AGENTS.md, Design principles | A bare question: the path was removed because it let the analysis arrive after the question. The coordinator's leaning without a critic: the critic differed from it in round 11. Agreeing at once with each remark | `rd/messages.md` items 16 to 18; `rd/returns/architecture-critic-round11.md`, `-round11c.md`; commit 9f02601 |
| D3 | One instructions file, `AGENTS.md`; the research method lives in rnd, not in a root page. Stands at AGENTS.md's head and `rnd/references/research.md` | A second instructions file and a one-line `CLAUDE.md`; a separate `RESEARCH.md`; the name `AGENT.md`, which no host loaded | `rr/README.md` ("What PR 120 changes", lines 14-16, 48); `rr/messages.md` (the direction comment). The refusal of `CLAUDE.md` is only in the session (reader A rows 24, 27, 28): it needs the owner's word on a paraphrase |

**`plugins/entrust/DECISIONS.md`**

| # | Decision | Rejected | Records |
|---|---|---|---|
| D1 | A skill's text is dense and structured: steps, one condition a bullet, tables for choices, the model trusted at a small cost in a run's score. Stands at `rnd/references/writing.md` | A caveat for each critic's finding: the body went from 9,221 to 19,825 characters with no measured gain. Dense prose. A size check as the measure: quality and structure decide | `rd/messages.md` items 1 to 4, 13 (rows 16, 17); `rr/returns/11-direction-critic.md` (lines 42, 96-101); `rd/rounds.md` rounds 1, 2, 4 |
| D2 | A reader's finding on paper is a hypothesis; a text is tested in sessions under a rule written first, and the fresh reader reads once. Stands at `writing.md`, "What earns a line" and "The fresh reader" | Rewording until a reader finds nothing: 20, 26, 19 lines to change, 14 of 19 on the previous pass's lines, and 2 of 19 met in sessions. Freezing a text in order to ship it | `rd/messages.md` items 17, 19; `rd/returns/critic-of-direction-round12.md`; `rd/rounds.md` rounds 10 to 13; `ISSUES.md` E186 |
| D3 | Reflection is part of rnd: the answers, the auditor, the lenses, the scorecard, a retro; a standing word to retire lines reaches no requirement of the owner. Stands at `rnd/references/reflection.md`, `SKILL.md` step 8 | Retiring it under the standing word of item 7, which no test of Create or Research covered. Returning the scorecard alone. Three parts did not return: planted false items, the scorecard's tokens and minutes, the table of steps by route | `rd/messages.md` items 7, 12, 13 (rows 32 to 34); `rd/rounds.md` rounds 8, 9 and "Audit at delivery"; `rd/returns/architecture-critic-reflection.md`; `rd/requirements.md` |
| D4 | A rule written before the runs says what they show; the owner decides the release, and a cost or landing clause the session set for itself does not bind it. Stands at: no rule | A frozen landing rule as the gate: three versions "do not land" and were released on the owner's word. A cost bound in the decision rule: missed by 0.004 USD and waived | `rd/messages.md` items 9, 10; `rd/rounds.md` "Round 2", "Round 4"; `sc/README.md` lines 10, 24, 37 |
| D5 | Spend is planned as a rough estimate of agents, sessions and time, with no price and no token limit; a sample is as large as the decision needs, and one session a side speaks for its case only. Stands at `SKILL.md` step 2 and `research.md` ("A small pilot…") | A fixed 20-session selection check. A large measure for a small difference (72 runs; reader A, failed practices). One run read as a verdict on the skill | `rd/messages.md` item 10; `rr/messages.md` "The selection check's size"; the Limits of `rd/rounds.md` rounds 2, 4, 7 |
| D6 | The weightier the decision, the stronger the model. Stands at `SKILL.md`, Agents | Every role on the cheap tier: the quality critic moved down found 7 of 21 holding objections. The strongest tier throughout, against rational spend | `rd/messages.md` item 6; `sc/13-next.md` line 43; `rd/rounds.md` "Audit at delivery" (last line) |
| D7 | The run directory is temporary and outside the repository; `sources.md` and `scorecard.md` enter the skill's record through the privacy reader where the rules keep one, and a run of rnd is a research run only when it has such a file. Stands at `SKILL.md` Terms, `reflection.md` "The record", AGENTS.md Research runs | The run directory inside the run's folder (the coordinator's leaning). Every Create a research run. A later run writing `effect` into an earlier run's scorecard | `rd/messages.md` items 16, 18; `rd/returns/architecture-critic-round11.md`, `-round11c.md`; commits ced47ee, c71dc6c |

Considered and left out, with the reason: the acceptance of the 22 relabelled dispositions and of round 9's five value
changes (items 11, 15: they end with the run, and their reasons are in the returns and commit messages); "host as
configured" as an arm's name (a correction of a fact, with no option refused, and `research.md` carries it); Portable
workflows (the rule states its own boundary); work in a long cloud session (host practice, no owner's choice among
options on record).

## What I could not settle

1. **Whether "decide yourself" is a word** for agents a plan names as default parts (E183's collision with Fan-outs;
   reader B's item 3). The owner has not decided it, so it is no entry; it is the open item nearest to root D1.
2. **Which decisions proceed without waiting** (reversible and backed by a critic, against the owner's values and
   irreversible steps; both readers' item 2). Not decided; root D2 records only what is. Reader B reports
   `sc/13-next.md:173-174` saying the opposite; I did not open it.
3. **Replace or keep a reversed entry.** I recommend replacement, by the `ISSUES.md` precedent and minimalism. Its
   cost: a `D<n>` cited from a frozen run stops resolving, and the history of a reversal is in git only. If the owner
   reads the file for that history, the alternative is one more field, and the Flags sentence for it is theirs to write.
4. **Whether a session reads the file and acts on it.** That step 1 opens it is level 2. That a rejected option then
   stops being proposed is unshown; the cheapest test is one session asked for a recommendation that a seeded entry
   already refuses.
5. **A decision spanning a plugin and the repository** (entrust D7 touches AGENTS.md). I put it where the deciding
   fact lives, rnd; the bullet does not say so, and a sentence for one case seemed not to earn its place.
6. **Staleness.** No suite reads `DECISIONS.md`, so a link or a "Stands at" can rot. I add no check; if entries rot,
   the fix belongs in the link check of `scripts/skills.test.mjs`, not in a reader's instruction.
7. **Privacy of the ten.** Each decision line paraphrases the owner. Item 13 of `rd/messages.md` allows paraphrase for
   that record; whether it reaches a new file is the owner's word, and root D3 rests in part on chat that is in no
   tracked file.
8. **terse.** I read none of terse's runs, so the ten are entrust's and the repository's only.
9. Figures quoted from the readers (13 of 25 launches, 72 runs, the four-times question) were not recounted.
