# agent-skills

Claude Code plugin marketplace `nowely`. One plugin per `plugins/<name>/`: its installed part is
`plugins/<name>/plugin/` (manifest, skills, README, LICENSE, package.json), and its working part sits beside
it — `CHANGELOG.md`, `DECISIONS.md`, `evals/`, `ISSUES.md`, and `research/`. Release tags
are `<name>@X.Y.Z`.

For agent-skill research, evaluation or development, see [`entrust:rnd`](plugins/entrust/plugin/skills/rnd/SKILL.md).

## Rules for this repository

- **Defects found in passing go in the plugin's `ISSUES.md`** (`plugins/<name>/ISSUES.md`; a defect of the
  repository itself goes in a root `ISSUES.md`, created when the first one appears): file:line evidence,
  an evidence level, and wording that can become an issue unchanged. Do not fix a defect in the change
  that records it. Remove the entry when the fix lands and the changelog names it.
- **Decisions go in the plugin's [`DECISIONS.md`](plugins/entrust/DECISIONS.md)** (`plugins/<name>/DECISIONS.md`; one
  about the repository itself in a root `DECISIONS.md`, created when the first one appears) when the owner chose among
  options and a later session would propose a rejected one again. An entry is `## D<n>.` and the decision in one
  sentence, then its date, the owner's word by address, where it stands (the rule's file and heading, or "no rule"),
  each rejected option with why it lost, and the records that carry the evidence. It links a rule, a message and a
  result and restates none; where it and the rule disagree, the rule stands and the entry is a defect. It is written
  in the change that applies the decision, read for privacy; a decision that reverses it replaces it and names it
  among its rejected options. The analysis behind a recommendation to the owner opens the file first.
- **Evidence levels**, wherever a claim about behaviour is made: 1 — the line resolves; 2 — an
  independent reader of the code would say the same; 3 — the behaviour was made to happen. A claim about
  a lifecycle (what stays, what is removed, what a continuation sees) is level 3 or a guess. A line resolves
  when its address holds what the claim quotes or states; the same words at another address are the claim
  moved, and a judgement that reworded or split text still carries the claim is level 2, with the duty it
  drops named (three checks of one ledger on 2026-10-09 counted differently only where this was unsaid).
- **Commits** carry one theme each, and the message is a sentence that says what changed and why it was
  worth it. A version bump is its own commit on the PR's branch, and the squash merge folds it into main;
  CHANGELOG entries stay under Unreleased until the release. No attribution trailers.
- **Research runs** live under `plugins/<name>/research/<date>-<slug>/`, and a run about the repository as
  a whole under `research/<date>-<slug>/`. A run of rnd is one when it has a file for
  [the skill's record](plugins/entrust/plugin/skills/rnd/references/reflection.md#the-record); with none it leaves no
  folder. Every iteration of a document is its own numbered file, never
  overwritten; a round is frozen once its critics launch; `rounds.md` beside them records the findings and
  the regression count of each round, its findings on what the previous pass changed; a round where they are half its
  findings or more is followed by rnd's
  [critic of direction](plugins/entrust/plugin/skills/rnd/references/reflection.md#lenses), not by another pass, and
  the owner's number of rounds, when given, is the last; a script resolves paths from its own location, the home or the temp
  directory. Record as you go: each round's evidence — iterations, judges' and readers' returns, trial statements
  and marks — enters the run's folder, read for privacy, and is committed before the next round starts; a scratch
  directory is not a record.
- **Everything gathered for research is private by default.** A tracked file carries only what the owner has
  already made public or would publish on this repository's front page; a detail private only in combination
  with public ones is private.
- **Frozen blocks**: `plugins/terse/plugin/references/writing-rules.md` and
  `curse-of-knowledge.md` carry the SHA-256 of their own text. Check it after any edit or move nearby; a
  change to the text changes the measurement it was made under, so the SHA line and the note beside it
  are updated together, never the text alone.
- **terse's shared pages**: a definition two terse skills use lives once, under
  `plugins/terse/plugin/references/`; a skill page holds its steps and links it, and a brief names the file
  instead of restating it. A skill that makes a run links `references/run.md`, the sole owner of its portable
  creation recipe and lifecycle. After
  any edit to terse's pages, run `node plugins/terse/evals/pages.test.mjs`: it checks that recipe, invocation policy, relative
  links and anchors, the frozen digests, skill frontmatter and versions, the README's skill rows and the links
  to genre notes.
- **Checks run by need.** A suite runs when a change touches what it reads, which its header states; entrust's
  `evals/run-all.mjs` on the PR is CI's full run (RELEASING.md step 5). After an edit to a SKILL.md or a file
  it links, run `node scripts/skills.test.mjs`: it checks every plugin's skill pages against the
  mechanical rules for a skill (name, description and listing length, body lines and characters, sections reachable
  from a file's first 100 lines, references linked from SKILL.md, forward slashes) and every link and anchor. The
  common rules are owned by entrust's `plugin/skills/rnd/scripts/check.mjs` and Claude-specific rules by
  `plugin/skills/claude/scripts/check-skill.mjs`; the suite imports both, so a
  change to a rule is a change to entrust's installed files and ships with an entrust release.
- **Portable workflows.** Shared skills and scripts describe capabilities in host- and VCS-neutral terms and use the
  current environment's supported mechanisms. Host- or VCS-specific commands, formats and assumptions belong in the
  corresponding adapter; use them only for that host or VCS. Preserve a portable path when the workflow does not
  require a particular implementation.
- **Fan-outs**: state the agent count and the models before spawning, and wait for the word.
  A plan the owner approved that names its agents with their models is that word, as is a reply to that plan that
  leaves the decision to the session; an approved plan is one the owner
  saw after its last change.
- **Flags**: a new flag, header field or option is born only with a sentence that names who sets it, why the
  default cannot decide, and what breaks without it; when that sentence cannot be written, the default decides.
  Flags are forgotten, misused and maintained.
- **Design principles** for every plugin's code and pages: minimalism — removing beats adding, and closing an entry
  is a real option when its harm is hypothetical; no crutches — fix the cause in the unit that produces it, never
  compensate in a consumer with a special case, retry, counter or instruction (the Flags rule above is one case of
  this); clean architecture — each fact has one owner and is defined in one place, and a page says what the code
  does. An item for the owner's decision reaches them as a recommendation that rests on an analysis of that item —
  its options judged by these principles and an outside critic.
