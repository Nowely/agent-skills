# Reviewing an agent skill

An agent skill — reviewed as a whole or as a change/rewrite — uses the ordinary record (`review.json`) and its page unless HTML is excluded.
This page gives only what differs from a review of code. Read the skill's Markdown pages against
[rnd's writing page](../../rnd/references/writing.md), the copy this link opens, as code is read against
[the design standard](design-standard.md).

## Diff, task and blocks

- **Whole skill:** diff the skill's folder against the empty tree; e.g. with Git,
  `git diff $(git hash-object -t tree /dev/null) <head> -- <skill-folder>`, or the equivalent `diff --git` export for other VCSes. `range` names the command, and
  `passport.base` the empty tree.
- **Change or rewrite of a skill:** use the ordinary base..head diff (and `previous` for a continuation). For a skill
  reviewed whole, including after [rnd](../../rnd/SKILL.md), the base stays that review's, the empty tree, and a
  [continuation](report-data.md#the-next-revision), where the plan offers one, reads only what changed: `carry` brings
  each unchanged block with its meanings; a kept block of a page stays carried while the lines its meanings cite stand,
  not read again for what its unit uses, and a script's block, as code, while its unit stands. Only a record of the
  whole skill, or a continuation of one, is a base for the review after it; a record of the changed lines alone is not.
  For a revision, use the actual before and after snapshots, the owner's request and any agreed plan. Where the plan offers a continuation, it is the default Result, read by one
  reviewer, the default Mode, on the change since; `multi` is the default only for a skill reviewed whole with no
  previous record to continue.
- **Task:** the owner's words on what the skill is for, with recorded decisions and project rules that name it, each
  quoted as [the data contract](report-data.md#making-it) says. The skill's own text, its description included, is the
  change, not the task. If the request gives no owner words on what the skill is for, ask in the plan; without them
  most blocks become questions.
- **Blocks:** on a Markdown page, divide each block `scaffold` writes only where the verdict, `serves`, the unit or the
  route step differs: a numbered step, a table, a list, a section's paragraph. Give each block its
  [meanings](report-data.md#meanings), which divide the rest; a block whose one meaning repeats its `does` is cut too
  fine. A page left without meanings, named in coverage, divides down to one decision, numbered step, table row or list
  item, as far as its lines allow.

## Scripts by meaning

Understand a skill's scripts by **contract and meaning**, not by breaking every internal helper into code blocks and
low-level call routes:

- Record each script's unit jobs, CLI entry, flags/options, observable effects, exit codes and next branch for each
  outcome; compare those contracts against the Markdown instructions that invoke the script (a link or a passing run
  does not establish that instruction and script agree).
- Follow `ground`'s unsupported-option warnings with a finding or question at the call. `ground` reads only the
  option loop of `rnd`'s `check.mjs` and instructions of the form "add `--option <value>` to this command". Check other
  commands, parsers or instructions against the script yourself and record the check as a finding or question at the
  call, or in a coverage statement.
- Inspect implementation lines where a contract, edge case, exit code or mismatch is in doubt; keep routine plumbing
  grouped under cohesive `whole` blocks rather than line-by-line review.
- The report page renders a Markdown page that has meanings by them, each with its lines on demand, and one without
  as readable prose blocks; it summarizes each script by meaning (its unit's jobs as its purpose, calling skill steps,
  flags, each exit code with the words of the links that name it, imports, exports, review items) with a one-click
  switch to raw code.

## Routes and map order

- **Map before direction helpers:** in `multi` mode (the default for a skill reviewed whole with no previous record to
  continue), build the draft map of blocks, their meanings and skill routes first, then brief the four direction
  helpers and [the meanings helper](agents.md#meanings-helper) against that map rather than against an empty scaffold.
- **One route per skill route row** (or per main workflow if the skill has no route table). Tag each step's `actor`:
  `user` (approval wait, question or report to the user), `session` (default for prose), an agent's exact name from
  the skill text, or `script` (a command entry invoked by a step). Use links with meaningful `via` conditions
  (triggers, exit codes, return loops), and give a link that leaves a script's step on an exit code its
  [`exit`](report-data.md#fields). Mark a user step `userWait: true` when progress waits for their input.
  A report delivered to the user is not a wait. If the skill does not say what follows, mark the gap with a question:
  use `stops` at a dead end, or `questions` on the step if other exits are documented; for a script's exit, place it
  `at` the line where the code arises.
- **Name phases by result.** For a full skill route with distinct stages, group its existing steps in
  [`phases`](report-data.md#fields). Give each phase a short action title and its outcome. Put every step in exactly
  one phase; keep cross-phase conditions and returns in the route's `links`. Aim for a handful of phases, up to 12
  steps each. Keep script internals outside skill routes; share the same session block across routes where applicable.
- **Read the graph on Summary.** Lead with one short verdict paragraph. On the route, make sure the graph shows
  where the owner is needed, where a failed check returns, and which transition the recorded run actually confirms.

## Rewrites and revisions

1. For a revision of an existing skill, read the **before** sources of each in-scope route. List its distinct
   obligations before reading the rewrite: conditions, triggers, prohibitions, exits, actors and ordering. Break a
   sentence that makes several promises into separate rows; keep its address and exact lines for each. With `previous`,
   as in a continuation, this baseline is the previous head; otherwise it is the diff's base. Where the previous record
   gives the blocks of a route's steps [meanings](report-data.md#meanings), they are that route's list: each becomes a
   row with its `text`, and its witnesses as `before`; none is listed afresh and none is dropped, a carried block's
   meanings included.
2. Read the **after** sources, following links, script contracts and alternate branches where the rule could now live.
    Give every listed obligation one fate with a reason and the evidence in [`skillComparison`](report-data.md#skill-comparison).
    For a loss, name the bounded area searched and why it was enough; use `unknown` when the available sources or
   search do not settle it. For a lost obligation, name `currentStep` if a step in the current route should still
   enforce it; the graph marks that step's phase. State the reading limits. Flag a dropped, inverted or silently
   narrowed obligation as a finding when it should have held.
3. Give a second reader in the approved plan the baseline list and both source revisions without the first reader's
   fates. Ask them to account for every listed obligation, missed facts and whether each loss's searched area was
   sufficient. Reconcile the two readings against the sources; record the second reader and any unresolved differences
   in `secondRead`, or leave it out if no second read took place. Keep unresolvable fates `unknown`.
4. Run `check`. For a page run `render`, open Summary → the route and read the obligations as the owner will.
   Without a page read the obligations on the recorded routes. `check` verifies the
   binding of addresses and quotations to their source revisions; the readers judge meaning, absence and coverage.
   The route layout uses the recorded pairs first and matches the remaining routes by title or prefix. The
   recorded judgment supplies each obligation's fate.

## Evidence and citations

- **Evidence:** what a page makes an agent do is shown only by a session that followed it; reading the page alone is
  `read`. A recorded session confirms the steps it shows through `confirmedBy` (`ran` coverage statement at the
  reviewed skill revision + quoted record line), as [Routes](report-data.md#fields) says.
- **Citations:** for added lines, `ground` lists places it finds outside the skill citing its lines as `path:line`
  (capped at 2,000, reporting how many more it found; ambiguous or unresolvable paths are omitted). Read each active
  place (such as a defect ledger or decision record) or name unread archive folders in coverage; active and past-end
  citations stay prominent on the page while bulk-followed `research/` archives collapse into folder summaries. Look
  for other relevant external sources that `path:line` search misses (such as links by heading), and state the
  search limits in coverage.
