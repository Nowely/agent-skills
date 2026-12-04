# Writer, iteration 6 (role: writer; plan 8 step 1, approved by the owner, item 40)

Repository: /home/user/agent-skills, branch `claude/skill-review-mapping`. Rules: /home/user/agent-skills/AGENTS.md
and plugins/entrust/AGENTS.md; for skill text, entrust:rnd's [writing reference](plugins/entrust/plugin/skills/rnd/references/writing.md)
("what earns a line"). Plan: /tmp/entrust/agent-skills/run-f9457f71c265/iter6/plan-8.md. Tests' returns:
/tmp/entrust/agent-skills/run-f9457f71c265/iter6/t1/return.md, /tmp/entrust/agent-skills/run-f9457f71c265/iter6/t2/return.md.

Make these edits, each with the smallest text that does it, and tests where a script changes:

1. The cut of meanings, checkable (T1: the rule decides 81 of 111 disputed units; the record followed it in 2 of 15
   places, so the gap is applying it, not its text). In review's record check (the command that checks a record's
   meanings and witnesses; `report-data.md` around lines 343-376 names it), add two warnings, no new rule text:
   - a table row: the meanings witnessing one `|` row line number fewer than its non-empty cells after the first;
   - a frontmatter value: more than one meaning witnesses the lines of one frontmatter key.
   Cases in review's suite: each warning fires on T1's examples (A's B5.9 … B5.23 shape; B1.2–B1.4 shape) and stays
   quiet on a row cut per cell and on one meaning per frontmatter value. Say in `report-data.md`, in one sentence where
   it lists what `check` cannot see, which two cuts it now warns on.
2. A direction over the meanings (T2: one reader of the 351 meanings alone, blind to the review's 20 findings,
   returned 20; 8 share no place with any of the review's, and by issue at most two repeat one; 11 of the review's 20
   sit in a script with no meanings). In `review/references/agents.md`, a direction helper for an agent skill that
   reads the record's meaning list after the map (blocks' path, unit, kind, does, serves and meanings; requirements;
   routes) and the witnessed lines, and returns: the same fact in two places, meanings that contradict, a meaning no
   requirement or route needs, a meaning too vague to act on or resting on an undefined term, and words per meaning
   by section with the outliers. T2's brief, /tmp/entrust/agent-skills/run-f9457f71c265/iter6/t2/brief.md, is the
   tried shape. Add it to a skill review's multi roster with edit 3; its brief gets no other direction's return.
3. A skill review's default Mode is `multi` after the map (owner's item 8): in `review/SKILL.md` (Plan, "Mode") and
   `review/references/skill.md` ("Map before direction helpers"), the default for an agent skill reviewed whole is the
   coordinator with direction helpers, after the draft map; code review keeps one reviewer as its default.
4. rnd, the ritual of item 39 (`rnd/references/reflection.md`, "What a mark makes you do", and wherever rnd puts a
   reflection's mark to the user): a mark on a matter the user already decided by an attributable decision is not put
   to the user again; it stays in the record and the report names the file. Put to the user only a mark that brings a
   fact the user did not have when deciding, with what it could change.
   The rule conflict behind it (T2, finding 2): `rnd/references/writing.md:9` lets a reader's finding remove a line,
   while `rnd/SKILL.md:40` and the gate (step 6) let a fact go only as Facts allows, so removals go back to the user on
   every Change. Make writing.md agree with Facts (a finding removes a line only as Facts allows); do not change who
   may retire a fact.
6. Record T2's other findings on rnd as one entry in `plugins/entrust/ISSUES.md` (out of scope here; for the real-use
   PR), pointing to `research/2026-11-30-skill-review/iter6/t2/return.md`.
5. review: answers the user gives in the chat are written as the page's export (the same file and format the page
   exports, validated against the record as an export is), so a continuation reads them as it reads an export; every
   question put to the user, on the page or in the chat, carries variants and a recommendation. Edit where
   `review/SKILL.md` gives the owner the page (around line 100) and the export section of `report-data.md`.

Then: CHANGELOG bullets under `## Unreleased`; run `node scripts/skills.test.mjs`, review's and rnd's suites in
`plugins/entrust/evals/` (and `node evals/run-all.mjs --skip-conformance` from `plugins/entrust/`); rnd's gate:
`node plugins/entrust/plugin/skills/rnd/scripts/check.mjs <dir> --installed plugins/entrust/plugin --against 3ddfd84`
for each changed skill dir, and list every line it reports. Commit nothing. Return: per edit, files and lines changed,
tests added (red before, green after), suite results, the gate's output, and anything you chose not to do and why.
