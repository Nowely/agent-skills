# Merge of main and fix round 3 (role: writer)

origin/main gained #143 (entrust 0.56.0, released): it adds its own D24 and D25 to plugins/entrust/DECISIONS.md and
E216–E229 to plugins/entrust/ISSUES.md, and touches CHANGELOG, orchestrate, rnd-adjacent files and the plugin README.
This branch's own entries collide: D24–D29 and E217–E221.

1. `git fetch origin main` and `git merge origin/main` on `claude/skill-review-mapping` (never rebase, never
   force). Resolve the conflicts so main's entries keep their numbers and this branch's follow them, renumbered in
   order (D24–D29 → after main's last D; E217–E221 → after main's last E, skipping none main uses). CHANGELOG:
   main's `## 0.56.0` section as main has it; this branch's bullets stay under `## Unreleased` above it, with
   their D/E numbers renumbered. Stage the resolution; do not commit the merge (the coordinator commits it).
2. After the merge is staged, in the working tree (unstaged): update every live reference to the renumbered entries
   in plugins/entrust/ (skill files, CHANGELOG, DECISIONS and ISSUES cross-references) and in the research folder's
   PLAN.md and README.md; leave frozen records (returns, answers, iteration folders' copies, messages.md) as they
   are, and add one line to README.md saying which old numbers became which after merging #143.
3. Fix round 3, from the verifier's recheck 2 (/tmp/entrust/agent-skills/run-f9457f71c265/iter6/v/return.md, "## Recheck 2"):
   - `plugins/entrust/plugin/README.md` (around :35): review's default Mode as review now states it;
   - rnd `SKILL.md:65`: the continuation where review can continue the previous whole record (its conditions in
     `report-data.md` "The next revision"), not wherever a whole record exists;
   - D29 (renumbered): its Evidence points to the run log's lines that hold the Mode and figures, and its Word cites
     the research messages.md items, which will hold 40 and 41.
   - The research folder's messages.md: add items 40 and 41 from part C of /tmp/entrust/agent-skills/run-f9457f71c265/iter6/reflect/privacy-return.md.
4. Run `node scripts/skills.test.mjs`, review's, rnd's and orchestrate's suites, `package`, and rnd's gate for any
   skill whose text changed in step 3 (bases in /tmp/entrust/agent-skills/run-f9457f71c265/iter6/base-*; dispositions beside the old ones in /tmp/entrust/agent-skills/run-f9457f71c265/iter6/w/).
Start no agent. Append your return under "## Merge and fix round 3" in /tmp/entrust/agent-skills/run-f9457f71c265/iter6/w/return.md and send it back: the
conflict resolution, the renumbering map, each file changed, suite and gate results.
