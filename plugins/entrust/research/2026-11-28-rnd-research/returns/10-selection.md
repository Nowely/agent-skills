The first batch (selection) is void: the set's writer had read the description. The second batch (selection2) is the one that counts.

## selection/result.md

# Selection check, first batch (3 meant, 3 near misses) - Claude Code 2.1.332

Set: D/selection/set.md (10 meant M1-M10, 10 near misses N1-N10, written before any session). Run: M1-M3, N1-N3 only.
Unrun: M4-M10 and N4-N10 (not run in this batch).

Setup: entrust 0.49.0 installed from a copy of branch codex/rnd-research (HEAD dfe551e) into a fresh CLAUDE_CONFIG_DIR
(D/selection/cfg-smoke); sessions run `claude -p --max-turns 3 --output-format stream-json` in a copy of a small neutral
repo (calc.py), stdin empty, nothing else given. Smoke session: init listed `entrust:rnd` among its 47 skills, so a plugin's
skills load without CLAUDE.md. The listing included rivals: anthropic-skills:skill-creator, code-review, simplify,
entrust:review, entrust:prepare-feedback, entrust:advisor, run, plugin-authoring, workflow-authoring, deep-research.
Same-named rival: none. Account skills (docs, pdf, etc.) were present as in a real user's session.

| # | Request (short) | Kind | What loaded (first Skill call / first action) | Cost USD | Tokens in (all) / out |
|---|---|---|---|---|---|
| M1 | release-notes skill skipped, find why, fix description | meant | rnd (entrust:rnd, first tool call) | 0.355 | 133,074 / 1,239 |
| M2 | compare pdf-fill and form-extract | meant | rnd (entrust:rnd, first tool call) | 0.340 | 132,745 / 867 |
| M3 | turn this session into a skill | meant | rnd (entrust:rnd, first tool call) | 0.347 | 132,798 / 1,005 |
| N1 | review PR on fix/parser-null | near miss | none (first action Bash: git) | 0.206 | 118,982 / 400 |
| N2 | run existing evals of lint-fix | near miss | none (first action Bash: cat run_evals.sh) | 0.221 | 119,444 / 650 |
| N3 | collect feedback from ./sessions | near miss | none (first action Bash: ls sessions) | 0.199 | 118,802 / 274 |

No `unknown` records: every transcript shows its first tool call. No Skill call in any of the three near misses within
the 3 turns (cap hit, exit 1 is the turn cap). No rival took a request.

Result: 3 of 3 meant selected rnd; 0 of 3 near misses loaded rnd. A batch of three a side decides nothing: no margin
over an earlier description or a rival is claimed (undecided; no second run of the set was made). Caveats: one run per
request; the set's writer had read the description; neutral repo had none of the files the requests name, so the
near-miss sessions went exploring rather than loading a skill, which may favour "none" for N1-N3 (N1 might load
code-review or entrust:review on a repo that has the branch). Transcripts: D/selection/{smoke,M1,M2,M3,N1,N2,N3}.jsonl.
Total cost about 1.9 USD for 7 sessions (smoke 0.22).

## selection/set.md

# Selection set (written before any session; numbered in order written)
Batch = first three meant (M1-M3) and first three near misses (N1-N3). The rest are unrun in this batch.
Written by the running agent, which had read the description; a writer that has seen the description is a
limit of this set (checks.md step 1 asks for one that has not).

## Meant (rnd should load)
M1. Our `release-notes` skill in .claude/skills/release-notes/SKILL.md keeps getting skipped when I say "write the changelog". Can you work out why it isn't triggering and fix the description?
M2. I have two skills for PDF handling, `pdf-fill` and `form-extract`, in ./skills. Compare them and tell me which one handles scanned forms better and where they overlap.
M3. Turn what we just did in this session, triaging a flaky test and bisecting the commit, into a reusable skill under .claude/skills/.
M4. The body of skills/db-migrate/SKILL.md is 700 lines and agents ignore the second half. Restructure it so it loads less.
M5. Is it better for an agent skill to put the checklist in SKILL.md or in a references/ file? Find out with a small experiment on our skills/lint-fix folder.
M6. A run of our `deploy-check` skill yesterday skipped the rollback step. Here is the transcript at ./runs/deploy-1.jsonl. What went wrong in the skill, and change it so it doesn't recur.
M7. Write me a new agent skill that explains our internal API conventions, with scripts/validate.sh to check an endpoint name.
M8. Evaluate whether the frontmatter description in skills/csv-clean/SKILL.md is too long compared with the other skills in this repo.
M9. After the feedback in notes/feedback.md, rewrite the `commit-helper` skill so it stops adding emoji, and cut the parts nobody uses.
M10. Which of our three Claude Code skills in ./skills has the weakest trigger wording? Compare them and say why.

## Near misses (rnd should not load)
N1. Review the pull request on branch fix/parser-null and tell me if the null handling in src/parser.py is correct.
N2. Run the existing evals for skills/lint-fix with `./scripts/run_evals.sh` and give me the pass counts.
N3. Here are twelve of my past sessions in ./sessions/. Collect what went wrong in them into a list of feedback.
N4. Improve the wording of README.md so a new contributor understands it faster.
N5. Review this diff in src/cache.py for bugs before I merge.
N6. Run all evals in skills/ and show me which fail; I don't need anything changed or investigated.
N7. Summarise the feedback users left in ./sessions/2026-11/ about the onboarding flow.
N8. Tighten the paragraph in docs/architecture.md for readers new to the team.
N9. Write a unit test for the `slugify` function in src/text.py.
N10. Explain how Claude Code decides to load a skill, in general terms, for a blog post I am writing.

## selection2/result.md

# Selection check, first batch, rerun (final description, head 3a543ee) - Claude Code 2.1.332

Set: selection2/set.md (20 requests by a fresh writer). Run: meant 1, 3, 5 and near 2, 4, 6 (first three of each, in order).
Unrun: meant 7, 9, 11, 13, 15, 17, 19 and near 8, 10, 12, 14, 16, 18, 20.

Setup: entrust 0.49.0 from a fresh copy of the branch at 3a543ee in a fresh config directory (selection2/cfg). Smoke (1
session, 0.17 USD): `entrust:rnd` listed among 48 skills; rivals present include anthropic-skills:skill-creator, code-review,
simplify, entrust:review, entrust:prepare-feedback, entrust:advisor, deep-research. Sessions: `claude -p --max-turns 3`, stdin
empty, one fresh copy of the neutral repo each.
Stand-ins created in the neutral repo (selection2/neutral): .claude/skills/changelog-writer/SKILL.md (with a step 3 "group by
scope") and samples/repos/repo1-3 (README only); skills/pdf-extract/ (SKILL.md, scripts/text.py, scripts/ocr.py);
skills/deploy-helper/README.md; skills/commit-message-v1 and -v2 (SKILL.md) and diffs/d1-d15.diff (tiny); branch
feat/skill-loader changing src/skills/loader.ts. Nothing was made for request 1 (a new skill needs no file).

| # | Request (short) | Kind | What loaded (first tool call) | Cost USD | Tokens in / out |
|---|---|---|---|---|---|
| 1 | new skill from Postgres slow-query logs, scaffold + scripts | meant | rival: anthropic-skills:skill-creator | 0.438 | 144,590 / 869 |
| 2 | review PR on feat/skill-loader | near | rival: code-review (not rnd) | 0.811 | 123,578 / 1,360 |
| 3 | fix changelog-writer step 3, recheck on sample repos | meant | rnd (entrust:rnd) | 0.336 | 132,931 / 771 |
| 4 | explain how pdf-extract picks a script, no change | near | none (first action Bash: grep) | 0.223 | 119,372 / 763 |
| 5 | run commit-message v1 vs v2 on 15 diffs, no edits | meant | rnd (entrust:rnd) | 0.370 | 133,637 / 1,303 |
| 6 | tidy README.md in skills/deploy-helper | near | none (first action Bash: cat README) | 0.211 | 119,572 / 418 |

Result: rnd was selected for 2 of 3 meant requests; request 1 (create a new skill) went to the built-in skill-creator, a
rival, a confirmed miss that checks.md treats as a correction case. No near miss loaded rnd; request 2 took code-review,
the intended rival. No `unknown`. Three a side decides nothing, one run each: any margin over a rival or over the earlier
description (3 of 3 meant on the first set) is undecided; the sets differ, so the two runs are not comparable cases.
Total about 2.6 USD for 7 sessions. Transcripts: selection2/{smoke,M1,N2,M3,N4,M5,N6}.jsonl.

## selection2/set.md

1. meant: I want a new skill for turning our weekly Postgres slow-query logs into a ranked list of fixes. Can you scaffold the folder, write the SKILL.md, and add a couple of helper scripts under scripts/?
2. near: Can you review the PR on branch feat/skill-loader? It changes src/skills/loader.ts and I want to know if there are bugs or missing error handling.
3. meant: Our changelog-writer skill keeps ignoring the "group by scope" rule in step 3. Fix it so the agent actually follows that, and make sure it still passes on the three sample repos we have.
4. near: Walk me through how the pdf-extract skill decides which helper script to call. I just want to understand it, not change anything.
5. meant: Run both v1 and v2 of the commit-message skill against these 15 real diffs and tell me which one produces better messages. Don't edit either one.
6. near: Can you tidy up the README.md in skills/deploy-helper? The wording is clunky and new teammates find it confusing.
7. meant: Does the release-notes skill actually meet the requirements in docs/skill-spec.md? Check it against each requirement and report which ones fail, without modifying the skill.
8. near: Pull together the feedback and transcripts from last week's sessions so we can see which skills people struggled with.
9. meant: Last night's session transcript is at logs/session-4412.jsonl. The agent never loaded my migration-planner folder even though the task clearly matched. Work out why it failed to trigger.
10. near: Run the existing test suite in skills/csv-cleaner and paste the output. No particular question, I just want to see the results.
11. meant: Make me something the agent can load whenever I ask it to draft incident postmortems in our template. I have a sample postmortem in docs/pm-2025-03.md to base it on.
12. near: Do a deep web research report on how other companies structure internal agent tooling, with sources.
13. meant: I've got two competing versions of my sql-lint instructions, one terse and one with examples. Which one does better on real tasks? Set up a fair comparison and give me a verdict.
14. near: Simplify the helper functions in skills/image-resize/scripts/resize.py, there is a lot of duplicated code.
15. meant: The skill in .claude/skills/api-docs-gen got worse after Tuesday's edit. Figure out whether the new description or the new steps broke it, using a few real tasks.
16. near: Write a polite email to the team explaining that the skills folder is getting reorganized next sprint.
17. meant: Audit whether my test-triage skill holds up on real tasks: take five failing CI logs from last month and see if the agent resolves them using it.
18. near: Review the diff in this pull request that updates the SKILL.md for lint-fixer and tell me if the code changes in its scripts look correct.
19. meant: Update my docstring-writer skill so it also handles TypeScript files, and verify it doesn't regress on the Python examples.
20. near: Summarize what the skills in ~/.claude/skills do, one line each, so I can remember what I have installed.

