# Decisions of the coordinator-efficiency run

Every decision this run took, with who took it, why, and what it replaced, so a later session can see the motivation
and not re-propose a rejected option. The run studied how efficiently `orchestrate` and its coordinator worked
([README.md](README.md)), planned improvements ([plan.md](plan.md)) and implemented them. It was coordinated by one
Claude Code session with Sonnet workers, Opus and Fable critics.

**Format.** One entry per decision, four lines: *Decided* (what), *By* (the owner, the coordinator, or a named agent),
*Why* (the reason and evidence), *Replaced* (what it displaced, or "nothing"). Owner words are paraphrased; the
repository's `DECISIONS.md` files hold the decisions a future session might otherwise re-propose and link to the four
entries under "Owner decisions". The run's temporary card, briefs and agent returns were the sources and are not kept:
a figure here that was not re-run says so. Session identifiers, titles and quotations are left out by the
[publication permission](#publication-permission).

Agents named: S1 scout; M1 to M8 measurers; W1 to W3 workers (answers, curse of knowledge, records); V1, V2a, V2b
verifiers; R1, R2 final readers; P1 privacy reader; A1 architect (Fable); X1 architecture critic (Fable); C1, C2 plan
critics (Opus). Workers of phase 3: WR records, WA rules, WM measuring tool, WT page text, WC card script, WF return
script, WB brief check, WX trial, WL release notes.

## Owner decisions

The decisions the owner worded. The four headings below are linked from the repository's `DECISIONS.md` files; keep
them as written.

### Approvals agreed once

- **Decided.** The team is agreed once, at the start, when a need appears, or before a milestone, not at each launch.
  Cheap read-only quality roles (the verifier, the final reader, a privacy reader, a scout) need no further word. A
  model above the plan's cheapest tier, another route, a new right, a commit or publication, and spend past the plan's
  ceiling still need the owner's word.
- **By.** The owner, in the second request of the run (phase 2); the coordinator turned it into the three lists below
  (decision O11, "Phase 3 defaults").
- **Why.** The account of what happened: in phase 2 the coordinator had a finished plan from the architect and proposed
  a Sonnet verifier and a Sonnet final reader to check it, then waited for the owner's word. Both roles are on the
  orchestrate page's own minimum team (the verifier is on every card, the final reader is chosen at draft time), both run on the cheapest model, and
  without them the answer is worse. The wait followed the letter of two rules: the root `AGENTS.md` fan-out rule
  ("state the agent count and models before spawning and wait for approval"; an edit to the plan voids the approval) and
  the page's "a role outside the approved card needs a new decision". The final reader was not on the page's default
  team table, so it was always "outside the card" when its turn came, and a new request in the same session started a
  new plan without carrying the earlier approval of the standing roles. Such roles raise the quality of the
  answer and run on the cheapest model, so their use is agreed once and not per launch. The coordinator took the
  owner's decision as the approval of the phase-2 verifier and final reader and launched them (V2a, V2b, R2). The earlier root decision had already rejected a word asked for each launch (by one reader's count, not
  recounted, it was asked four times before an answer) and also a general go-ahead that names nothing. The new rule
  keeps both rejections apart: standing rows are bounded by role, model and a ceiling in agents, and the owner sees
  them on the first card; "a general go-ahead" named no role. Token or dollar budgets stay rejected (entrust D5).
- **Lists (O11).** Approved by invoking the skill, at default models: the roles the page requires or times (verifier,
  plan critic, both reads, final reader). Approved once with the card as standing rows: read-only roles on the
  cheapest model that serve quality or orientation (scout, a second verifier reader, a privacy reader where the
  repository requires one, a replacement for a failed agent in the same role and model) and continuations within
  scope, under one ceiling stated in agents and agents alive. Always the owner's word: a model above the cheapest
  named tier, another provider or route, a write scope, right or network change, a commit or publication, going past
  the ceiling, the pause at three times the pilot, dropping a required role, a new milestone that changes the work.
  An owner who wants to be asked strikes the standing rows. The lists have one owner, orchestrate's `plan.md` page;
  the root `AGENTS.md` keeps a short rule that links it (architecture critic, objection 8: four parallel statements of
  one list were the risk).
- **Replaced.** The root `AGENTS.md` fan-out sentence and the old root D1 ("a plan is approved only as the owner last
  saw it"); the old D1 sits under "Rejected" in the new entry.

### Publication permission

- **Decided.** Aggregate and per-session usage figures and the description of the session's stop hook may be public in
  this repository. Session ids, session titles and owner quotes may not.
- **By.** The owner, answering the privacy reader's question in phase 1 (the owner allowed the scope above, with
  the three exclusions stated by the reader and accepted).
- **Why.** The first privacy read found the research files' per-session figures and the hook's description private by
  default under the repository rule ("track only material safe to publish on this repository's front page"). Without
  a recorded answer the next privacy reader would hold the figures back or ask again; the run's temporary card, where
  the answer first lived, is lost with the run directory (entrust D7). The exclusions follow from the owner's words,
  and they remove the identifiers that make the figures traceable to a private session.
- **Replaced.** The default of holding such figures back; the reader's question at every read.
- **Follow-ups.** Phase 1's repository copies were reworded where they paraphrased owner messages nearly verbatim (to
  counts and classes), and a speculation about a username was dropped. In phase 3 a grep over the research folders
  found only placeholder home paths, so the planned "privacy pass over twelve flagged files" shrank to one grep by the
  privacy reader (see "The deviation while the owner was not asked" below). Recorded in the root `DECISIONS.md` as D8.

### "Executor" names the model

- **Decided.** In orchestrate's vocabulary "executor" is the owner's word for a model level, the ordinary cheap worker
  model, not a class of agents. The pages say "the host's cheap tier (Sonnet in Claude Code, Terra in Codex)" beside
  it; "agent" names the class. No role-to-model column goes on the models pages for now (settled: choice 6 below).
- **By.** The owner's own use of the word in the second request (the owner introduced the terminology so that a smart
  coordinator model would not be used as an executor of shell scripts); the coordinator applied it after the
  architecture critic read the request (X1, objection 11) against the plan.
- **Why.** The plan's item T point 1 defined "executor" as every agent that is not the coordinator or a relay. Under
  that, a Fable critic is an executor, which blurs the line the owner asked to keep: a strong model is not used to run
  scripts. A role-to-tier column on both models pages restates a map that orchestrate's page already owns, and three
  places would have to agree.
- **Replaced.** Item T point 1 (the class definition); point 5 (the models-page column) is settled as not built (choice 6 below).

### Decisions recorded with their motivation

- **Decided.** A run's decisions are recorded with their motivation in the run's research folder (this file),
  alongside the study and the plan; the repository's `DECISIONS.md` keeps only what a future session might otherwise
  re-propose and links here.
- **By.** The owner, in the third request (implement the full plan; record every decision, so the motivation is clear).
- **Why.** The run's card is temporary (entrust D7) and a later session cannot see why a choice was made. The owner
  asked for the same folder as the research so reading the study leads to the reasons. Records of owner words go no
  further than what the owner allowed public (no separate file of owner messages; the paraphrases here are the record).
- **Replaced.** Decisions left in the temporary card; a copy of every run decision in `DECISIONS.md`.

### Other owner decisions and requests

- **A full improvement plan, through Fable as critic and architect** (phase 2). The question asked was for a plan whose
  decisions are examined by the strongest model as critic and architect. The coordinator launched one Fable architect (the owner-named model), read-only, to
  write the plan.
- **Continue a thread or start fresh** (added to the same request). Became item K. Sent to the architect.
- **The card shown in every message** (added). An earlier-session report of this effect came from a Codex
  coordinator that reads each sentence literally; it was not observed in this run. The architect searched the history for the wording a literal reader takes as "show the
  card in every message" (finding in P2-4 below).
- **Review `AGENTS.md`** (added). Became item G.
- **Why was the scout not a default?** (asked in phase 3). The plan's item 4 judged a scout before every plan to cost
  about 4.5 USD against a serial agent for little, and the role already exists with its trigger; it became a standing
  pre-approved row instead (decision O11). The coordinator answered in chat.
- **Implement the full plan.** The run continued under the approved plan and the approvals agreed once (root `DECISIONS.md` D1); the coordinator took the order
  as the authority for the defaults below.
- **Commits and a draft pull request allowed** (phase 1). The coordinator ran git itself under that word, one theme per
  commit and without attribution trailers (the repository's `AGENTS.md` overrides the host's attribution reminder), after a privacy
  reader (P1) read the files, which the repository rule requires before research files are committed.

## Phase 1: the study

- **Card approved; plan critic first; no architecture critic.** By the owner (approval) and the coordinator. The task
  was read-only research with no concept added, so no architecture critic; skill edits were left for a later phase
  with its own card. The plan critic (Opus, C1) read the card and draft briefs before any agent started.
- **C1's five objections applied after reading the cited places.** By the coordinator. Usage is counted once per
  message id; an agent's figure is labelled the host's last-call figure; coordinator and subagent events and
  compactions are separate kinds; the budget is in pages and bytes, not self-counted tokens; raw files are the
  harness-saved bytes with checksums. Three drops applied: the worker builds on the existing `prepare-feedback
  process` instead of a new counter; raw files left the worker inputs. Why: each cited place showed the plan's counter
  duplicating one that exists, and a figure of the wrong kind. The verifier's "outside view" on recommendations stayed
  but marked as judgement.
- **Amendment: two added tasks (curse of knowledge; research and records).** By the owner (added, approved), the
  coordinator adding schema items for them and two workers (W2, W3) with no new agents beyond the card's ceiling.
- **Scout blocked; method changed.** By the coordinator, on S1's return: list-event pages arrived inline, so full
  paging of every session was not viable. A 100-event test showed unfiltered pages are saved by the harness to a file,
  and the pilot ran through files. Big sessions (hundreds of pages) went to the owner with the pilot's per-page cost,
  and each measurer got a page cap of three times the pilot.
- **A race in the page-saving script found by reading it.** By the coordinator. The "latest" mode took the newest file
  across all agents; with parallel measurers that mixes sessions. The briefs override it with an explicit saved path
  and a per-page session check.
- **Measurer allocation.** By the coordinator within the card: eight measurers (three tiny sessions in one, one
  Fable-coordinated session, one full mid-size session, and four newest-window readings of the biggest ones), at most
  six alive.
- **A deviation, acknowledged.** Six measurers ran at once against the card's "no more than five at once". W2 noticed;
  the coordinator reported it as a deviation from the approved card in the answer.
- **Measurement complete: 11 sessions, one loaded orchestrate as a skill.** By the coordinator from the measurers'
  returns. Later V1 limited "only 1 of 11" to the eight full sessions. Shared-script defects the measurers met (a
  false positive for "skill loaded" from a quoted line, a compaction counted twice, a segment cut one event off, the
  token-call count running to the session end) were reported, not patched in the shared copy; the verifier and W1 re-checked
  them in every metrics file.
- **Verification rounds.** By the coordinator under the page's two-round rule. V1 round 1 held most figures and
  refuted four (a citation, a size, a share method, an owner-quote leak in a repository copy); both workers were
  continued to fix. V1 round 2 held 7 of 10 fixes, three in part. A third round was not run (the two-round rule); the
  answer marked those corrections as not re-checked.
- **Fixes that changed the answer.** "Equals the cent" was replaced by the cost script's results (the cache-write
  multiplier 1.25x against 2x stays unsettled); one claimed ratio was the shared script's off-by-one (recomputed:
  0.8% and 3.9%); dollars stayed a reading by the owner's word (entrust D5), so the report's first choice was
  tokens only.
- **Final readers R1 (two reads) and privacy reads P1 (three).** R1's gaps (a scout contradiction, no "what belongs in
  the skill", records purpose and missing records, no reuse mechanism, an unlabelled snapshot) were fixed by W1 and
  W2; the last read's remaining gaps went into the draft as "Open" and were not edited in. P1 required rewording owner
  paraphrases to counts and classes before the commit. Committed with no trailers and pushed to the draft pull
  request.
- **Usage-limit stop.** Workers stopped at a usage limit and were continued by message afterwards. Why: the order of
  steps and files was intact in the run directory.

## Phase 2: the improvement plan

- **P2-1. One Fable architect, read-only.** By the coordinator on the owner's request. Effort inherited from the
  session; the verifier and final reader waited for the owner (see "Approvals agreed once").
- **P2-2. Two fresh Sonnet verifiers, one by claim type.** By the coordinator. V2a checked repository text and
  history; V2b the measured claims, by script from the transcripts. Why: the architect's own counts were unverified,
  and measured claims need a different method from text claims.
- **P2-3. Plan not edited; its errata are the verifier tables.** By the coordinator. The corrections are applied in
  [plan.md](plan.md) now (marked). V2a: about 100 repository claims, about 85 confirmed, 5 refuted, 8 not proven.
  V2b: 22 measured claims, 16 confirmed, 4 refuted, 2 not proven. Refuted: the card writes (33, not 42), the cache-write
  multiple, one continuation count, and the cache label; none of the five repository errors was in the answer draft.
- **P2-4. Source of the "card in every message" effect.** By the architect, from the history of the page: entrust
  0.46.0 to 0.47.0 said to name the card path in every phase report except the final answer, and "phase report" was
  never defined, so a literal reader named the card in every message; removed in 0.47.1. Three weaker causes remain
  and are addressed by item C's closed list of three moments.
- **P2-5. Answer sent with open notes.** By the coordinator: the second final read's one open point
  (the verifier-tier doubt, settled by the page's text on the executor model) and a late slip (a figure said "twice too
  high" that is twice too low, on a cache multiple) were appended to the draft's "Open", not edited in.

### The plan's items and their verdicts (by the architect, adopted by the owner's order)

Each item's recommendation, the strongest alternative it rejected, and why. All are reversible; "do nothing" was an
option for each.

- **R, one run report in `prepare-feedback process`** (context, tiers, contract, duplicates, returns, card). Chosen:
  extend the existing script. Rejected: a new script, because it adds a second transcript parser and a Claude
  transcript parser does not belong on the shared page (portable workflows). Tokens by model, no dollars by default.
- **T, keep the tiers apart.** Chosen: one vocabulary, the fork gap closed in the Claude adapter, the cap made exact,
  plus R's tier audit. Rejected: pinned agent types (a launch-time guard) because 67 of 67 launches under the loaded
  skill carried a model, so no failure exists to fix, and a custom agent type changes the system prompt for every
  executor; a hook, because it is host-specific and cannot tell which run is active. Held as the next step if the audit
  shows a breach. Amended by "Executor names the model" above.
- **M, the coordinator's model: a staged trial.** Chosen: a plan-only probe, a replay of frozen decision points, then
  instrumented real use. Rejected: paired full runs (two full runs cost about 60 and 330 USD each by the harness
  figure, and "one session a side speaks for its case only", entrust D5). "Better" is written before any run: fewer
  owner corrections after approval and fewer relayed claims later refuted first.
- **C, a structured run card with a script** (`init`, `add`, `show`, `check`), shown in three moments only. Chosen over
  a skeleton from the temp-dir script, because nothing then keeps rows well formed or checks them at the end and the
  behaviour returns to a sentence (entrust D8); `temp-dir.mjs` serves five other callers.
- **F, file-first returns.** Chosen: the agent writes its return to a file and hands back a short text. Rejected: a
  coordinator-side size check, which acts after the tokens are already in context. Narrowed later (X1, below).
- **B, briefs as checked files.** Chosen: a brief check command plus two sentences (a shared tool has one owner; a
  defect found in it is returned, not patched in a private copy). Rejected: a shared blackboard file, which helps only
  agents that read it at the right moment and makes agents depend on unverified notes. Cut first if fewer moving
  parts are wanted. Narrowed and held later (X1, below).
- **K, continue a thread or start fresh.** Chosen: one decision table. Fresh always: judging what the thread wrote, a
  reader without the conversation, an approval given mid-run, a run without the thread's skills. Continue always: the
  thread's own fix, an answer on its own addition, a re-check, missing return fields, finishing its own cut-off
  task. Judgement rows by size and idle minutes shown by the card. Why: 18 continuations measured; a continuation
  after a pause pays for the whole thread again (cold continuations rewrote about 1.3 million tokens); the costly
  case was a scout continued for a new long step on a 247k thread. Rejected: a script that decides, since whether new
  work needs what the thread read is a judgement.
- **A, approvals by class and ceiling.** See "Approvals agreed once". Rejected: a token or dollar budget (D5).
- **G, review of both `AGENTS.md`.** Chosen: the edits table (two rows in "Where to look", a Checks row, a Commits
  clause, the rewritten fan-out rule, a clause on where a no-write agent puts a defect, the privacy order). Rejected:
  moving the rules into skills, since they are this repository's and a portable skill does not carry them.
- **U, reuse across runs.** Chosen: a complete index with a "settled" column, a test that fails when a run has no
  row, and a row in the root `AGENTS.md`. Rejected: a sentence in rnd (rnd is portable and owner decision D13 turned
  down a neighbouring line); a lookup script; a separate findings file.
- **S, small text fixes** (a final-reader row on the team table; effort where the host cannot apply it; the pause
  counts input units; "continue once" is once per failure; ranged reads of pages; load a deferred tool before use).
  Not carriers, because none was observed skipped, only missing or ambiguous.
- **L, the skill that did not load.** Chosen: a trigger in the Claude adapter's description for the command typed as a
  command. Rejected: a prompt hook (host machinery for one observed case). Shipped unmeasured; n=1.
- **W, tree writes last, after the privacy read.** Chosen: one line in the plugin's `AGENTS.md`. Why: a stop hook
  asked for a commit at 11 of 78 turn ends in this run (18% of the coordinator's context reads, run data not
  re-derived) and owner quotes were found in the tree copy before any privacy read.
- **H, records hygiene.** Renumber the duplicate ISSUES entry (E198); no 13 new READMEs, a rule instead; defer the
  changelog split (one session dominates the evidence; the release script reads the file); mark `protocols.md` and
  `roles.md` retired in the index; fix the two live broken links and no link checker for frozen archives.
- **D, record the publication permission.** See above.
- **The ten proposals of the first answer.** Kept and widened: 1 (R), 6 (U, with a test). Changed: 2 (C), 7 (U, a
  pointer in this repository's `AGENTS.md`). Replaced: 3 (F). Dropped as a default: 4 (the scout). Merged: 8 (into R).
  Kept: 5 (S), 10 (D). Kept in part: 9 (H).

## Phase 3: implementation

### Defaults taken under the order to implement the plan (O1 to O13)

By the coordinator, because the owner had ordered the full plan and fewer approvals. Each is reversible
and stands until the owner says otherwise.

- **O1a, the trial runs staged.** Stage 1 (six plan-only sessions the owner starts and marks) is prepared, not
  launched, because an agent cannot stand in for a coordinator session without changing what is measured. Stage 2
  (replay of frozen decision points, an Opus and a Fable answerer, a blind Sonnet scorer against the recorded outcome)
  runs now; stage 3 is the owner's real use. **O1b**, the owner marks stage 1. **O1c**, stage 2 is kept as a research
  record, not as a bench under `evals/`.
- **O2, tokens only (D5).** No dollars in the report by default.
- **O3, `card.mjs`** with `init`, `add`, `show`, `check`, not the cheaper skeleton.
- **O4, hand-back limit of 30 lines**, the existing cap on a `result`. Later settled at 10 lines (choice 1): the architecture
  critic noted that this phase's briefs use 10 and that at 30 the hand-back equals a compliant return today.
- **O5, the advisor keeps the top tier under orchestrate** (its own page); "strong reader" is renamed "source reader".
  Closes the issue on the two defaults.
- **O6, the `AGENTS.md` row alone**, no clause in rnd (portable).
- **O7, the description trigger is implemented with offline checks**; the selection measurement stays pending.
- **O8, the changelog split is deferred.**
- **O9, publication scope** is the owner's answer ("Publication permission"); the 12-file privacy pass was reduced to a
  grep (see "The deviation while the owner was not asked" below).
- **O10, this phase's card approved once**, with a ceiling of 30 agents, at most 6 alive and one top-tier agent at a
  time.
- **O11, three approval lists**; root fan-out rule rewritten; old root D1 replaced.
- **O12, the continue-or-fresh table** accepted as the rule, including "a thread's own fix is continued, even cold".
- **O13, the `AGENTS.md` edits of item G** as the plan lists them.
- **The scout is not a default** (plan item 4); it is a standing pre-approved row.
- **Why these defaults.** The owner ordered the full plan and fewer approvals, so the plan's recommendation was taken wherever the owner's own words did not decide otherwise; each is reversible; a default that touches how a session behaves (O11, O13) was written as the plan's text, linked from one owner, not restated in three places.

### The architecture critic (X1, Fable) and what became of each verdict

By the coordinator: one Fable critic once, because the owner chose the Fable lens and the phase adds three scripts and
changes the return contract. Verdict: **change approach** (no stop). The strongest alternative it stated: `card.mjs`
as the only new script and the only writer of the card, the return file asked for by the brief and validated when the
coordinator records it, a format-free brief check, no new lint mode. The coordinator took the two load-bearing parts at
once (a single card writer; no reliance on the inherited run context) and held the rest for the owner.

| Concept | Verdict | Handling |
|---|---|---|
| `card.mjs` | keep with three constraints | explicit `--card` path, refused outside a run directory; only the coordinator writes the card; tier words compared as words, no model names; ids of an external route cited from the driver's registry |
| `return.mjs` | change: native agents only, no card writes, explicit paths, reuse the shipped schema | settled: native-only, 10 lines (choice 1) |
| `check-brief.mjs` | change: format-free checks only | settled: not built now (choice 2) |
| `lint-draft --phase` | drop: no caller, cause gone | settled: dropped (choice 3) |
| run report in `prepare-feedback` | change: command named in the Claude adapter, new counts collected at `corpus`, card audits after `card.mjs` | applied to WM's brief; command named in the Claude adapter (choice 4) |
| research-index test | keep, with two unowned files assigned | applied (WR owns the CI step and the terse row) |
| approval lists | change: one owner | applied ("Approvals agreed once") |
| continue-or-fresh table | keep, pause criterion to the Claude adapter, three figures corrected | applied |
| tier vocabulary | change: "executor" stays a model word; no models-page column | word applied; column not built (choice 6) ("Executor names the model") |
| description trigger | keep, narrowed to the command typed as a command, recorded as unmeasured | applied |
| trial stage 2 | change: the judge and the isolation of the ground truth | held; answerers run before the records enter the tree, isolation by instruction only |
| ownership and order | change | applied (see below) |

Why X1 changed the approach, in the critic's evidence: of 30 capture-check receipts in three verifier ledgers, 29 landed
outside the coordinator's scope, so the run context did not reach the agents' shells and a script that relies on it
would write a second, stray card; the external route already has a file-first return validated against the shipped
schema; "print the hand-back to give verbatim" is a measured lossy pattern (a relay dropped the last line in three
hand-backs of one run); a brief format does not exist to check; and the lint mode's rule keys on section labels that a
card in the user's language does not carry.

### The deviation while the owner was not asked, and the plan critic (C2, Opus)

- **Decision.** The architecture verdict was not yet settled with the owner. The coordinator ran the plan critic and
  started only work identical under both approaches, holding the contested parts (the scope of `return.mjs` and
  `check-brief.mjs`, `lint-draft --phase`, the models column, the hand-back limit, the stage-2 judge) until the owner
  settles the verdict; it will re-ask in plain text, not in a blocking dialog.
- **By.** The coordinator, logged as a deviation from the letter of the orchestrate page, which sends an architecture
  verdict other than `keep` to the owner with both approaches before anyone else starts.
- **Why.** The run continued under the approved plan and the approvals agreed once (root `DECISIONS.md` D1). Each decision is reversible, and every
  wave-1 brief excluded the held pieces. **Replaced:** waiting for the owner before any worker started.
- **C2's verdict: change, first wave confirmed with cuts.**
  - *Dropped:* the version bump (no release was asked for; a release starts on the owner's word and the changelog
    entries stay under `## Unreleased`); the compaction probe session (no owner for it, near the rule that a session
    does not compact ahead of the quota; recorded as an unrun reading); the privacy pass over twelve flagged files as
    a worker task (the critic's grep found placeholder home paths only, so the privacy reader confirms with one grep
    and no frozen archive is edited); the stage-2 scorer if the marks are a closed comparison.
  - *Ownership:* `ISSUES.md` goes whole to the release-notes worker (three plan items edit it, and a concurrent edit
    loses one; workers report issue edits in their returns); `prepare-feedback`'s page stays with the measuring
    worker; the suite list and its README count go to the card worker (an unlisted suite fails the full run); the CI
    step and terse's missing row to the records worker; `orchestrate.test.mjs` to the text worker; new files are
    staged with `git add -N` before the full run, since the package suite needs them tracked.
  - *Order:* the card script before the return script, the brief check and the measuring tool's card audits (they
    read its format); command text written once after the scripts; the records worker drafts in staging, is continued
    with the later decisions, and copies into the tree after the privacy read (the coordinator never edits the tree);
    no file of owner messages, so the owner's words stay out of the tree beyond the paraphrases here.
  - *Acceptance:* WA's check is a link check over the four rule files, because the skills suite never reads
    `AGENTS.md` or `DECISIONS.md` and the first check decided nothing; the README rule agrees with the index test;
    orchestrate's `SKILL.md` at most 12,200 bytes (11,602 at the start), since it is re-attached whole after a
    compaction and the plan itself warned of more text on a dense page.
  - *Why:* each fix removes a failure the critic showed (a lost write, a red suite on arrival, a dangling link, a
    check that decides nothing); the version bump and the probe served nothing the owner asked for.
- **Baseline.** Reds in this container before any change: `lock` (5), `protocol` (1), `cli` (1), and the
  design-to-code suite timed out at 900 s; every suite wave 1 touches was green.

### Wave 1

By the coordinator: WR (records), WA (rules), WM (the measuring tool, transcript-only), WC (the card script) and WT
(text that is the same under both approaches), plus WX (stage-1 protocol and decision points only). Later waves: WF and
WB if the owner confirms; WT's command text after the scripts exist; WX's answerers; a second plan critic read after
the last worker (the diff adds concepts); V3 (full offline suite); R3 (final reader); P2 (privacy reader before each
research commit). Completion criteria are on the card: each worker's checks green or the failure named; the four
anchors above and `plan.md` in the tree; the index test in CI; the page-size cap; the privacy read before every
research commit.

### Records worker WR's own decisions

- **The index gets a "settled" column; only backed marks.** By WR (within the plan). A mark "yes" or "superseded by"
  needs a `DECISIONS.md` entry or a release that backs it; otherwise "no" (item U's risk: a worker's mark is a
  judgement). Existing Question and Result cells are unchanged.
- **One test for both plugins.** By WR, following the architecture critic: the index test is a root script that covers
  every `plugins/<name>/research/` index, so terse's one missing row is added.
- **The README rule.** The index row is the summary of a run without a README; a README is needed when a
  `DECISIONS.md` entry or another record links to the run. Why: the index test makes the index cite every run, and 11
  unindexed runs had no README, so a rule "a README when the index cites" would be broken on arrival (C2, objection 4).
- **`protocols.md` and `roles.md` marked retired** in the index header, not removed: "no reference found" is weaker
  than "unused"; removal waits for the owner's word.
- **Two live broken links fixed** in the orchestration-practices README (paths that resolve under `research/`, not under
  the plugin); the archives' 846 other broken links stay, since frozen records are not rewritten.

## Implementation decisions

What the workers decided as they returned (2026-12-04). The coordinator's own decisions of this phase (the deviation,
C2's cuts, the defaults) are above under "Phase 3"; the held items are listed last.

### What the workers decided

- **Rules (WA).** The root fan-out rule is three sentences that link orchestrate's `plan.md` for the lists, instead of
  restating them (first draft: 4,252 bytes against 2,943 before; trimmed to 3,700 or less, because the plan estimated
  about 700 characters of growth and every agent reads this file). The fan-out rule names "a model above the cheapest
  tier the plan names", not "the cheap tier", because only entrust's models pages define the latter and the root file
  also governs terse. The repository's decision files link the four anchors above (root D1, D8 and D9 for approvals, publication and decision records, and entrust D24 for the executor vocabulary); the old D1 sits under
  "Rejected". The plugin file's research rule covers any research run and moves files into the tree after the privacy
  read; its duplicate skills-suite line was dropped.
- **Card script (WC).** `card.mjs` with `init`, `add`, `show`, `check`; `--card <path>` is required and must lie under a
  directory holding the run marker; it never reads the inherited run context (29 of 30 receipts in this run landed
  outside the scope, so a script relying on it would write a stray card); only it writes the card, by a temporary file
  and a rename. Rows are keyed so a state change updates a row, not a second line. Launch rows hold a tier word (top,
  strong, cheap, bulk, relay), never a model name, because a shared script must not know models; an external route's
  id is the launcher's own and is not re-checked. Not built, as the critics held: the standing-row prefill (a second
  copy of a list the page owns) and any five-field check of a return. `show` prints at most 20 lines. The suite count
  in the evals README was corrected to 34.
- **Page text (WT).** One definition of "executor" as the cheap tier's model; a top-tier coordinator counts against no
  cap and still launches executors on the cheap tier; the top tier is for named judgement roles, the advisor and
  rnd's reading rows; never a `fork` under orchestrate; the continue-or-fresh table in `results.md` with the cache
  minutes in the Claude adapter (a Claude figure kept off the shared page); the approval lists in `plan.md` (trimmed
  to three one-line classes; the reasons live here and in the root decisions, because an installed page may not link
  outside its skill); the description trigger narrowed to the command typed as a command, shipped unmeasured; the
  advisor keeps the top tier under orchestrate; "strong reader" is "source reader". The first draft grew the three
  pages by 2,864 bytes against about 1,200 planned; it was trimmed to 1,584, and the card text then replaced prose with
  commands (a closed list of three moments at which the card is shown; "phase report" defined once). Offsets taken to
  stay under the cap: a restated sentence, a ledger sentence that `answer.md` already has, and "never the thread"
  (kept in the roles page and the table) - to be checked at the second read.
- **Records (WL).** The duplicate E198 became E216 and E168 was removed (fixed by the advisor and roles pages); issues
  E217 to E222 record defects found in passing (capture receipts outside the scope, the unmeasured trigger, the
  unprobed Codex fork default, no eval pinning the new lists and table, cache minutes citing no run, the container's
  red baseline). One `## Unreleased` section, no version bump.
- **Trial (WX).** Stage 1 is a protocol pinned to the page at the start of this run (so the owner's six sessions are
  judged on today's page), with request text supplied by the owner and blinding by a reader who did not start the
  sessions. Stage 2 is eleven frozen decision points taken from this run, with recorded outcomes kept in a separate
  file; points where no single answer is right report agreement with the record and with the later measurement.
  Isolation of the answerers is by instruction only (X1, objection 13) and says so. Choices the owner may change: the
  stop rule per cell (40 minutes or two approvals), the first request slot, equal effort in both arms.
- **Baseline.** The full offline run in this container is red before any change: `lock`, `protocol`, `cli`, and a
  timeout in design-to-code; WC's partial run also showed `prepare-feedback`, not established as pre-existing. The
  verifier compares against these and runs the suite alone on a quiet tree.

### The six held choices, settled by the owner

The owner accepted the recommendations for six choices that had been held (the choice, the recommendation and its
reason; the owner's decision is recorded in the card, paraphrased here). Choices 2, 3 and 6 are rejected builds and stand under "Rejected builds" below.

**Choice 1.** **`return.mjs` is a validator and printer for native agents only; the hand-back is 10 lines.**
   *Recommended by* the architecture critic (Fable X1). *Why:* the external route already has a file-first return
   validated against the shipped schema, so the new contract is for native agents; the script never writes the card
   and takes explicit paths, because the inherited run context did not reach agents' shells in 29 of 30 receipts; it
   reuses the shipped schema and validator so the caps have one owner. The hand-back length is the coordinator's
   number: this phase's own briefs used 10, and at 30 (the existing cap on a `result`) the hand-back would equal
   today's return and save nothing. *Replaces:* the plan's `return.mjs` that listed the file in the card through the
   inherited context and printed the hand-back "verbatim", and the card default of 30 lines (O4).
   - *Sub-decision: the page's 30-line cap on a return's `result` is removed.* The file's `result` has one cap, the
     shipped schema's, which `return.mjs` enforces. *Why:* the architecture critic's objection 2 (the caps should have
     one owner; a second hand-written cap would be a third definition of the five fields). Made by the text worker and
     accepted by the coordinator in the commit that describes the return file. *Replaces:* the 30-line cap on `result`.
   - *Sub-decision: `--handback` is removed from `return.mjs`.* The decision asked for no check of the hand-back; the
     flag checked a draft, not the message actually delivered; and it reused the name of another script's flag.
     *Recommended by* the second read (C4). *Replaces:* the flag.
   - *Sub-decision: the return audit of `prepare-feedback process` is aligned with the 10-line hand-back.* Why: the
     audit counted returns over 30 lines, the old cap, so it would not have shown a hand-back that broke the new
     limit. *Replaces:* the 30-line threshold in the audit.
**Choice 4.** **The run-report command is named in the Claude adapter,** not on orchestrate's shared pages. *Recommended by* X1.
   *Why:* the script is Claude-specific, the portable-workflows rule keeps host commands in the adapter, and
   `prepare-feedback` already starts orchestrate, so naming it on the shared page closes a cycle. *Replaces:* the
   plan's naming on `answer.md` and the allowed-commands list.
**Choice 5.** **The stage-2 judge is a closed comparison by script; the owner reads the table.** *Recommended by* the
   coordinator; X1 left the choice to the owner, and Opus C2's note was conditional (a table does it if the marks are
   a closed comparison with the recorded outcomes). *Why:* each decision point has a recorded outcome and lettered
   choices, so scoring is a match against a key and needs no judge model; the isolation of the answerers is by
   instruction only and the record says so. *Replaces:* the plan's blind Sonnet scorer (O1a default).

Still open: the description trigger ships narrowed and unmeasured (the card's default) until a selection check.

### Rejected builds

Three things the plan proposed are not built; the owner accepted the recommendation for each. They are also recorded in
entrust's [`DECISIONS.md`](../../DECISIONS.md) as D25, which links this heading.

**Choice 2.** **`check-brief.mjs` is not built now.** *Recommended:* the critics disagreed (X1 wanted a format-free check; Opus
   C2 pointed to the plan's own cut order, which names it first); the coordinator recommended against building it.
   *Why:* its sentence was followed in this run, two sentences in the pages already carry the double-work point, and
   there is no brief format to check. *Replaces:* the plan's item B command.
**Choice 3.** **`lint-draft --phase` is dropped.** *Recommended by* X1. *Why:* no step of the run calls it, the cause of the card
   in every message is gone from the page, and its rule keys on section labels that a card in the user's language does
   not carry; the page keeps the closed list of three moments and its page test. *Replaces:* the plan's phase mode.
**Choice 6.** **No role-to-tier column on the models pages.** *Recommended by* X1. *Why:* the map is owned by orchestrate's
   "Capacity and models" and the models pages already defer to it, so a column would be a third copy to keep in
   agreement. *Replaces:* the plan's item T point 5.

### Measuring tool (WM)

By WM (within the plan's item R), with the coordinator's later additions; all reversible.

- **What `process` measures.** From the transcript alone, per run: the coordinator's context per call (first, peak,
  final, compactions) and its growth by category (shell, file reads, agent returns, its own output, the owner's
  messages, skill pages, hooks, summaries); per agent the requested and the served model, tier, return size in
  characters and lines, continuations (pause, starting context, cache written and read, calls); tokens by model; and
  four audits: tiers (untagged launches, forks, top-tier agents that ran commands), contract (writes outside the
  temporary directory, long outputs, whole-file reads, check runs), returns (size), duplicates (a path written by
  several agents). Why: the plan's items T, F, K and M each name a behaviour that can only be judged by these counts,
  and the first study needed eight measurers and a script three of them patched separately.
- **The counts are collected at `corpus`, `process` only sums them.** `process` reads no transcript text by its own
  rule, so new counts have to be made in the scan, and the index grows (the per-call series is private). The
  architecture critic named this (objection 7b); the plan had said "process only".
- **`process.json` stays free of paths, thread ids and text.** A report may cite it, so paths written are held as
  hashes and the audits give counts and addresses only. The result of a rewrite is still refused. No dollars (O2).
- **Four defects found by the measurers are regression cases.** A quoted "skill loaded" line in a hand-back is not a
  load; a compaction counts once however many records mark it; a token-call runs to the next compaction, not to the
  session end; and the series is not one call short. Each was injected back into the script and made its case fail.
  Why: they were the reasons the first study's figures needed re-checking.
- **The command is not named on orchestrate's shared pages.** The measuring script is Claude-specific, and the
  portable-workflows rule keeps host commands in the adapter; the page naming it is the adapter (choice 4).
- **The card audit reads the card through `card.mjs`'s own parser** (`process --card`), not a second parser (design
  standard: one owner of a format). It compares launches with rows (a launch with no row, a row with no launch, a
  differing tier word; a relay row is not compared), and prints counts and addresses, never card text. It was added
  after the card script landed, in a second pass, because it depends on the card format.
- **Approval turns and card mentions are counted by text tests in English.** The approval count (the question tool,
  and messages that ask for approval, a go-ahead, permission or confirmation) and the count of messages naming the card
  outside the three moments are approximations: an approval asked only in another language is missed unless it goes
  through the question tool. Recorded as an issue, not corrected; the counts say what they are.
- **Known limits.** A fork is recognised by three shapes of marker, none seen in a real transcript; a "temporary
  scope" is any path two levels under an `entrust` directory, so another temporary root counts as outside; shell
  redirects are not seen as writes; category sizes are estimates (characters over 3.4). On this run's own transcript
  the tool reported 227 calls (context 82k to 366k, one compaction), 28 launches with none untagged, and 13 of 28
  returns over 30 lines, the problem item F targets.

### Coordinator decisions on the order of work

- **Seven themes committed ahead of the verifier.** By the coordinator, a deviation from the card's order (verifier
  after the workers, then the privacy read, then commits). Why: the container is ephemeral and a lost session would
  lose the work; each theme was already green on its own checks, so it was committed first and the verifier's and the
  second read's fixes follow as separate commits. The privacy read had already cleared the research files. Replaced:
  committing once after V3.
- **A privacy rewording round before the research commit.** By the coordinator on the privacy reader's verdict
  ("commit after rewording"). The staged files carried owner quotes or near-verbatim paraphrase of the owner's talk
  (the publication wording, the approvals answer, an account of an earlier session, scheduling and timing details,
  the wording of the question). Why: the repository's own rule (D8) excludes owner quotes, and the decisions and their
  reasons do not need the words. Changed: those passages state the decision and the reason without the words or the
  timing; the records worker and the trial worker were continued for it, and the reader cleared both sets before the
  copy into the tree. Replaced: nothing in the decisions, only their wording.

## Decisions after the implementation

The owner accepted the coordinator's seven recommendations for what comes next (the owner's decision is in the card,
paraphrased here). Each entry gives the choice, the reason and what it replaces.

**Next 1. The three open stage-2 points are keyed D, B and B (DP2, DP9, DP10).**
*Why:* the key on these three is the coordinator's recommendation, which the owner accepted; both models gave the same
letter on each, so the three points are ties by construction and cannot separate the models. The run's own choices on
DP9 (continuing the scout for a new long step) and DP10 (asking for the owner's word for two cheap quality roles) differ
from that key and from the new rules (the continue-or-fresh table and the approvals lists). DP2's choice, starting only
the work identical under both approaches while the verdict was unsettled, matches the key, and the skill gains that
exception. *Replaces:* the three points left pending; the comparison that separates the models is the eight scored
points: Fable 8 of 8, Opus 5 of 8.

**Next 2. Stage 1 is postponed; stage 3 comes next.** The next real task runs with Fable as the coordinator and is
measured by `prepare-feedback process`. *Why:* one real run gives more signal than six plan-only sessions and costs
the owner no marking. *Replaces:* the staged order of the plan's item M (stage 1 before stage 3).

**Next 3. E226 and the run-all lock part of E222 are fixed before the release.** *Why:* they are defects of the
shipped scripts and the suite found on this run, and a release should not carry a known red. *Replaces:* leaving them
as open issues past the release.

**Next 4. CI runs on both operating systems before the release.** *Why:* the repository's rule is that macOS behaviour
is checked when a change touches it, and this change touches scripts and paths. *Replaces:* relying on the Ubuntu run
of the pull request alone.

**Next 5. A minor release (0.56.0) is prepared and published only on the owner's separate word.** *Why:* the release
starts when the owner asks (root D7); preparing it costs nothing and publishing is the owner's step. *Replaces:*
deferring the version bump entirely (the plan critic's cut applied until a release was asked for).

**Next 6. No selection measurement of the description trigger now.** *Why:* it would spend a live run's tokens for
little value; the trigger is narrowed and recorded as unmeasured, and the measurement is revisited if the skill fails
to load again. *Replaces:* the plan's item L check (a selection check as `rnd` prescribes for a description).

**Next 7. No second answer per model on the same eleven points.** *Why:* new decision points from the next real run
tell more than repeating the same ones, and one answer per model on points from one run speaks for that run only
(entrust D5). *Replaces:* repeated answers to estimate noise.

