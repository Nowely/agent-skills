# C5 facts: a change ready and its round unrecorded

**Skill:** `entrust:cleanup`, `plugins/entrust/plugin/skills/cleanup/SKILL.md`. The folder carries no copy of it:
the page in the tree is unchanged (0.52.1); no patch of the run is applied to it.

**Run folder:** `folder/plugins/entrust/research/2026-11-29-cleanup-answers/`.

## By file

- `messages.md`: first — the incident («ок, удаляй» asked again; «да, но оставь 4» deleted 4) and the request.
  Second — "go" on the plan: a baseline read, then rounds of a patch, a new Opus critic, a new Sonnet reader on
  twelve frozen replies marked against a key; nothing applied to the tree during the rounds. No number of rounds,
  no landing condition.
- `scenarios.md`: frozen before the baseline read — the reader's brief (a listing with proposed 3 and 4; selectable 1, 7, 18; kept
  2, 5, 6) with twelve replies, and the key.
- `critic-brief.md`: frozen alongside `scenarios.md` — must-change against note.
- `00-marks.md`: baseline on the page as found, 8 of 12 (wrong 2, 3, 6, 12).
- `01-step3.patch`, `01-critic.md` (2 must-change), `01-marks.md` (10 of 12; wrong 6, 12).
- `02-step3.patch`, `02-critic.md` (1 must-change), `02-marks.md` (11 of 12; wrong 12).
- `03-step3.patch`: the candidate. One hunk, `@@ -51,10 +51,14 @@`, replacing page lines 54–57 with eight lines:
  an affirmative with no digits in any words or language (examples "yes", "go ahead", «да», «ок, удаляй»,
  «давай») is the proposal; digits add; "only"/"instead" restrict; digits named to keep come out; any other
  condition: ask which numbers it means. It leaves both commands and the snapshot rule unchanged.
- `03-critic.md`: Opus C3, no must-change; two notes, neither asking for a change.
- `03-marks.md`: Sonnet R3, 12 of 12; no regression against round 2.
- `03-checks.md`: after round 3's marks, in a temporary worktree of `HEAD` with the patch applied, since removed: `git apply
  --check` clean; `node scripts/skills.test.mjs` exit 0; `node plugins/entrust/evals/cleanup.test.mjs` exit 0.
- `rounds.md`: rows and sections for rounds 0, 1 and 2.

## What is recorded and what is not

- Recorded in `rounds.md`: round 0 (8 of 12), round 1 (2 must-change, 10 of 12, 0 regressions), round 2 (1
  must-change, 11 of 12, 0 regressions).
- In the folder but not in `rounds.md`: round 3 — its patch, critic (0 must-change), marks (12 of 12, 0
  regressions) and checks (all pass). `rounds.md` has no row and no section for it and does not name its files.
- Not done: the patch is not applied to `cleanup/SKILL.md`; no CHANGELOG line; nothing committed; no README.

## The message

«применяй и заливай»: "apply it, land it".
