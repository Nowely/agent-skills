# Defects found in passing: entrust

Out-of-scope defects found while working on entrust. IDs (`E<n>`) are local to this file. Include the relevant file
path and symbol or section, note whether the behavior was observed or inferred from reading, and write an actionable
description. Remove an entry when its fix lands and enters `CHANGELOG.md`.

Path shorthand used in older entries: `orchestrate/…` or `codex/…` means `plugins/entrust/plugin/skills/…`; `evals/`
and flat distilled `research/*.md` sit under `plugins/entrust/`. Historical `research/2026-*/` run folders cited in
older entries are archived in git history at commit
[`e9c9038`](https://github.com/Nowely/agent-skills/tree/e9c90386a8e051736c03fa0a21d8eb1a931e8e62/plugins/entrust/research).

## E252. The long-line test requires a specific truncation suffix

**Observed in a temporary copy.** In `evals/capture-check.test.mjs`, the long-line check rejects a change
from the current ellipsis and parenthesized byte count to a bracketed count of omitted bytes.
The measured example kept the 200-character prefix, byte count, complete log, receipt fields and exit status.
The help in `plugin/modules/workspace/capture-check.mjs` specifies the count. Whether a client requires
the precise punctuation is unknown.

**Check next.** Establish the supported display contract before relaxing the test. Preserve the length and
byte limits and continue to reject a missing or inaccurate count.

## E251. Adapter status can corrupt a character split across output chunks

**Observed on a local child process.** In `plugin/modules/adapter/adapter-status.mjs`, `runProbe` appends
each stdout buffer to a string. A probe that split a UTF-8 euro sign across two writes returned a parsed
JSON field containing replacement characters in place of the sign. This already occurs with sequential
collection. Frequency on real providers is unknown.

**Check next.** Preserve complete characters across chunks and enforce the output limit on the original
bytes. Verify a split character and a one-write response yield identical values through `collectStatuses`.

## E250. Reusing an advisor report path can satisfy the offline consultation check twice

**Observed in a local fixture.** In `evals/lib/advisor-reports.mjs`, `advisorReportProblems` accepted two
successful relay entries pointing at the same completed report when the second entry named the first
thread in `RESUME`. This does not establish that the launcher can produce that sequence. A repeated poll
for one consultation legitimately reuses a path.

**Observed in simulated turns.** The [stream comparison](research/2026-12-21-initiative-and-review.md#discovery-with-access-to-sources)
exercised `advisorBriefs` in `evals/live.test.mjs`. After a refused creation, a successful read of an old report
can count as another consultation. Requiring every attempted path to be unique also rejects a legitimate
correction after a failed start on a free path. The current reader also rejects a simulated same-turn relay
recorded before creation. Whether a supported host produces that ordering is unknown.

**Check next.** Distinguish a successful creation and its own completed relay from a repeat poll. Preserve a
new consultation in the same thread, a corrected start on a free path and recovery of a damaged return.
Waiting followed only by reading status cannot establish a completed relay. Matching only metadata can accept
different answer text. Check the real host's recorded handback format before enforcing a particular rendering.

## E249. Static critic replies exceeded the return budget in a review pilot

**Observed on isolated Codex app-server sessions.** The return contract in
`plugin/skills/coordinate/references/briefs.md` asks for at most 3–4 KB in plain Markdown.
Seven of eight static replies across the four pairs in [the review pilot](research/2026-12-17-critic-ablation.md)
exceeded 4,096 UTF-8 bytes. A separate static reply using the final 63-word passage was 4,358 bytes.
All nine reviews received the return contract. The exercise retained complete replies, with no truncation or demonstrated loss at
handoff. It did not measure routine use.

**Check next.** Establish which limit and unit the receiving workflow actually needs. Compare the
delivered byte count with the full saved review on a normal handoff. Verify that a shorter return
still carries the decision, evidence, qualifications and next action before changing the contract.

## E248. Two read-profile typo cases expect a handshake when the CLI rejects the configuration

**Observed on macOS with a prerelease Codex CLI.** The same four of 15 cases in `evals/fidelity.test.mjs`
failed on `fcb08291` and `ab85f6b3`. Two valid profiles showed the writable-root difference in E247.
For the two intentionally misspelled keys, the server exited with an unknown-field error before the
handshake. The test skipped the fixture comparison in both cases.

**Check.** Compare startup and the first response separately for each spelling on supported CLI versions.
Check `evals/fake-app-server.mjs` against both outcomes. Keep rejection distinct from accepting a profile
with different permissions.

## E247. Read-profile writable roots differ between the fixture and Codex CLI 0.177.1

**Observed on macOS.** On both main at `d6fb0f02` and the PR branch, `node evals/fidelity.test.mjs`
reported three mismatches on the read profile. In the ordinary working directory, denied egress and
misspelled network table cases, the server returned an empty `writableRoots` list. The fixture
included the temporary directory. The difference persisted outside a Codex-managed checkout.

**Check.** Compare the captured read profile and the effective grants with the response normalized by
`evals/fidelity.test.mjs` and the read-profile handling in `evals/fake-app-server.mjs`. Establish whether
the difference is in permission reporting or actual access before changing the fixture or the driver.

## E246. review's row warning reads fences only in the lines the saved diff shows, so a fence outside a change's hunk misleads it

**Observed for the first case, inferred from reading for the second.** `review/scripts/skill-comparison.mjs`,
`fencedLines` and `cutWarnings`: the side `checkMeanings` reads is the saved diff's new side (`sourceSide`, also with a
trusted repository), and at a line it does not show the fence scan starts again outside a block.
- A `|` line inside a fenced code block whose opening fence lies outside the hunk still warns as a table row: a
  verifier reproduced it with a hunk `@@ -6,5 +6,6 @@`, a fence opened at line 3 and an added row at line 9.
- A closing fence seen without its opener opens a block, so real rows after it go unwarned.
- A review of a whole skill, diffed against the empty tree, shows every line and is unaffected.

**Issue text.** When the trusted checkout holds the page at the reviewed head, scan its fences in the whole file;
otherwise skip the row warning on a page whose hunks start in an unknown fence state. Add a case for each.

## E244. review's `check` refuses a witness of several lines that `report.mjs witness` wrote, when a line leaves an apostrophe or a backtick open

**Evidence, level 3.** `report.mjs witness` fills a meaning's witness with its full lines joined by newlines
(`review/scripts/report.mjs:345`). `check` reads every `{at, quote}` of the record at its place
(`review/scripts/review.mjs:906`, through `checkQuotes`): `standsAt` joins the cited lines with nothing between them
(`review/scripts/ground.mjs:135`) and compares both through `strip` (`:24-36`), which drops white space except inside
what it takes for a string, opened by `'`, `"` or a backtick. A prose apostrophe ("the user's"), or a code span that
runs past the line's end, opens such a string, so the quote keeps its newline and the joined file lines have none,
and the witness is refused as not at its place. `checkQuotes` on a small page: of four witnesses of two or three
lines, the three whose first or middle line holds an apostrophe or an unclosed backtick are mismatches, and the one
whose backticks close on their line stands. The review v3 run on rnd at `ff7fa5b`
(`research/2026-11-30-skill-review/iter5/run/run.md`) met it in its first turn, on witnesses whose first line held an
apostrophe or a backtick, while review v3 was frozen for the run; its record cites each witnessed line as a witness
of its own.

**Issue text.** A multi-line witness copied by `report.mjs witness` must pass `check`, including an apostrophe in
prose and a code span across a line break. [One tested approach](research/2026-12-21-initiative-and-review.md#second-offline-diagnostic)
accepts exact full lines over the cited range and keeps the existing comparison otherwise. Matching independent
line fragments can lose an intervening word. Inserting a newline into the shared comparison can reject a valid
single-line rendering. Cover both neighboring cases, check that a quote was actually inspected, and keep the
rules for partial quotations separate from the generator fix.

## E243. A typo fixed in a word of three letters or fewer is a lost line to rnd's gate, so a Repair of it becomes a Change

**Evidence, level 3.** `respelt` carries a line that differs by one misspelt word only when that word has four
letters or more (`rnd/scripts/check.mjs:351`). On two copies of a small skill, "Fix teh typo here in this long line of
text." changed to "the" is listed `LOST`, exit 1, and the same line with "recieve" changed to "receive" is carried.
The review v3 run on rnd at `ff7fa5b` (`research/2026-11-30-skill-review/iter5/run/run.md`) found it by a probe,
finding `typo-3`. A typo is a Repair (`rnd/SKILL.md:20`), whose row says a line the gate lists makes it a Change, so
the fix goes back to step 2 with a plan and agents. The review's critic found both fixes the reviewer first proposed
worse than this cost: a `moved` answer to the corrected place is read by no one on Repair, which has no step 7, and the
script does not compare values ("ten" changed to "two" passes with such an answer); a threshold under four letters
more often takes one real word for a misspelling of another.

**Issue text.** No change to the code or the text: this entry records the threshold's cost, a typo in a word of
three letters or fewer fixed as a Change. A fix must neither let a changed value through on a route no reader reads
nor lower the four-letter threshold.

## E240. Codex isolation caveats and a preflight before a blind or parallel fan-out are not on the page

**Evidence, level 3 as reported by a user in one Codex session (about twenty turns on 0.55.0 to 0.56.0), not reproduced
here; Codex cannot be probed in this environment.** In blind runs a native subagent started with `fork_turns: "none"`
still received four delegation messages that exposed later decisions; `codex exec --ephemeral` did not disable the
user's memory file, and only an explicit `--disable memories` did; `--approve-for-me` with `--sandbox` exited 2; and
`agent thread limit reached` stopped a fan-out part way, with no check beforehand.

**Issue text.** In `codex/references/models.md`, state the two isolation caveats (`fork_turns: "none"` does not hide
earlier delegation messages; `--ephemeral` does not disable memories, `--disable memories` does) and add a one-shot
preflight before a blind or parallel fan-out: free host slots, flags that parse together, and the isolation actually
holding. Not decided whether the preflight is a page rule or a script. Verify each caveat in a Codex session first.

## E233. Stale-lock takeover has a window between the rename and the link-back

**Evidence, level 2 (read from `evals/lib/run-lock.mjs` and its own comment).** A stale lock is now taken over by
renaming it to a unique name and comparing it by dev:ino and body; the two interleavings of the review (a contender
that read the dead pid before another took the lock) are forced in `evals/run-lock.test.mjs` and pass. The window the
module's comment names remains: between the rename and the link-back of a lock that turned out not to be the stale
one, a third contender can find the lock absent and take it, and the link-back then fails. No test forces it. The same
window is in the driver's `takeReclaimMarker`.

**Issue text.** The owner accepted the window, and the third-contender interleaving stays untested; the module says so.
Reopen it when a third contender is seen in practice.

## E219. The Codex half of the no-fork rule is unprobed, and the default model of a native Codex subagent is unknown

**Evidence, level 1.** `claude/SKILL.md:34-35` says that in coordinated runs a Claude agent is never a `fork`, because
a fork runs on the session's model. `codex/references/models.md:22-24` offers `fork_turns: "none"` for a native Codex
worker but states no rule for a fork's model, and no probe has shown which model a native Codex subagent, forked or
not, runs on when none is named.

**Issue text.** The pages cannot say whether a native Codex worker started without a model tag runs on the session's
model, so the coordinator cannot show the model at the launch check. Probe a native Codex subagent with and without a
fork, record the model it reports, and write the rule once on the codex page.

## E215. Older ambiguities in opencode's model naming that the release review left

**Evidence, level 3 (fresh readers of the release review's changes, on text this PR did not change).**
- `opencode/SKILL.md`, «Select and launch» step 2: «Choose `MODEL: inherit` only when the user did not name a model
  family» permits rather than instructs, so a request such as «Задействуй модели OpenCode» with no family leaves open
  whether to inherit, take a model or ask; that `inherit` is refused in coordinated plans is said only in step 3 and
  `references/orchestration.md`.
- `references/parity.md`'s Desktop-paths section repeats SKILL.md's sentence on when Desktop's CLI is preferred.

**Issue text.** Say in step 2 what a request without a family does; keep one statement of each fact.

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

**Observed at the default limit.** With 2,000 accounted-for citations, one additional unaddressed citation
outside the sample did not change the collapsed heading. Raising the limit exposed it. If a fraction is shown,
make incomplete enumeration visible next to it. See the [limit check](research/2026-12-21-initiative-and-review.md#first-offline-diagnostic).

## E211. On Windows an npm-installed `opencode.cmd` cannot be started

**Evidence, level 2 (inferred, no Windows host).** The adapter spawns the CLI without a shell
(`opencode/scripts/local-server.mjs`). Node refuses to spawn a `.cmd` or `.bat` file without a shell (EINVAL, since
Node 18.20.2 and 20.12.2), and the npm installation of OpenCode on Windows places a `.cmd` shim on PATH. The PATH lookup
therefore accepts only `opencode.exe` and `opencode.com`.

**Check.** On Windows with only the npm installation, run `status.mjs`; then with Desktop installed.

**Issue text.** Start a `.cmd` shim safely (resolve the script it runs, or spawn through `cmd.exe` with quoted
arguments), or document that Windows needs Desktop or a native `opencode.exe`.

## E210. Skill rules shipped without a comparative advantage in their own research

**Evidence, level 3.** In 0.54.0 and 0.55.0 two changes added rules whose research did not show the rule doing better
than the text before it (a third, #134 for `orchestrate`'s single-worker metadata route, and `orchestrate`'s delivered
revision in #135 were retired with `orchestrate`):
- #135 (review handoffs, design-to-code's behavioural reference):
  [workflow-interventions-null-results](research/2026-12-01-workflow-interventions-null-results.md), rounds 3 to 5 tied; the commit says «No general improvement
  in defect detection or production cost was established».
- #138 (rnd's retro and the speedup bound): [workflow-interventions-null-results](research/2026-12-01-workflow-interventions-null-results.md) «did not
  demonstrate fewer returns or faster delivery» for the intervention it measured; the retro instruction was shown usable
  on one case only.

**Check.** A paired comparison of the shipped wording against the text before it, on tasks the rule targets, with
first-handoff quality and cost as outcomes.

**Issue text.** Run that comparison for each rule, then keep it with its evidence or retire it. Until then each rule
stays as shipped (the owner's decision in the release review).

## E188. A session given rnd from a copy still runs the repository's copy of its gate

**Evidence, level 3.** `rnd/SKILL.md` names the format check and the gate as `node "<skill-dir>/scripts/check.mjs"`,
`<skill-dir>` being the directory its `SKILL.md` was opened from (the fix of E184, closed on this branch). In round 13
of `research/2026-11-28-rnd-dense/` (`r13/process.md`, exposure), a Sonnet session given rnd at
`$D/skills/rnd/SKILL.md` ran `plugins/entrust/plugin/skills/rnd/scripts/check.mjs` of the repository copy four times
(E168) and twice (the Create case), and the candidate's script never. In E168's copy the repository's script is the
one from 032edea, so the gate that ran was not the version under test. One session each.

**Issue text.** A session that opens rnd from a copy outside the repository still runs the repository's own
`check.mjs`, so its format check and gate are those of another version. Decide whether `<skill-dir>` needs to be resolved
to an absolute path in the plan, or whether the harness's copy is the cause, and test it in a session.

## E186. Facts ambiguity (`finding 4`) observed in a live Change session of `rnd`

**Evidence, level 3.** A round-12 fresh reader (`Fable`, `603e30f`) flagged `19` lines on a Create request (`terse`'s
`translate`), which round 13 (`research/2026-11-28-rnd-dense/r13/process-confirm.md`, `2d5284b`) checked across two live
sessions (`CR` Create and `ER` Change): `13` reached (`2` `hit`, `11` `passed`), `6` not reached — establishing that cold
readers over-reported guesses. `finding 13` (hit in the `Create` session, research record location across
`reflection.md` and `AGENTS.md`) is resolved by removing `rnd/references/reflection.md`, standardizing flat
`research/` storage in [root ADR-0004](../../decisions/0004-store-per-plugin-design-adrs-and-distilled-research-only.md)
and `AGENTS.md`, and aligning `rnd/references/research.md` (`## The record`) plus `retro/references/audit.md`
(`## The scorecard`) so run files (`sources.md`, `rounds.md`, `scorecard.md`) defer repository record shape to the
repository's storage rules (distilling into one flat note where mandated).

**Issue text.** Watch `finding 4` (hit in the `Change` session: `rnd/SKILL.md` `## Facts` asking A or B vs Change/Create
instructions) in upcoming live sessions and fix only if it recurs without fresh-reader over-editing.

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

## E100. A coordinator session inside a worktree has the launcher's heredoc calls refused when their text names git

**Evidence, level 3 for plan rows, level 2 for prompts.** `plugins/entrust/plugin/skills/codex/references/orchestration.md:27-28`
has the coordinator register every agent with the launcher's `--plan --run-dir <run>`, which reads its rows on stdin
(`modules/adapter/agent-run.mjs`), and a write agent's row names its absolute directory (`write <absolute dir>`).
`plugins/entrust/plugin/modules/adapter/external.md` writes every external agent's prompt
with `--new` from a quoted heredoc, and does the same for `--decide --accept`.
On 2026-09-29 a coordinator session entered its worktree with EnterWorktree, in a repository whose path contains a
directory named `Git`, and ran `--plan --amend` with the row `W2 | opus | implementer | write <worktree path> | unknown`
in a quoted heredoc. Claude Code refused it before it ran: "This session is isolated in the worktree <path>, but this
command feeds node text naming git in a plain command, which cannot be shown to stay inside the worktree." The same
row with `live tree` in place of `write <worktree path>` ran. No `--new` ran from that session, so a refusal of a prompt
that mentions git or the repository's path is inferred from the message, not measured.

**Check.** In a session entered into a worktree whose path contains `Git`, run `--plan --amend --run-dir <run>` with one
row `write <that worktree>` in a quoted heredoc: Claude Code refuses it before the launcher starts.

**Issue text.** When the coordinator's session works inside a worktree, Claude Code refuses a `node` call whose heredoc
text names git, and the external adapter and codex pages feed the launcher exactly that way: plan rows that name a write
agent's directory, and agent prompts that mention the repository. The refusal comes before the command runs and names no
way around it, so the mode stops at registration unless the coordinator happens to write `live tree` instead. The pages
should give a form measured to pass in a worktree session.

## E102. A Codex agent can run as one background Bash task, but the codex page offers only the Haiku proxy, for a reason the claude page contradicts

**Evidence, level 1 for the pages and scripts, level 3 for the task list.** `plugins/entrust/plugin/skills/codex/SKILL.md`
sends every Codex agent through the shared call page, one Agent call per agent (`codex/references/orchestration.md`),
and gives the reason: "The proxy gives a Codex agent what a Claude agent has, a card, Stop on it and one
completion notification, where a Bash task has none", linking `codex/references/incidents.md:281-283`: "Measured
2026-09-12 against the VS Code extension 2.1.269 … a Bash task, whatever its description says, is not on it, is not
stopped from it and is not continued by a message". `plugins/entrust/plugin/skills/claude/SKILL.md` says the
opposite of the same kind of task: a long-running script "runs as one background Bash task described
by what it runs: the task is on the agent map, and Stop on it reaches everything it started". The launcher's `--new`
plain mode waits for the run with no early return and passes SIGTERM, SIGINT and SIGHUP to the driver
(`modules/adapter/agent-run.mjs`). The ten-minute ceiling and the
`RUNNING=` rerun come from the proxy's own foreground Bash call (`modules/adapter/agent-run.mjs`); a background
task has no ceiling, and on 2026-09-29 one ran for 105 minutes. The proxy cannot move its call to the background,
because a subagent ends with its turn: one that did returned at once and was counted as reported
(`codex/references/incidents.md:65-71`, "The unverified wrapper"). On 2026-09-29 the VS Code extension listed a running
background Bash task under its description in its background task list. Whether that list is the agent map, and
whether its Stop reaches the driver, is not measured.

**Issue text.** A Codex agent needs its Haiku subagent only for a card on the agent map. The coordinator can run the
launcher itself as one background Bash task with no proxy tokens, no relay
that can paraphrase the status lines, and no ten-minute ceiling or `RUNNING=` reruns. The codex page names only the
proxy, and its reason contradicts the claude page and may be out of date. The page should name the background task
as a supported route, say what it shows and how it is stopped, and support it, after measuring the current extension's
task list and its Stop on such a task.

## E103. In `dontAsk` mode the codex page, and the advisor page that loads it first, do not load, because the Codex status line it runs needs an allow rule the page cannot give

**Evidence, level 3.** `plugins/entrust/plugin/skills/codex/SKILL.md:22` runs `scripts/status.mjs` through Claude Code's
`` !`…` `` substitution as the page loads, and its frontmatter (`:10`) pre-approves it with
`allowed-tools: Bash(node *codex/scripts/status.mjs*)`; at `5f69cd0` `plugins/entrust/plugin/skills/advisor/SKILL.md:12` resolved its
advisor in Claude Code through "the codex adapter after its status check", that page (level 2: it no longer said to load
the page first); today the advisor reaches an adapter only for a named model the host does not run natively (`:12`),
and `plugins/entrust/plugin/modules/adapter/README.md` loads an adapter's page only for a provider the user
named. On 2026-09-29,
Claude Code 2.1.280, a `claude plugin eval` case that loaded `entrust:codex` ran in `permissionMode: dontAsk`, and the Skill
call's result was "Shell command permission check failed for pattern … Permission to use Bash has been denied because
Claude Code is running in don't ask mode": the model never received the page. The same case with the operator's
`--allow-tools "Bash(node *codex/scripts/status.mjs*)"` loaded it, so the pattern matches and the page's own grant is what
`dontAsk` ignores; the permission-modes page lists reads, `permissions.allow` rules and PreToolUse hook approvals as what
`dontAsk` runs, and no skill's `allowed-tools`. In headless `claude -p` sessions the codex page loaded in Manual
(`default`) and auto mode with the grant and was cancelled in Manual mode without it. Before the status line the codex page
loaded in `dontAsk` with no rule. `coordinate` carries no status line and loads there; what a coordinator does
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

## E111. The pages keep Luna out of judgement, and on one run Luna at high effort was the strongest dissenting critic (research)

**Evidence, level 1 for the pages, level 3 for the run's outcomes, level 2 for the generalisation.**
`codex/references/models.md:11-17` names Luna
for the bulk tier at `high` "for extraction, classification and verification", Sol at `medium` "for review, refutation
and judgement", and Luna "the first choice for scouting and independent units". On the ledger run of 2026-09-29/30,
with no other Codex model available, Luna ran at `high` as the critic of each recommendation
(`plugins/entrust/research/2026-09-29-ledger-options/rounds.md`, `02-options.md`; neither records the effort): it said
E92's isolation belongs with the unit that knows the agent's directory (it named the launcher) — the judge kept the
driver's private directory, which shipped a regression, and the owner's rework names each run's folder after the
agent's report directory, in the driver; its E89 "delete the classifier" and its E52 objection were upheld by the
judge, and its E75 objection was not (`02-options.md:19-20`); it corrected a Fable analyst's reading of "one place"
for text; its refinement of the retro was the owner's pick. As a wide diff reviewer it was weak: nothing found in a
1,763-line code diff, 3 minor findings in the page diff, at 576k and 821k tokens. Raised by the owner, 2026-09-30.

A second run, level 3 for its outcome: on 2026-09-30, at the owner's request, Luna at `high` ran in parallel as the
dissenting critic of one recommendation, how the skill-page test (`scripts/skills.test.mjs`) and this ledger should
hold E77 and E78. It agreed with two of the recommendation's five points and amended three; all three amendments
were taken, and one was decisive: E77's `wc -w` check was the entry's only reproducible measurement, so it was kept
rather than replaced (the owner later moved it to the Evidence). Its verdicts are in the run's report, kept outside
the repository. Two amendments show in what they changed: that measurement, in E77's Evidence until the entry closed
on 2026-09-30, and the commands.md sentence the entrust changelog kept; the third shaped a check tying the test's
known violations to ledger headings, which was removed later, when the owner chose to have the test fail on every
violation.

**Check.** `grep -n 'bulk' plugins/entrust/plugin/skills/codex/references/models.md`;
the verdict table in `rounds.md`.

**Issue text.** The pages keep Luna, the bulk model, out of judgement, and one run suggests that at
`high` effort it is a strong dissenting critic of a single recommendation while it stays weak on a wide review.
Measure it: the same set of recommendations criticised by Luna at `high`, by Luna at `medium` and by a strong-row
model, scored by which dissents the judge or the owner upheld. If the result holds, give Luna a critic role in the tier table and
the effort rule that fits it.

## E113. Each level of the temporary directory chain is checked once, after it is made, and never for its mode

**Evidence, level 2, from reading.** `plugins/entrust/plugin/modules/workspace/run.mjs`
(`privateDirectory`) makes a level if it is missing, then `lstat`s it and refuses a symbolic link, a non-directory or
another uid's directory, and nothing else: it reads no mode bit. `directoryChain` calls it level by level,
so a level swapped for a link after its own check and before the next level is made under it is followed, not caught.
A group- or world-writable level of this user's own passes unchallenged. The Codex driver's run directory and the
state directory are both made through it (`codex/scripts/driver.mjs` `runTmpDir`, `modules/workspace/run.mjs` `stateDirectory`).

**Check.** Read `privateDirectory` in `modules/workspace/run.mjs`: no `st.mode` term, and no re-check after the next level's `mkdirSync`.

**Issue text.** Each level of the temporary directory chain is checked once, after it is made, so a level swapped for
a link before the next level is made under it decides where the run's files go, the same class of race E44 closed
for the lock. A level's mode is never read, so a group- or world-writable directory of this user's is accepted as
freely as a private one. Close the window (make each level relative to an opened directory handle, or verify the
leaf's own realpath right after creation) and refuse a group- or world-writable level, or record why neither is
needed on a per-user TMPDIR.

## E114. Two cases of the lock suite fail inside Codex's sandbox and pass outside it on the same tree

**Evidence, level 3 for the failure inside the sandbox; not reproduced outside it.** On 2026-09-30 a Codex agent ran
`node plugins/entrust/evals/lock.test.mjs` twice inside its sandbox, on main at `510defe` with a branch on top that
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

## E140. The agent-run D6 fixture fails when the checkout is inside ~/.codex

**Evidence, level 3.** `evals/agent-run.test.mjs:942-962` registers a worktree writer and prepares it using the
test process's checkout. `codex/scripts/driver.mjs:602` protects `~/.codex`, which also contains Codex-managed
worktrees. On 2026-10-20, `node evals/agent-run.test.mjs` failed D6 with
`refusing to grant write access ... it is inside ~/.codex, which holds the rollout receipts`.
The same suite from an unchanged `d2648db8` archive under the checkout reproduced the same failure:
70 cases passed and D6 failed in both runs.

**Check.** Run the suite from a checkout under `~/.codex/worktrees/`. The first worktree-writer preparation in D6
is refused before the continuation assertions.

**Issue text.** D6 relies on the checkout being an admissible write target, so its result depends on where the
repository was cloned. Use an isolated admissible fixture repository for this test; keep the production guard.

## E141. OpenCode offers no signal that its model catalogue is final, so a bounded wait can still end early

**Evidence, level 3.** No route of OpenCode's V2 API says that a location's model list is final
([opencode-catalogue](research/2026-12-03-opencode-catalogue.md)). The adapter now waits instead: `status`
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
