# Checking a reader's handoff

The [strong reader](../../plugin/skills/orchestrate/references/roles.md) returns what it found, the commands it ran, and their counts. It distinguishes a negative result from an input it could not reach. To check how command evidence is retained, run `node evals/orchestrate.test.mjs` from `plugins/entrust/`. The case named “the capture recipe works with only the orchestration skill installed” runs a failing command and checks its status and that its log exists.

A captured exit status can establish whether the command passed. The coordinator still needs to read the cited source to decide whether it answers the question it assigned.
