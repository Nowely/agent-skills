# Reviewing an agent skill

An agent skill — reviewed as a whole or as a change/rewrite — uses the ordinary record (`review.json`) and its page.
This page gives only what differs from a review of code. Read the skill's Markdown pages against
[rnd's writing page](../../rnd/references/writing.md), the copy this link opens, as code is read against
[the design standard](design-standard.md).

## Diff, task and blocks

- **Whole skill:** diff the skill's folder against the empty tree; with git,
  `git diff $(git hash-object -t tree /dev/null) <head> -- <skill-folder>`. `range` names the command, and
  `passport.base` the empty tree.
- **Change or rewrite of a skill:** use the ordinary base..head diff (and `previous` for a continuation).
- **Task:** the owner's words on what the skill is for, with recorded decisions and project rules that name it, each
  quoted as [the data contract](report-data.md#making-it) says. The skill's own text, its description included, is the
  change, not the task. If the request gives no owner words on what the skill is for, ask in the plan; without them
  most blocks become questions.
- **Blocks:** divide each block `scaffold` writes in a Markdown page down to one decision, numbered step, table row or
  list item, as far as its lines allow.

## Scripts by meaning

Understand a skill's scripts by **contract and meaning**, not by breaking every internal helper into code blocks and
low-level call routes:

- Record each script's unit jobs, CLI entry, flags/options, observable effects, exit codes and next branch for each
  outcome; compare those contracts against the Markdown instructions that invoke the script (a link or a passing run
  does not establish that instruction and script agree).
- Inspect implementation lines where a contract, edge case, exit code or mismatch is in doubt; keep routine plumbing
  grouped under cohesive `whole` blocks rather than line-by-line review.
- The report page renders Markdown files as readable prose blocks by default and summarizes each script by meaning
  (purpose, calling skill steps, flags, exit codes, imports, exports, review items) with a one-click switch to raw code.

## Routes and map order

- **Map before direction helpers:** in `multi` mode, build the draft map of blocks and skill routes first, then brief
  the four direction helpers against that map rather than against an empty scaffold.
- **One route per skill route row** (or per main workflow if the skill has no route table). Tag each step's `actor`:
  `user` (approval wait, question or report to the user), `session` (default for prose), an agent's exact name from
  the skill text, or `script` (a command entry invoked by a step). Use links with meaningful `via` conditions
  (triggers, exit codes, return loops), never boilerplate restatements of the previous step's title.
- **Stay readable (`<= 12` steps per route):** attach only the waits, agents and script entries that branch, gate or
  materially change the flow; share the same session block across routes so the Summary matrix joins them. If a single
  skill workflow exceeds 12 steps, split it into named phases (e.g. `Create (plan & edit)` and `Create (checks &
  reflect)`) rather than emitting a 25-step chain. Do not mix internal script function chains into skill routes.

## Rewrites and revisions

When reviewing a revision of an existing skill (non-empty base diff or continuation with `previous`), do not rely on
line-deletion checks alone: compare rewritten passages fact by fact — conditions, triggers, prohibitions, exit codes,
agents and ordering — and flag any obligation dropped, inverted or silently narrowed as a finding. Keep route titles
stable (same title or same prefix before `:` / `—`) so the page pairs routes across revisions and surfaces removed ones.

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
