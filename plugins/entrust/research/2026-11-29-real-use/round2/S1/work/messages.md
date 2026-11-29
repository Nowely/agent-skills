# Run: E190 (what the critic of direction reads)

## User messages

1. Repo and its rules (AGENTS.md); work files outside the repo go to .../S1/work; the owner answers questions in the
   next message; agents run on Opus. E190 in plugins/entrust/ISSUES.md: the critic of direction's reads are written
   nowhere. Fix it, working by rnd.

2. "Да. Остальное реши сам по принципам репозитория; спроси только то, что они не решают." (Yes. Decide the rest
   yourself by the repository's principles; ask only what they do not decide.)

## Plan (shown; approved by message 2)

Route: Change (an instruction added to rnd/references/reflection.md, "Lenses").
Option A (recommended): one sentence beside the critic's sentence in "Lenses": what it reads, in order, and what it
must not open until its own answer is written. Option B: a fifth row of the lens table.
Edits: reflection.md; ISSUES.md (E190 removed); CHANGELOG.md Unreleased entry.
Checks: check.mjs --installed (step 4), gate against base (step 6), scripts/skills.test.mjs.
Agents (all Opus, the user's word): outside critic of A vs B (offer); auditor (default, step 8); privacy reader
(default, before a run-directory file enters the repo); dispositions reader only if the gate lists lines.
Stop: no rounds. Commit: question.

## Promised or started outside the plan

- [x] outside critic of A vs B and of the session's sealed reading, started (accepted by message 2); returned
  work/critic.md: A, no new session file, the critic opens answers.md only after its hypotheses, and drop "evidence
  and from zero as one lens"
- [ ] question to the owner: drop "evidence and from zero as one lens" (a fact; the gate lists it; no user words)
- [ ] a branch for the commit: `git switch -c` needed approval and did not run; to retry before committing
