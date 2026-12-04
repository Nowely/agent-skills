# The review run protocol, the continuation of review on rnd at `7a7c9d9`, frozen before the reviewer starts (iteration 7, step 3 of plan 9)

Written before the run, as `plugins/entrust/plugin/skills/rnd/references/research.md` asks (record before the measured
runs). It follows iteration 5's protocol (`iter5/run/run.md`), changed for a timed continuation. One run: n = 1.
It measures the cost of an update: a continuation of the last whole record, timed, against the whole review's about
58 minutes of wall time (iteration 5, pause on a usage limit left out).

## Material

- The skill `plugins/entrust/plugin/skills/rnd/` at `7a7c9d927ccef7fc2f1d0b936052038d805bc79c` (the branch `claude/skill-review-mapping` head, `<H>`; it holds W8's carry-by-lines change), as an all-added change from the empty tree
  (`4b825dc642cb6eb9a060e54bf8d69288fbee4904`):
  `git diff 4b825dc642cb6eb9a060e54bf8d69288fbee4904 7a7c9d927ccef7fc2f1d0b936052038d805bc79c -- plugins/entrust/plugin/skills/rnd`.
- Frozen diff: `iter7/run/rnd-head.diff`, sha256 `bcb46c5c3f8a986d404bbcdb27ab47468276beefb0bef7dc2b7164c3991add65`;
  1058 lines, 5 files, 1028 added lines that are not file headers (1033 lines beginning `+`, headers included).
  (Iteration 5's diff, at 9d2c878: 1045 lines, 5 files, 893 added; sha256 `571baa96…`.)
- The repository: a detached worktree `/tmp/entrust/agent-skills/run-f9457f71c265/wt-head` at `<H>`, outside the repository, sparse
  (`/*` and `!/plugins/entrust/research/2026-11-30-skill-review/`, as `wt-9d2c878`): that folder is off the disk, not out of git.
- The previous record, copied to `/tmp/entrust/agent-skills/run-f9457f71c265/iter7/review/previous/` (the reviewer scaffolds; nothing is scaffolded here):
  - `review.json`, sha256 `50771964da61e6ef1dfe373e1f4472156eec54f52bd916df4f9a606885b293b4` (82 blocks; v3 on rnd at 9d2c878);
  - `review.diff`, sha256 `571baa964b6a39ba3d4831f64b805a350fb1092198391b8439209a2e8132922c` (the digest `review.json` names for its diff);
  - `decisions-0df2d5ad9b.json`, the owner's export, sha256 `b45c64f80633f345fbc336b44596dae58d42cd10352f151d98554b38835f0b29`;
    its `record_sha256` equals the copied `review.json`'s sha256 (checked).
- `<out>` = `/tmp/entrust/agent-skills/run-f9457f71c265/iter7/review/`.
- Proof that the setup works, made by the setup worker in a `mktemp -d` folder with the `v4-plugin` review: `report.mjs scaffold`
  from the frozen diff exit 0 (58 blocks over 5 files); `carry` from the previous record exit 0: 37 kept blocks carried
  unchanged, 32 blocks to judge again, 11 new or changed (80 in all, of the previous 82), 252 meanings came with their
  blocks, 0 of 6 routes carried; one block (B15, the previous B14.4) not carried since a line it cites was read anew.

## The review skill

- Review v4: the branch `claude/skill-review-mapping` at `<H>`, `git archive 7a7c9d927ccef7fc2f1d0b936052038d805bc79c plugins/entrust/plugin` extracted to
  `iter7/v4-plugin/`; its `skills/review/` equals the worktree's (`diff -r`, exit 0).
- `<skill-dir>` is `/tmp/entrust/agent-skills/run-f9457f71c265/iter7/v4-plugin/plugins/entrust/plugin/skills/review/`.

## The task files

`iter5/run/task/`'s, each quotation rechecked at `<H>` with `git show <H>:<path>` (52 quotations: 17 and 35).

- `iter7/run/task/task.md`, 17 quotations, all unchanged; sha256 `1d9f44c825c70fb9a79c08648ea57e7b3c0c75d7b6d663c76523d4171fe3dc55`.
- `iter7/run/task/discussion.md`, 35 quotations; sha256 `8e08a330ee6ed5e4af4e67802dec8c0b700650dfebba3e763d4f6cbf9b84dc30`.
- `iter7/run/task/change-1-plan.md` and `change-1-word.md`, copies of `iter5/loop/rnd-change-plan.md` and `owner-word.md`;
  sha256 `85f9acdc7b3c0a7ba3a9825239207ef5383a9af4bc5b21ef46a7b0c1168d2802` and `a30d015cd7d4732b330d1d40e8971ce9d3e8a929919de12ebb98c34c46f9d602`.
- `iter7/run/task/change-2.md`, plan 8's step for rnd and the owner's items 39-41 as published at 7a7c9d9;
  sha256 `3edeb93853d4534ef3d6b8515acdfd73f199fcb0d9d9df430cc2e596893f3e28`.
  Added by the coordinator before the reviewer started: review's skill.md says that after an rnd Change the task
  includes the user's messages and plan that run saved.
  - Words stand, lines moved (root `DECISIONS.md`, renumbered by a merge; new lines): D2 heading 22→37 and its "Stands at" 26→41;
    D3 heading 34→49 and "Stands at" 38→53; D4 heading 45→60 and "Stands at" 49-50→64-65.
  - Words changed, replaced by the words at `<H>`: `plugins/entrust/DECISIONS.md:90-91` (D7's "Stands at") and `:117-118` (D9's):
    "Research runs (rnd)" is now "Research runs"; `plugins/entrust/AGENTS.md:8`: the rule "Research runs (`rnd`)" is now
    "Research runs" and its text is longer (a run of `rnd` or any research under `orchestrate`; written in the run's temporary directory,
    moved in after the privacy read; commits where the owner allows; the run's row in `research/README.md`).
  - Gone: none. Lines of `plugins/entrust/DECISIONS.md` and `AGENTS.md:15` are unchanged at their lines.

## The plan

`iter7/run/u-plan.md`, from `iter5/run/u1-plan.md`; sha256 `68a07fd1d5ec8942abf20bb590a54d175220510742187e9e8e067e62521c8889`.

## Review's seven choices, as taken

| Choice | Taken |
|---|---|
| Mode | one reviewer, no helpers |
| Where | a subagent this session conducts |
| Checking agents | a critic and a verifier, on the saved draft's printout, no independent target (the base and the requirements stand) |
| Result | a continuation of `<out>/previous/review.json`, with the owner's export `<out>/previous/decisions-0df2d5ad9b.json`, whose answers become requirements |
| Full record | staged self-review |
| Agents | critic Fable, verifier Sonnet, started by the conducting session; effort not passed |
| Scope and limits | read the worktree; run `report.mjs` commands, read-only git, rnd's `scripts/check.mjs` and the suites that read rnd in the worktree, writing only under `<out>` or a `mktemp -d` directory; change no repository file; post nothing; `<out>` = `/tmp/entrust/agent-skills/run-f9457f71c265/iter7/review/`; the record's language Russian |

The reviewer's brief is the skill's path, the plan, the task files and `<out>`: no direction, expected finding or schema.

## Metrics, raw, per agent turn

Into `metrics.md`: id, role, model, tokens, duration and tool uses for each of the reviewer's turns, the critic and the
verifier, each marked raw; a continued agent's figures are per turn; a derived total.
Wall time: from the reviewer's start to its final `render`; a pause on a usage limit is left out and stated, with its start and end.

## The two refutations (plan 9, step 3)

1. Wall time above 30 minutes.
2. A fact that rnd's Change retired gets no fate in the record. The dispositions reader checks against the key below.

### Key for the dispositions reader: the facts rnd's Change retired

Source: `iter5/loop/dispositions.txt` (the rnd Change's dispositions; 6 `retired` lines of 63). `iter6/w/dispositions-rnd-3.txt`
(and `dispositions-rnd.txt`) holds no `retired` line: its three `moved` lines narrow or keep facts, retire none. Line numbers are those of 9d2c878's `<base>` rows and have moved; the fact, not the line, is the key. The owner's word for each: `messages.md` items 36 to 38.

| # | Old line | Retired fact | Answers |
|---|---|---|---|
| 1 | SKILL.md:21, the Research row | the value "changes no file", now "changes no file of the skill" | review Q5; item 37, «Не меняет файлов навыка (Рекомендую)» |
| 2 | SKILL.md:60, the evaluator's row | the value `ordinary` of its model, now `strongest` | review Q7; item 37, «По моим словам (Рекомендую)» |
| 3 | SKILL.md:63, the privacy reader's row | the value `strongest` of its model, now `ordinary` | review Q7; item 37, as 2 |
| 4 | SKILL.md:120, step 6 | the clause "a synthetic actor's output is not the owner's authorization" (one of step 6's two sentences on an exported answer bundle and a synthetic actor) | review Q2, `link`; item 36, the owner's answer "by your recommendations" |
| 5 | SKILL.md:122, step 7 | step 7's parenthesis that the dispositions reader also gets the verified source record and the exported answers when used | review Q2, `link`; item 36 |
| 6 | references/reflection.md:138, a retro's item 4 | the value: the two marks a retro reports, now three with `unknown` | review Q11, `three`; item 36 |

## After the run

The page goes to the owner. The dispositions reader checks the record against the key; the record writer notes the figures.

## Run log

- Before the start, the coordinator added three task files (the two rnd Changes' saved plans and the owner's words), as review's skill.md asks after an rnd Change; u-plan.md and this protocol name them with digests.
- U7 (reviewer, Fable) launched 2026-12-04T15:06:04Z on iter7/run/u-plan.md (review at 7a7c9d9, rnd at 7a7c9d9, continuation of v3 50771964).
- U7 turn 1 returned waiting: draft saved, check exit 0 (1 warning answered in coverage), 87 blocks (37 carried unread), 51 requirements, 21 findings, 0 questions; all six retired facts have a fate in skillComparison (4 changed, 2 lost, confirmed by item 39). Outside the plan: previous/comparisons.json copied (sha256 matched). C7 (Fable) and V7c (Sonnet) started 2026-12-04T15:22:10Z on helpers/brief-{critic,verifier}.md, written by the reviewer.
- 15:29:23Z V7c back: 34 confirmed, 8 refuted or partly, 5 not checkable; waiting for C7.
- 15:30:08Z C7 back; U7 continued (turn 2) to reconcile, check, render and write the response.
- 15:34:19Z U7 turn 2 returned done: check exit 0 (1 warning answered in coverage), render done; review.json sha256 e46491e4…; 88 blocks (37 carried unread), 50 requirements, 22 findings (6 new, 16 carried, 4 closed), 2 questions, 4 ideas, 4 tradeoffs, 12 challenges (10 accepted, 2 own rejected), 6 routes, 548 obligation rows (521 preserved, 24 changed, 3 lost). Run closed.
- Totals: wall 15:06:04Z → 15:34:19Z = 28 min 15 s, no pause; 4 agent turns (U7 ×2, C7, V7c); 976,132 tokens, 2,167 s (36.1 agent-min). Against v3: wall about 58 min, 2,252,026 tokens (a lower bound) — 49% of the wall time, at most 43% of the tokens.
- Refutation 1 (wall above 30 min): not refuted, 28 min 15 s. Refutation 2 (a retired fact with no fate): not refuted, all six have a row in the fates table (4 changed, 2 lost).
