# Limits observed while recording rnd

Post-run continuation after the final render. Places and counts below refer to the frozen v2 artifacts.

## Units finer than a heading

Held by blocks[].added, does, verdict, findings and questions. After challenge, block 97 at reflection.md:70-72 covers the response to an auditor finding; block 98 at :73 covers the rechecks that follow a fix. The final record has 349 blocks.

One physical line can hold independently debatable decisions. check.mjs:417 combines four reasons to skip a line. Block 322 has one line address and one verdict; giving each subexpression its own verdict by assigning line 417 to four blocks would violate the single-coverage rule. Finding 1, question 5 and distinct fixtures in gate-probes.txt:1-9 express the semantic differences. final-check.txt reports that the blocks match the diff; this result does not assess the predicates separately.

## Flows of steps, agents and the user

Held by routes[].steps[].actor, links[].from/to/via, shared block numbers and confirmedBy. The final Change route shows a separate action on an auditor finding and an edge back to the format check. Historical confirmation of the Create reader records 2d5284b explicitly.

The graph represents a condition in prose. The draft passed check (critic-check.txt) with a Create edge 10 -> 13 that bypassed the fresh reader despite the unconditional Create row in SKILL.md:57. The critic found it by reading the sources; the final route removes it. check did not establish legal reachability in this case. final-check-stderr.txt also warns about Create (28 steps), Change (27) and Research (18); this is a readability warning, not a usability trial.

## Scripts by meaning

Route 7 holds fixture-specific outcomes, including the short deletion at gate-probes.txt:1-3 and BAD, ok, exit 1 at :10-13. The script's user-visible meaning fits in steps, roles, links and confirmations.

Automatic comparisons returned zero pairs for the all-added diff. inventory-raw.json lists 'Project parser unavailable; using patch replacements.' for check.mjs. The summary and exit predicates at :485 and :487 needed a manual inventory pair (P7). In the checked draft, route 7 step 7 cited skill-check.test.mjs:202 for returned losses and accepted dispositions. Its lostIn helper asserts only the lost IDs. The independent verifier caught the overstatement; the final step claims only that lost was empty for that fixture. Quote location and a reported run alone did not establish what the assertion distinguished.

## Links

The source and coverage fields can hold a resolved live consumer, historical source and revision. R5 now names plugins/entrust/evals/review/protocol.md:3 and plugins/entrust/research/2026-11-26-skill-creator/README.md:3,90, with the old RESEARCH.md:89-90 checked using git show at 716aa5d.

final-ground.txt reports 1,699 external citations, 37 citations past a file's current end and 278 quotes checked at their places. Its zero external citations 'followed by nothing' includes folders declared only selectively read. That count cannot tell which of the 37 cites another revision, which is broken, or which was individually verified. A live Markdown link without a path:line address also needs a consumer search outside this citation index. R5 and coverage state what was actually checked.
