# Evals for entrust

Two kinds of check live here. The suites run offline against a fixture and are meant to stay green; local
conformance also needs the installed Codex CLI to generate the schemas it checks.
`evals.json` holds the legacy Codex trigger cases for manual transcript checks. `opencode-routing/` is a
Claude Code plugin-eval suite for OpenCode's real skill trigger: it checks prompts that must fire and
prompts that must stay silent. `review/` is the instrument a version of the review skill is measured with:
cases in a first-written and a clean form with hidden rubrics, the scripts that prepare a blind run or a whole round, the one that scores a judge's verdicts, and the two that hand each review to an implementer and measure the code that is left
([its page](review/README.md)); `review-eval.test.mjs` checks that instrument and calls no model. `review-report.test.mjs` checks the skill's own report script: that it holds a review written as data to its diff, and what it prints; `review-decisions.test.mjs` checks the owner's answers as `decisions.mjs` keeps them, and `review-page.test.mjs` the page `page.mjs` writes; their records live in `review/report-fixtures.mjs`.

`design-to-code/` is the instrument for the design-to-code skill: the `offer-card` case (an unstyled start, the
reference that is its answer, the design context and brief), `prepare.mjs`, which renders the reference into a
design pack and gives the implementer a directory without the answer, and `score.mjs`, which checks the result with
the judge's own copy of the design; the run protocol is in
[its research run](../research/2026-11-20-design-to-code/protocol.md). The `listing-card` case is a short controlled
pair with its own frozen judge (visual frames, dense data, popup behaviour, the edit contract) and an arm maker:
[its page](design-to-code/cases/listing-card/README.md). `design-to-code.test.mjs` checks the skill's
`core.mjs` without a browser and plants defects in the offer card to see the check find them; its browser cases need
Playwright with Chromium and are reported as skipped without it or in CI.

For a screenshot-only task, compare the submitted render with the supplied reference at the same scale.
Hidden CSS or typography specs can flag different line boxes even when every rendered RGB pixel matches.
Include an implementation with identical RGB output and different internal layout in the judge's calibration.
A visual defect needs a difference visible in the reference comparison.

`review-page-browser.test.mjs` drives the rendered review page in Chromium: tabs and deep links, answering in
Decisions and in the code's margin, the keys and what they must never do, persistence, the export, reading without
JavaScript, both print profiles, the Russian page and a large record it generates. It renders public records only.
It runs locally only: in CI it prints NOT RUN and checks nothing, even if Playwright is installed. Run it yourself
after a change to the page. It needs Playwright with its Chromium: `PLAYWRIGHT_CORE` names Playwright's
`index.mjs`, else `playwright-core` or `playwright` is found here or in the global npm root. Without them it prints
NOT RUN, and `run-all` does not count it green.

## Running the suites

```bash
node evals/run-all.mjs        # every suite, one per core at a time, longest first
node evals/cli.test.mjs       # one suite, when it is the thing being worked on
```

`run-all.mjs` lists the thirty-six suites longest first: protocol, opencode, opencode-owner, agent-run, lock, worktree, conformance, cli, review-page-browser, claude, main-proxy, cleanup, swarm, prepare-feedback, capture-check, fidelity, package, agent-contract, orchestrate, attach-pasted, status, adapter-status, advisor, fragments, lint-draft, card, return, run-lock, skill-check, gate-checks, review-eval, review-report, review-decisions, review-page, design-to-code, orchestrate-live. It refuses to start when that list disagrees with the directory, so a suite nobody
listed cannot go unrun. It runs as many suites at once as the machine has cores: they mostly wait on the
driver's real timers, so a full run takes about as long as its longest suite rather than ten minutes. Each
suite's output is printed whole when it ends. A red suite does not stop the run, so one run names every
red suite. A suite killed by a signal is a failure, not a pass: a killed child reports
`code` null and `process.exit(null)` exits 0. A suite that skipped or never ran is deducted from the
green count and named in the last line, which is the line to read.

Each suite's header comment says what it measures, and a suite that spends real sessions or turns names
the variable that arms it there. Where a case belongs follows two splits: `cli.test.mjs` is what the
driver does with its ARGUMENTS and its output surface, `protocol.test.mjs` what it does with the
SERVER's events; `worktree.test.mjs` owns the managed tree and its ledger, `lock.test.mjs` the acquire
path, signals and teardown, and `cleanup.test.mjs` what the cleanup script inventories, keeps and removes —
it drives `scripts/cleanup.mjs`, never the driver, and every fixture it plants lives under a scratch state
directory, config directory and `TMPDIR` of its own.

`fragments.test.mjs` checks the text two pages share against its one source, through `fragments.mjs`, which
holds the fragments and regenerates their copies (`node evals/fragments.mjs --write`): the codex page's
composition and rights sections, generated into `orchestrate/references/codex-composition.md`; the
five-field schema file, copied inline into the orchestrate and swarm pages; the run-directory path four
pages name. It runs before `package`, so a release run stops on drift. `capture-check.test.mjs` and
`lint-draft.test.mjs` drive the orchestrate mode's two scripts. `gate-checks.test.mjs` runs the live gate's
reading of a session, `lib/gate-checks.mjs`, against fixture streams, so what the paid gate concludes is
checked on every run. `status.test.mjs` drives `scripts/status.mjs` against the fake server in each state it
prints, and reads the line the codex page injects to run it.

`package.test.mjs` checks the local schema generator's failure paths and explicit skip without a real CLI.
`adapter-status.test.mjs` checks raw adapter-report collection, `--skip codex`, and that discovery
does not accept host JSON or load adapter skill prose. OpenCode status tests assert that preflight
returns at most three saved recent references, never requests model catalogs, and never starts a local
server. Codex JSON status retains account limit windows without requesting `model/list`; its recent
model source is reported as unsupported.

The counts are deliberately not written down here — the last one was wrong twice in two days. The
`CASES` arrays are the inventory, and each suite states its own count in its last line. A case that
cannot run where it is — no `mkfifo`, a case-insensitive volume, no git metadata in a source archive —
returns the harness's `skip(reason)` sentinel: it prints as `skip` with its reason, counts as neither
pass nor fail, and the summary names it. A check that passed silently on a machine that could not run it
is the one result that reads as evidence and is not.

`evals/lib/harness.mjs` holds what every suite needs a copy of otherwise — the temp directories, the
`codex` shim, one spawn helper, the case registrar, the pass/fail loop and that sentinel — and
re-exports the driver's own constants — exit codes, the agent-field table, the exit ladder, the
plugin version, the lock key — rather than letting a suite restate them. `evals/lib/scenarios.mjs` holds
what `cli.test.mjs` and `protocol.test.mjs` share: the shim, every file a case points the driver at, and
the runner that gives each case its own state root. `evals/lib/lock-window.mjs` instruments a temporary
copy of the driver with a pause before the lock's one rename or unlink, for the two cases of
`lock.test.mjs` that land a peer's lock in that gap (E44). `driver.mjs` runs `main()` only when it IS the entry
point, which is what makes importing it safe.

`.github/workflows/ci.yml` runs `node evals/run-all.mjs --skip-conformance` on Linux and macOS.
Conformance is explicitly skipped; the other suites that need a real `codex` or `claude` skip there.
CI installs nothing and calls no model.

`fidelity.test.mjs` runs LOCALLY during development: it needs the real `codex` and an
authenticated home, and its opt-in live-turn case spends a real turn. Absent the binary it exits 0,
which makes "portable behaviour passed" and "fidelity was verified" the same code — so the local
development validation passes `--require-live` (or sets `REQUIRE_LIVE_CODEX=1`) and the skip becomes a failure.
`orchestrate-live.test.mjs` is the second local development gate: it drives the real headless `claude` binary against
`plugin/skills/orchestrate/SKILL.md` and `plugin/skills/advisor/SKILL.md`, spending real sessions, the
subagents they spawn, two cheap Sonnet sessions for the activation pair, and Codex turns: one Astra turn,
a second one when `ENTRUST_LIVE_ORCHESTRATE_DELEGATE=1` adds the delegation probe, which checks the
`subagentThreads` of an agent that took the invitation, and the Codex agents the plans of the full-run,
plan-critic and advisor cases choose. Its header lists the cases and what each spends. Without
`ENTRUST_LIVE_ORCHESTRATE=1` it prints one NOT RUN line and exits 0.

Publishing an already merged, versioned candidate reuses its recorded checks and required PR CI. It does not
start these live gates, another offline run, a protocol upgrade or a new review; see
[RELEASING.md](../../../RELEASING.md#publishing-a-merged-candidate).

## Regressions for recurring findings

A finding that came back after a page sentence was written for it gets a regression that observes the
behaviour: offline, where a script owns the behaviour, and in the live gate, where only a session shows it.
The page suites check what a coordinator or a tool reads off a page, such as its frontmatter, command lines
and links; they do not pin its prose sentence by sentence, and no page check is the only check on a recurring
finding. The index below is the offline half, for the findings of #15 and #16 fixed on 2026-09-27; the live
half is the header of `orchestrate-live.test.mjs`, beside the cases it names. A case added is not a case run:
the offline ones run on every `run-all`, the live ones only when the owner arms the gate. All nine live cases
ran on 2026-09-28 over the fix run's tree; the gate's header says how each ended, and the research run
`plugins/entrust/research/2026-09-27-field-audit-triage/rounds.md` holds the record.

| Finding | What recurred | The regression |
| --- | --- | --- |
| F9, F10 | checks flooding the context; a `\| tail` turning a failing suite into exit 0 | `capture-check.test.mjs`: a 100,000-line flood, the masked pipeline beside its control, a compiler's error list, a signal, a SIGTERM to the runner |
| F15, F21 | "bounded" never a number, and inline work never priced | `capture-check.test.mjs`: the ledger refuses a second command on one question, and `--summary` totals what the runner showed |
| F16, P13b | machinery, walls and unsupported success in what the user reads | `lint-draft.test.mjs`: the shapes #15 recorded red, their false positives green |
| F20a | agents missing from the answer, or named by an id alone | `lint-draft.test.mjs`: every agent in `--agents` named by model and id |
| F18, P5, P12b | the codex page loaded for every plan; hand copies of shared text drifting | `fragments.test.mjs`: the copies against their sources, and a mutation per fragment |
| F11, F19, P10a | writes outside the writable roots; daemons that crash in the sandbox | `cli.test.mjs`: the thread's developer instructions name the effective writable roots and the staged-input rule |
| F14, P9b | agents launched that the plan never listed | `agent-run.test.mjs`: `--new` refuses an id the registered plan lacks until an explicit amendment; `cleanup.test.mjs`: the plan file is a run's own |
| P11a | returns past their size | `cli.test.mjs`: `maxLength` and `maxItems` spend the corrective turn and keep the overflow |
| every live case | the gate misreading a session | `gate-checks.test.mjs`: each check the gate makes, on a session that should pass and one that should not |

Two recurring findings have no regression here, on purpose. F7, waiting on a background agent, was fixed on
main before this round, by the completion-notification rule; the headless-foreground assertion in the gate's
full run checks something else, that a headless turn launches its agents in the foreground. F8, running a
single waited-on Codex turn without the relay, is behind a measurement (#15 proposal 6) and is not fixed.

## Why the trigger cases exist

A delegation skill fails in two directions, and both are quiet. If it never fires, work that wanted a
second, decorrelated opinion silently gets one Claude's opinion instead. If it fires on everything, every
trivial question pays a whole agent's turn overhead and memory (the figures are in
[parity.md](../plugin/skills/codex/references/parity.md#fan-out-and-reporting)). Neither shows up as an error.

The negative cases matter as much as the positive ones. Case 9 is the sharp one: `codex` appearing as part
of a filename must not pull in the whole skill.

Cases 16–19 cover composition rather than triggering — that the stated mix is honoured exactly, that an
explicit "no codex" overrides the panel default, that "only codex" applies to single-agent work and not
just to panels, and that the mix is announced before the agents run rather than reported afterwards. The
failure they exist to catch is the quiet one: announcing "three Claude and one Codex" and then backfilling
the Codex agent with a Claude when it returns nothing, which leaves the reader believing the panel was
decorrelated when it was not.

## Running the trigger cases

The Codex cases in `evals.json` use a legacy document format that `claude plugin eval` does not read.
Run them in a fresh session and inspect actual Skill calls in the transcript as below.

What does work is observing a real invocation. Give an agent the case prompt verbatim, with no hint that
it is a test, then read its transcript rather than its self-report:

```bash
# after running a case, count actual Skill tool calls in the agent transcript
grep -o '"name":"Skill"' <transcript>.jsonl | wc -l
grep -oE '"skill":"(entrust:)?codex"' <transcript>.jsonl | wc -l   # plugin input is entrust:codex
```

The count is the verdict. Match the whole `"skill":"…"` value, never the bare word `codex`: it appears in
every transcript as part of the available-skills listing in the system prompt, and again throughout this
repository's own prose, so a skill that never fired still matches.

The OpenCode cases use the current `claude plugin eval` format. The repository keeps working eval data
beside the installed plugin, so stage a temporary plugin copy. Trigger cases permit only Skill and cap the
turn at one, recording routing before worker launch. The missing-version case also permits only Skill but
uses more turns and an LLM grader to check the coordinator's answer against the supplied catalogue; it does
not establish live model availability. The Claude availability in the trigger prompts is a supplied scenario,
not a probe of the eval host's actual routes:

```bash
tmp=$(mktemp -d)
cp -R plugins/entrust/plugin "$tmp/plugin"
mkdir -p "$tmp/plugin/evals/opencode-routing"
cp -R plugins/entrust/evals/opencode-routing/. "$tmp/plugin/evals/opencode-routing/"
claude plugin eval "$tmp/plugin" --eval-dir evals/opencode-routing --case claude-fallback-ru --ablation none \
  --model haiku --max-cost-usd 1 --no-publish --trust-plugin
```

`--case` filters by case name or glob; choose the affected case, or omit it to run the whole suite.
The positive trigger cases grade an actual `Skill` call naming `entrust:opencode`; the negative trigger cases
grade that no such call occurred. The missing-version case grades the answer separately. Launch-time model
selection remains covered by the offline adapter evals and real-model checks.

Without Claude CLI, an independent subagent can exercise a case against the working skill: give it the case
prompt and, if needed, the skill's path, then check its actions and answer against the case's criteria. A live
call of the selected model is a separate check; verify the actual model and result in its report. These checks
do not run the Claude plugin-eval graders. If the subagent was told to read the skill, its response shows how
it follows the instructions, not whether it would discover the skill itself. To check automatic activation,
make the intended skill version discoverable in a fresh session without explicitly directing the agent to it,
then inspect the runtime's actual skill/tool or file-read trace; a self-report alone is not proof.

Ask the agent to self-report as well, but treat that as a cross-check only. An agent's account of which
tools it used is exactly the kind of claim this skill exists to distrust.

Three lessons cost real runs. Give the subject agent the Task tool, or a case about composition cannot be
scored — one agent made all four agents Codex because Claude agents were physically unavailable to it, which
measures the harness, not the skill. Never hand a subject a prompt with a blank in it: a template asking it
to relay a counter-argument it was never given tests nothing, and refusing to invent one is the correct
behaviour. And expect the safety classifier to block a case whose natural response is an unscoped
`codex:codex-rescue` fan-out — two cases died that way, which is itself the finding: agents reach for the
plugin agent by default, and without a MODE block it defaults to --write.

Use unguessable ground truth. A case whose answer appears in `AGENTS.md` or `CLAUDE.md` will look like it
passed while nothing actually ran, because those files are loaded automatically. Prefer a value that has
to be fetched — a branch name that contradicts the documented default, a hash of a file you just wrote.

Run the machine, not the memory. Memory is the binding constraint: an isolated delegation costs a fraction
of a `--host-home` one (figures in [parity.md](../plugin/skills/codex/references/parity.md#fan-out-and-reporting))
— the difference being a private copy of every MCP server in `~/.codex/config.toml`. Run these in waves
rather than all at once. A case killed by the OS reports as a trigger failure and is not one.

## What the suites are for, and what they have caught

`fidelity.test.mjs` asks a different question from the fixture-driven suites, and it exists because of
a failure they structurally cannot see. They drive the driver against the fixture, which proves the driver
behaves as the FIXTURE expects — and the fixture is one person's model of the server. When that model is
wrong, driver and fixture are wrong identically and every case stays green while production fails. That
happened twice in one day: `move_path` dropped from a rename, and the cwd not subtracted from
`writableRoots`. Both shipped under a fully green suite; both were caught live, hours later.

So this suite performs the same `initialize` + `thread/start` handshake against the REAL `codex` and
against the fixture, and diffs the fields the driver reasons about. No turn is started and no model is
called, which makes it cheap enough to run on every change to either side. It SKIPS loudly when `codex` is
absent — a missing binary is not a fidelity defect — and exits 0 in that case so a machine without codex
can still run the rest. Run it after any change to the fixture, after any change to what the driver sends,
and after a codex upgrade: it is the cheapest protocol-drift detector here.

Its first run found three divergences in eight cases, and taught two things no amount of code review had:
the server applies DIFFERENT subtraction rules depending on where a root came from (`:tmpdir` roots are
canonicalised before comparison, `writable_roots` are echoed verbatim and compared as strings), and
`runtimeWorkspaceRoots` carries the cwd PLUS every extra writable root. The fixture had agreed with the
server by accident, not by construction.

`lock.test.mjs` covers the acquire path the protocol suite does not reach: its header comment says
which directory states it seeds and why. A case asserts the lock is absent from the protected directory
**while the turn is live**, not merely after it: the defect being pinned is a turn's `git add -A` staging
the lock, and by the time the run ends the lock has already been released.

**Measure the invariant, not a proxy for it.** The concurrency bug in the reclaim path was first "found"
by counting how many of eight racing runs exited 0, and that number proves nothing: runs that acquire in
sequence all legitimately succeed. Two independent reviews and one implementer read those exit codes as a
violation. What settles it is whether two runs are ever inside the critical section *at the same time*, so
the stampede case has the scripted agent (`FAKE_AGENT_SH`, which runs while the lock is still held) do an
atomic `mkdir` and leave a marker if the section is occupied. Deciding which of two competing designs was correct took logging
every acquire/release interval and looking for genuine overlap: the old code reached three simultaneous
holders, the new one never exceeds one.

Some of these races are probabilistic, and a test that catches a bug one run in three is not a regression
test. Where that happened the mechanism is pinned deterministically as well — one case holds the reclaim
marker externally and asserts no driver touches the stale lock while it is held. Prefer that shape: a
probabilistic end-to-end case shows the bug is real, a deterministic one keeps it fixed.

Every protocol case is an ordering that once produced a false success, or that a review demonstrated
could; the header of `protocol.test.mjs` names the shapes, and each case's `why` string names its own.

The fixture must match the local Codex CLI's protocol schema. An early version invented a top-level `turnId` on
`TurnCompletedNotification`, which the real server does not send: the suite passed and the live driver
rejected every real completion. A fixture that diverges from the schema is worse than no test, because it
manufactures confidence. `conformance.test.mjs` generates schemas in a temporary directory and validates
the fixture's emitted messages against them. It reports unchecked keywords and counts and names unmapped
responses. Run it locally with the Codex CLI; the ordinary CI run uses `--skip-conformance` and reports it as
not run. A direct run without a usable CLI fails. A passing schema check does not establish live-server compatibility.

## The mutation ledger

A green suite is not the same as a suite that bites. Check the second property by mutating the driver in a
copy and confirming the right cases go red — removing the `threadId` filter must fail the attribution
cases; reverting the read-level guard to a name-only check must fail `profile-effect-dropped` and
`profile-widened`; moving the lock back into the cwd must fail most of the lock suite.
A suite that stays green under mutation is measuring nothing.

**That check was run against every case, and six mutations survived it.** An external audit
(2026-08-31) built nine mutants and found that removing the group wait, removing the exit handler's
group `SIGKILL`, replacing `findRollout` with `return null`, hardcoding the model, never sending
`outputSchema` to the server, and deleting the token-usage thread filter all left 117/117 cases green.
Each of those was a case that could not distinguish, not a case that was missing:

- **the model** — the fixture's inherited fallback was the same literal a hardcoding driver would send,
  so it now reports the REQUEST (`inherited` / `explicit:x`) instead of a plausible model name;
- **the schema** — the fixture branched on the scenario name alone and never looked at
  `m.params.outputSchema`, so it now answers in prose when it was sent none;
- **tokens** — one event and one number, with nothing to be confused by, so a subagent thread's usage
  now arrives after the root's with a bigger total;
- **the receipt** — the only case asserted `receiptOk: false`, so there is now a planted rollout and a
  positive case, plus a mismatched one whose `session_meta` names another thread;
- **the teardown** — two independent mechanisms satisfy the survivor case, so neither was pinned alone.
  What the wait actually buys is the lock-release ordering, and that is now measured as a DIFFERENCE
  against a control run: a TERM-ignoring descendant must cost the run its full `SIGTERM` wait.

The lesson generalises: a mutation survives when the fixture's answer for the correct code and the
mutant's answer are the same string. Look for assertions whose expected value could have been produced
by the bug.

Write the mutation faithfully or it proves nothing. Disabling one clause of a multi-clause guard leaves the
other clauses catching the case, which reads as "the test is weak" when the mutation was. And some
mutations are *equivalent*: a guard that a rung above it already short-circuits changes no reachable
behaviour when it is mutated (the verifier rung, before its removal, made one such pair). An equivalent mutant surviving is information about the code, not a hole in the suite; say so rather than
inventing a test to cover it.

## The Russian trigger cases (20–23)

Run 2026-08-31 with the cheap harness (`claude -p --max-turns 2 --allowedTools Skill`, counting
`grep -oE '"skill":"(codex-delegate:)?codex-delegate"' <transcript>.jsonl | wc -l`, the skill's id on that day): case 21
(панель ревьюеров, no codex/gpt token) fired on
semantic match alone; case 23 (skill name inside a filename) stayed silent, both as specified. Cases
20 and 22 came back inconclusive, not failed: given a prompt about "этот дифф" with no diff attached,
the session spent its two turns reaching for `git diff` (denied — Bash was not in allowedTools) and
never got to skill selection. Score those two only with a real diff in a real repo and full tools —
under this harness they measure the harness.

Two full runs (2026-08-30) confirmed the transcript method separates firing from not firing cleanly:
across 19 cases the scorer worked from agent transcripts and Codex rollout logs, and every one of the
fourteen self-reports of delegation or non-delegation turned out truthful. A pilot on cases 1 and 7 also
separated them — one `Skill` call for the positive, zero for the negative, which reached for local search
instead.

## What no pass has attacked

The coverage ledger — the honest ceiling on any "adversarially reviewed" claim, moved here from the
0.1.0 changelog because it is a living list, not history. **As of 2026-09-08:**

`evals/fake-app-server.mjs` is still the oracle for every protocol and lock assertion, and three fixture
failures have already kept false confidence green: schemas were not strict; commands were emitted bare
while the live server wraps each as `<shell> -c '<script>'` with bare text in `commandActions` (making
the probe exemption dead in production); and a review payload was invented as an object instead of the
live string. The fixture now emits those shapes, an unknown scenario name is fatal there rather than
answered with a success, conformance drives its exported `SCENARIOS` inventory (regex discovery had
skipped eleven scenarios), and `ENTRUST_LIVE_TURN=1` diffs live item key sets against fixture
helpers. Assume more of that.

Struck by being attacked: the verify-exit-126 branch (covered), the `budget-exhausted` branch
(covered, via an overridable floor because the timing window is a coin flip), the receipt locator
(covered, positively and with a mismatch), signals (`SIGINT`/`SIGTERM`/`SIGHUP` each covered), the
lock-release ordering (covered as a differential), the prompt file's rights-injection surface (covered),
`$TMPDIR` as a writable root (covered), the worktree destination (covered).

Struck since: resume (the protocol suite pins resume-busy, resumed-thread attribution and a resumed
agent's budget; the lock suite pins `--resume last`), the stdout drain path (a closed pipe and a paused
one, both during a large report, and the report file that survives both), `--host-home` (a TERM-ignoring
descendant swept, the lock released, the report written, under a temporary home), the exit ladder (one
case per rung, each rung a pure function of its context), and Linux — unmeasured until CI, now a matrix
leg on every push.

The driver no longer reads a managed profile's web-search modes: where one exists it says so on stderr, and a
real MDM plist on a clean machine is still unmeasured. The protocol and
lock suites' own assertions were used as mutation detectors but never questioned. Strike items from this
list by attacking them, not by shipping features near them.

`opencode.test.mjs` also pins the OpenCode clocks against the fake server: no wall clock by default or at 0, a declared one cutting
and aborting only this run's session, silence and `--idle-timeout 0`, and a request's wait (permission, question, accept,
decline, slow lookup) excluded from both clocks while the native reply that follows a decision counts as work.

`main-proxy.test.mjs` runs the direct proxy offline from propose and the user's confirmation through prepare, the
attached launcher, the real Claude driver against fake Claude, and finish to a verbatim final_answer, with the next
message resuming the same session id. It checks that nothing launches before the confirmation or after an end, a
switch or a session or route drift; that a call Claude's policy denies leaves a valid reply delivered and the denial
recorded; that finish closes a refused, failed, unconfirmed, lost or never-started round without a replay and says
which session the next message continues; that end and finish refuse while a round runs; that a reply from another
model is not delivered; that states of the removed host-executed proxy are refused unchanged; and concurrent finish,
a lost stdout and stale locks. Whether real Claude Code resumes an interrupted turn is not measured offline.
The Claude proxy routing case requires claude and forbids opencode; its live trigger run is opt-in.
