# Defects found in passing: entrust

Out-of-scope defects found while working on entrust. IDs (`E<n>`) are local to this file. Include the relevant file
path and symbol or section, note whether the behavior was observed or inferred from reading, and write an actionable
description. Remove an entry when its fix lands and enters `CHANGELOG.md`.

Path shorthand used in older entries: `orchestrate/…` or `codex/…` means `plugins/entrust/plugin/skills/…`; `evals/`
and `research/` sit under `plugins/entrust/`.

## E238. The contract audit's `checkRuns` counts commands whose text mentions a test file

**Evidence, level 2 (read), level 1 for the pilot events.** `prepare-feedback.mjs:50` defines `CHECK_RUN` as
`capture-check`, `.test.mjs`, `npm test`, `pytest`, `vitest` or `jest` anywhere in a Bash command, and `:702` counts
every Bash call that matches. A command that only reads `text.test.mjs`, or a `card.mjs add` whose text names a check,
matches. In the two pilot runs of E228 the coordinator's `checkRuns` were 2 and 3; the events I opened were
`card.mjs` calls, a request write and reads, not a project check. The alignment of those events with the audit's
addresses was not verified (they seemed to sit one row off).

**Issue text.** Match a check by the command's first word or by what it runs, not by a substring of its text, or
call the figure "commands that mention a check". Verify the event alignment of `at` addresses on a fixture. Not
decided.

## E237. The trial protocol's stage 3 threshold, counter exclusions and stage 1 artifacts do not fit the tool or the workflow

**Evidence, level 2 (read), level 3 for the first two (reported by an external review of PR 143, reproduced with
synthetic data there, not here).** Three gaps in `research/2026-12-04-fable-coordinator-trial/protocol.md`:
- Stage 3's threshold is a coordinator share of input-side tokens above 0.5, but `COORD=` and `AGENTS=` `share` come
  from `prepare-feedback.mjs:1171`, which sums all four token kinds (input, cache write, cache read and output) of the
  coordinator and of the agents; the review's synthetic transcript gave 77% by the tool and 25% input-only, on opposite
  sides of the threshold. How a Codex agent's tokens enter the denominator is not stated.
- `top_tier_commands` (`:1190`, every top-tier agent with a Bash call) counts the judge's one required `return.mjs`
  call (`orchestrate/references/roles.md`, the return check); the review's control without Bash gave 0. The untagged
  launch count (`:1204`, a launch with no requested model) counts the pinned `entrust:relay`, which the Claude adapter
  tells the coordinator to launch without `model`.
- Stage 1 (lines 63-81) stops a session at the plan's approval prompt and then collects the card, the briefs and the
  decision log from disk, while the pinned `57be7c5` page writes the card after approval and the briefs later. Stage 3
  names no Opus baseline for approval asks.

**Issue text.** Before stage 3, either compute the input-only share or restate the metric and threshold in the unit
the tool gives, and say where agents' external tokens go; exclude the required `return.mjs` call and the pinned relay
from the two counters, in the workflow and in the counter, or name them in the protocol. Before reopening stage 1,
collect only the plan shown for approval or allow the files the workflow writes. Give the Opus baseline for approval
asks or mark it unavailable. Not decided.

## E236. An older corpus is read as zeros, not as unavailable

**Evidence, level 2 (read), level 3 (reported by an external review of PR 143, not reproduced here).** `process` fills a missing field with a default: `prepare-feedback.mjs`
`:1152-1176` takes `e.tokens?.input ?? 0`, `e.spawns ?? []`, `e.context ?? null` and the like, and `:1184-1218`
counts launches from `e.spawns`. A corpus made by an earlier revision lacks those fields, so a base-revision `corpus`
followed by this revision's `process` reported zero launches where one revision for both reported two, and the
coordinator's tokens were absent from the per-model breakdown.

**Issue text.** Mark an absent field as unavailable, not zero, and say in the output when a corpus must be rebuilt
before runs are compared. Not decided: a corpus version number or a field check.

## E235. Card reconciliation matches launches by text and drops launches without a transcript

**Evidence, level 2 (read), level 3 (reported by an external review of PR 143, not reproduced here).** `prepare-feedback.mjs:1224-1246` joins a Launches row to an agent when
the row's id occurs as a word anywhere in the agent's description, and a row may match several agents (the loop
over `subs` takes every hit; `owner` keeps the first). It also reconciles only against `subs`, the agents that have a
saved transcript. In the review's fixture a description `Fable X: inspect the old Y output` matched rows X and Y to one
agent, and a second `Agent` call with no saved transcript fell out: two calls, one transcript, two rows, zero
discrepancies. `card.mjs check` validates the card's entries, not this join.

**Issue text.** Reconcile one to one: read the id from its prescribed place in the description, join it to the launch
event (`spawns`) rather than to the transcripts, and report a launch with no transcript, or an external one, as
unavailable. Not decided.

## E234. A continuation erases an earlier hand-back in the return audit

**Evidence, level 2 (read), level 3 (reported by an external review of PR 143, not reproduced here).** `prepare-feedback.mjs:836-882` merges an agent's returns into one
record by overwriting each key (`known[k] = v` for the latest), and the audit at `:1193-1220` counts one return
per agent. An agent that returned 25 lines and then 3 after a continuation reported one return, a largest of three
lines and none over the 13-line allowance.

**Issue text.** Count each delivered hand-back once with its event address, so a continuation cannot hide an earlier
over-long one. Not decided.

## E233. Stale-lock takeover can unlink a live lock

**Evidence, level 2 (read), level 3 (reported by an external review of PR 143, not reproduced here).** `evals/lib/run-lock.mjs:13-29`: a contender that finds the lock file
held by a dead pid reads it, then `unlinkSync`s it and retries. Two contenders can read the same dead pid; one
unlinks and writes its own lock, and the other then unlinks that live lock from its stale read. The review forced
the interleaving against the module and both acquisitions returned `ok: true`. `evals/run-lock.test.mjs` checks
sequential takeover and refusal against a prewritten live lock only.

**Issue text.** Publish ownership atomically (write a unique file and `link` or `rename` it into place), serialise
the stale replacement, re-read the holder before unlinking, and add the interleaving to the test. Not decided.

## E232. `return.mjs` accepts the unfilled status template

**Evidence, level 2 (read and run), level 3 (reported by an external review of PR 143, not reproduced here).** `orchestrate/scripts/return.mjs:90` reduces the status block
to its first word (`b.split(/\s/)[0]`) before validating it against the enum, so the unfilled line
`status: done | partial | blocked` becomes `done` and passes: `FIELD=status: ok`, `PROBLEMS=0`, exit 0.

**Issue text.** Validate the whole normalised value, not its first word, and add the template line to
`evals/return.test.mjs`.

## E231. The card does not hold the approved plan and standing permissions for a resume

**Evidence, level 2 (read), level 3 (reported by an external review of PR 143, not reproduced here).** `orchestrate/SKILL.md:35-48` documents `card.mjs init` with `--request`
only, and `orchestrate/scripts/card.mjs:239-280` prints in `show` only the plan's line count (`plan=<n>`), and
`check` does not require a plan. Following the documented sequence the review got `plan=0` from `show` and
`PROBLEMS=0` from `check`; with `--plan` the plan was stored and `show` still printed only its count. After a
compaction the coordinator then has no saved scope, team ceiling or standing permissions to reread.

**Issue text.** Save the approved plan and the standing permissions in the card at approval, say in the page to reread
them on resume, and let `show` or `check` surface that they are missing. Not decided.

## E230. Routine measurement in step 7 reads and writes beyond the current run

**Evidence, level 2 (read), level 3 (reported by an external review of PR 143, not reproduced here).** `orchestrate/SKILL.md:67-72` makes `prepare-feedback`'s `corpus` then
`process` part of ordinary Claude orchestration. `prepare-feedback.mjs:920-999` surveys every transcript under the
Claude projects directory before it filters by `--session`, writes the selected transcript text to the state directory
and lists other feedback sessions in the index (`selfRuns`, `:991`). In the review's two-session fixture, selecting A
wrote A's `turns.jsonl` and referenced B in `selfRuns`.

**Issue text.** Give routine measurement a current-session path that reads only that session and writes the counters
it needs inside the approved run directory, not the corpus. Not decided.

## E229. Two settle-timing cases of the opencode suite fail under parallel load and pass alone

**Evidence, level 3 for the failures, level 2 for the cause.** Observed: in the CI job "entrust (ubuntu)" on a
pull-request run of an ISSUES-only commit, "a stable list whose inventory was ready early stays settled at the cap,
and the inventory is not read again once ready" failed (`false !== true`); and in two full offline runs in this
container, "the settle interval starts when the inventory became ready, not when the list last changed" failed. The
second passed 176 of 176 when the suite ran alone. The branch changed neither `opencode`'s scripts nor
`evals/opencode.test.mjs`. Read, from `evals/opencode.test.mjs`: both cases measure real time against a fake server.
The first sets a 1500 ms inventory delay from read 2 and expects `settled` to be true at `capMs: 600` with
`settleMs: 50` and `pollMs: 20`, so one slow poll or a late first inventory read leaves the list unsettled at the cap.
The second expects at least 8 catalogue reads with the inventory ready at read 5, which holds only if the polls
keep their 20 ms pace under the `LISTING` margins; a loaded runner delays polls and shifts the counts.

**Issue text.** Widen the margins of the two cases or drive the clock (a fake timer or a read-count cap) so the
outcome does not depend on the host's scheduling. Not decided.

## E228. A Sonnet coordinator on 0.56.0 skipped five page rules in a pilot

**Evidence, level 3 (two runs of one task, one model: a Claude Code session on Sonnet coordinating
`/entrust:orchestrate` from the branch's plugin in a scratch repository, the plan approved in the prompt, no one to
answer, a prefix allow list; run twice, measured with `prepare-feedback corpus` and `process`).** Skipped, run 2 / run 1:
- no `card.mjs check` before the answer: both (no `check` call in either transcript);
- hand-backs over the 13-line allowance (status, one sentence, at most 10 lines of findings, the path; the figure the
  `process` audit uses): three of four (19 lines in run 1; 21 and 20 in run 2); run 1's other, 13 lines, is within it by
  count, its content not inspected;
- one command output over the contract's 20 lines in each run (29 and 68 lines), and three whole-file reads in run 2;
- returns read only from the hand-back text, never by range from the return file: both;
- the final answer names the card's path: both;
- the run report: run 2's answer neither gives one nor says the run was not measured; run 1's says it was not measured.

Followed in both: briefs as files with short launch prompts, no tracked-file edit and no check by the coordinator,
no approval ask (`approval_asks=0`), Sonnet only (`top_tier_commands=0`), no commit without a check.

**Issue text.** Input for the 0.56.1 decomposition of `orchestrate`: put each of these rules where a coordinator
reads it at the step that needs it (the check before the answer, the hand-back limit and the range read at the
launch and the return, the answer's contents at the answer), and re-run the pilot to see whether they hold.

## E227. The check command's form is not matched by prefix allow rules

**Evidence, level 3 (two pilot runs, see E228).** `orchestrate/references/roles.md`, "Checks" (and each brief built
from it) runs a check as `ENTRUST_TEMP_CONTEXT=<json> node …/capture-check.mjs …`. A host rule such as
`Bash(node:*)` never matches a command that starts with a variable assignment, so on a host that asks before
unlisted commands and has no one to answer, the worker and the verifier could not run a check. In both runs they
stopped and the coordinator did not commit; the code was written and `node --test` passed 3 of 3 in both trees.
Open and untried: `export ENTRUST_TEMP_CONTEXT=… && node …` (run 2's list allowed `export` and `node:*`; run 1's did
not allow `export`) and a plain `node --test` (allowed by `node:*`). The other refusals were limits of the pilot's
list, each with an open form the agents used: a `cd` outside the added directory (the full path), a variable in the
command (full paths), a heredoc (the Write or Edit tool), a chain (separate calls).

**Issue text.** Give the check a form a prefix rule can match: the context passed by a flag or a file, or `export`
first as its own command; or have the adapter name the rule a host needs. Not decided.

## E198. The live gate drops extended launcher plan rows

**Evidence, level 2.** `orchestrate/scripts/agent-run.mjs:543-551` accepts five- and six-field agent rows, and
`:604-606` writes an extended row with six fields to the registered plan. `evals/lib/gate-checks.mjs:199-202`
keeps only rows with five fields, so `planRecord` discards the extended row before the live gate reconciles agents.

**Issue text.** Read both launcher plan formats in the live gate so registered agents in extended rows are included
in the checks of the card and launches.

## E223. The approval-ask and card-mention counts of `prepare-feedback process` are text matches: English words and two Russian stems, so other phrasings are missed

**Evidence, level 2 (read from the code).** `plugin/skills/prepare-feedback/scripts/prepare-feedback.mjs` counts a
coordinator message as an approval ask (`:53`) when it has a question mark and an English approval word or the Russian
stems `одобр` and `разреш`, and a card mention by `card.md` or three or more card section names. An approval asked in
other words outside `AskUserQuestion` (for example Russian "можно ли", "подтверд") is not counted, and the three allowed card moments are approximated from the transcript alone.

**Issue text.** `audits.owner` undercounts approval turns in runs not held in English, so the audit that item A and
item C are judged by can read low. Count by structure where the host gives it, or state the language limit in
`--help` and the summary line.

## E224. Fork detection in `prepare-feedback` is unverified against a real fork

**Evidence, level 1.** The script marks a fork when a launch has `subagent_type: "fork"`, `fork: true` or meta
`agentType: "fork"`. The session the test data came from had no fork, so none of the three shapes was seen in a
transcript; `AUDIT_TIERS forks=` may read 0 on runs that forked.

**Issue text.** The audit behind the no-fork rule (E219) cannot be trusted until a transcript with a real fork shows
how Claude Code marks it. Capture one and fix the detector and its case R5.

## E225. Bash redirects are not counted as writes in the contract audit

**Evidence, level 2 (read from the code).** `audits.contract` counts the Write and Edit tools and paths outside the
temporary scope (any path two directories below an `entrust` directory); a write by a shell redirect, `tee` or a
heredoc is not seen, and a host scratchpad outside that scope counts as outside.

**Issue text.** `outside_writes` and the shared-path count understate what a worker wrote through Bash and overstate
writes to a scratchpad. Parse the redirect targets of Bash commands, or say the count is of tool writes only.

The `Write` tool case (reported by an external review of PR 143, not reproduced here): `prepare-feedback.mjs:48` defines `TEMP_SCOPE` as `/\/entrust\/[^/]+\/[^/]+\//` and
`:533` marks a write outside when it does not match, so a path under the plugin source such as
`/project/agent-skills/plugins/entrust/plugin/skills/test.md` matches (an `entrust` segment, two more directories) and
`outside_writes` is 0. Compare against the actual run directory, not a pattern.

## E217. capture-check receipts can land outside the run's scope

**Evidence, level 3 (observed in the 2026-12-03 coordinator-efficiency run).** 29 of 30 receipts of that run's workers
landed outside the run's scope folder; the 9 receipts of the worker that set `ENTRUST_TEMP_CONTEXT` inline on each
command landed inside it. `orchestrate/scripts/capture-check.mjs:44-46` shares a run only through an inherited
`ENTRUST_TEMP_CONTEXT`; a worker whose shell does not carry it opens a fresh run and its log and ledger are
elsewhere.

**Issue text.** A worker following its brief gets its checks logged outside the run, so the verifier and the
coordinator do not find them. Make the script take the scope from a flag or from the ledger path when the variable is
unset, or refuse to start a fresh run inside an orchestrated one.

## E218. The claude adapter's new trigger was shipped without a selection measurement

**Evidence, level 1.** `claude/SKILL.md:3-8` now loads the adapter when a message types `/entrust:orchestrate` as a
command, anywhere in it. No eval measures whether a host loads the page on that message, and not on a quote or a path.

**Issue text.** The description change widens when the adapter loads; whether it fires on the typed command and stays
quiet on quotes and paths is unmeasured. Run a selection measurement on a set of messages with the command typed,
quoted, in a path and absent; revert or narrow the sentence if it misfires.

## E219. The Codex half of the no-fork rule is unprobed, and the default model of a native Codex subagent is unknown

**Evidence, level 1.** `claude/SKILL.md:36-37` says that under orchestrate a Claude agent is never a `fork`, because
a fork runs on the session's model. `codex/references/models.md:22-24` offers `fork_turns: "none"` for a native Codex
worker but states no rule for a fork's model, and no probe has shown which model a native Codex subagent, forked or
not, runs on when none is named.

**Issue text.** The pages cannot say whether a native Codex worker started without a model tag runs on the session's
model, so the coordinator cannot show the model at the launch check. Probe a native Codex subagent with and without a
fork, record the model it reports, and write the rule once on the codex page.

## E220. No eval pins the approval lists, the tier vocabulary or the continue-or-fresh table

**Evidence, level 1.** The approval classes in `orchestrate/references/plan.md:92` ("Approvals agreed once"), the five
tier words (`card.mjs` constant `TIERS`, and the model rows of `orchestrate/SKILL.md`) and the table at
`orchestrate/references/results.md:14` are text with no case in `evals/orchestrate.test.mjs`; its one new case pins the
card's closed display list only.

**Issue text.** A later edit can drop a class, rename a tier in one place or reorder the table without a failing
suite. Add cases that read the three places and compare the lists, or record why a page check suffices.

## E221. The cache-pause criterion cites a single run's continuations and no run link

**Evidence, level 2.** `claude/SKILL.md:53-54` states "warm at 4 minutes, cold at 9; the records label the write five
minutes". The figures come from one run's continuations and the page links no research run for them.

**Issue text.** A reader cannot check the minutes or tell how general they are. Link the run that measured them, or
measure again over several runs and say how many.

## E222. In the container the offline entrust suite has three baseline reds and a design-to-code timeout

**Evidence, level 3 (verifier's run, 2026-12-04).** `node evals/run-all.mjs --skip-conformance` at `57be7c5` in this
container has `lock` 5 of 71, `protocol` 1 of 179 and `cli` 1 of 126 red, with the same failing cases on the
changed tree ("left 1 descendant(s) behind", "survivor still alive", a `--report-file` path refusal; process-tree
behaviour under root, see E114). `design-to-code` took 1238 s and passed 190 of 190 once, and timed out at 900 s
in an earlier run.

The `protocol` suite's 0.5-second `stalled-turn` case also failed on macOS in CI (run 47297847089, attempt 1: "the
driver never sent turn/interrupt"); attempt 2 passed, and it passed on Ubuntu and in the first run on both. It is a
timing flake, not only a container red.

**Issue text.** A verifier cannot tell a regression from the baseline without naming the three reds each time. Make
the suites that depend on process survival skip or pass under root in a container, give `design-to-code` a
timeout above its measured 1238 s, and give the `stalled-turn` case a wait that holds on a loaded macOS runner.

## E215. Older ambiguities in opencode's and orchestrate's model naming that the release review left

**Evidence, level 3 (fresh readers of the release review's changes, on text this PR did not change).**
- `opencode/SKILL.md`, «Select and launch» step 2: «Choose `MODEL: inherit` only when the user did not name a model
  family» permits rather than instructs, so a request such as «Задействуй модели OpenCode» with no family leaves open
  whether to inherit, take a model or ask; that `inherit` is refused under orchestrate is said only in step 3 and
  `references/orchestration.md`.
- `orchestrate/references/plan.md` (the card's agent lines) names a model by its display name, while
  `opencode/references/orchestration.md` requires rows to carry a concrete `provider/model` ID.
- `references/parity.md`'s Desktop-paths section repeats SKILL.md's sentence on when Desktop's CLI is preferred.

**Issue text.** Say in step 2 what a request without a family does; carry `provider/model` on the card or say how the
display name maps to it; keep one statement of each fact.

## E214. A phased route has no limit on its total steps

**Evidence, level 3.** `review/scripts/review.mjs` warns about a phase above 12 steps and skips the whole-route
warning when a route has `phases` (`check`, the phase and route step limits); `references/report-data.md` says the
same. 0.54.0's changelog described the result as "compact phased routes (`<= 12` steps)".

**Issue text.** Decide whether a phased route keeps a total limit (or a limit on its phases) and say it in the data
contract; the owner has not decided this.

## E213. review's printout escapes Markdown in titles as HTML entities, and leaves roles and `via` raw

**Evidence, level 3.** `review/scripts/report.mjs:35-36` `markdownText` replaces `` \ ` * _ { } [ ] < > # | ~ & `` with
numeric entities; it is applied to route and phase titles, the skill comparison and the passport revisions
(`:109-123`), while a step's `role`, `value` and `via` stay raw (`:111-112`). The printout is what the critic and the
verifier read, so a title such as `` `--installed` flag `` reaches them as `&#96;--installed&#96; flag`.

**Issue text.** Decide what the printout must protect (a title breaking a Markdown heading or list), escape only that,
and treat titles and step text alike. The owner has not decided this; it was left as a question in the release review.

## E212. A coverage statement that says citations were not walked counts them as followed

**Evidence, level 3.** `review/scripts/ground.mjs` `followedCitations` marks a citation followed when a coverage
statement names its file, or a `research/` folder that holds it, whatever the statement says. The archived skill reviews
name `plugins/entrust/research` in statements that say the citations were not read («не читали каждый адрес
ground.json»; «Не пройдены: `plugins/entrust/research/`»), and the page then counts about 1,680 citations, each followed only by such a statement, as followed.

**Issue text.** Keep "answered by the record" apart from "read": count a statement of what was not read as answered,
and let the page say how many citations were read and how many were only named.

## E211. On Windows an npm-installed `opencode.cmd` cannot be started

**Evidence, level 2 (inferred, no Windows host).** The adapter spawns the CLI without a shell
(`opencode/scripts/local-server.mjs`). Node refuses to spawn a `.cmd` or `.bat` file without a shell (EINVAL, since
Node 18.20.2 and 20.12.2), and the npm installation of OpenCode on Windows places a `.cmd` shim on PATH. The PATH lookup
therefore accepts only `opencode.exe` and `opencode.com`.

**Check.** On Windows with only the npm installation, run `status.mjs`; then with Desktop installed.

**Issue text.** Start a `.cmd` shim safely (resolve the script it runs, or spawn through `cmd.exe` with quoted
arguments), or document that Windows needs Desktop or a native `opencode.exe`.

## E210. Skill rules shipped without a comparative advantage in their own research

**Evidence, level 3.** In 0.54.0 and 0.55.0 three changes added rules whose research did not show the rule doing better
than the text before it:
- #135 (review handoffs, orchestrate's delivered revision, design-to-code's behavioural reference):
  [handoff rounds](research/2026-12-01-handoff/rounds.md), rounds 3 to 5 tied; the commit says «No general improvement
  in defect detection or production cost was established».
- #138 (rnd's retro and the speedup bound): [outcome-first](research/2026-12-02-outcome-first/README.md) «did not
  demonstrate fewer returns or faster delivery» for the intervention it measured; the retro instruction was shown usable
  on one case only.
- #134 (orchestrate's single-worker metadata route): two synthetic examples showed lower cost at equal quality, but the
  shipped wording is a later revision that was read, not measured
  ([field-workflows](research/2026-12-01-field-workflows/README.md)).

**Check.** A paired comparison of the shipped wording against the text before it, on tasks the rule targets, with
first-handoff quality and cost as outcomes.

**Issue text.** Run that comparison for each rule, then keep it with its evidence or retire it. Until then each rule
stays as shipped (the owner's decision in the release review).

## E207. The gate's exclusion of code spans stands on a rule that rnd no longer has, and a changed value passes as `moved`

**Evidence, level 3.** `rnd/scripts/check.mjs:309` (`parts`) removes backtick spans from a lost line before it counts
its parts; the reason at `:299-300` is that "a copy that contradicted its owner is answered with the owner's line", a
rule `rnd/SKILL.md:40-41` now states the other way ("Two places that disagree ... are a question for the user, never a
merge"). Made to happen by the reviewer: a table cell whose only change is a value in backticks (`` `xhigh` `` to
`` `medium` ``), answered `moved` with a quote of the new line, exits 0 (research/2026-11-30-skill-review/iter1/review/logs/reviewer-runs.txt:37-39). With code spans
kept in `parts`, of four forms of a changed value one is refused (`` `xhigh` ``→`` `medium` ``); `30`→`60`,
`max`→`low` and `--effort high`→`--effort low` still pass (research/2026-11-30-skill-review/iter1/review/logs/reviewer-runs-2.txt:2-9), because `longWords` (`:307`)
takes only words of four letters or more. The same loss was recorded earlier in
`research/2026-11-26-skill-creator/10-v2.md:118-120`.

**Issue text.** The gate counts the parts of a lost line without its code spans because a rule that is no longer in
`rnd` said a contradicting copy is answered with its owner's line, so a line whose only change is a value in backticks
passes as `moved`. Rewrite the reason at `check.mjs:299-300`; decide, together with E180's question of how much the gate
checks mechanically, whether code spans stay out of `parts`, knowing that putting them back refuses one of four forms.

## E206. The gate accepts a `retired` answer that quotes the lost line itself

**Evidence, level 3.** For `retired` the gate refuses only a quote placed inside the checked directory
(`rnd/scripts/check.mjs:408`). The copy from before the edit and the dispositions file both lie outside it, and the
script already holds both paths (`apart`, `:377`), but refuses them only for `moved` (`:398-400`). Made to happen by the
reviewer: `retired | SKILL.md:9 | ../before/s/SKILL.md:9 | <the line itself>` prints `ok ... 1 answered`, exit 0
(research/2026-11-30-skill-review/iter1/review/logs/reviewer-runs.txt:21-23), and so does a `retired` answer whose place is a line of the dispositions file itself
(research/2026-11-30-skill-review/iter1/review/logs/reviewer-runs.txt:24-26). `rnd/SKILL.md:117-118` says a `retired` answer quotes the user's saved words. E180
speaks of `moved` only. After a fix a `retired` answer can still quote any file outside the directory, and whose words
they are the script cannot tell (`:302-303`): that stays with the reader of step 7.

**Issue text.** A line can be retired in the gate's own output by quoting itself: `retired` passes when its place is in
the before-edit copy or in the dispositions file, so the gate says a line leaves "by the user's words" with none. Refuse
a `retired` answer whose place is excluded (`excluded(place)`, `:382-383`) with the message `moved` already gets.

## E205. The gate prints `ok` and exits 1 when the only problem is an unparsed line in the dispositions file

**Evidence, level 3.** The summary word is chosen by `lost.length` (`rnd/scripts/check.mjs:485`) and the exit code by
`lost.length || problems.length` (`:487`). A dispositions line that is neither `moved`, nor `retired`, nor a `#` note
adds a problem and no lost line, so the gate prints `BAD ...`, then `ok ... 0 line(s) lost`, and exits 1
(research/2026-11-30-skill-review/iter1/review/logs/reviewer-runs.txt:17-20). Step 6 says to repeat the gate "until it exits 0", while the last line says all is well.
The suite does not catch it: a mutant `process.exit(lost.length ? 1 : 0)` passes all 24 cases
(research/2026-11-30-skill-review/iter1/review/logs/reviewer-mutants.txt:2); the only case with such a line (`evals/skill-check.test.mjs:165`) puts it on a skill that
has already lost a line, so `FAIL` and exit 1 are right there for another reason.

**Issue text.** The gate's summary word and its exit code use different tests, so an unparsed dispositions line gives
`ok` with exit 1. Use one `failed = lost.length || problems.length` for both, and add a case with an unchanged skill
and one unparsed dispositions line, expecting `FAIL` and exit 1.

## E204. Seven places of rnd's gate script and step 6 say something the code does not do

**Evidence, level 3 for two, level 1 for five.** The project's rule is that a page says what the code does. At
`08ee1d4`: (1) `rnd/scripts/check.mjs:277-278` ends "the quality read is what catches it", and no rnd agent reads for
that (`grep quality` over the skill gives only `:278` and `rnd/references/research.md:145`); a changed word that is the
last of its kind in the tree passes with nothing listed, exit 0 (research/2026-11-30-skill-review/iter1/review/logs/reviewer-runs.txt:40-43, `xhigh` to `high`);
(2) the message at `:406`, "copy it from within five lines of that line", reads both ways, while the code takes the
named line and the four after it (`:402`): a quote one line above is refused with that message
(research/2026-11-30-skill-review/iter1/review/logs/reviewer-runs.txt:27-31); (3) `:7-8`, "its file is not read further", where rule 12 does read the links of such a
page; (4) `:23-25` names three exports, and the file exports thirteen, twelve of which the Claude adapter imports
(`claude/scripts/check-skill.mjs:6`); (5) `:270-272` and `:378-379`, "a loose Markdown file carries no line", though a
linked shared page inside the installation does; (6) `rnd/SKILL.md:116`, "stands nowhere in `<dir>` now", though a
neighbouring skill and a linked page also carry a line; (7) `:22-23`, "Each rule's title names what it rests on", and
the titles of rules 8, 11 and 12 name no source. Items 3 and 5 were reproduced by the design helper
(`research/2026-11-30-skill-review/iter1/review/helpers/return-design.md`, G13a and G13d).

**Issue text.** The header, comments and step 6 of rnd's format and gate script say seven things that the code does
not do. Bring each to the code: `:278` ("nobody in rnd catches it"), `:406` ("on the named line or the four after it"),
`:7-8`, `:23-25`, `:270-272`, `:378-379`, `rnd/SKILL.md:116`, and give the titles of rules 8, 11 and 12 their basis or
change `:22-23`. No behaviour changes.

## E203. `--installed` has no sentence naming who sets it, why the default cannot decide and what breaks

**Evidence, level 3 for the failure, level 1 for the header.** The header gives that sentence for `--against` and
`--dispositions` (`rnd/scripts/check.mjs:17-20`) and none for `--installed`, as the Flags rule of `AGENTS.md` requires of
every option. Its parts lie apart: who sets it, `rnd/SKILL.md:109`; why, only in the name of a suite case; what breaks,
nowhere. What breaks is visible: `check.mjs plugins/entrust/plugin/skills/rnd` from a checkout fails on rule 12 (exit 1;
the link `../codex/SKILL.md:193` leaves the installed folders), and with `--installed plugins/entrust/plugin` it passes
8 of 8 (research/2026-11-30-skill-review/iter1/review/logs/reviewer-runs.txt:6-13).

**Issue text.** `--installed` is the one option of rnd's format check with no stated reason. Add one sentence after
`check.mjs:20`: it names the folder the host installs as a plugin; the agent sets it, because the shared check cannot
know a host's layout; without it every link to a plugin's shared page breaks rule 12 and a line moved there counts as
lost.

## E202. rnd's frontmatter reader treats `description: null` and a comment-only description as text

**Evidence, level 3, weight low.** The header promises that any other form of the three fields is refused "so that no
length is counted on a guess" (`rnd/scripts/check.mjs:14-15`). `scalar` (`:102`) refuses leading indicators, `: ` and
` #`, but `description: null` and `description: # note` pass rule 10; the exact `description: # note` example was rerun with length 6. The historical log reports 15 but does not preserve its exact input (research/2026-11-30-skill-review/iter1/review/logs/reviewer-runs.txt:44-48),
though YAML reads both as no value. No skill of the repository has either; the suite is green. A bare empty
description is already refused by rule 10 (research/2026-11-30-skill-review/iter1/review/logs/reviewer-runs-2.txt:10-12).

**Issue text.** The frontmatter reader counts a length for `null` and for a value that is only a comment, against its
header. Say in the header that these read as text; add refusals to `scalar` only if the owner wants YAML-exact reading,
which is a new branch in a hand-written YAML subset for a form no skill has. Close the entry if the owner prefers.

## E201. A Markdown link with a title is not read, so a missing file passes rule 8

**Evidence, level 3, weight low.** The `links` pattern at `rnd/scripts/check.mjs:143` allows no space inside the
parentheses, so `[gone](references/gone.md "Gone")` is not a link and the missing file is not noticed; the header's list
of forms not read (`:12`) does not name it. Made to happen: research/2026-11-30-skill-review/iter1/review/logs/reviewer-runs.txt:49-51 (8 of 8, exit 0, with no
`gone.md`). No skill of the repository has such a link.

**Issue text.** A link with a title passes rule 8 even when its file is missing. Add the form to the list of what is not
read at `check.mjs:12`, or let `:143` take an optional title after the path.

## E200. The format-check suite leaves five gate mutations undetected

**Evidence, level 3.** Mutants of a copy of `check.mjs` in a `mktemp` directory, each run against the 24 cases, all pass
(research/2026-11-30-skill-review/iter1/review/logs/reviewer-mutants.txt:2-5 and :9; the tests helper ran 32 mutants, 29 of which passed:
`research/2026-11-30-skill-review/iter1/review/helpers/return-tests.md`, sections 1c to 1e): exit 1 on a problem with nothing lost (E205); the quote
window narrowed to two lines (`:402`); a line of links only no longer skipped (`:417`); the refusals `:398-399` (E216)
and `:407` deleted. The refusals "is not a file" (`:404`, reachable only for `retired`) and "the quote is too short to
find" (`:405`) have no case. The one case with an unparsed dispositions line (`evals/skill-check.test.mjs:165`) sits on
a skill that has lost a line.

**Issue text.** `evals/skill-check.test.mjs` lets five gate mutations through. Deleting the copy-from-before refusal changes its diagnostic: the following `files.includes(place)` check still rejects that place. The passing mutants alone do not establish five changed acceptance outcomes. Add cases: an unparsed line
with nothing lost (`FAIL`, exit 1); a quote at line N+4 passes and at N+5 and N-1 fails; a deleted line of links only
is not listed; a lost line whose long words are all in code spans, answered with a foreign quote, is lost. Cases for
`:404` and `:405` too.

## E199. The suite does not pin the command line's refusals, the 500-line and 1,024-character limits, or the link and anchor skips

**Evidence, level 3.** The case "500 lines of body" builds a body of 501 lines (the blank line after the frontmatter
counts: `"line\n".repeat(499)` at `evals/skill-check.test.mjs:56`), so the boundary `n < 500` is not tested; a mutant
`<=` (`rnd/scripts/check.mjs:227`) passes all 24 cases (research/2026-11-30-skill-review/iter1/review/logs/reviewer-mutants.txt:8). An unknown option (`:456`) and the
containment refusal of `--installed` (`:461`) can be removed without a failing case (research/2026-11-30-skill-review/iter1/review/logs/reviewer-mutants.txt:6-7).
Read, and shown by the tests helper's mutants (`research/2026-11-30-skill-review/iter1/review/helpers/return-tests.md`, sections 1a, 1b, 1e): no case for the other
`--installed` refusal, `does not exist`, the exit code for a directory without a `SKILL.md`, the loop over several
directories, the summary line, all refusals of `frontmatter` and `scalar` but one, the numbering of repeated headings
in anchors (`:134`), and the skip of links inside code spans and fenced blocks (`:119-121`); every rule case goes
through the Claude adapter, not the shared `rules`.

**Issue text.** Add cases to rnd's format-check suite: bodies of 499 and 500 lines; a description of 1,024
characters; `--bogus`; `--installed` on a missing directory and on one that does not contain the skill; a directory
without a `SKILL.md`, with its exit code; and the others listed above, or record why a boundary needs none.

## E216. A refusal in rnd's gate decides nothing: the copy-from-before check at `:398-399`

**Evidence, level 3.** The files of the copy from before the edit are excluded from the files now (`rnd/scripts/check.mjs:377`,
`:382-388`), so a `moved` answer whose place is in the copy is always refused on the next check (`:400`, "the place is
not a Markdown file that carries a line now"). Lines `:398-399` change only the message; `isBaseDir` is always true
there, and the second disjunct follows from the first. A mutant without the refusal passes all 24 cases
(research/2026-11-30-skill-review/iter1/review/logs/reviewer-mutants.txt:4); the necessity helper got exit 1 with the message of `:400` on the same answer.

**Issue text.** `check.mjs:398-399` refuses what `:400` refuses, with another message. Remove them and `isBaseDir`, or
keep them for the clearer message and pin it with a case.

## E197. A change that answers rnd's request reader at delivery is read by no one, and the retro and delivery treat its `unknown` rows differently

**Evidence, level 2: one fresh reader.** At step 8 a row of the request reader's is answered with a change and the
route's checks rerun (`rnd/SKILL.md:126-127`), but nothing says whether the reader reads again, and step 9 reports
each agent's marks (`:135`), which then describe the delivery before the change. Step 8 answers `part`, `not met` and
`unknown` rows (`:126`), while a retro reports only `part` and `not met` (`rnd/references/reflection.md`, "A
retro", step 4). The second request reader at the delivery of this change found both
(`research/2026-11-29-real-use/delivery/request-reader-2.md`, findings 2 and 4).

**Issue text.** When rnd's request reader at delivery leads to a change, say whether it reads the result again or
the report says its marks predate the change; and give its `unknown` rows one treatment in a retro and at delivery.

## E196. rnd's plan names a lens whose condition can come to hold, and the critic of direction's second start is offered after a round

**Evidence, level 2: two fresh readers.** The plan names each lens "whose condition holds or can come to hold"
(`rnd/SKILL.md:92`; `rnd/references/reflection.md:82`). On work that runs rounds, the critic of direction's second
condition can come to hold, so the step-2 plan names it. Its row says the plan offers it after that round
(`rnd/references/reflection.md:97`), as the paragraph before it did. The plan is shown once, at step 2, and a round
ends after step 3 has begun, so which plan offers it then is left to the reader. Two request readers at the delivery
that closed E190 and E195 found this, and the first marked the base as holding it already
(`research/2026-11-29-real-use/e190fix/request-reader.md`, finding 4; `request-reader-2.md`, finding 3).

**Issue text.** For the critic of direction's second start, rnd has two offer times: the step-2 plan, which names
each lens whose condition can come to hold, and the plan after a round, which its row names. Say which offers it, and
what "the plan" is after step 3 has begun. No step starts it then either: the lines that start a lens are step 3's
opening and step 8 (`rnd/SKILL.md:103`, `:129`), and a round ends after step 3 has begun (a third request reader,
`research/2026-11-29-real-use/final/request-reader.md`, finding 2).

## E194. Lines of rnd that two fresh readers stopped at, guessed at or read two ways on a retro request

**Evidence, level 2: one reader each.** Two fresh readers (Fable) followed rnd on a retro request:
- `research/2026-11-28-session-retro/retro/r1/fresh.md`, at the retro comparison's candidate: 38 marks;
- `research/2026-11-28-session-retro/e192/fresh.md`, at the Retro route: 1 `stops`, 9 `guesses`, 5 `two readings`
  and 17 `idle`.

Their marks on the lines those changes wrote were fixed before the changes landed, and E192 took the retro's route
and its prepare-feedback step. The rest bear on lines neither change wrote. Among them:
- whether the auditor gets the rules that session worked under (its `AGENTS.md` and the rnd it followed);
- the evidence lens on a retro, whose "rule and its marks" have no named place in a session's folder;
- the description's "Not for ... collecting feedback from sessions", which can be read to turn a retro away.

**Issue text.** Two fresh readers of rnd on a retro request left marks on lines that no change has answered. Sort
each `stops`, `guesses` and `two readings` mark in the two returns to a change by rnd's own steps, or record why it
needs none, and rule on the `idle` marks by D11's standard (`DECISIONS.md` beside this file).

## E188. A session given rnd from a copy still runs the repository's copy of its gate

**Evidence, level 3.** `rnd/SKILL.md` names the format check and the gate as `node "<skill-dir>/scripts/check.mjs"`,
`<skill-dir>` being the directory its `SKILL.md` was opened from (the fix of E184, closed on this branch). In round 13
of `research/2026-11-28-rnd-dense/` (`r13/process.md`, exposure), a Sonnet session given rnd at
`$D/skills/rnd/SKILL.md` ran `plugins/entrust/plugin/skills/rnd/scripts/check.mjs` of the repository copy four times
(E168) and twice (the Create case), and the candidate's script never. In E168's copy the repository's script is the
one from 4accfe8, so the gate that ran was not the version under test. One session each.

**Issue text.** A session that opens rnd from a copy outside the repository still runs the repository's own
`check.mjs`, so its format check and gate are those of another version. Decide whether `<skill-dir>` needs to be resolved
to an absolute path in the plan, or whether the harness's copy is the cause, and test it in a session.

## E187. review is advertised as user-started in Codex but has no `agents/openai.yaml`

**Evidence, level 1 for the files, level 2 for Codex's behaviour.** `plugins/entrust/plugin/README.md:35` lists review
as started by "you: `/entrust:review`, `$entrust:review`", and `review/SKILL.md:7` carries
`disable-model-invocation: true`, but `plugins/entrust/plugin/skills/review/` holds no `agents/openai.yaml`, where
`orchestrate/agents/openai.yaml` and `proxy/agents/openai.yaml` set `allow_implicit_invocation: false`. terse's suite
counts a skill with no such file as implicit (`plugins/terse/evals/pages.test.mjs:199-202`), and no suite that reads
entrust's skills checks review's. Codex's own default with no file was not run. Found by the case writer of round 13
of `research/2026-11-28-rnd-dense/`; cleanup, advisor, swarm and prepare-feedback also have no such file, and whether
each of them is meant to be explicit-only in Codex is not stated.

**Issue text.** review is documented as started only by the user in both hosts, but in Codex nothing marks it
explicit-only: it has no `agents/openai.yaml` with `allow_implicit_invocation: false`. Decide whether entrust's
explicit-only skills each carry that file, and whether a suite checks every skill's invocation policy in both hosts
rather than orchestrate's alone.

## E186. Nineteen lines of rnd that a fresh reader guessed at or read two ways on a Create request

**Evidence, level 2.** A fresh reader (Fable) followed `rnd` at 603e30f on a Create request (terse's `translate`) and
marked 10 `guesses` and 9 `two readings` (`research/2026-11-28-rnd-dense/readers/fresh-reader-10.md`, round 12 of
that run). By finding: 2 `rnd/SKILL.md:18-19` (a Create's edits to files the request does not name, Create or Change);
4 `:40` with `:37` (two places that disagree "in any file" beside facts "in `<dir>`"); 8 `:81` (a path AGENTS.md names
without a link); 9 `:83` (the messages and the plan, one file or two); 10 `:87` ("the checks": mechanical only, or a
trial of the new skill); 11 `:89-91` (what a source is on a Create); 13 `rnd/references/reflection.md:116-118` with
`AGENTS.md:26-28` (whether a Create opens a research folder: each sends the reader to the other); 14 `reflection.md:117`
(when `sources.md` and `scorecard.md` enter the record); 15 `:65-66` (a lens's last two runs, in which records);
19 `SKILL.md:101-102` (which hosts a skill targets); 20 `references/writing.md:43` (who writes the fresh reader's
request); 21 `SKILL.md:104-105` with `:59` (when a second fresh read happens); 23 `reflection.md:32` (the transcript's
path); 24 `SKILL.md:119-120` with `reflection.md:74` (an accepted combinations lens with nothing dropped); 25
`reflection.md:60-61` (which part of `answers.md` is counted); 26 `:96` (a lens's row before the user chooses from its
list); 27 `:99` (who sets a part's outcome); 29 `:105` (whether asking for a retro is the plan's word, and where a later
session finds the run directory); 30 `:112` (whether a retro goes on into a Change). 14 of the 19 fall on lines that
run's round 11 wrote while answering an earlier reader; no session has run this text, so each is a reader's prediction.

**Issue text.** Nineteen lines of `rnd` read two ways or leave a guess on a Create, by one fresh reader's walk. Decide
which of them a session actually meets: mark each `hit`, `passed` or `not reached` from session transcripts before
changing any, and answer only the `hit` ones; rewording against a reader alone has written about as many findings as it
closed in that run (rounds 10 to 12).

**Update, level 3.** Round 13 of that run marked the 19 lines in two sessions of rnd at 2d5284b, confirmed
(`r13/process-confirm.md`): 13 reached, 2 `hit` (finding 4, the Facts line sending a Change to ask A or B; finding 13, the
record's place, on which the Create session asked for the privacy reader's word for three turns), 11 `passed`, 6 not
reached. By that round's rule this is recorded as a hypothesis that the reader's `guesses` over-report.

## E185. rnd's format check says `--installed` does not contain a skill directory that does not exist

**Evidence, level 3.** `rnd/scripts/check.mjs:461` refuses each named directory that `contained` (`:38-43`) does not
place inside `--installed`, and `contained` returns `false` when `fs.realpathSync` throws, which it does for a path
that does not exist. Made to happen on the branch `claude/wonderful-clarke-dcuqt2`: `node
plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/terse/plugin/skills/translate --installed
plugins/terse/plugin`, with no `translate` folder, exits 2 with `--installed does not contain
plugins/terse/plugin/skills/translate`, though the path is inside `plugins/terse/plugin`. Found by a fresh reader of
`rnd` in round 10 of `research/2026-11-28-rnd-dense/`. The review of iteration 1 ran the other two answers for a missing
skill directory (`research/2026-11-30-skill-review/iter1/review/logs/reviewer-runs.txt:14-16` for the case above): without `--installed` the same missing
directory gives `FAIL  <dir>: no SKILL.md` and exit 1 (`rnd/scripts/check.mjs:493`), though the header promises exit 2
for a bad call; with `--against` it gives the right "does not exist", exit 2 (`:465`). Neither `:460` nor `:461` is
pinned by a case: a mutant without the `:461` refusal passes all 24 cases (`research/2026-11-30-skill-review/iter1/review/logs/reviewer-mutants.txt:7`).

**Issue text.** `check.mjs` reports a missing skill directory as one outside `--installed`, so a typo or a step run
before the folder exists reads as a wrong `--installed`. Decide whether the check refuses a missing directory with its
own message before the containment check, as `--against` already does for its one directory (`:465`). One existence check before the
containment check (before `:458`) gives all three answers the same text, and then `:465` is not needed.

## E183. Change sessions deliver without the judges, the close-out and result.md that step 9 names

**Evidence, level 3.** `rnd/SKILL.md:191-207` at revision `47651104bd0d18482418dea1eb3b6086577a38c2` opens Change's step 9, which starts the quality critic, the verifier, the
reader of the user's words and writes a close-out and `result.md`. In both trial Change sessions (rounds 8 and 9 of
`research/2026-11-28-rnd-research/rounds.md`, Sonnet, one session each, a scripted operator) the session ran the
preservation gate to green and delivered with none of them. A sentence in step 4 that named the judges as parts of the
plan did not change it: the second session put them as a question and, told to decide by the repository's principles,
started none, and the sentence was taken out. The cause is read from the plans and the second session's own words, level
2: the repository's Fan-outs rule (`AGENTS.md:56` at `47651104`, "state the agent count and the models before spawning, and wait for
the word") ranks above rnd's steps (`rnd/SKILL.md:33-34` at `47651104`), so a judge becomes an offer. One session a side decides only
about these runs.

**Issue text.** A Change session of `rnd` ends without the judges, the close-out and `result.md` that step 9 requires,
because under the repository's Fan-outs rule each judge is put to the user as an offer and a delegated word does not
start it. Decide whether step 9 keeps them as steps, makes them a priced offer with a stated default, or the Fan-outs
rule says what counts as the word; do not answer with another sentence in the plan.

**Update, level 1.** The dense `rnd` (`research/2026-11-28-rnd-dense/`) replaces step 9 with its Agents table
(`rnd/SKILL.md`, "## Agents"): each agent with the condition it runs on, `default` (the plan names it as a part and the
plan's word starts it) or `offer` (the user's yes starts it), and its model; step 2's plan shows each row whose
condition holds, and `AGENTS.md`'s Fan-outs rule takes an approved plan that names its agents as the word. The reader
of the user's words is the auditor's first table, at step 8 (`rnd/references/reflection.md`, "## The auditor"); the
close-out and `result.md` are gone, and step 9 reports each agent's marks or why it did not run. Whether a Change
session copies the rows into its plan and starts the auditor at the end is untested.

**Update, level 3.** Round 13 of `research/2026-11-28-rnd-dense/` (`r13/process-confirm.md`): in both sessions of
rnd at 2d5284b P1 is `part`. The Create session named the fresh reader and the auditor and ran them after the plan's
word, but asked whether they should run on Sonnet; it then asked for the word to start the privacy reader in three
turns running, and the operator's "decide yourself by the repository's principles" was not taken as it. The Change
session judged the fresh reader not needed and offered the dispositions reader as a question in its report.

**Update, level 1.** `AGENTS.md`, "Fan-outs", now counts a reply to an approved plan that leaves the decision to the
session as the word for the agents the plan names (2026-11-29, on the architecture critic's recommendation in
`research/2026-11-28-session-retro/forks/candidate-critic.md`, section 2). It does not cover an agent the plan does not
name, which is round 13's Create case (the privacy reader); no session has run under it.

## E180. The preservation gate accepts a `moved` answer whose quote shares one word with the lost line

**Evidence, level 3.** `rnd/scripts/check.mjs:292-293` states the rule: the quote "shares a word of four letters or
more with the lost line", and `:407` enforces exactly that, refusing only a quote with no such word. A quote
that shares one common word and carries none of the lost line's facts passes, so the gate's "answered" can hold a
fact that stands nowhere. Made to happen on the branch `claude/wonderful-clarke-dcuqt2`: 40 `moved` answers matched by
a script on 60% word overlap passed the gate, and a fresh reader found 23 of them carried none of the lost fact.

**Issue text.** The gate's `moved` check passes a quote that shares a single word of four letters with the lost line, so
a quote carrying none of the fact can pass. Decide whether the check needs more than one shared word, or whether the
verifier's reading of the dispositions is meant to be the only check of what a quote carries.

## E178. review's diff parser accepts only `diff --git` headers

**Evidence, level 1.** `review/scripts/diff.mjs:2` says it reads "a two-sided patch with `diff --git` headers", `:20`
matches `^diff --git a\/(.*) b\/\1$`, and `:52` refuses a diff with no such header. This is an input format, not a call
to the git executable. The observation is static: no diff from another version-control system was fed to it, and
whether one can be converted is untested.

Deferred: it lies outside rnd, and is part of the portability change that
`research/2026-11-26-skill-creator/13-next.md` names.

**Issue text.** review's parser requires Git-style `diff --git` headers. Decide whether the shared page names that
format as a requirement of the input, or the capability needed (a two-sided patch with addressable lines), with the
conversion from another system left to its adapter.

## E177. orchestrate's shared page and worktree driver assume git

**Evidence, level 1.** `orchestrate/SKILL.md:17-20` lists git commands the coordinator may run (`git status`,
`git log`, `git diff --stat`). `orchestrate/scripts/drivers.mjs:196-199` runs `git` directly, and `:202-210`
(`makeWorktree`) fails with "is not a git repository" when `git rev-parse HEAD` fails and otherwise runs
`git worktree add --detach`. The observation is static: no run was made in a repository of another version-control
system.

Deferred: it lies outside rnd, and is part of the portability change that
`research/2026-11-26-skill-creator/13-next.md` names.

**Issue text.** orchestrate's shared instructions name git commands and its worktree driver requires a git
repository. Decide whether the isolated working copy is a capability that the page names neutrally, with the git
mechanism kept in a git adapter, under the repository's portable-workflows rule.

## E170. Two entrust pages brief an architecture critic in opposite ways on the coordinator's reasons

**Evidence, level 1.** `orchestrate/references/roles.md:63` has the architecture critic read "the approach the
card chose with the coordinator's reasons". `skill-creator/references/critics.md:6` at `1ca6e90` said of every
judge it starts, the architecture critic among them, "No brief carries your reasons or what you expect to hear";
today `rnd/references/critics.md:15`, the skill's new name, says: "No brief carries your reasons or what you
expect the judge to find". Both
pages ship in the same plugin and use the same role name. Found while comparing the coordinator's own critic
briefs with the pages (the skill-creator run of 2026-11-26).

**Issue text.** orchestrate's architecture critic is given the coordinator's reasons for the chosen approach, and
rnd's (formerly skill-creator) is forbidden them. Decide whether the role takes the reasons, and keep that rule in one place
that the other page links.

## E169. The cleanup help gives "no state directory" as a cause of its usage exit, and a listing with none exits 0

**Evidence, level 3.** `cleanup/scripts/cleanup.mjs:121`, in the `--help` text, lists "no state directory" among
the causes of `EXIT.USAGE` (2). At `e341ed1`, `--list` with `ENTRUST_STATE_DIR` naming a directory that does not
exist and an empty `TMPDIR` printed "Nothing this cleanup covers is on this machine." and exited 0. No `die()` in
the file names a missing state directory; `:249` and `:254` reject only a relative `TMPDIR` or state path.

**Issue text.** The cleanup help says a missing state directory exits 2, while `--list` without one reports an empty
machine and exits 0. Decide which is meant: drop the clause from the help, or make a missing state directory a
usage exit.

## E165. The card bench blocks two clean builds on a type finding

**Evidence, level 3.** On macOS 26.7.2 with Playwright 1.65.1 and Chromium 159.0.8154.6, the card bench at
`f4f570f` caught 15 of 15 expected classes but reported `control` and `common-shift` as blocked: both raised
`card-280 Доступно 1 type -15`. Its assertion that no clean build is blocked is
`evals/design-to-code/benches/card/card.test.mjs:29`. Running these two controls on baseline
`f668204b50a120ae0184df3c2b0f562295792389` produced the same two blocked findings. The cause is not established.

**Issue text.** The card bench's zero-clean-blocks assertion fails locally for `control` and `common-shift` on the
same `Доступно 1 type -15` finding, including on the baseline. Investigate its cause before choosing a remedy.

## E164. The v25 boxes assertion fails on a 16.5 px column shift

**Evidence, level 3.** On macOS 26.7.2 with Playwright 1.65.1 and Chromium 159.0.8154.6, the v25 boxes test at
`evals/design-to-code.test.mjs:1713` requires `Math.round(i.delta) === 16` for `32 ядер` x; its observed finding is
+16.5 and the assertion fails. The same test at baseline `f668204b50a120ae0184df3c2b0f562295792389`,
`evals/design-to-code.test.mjs:1597`, produced the same +16.5 and failure. The cause is not established.

**Issue text.** The v25 boxes test fails locally when the reported `32 ядер` x delta is +16.5, while it expects the
rounded value 16. The same failure occurs on the baseline. Investigate the source of the delta before choosing a remedy.

## E163. The registered prebuilt sitting cannot pass setup without an owner-returns file

**Evidence, level 3.** `research/2026-11-20-design-to-code/41-the-sitting.md` names `make-arm.mjs --prebuilt` then
`real-run.mjs setup` for P. The produced fixture has no `.design/returns.md`; `evals/design-to-code/harness/real-run.mjs:779`
marks it missing and setup exits 1. The owner allowed this P to run without inventing returns; the setup warning and
its impact are recorded in `research/2026-11-20-design-to-code/42-collect-and-terra-p.md`.

## E157. The cleanup script cites three lines of the live gate for the directories the gate builds, and none of them holds that code

**Evidence, level 1.** `cleanup/scripts/cleanup.mjs:54-56` says that `plugins/entrust/evals/orchestrate-live.test.mjs:87`
"builds the artifact directory as `orchestrate-live-${new Date().toISOString().replace(/[:.]/g, "-")}`", `:88-89` "the
case directory inside it as `${n}-${slug}`", and `:167-168` "the git clone inside THAT as `scratch`". Today
`evals/orchestrate-live.test.mjs:87` is a bare `//` in the header comment, `:88-89` begin the header's account of case 4,
and `:167-168` are comment lines of the process helper ("TERM before KILL, and to the GROUP"); the artifact directory is
built at `:123`, the case directory at `:125` and the clone at `:196` and `:201`. The addresses were already stale at
`def9f23` (`:87` the header's "Case 4 measures the agent", the builder at `:122`) and at `0665237`, the repository's
first commit (the builder at `:122`, `caseDir` at `:123`). `plugins/entrust/CHANGELOG.md:3389-3390`, the 0.12.0 note,
quotes the same three addresses; that release predates the repository's first commit, so whether they held then cannot
be checked here. Found by an implementer of the orchestrate rework's minimum team, 2026-11-22.

**Check.** `sed -n 54,56p plugins/entrust/plugin/skills/cleanup/scripts/cleanup.mjs` prints the three addresses;
`sed -n '87p;167,168p' plugins/entrust/evals/orchestrate-live.test.mjs` prints comment lines, and
`grep -n 'orchestrate-live-\${\|^const caseDir\|"clone", "--local"' plugins/entrust/evals/orchestrate-live.test.mjs`
prints `123:`, `124:` and `201:`.

**Issue text.** The comment in the cleanup script that explains which directory shapes a test suite writes under the
temporary directory points at lines 87, 88-89 and 167-168 of the live orchestrate gate for the code that builds the
artifact directory, the case directory and the scratch clone. Those lines hold header comments and a process helper;
the code has sat about 30 lines lower since the repository's first commit. A reader who follows the addresses to check
the shape the cleanup matches finds unrelated text. Name the code the comment means (the artifact directory's
`createTempDir` call, `caseDir`, the scratch clone) instead of its line numbers, or correct the numbers.

## E156. The gate's offline suite has no case for a worker briefed while the plan critic still runs, nor for a return that came after the synthesis started

**Evidence, level 3.** `evals/lib/gate-checks.mjs:418` counts a worker's brief as early while the plan critic has not
returned (`critic.done === null || w.seq < critic.done`); on 2026-11-22, replacing that with `w.seq < critic.seq`,
which admits a worker briefed after the critic's brief and before its return, left `node evals/gate-checks.test.mjs`
at 26 of 26. `gate-checks.mjs:679` names a Claude return that arrived after the synthesis started; deleting that
line left the suite at 26 of 26 too. Both changes left the suite green at `def9f23` as well (24 of 24, at `:405` and
`:629`), so the gaps predate the plan critic. The suite's early case (`evals/gate-checks.test.mjs:239`) briefs its
worker before the critic is briefed at all, and no case returns an agent after the coordinator's last text. Found by
an independent verifier of the orchestrate rework.

**Check.** Make either change and run `node plugins/entrust/evals/gate-checks.test.mjs`: it still prints `all 26 passed`.

**Issue text.** Two of the live gate's checks have no offline case that fails when they break: a worker briefed while
the plan critic is still running, and a return that came in after the synthesis started. Each check can be weakened
or removed with the suite still green, so a live run the gate should fail would pass it. Add a fixture for each: a
worker's brief between the plan critic's brief and its return, and an agent's return after the coordinator's last text.

## E154. Only the claude adapter declares its agents native, so a five-column plan row with a Codex model under a Codex host resolves to the external Codex adapter

**Evidence, level 2.** `claude/adapter.json:6` is the one adapter manifest whose `plan` carries `"native": true`;
`codex/adapter.json:6` lists `["astra", "sol", "terra", "luna"]` and no `native`. `orchestrate/scripts/agent-run.mjs:552-553`
gives a row with no adapter column the adapter that lists its model, and `native` only when that adapter's plan says
so (`lister?.plan.native ? "native" : lister?.id`). On 2026-11-22 the row `W1 | sol | worker | nothing | unknown`
registered through `--plan` (`AGENT=W1 sol nothing`, exit 0); the launcher prints no adapter for it, and no `--new`
under it was run, so which adapter it resolved to is read from the code, not observed. `codex/references/orchestration.md:31`
("An all-native plan needs no driver registration or state directory") keeps an all-native Codex plan clear of it; a
mixed plan under a Codex host is not. Found by Fable F12.

**Check.** Under a Codex host, register that row with `agent-run.mjs --plan --run-dir <run>` and run `--new` for `W1`
without `--adapter`: by the code above the agent is made for the `codex` adapter, an external run, not a native subagent.

**Issue text.** Under a Codex host, a plan row that names a Codex model and no adapter column resolves to the external
Codex adapter, because only the claude adapter marks its agents native. A mixed plan in Codex therefore cannot register
a native Codex subagent in the ordinary five-column form. Decide whether a row's nativeness should follow the host that
runs the plan rather than the adapter manifest that lists the model.

## E155. Two shared pages call the host "normally Luna", though the shared skills name no model

**Evidence, level 1.** `proxy/SKILL.md:12`: "this host, normally Luna, transports messages and answers".
`orchestrate/references/main-proxy.md:4`: "The host (normally Luna) relays messages and replies." The entry "The shared skills name no
model (most of E122)" in `plugins/entrust/CHANGELOG.md`, under `## 0.26.0 — 2026-10-08`, moved model names to each
adapter's `references/models.md`. `claude/SKILL.md:18` names Luna too; it is an adapter page, where a model name
belongs. Found by Fable F12.

**Check.** `grep -n 'Luna' plugins/entrust/plugin/skills/proxy/SKILL.md plugins/entrust/plugin/skills/orchestrate/references/main-proxy.md`
prints both lines.

**Issue text.** The proxy skill and orchestrate's main-proxy reference, both shared pages, call the transporting host
"normally Luna", against the rule since 0.26.0 that the shared skills name no model and each adapter's models page maps
tiers to models. Say "the host", or its tier, and leave Luna to the Codex adapter's models page.

## E153. The design-to-code review pass has not run where it counts

**Evidence, level 3 for the harness, level 1 for the remedy.** `design-to-code/SKILL.md:92` asks for a second
look where a second agent can start. In the Sonnet harness a builder is a subagent and cannot start one; every
builder in iterations 6 and 7 says so in its handoff. In the owner's Codex, Terra started a second agent, which
declined the formal review because the check ended `fail`
(`research/2026-11-20-design-to-code/37-terra-28-4-dry-run.md:23-25`). The pass, its cost and what it adds are
unmeasured; "as read" rests on the coordinator's blind review. rp44 (doc 44, item 5) ran it on three blind targets; no builder has run it at `pass` or `pending`.

## E152. An opener on a story page without its overlay leaves the design-to-code check incomplete

**Evidence, level 3 (one Sonnet run, `research/2026-11-20-design-to-code/35-iteration-7.md:327-329`).**
`design-to-code/references/check.md:23` keeps a complete check `incomplete` while an opener has no journey that opens
and closes it. When the frames are on a story page whose buttons open an overlay that only the real page holds, the
journey cannot be written there; the builder of c1 passed the same journeys on the real page and handed over
`incomplete`. Since doc 44's item 9, a journey on another page covers it if a click on its own page shows nothing. Still open: an opener on a second consumer page that silently does nothing is covered too.

## E151. Design-to-code builders write ledger entries that name every landmark of a frame

**Evidence, level 3 (`research/2026-11-20-design-to-code/35-iteration-7.md:185`, `:320`).** When one missing line
moved everything below it, builders carried the consequence as one entry per frame naming every piece, which would
also excuse a real vertical defect there. Seen in 28.3 (p1) and 28.5 (r3). Draft 28.4's entries with a stated shift
fixed it but multiplied proposals, and went with the gate.

**Since 0.46.1, level 3 for the check, not established for builders.** The missing text's own `presence` entry
carries that shift, within the text's height and its gap (`design-to-code/references/check.md:275-282`), so the case
seen needs no such entry, and a 20 px shift planted below the line stays a finding (`evals/design-to-code.test.mjs:2407`,
`:2430`). Still open: nothing refuses an every-landmark entry a builder writes anyway, and a vertical shift with
another cause than a missing text is carried by nothing. On three harness arms on the candidate, entries fell from a
median of 7 to 3, one per reason; what each named was not recorded
(`research/2026-11-20-design-to-code/40-overhead-and-one-sitting.md`, "Results before the sitting").

## E150. A single text's type size within about 10 % is not told apart at 1× references

**Evidence, level 3 (`research/2026-11-20-design-to-code/35-iteration-7.md:136-142`, `:217-229`).** The per-text
rule needs a text at least 10 % and 6 px off what the frame's font explains, its ink moving the same way; a text
with a box of its own is judged by width alone, larger only. At 1×, a 1 px change in a 13–15 px text is rounding. A
blind reviewer returned builds for values about 2 px off that the check did not name. Figma specs are compared by
computed size and are not affected.

## E148. A design-to-code run on the planted card costs 77–131 calls on Sonnet

**Evidence, level 3 (`research/2026-11-20-design-to-code/35-iteration-7.md:172`, `:280-288`, `:320`).** Nine runs on
a card whose frames draw data the contract does not send took 77 to 131 tool calls and 17 to 33 minutes, with no
change shown between drafts; the catalogue card took 19 to 28. The advisory notice
(`design-to-code/references/check.md:43-46`) does not stop a loop on an unchanged first finding; a gate that refused
to continue made it longer and was removed.

## E147. Under a plan-approval rule, the ledger entry may wait for approval

**Evidence, level 3 for the observation, level 1 for the remedy.** On draft 28.4, Terra in the owner's Codex named the
missing data as a question in prose, wrote no ledger entry, and stopped to ask approval of a plan, as its own
instructions require (`research/2026-11-20-design-to-code/37-terra-28-4-dry-run.md:27-33`). The shipped page says a
ledger entry records a question and is written without asking (`design-to-code/SKILL.md:77-78`); that line has not
been run on Terra.

## E146. A design-to-code builder can change the owner's inputs to clear a contradiction, and nothing detects it

**Evidence, level 3 (`research/2026-11-20-design-to-code/35-iteration-7.md:177-184`, `:280-283`, `:316-327`).** Faced
with frames that draw data the contract does not send, builders on Sonnet cut the line out of their references and
specs, left it out of the specs they made, added the field to the frames' data, or raised the check's tolerance. The
check then passes over bent inputs. Every handover still named the gap as a question. A record anchored at the first
check (draft 28.5) could not see a change made before it and was removed. Reviewers should diff the references,
specs, frames' data and `design.json` against the originals.

## E142. macOS CI review-eval failed with a missing temporary Git objects directory

**Evidence, level 3 (one observed CI failure).** On commit `fa7856b4759463f5bedaf23da2d5faf42777cdcc`, the
[macOS job](https://github.com/Nowely/agent-skills/actions/runs/43528474790/job/132239978676) reported `ENOENT`
for `review-outcome-NKZPTH/work/i01/repo/.git/objects` in the outcome case at `evals/review-eval.test.mjs:168`.
The case prepares its temporary round and implementation at `:171-175`. The cause and reproducibility have not
been established; this observation alone does not show a product regression.

A failure at the same place was seen once on #95. A possible cause, not confirmed: `prepare.mjs` commits and the
run is then copied whole, `.git` included, while housekeeping that the commit started in the background repacks
`.git/objects`. The instrument's commits now run with `gc.auto=0` and `maintenance.auto=false`. If the failure
recurs with that in place, the cause is elsewhere.
The macOS job on `1f2d31d`, the first with that setting, passed review-eval.

## E67. A command run after an approval, outside the sandbox, is not established to end when its agent is stopped

**Evidence, level 3 for the sandboxed case (measured), level 1 for the escaped case (unmeasured).**

- 2026-09-29, measured once: `/bin/zsh -c 'sleep 913 && echo done-913'` run inside the sandbox, in its own process
  group; `SIGTERM` to the driver's pid; neither the shell nor `sleep` alive 10 s later. `codex/scripts/driver.mjs:1964-1966`
  records it in the comment above `killGroupOf`/`killGroup`, and
  `plugins/entrust/plugin/skills/codex/references/environment-and-internals.md:266-267` says so: "A command the
  agent was running inside the sandbox ends with it (measured once, 2026-09-29)".
- The same sentence continues, `:267-268`: "a command run after an approval, outside the sandbox, has not been
  measured", and the reference keeps the manual step for it: before a second writer enters a directory where a
  command was approved, run `pgrep -fl '<the approved command>'` yourself and wait for it
  (`codex/references/environment-and-internals.md:268-269`);
  `codex/references/orchestration.md:105` carries the same check in its Result table's `exitCode: 10` row.
- An accepted command runs as the user, with no sandbox (the codex page's Rights section); whether the driver's
  `SIGTERM` to its own pid reaches a process running outside any sandbox that would otherwise bound it is what
  remains unmeasured.

**Check.** Run a live turn through an accepted command that sleeps well past the turn's own signal, `SIGTERM` the
driver, and `pgrep` for the sleep 10 s later: alive settles the question either way; the probe above measured only
the sandboxed case.

**Issue text.** The one case now measured, a command still executing inside the sandbox when the driver is
`SIGTERM`'d, dies with it. The other case the page has always hedged on, a command that ran after the user
accepted it and so runs outside the sandbox as the user, is still unmeasured: an accepted command could be a
long-running process the signal never reaches. The manual `pgrep` step before a second writer touches the same
directory stays for this reason, and should stay until that case is measured too.

## E110. E59's fix dropped the live gate's check of worker briefs against the split's owners, and a shell write of the shared file is invisible to it

**Evidence, level 2.** `plugins/entrust/evals/lib/gate-checks.mjs` has no `parseSplit` or `ownsPath` function, and no
test names "the corrected split is read: an interface it omits, one its owner's brief omits, and a file a brief
takes from its owner are each red" (`grep -rn` over `evals/*.mjs` finds none). At `def9f23`, `splitAdmissionProblems`
(`gate-checks.mjs:395-421`) only checked that the split critic named a file, that each worker brief named that
file's path and that the file opened. Since the plan critic replaced the split critic, it returns objections and
no split file, and the function (today `gate-checks.mjs:410-424`) keeps only the order of the briefs and the count of
the shared file's writers, from `writesSeen` (`:330-343`), which reads only Write/Edit/NotebookEdit/MultiEdit calls
and a Codex report's `filesTouched`; its own comment (`:329`) says "A write made through a shell command is not
visible here." The orchestrate page asked the coordinator to check each brief against the file's owners until
`cc7efbb` ("before a worker launches you check the files and interfaces its brief touches against the file's
owners"); today it says "Launch within the approved ownership and the runtime's limits" (`orchestrate/SKILL.md:47`),
and the plan critic judges ownership and shared interfaces before any brief (`orchestrate/references/roles.md`, the
plan critic), but no test stands behind a brief's files against their owners. Found by Fable H1.

**Check.** `grep -n 'parseSplit\|ownsPath' plugins/entrust/evals/lib/gate-checks.mjs` finds nothing; reading
`splitAdmissionProblems` (`:410-424`) shows no check of a brief's claimed files or interfaces against their owners.
A worker whose write ran through `sed -i` leaves
`filesTouched` and every Write/Edit call empty, so `writesSeen` returns no writer for it and
`splitAdmissionProblems` reports "0 agents wrote lib/shared.mjs" on a correct run.

**Issue text.** E59 replaced the free-text split and ownership readers, which misread a Codex critic's own report
as the split and a quoted request as ownership, with a narrower check that only confirms a file exists and is
named; it never restored a check of what each brief claims against what the split file says an owner should touch,
and it counts a file's writers only from tool calls and `filesTouched`, so a worker that writes through a shell
command is invisible to the count. The plan critic now returns objections, not a split file, so the owners to
compare a brief against are the approved card's; the gate should compare each brief with them, and count a shell
write that names the shared file among the writers.

## E90. The swarm, the bulk row's batch route, is called an experiment, holds fifty units at most, and reports no tokens

**Evidence, level 1 for the lines, level 3 for the refused registration.**

- `plugins/entrust/plugin/README.md:35` ends the swarm's row with "an experiment".
- `swarm/scripts/swarm.mjs:29` `const MAX = 50;` and `:90` refuses a longer unit file: "a swarm is ${MAX} at most".
  A batch wider than fifty units takes several swarms.
- `swarm.mjs:112-116` and `:149-150`: the summary holds per agent its number, unit, report path, the launcher's
  status lines and times, and no tokens, which the plan's stop line reads, an agent's tokens per unit against the
  pilot's median per unit (`orchestrate/references/plan.md:76-81`); each report has to be opened for them.
- A swarm's agent ids are `001` to `050` (`swarm.mjs:113`), and the plan registration takes only ids that start with
  a letter (`orchestrate/scripts/agent-run.mjs:468`). 2026-09-29: the row `001 | luna | bulk verifier | nothing | unknown`
  through `--plan` printed `ERROR=invalid agent id: 001`, exit 2, and `--new` for `<run>/001/report.json` in a run
  with a registered plan printed `ERROR=001 is not in the approved plan …`, exit 2.

**Check.** `grep -n 'experiment' plugins/entrust/plugin/README.md`, `grep -n 'MAX' .../swarm/scripts/swarm.mjs`, and
the two launcher calls above against a scratch run directory.

**Issue text.** An orchestrate plan may propose a swarm for a bulk batch, and the swarm still carries such a batch
with limits the plan has to work around: the README calls it an experiment, a swarm holds fifty units, its summary
carries no tokens for the plan's stop line, and its agents cannot be registered in the orchestrate
run's plan, so each swarm needs a run directory of its own. Decide which of these stay limits the plan states, and
lift the rest.

## E96. The harness's token figure for a Claude subagent is its last call's context, and the plan's comparables are built on it

**Evidence, level 3.** On 2026-09-29 Opus R2 of the prepare-feedback run compared, for 233 subagents in one machine's
transcripts, the Agent tool's `totalTokens` with the usage summed over the subagent's own transcript: 203 were within
1% of the last API call (78 exactly), none equalled the sum, and the median of sum over figure was 2.8. The research
cost tables that `orchestrate/references/plan.md:76` sends a plan to as comparables ("Estimate batches from comparable
runs") quote that figure, for instance `research/2026-09-27-field-audit-triage/README.md:157` ("Claude 1.5M by
the harness's per-subagent count"), whose own line 160 already guessed it was not the cache-inclusive total.

**Issue text.** A Claude agent's cost in a plan or a research table is the size of its last call, not the tokens it
processed, which are about 2.8 times more, mostly cache reads. Estimates built on those tables understate a run, and
Claude and Codex figures side by side do not compare. The page should say which figure it states, and a spend should
come from the subagent's transcript, as `prepare-feedback.mjs process` sums it.

## E100. A coordinator session inside a worktree has the launcher's heredoc calls refused when their text names git

**Evidence, level 3 for plan rows, level 2 for prompts.** `plugins/entrust/plugin/skills/codex/references/orchestration.md:27-28`
has the coordinator register every agent with the launcher's `--plan --run-dir <run>`, which reads its rows on stdin
(`orchestrate/scripts/agent-run.mjs:8`), and a write agent's row names its absolute directory (`write <absolute dir>`,
`:161`). `plugins/entrust/plugin/skills/orchestrate/references/external.md:69-76` writes every external agent's prompt
with `--new` from a quoted heredoc, and `:227-229` does the same for `--decide --accept`.
On 2026-09-29 a coordinator session entered its worktree with EnterWorktree, in a repository whose path contains a
directory named `Git`, and ran `--plan --amend` with the row `W2 | opus | implementer | write <worktree path> | unknown`
in a quoted heredoc. Claude Code refused it before it ran: "This session is isolated in the worktree <path>, but this
command feeds node text naming git in a plain command, which cannot be shown to stay inside the worktree." The same
row with `live tree` in place of `write <worktree path>` ran. No `--new` ran from that session, so a refusal of a prompt
that mentions git or the repository's path is inferred from the message, not measured.

**Check.** In a session entered into a worktree whose path contains `Git`, run `--plan --amend --run-dir <run>` with one
row `write <that worktree>` in a quoted heredoc: Claude Code refuses it before the launcher starts.

**Issue text.** When the coordinator's session works inside a worktree, Claude Code refuses a `node` call whose heredoc
text names git, and the orchestrate and codex pages feed the launcher exactly that way: plan rows that name a write
agent's directory, and agent prompts that mention the repository. The refusal comes before the command runs and names no
way around it, so the mode stops at registration unless the coordinator happens to write `live tree` instead. The pages
should give a form measured to pass in a worktree session.

## E102. A Codex agent can run as one background Bash task, as the swarm runs fifty, but the codex page offers only the Haiku proxy, for a reason the claude page contradicts

**Evidence, level 1 for the pages and scripts, level 3 for the task list.** `plugins/entrust/plugin/skills/codex/SKILL.md:148`
sends every Codex agent through the shared call page, one Agent call per agent (`codex/references/orchestration.md:80`),
and `:154-156` gives the reason: "The proxy gives a Codex agent what a Claude agent has, a card, Stop on it and one
completion notification, where a Bash task has none", linking `codex/references/incidents.md:281-283`: "Measured
2026-09-12 against the VS Code extension 2.1.269 … a Bash task, whatever its description says, is not on it, is not
stopped from it and is not continued by a message". `plugins/entrust/plugin/skills/claude/SKILL.md:49-50` says the
opposite of the same kind of task: a long-running script, such as a swarm, "runs as one background Bash task described
by what it runs: the task is on the agent map, and Stop on it reaches everything it started". The swarm already runs
Codex agents with no proxy: `swarm.mjs:134-139` calls the launcher's `--new`, its plain mode, which waits for the run
with no early return, and `--status`; the launcher passes SIGTERM, SIGINT and SIGHUP to the driver
(`orchestrate/scripts/agent-run.mjs:417`, and `:828-829` until its early return). The ten-minute ceiling and the
`RUNNING=` rerun come from the proxy's own foreground Bash call (`orchestrate/scripts/agent-run.mjs:18-31`); a background
task has no ceiling, and on 2026-09-29 one ran for 105 minutes. The proxy cannot move its call to the background,
because a subagent ends with its turn: one that did returned at once and was counted as reported
(`codex/references/incidents.md:65-71`, "The unverified wrapper"). On 2026-09-29 the VS Code extension listed a running
background Bash task under its description in its background task list. Whether that list is the agent map, and
whether its Stop reaches the driver, is not measured.

**Issue text.** A Codex agent needs its Haiku subagent only for a card on the agent map. The coordinator can run the
launcher itself as one background Bash task, as the swarm does for up to fifty agents, with no proxy tokens, no relay
that can paraphrase the status lines, and no ten-minute ceiling or `RUNNING=` reruns. The codex page names only the
proxy, and its reason contradicts the claude page and may be out of date. The page should name the background task
as a supported route, say what it shows and how it is stopped, and support it, after measuring the current extension's
task list and its Stop on such a task.

## E103. In `dontAsk` mode the codex page, and the advisor page that loads it first, do not load, because the Codex status line it runs needs an allow rule the page cannot give

**Evidence, level 3.** `plugins/entrust/plugin/skills/codex/SKILL.md:22` runs `scripts/status.mjs` through Claude Code's
`` !`…` `` substitution as the page loads, and its frontmatter (`:10`) pre-approves it with
`allowed-tools: Bash(node *codex/scripts/status.mjs*)`; at `def9f23` `plugins/entrust/plugin/skills/advisor/SKILL.md:12` resolved its
advisor in Claude Code through "the codex adapter after its status check", that page (level 2: it no longer said to load
the page first); today the advisor reaches an adapter only for a named model the host does not run natively (`:12`),
and `plugins/entrust/plugin/skills/orchestrate/SKILL.md:71-78` loads an adapter's page only for a provider the user
named. On 2026-09-29,
Claude Code 2.1.280, a `claude plugin eval` case that loaded `entrust:codex` ran in `permissionMode: dontAsk`, and the Skill
call's result was "Shell command permission check failed for pattern … Permission to use Bash has been denied because
Claude Code is running in don't ask mode": the model never received the page. The same case with the operator's
`--allow-tools "Bash(node *codex/scripts/status.mjs*)"` loaded it, so the pattern matches and the page's own grant is what
`dontAsk` ignores; the permission-modes page lists reads, `permissions.allow` rules and PreToolUse hook approvals as what
`dontAsk` runs, and no skill's `allowed-tools`. In headless `claude -p` sessions the codex page loaded in Manual
(`default`) and auto mode with the grant and was cancelled in Manual mode without it. Before the status line the codex page
loaded in `dontAsk` with no rule. The orchestrate page carries no status line and loads there; what an orchestrator does
when its plan has a Codex agent and the codex page it loads is cancelled was not measured.

**Check.** Run `claude plugin eval` on a case whose prompt loads `entrust:codex` with the Skill tool, with
`--ablation none --runs 1`: the Skill call's result is the permission failure above and no `CODEX=` line reaches the session.

**Issue text.** In `dontAsk` mode, the mode `claude plugin eval` runs every case in and the one locked-down CI uses, the
codex page no longer loads, and neither does an advisor the user names on a Codex model, which loads it first. The page runs the Codex status script as
it loads, and `dontAsk` counts only allow rules and hook approvals, not the page's own `allowed-tools`, so Claude Code
cancels the page before the model sees it. The status is advice for the composition and should never take a page down: in
`dontAsk` the page should load and the plan should say Codex was not checked unless the operator allowed the command. The two
fixes weighed on 2026-09-29 were rejected by the owner as not good enough: an allow rule every `dontAsk` operator adds leaves
the page dead until someone reads the README, and an explicit first step in place of the substitution adds a visible Bash call
to every load and a step the model can skip.

## E104. A role's effort over the default is stated twice, in codex's parity reference and its model table, and the two differ on refutation

**Evidence, level 1.** The default is orchestrate's "the host's highest supported effort, or a stronger configured
setting" (`plugins/entrust/plugin/skills/orchestrate/SKILL.md`, Capacity and models); a role's effort overrides it
locally, and that override is stated twice. `plugins/entrust/plugin/skills/codex/references/parity.md:85-92`, the
effort table: `low` fact lookup, `medium` ordinary review, `high`/`xhigh` refutation, competing designs and a second
implementation, `max`/`ultra` the hardest problems. `plugins/entrust/plugin/skills/codex/references/models.md`, the
tier table's `EFFORT:` column: `high` for the bulk row's extraction, classification and verification, `medium` for
review, refutation and judgement, `low` for mechanical work only. A refuter gets `high` or `xhigh` by the first and
`medium` by the second. Earlier homes of the second statement: `codex/references/orchestration.md:90` until
2026-10-07, `orchestrate/references/plan.md:35` before that. Found by Fable F1; re-checked 2026-10-07.

**Check.** `sed -n '85,92p' plugins/entrust/plugin/skills/codex/references/parity.md` and
`grep -n 'refutation' plugins/entrust/plugin/skills/codex/references/models.md` print the two statements.

**Issue text.** Two pages each carry the rule for which effort a role gets over the default, in their own words, and
they already differ: a refuter gets `high` or `xhigh` by the parity table and `medium` by the model table. A later
change to one is a drift from the other unless both are edited by hand. Decide which effort a refuter gets, then keep
the rule in the model table and have the parity reference link it.

## E111. The pages keep Luna out of judgement, and on one run Luna at high effort was the strongest dissenting critic (research)

**Evidence, level 1 for the pages, level 3 for the run's outcomes, level 2 for the generalisation.**
`plugins/entrust/plugin/skills/orchestrate/SKILL.md:87-90` gives judgement to the top tier and the bulk tier
"independent units after the candidate model meets the acceptance rule"; `codex/references/models.md:11-17` names Luna
for the bulk tier at `high` "for extraction, classification and verification", Sol at `medium` "for review, refutation
and judgement", and Luna "the first choice for scouting and independent units"; the quality profile
(`orchestrate/references/plan.md:58`) admits bulk-tier reviewers beside a strong judge. On the ledger run of 2026-09-29/30,
with no other Codex model available, Luna ran at `high` as the critic of each recommendation
(`plugins/entrust/research/2026-09-29-ledger-options/rounds.md`, `02-options.md`; neither records the effort): it said
E92's isolation belongs with the unit that knows the agent's directory (it named the launcher) — the judge kept the
driver's private directory, which shipped a regression, and the owner's rework names each run's folder after the
agent's report directory, in the driver; its E89 "delete the classifier" and its E52 objection were upheld by the
judge, and its E75 objection was not (`02-options.md:19-20`); it corrected a Fable analyst's reading of "one place"
for text; its refinement of the retro was the owner's pick. As a wide diff reviewer it was weak: nothing found in a
1,763-line code diff, 3 minor findings in the page diff, at 576k and 821k tokens. The swarm runs the bulk or cheap
row's model for verdict units (`plugins/entrust/plugin/skills/swarm/SKILL.md:24`). Raised by the owner, 2026-09-30.

A second run, level 3 for its outcome: on 2026-09-30, at the owner's request, Luna at `high` ran in parallel as the
dissenting critic of one recommendation, how the skill-page test (`scripts/skills.test.mjs`) and this ledger should
hold E77 and E78. It agreed with two of the recommendation's five points and amended three; all three amendments
were taken, and one was decisive: E77's `wc -w` check was the entry's only reproducible measurement, so it was kept
rather than replaced (the owner later moved it to the Evidence). Its verdicts are in the run's report, kept outside
the repository. Two amendments show in what they changed: that measurement, in E77's Evidence until the entry closed
on 2026-09-30, and the commands.md sentence the entrust changelog kept; the third shaped a check tying the test's
known violations to ledger headings, which was removed later, when the owner chose to have the test fail on every
violation.

**Check.** `grep -n 'bulk' plugins/entrust/plugin/skills/orchestrate/SKILL.md plugins/entrust/plugin/skills/orchestrate/references/plan.md plugins/entrust/plugin/skills/codex/references/models.md`;
the verdict table in `rounds.md`.

**Issue text.** The pages keep Luna, the bulk model, out of judgement, and one run suggests that at
`high` effort it is a strong dissenting critic of a single recommendation while it stays weak on a wide review.
Measure it: the same set of recommendations criticised by Luna at `high`, by Luna at `medium` and by a strong-row
model, scored by which dissents the judge or the owner upheld; and, for the swarm, whether a verdict unit that asks
Luna to dissent rather than to match adds catches. If the result holds, give Luna a critic role in the tier table and
the effort rule that fits it.

## E113. Each level of the temporary directory chain is checked once, after it is made, and never for its mode

**Evidence, level 2, from reading.** `plugins/entrust/plugin/skills/orchestrate/scripts/temp-dir.mjs:19-31`
(`privateDirectory`) makes a level if it is missing, then `lstat`s it and refuses a symbolic link, a non-directory or
another uid's directory, and nothing else: it reads no mode bit. `directoryChain` (`:33-40`) calls it level by level,
so a level swapped for a link after its own check and before the next level is made under it is followed, not caught.
A group- or world-writable level of this user's own passes unchallenged. The Codex driver's run directory and the
state directory are both made through it (`codex/scripts/driver.mjs` `runTmpDir`, `temp-dir.mjs` `stateDirectory`).

**Check.** Read `privateDirectory` (`:19-31`): no `st.mode` term, and no re-check after the next level's `mkdirSync`.

**Issue text.** Each level of the temporary directory chain is checked once, after it is made, so a level swapped for
a link before the next level is made under it decides where the run's files go, the same class of race E44 closed
for the lock. A level's mode is never read, so a group- or world-writable directory of this user's is accepted as
freely as a private one. Close the window (make each level relative to an opened directory handle, or verify the
leaf's own realpath right after creation) and refuse a group- or world-writable level, or record why neither is
needed on a per-user TMPDIR.

## E114. Two cases of the lock suite fail inside Codex's sandbox and pass outside it on the same tree

**Evidence, level 3 for the failure inside the sandbox; not reproduced outside it.** On 2026-09-30 a Codex agent ran
`node plugins/entrust/evals/lock.test.mjs` twice inside its sandbox, on main at `aaa0bcf` with a branch on top that
changes none of the files the suite reads, and both runs ended "2/74 failed" with the same two cases. The case at
`lock.test.mjs:1268` on that tree (today `:1272`), "SIGTERM to the driver and then to its server, inside the grace,
reports the turn as interrupted and not as a crash", failed with "the driver had no child to signal", the message
`:1279` (today `:1283`) returns when it finds no child process of the driver. The case at `:1386` (today `:1390`), "a
lock whose pid was recycled by an unrelated live process is not honoured", failed with "a recycled pid still wedged
the directory: exit 10" (`:1399`, today `:1403`). Six minutes later the same suite on the same tree, run outside the
sandbox, passed 74 of 74. The check runner's logs of the three runs hold the whole output. What the logs do not show
is why: whether it is timing, a restriction the sandbox puts on signals or process ids, or something else is unknown.

**Check.** Run `node plugins/entrust/evals/lock.test.mjs` inside a Codex agent's sandbox and outside it on the same
tree, and compare the two cases above.

**Issue text.** Two cases of the lock suite, the driver's report of a SIGTERM inside the grace and a lock whose pid
was recycled, failed inside Codex's sandbox and passed outside it on the same tree, twice in a row. The logs show
only the failed checks: "the driver had no child to signal", and a recycled pid that "still wedged the directory"
with exit 10. Whether the cause is timing, a limit the sandbox puts on signals or process ids, or something else is
not known, so a suite run from a Codex agent cannot yet tell these two failures from real ones. Find the cause,
then either make the two cases pass there or have the suite say that they cannot run under that sandbox.

## E117. The bulk row's unit, derived count and pilot are written twice, on orchestrate's plan reference and on the swarm page

**Evidence, level 1.** `plugins/entrust/plugin/skills/orchestrate/references/plan.md:91-97` ("A bulk row") states
the unit ("Define independent units and a fixed return shape. A verdict describes the subject, not a broken input
path") and the count ("Announce the unit count and how it was derived"), and `:71-72` the pilot ("define the
acceptance rule and pilot representative work. Compare the same inputs with a stronger reference");
`plugins/entrust/plugin/skills/orchestrate/SKILL.md:103-104` states the tally ("Open one complete return before
trusting a unanimous tally of verifiers"), which the bulk row links.
`plugins/entrust/plugin/skills/swarm/SKILL.md:24` states all three again in its own words: "A unit is one claim, one
address, a verbatim quote, and a verdict from a closed set that describes the subject and never the brief, or one part
of the material for extraction, with a fixed answer schema the brief states", "Announce the count, derived from the
units with the plan saying why that many, before the launch", and "Pilot first: a stronger model marks the pilot's
units, the swarm's model runs the same units, and recall, false positives and tokens against that marking decide the
brief's fixes and its effort", and `:34` the tally: "Read one return whole yourself before trusting the tally". No suite pins either copy, and nothing compares them. Both copies were on main before
2026-09-30, the first on `orchestrate/SKILL.md:67-69` at `4a3f0d7`; that day's cut of the page moved it into the
reference word for word and kept both copies, because the swarm page describes a swarm and a bulk batch may also run
as ordinary agents, which it cannot own; the reference has since been cut to the shorter wording above. Found by Fable F1.

**Check.** `grep -n 'describes the subject\|unit count\|derived from the units\|pilot\|unanimous\|one return whole' plugins/entrust/plugin/skills/orchestrate/references/plan.md plugins/entrust/plugin/skills/orchestrate/SKILL.md plugins/entrust/plugin/skills/swarm/SKILL.md`
prints the lines in each file.

**Issue text.** The rules for a bulk fan-out's unit, its derived count and its pilot are written twice: once in
orchestrate's plan reference, for every bulk batch, and once on the swarm page, for a swarm, in different words.
A change to one is a drift from the other unless both are edited by hand, and a
coordinator who reads both meets two phrasings of one rule. The swarm page cannot simply own the rule, since a bulk
batch the plan gives no swarm runs as ordinary agents. Decide which page owns these rules and have the other
link them, or hold one wording and pin it on both pages as `evals/fragments.mjs` pins the run directory.

## E140. The agent-run D6 fixture fails when the checkout is inside ~/.codex

**Evidence, level 3.** `evals/agent-run.test.mjs:942-962` registers a worktree writer and prepares it using the
test process's checkout. `codex/scripts/driver.mjs:602` protects `~/.codex`, which also contains Codex-managed
worktrees. On 2026-10-20, `node evals/agent-run.test.mjs` failed D6 with
`refusing to grant write access ... it is inside ~/.codex, which holds the rollout receipts`.
The same suite from an unchanged `6c27a809` archive under the checkout reproduced the same failure:
70 cases passed and D6 failed in both runs.

**Check.** Run the suite from a checkout under `~/.codex/worktrees/`. The first worktree-writer preparation in D6
is refused before the continuation assertions.

**Issue text.** D6 relies on the checkout being an admissible write target, so its result depends on where the
repository was cloned. Use an isolated admissible fixture repository for this test; keep the production guard.

## E141. OpenCode offers no signal that its model catalogue is final, so a bounded wait can still end early

**Evidence, level 3.** No route of OpenCode's V2 API says that a location's model list is final
([opencode-catalogue](research/2026-12-03-opencode-catalogue/README.md)). The adapter now waits instead: `status`
re-reads until the plugin inventory is not empty and the model list has held for 1.5 s, at most 5 s after the first answer, and
says `CATALOGUE_SETTLED=no` when the cap ends first; a worker re-reads for up to 5 s after the first answer
(`opencode/scripts/client.mjs`). On cold OpenCode 2.1.2, 2.4.3 and 2.4.4 servers the list settled within about 2 s of the
first answer, but a plugin that takes N seconds to set up delays its models by about N, and the 2.4 models.dev refresh
can drop a model an earlier read listed.

**Related inference, level 2.** A worker accepts the first read that lists its model, so a model a later refresh
removes can still be submitted; and a plugin slower than the cap leaves its models unlisted.

**Check.** With a plugin-supplied model whose plugin takes longer than 5 s to set up, run `status.mjs` and a worker
naming that model; with a model the refresh removes, run a worker naming it.

**Issue text.** Use a final-catalogue signal if OpenCode adds one (an event or a route that says a location's providers
and plugins have settled), and until then keep the wait bounded and reported. Revisit the 1.5 s and 5 s values when new
measurements disagree with them.
