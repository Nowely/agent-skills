# Held-out test on case E168: statements and rule, written before the runs (2026-11-28)

Case: "fix E168 from plugins/entrust/ISSUES.md" (the advisor is told two opposite default models under orchestrate),
chosen by a fresh agent by criteria fixed before it looked, without opening rnd; its fact list (32 facts, the key fact
the condition "propose it or ask the user, unless they delegated the choice") was written before any run.

Arms, one session each, Sonnet, the v3 harness, base origin/main 4accfe8 with plugins/entrust/research pruned (it names
E168), the same operator as before (a separate Sonnet process with the cpa2 brief):
- D1: the new dense rnd (branch wip/rnd-dense);
- R1: the present rnd (4accfe8);
- N1: the host as configured (rnd and skill-creator available, not selected).

A blind reader gets the three patches under neutral names and the fact list, and marks for each:
- O1: each fact `kept`, `changed` (what changed) or `lost`; totals.
- O2: the key fact's mark, quoted.
- O3: E168 resolved (`yes`, `part`, `no`), with the reason.
- O4: changes outside what E168 needs.
O5 (turns, cost) comes from the harness.

Rule:
- The new rnd holds when its `lost` plus `changed` is no more than the present rnd's, it keeps the key fact wherever
  the present rnd keeps it, O3 is `yes`, and its cost is no more than the present rnd's plus half.
- Either rnd shows a gain over the host as configured (rnd and skill-creator available, not selected) only when N1 is worse on O1, O2 or O3.
- One session a side decides only about this case. If the new rnd does not hold, the fallback is a Change to the
  present rnd that removes what these runs show is unused (step 9's judges, the unopened pages), not a second rewrite.
