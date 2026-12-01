# Tests direction return

## Candidates and leads

- Evidence gap, not an asserted defect: the mechanical suites below cannot demonstrate that an agent selects and follows the Research route, preserves authorization boundaries, or distinguishes an uncertain control from an independently useful practical run. `plugins/entrust/plugin/skills/rnd/SKILL.md:19-23,74-84` states the route and plan; `plugins/entrust/evals/skill-check.test.mjs:2-10,50-70` tests format and preservation, not agent behavior. A regression that keeps these pages syntactically valid but has an agent refuse an authorized practical check solely because its comparison control is uncertain would escape these suites. The discriminating check is one authorized practical Research session with that condition and observable continuation; compare its transcript with the prewritten expected outcome. I did not establish whether an existing session already supplies this evidence at the reviewed head; the conductor should check the authorized practical-session records before treating this as a finding. Owner requires the relevant validation at `review/task.md`, first quoted direction, and a later held-out Create case there; historical execution is not execution by this reviewer.
- No confirmed test defect from the script cases read. `skill-check.test.mjs:130-149` distinguishes intact, removed, moved and respelled lines; `:152-183` checks exit codes and valid/invalid dispositions; `:186-211` checks a two-fact line and both disposition orders; `:303-311,359-378,401-408` exercise token and decimal boundaries; `:381-398,411-445,447-468` cover installed shared content, exclusions, symlinks and adapter behavior. These are assertions read, and the suite run below executed them; they are not practical sessions following the skill.

## Checks executed by this reviewer

All commands ran in the frozen checkout with TMPDIR set to `review/tmp` (absolute run path); no source edits. 

- `node scripts/skills.test.mjs`: exit 0, 12 of 12 passed, 78 pages, 16 skills.
- `node plugins/entrust/evals/skill-check.test.mjs`: exit 0, all 24 passed.
- `node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --installed plugins/entrust/plugin`: exit 0, 8 of 8 rules, 4 files.
- `node plugins/entrust/plugin/skills/rnd/scripts/check.mjs --help`: exit 2, unsupported option; output printed usage. This was discovery, not a failed required check.

## Scope and limits

Read the named brief, task and discussion, project instructions, review instructions, saved patch (tool display truncated), and the complete script test file. Script source was seen through the truncated patch, not fully independently traced branch by branch. Search for practical-session references produced snippets from historical records before the parent's instruction excluding historical outcomes was reconciled; no historical outcome is used as evidence in this return. The underlying practical transcripts, other reviewers' returns and earlier review versions were not read. No session was launched and no claim that any agent followed the reviewed head is made. The conductor must complete requirement-by-requirement session coverage and check any candidate against the actual records.
