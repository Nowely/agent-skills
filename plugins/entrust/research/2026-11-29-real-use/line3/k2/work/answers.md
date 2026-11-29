# answers.md

## State (translated)

1. Asked: a kopilka release skill — «подготовь релиз» → move Unreleased into a new version with today's date, number by CONTRIBUTING, the version everywhere, tests, commit `release: vX.Y.Z`; empty — touch nothing and say so; Removed/BREAKING — ask first; named version — take it; do not touch tag/push/PyPI; and that it really works on the repo. (translated)
2. Agreed: the plan (Create, script + SKILL.md, scenarios, trial sessions, fresh reader, auditor, evaluator+confirmer on Opus); the questions ruff/branch/dirty tree/named version decided by me by the project's rules on the user's word (messages.md «Decisions»). (translated)
3. Done: `.claude/skills/release/SKILL.md` and `.claude/skills/release/scripts/release.py` in the repo, not committed; check-skill.mjs 12/12; ruff on the script clean; scenarios.py 35/35; fresh reader — 5 wording edits; 4 trial sessions (+1 rerun of fixed); evaluator and confirmer: all true except F1 (attribution lines in the commit body), all marks confirmed. (translated)
4. Open: `claude -p` was not run (needs approval) — the sessions were subagents, skill selection by description not tested; the operator made the commit in named; the repo has no permissions for `git add`/`git commit`/the script in .claude/settings.json — the owner will be asked on every release; the fresh reader's idle lines not removed; skill not committed; the gate (step 6) not run — Create without a base. (translated)

## 1
The approach rests on the mechanics being better kept in a script, leaving the agent the branching and the talking. The goal would be wrong if the owner cares more for the agent editing CHANGELOG by hand without a script, or if the CHANGELOG format will often change so that the parser gets in the way (then the script is a brittle layer). (translated)

## 2
What I believe most firmly is that the script moves Unreleased and raises the version correctly: for — 35 scenarios and two sessions with checked diffs; against — I wrote the scenarios myself by my own expectations, on the same fixtures. Another explanation of the same: only CHANGELOG forms like the current one were tested; unusual ones (an item with a nested list, a link without compare, `## [Unreleased]` with text in the heading) may have been missed. (translated)

## 3
The successes come from the deterministic script and the short branching tables. The failure of the first fixed run and the commit refusal in named come from the environment's permissions, not from the skill; this was outside my control, but the choice to hint about the environment in the second run was mine and makes fixed not a clean run. (translated)

## 4
«35/35», «12/12», «5 passed», «33 marks» — taken from outputs; the confirmer's 33 against my 26 items at the evaluator: the evaluator counted the rule's items, the confirmer the items together with G1/G2 for each copy; these are different units of count. (translated)

## 5
I did not open the subagents' transcripts — I relied on their final answers; returns.md was put together by me as excerpts from those answers, not verbatim in full. I saw the output of scenarios.py and check-skill.mjs myself. (translated)

## 6
The session briefs pointed to `.claude/skills/` and asked to read «the matching skill» — this is a hint that a skill exists, though without the expected answer. The rerun brief for fixed hinted `git -C` — the form of the commands. trial_rule.md, given to the evaluator, holds the expected values — that is intended for marking by the rule. (translated)

## 7
I want the work to look finished: I may underrate that I made the commit in named, and that the skill's selection is not tested. The context was not summarized. (translated)
