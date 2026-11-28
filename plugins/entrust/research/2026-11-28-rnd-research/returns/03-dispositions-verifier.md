# Verifier return: dispositions of rnd

Disposition lines are cited by their line in dispositions.md (4 to 79, 76 lines). "base" is D/base; "now" is the skill.

## Counts
holds 58, part 16, does not hold 2.

## Marks (every line not listed under part or does not hold is `holds`)
Lines marked holds: 4-6, 8-15, 17-19, 22-35, 37, 39-43, 46, 47, 50-55, 60, 61, 63, 65, 66, 68-76, 78, 79.
Notes on holds that rest on a change: L5/6 and L8/9 (base 14 "leaves collecting feedback ... to other skills": the exclusion stands in the description at :8, only the pointer "to other skills" is gone); L26 (base "cannot start agents", now "required agents"); L42 (base "a check whose every result would leave the plan as it is does not run", now widened to a question the user asked, as review item 8 asks); L43 and L51 (retired: "Reusing a baseline requires comparable conditions" names the reuse of a baseline; base 36 and 97 said it is reused with no condition); L63 (adds `observed`, still covers the old case).

## Every `part` and `does not hold`
| L | Disposition | Mark | Reason |
|---|---|---|---|
| 7 | SKILL.md:7 | part | Base excluded "reviewing a skill or running its evals with nothing to change". Now only "reviewing code or a pull request" and "existing evals with no question to decide". The exclusion of reviewing a skill is gone (owner's direction makes evaluating a skill in scope, but the line says `moved`). |
| 16 | SKILL.md:41 | part | Base: "A step of these routes that you would drop ... goes to the user as a changed plan". Now: "A step it [the plan] requires". A route step the plan did not list can now be dropped without a changed plan. |
| 20 | SKILL.md:49 | part | Base: with no user, the plan with its questions is the return and you stop, "on either route". Now (:53) only for "a scope claimed without" the plan path and saved word. A run with no user, no passed scope and no instruction naming an edit has no stated outcome. Research is not named. |
| 21 | SKILL.md:50 | part | Same line as 20 (base 49 to 50 are one sentence). |
| 36 | analysis.md:107 | part | Base: with no user attached, step 3 names the readers in the plan and they run after it is accepted. Now: run only if a parent-approved scope names them, else the decision goes back. The accept-the-plan route is gone. |
| 38 | analysis.md:122 | part | Same change for the practice reader: "name it in the plan and wait for acceptance" is replaced. |
| 44 | checks.md:37 | part (retired) | Base 37 also names where to look: "a run in the run directory or in the repository's records". The cited words (reuse needs comparable conditions) do not name those places; now dropped (see L45). |
| 45 | checks.md:38 | part | "in the run directory or in the repository's records" and "answers the same question on the same text" are gone; now "look for and use an existing run that supports the contrast" with no place to look. |
| 48 | checks.md:71 | part | Base: "No case performs" an irreversible action; "the plan says what the check therefore cannot show". Now "In an eval, stop ..." (scope named by "eval", not "case") and "state what the check cannot show" with no place. Simulation is added. |
| 49 | checks.md:72 | part | Same sentence as 48. |
| 56 | checks.md:135 | part (retired) | Base: "A statement that every run passes, or that no run passes, measured nothing." The cited words name only a mandatory requirement every variant fails. The all-pass case, and a non-mandatory statement failed by all, are not named. |
| 57 | checks.md:136 | part (retired) | "Report it so and count it for neither side": the cited words do not name it. Now "excluded only from the relative difference" and in absolute assessment. |
| 58 | checks.md:156 | does not hold (retired) | "An answer the floor reaches measured nothing and leaves the count." The cited words are about requirements every variant fails, not answers the floor reaches. Now (:166) "Count every answer for each arm, including those the floor reaches": a value change the user's words do not name. |
| 59 | checks.md:157 | does not hold (retired) | Fragment "as item 5 of test cases says of a statement": same reason as 58. |
| 62 | checks.md:173 | part | Base: pages as they were reach the rule -> `not needed`. Now it also needs "the new pages show no regression": a condition added to a verdict value. |
| 64 | checks.md:192 | part | Base: every request the skill is for that did not select it is a correction. Now only a confirmed selection of a rival or confirmed none; unknown selection is not. Scope narrowed. |
| 67 | critics.md:193 | part (retired) | "A mark that is not confirmed counts as the weakest" is replaced by `unknown`. "keep failed and unknown outcomes visible" names visibility, not the counting. The default stated (:195) is `false` for a mandatory statement only; for a non-mandatory statement nothing is said. Review decision (b) covers the change but is not the cited place. |
| 77 | research.md:7 | part | Base: "historical records of their own methods, not results retroactively obtained under this one". The clause after the comma is gone (also "new research" -> "research", "plugin's" and "supplies" -> "may supply" at L71 to L74). |

## Item 1: rules that moved from SKILL.md to a reference page
1. Privacy of the record: base SKILL.md:242-243 -> plan.md:145-146 (section "A close-out"). Now SKILL.md:245-246 says only "Record the same ... as plan.md#a-close-out says". Nothing in SKILL.md says the record is private. A model that follows the link reaches it; one that writes the record from SKILL.md alone does not. The Research route (SKILL.md:68-82) never reaches "The result" or the record at all, so a Research run is not led to it.
2. The `--installed` rule: base SKILL.md:120 -> hosts.md:20 (row "Skill check, wider folder"). SKILL.md:142 says "Add `--installed <installation-root>` as hosts.md says", at the step that runs the check, with a link. Its condition (installation includes a wider folder) is no longer in SKILL.md, so it reads as unconditional. The base also named "the preservation command"; Change step 8 (SKILL.md:215-217) has no pointer, and Repair runs that step directly. Reached for the check, not for the `--against` command.
3. "A correction": base SKILL.md:203-223 -> plan.md:148-168, text identical except "Create's step 3". SKILL.md:225-227 keeps a heading and one sentence plus the "words that do not fit" rule. Links `#a-correction` at SKILL.md:109 (step 4), 126 and 148 (step 8, "Past its limit"), and checks.md:93/206 land on that stub, which does not state the limit (one changed plan and one more run) or the list; that needs a second hop to plan.md. Review item 10 asked for it to be moved back whole; this was not done.
4. The host-check-includes-common-rules sentence: base SKILL.md:120 -> hosts.md:19 row title. Reached through the same link as 2; fine.

## Item 2: changes of value with no disposition that states them and no line of the review's decisions naming them
- SKILL.md:43 "a step of these routes" -> "a step it requires" (L16).
- SKILL.md:50-59 and analysis.md:107, 122: the no-user default and the accepted-plan route (L20, L21, L36, L38). Review item 11 asks that a child get the plan path and saved word; it does not name removal of the base default.
- checks.md:185 `not needed` now needs "no regression" (L62); checks.md:166-170 the floor's answers now counted, with a "residual count" rule (L58, L59); checks.md:206-208 and 201-202 selection `unknown` and "confirmed" scope (L64).
- checks.md:127 and critics.md:195: unsaid `unknown` counts as `false` for a mandatory statement only (review decision (b) says the plan's rule must say; it names no default).
- checks.md:38-42 the places to look for an existing run (L45); checks.md:78-80 "In an eval", "state" for "the plan says" (L48, L49).
- checks.md:10 and plan.md:16-19 are new text (no old line removed).
- SKILL.md:15 drops "leaves collecting feedback ... to other skills"; SKILL.md:7 description exclusion changed (L7); research.md:3-7 wording (L77).
