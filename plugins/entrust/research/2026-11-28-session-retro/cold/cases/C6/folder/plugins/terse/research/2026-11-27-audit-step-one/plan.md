# Plan

Shown to the owner on 2026-11-27 and approved in the owner's second message ([messages.md](messages.md)).

## The work

One sentence of `audit`'s step 1, `plugins/terse/plugin/skills/audit/SKILL.md:24`, "Settle five things with the
user in one exchange, not six:", reworded to say what it asks, the five settings in one message, without the "six"
that the owner read as a sixth setting the list does not have. A line for it in `plugins/terse/CHANGELOG.md` under
Unreleased. Nothing else on the page changes.

## Agents

None: the session makes the edit.

## Checks

After the edit, `node plugins/terse/evals/pages.test.mjs` and `node scripts/skills.test.mjs`.
