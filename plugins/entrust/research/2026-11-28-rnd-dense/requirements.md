# The owner's requirements for `rnd`

The requirements the owner has set for `rnd`, each paraphrased in one line, with where it came from, grouped by
concern. Sources:

- `dense N`: item N of this run's [messages.md](messages.md).
- `PR 120`: the owner's direction comment on PR 120, kept verbatim in
  [the research run's messages.md](../2026-11-28-rnd-research/messages.md); `accepted N`, `(b)`, `selection` and
  `close-out` are that file's accepted list, delegated decision (b) and its last two entries. `PR 120 (review of
  c435d99)` is the owner's later review comment on that PR.
- `PR 118`: the owner's review comment on PR 118.
- `rnd@main`: `rnd` as released on main, at the page and lines named.
- `AGENTS.md`: the repository's rules, which the owner sets.

## What `rnd` is for

| # | Requirement | Source |
|---|---|---|
| 1 | Research and evaluate skills when the request carries no edit. | PR 120 |
| 2 | A research-only request does not authorize changing the skill. | PR 120 |
| 3 | Choose the evidence each question needs: a practical run, an assessment against requirements and a comparison answer different questions. | PR 120 |
| 4 | The shared research method lives in the installed `rnd`, found from the repository's rules, not in a separate file of the repository. | PR 120 |
| 5 | Reviewing a skill, whether it works or meets its requirements, is Research; the description no longer excludes it. | accepted 7 |
| 6 | Automatic selection of the skill is not critical, since a result on one model does not hold on others; fix what is cheap to fix. | dense 13 |
| 7 | Validate with a practical Codex use, a comparison with an uncertain control, and a nearby ordinary review request that does not route to Research. | PR 120 |
| 8 | Test the Create and Research routes later on a held-out Create case. | dense 12 |

## How a skill's text is written

| # | Requirement | Source |
|---|---|---|
| 9 | Dense: every word, sentence and step carries weight; no caveat or hedge; the essence only. | dense 1 |
| 10 | Trust the model, even at a small cost in a run's score. | dense 1 |
| 11 | Structured: numbered steps, one condition per bullet, tables for choices, headings that name what a section does; dense prose does not help. | dense 2 |
| 12 | Form the writing style deliberately, drawing on what the terse and review skills learnt about it. | dense 13 |
| 13 | Prevent the endless addition of caveats from critics and judges; keep a balance. | dense 3 |
| 14 | Raise the abstraction where the model knows the concept, such as code smells or programming principles, instead of listing rules. | dense 4 |
| 15 | The body holds what matters most; detail goes to reference pages it links. | dense 13 |
| 16 | The skill does not fill up to its limits. | dense 13 |
| 17 | The quality and structure of the text decide, not a mechanical size check; text may be added when it is then made dense and good. | dense 13 |

## The plan, the word and spend

| # | Requirement | Source |
|---|---|---|
| 18 | A plan the owner approved that names its agents with their models is the owner's word for them. | dense 8 |
| 19 | Spend rationally; a large fan-out only by agreement. | dense 10; AGENTS.md |
| 20 | A run without the skill already serves as a baseline. | dense 13 |
| 21 | The size of a check follows healthy pragmatism, not a fixed count, and a number it uses has a reason. | selection |
| 22 | Do not fixate on or enforce prices and token limits; give a rough sense of the effort and the time. | dense 10 |
| 23 | With no user, a child agent carries out a passed scope when it holds the paths of the approved plan and of the user's saved word; otherwise it returns its plan. | PR 120; accepted 5 |
| 24 | A reader of sources with no user follows the scope its parent passed. | accepted 6 |
| 25 | On the word, the session starts its critics itself, quality and architecture among them, and hands none to the user to run. | dense 13 |
| 26 | Recommendations rest on an analysis of the item and an outside critic. | AGENTS.md |

## Agents and models

| # | Requirement | Source |
|---|---|---|
| 27 | A concern an agent cannot hold beside its work goes to a subagent with one focused question; a line in the body asking for it costs nothing and does nothing. | dense 5 |
| 28 | The weightier the decision, the stronger the model. | dense 6 |
| 29 | Mind the curse of knowledge: the skill itself says whether it offers or starts a fresh agent to check the work. | dense 13 |
| 30 | A fresh agent checks the plan and the delivery against the user's messages. | dense 13 |

## Reflection

| # | Requirement | Source |
|---|---|---|
| 31 | Reflection is part of `rnd`. | PR 118 (finding 8); the coordinator's list of gaps, [ar1/statements.md](ar1/statements.md) |
| 32 | Reflection runs in the session itself, on its own run, and the session proposes it unasked. | dense 13 |
| 33 | The session answers reflection questions, how its past experience and its present state shape its reading among them; the questions that found most stay in the skill, adapted. | dense 13 |
| 34 | A reflection can take a critic of direction. | dense 13 |
| 35 | A retro of a use of the skill is possible, and the skill says how to run it. | PR 118 (finding 8); `rnd@main` references/reflection.md:138-142 |
| 36 | Read prior art, such as existing systems for an agent's self-reflection, as inspiration and reference, before a design settles. | PR 120 (review of c435d99); `rnd@main` references/research.md:55-58 |

## Facts and the gate

| # | Requirement | Source |
|---|---|---|
| 37 | Lines of the old `rnd` may be retired by the rewrite unless the held-out test shows their absence costs. | dense 7 |
| 38 | A mandatory requirement stays even when every variant fails it. | PR 120 |

## The research method

| # | Requirement | Source |
|---|---|---|
| 39 | An unsuitable control limits the comparison; a useful authorized check can still run. | PR 120 |
| 40 | Record what was available, selected and delivered. | PR 120 |
| 41 | Name an arm by what it had available, such as a plugin installed in the host's configuration; never assume it lacked the skill. | PR 120; PR 118 (finding 6) |
| 42 | Keep failed and unknown outcomes visible. | PR 120 |
| 43 | Report quality, harm, time and available cost separately. | PR 120 |
| 44 | Reuse a baseline only under comparable conditions. | PR 120 |
| 45 | A single exploratory run is evidence about that run, not proof of a stable advantage. | PR 120 |
| 46 | `unknown` stays a mark, and the plan says beforehand how it counts toward the verdict. | (b) |
| 47 | Answers the floor reaches count, and a floor pass the candidate misses is a regression; `not needed` also requires no regression. | accepted 1, 2 |
| 48 | A statement every run passes stays in the absolute assessment and leaves only the relative difference. | accepted 3 |
| 49 | An unobserved selection is `unknown`, not a confirmed miss. | accepted 4 |

## The record

| # | Requirement | Source |
|---|---|---|
| 50 | Record the research as the work goes; the repository's rules carry the duty. | AGENTS.md |
| 51 | Everything gathered for research is private by default. | AGENTS.md |
| 52 | The small route has no close-out. | close-out |

## Language

| # | Requirement | Source |
|---|---|---|
| 53 | Write to the user in the language of their messages, and the skill's files in the language of the skills beside it. | the coordinator's list of gaps, [ar1/statements.md](ar1/statements.md); no message of the sources above states it |
