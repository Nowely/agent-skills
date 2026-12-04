# The review run protocol, review v3 on rnd at `9d2c878`, frozen before the reviewer starts (2026-12-03)

Written before the run, as `plugins/entrust/plugin/skills/rnd/references/research.md` asks (record before the measured
runs). It follows `v0/run.md` as amended for v1, with the changes the design's part 3 lists. One run of one review
version: n = 1. The measure of v1 against v0 (M1 to M5) is not run, because the material differs; in its place the
record's counts and the determinism pass.

## Material

- The skill `plugins/entrust/plugin/skills/rnd/` at `9d2c878b6e0a350cb9815a30c8cad26e2922cb44`, as an all-added change
  from the empty tree (`4b825dc642cb6eb9a060e54bf8d69288fbee4904`):
  `git diff 4b825dc642cb6eb9a060e54bf8d69288fbee4904 9d2c878b6e0a350cb9815a30c8cad26e2922cb44 -- plugins/entrust/plugin/skills/rnd`.
- Frozen diff: `iter5/run/rnd-9d2c878.diff`, sha256 `571baa964b6a39ba3d4831f64b805a350fb1092198391b8439209a2e8132922c`;
  1045 lines, 5 files, 893 added lines that are not file headers (1020 lines beginning `+`, headers included).
  The record's `review.json` carries this digest.
- Lines each page must cover with meanings, by the diff: `SKILL.md` 108, `references/reflection.md` 110,
  `references/research.md` 118, `references/writing.md` 31; `scripts/check.mjs` is a script.
- The repository: a detached worktree `/tmp/entrust/agent-skills/run-f9457f71c265/wt-9d2c878` at `9d2c878`, outside the
  repository, sparse: without `plugins/entrust/research/2026-11-30-skill-review/` (the research folder of this work).
  The sparse tree keeps that folder off the disk, not out of git: `ground` reads at the commit through git and counts
  the same places on the sparse and on a whole checkout.
- Proof that the sparse tree works, made by the setup worker before the freeze, on a record scaffolded from the diff
  in a `mktemp -d` folder with the archived review v3 skill:
  `report.mjs scaffold` exit 0 (58 blocks over 5 files); `ground` and `check` on the bare scaffold exit 1 with the
  same nine "missing" faults on the sparse and on a whole checkout; with the nine fields filled and every block `keep`,
  `ground` exit 0 and `check` exit 0 on both, with the same ground counts (25 places found in the changed code, 2000
  citations listed and 11742 more, 39 past the end of a file); `node scripts/skills.test.mjs` exit 0 (12 of 12);
  `node plugins/entrust/evals/skill-check.test.mjs` exit 0 (24 passed). Nothing refused the sparse tree.

## The review skill

- Review v3: the branch `claude/skill-review-mapping` at commit `10eab2f6e7f73e43f500d7b215fff4da40660df5`, the commit
  the verifier passed (`iter5/v5/ledger.md`, addendum 2), and no later one.
- `iter5/v3-plugin/` is `git archive 10eab2f plugins/entrust/plugin` extracted; its `skills/review/` was compared with
  `git archive 10eab2f plugins/entrust/plugin/skills/review` and equals it file for file (`diff -r`, exit 0).
- `<skill-dir>` is `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/v3-plugin/plugins/entrust/plugin/skills/review/`.

## The task files

New, not `v0/task/` (it describes an older rnd). Verbatim quotations of what the repository publishes at `9d2c878`, each
with its file and lines, checked against `git show 9d2c878:<path>` (52 quotes, 0 differences). Nothing is quoted from
the run's own message record.

- `iter5/run/task/task.md`, 17 quotations: the owner's direction comment on PR 120; his words on selection and the
  small route; his decisions of 2026-11-28; the session retro's and the real use's words on what rnd is for; the
  requirements for rnd; the skill-creator requirements R1 and R2.
  sha256 `ee823b4d705fb4660dad6250813530f55f621b361c39acfcc16ead1fe9f97712`
- `iter5/run/task/discussion.md`, 35 quotations: the heading and "Stands at" of each decision of
  `plugins/entrust/DECISIONS.md` (D1 to D9, D11, D12, D15, D17) and of the root `DECISIONS.md` (D2, D3, D4) whose
  "Stands at" names rnd, and the `AGENTS.md` rules that name rnd (`AGENTS.md:15`, `plugins/entrust/AGENTS.md:7` and `:8`).
  sha256 `8e9217adcf206a74d6cde57cbeedf9de14e96dccb4669d7f067ced8b873eac6a`

## The plan

`iter5/run/u1-plan.md`, made from the design's `u1-plan-v3b.md` with the coordinator's section above "The plan" cut,
`<C3>` and `<D>` filled, and its opening sentence made self-contained (it named an earlier plan file).
sha256 `894ae57fc05b884a5bfa0cf8dd2b45eae4de3aef8e947bf20b99df10a6d4edbc`

## Review's seven choices, as taken

| Choice | Taken |
|---|---|
| Mode | multi: the reviewer coordinates, four direction helpers (behavior, necessity, design, tests) on its briefs |
| Where | a subagent this session conducts |
| Checking agents | a critic and a verifier, on the saved draft's printout, no independent target (the same deviation as v0: review offers all three or none) |
| Result | the full record and its page |
| Full record | staged self-review, no comparison reader |
| Agents | reviewer Fable; behavior, necessity, design helpers Opus; tests helper Sonnet; critic Fable; verifier Sonnet; all started by the conducting session; effort not passed |
| Scope and limits | read the worktree; run `report.mjs` commands, read-only git, rnd's `scripts/check.mjs` and the suites that read rnd (`node scripts/skills.test.mjs`, `node plugins/entrust/evals/skill-check.test.mjs`) in the worktree, writing only under `<out>` or a `mktemp -d` directory; change no repository file; post nothing; `<out>` = `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/review/`; the record's language Russian |

The reviewer's brief is the skill's path, the plan, the task files and `<out>`: no direction, expected finding or schema.
The helpers' briefs are the reviewer's, unedited. The conductor starts every agent.

## Metrics, raw, per agent turn

Into `metrics.md`, committed with the run: id, role, model, tokens, duration and tool uses for each of the reviewer's
turns, the four helpers, the critic and the verifier, each marked raw; a continued agent's figures are per turn (settled
in v0); a derived total and the wall time from the reviewer's start to the final `render`.

Of the record: blocks; meanings, by page; meanings per block; lines to cover and structural lines; lines witnessed by two
or more meanings; meanings that run past their block, as a share; `check`'s exit and warnings, each answered or named;
routes, steps, phases; steps with an actor; steps and links confirmed by a run; units and jobs of `check.mjs`; exits
answered by a link, and by a finding or question; findings, questions, ideas.

Outside the run's total, as rows of their own: the setup worker, the key worker, pass B, the judge.

Two counts can change the design and are read at the reflection: meanings per block near 1 (then a meaning is a block's
`does`, and finer blocks would do); more than a tenth of the meanings running past their block (then a flat list by file
fits better than nesting).

## The determinism rule

`determinism-rule-b.md`, complete, committed beside this file before the reviewer starts.
sha256 `a937b13928f4cc50b44ec028c51e203f4ce90383097d07ee23565750c3967ff0`.
Its key (the record's digest, pass A's two lists, the matching script, the judge's brief, the shuffle's seed and ten
pairs with a known mark) is committed before pass B starts, and pass B starts only after it.

## Answer clues

Readable to the run's agents: the earlier reviews of rnd in the repository's history (the research folders of iterations
1 and 2, iteration 4's obligations and its map's words for `check.mjs`'s exits) are in git though not on the sparse disk;
`plugins/entrust/ISSUES.md` holds rnd's known defects. After the run a worker lists, from the transcripts of the reviewer,
the helpers, the critic and the verifier, every read under `plugins/entrust/research/`, by agent and file; the list goes
into this protocol and into `result.md`.

## After the run

The page goes to the owner. While he reads: the key, pass B, then the judge, then `result.md`.

## The key's readings of the rule, recorded before pass B (2026-12-04)

The key worker (Sonnet) wrote `iter5/determinism/key/` from the final record (`review.json` sha256 `50771964…`) and
tested `match.mjs` on a synthetic pass B and on the fixture; no real pass B existed. Where the rule's words left a
mechanical choice open, it chose as below; the coordinator accepts each before pass B starts. None moves a threshold or
changes what a count means.

- "Returned once": `fill` and `coverage` count rounds; the second run counts what still fails; a third run refuses.
- "Seeded places": candidates keep their listed order; each repeat and each known pair is inserted at a seeded
  position; the draw order is in `seed.txt` (seed 20261204).
- A candidate's mark is its first item's; the repeated item is read only for disagreement.
- "Within 0.03 … the stricter row applies": a number within 0.03 of a threshold, above or below, is read as below it,
  so the row with less agreement applies. Reason: the rule's intent is not to credit a result that one judgement
  could move across the line.
- Exits: a code a link names with no line found keeps `line: null`; B's exits with a non-integer code or a line outside
  the file are returned in `fill`'s message once and then dropped.
- `fileOfStep` is repeated (three lines; review v3 does not export it); `exitsOf`, `structuralLine`, `placeOf` and
  `compact` are imported from review v3.
- The message for a bad address is the key worker's wording (the rule gives none); the uncovered-lines message is
  `check`'s, word for word.
- Pass A: `SKILL.md` 119 meanings; `check.mjs` 11 jobs and 5 exits, all 5 answered by links with `exit`.
- Exposure: of seven agents, four ran commands under `plugins/entrust/research/` (none under
  `2026-11-30-skill-review/`, which is not on the worktree's disk); text quoted in `ISSUES.md` and a test file reached
  several agents; `exposure.md` lists it.
- The key is committed as written. Its `SHA256SUMS` names the rule by its run-directory path (`../../design/`); in
  this folder the rule is `iter5/run/determinism-rule-b.md`, with the same digest (`a937b139…`). The seven other
  digests check here. `exposure.md` lost only the agent ids the privacy reader marked private.

## Determinism measurement, done (2026-12-04)

Pass B (Opus, blind) listed 157 meanings of `SKILL.md`, 11 jobs and 5 exits of `check.mjs`; round 1 of `fill` and
`coverage` found no bad address and no uncovered line, so nothing was returned to it. `items`: 483 (430 candidates,
43 repeats, 10 known pairs). The judge (Opus, one pass) marked all 483. `count`: **row 2**, the same meanings cut
differently ([result.md](../determinism/result.md)): lenient A→B 0.992, B→A 1.000; strict A→B 0.689 (within 0.03 of
0.70, read as below), B→A 0.522; |A| 119, |B| 157; repeats disagreeing 0 of 43; known pairs missed 0 of 10. Exits:
5 of 5 in both. By the rule, iteration 6 first tightens what one meaning is in `report-data.md`, from the `part`
pairs, and fates are matched by witness lines with containment, never one to one. A second blind reader is the
owner's word. `work/items-map.private.json` is private only from the judge.

## v3 run log

- U5 launched 2026-12-03T22:38Z on iter5/run/u1-plan.md (v3 = 10eab2f, rnd at 9d2c878).
- U5 turn 1 waiting 22:57Z: 82 blocks, 351 meanings, 5 routes with actors, phases and exit links; witness exit 0 (505 quotes); check exit 0, 2 warnings. Defect found by the run: check refuses multi-line witness quotes that witness wrote when the first line holds an apostrophe or backtick (52); the reviewer split them into one-line witnesses. H1–H4 start.
- 23:14Z design helper back (Opus, 332,167 tokens, 938.9 s); all four helper returns in; U5 continued (turn 2).
- 23:26Z U5 turn 2 returned waiting: draft saved, check exit 0 with 1 warning (13 of 25 script places on no route, stated in coverage), printout 1,147 lines, 6 routes; 17 findings, 9 questions, 1 idea; C1v3 and V1v3 start.
- 23:27Z C1v3 (Fable) and V1v3 (Sonnet) started on draft.txt (84dc83d2); briefs helpers/brief-{critic,verifier}.md, written by the conductor from review agents.md (the common frame plus the skill brief verbatim).
- The checking agents stopped on a usage limit before returning and were continued after it, not restarted.
- 03:15Z V1v3 and C1v3 back (both returns written); U5 continued (turn 3) to reconcile and render.
- 03:18Z U5 turn 3 returned done: check exit 0 (1 warning: 13 call sites in the Claude adapter, outside the diff, on no route; stated in coverage), render exit 0; review.json sha256 50771964…; 82 blocks, 351 meanings, 6 routes, 20 findings, 11 questions, 2 ideas, 2 accepted tradeoffs, 12 challenges (10 accepted, 1 to the owner, 1 rejected). Run closed.
- v3 totals: wall about 58 min without the pause on the usage limit; 9 agent turns with figures (U5 ×3, H1–H4, C1, V1); 2,252,026 tokens and 91.9 agent-minutes, a lower bound: the critic's and verifier's turns stopped by the limit reported no figures.
- 03:19Z page sent to the owner (scratchpad copy of iter5/review/review.html); key worker K6 (Sonnet) started on briefs/key.md with the final record 50771964.
- 03:30Z key privacy-read (agent ids taken out of exposure.md), committed 798b4c9 and pushed; pass B (Opus) started on its folder alone. Limit to report: a host subagent also gets the project AGENTS.md and the skill list in its context; neither holds rnd's text.
- 03:38Z pass B back: 157 meanings of SKILL.md, 11 jobs, 5 exits; fill round 1: 157 of 157 valid; coverage round 1: 0 of 108 uncovered (nothing returned to pass B). items: 483 (430 candidates: 309 SKILL.md, 121 jobs; 43 repeats; 10 known). Judge (Opus) started on items.md and judge.md only.
- 03:43Z judge back (483 marked: same 93, part 101, different 289). count: row 2 (lenient A→B 0.992, B→A 1.000; strict A→B 0.689, within 0.03 of 0.70, B→A 0.522; |A| 119, |B| 157); repeats disagreeing 0/43, known missed 0/10; exits 5 of 5 in both; jobs lenient 1.000 / 0.818, strict 0. Second blind reader: the owner's word (row 2).
- 03:46Z result privacy-read (nothing private), committed 21a4593 and pushed. Waiting: the owner's answers on the page; the owner's word on a second blind reader.
