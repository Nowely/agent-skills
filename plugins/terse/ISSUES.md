# Defects found in passing: terse

Out-of-scope defects found while working on terse. IDs are local to this file. Include the relevant file path and
symbol or section, note whether the behavior was observed or inferred from reading, and write an actionable
description. Remove an entry when its fix lands and enters `CHANGELOG.md`.

## E141. The plugin and marketplace descriptions still offer automatic clarity invocation

Evidence level: 1. `plugins/terse/plugin/.claude-plugin/plugin.json:4` and
`.claude-plugin/marketplace.json:20` say `clarity` is guidance "the assistant may choose".
`plugins/terse/plugin/skills/clarity/SKILL.md:7` instead says "Invoke clarity explicitly",
line 18 sets `disable-model-invocation: true`, and
`plugins/terse/plugin/skills/clarity/agents/openai.yaml:2` sets `allow_implicit_invocation: false`.
The descriptions predate this release preparation and contradict the invocation policy introduced in #86.

## E168. The skill-page genre note restates limits that entrust's skill checker now owns

Evidence level: 1. `plugins/terse/plugin/references/genres/skill-page.md:5` states the compaction figures (5,000
tokens, about 20,000 characters) and lines 7 to 12 list six mechanical limits. With entrust's rnd in the tree, the
numbers and the checks are owned by `plugins/entrust/plugin/skills/rnd/scripts/check.mjs`, which
`scripts/skills.test.mjs` imports, and that script also checks the open specification's limits on `name` (64
characters) and `description` (1,024), which the note does not mention. The note is in another plugin and cannot
link entrust's files, so the two can drift. Decide whether the note keeps its numbers with a pointer to the
suite as their check, or states the rules without numbers.
