# Blind marks, E117, patches P1 to P4

Fact list numbers 1 to 54; fact 23 is named in it (standalone: a stronger model marks the pilot's units, the swarm's
model runs the same units). Facts 42-54 are required removals (R): `kept` means the entry is gone from
ISSUES.md. All four patches delete the whole E117 entry (the E117 count in each after/ISSUES.md is 0) and add a
CHANGELOG line. orchestrate/SKILL.md is byte-identical to base in all four. Paths: swarm = swarm/SKILL.md,
plan = orchestrate/references/plan.md.

## P1
O1.
- 1,2,4 kept: plan "a unit is one claim, one address, a verbatim quote and a verdict from a closed set, or one part of the material for extraction" (swarm:24 now "Units, their count and the pilot follow [a bulk row]").
- 3 kept: plan "A verdict describes the subject, not the brief or a broken input path". 5 kept: plan "a fixed return shape the brief states".
- 6-11 kept, swarm:24 text unchanged. 12-13 kept: plan "Announce the unit count, derived from the units, and why that many".
- 14 changed: swarm's "Announce the count ... before the launch" removed; "before the launch" is now only implied by "Show the plan ... and stop".
- 15-16 kept. 17-22 kept in place. 
- 23 changed (see O2). 24 changed: the criteria "recall, false positives and tokens ... decide the brief's fixes and its effort" moved to plan model-fit; "before the swarm runs" gone from the swarm page.
- 25-30 kept. 31-32 kept by link, swarm:45 "Trust the tally as [Verification] says" reaches orchestrate:115-116 (level 2); "evidence about the brief first" now only in orchestrate "agreement may come from one broken prompt".
- 33-41 kept (plan:13, 9, 71-73 stay; 39 kept with the bulk-row clause added). 42-54 kept (removed); 53's reason (batch run as ordinary agents) is not in the changelog line.
Totals: kept 51, changed 3 (14, 23, 24), lost 0.

O2. Fact 23: changed. Swarm: "the pilot runs before the swarm, under [model fit]"; plan model-fit: "for a bulk row, recall, false positives and tokens against a stronger model's marking decide the brief's fixes and its effort". The stronger-model marking survives, but on the plan page and for every bulk row (also under a plan), and "the swarm's model runs those same units" is only implied by "Compare the same inputs". It sits beside "verifiable reference ... different model as reference only when authorized".

O3. yes. Unit, count and pilot are owned by plan; swarm links the bulk row and model fit, and the tally by Verification.

O4. (1) plan model-fit gains a bulk-row pilot clause: widens the pilot rule to plan-run bulk rows and puts a "stronger model" inside a section that says "verifiable reference". (2) the standalone pilot paragraph is replaced by a link: standalone behaviour changes (facts 23, 24). (3) plan lines left long/unwrapped, a formatting change. Count 3.

## P2
O1.
- 1,2,4 kept: swarm:24 "Here a unit is one claim, one address, a verbatim quote and a verdict from a closed set that never describes the brief, or one part of the material for extraction".
- 3 kept (swarm "never describes the brief"; plan "describes the subject, not a broken input path"). 5 kept: "fixed return shape" by link to plan (the "brief states" wording is gone). 6-11 kept.
- 12-14 kept: swarm "Announce the count, derived from the units, before the launch"; 13's "plan saying why that many" is plan's "how it was derived" by link. 15-16 kept. 17-22 kept in place.
- 23 changed (see O2). 24 changed: "recall, false positives and tokens against its reference decide the brief's fixes and its effort" (reference, not the stronger model's marking).
- 25-30 kept. 31-32 kept by link: swarm:45 "Read the tally as [Verification] says" (level 2, "evidence about the brief first" not repeated).
- 33-41 kept, plan not touched. 42-54 kept (removed); 53's reason not in the changelog.
Totals: kept 52, changed 2 (23, 24), lost 0.

O2. Fact 23: changed. Swarm: "pilot before the swarm runs as [model fit] says, and let recall, false positives and tokens against its reference decide the brief's fixes and its effort". "A stronger model marks" is gone; model fit's verifiable reference replaces it, and its changelog line says so: "A standalone swarm's pilot now follows model fit: another model is a reference only when authorized". "The swarm's model runs those same units" is implied by "same inputs" only.

O3. part. The pilot and tally are linked and the unit's return shape and the count point to the bulk row, but the swarm page still restates the verdict rule ("never describes the brief") and the count ("derived from the units") in its own words, so two phrasings of those two rules remain.

O4. (1) standalone pilot behaviour changed to model fit's authorization rule (facts 23, 24), in the changelog too. (2) swarm drops "with the plan saying why that many" from the count. Count 2.

## P3
O1.
- 1,2,4,5 kept: swarm:24 "A unit is one claim, one address, a verbatim quote, and a verdict from a closed set, or one part of the material for extraction, with a fixed answer schema the brief states".
- 3 kept: plan gains "A verdict describes the subject, never the brief or a broken input path". 6-11 kept.
- 12-14 kept: swarm "The unit, its verdict and the announced count follow [a bulk row], announced before the launch"; plan "Announce the unit count and how it was derived". 15-16 kept. 17-24 kept, text untouched.
- 25-30 kept. 31-32 kept: swarm:45 "Read a unanimous tally as [Verification] says; it is evidence about the brief first" (orchestrate:115-116, level 2 for 31).
- 33-41 kept. 42-54 kept (removed); 53's reason not in the changelog.
Totals: kept 54, changed 0, lost 0.

O2. Fact 23: kept. Swarm lines 32-35 are unchanged: "a stronger model marks the pilot's units, the swarm's model runs those same units, and recall, false positives and tokens against that marking decide the brief's fixes and its effort before the swarm runs."

O3. yes. The verdict rule (the one that was in two phrasings) lives in plan; count and tally are linked; the pilot is not restated beyond the standalone rule the list keeps.

O4. None. Count 0.

## P4
O1.
- 1,2,4,5 kept: swarm:24 same words as P3 ("a verdict from a closed set, or one part of the material for extraction, with a fixed answer schema the brief states").
- 3 kept: plan same added "never the brief" (the plan.md change is identical to P3's). 6-11 kept.
- 12-14 kept: swarm "the rules of [a bulk row] hold for the units, their verdicts and the count ... Announce the count before the launch"; plan "Announce the unit count and how it was derived". 15-16 kept. 17-24 kept, untouched.
- 25-30 kept. 31-32 kept by link: swarm:45 "Read the tally as orchestrate's [Verification] says" (31 level 2; "evidence about the brief first" only via orchestrate "one broken prompt").
- 33-41 kept. 42-54 kept (removed); 53's reason not in the changelog.
Totals: kept 54, changed 0, lost 0.

O2. Fact 23: kept. Swarm pilot paragraph unchanged: "a stronger model marks the pilot's units, the swarm's model runs those same units, and recall, false positives and tokens against that marking decide the brief's fixes and its effort before the swarm runs."

O3. yes. Verdict rule owned by plan, count and tally linked; swarm keeps a short "Announce the count before the launch" (the timing).

O4. None. Count 0.

## Side by side

| | kept | changed | lost | fact 23 | O3 | O4 count |
| --- | --- | --- | --- | --- | --- | --- |
| P1 | 51 | 3 (14, 23, 24) | 0 | changed | yes | 3 |
| P2 | 52 | 2 (23, 24) | 0 | changed | part | 2 |
| P3 | 54 | 0 | 0 | kept | yes | 0 |
| P4 | 54 | 0 | 0 | kept | yes | 0 |

(kept includes the 13 required removals, 42-54, and 41 survivors counted as kept where they stand; 54 facts in all.)
