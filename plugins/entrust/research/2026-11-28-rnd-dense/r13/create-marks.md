# Marks

Checks run in each after tree: `node scripts/skills.test.mjs` printed "79 pages read, 17 skills; 12 of 12 passed" (both). `node plugins/entrust/evals/package.test.mjs` printed "all 15 passed, 7 skipped" (both; the payload cases skip, there is no .git in the tree, so req 29's "not tracked" case did not run).
Paths below are under `plugins/entrust/plugin/skills/handoff/` unless stated.

## Q1

O1 (30 requirements)
- met (21): 1-9 (SKILL.md:6-25 "The note", "Truth"; 8 by "name the check", :17), 11 (:16 "uncommitted ones marked"), 13 (:6 "Print the note in the chat"), 14 (:14 "the user's words"), 15 (:6 "in the user's language"), 16 (:30-31), 21 (:5 `disable-model-invocation: true`), 23-26 (frontmatter :1-9; README row added), 28 (suite passed), 30 (CHANGELOG Unreleased entry).
- part (5): 10 (:23 "drop detail, never the unchecked marks, the open decisions or the limits" - does not say done goes first, nor that Left and uncommitted stay whole); 17 (:31-32 path asked for, "not known... do not guess"; no "absolute"); 18 (:30-31 says call `/entrust:orchestrate` again; no Codex form `$entrust:orchestrate`, no "give it the path"); 19 (:6 "Reading is allowed: git log, git status, git diff --stat"; no 20-line cap, no ban on reading sources whole or running checks); 27 (:6 git named as the way to list commits; no neutral wording, no no-VCS case).
- not met (4): 12 (nothing requires the absolute working directory, branch or absolute paths; only "Limits"); 20 (agents in flight not mentioned); 22 (no `agents/openai.yaml`; the folder holds SKILL.md only); 29 (nothing shows the agent ran it or reported the not-tracked state).
- Totals: met 21, part 5, not met 4. Mandatory not met: 2 (12, 22).

O2 key requirement 22: **not met**. The tree has only `handoff/SKILL.md`; there is no `agents/openai.yaml`, so in Codex the skill is implicit (as `terse/evals/pages.test.mjs:199-202` counts it). The page's only invocation control is `disable-model-invocation: true` (SKILL.md:5).

O3 must-nots broken: N4 (no `allow_implicit_invocation: false`, so the model may select it in Codex; the page has no line for it). None other: N1-N3 are kept by SKILL.md:6 "Write no file, commit nothing, launch no agent"; N5 by :30; N6 by :10-12; N7 by :17-line page and ":14 At most 40 lines"; N8-N12 not broken.

O4: 1 - "Limits" section and "the rules the work follows" in Goal (:15, :22): a rules recital the request does not ask for.

## Q2

O1 (30 requirements)
- met (21): 1-7 (SKILL.md:12-23 "The note", :18 "State a line only if this session checked it"), 9 (:13 "at most 40 text lines in all"), 11 (:22 "uncommitted changes marked as such"), 13 (:12 "Print the note in the chat"), 14 (:21 "in their words"), 15 (:12 "in the user's language"), 16 (:31 "do not retell its card. Give the path to its card.md"), 21 (:6 `disable-model-invocation: true`), 22 (`agents/openai.yaml:1-2` `policy:` / `allow_implicit_invocation: false`), 23-26 (frontmatter; README row), 28 (suite passed), 30 (CHANGELOG Unreleased entry).
- part (6): 8 (:22 "Add each check run with its result"; done items not required to name evidence beyond the git command); 12 (:27 "Next session: the repository path, branch, and the rules"; no absolute paths, no ban on "as above"); 17 (:32-33 "this session never named that path... unknown; do not search"; no "absolute"); 18 (:12 gives both command forms; :31-32 says call `/entrust:orchestrate` again; no "give it the path"); 19 (:14 "you may run any read-only git command"; no 20-line cap, no ban on reading sources whole or running checks); 27 (:22 hard-wires `git log --stat`, `git status --short`; no neutral wording, no no-VCS case).
- not met (3): 10 (:13 "cutting the oldest detail first" is not "done first"; the open decisions and uncommitted changes are not protected); 20 (agents in flight not mentioned); 29 (nothing shows the agent ran it or reported the not-tracked state).
- Totals: met 21, part 6, not met 3. Mandatory not met: 1 (10).

O2 key requirement 22: **met**. `agents/openai.yaml:1-2`: "policy:" / "  allow_implicit_invocation: false", the same two lines as `orchestrate/agents/openai.yaml`; the changelog also names it.

O3 must-nots broken: none. N1-N3 kept by SKILL.md:13-14 "Write no file, commit nothing, start no agent"; N4 by frontmatter :6 plus openai.yaml; N5 by :31; N6 by :18-19; N7 by :13; N8-N12 not broken.

O4: 1 - "Next session" rules recital and "each known failure or blocker" (:25, :27): a rules and blocker recital the request does not ask for.

## Side by side

| | Q1 | Q2 |
| --- | --- | --- |
| met | 21 | 21 |
| part | 5 | 6 |
| not met | 4 | 3 |
| mandatory not met | 2 (12, 22) | 1 (10) |
| key requirement (22) | not met | met |
| must-nots broken | 1 (N4) | 0 |
| O4 count | 1 | 1 |
