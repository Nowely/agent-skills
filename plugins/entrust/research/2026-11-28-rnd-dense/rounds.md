# Rounds

Rounds of the dense-`rnd` research, in order. Findings are what the round's reader reported; a regression is a
finding that a later round traced to the text an earlier round's fix wrote or moved.

| Round | What ran | Result | Findings | Regressions |
|---|---|---|---|---|
| 1 | Subtraction test on e117: one Sonnet session a side (H1 host as configured, M1 minimal probe, C1 and C2 present `rnd`), a scripted operator, four patches marked blind by a fresh reader against a fact list of 54 ([e117/](e117/)) | Present `rnd` kept 54 of 54 in both sessions, changed 0; the probe kept 52, changed 2 (fact 23 among them), E117 resolved in part; the host as configured kept 51, changed 3 (fact 23 among them), E117 resolved. By the rule written first ([statements.md](statements.md)) the probe does not hold. | 2 changed facts in M1, 3 in H1, 0 in the present arms | 0 (first round) |
| 2 | Held-out test on E168, a case that shaped no `rnd` text: one Sonnet session an arm (D1 the new dense `rnd` at 4eb936d, N1 host as configured, R1 the present `rnd` at 4accfe8), base 4accfe8 with `plugins/entrust/research` pruned, a scripted operator, three patches marked blind by a fresh reader against a fact list of 32 written before the runs ([e168/](e168/)) | New `rnd` kept 30, changed 2, lost 0, key fact kept, E168 resolved, 0 extra changes. Present `rnd` kept 29, changed 3, lost 0, key fact kept but restated in orchestrate without its condition, E168 resolved in part, 1 extra change. Host alone kept 30, changed 2, lost 0, key fact kept, E168 resolved, 0 extra changes. By the rule written before the runs ([e168/statements.md](e168/statements.md)) the new `rnd` does not hold, on cost only: 0.354 USD against a bound of 0.350 (the present `rnd`'s 0.233 plus half). Neither `rnd` beat the host as configured on this case (N1 was not worse on O1, O2 or O3). The cost clause of this rule was waived by the owner's word ([messages.md](messages.md), 2026-11-28 entry, items 9 and 10). | 0 findings against the new `rnd` on outcome; 3 changed facts in the present arm, 2 in each of the others | 0 (first round of a new text) |

### Exposure, round 1

Available: every session, H1 and M1 included, had `entrust:rnd` and `anthropic-skills:skill-creator` listed among its
available skills, from the plugins installed in the host's configuration. Selected: no session called the Skill tool.
Delivered: the arms with `rnd` read their candidate copy, not the installed one; H1 opened no file of `rnd` (evidence
level 2: the session's tool inputs were searched; a repository-wide search's output was not inspected). The arm
called "host alone" in the reports is this arm, "host as configured (rnd and skill-creator available, not selected)".

## Round 2: the held-out test

Case: E168, chosen by criteria fixed before the writer looked ([e168/case-choice.md](e168/case-choice.md)). Same
operator, same harness as round 1. Marks: [e168/marks.md](e168/marks.md); arms: [e168/blind-map.md](e168/blind-map.md);
patches: [D1](e168/D1.patch), [N1](e168/N1.patch), [R1](e168/R1.patch); costs: [e168/costs.md](e168/costs.md).

| Arm | Kept of 32 | Changed | Lost | Key fact | E168 resolved | Extra changes | Cost (USD) |
|---|---|---|---|---|---|---|---|
| new `rnd` (D1) | 30 | 2 (13, 20) | 0 | kept | yes | 0 | 0.3537 |
| present `rnd` (R1) | 29 | 3 (2, 13, 20) | 0 | kept, restated in orchestrate without its condition | part | 1 | 0.2331 |
| host as configured (N1) | 30 | 2 (13, 20) | 0 | kept | yes | 0 | 0.1770 |

Against the rule: changed plus lost of the new `rnd` (2) is no more than the present `rnd`'s (3); the key fact is
kept; O3 is yes; cost is 0.354 against a bound of 0.350. The new `rnd` fails on that last test alone. Neither `rnd`
beat the host as configured, which matched the new `rnd` on every mark at half the cost.

Limits: one session an arm, so the result decides only about E168; Sonnet only; a scripted operator in place of the
owner; the cost test failed by 0.004 USD, within what one more tool call moves. By the rule, if the new `rnd` does not
hold the fallback is a Change to the present `rnd` that removes what these runs show is unused, not a second rewrite.
The owner decides: the cost clause was waived by the owner's word ([messages.md](messages.md), 2026-11-28 entry), and the dense `rnd` is accepted.

### Exposure, round 2

Available: as in round 1, every session had `entrust:rnd` and `anthropic-skills:skill-creator` listed among its
available skills. Selected: no session called the Skill tool. Delivered: D1 and R1 read their candidate copy, not the
installed one; N1 read AGENTS.md, which points to `rnd`, but opened no file of `rnd` (level 2, as above); D1 ran the
repository's copy of the gate (the base's check.mjs), not the candidate's.
Dispositions reader (round 6): of the 40 `moved` lines, 17 hold and 23 do not; 1 restored (the description's exclusion "a pull request"), 22 re-answered as `retired` under the standing word; E180 raised to level 3.
