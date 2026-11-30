# Brief: the design helper

Read `/tmp/entrust/agent-skills/run-f9457f71c265/iter1/review/helpers/common.md` first; it is part of this brief.
Read `/home/user/agent-skills/plugins/entrust/plugin/skills/review/references/design-standard.md` and
`structure-examples.md` beside it before judging.

Your direction is **Design**: where rules, state and effects are owned, what must be understood or changed together
and what that costs. Weigh each unit verdict (keep, fix in place, split, merge, remove); a supported keep is a valid
answer. A finding cites the concrete burden and shows how the smallest fix removes it; for a structural proposal,
walk one change grounded in the task or in `plugins/entrust/ISSUES.md` through both arrangements, the places edited
and the text or code read in each. A shape preference is an idea, and say so.

The units as the coordinator divides them (see the working record's block list):
`SKILL.md`: name, description and routes; Terms and Facts; Agents; With no user; steps 1–9.
`references/writing.md`. `references/research.md`. `references/reflection.md`: the request reader, the answers, the
auditor and the marks; lenses and rounds; the scorecard and a retro; the record and the privacy reader.
`scripts/check.mjs`: reading a file (frontmatter, body, links, anchors); the skill model and the walks (`skillAt`,
`walk`, `held`); the format rules; the preservation list; the command line.

1. **One owner per rule, across the four pages.** List every rule, condition or value stated in more than one
   place (not linked: stated), with both places, and say for each whether the copies agree and whether a recorded
   fix or defect (`ISSUES.md`, `CHANGELOG.md`, the research records) had to touch both. The skill's own rule is
   `references/writing.md:14`, the project's `AGENTS.md:79`.
2. **Where an agent's behaviour is owned**: its condition and model in the Agents table, its start in a step, its
   brief in a reference page, what its marks make the session do. For each of the eight rows, are these four found
   by following links from the row, and is any of them split between pages so that one change edits two?
3. **`scripts/check.mjs`**: one file with two jobs; the two walks; `skillAt`'s `bound` beside `installed`; the
   adapter seam (`main`'s injected parts, the exports the Claude adapter imports at
   `plugins/entrust/plugin/skills/claude/scripts/check-skill.mjs:6`, the shared rule numbers, `room` in both
   files); decisions apart from effects in `preserved` and `main`. Sweep it for the leads of the design standard.
   For each, the burden with a walked change, or that the arrangement is right.
4. **A page says what the code does** (`AGENTS.md:79`): `SKILL.md` steps 4, 6 and 7 and the script's own header and
   comments against the code's actual behaviour.
5. Sketch, in at most a page, the cleanest arrangement you would target, the units and what each owns, and what of
   the present arrangement it keeps unchanged.
6. The coordinator's leads L15–L22, and L9.

Write your return to `/tmp/entrust/agent-skills/run-f9457f71c265/iter1/review/helpers/return-design.md`.
