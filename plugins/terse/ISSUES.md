# Defects found in passing: terse

Out-of-scope defects found while working on terse. IDs are local to this file. Include the relevant file path and
symbol or section, note whether the behavior was observed or inferred from reading, and write an actionable
description. Remove an entry when its fix lands and enters `CHANGELOG.md`.

## E169. Ready status leaves the authority of proposals unclear

Inferred from `plugin/references/run.md` under the upstream contract instructions and `evals/pages.test.mjs` in the contract check. The wording and check single out draft and gaps. A ready contract can still contain proposals. Clarify that unconfirmed proposals, assumptions and choices remain optional at every status. Keep verified facts distinct from owner decisions. Update the check together with the reference and protect an explicitly approved restriction. No incorrect delivery was measured here.
