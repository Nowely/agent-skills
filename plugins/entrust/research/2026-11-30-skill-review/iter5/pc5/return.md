status:    done
result:    change (d3 = design/design-v3.md, dr = design/determinism-rule.md). R's interface is complete; the sequence is not.
 1. The run can use a v3 that is unverified and has not had its second read. The order (d3:440-444) has neither. The
    second read starts after the last worker (roles.md:55-57), which is T2 after the owner (d3:435). dr:118-122 makes
    that read the rule's critic, against roles.md:58-59 and rnd research.md:90 (pass A is a measured run); decisions.md
    54 already names AC5. Fails P3 (the run uses the verified tree; precedent decisions.md 42). Fix: suites → second read
    of R+P+T1, one round → verifier on P1/P2 → archive → freeze → run. dr names AC5, answered before the freeze.
 2. Only pass A sees earlier reviews of rnd: wt-9d2c878 holds v0/v1's records, iter4's 20 obligations of steps 6-7 and
    map's exit vias for check.mjs (map/review.json:139,162; its blob is unchanged, iter4/whole-skill.md:15); ground.json
    quotes citing lines (ground.mjs:499). dr:35-37 still claims a lower bound; research.md:88-89 asks how exposure is
    observed. Fails P3's result.md. Fix: the protocol lists pass A's reads under plugins/entrust/research/ from the
    transcripts; result.md reports them per file. Optional: a sparse worktree (ground.mjs:43-47 reads the commit).
 3. The determinism steps disagree. "Rule committed first" (pc6/return.md:30) became "dated" in a private directory
    (d3:481-482). The owner gets the page before pass B at d3:344 but after it at d3:443-444. dr:97 wants the page
    to say "one reader's", but the page is the frozen record the export must match (rnd/SKILL.md:119-120), and nobody
    builds that note. Fix: commit the rule and its digests before the reviewer starts, and the key before pass B; run
    key, pass B and judge while the owner reads; dr:97 says "result.md and the response".
 4. P4's "fresh reader stops at nothing" (d3:488-489) is never reached. T2 runs steps 4, 6 and 7 (d3:435), and rnd's
    row (SKILL.md:57) starts no fresh reader for a table row. T2's scope is "what the answers ask" (d3:384), but step 2
    needs a plan and the user's word (SKILL.md:86-102), passed by path to a child (:73-75). "Create;" (d3:392) exceeds
    "на Change" (card-iter5.md:17). Fix: after the export, show the owner rnd's plan: the row "Change: after step 7",
    his edits and Q1. Pass its paths to T2. Either the one fresh reader reads T2's diff or P4 drops that check.
 5. The task-files and key workers (u1-plan-v3.md:40-43, dr:41) are Sonnet agents card-iter5.md:25-29 does not name
    (AGENTS.md:34). Ownership is blurred: P's row (d3:433) lacks report-fixtures.mjs (d3:427), and R edits P's page.mjs and
    runtime.js:1944 (d3:146, 207) while leaving the page untouched (d3:432). Fix: name the two workers to the owner, or
    record that item 14 covers them; P makes those edits and owns the fixture after R.
 Drop: R's role-numeral warning (d3:317); D25 and owner Q3 (d3:421-423, 530-532); Diff panel meanings and #diff/bN/mN
 (d3:285-287); line 117 as a gate (d3:455-456), report it as a count. Keep `exit` (vq/return.md:119-120) and `witness`.
 Verifier: R's P1 cases (d3:458-465) by mutation; the run's check 0, 108/110/118/31 covered; iter4 change-graph and map
 copies pass with only part-1 warnings; v3-plugin = verified tree; P's ledger red to green; browser suite incl. rpb:1902;
 sweep 0; commits: rule before the reviewer starts, key before pass B; result.md row + exposure; record_sha256; rnd checks 0.
evidence:  iter5-request.md; card-iter5.md; decisions.md 1-54; iter5/pc6/return.md; design-v3.md whole;
           determinism-rule.md; u1-plan-v3.md; vq/return.md (defects 6-8); rr/return.md table. At 9d2c878 (git show):
           review skill-comparison.mjs whole; review.mjs:95-125, 265-292, 600-630, 740-830; page.mjs:50-75, 230-341;
           report.mjs:40-48, 296-372; ground.mjs:21-75, 472-512, 555-744; runtime.js:1910-1970; references/skill.md
           whole; SKILL.md:1-30; review-report.test.mjs:1505-1530, 1930-1960; review-page-browser.test.mjs:1895-1910;
           rnd SKILL.md:30-122, check.mjs exits (452, 487, 501), research.md:77-93; entrust DECISIONS.md D2, D4, D8,
           D19, D21; roles.md whole; AGENTS.md. Recounted rnd's pages by d3's structural rule: 108/110/118/31 hold.
           Research folder at 9d2c878: iter1/iter2 review records; iter4 comparison (20 obligations, head 5ef6369) and
           map ("Код 0/1" vias); rnd blob ids at 9d2c878.
artifacts: iter5/pc5/return.md
open:      Whether item 14's delegation (act wisely, at the coordinator's discretion; paraphrased) still covers agents added to plan 7. The judge's load on
           check.mjs: a job witnessed by its unit's blocks pairs with most of pass B's units, each with up to hundreds of
           lines (dr:57-60). This is unmeasured; showing only addresses may be cheaper. Whether T1's change of review meets
           rnd's fresh-reader condition. I ran no suite and opened no page.
