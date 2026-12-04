status:    done

result:
Required, no question: meanings, checkMeanings with cover and structuralLine (item 26), the by-meaning Diff and panel,
VQ 1-4 and 6-9, the jobs/exits warning (plan-7 items 1-2, owner's «Го»), D24, E216. Reused, not new: witnessesOf and
witnessesHtml (from the comparison), isSkillReview (page.mjs@9d2c878:240), fileOfStep (from laneOf).
Questions, each "which requirement or test of one fails without this?":
R1 (R) `report.mjs witness` (report.mjs:317-337). Existing: `report.mjs lines` (report.mjs:365) prints each line with
   its address. If kept, it is a third reader of the saved diff's new side, after sourceSide's patchLines
   (skill-comparison.mjs:22-33) and checkMeanings' side[] (:195); smallest: sourceSide exposes them, both use it.
R2 (R) The printout's counts of shared lines and of meanings past their block (report.mjs:99-104, labels.mjs:837, 879).
R3 (R) The printout's `.skill` variant map (report.mjs:48). VQ 9 concerns the owner's page, not the agents' printout.
   It is a second mechanism beside about 16 inline `D.skill ? "<key>.skill"` ternaries (older pattern runtime.js:2533);
   smallest: one lookup in L/t that prefers `<key>.skill` in a skill review.
R4 (R) Typed `links[].exit`: exitsOf, exitsByFile (review.mjs:131-160), the check (797), the warning (868). Plan-7
   item 1 asks for "via on exits" and a warning when empty; which test of that fails with `via` alone? Existing:
   runtime.js@9d2c878:1944 listed exit lines; runtime.js:2038 lists each link leaving a script's step with its via.
   About 120 lines with tests and pages.
P1 (P) headerComment (runtime.js:2047-2063; additions.md omits it). «Purpose not recorded» alone fixes VQ 7, and check
   already warns of a script with no unit (review.mjs:866).
P2 (P) Diff opens in «all» mode with meanings (runtime.js:146). Item 26 may cover it, since attention mode folds kept
   blocks: quote it or drop the default.
P3 (P) target="_blank" (runtime.js:313, 1927); `.unexplained` (page.css:1026); the runtime's Details › Report meanings
   row (runtime.js:2571). I found no requirement or test for any of them.
P4 (P) A cleanup, no question: the fate order is written at document.mjs:30 and runtime.js:763, and SKILL_FATES
   (skill-comparison.mjs:8) holds a third order. Pass one order to both.
T1 (T) The coarse division rule kept for a page without meanings (skill.md:27-29), T's own reading.
T2 (T) entrust CHANGELOG.md:27-29 and review SKILL.md:108 say rnd offers a review after step 7; rnd at 809d9b4 has no such offer and no
   link to review. Land it in T's second turn or hold the lines. CHANGELOG.md:29 "already" describes older behaviour.
Size: R1-R3 and P1-P3 come to about 130 of ~1330 added lines (code, pages, tests); R4 is about 120 more. Smallest
change: this diff without them, the new-side readers merged, the skill words looked up in one place.

evidence:  roles.md (the plan-critic row, «Its second read»); iter5-request.md; the whole of combined.diff; additions.md;
           plan-6.md, plan-7.md and the iteration-5 PLAN.md rows, to see what the owner's «Го» approved;
           at 809d9b4: runtime.js, review.mjs, report.mjs, skill-comparison.mjs, page.mjs, page.css, labels.mjs,
           skill.md, SKILL.md, CHANGELOG.md, rnd/SKILL.md; at 9d2c878: runtime.js, page.mjs, skill.md.

artifacts: iter5/sr/return.md

open:      Whether the owner's «Го» to plan 7 counts as asking for the typed `exit` or only for `via` on exits (R4).
           Whether the browser test of the by-meaning opening depends on the «all» default (P2): I ran nothing.
           Line counts are estimates from the diff.
