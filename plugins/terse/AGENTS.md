# terse — plugin instructions

Read alongside the root [`AGENTS.md`](../../AGENTS.md).

## Rules

- **Frozen blocks:** `plugin/references/writing-rules.md` and `plugin/references/curse-of-knowledge.md` carry the SHA-256 digest of their own text. After editing or moving either file, update its SHA line and measurement note together — never the text alone.
- **Shared references:** Keep definitions shared by multiple terse skills in one place under `plugin/references/` and link them from each skill page instead of restating them. Every skill that creates a run directory links `plugin/references/run.md` as the sole owner of the run recipe and lifecycle.

## Checks

Run after editing any page or script under `plugins/terse/`:

```bash
node plugins/terse/evals/pages.test.mjs
node plugins/terse/evals/content.selftest.mjs
node plugins/terse/plugin/skills/rewrite/scripts/selftest.mjs
node scripts/skills.test.mjs
```
