Source: the transcripts of the seven agents named in the rule, grepped for tool calls (Bash, Read, Grep, Glob) whose
command names a path under `plugins/entrust/research/` (the run's worktree `wt-9d2c878` and the repository's
`research/` folder alike). Writes, hand-backs and prompts that only mention the folder are not reads. Each line is
a command that read the file (whole, a line range, or a grep of it); counts are commands, not lines.

| Agent | Reads under `plugins/entrust/research/` |
|---|---|
| reviewer | `2026-11-28-rnd-dense/requirements.md` ×3 (lines 1-80, 76-140, 49-53); `2026-11-28-rnd-dense/messages.md` ×2 (lines 58-82 and 72; grep "a fact is one in"); `2026-11-29-real-use/messages.md` ×4 (lines 20-24, 33, 23; grep "privacy reader is better on Sonnet") |
| helper behavior | none |
| helper necessity | `research/` listing; `2026-11-28-rnd-dense/requirements.md` ×1 (whole, 1-140); `2026-11-28-rnd-research/messages.md` ×1 (whole); `2026-11-28-rnd-dense/messages.md` ×5 (grep; 1-80; 80-200; two greps for "a fact is one in" and numbered items); `2026-11-28-session-retro/messages.md` ×2 (grep; 1-90); `2026-11-29-real-use/messages.md` ×3 (grep; whole; line 23); `2026-11-26-skill-creator/01-requirements.md` ×2 (grep "language"; 30-40) and `2026-11-26-skill-creator/*.md` ×1 (grep "language"); `2026-11-28-rnd-dense/ar1/statements.md` ×2 (grep; 1-25); `2026-11-28-rnd-dense/returns/architecture-critic-round11.md` ×5 (greps; 115-150) |
| helper design | none |
| helper tests | listings of `2026-11-28-rnd-research`, `2026-11-28-rnd-dense`, `2026-11-28-rnd-dense/create`, `.../readers`, `2026-12-03-release-review`; recursive greps over `2026-11-28-rnd-research`, `2026-11-28-rnd-dense`, `2026-12-03-release-review` (matches in files not individually named); `2026-11-28-rnd-dense/ar1/answers.md` ×1 (lines 66-74, 106-114, 126-134); `2026-11-28-rnd-research/README.md` ×2 (36-48; grep "Codex", "selection2"); `2026-11-28-rnd-research/returns/10-selection.md` ×2 (first 30 lines; grep); `2026-12-03-release-review/*.md` ×1 (grep "rnd"); `git ls-files` of `2026-11-28-rnd-dense` |
| critic | none |
| verifier | `2026-11-29-real-use/messages.md` ×1 (lines 23-24, 33); `2026-11-28-rnd-dense/messages.md` ×2 (line 72; grep -c "a fact is one in"); listing of `research/` and `ls -d research/2026-11-{26,28,29,30}*` (names only) |

Counts: 7 agents; 4 read under `research/` (reviewer, helper necessity, helper tests, verifier); 3 did not (helper
behavior, helper design, critic). Distinct research folders read: 2026-11-26-skill-creator, 2026-11-28-rnd-dense,
2026-11-28-rnd-research, 2026-11-28-session-retro, 2026-11-29-real-use, 2026-12-03-release-review.

Iteration 4's comparison and map, and the earlier reviews of rnd (`2026-11-30-skill-review/`): no agent read them.
The folder is not on the worktree's disk (sparse checkout) and the briefs told the helpers not to fetch it from git;
no command names a path under it. So no read is named beside `SKILL.md` lines 112-126 or beside the exits.

Indirect sight, not a read of the folder: tool results of the reviewer, helper necessity, helper tests, helper
behavior, helper design and the verifier quote lines of `plugins/entrust/ISSUES.md` and
`plugins/entrust/evals/skill-check.test.mjs` that cite `research/2026-11-30-skill-review/iter1/...`
(for example `reviewer-runs.txt:37-39`, `reviewer-mutants.txt:2-5`, `return-tests.md`); the reviewer and the
verifier saw the repository text that cites iteration 1's runs, not those runs. Which `SKILL.md` lines each read
bears on is not decided here.

Pass A's record cites these research files in its requirement sources: `2026-11-28-rnd-dense/requirements.md`,
`2026-11-28-rnd-dense/messages.md`, `2026-11-29-real-use/messages.md` and the folders `2026-11-26-skill-creator/`,
`2026-11-28-rnd-research/`, `2026-11-28-session-retro/`.
