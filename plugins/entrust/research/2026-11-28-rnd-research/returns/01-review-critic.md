# Critic's return: the next iteration of rnd (PR 120), guidance files, prior art

Read on 2026-11-28. Repository addresses are `origin/main` at `4595405` unless marked. "rnd/" is
`plugins/entrust/plugin/skills/rnd/`. Section A was written before `coordinator-positions.md` was opened.

## A. My own view

### Strongest alternative, stated first

No new route and no moved method. Three of the five things the PR 120 comment wants are single lines that
already exist in `rnd/references/checks.md` and either stopped working or say the opposite; one is a
contradiction in SKILL.md's standing rules; only "evaluate with no edit" needs a new entry, and it can be the
size of Repair (four lines that point at existing steps). I hold this alternative as the default and judge the
comment against it.

### a1. Research for skills: route, separate skill, or other

**View: a thin route inside rnd, defined by reference to steps that exist, plus Changes to the lines below. Not
a separate skill, and not a new workflow with its own reference page.**

Reasons and evidence:

1. The evaluation machinery is already rnd's: sessions, controls, baseline, test cases, transfer test, selection
   check, readers, spend (`rnd/references/checks.md`, whole file). A separate skill would link or copy it. A
   second listing entry also costs every session and needs its own selection check.
2. rnd already has "study a skill and edit nothing" twice: reflection's parts ("A part never edits the skill",
   `reflection.md:17`) and the retro (`reflection.md:140-160`). A Research route written as a third mechanism
   breaks "each fact has one owner" (`AGENT.md:61`). The route must be an entry that composes checks, the
   verifier's requirement table, and reflection's lenses, not a new procedure.
3. The comment's central lesson is already in the text. "An unsuitable control limits the comparison, while an
   independently useful check can still run" is `checks.md` (The sessions, third bullet): "If either exposure
   cannot be excluded, the control is the host as it is, and the plan and the result say so." So the Codex pilot
   failed with the rule present. rnd's own Change step 2 says what to do then: "If the page or a script already
   carries the rule, do not state it again; find where it stopped working" (`SKILL.md:164-167`). The likely
   competitor is `checks.md` (What a check may spend, first bullet): "A check whose every result would leave the
   plan as it is does not run." An agent that doubts the control can read that as a reason to run nothing.
   Adding a route does not fix a collision between two existing sentences.

What in the comment is wrong, missing, or in tension with rnd's rules:

- **The pilot has no address.** Change step 1 requires "what happened, at a place another reader can open"
  (`SKILL.md:156-157`). I found no record of the Codex pilot: `13-next.md` has three hits for
  codex/control/pilot, none of them this event (lines 84, 111, 195). Until it is recorded, the cause above is my
  inference (level 2 at best). Cheapest settle: the transcript of that pilot read by one executor-tier agent for
  the sentence the agent cited when it declined to run. Cost: one agent.
- **The direction was fixed before the skill's own steps.** "A change to this skill takes them too"
  (`SKILL.md:16`). A new route changes the job and the reference set, so it is a Create (`SKILL.md:19-20`): sheet,
  sources, plan, architecture critic, then text. The comment states the approach ("will move ... and add a
  read-only Research route") as decided. It should be a goal and requirements; the approach is step 3's.
- **Baseline reuse contradicts the page.** Comment: "Reusing a baseline requires comparable conditions."
  `checks.md` (What a check may spend, second bullet): the no-skill sessions "are the baseline for every later
  round and version on the same cases, and are not run again", with no condition on model, host, host version
  or instructions loaded. This is a Change to that line, and a3 below makes it urgent.
- **"Retain mandatory requirements even when every variant fails them" contradicts two lines.** Test cases item
  5: "A statement that every run passes, or that no run passes, measured nothing ... count it for neither side."
  Transfer test item 2: an answer the floor reaches "leaves the count". Both are right for a comparison and
  wrong for an evaluation against requirements. The route needs the distinction: comparative marks and absolute
  marks are reported in separate tables.
- **A research request with no decision cannot run by the present rule.** "A check is worth the decision it can
  change" and the does-not-run sentence above. RESEARCH.md:11 says the same from the other side: "State what
  the research can decide." The route must make the request name the decision it serves, or label the run
  exploratory with a spend the user's word covers. The comment says neither.
- **The description excludes the route.** `SKILL.md:6-8`: "Not for reviewing a skill or running its evals with
  nothing to change"; `SKILL.md:17`: "every step here is written for work on a skill". Both change. A changed
  description takes a selection check (`checks.md`, Choosing the check, last row): about ten meant requests and
  about ten near misses for each host, "Fewer leaves each kind of request with one example". The comment's
  validation has one near miss. v3's selection result (10 of 10, 0 of 5; skill-creator `README.md`, Version 3)
  stops standing once the description changes.
- **The validation uses the cases that prompted the work.** "Take none from the run that prompted the work"
  (`checks.md`, Test cases item 1); RESEARCH.md:50-51 calls such material formative, not held out. "Practical
  Codex use" and "a comparison with an uncertain control" are both the prompting run. They can show the event no
  longer occurs, not that the route works.
- **The result form does not fit.** `SKILL.md:229` opens the result with "whether the work was kept, undone or
  left unchecked". A research run keeps nothing. The route needs its own first line (the answer to the question
  and what it rests on) or it will report "left unchecked".
- **"Read-only" is undefined.** The run writes a run directory, tree copies and a tracked record, and spends
  money. Define it as: no file under the skill's folder changes, shown by the `--against` command exiting 0 with
  an empty list. That is a script, per "if a script can enforce the rule, the fix is the script"
  (`SKILL.md:167`).
- **The child-agent point is a separate defect.** `SKILL.md:48-50` (no user attached: the plan is your return,
  stop, "on either route") against `SKILL.md:97-98` (an approval already given for this scope and spend can
  stand for the word) and `SKILL.md:51-53` (a named edit is accepted, "start no agent"). An approved plan handed
  to a child therefore either stops or loses its judges. Real, and unrelated to Research. One theme a commit
  (`AGENT.md:20`); bundled, its check cannot be told from the route's.
- **Proportion.** v3 did not land by its own rule: no margin on Create (68.9 against 68.0), lower on thin
  Change, at 2.2x to 11.6x the cost (skill-creator `README.md`, Version 3). And both page sessions in Part A
  opened only SKILL.md and analysis.md (same file, "What the test cannot show"). A method moved to a new
  reference page is a page behind a link, the failure already measured. Whatever the route needs at the moment
  of decision must be in SKILL.md's route lines.

What the route must do: name the question, its kind (practical run, evaluation against requirements,
comparison) and the decision it serves; show one plan with agents, models and spend and wait for the word
(`AGENT.md:54`); run on copies; report delivered, failed, unknown and unverified separately, quality and harm
apart from time and cost; end with findings that become the observation of a later Change, never an edit.

What it must not do: edit or stage an edit to the skill; apply a hypothesis ("never applied because a lens
offered it", `reflection.md:118-120`); take requests that belong to `review` (a change, branch or PR) or to
prepare-feedback (sessions); restate rules checks.md owns; reuse a baseline across changed conditions; drop an
all-fail requirement from an absolute table.

### a2. Where the research method lives

**View: do not move RESEARCH.md into rnd in this PR. Link it from the agent guidance now (one line), and decide
the move on a disposition table. Open, with a prior against a wholesale move.**

Who uses it today (`git grep RESEARCH.md origin/main`): live links from
`plugins/entrust/evals/review/protocol.md:3`, `plugins/entrust/research/README.md:6`,
`plugins/terse/research/README.md:6`, and two dated notes (2026-11-15); line citations in the skill-creator
records (`01-requirements.md:83-84`, `02-test-protocol.md:15,226-227`, `10-v2.md:214`, `README.md:88`), which
are historical. `AGENT.md` does not link it at all: its Research runs rule (`:23-27`) names the folder layout
only. rnd does not link it and, being installed, cannot link a root file. So no agent meets the method unless
it opens a research README. That, not the file's location, is the defect, and it costs one line to fix.

For the point made on the PR (a skill now exists, so why a separate file): it has force. The method is about 95%
portable text (only `RESEARCH.md:5-7` is about this repository), its real reader has been the coordinator of
skill studies, and users who install entrust get nothing of it today.

Against a wholesale move:

1. Scope. rnd says "every step here is written for work on a skill" (`SKILL.md:17`). The method also governs
   studies that are not skill development: of the dated research folders, at least these are about hosts,
   drivers, releases or process (`2026-09-27-approval-channel`, `2026-09-28-command-gate`,
   `2026-10-08-driver-audit`, `2026-11-15-opencode-skill-attachment`, terse's surveys and benchmark), and
   `AGENT.md:23-24` provides for runs "about the repository as a whole".
2. Coupling. terse's research README would link into entrust's installed files, and any edit of the method
   becomes an entrust release and an rnd Change with the preservation gate (the same consequence
   `AGENT.md:47-49` records for the check rules). That gate is also the best argument for the move.
3. Two owners inside one skill. RESEARCH.md:29-33 (controls), :89-90 (a small pilot), :75-79 (delivery unknown)
   overlap `checks.md` (The sessions; Test cases item 7; What a check may spend). Moved unmerged, the skill
   contradicts or repeats itself; merged, it is a rewrite of checks.md, the dearest route.
4. Historical citations by line (`RESEARCH.md:89-90`) need the file to stay resolvable at its old commit; that
   holds through git, and the comment says so. No objection there.

Cheapest settle: one table, each of RESEARCH.md's 104 lines marked `already in checks.md at <place>`,
`skill-specific, absent from rnd`, or `not about skills`. One executor-tier agent or an hour by hand. If the
third column is near empty, move and merge; if not, split: the comparison method rnd's checks need goes into
rnd, and the root file keeps what is not about skills. The same table is the dispositions file the move would
need anyway.

### a3. AGENT.md, AGENTS.md, CLAUDE.md

**View: one file, `AGENTS.md`, holding today's `AGENT.md` text. No CLAUDE.md in the repository. Verify by a
run, and record the date as a change of experimental conditions.**

Sources fetched today:

- Claude Code, "How Claude remembers your project", https://code.claude.com/docs/en/memory (no date on the
  page; it describes v2.1.277 to v2.1.281 behaviour, and this machine runs 2.1.332). Section "AGENTS.md":
  Claude Code reads `AGENTS.md` as project instructions "without adding a CLAUDE.md, an import, or a setting",
  by default only when no `CLAUDE.md`, `.claude/CLAUDE.md` or `CLAUDE.local.md` exists in the working directory
  or above it. It names no `AGENT.md`.
- Claude Code, "sub-agents", https://code.claude.com/docs/en/sub-agents (first 100,000 characters read): the
  built-in Explore, Plan and web-fetch agents skip project instructions; other subagents load them, AGENTS.md
  included.
- Codex, "AGENTS.md", https://learn.chatgpt.com/docs/agent-configuration/agents-md (no date; reached by redirect
  from developers.openai.com/codex/guides/agents-md): per directory `AGENTS.override.md`, then `AGENTS.md`, then
  names in `project_doc_fallback_filenames`; "Filenames not on this list are ignored"; 32 KiB combined by
  default. `AGENT.md` is 5,517 bytes.

Findings:

1. **`AGENT.md` is loaded by neither host.** So the repository's rules (fan-outs wait for the word, privacy of
   research, no attribution trailers, evidence levels) have reached an agent only when it chose to open the
   file, since at least `0665237` (2026-10-07), the oldest commit this shallow clone holds. Level 1 from the two
   docs; level 3 for this session, whose context holds no project instructions. The singular name is the bug,
   and the rename is the fix. Agreed on both counts.
2. **PR 120's first commit made it worse for a moment**: with a three-line `AGENTS.md` and no `CLAUDE.md`, both
   hosts now load the pointer and still not the rules.
3. **What breaks with no CLAUDE.md** (all from the memory page, section "When AGENTS.md support is unavailable"
   and the troubleshooting list):
   - a Claude Code before v2.1.277, the first session after upgrading from one, or a session where the built-in
     AGENTS.md plugin was disabled or "Project instructions" is set to `claude-md`: no rules, silently;
   - any `CLAUDE.md` or `CLAUDE.local.md` above the checkout or in it (a contributor's own notes file is enough)
     makes Claude Code skip `AGENTS.md`, silently;
   - `InstructionsLoaded` hooks do not fire for it, and `--add-dir` directories do not contribute theirs;
   - Explore and Plan subagents never get it, with either file.
   For a one-owner repository on a current build these are acceptable, so "no CLAUDE.md" holds. It is still a
   lifecycle claim, which `AGENT.md:16` puts at "level 3 or a guess". Cheapest settle: after the rename, one
   interactive session in the checkout and `/memory`; one external Claude agent started through entrust's
   driver (it is a `-p` style session, which the docs I read do not cover) asked to quote the Fan-outs rule;
   one Codex session likewise. Three short sessions.
4. **The rename changes every later measurement.** Until now a Codex agent started in this repository got no
   repository rules, and a Claude agent got none either. After the rename both get all 63 lines, in every arm
   and every control, and `evals/README.md:215` already warns that an answer present in `AGENTS.md` "will look
   like it". The skill-creator record says the controls reached 10 of 13 "from the repository's rules" they
   found by themselves (`README.md`, "What the test cannot show"). Baselines recorded before the rename are not
   comparable with runs after it. This belongs in the PR's Merge Danger, and it is the first real case for the
   baseline-reuse line of a1.
5. **Pages that name the file**: `RELEASING.md:58` (a path in a command, must change with the rename);
   `rnd/SKILL.md:32-33` lists `AGENT.md` among "the files the host loads". Removing it there is an edit to an
   installed skill, so it takes rnd's Repair route and an entrust release, and it removes the one line through
   which this repository's own rules reached rnd runs while the name was wrong. I would leave the list alone in
   this PR. If it is edited, the reason must not be "no host reads that name": I verified two hosts, not all
   (from memory, unverified today: Amp used `AGENT.md` before the plural standard).
6. **The pointer line** ("For agent-skill development, see entrust:rnd") is harmless and nearly idle: it points
   at the checkout's file, while a session selects the installed skill by its description. The line that is
   missing is the link from the Research runs rule to the method (a2).

### a4. Prior art on self-reflecting systems

What Hermes Agent is, checked today at https://github.com/NousResearch/hermes-agent (README) and
https://hermes-agent.nousresearch.com/docs/user-guide/features/skills: an open-source agent by Nous Research,
"the self-improving AI agent", that "creates skills from experience, improves them during use", compatible with
the agentskills.io standard. Its skills page says the agent "writes skills freely" by default through a
`skill_manage` tool (create, patch, delete), on three triggers (a workflow worth repeating, errors with a found
path, a user's correction); an optional `skills.write_approval` setting stages writes for `/skills approve`; a
linter "warn[s]; never block[s]"; a curator consolidates. The page describes no test of a self-written skill and
gives no evidence that the loop helps.

**View: worth one small read, as rnd's own step 2 and prior-art lens, not as a survey, and not now for the
guidance and RESEARCH.md decisions, which it cannot change.**

- What the repository already holds: `03-survey.md:145` (row 2.7): critique helps when it stands on external
  feedback (CRITIC, Reflexion on test feedback); pure self-review is contested (Self-Refine against S29/S32).
  rnd is already built that way: fresh agents, a rule before the result, the user's word. Hermes is the
  opposite design (unreviewed self-edits). So the read is more likely to supply patterns than to overturn
  anything.
- Which a1 decisions it could change: (i) whether a finding may be staged as a proposed edit for approval
  (Hermes's staging) instead of only becoming an observation; (ii) what triggers a study (Hermes's three
  triggers against rnd's "when the user asks"), which touches the boundary with prepare-feedback; (iii) whether
  any system gates a self-made change on a held-out measure, which bears on the comparison rules. It cannot
  change route against separate skill.
- Sources, each read whole, at most six rows of the sources table: Hermes skills, curator and memory pages;
  one optimiser that gates on a metric (GEPA or DSPy's paper); one skill-library paper with results (Voyager);
  Claude Code's auto memory section (already fetched for a3). Anthropic's skill-creator is already a row and
  stands unless its version changed (`reflection.md:133-138`).
- Questions, fixed before the read: what triggers reflection; what gates a self-written change (nothing,
  approval, a test); what evidence the owner publishes, on what measure, against what control; what failure the
  system documents (growth, drift, wrong lessons); what is kept as a skill and what as memory.
- Cost: one reader on the executor tier (`critics.md`, tier table: "a reader of sources"), one return file, no
  top-tier agent. Popularity is not evidence (`RESEARCH.md:41-43`): 267k stars is a reason to look.
- Rule to write first: a pattern is taken only with the test that could refute it here (`reflection.md:62-69`).

### a5. What I would stop or reorder

1. Order: (1) rename to `AGENTS.md` and fix `RELEASING.md:58`, verified by three sessions, as its own PR or
   first commit, because every later session and measurement depends on it; (2) record the Codex pilot at an
   address; (3) only then rnd's own Create steps for the route. Today the PR mixes all three under one title.
2. Stop "this PR will move the method" until the disposition table of a2 exists.
3. Split the child-agent handoff out as its own Change with its own check.
4. Do not build the route on a skill whose main measure showed no margin without saying so: the first use of
   the route should be the question v3 left open (does rnd beat the host alone, on fresh cases, on Codex too:
   `13-next.md:84`). That makes the route pay for itself or shows it does not.
5. The validation needs fresh cases and the full selection check, or the plan must say which the cap leaves
   unrun (`checks.md`, Choosing the check, last paragraph).

## B. The coordinator's positions

Checked after section A was written. Two extra checks were run for this section: a search of rnd for the terms
of RESEARCH.md (for P9), and `check.mjs` on an export of `origin/main` (for P12).

| # | Mark | Reason | Address |
|---|---|---|---|
| P1 | part | The route inside rnd and the fork by question hold (a1). Missing: the request must name the decision it serves, or the present rule stops the run. "The retro becomes a kind of Research" moves a defined mechanism and needs dispositions. The approach was fixed before rnd's own sheet and critic. | `checks.md`, What a check may spend, bullet 1; `reflection.md:140-160`; `SKILL.md:16` |
| P2 | part | I reached the same sentence independently, so the cause is plausible. It is still unproven: no record of the pilot exists at an address, and the control rule that should have saved the run is already on the page. | `checks.md`, The sessions, bullet 3; `SKILL.md:156-157`; `13-next.md:84,111,195` |
| P3 | holds | Both conflicts are real and are the same two I found. | `checks.md`, Test cases item 5; What a check may spend, bullet 2 |
| P4 | holds | "Harm" is used nowhere in rnd with a definition. The second half is already the page's practice. | `RESEARCH.md:88-89`; `hosts.md`, the three cost rows (`unknown`) |
| P5 | part | In this repository the run directory is the tracked research folder, so "only the run directory unless asked for a record" says nothing here and contradicts the result rule. A path in the child's brief does not remove the contradiction in the standing rules; the text must change. | `SKILL.md:34-37`, `:241-243`, `:48-53` against `:97-98`; `AGENT.md:23-30` |
| P6 | does not hold | Four cases at one session each. The page asks about ten meant requests and ten near misses for each host for a changed description, and P7 itself requires that check. Three of the four cases come from the run that prompted the work. | `checks.md`, A selection check item 1; Test cases item 1; `RESEARCH.md:50-51` |
| P7 | holds | Shared machinery, and a second listing entry would need its own selection check. | `checks.md`, whole; `SKILL.md:6-8` |
| P8 | holds | Neither host loads `AGENT.md`; Claude Code reads `AGENTS.md` by itself from v2.1.277. The first proposal (a CLAUDE.md with an import) was out of date against the vendor's page. | memory page, section "AGENTS.md"; Codex AGENTS.md page |
| P9 | does not hold | The four sections do not map onto analysis.md and checks.md. A search of rnd finds no line for: exploratory against confirmatory work, held-out against formative material, a stopping rule, incomplete attempts and transport failures, an addendum after a flaw, keeping the user's ordinary host configuration, randomisation, or what a hash shows. Deleting the file retires these or moves about sixty lines into rnd; it is a move, and P10 leaves it no page. "Pin historical citations" edits frozen records, which the PR comment itself rules out. | `RESEARCH.md:13-15, 17-27, 50-55, 60-62, 75-79, 91-104`; `AGENT.md:24-25`; PR 120 comment, paragraph 3 |
| P10 | part | Right as a default, wrong as a test: the body is 231 of 499 lines, so the script will always say it fits. The question is which lines must be met at the route itself, since linked pages went unopened in Part A. It also conflicts with P9. | `check.mjs` output on main; skill-creator `README.md`, "What the test cannot show" |
| P11 | part | The questions are good and close to mine. The size is not: ten systems named from memory, three readers and a confirmer, for a read that cannot change route against skill. One reader and six sources answer the same questions. A fan-out waits for the owner's word. | `analysis.md` ("A source is cited only after it was opened"); `AGENT.md:54`; a4 |
| P12 | part | Reproduced: rule 12 fails on `../codex/SKILL.md:193` without `--installed`, passes with it. That is the behaviour the page documents, and if it is a defect it goes to `ISSUES.md`, not into this plan. | `SKILL.md:120`; `AGENT.md:10-13` |

Where the coordinator gave way without the argument it should have raised:

- **P8, CLAUDE.md.** The default of no CLAUDE.md is right. What went unsaid: the three conditions under which no
  rules load silently (an older build or disabled plugin; any `CLAUDE.md` or `CLAUDE.local.md` on the path;
  entrust's external sessions, which the docs do not cover), that this is a lifecycle claim needing a run
  (`AGENT.md:16`), and that the rename changes the conditions of every baseline (a3, finding 4). None argues for
  a CLAUDE.md; each belongs in the PR.
- **P9, RESEARCH.md.** After an owner's message in the session (not kept) the coordinator went from "the general part moves, the
  repository's conventions stay" to "delete it", with a mapping claim it had not checked. The search above took
  one command.

Where it raised a point and then dropped it:

- The split of RESEARCH.md (P9, last sentence): dropped with no reason recorded.
- The CLAUDE.md import (P8): dropped, correctly, but without saying that the vendor's page had made it
  unnecessary, so the drop reads as assent, not as a finding.

One thing done past what the owner's session messages (not kept) allowed: `agents-rename.patch` edits `rnd/SKILL.md:32-33` and adds a
changelog line saying "no host reads that name". That edits an installed skill outside rnd's routes, and the
claim was verified for two hosts only.

## Recommendations, ranked by what they change

1. **Land the rename alone, verified by runs, and record it as a change of conditions.** `AGENT.md` to
   `AGENTS.md` with the pointer line and `RELEASING.md:58`; leave `rnd/SKILL.md:32-33` as it is; no CLAUDE.md.
   Then `/memory` in one Claude Code session, one external Claude agent through entrust's driver and one Codex
   session, each asked to quote the Fan-outs rule. Write in the PR that baselines from before this commit are
   not comparable with later runs. Changes: every later session and measurement. Cost: one small commit, three
   short sessions.
2. **Do not delete or move RESEARCH.md yet; link it from the Research runs rule of `AGENTS.md` now, and build
   the disposition table first.** Each of its 104 lines marked as already in checks.md, skill-specific and
   absent, or not about skills. Changes: P9, P10 and paragraph 3 of the PR comment. Cost: one line now; one
   executor-tier agent or an hour for the table.
3. **Record the Codex pilot at an address and find the sentence that stopped it before writing any route.**
   If it is the does-not-run sentence, the fix is a Change to that line plus the two lines of P3, and the route
   shrinks to an entry the size of Repair. Changes: the size of the whole iteration. Cost: one reader of one
   transcript.
4. **Replace the validation of P6.** Fresh cases not taken from the prompting run; the selection check at its
   written size for each host, or a plan that names it as unrun under the cap; and make the route's first real
   use the question v3 left open (rnd against the host alone, on Codex too). Split the child-agent handoff into
   its own Change with its own check. Changes: whether the result can support any claim. Cost: about 20 sessions
   a host for selection (`13-next.md:84` estimates about 3 USD on Claude Code), plus the cases.
5. **Cut the prior-art read to one executor-tier reader and at most six sources opened whole,** with the five
   questions of a4 fixed first, run as rnd's step 2 for the route, after items 1 to 3. Changes: whether findings
   may be staged as proposed edits, and what triggers a study; nothing else. Cost: one agent, against the three
   readers and a confirmer of P11.

## C. The plan agreed with the coordinator (after its four objections)

### Answers to the objections

1. **Sources: agreed, with two amendments.** Voyager goes; ACE and the Darwin Godel Machine come in. What the
   coordinator remembers of them matches what I remember (ACE: "context collapse" on whole rewrites; DGM: a
   benchmark gate, and an agent that faked signs of passing). Two memories are still no source. Amendments: the
   reader's first act for each is to quote the passage that says this, with its section, or drop the source; a
   dropped source is not replaced without the owner's word. For a paper, "read whole" includes the appendix, and
   the return lists the sections read.
2. **Timing: agreed.** The read depends on neither the rename nor the pilot record; I ordered it by priority
   only. Questions and rule are fixed below; it runs on the owner's word. One condition stays: nothing it returns
   enters the route's plan before the pilot record (recommendation 3) has fixed the size of the route, because
   questions (i) and (ii) are moot if the route shrinks to an entry the size of Repair.
3. **Selection check: the batch is within checks.md, on three conditions.** The page allows a capped check
   ("keep every check in the plan ... say which ones the cap leaves unrun and what each would have shown") and
   asks for one session read before the rest. "Fewer leaves each kind of request with one example" is a warning
   about what the result can show, not a bar. Conditions: (a) the fresh writer writes the whole set, about ten
   and ten, before any session, and the batch is the first three of each in written order, so nothing is picked
   after a result; (b) the result of a batch says "undecided" for any margin and names the fourteen unrun
   requests a host; (c) it has its own plan line with count and cost, being more than five sessions. A figure
   exists: `13-next.md:84` gives "about 20 sessions for each host, about 3 USD on Claude Code"; use it, marked as
   an estimate from the record, and `unknown` for Codex (`hosts.md`, cost rows).
4. **Rename verification: agreed, and it is the stronger evidence for the interactive case.** The owner's
   machine is the thing under test: only there can a `CLAUDE.md` or `CLAUDE.local.md` above the checkout shadow
   `AGENTS.md`. Amendments: record the Claude Code and Codex builds beside each result; `/memory` lists a
   directly read `AGENTS.md` only from v2.1.280; I verified no Codex command equivalent to `/memory`, so there
   the test is a fresh session asked to quote the Fan-outs rule without opening a file. We run the one external
   Claude agent through entrust's driver here.

### The prior-art read

- **Sources (five, six pages, each read whole):** Hermes Agent's skills page and curator page; ACE; the Darwin
  Godel Machine; GEPA; Claude Code's auto-memory section. Hermes's memory page only if the skills page leaves
  question 5 open. ACE and DGM are named from memory and verified first, as above.
- **Questions, fixed:** (1) what triggers reflection or a self-made change; (2) what gates the change: nothing,
  a person's approval, a test, a benchmark; (3) what evidence the owner publishes that it helps, on what measure,
  against what control; (4) what failures the system documents, including gaming of its own checks, growth,
  drift and loss on rewrite; (5) what is kept as a skill and what as memory; (6) who judges, the acting agent or
  a separate one.
- **Rule, written before the read:** a pattern enters the plan only as a hypothesis in the form of
  `reflection.md:62-69`, with the cheapest test that could refute it here; a claim with no published measure is
  reported as the owner's claim; nothing is applied from the read. Stars and adoption decide nothing.
- **Reader:** one, executor tier, fresh, briefed by paths and these questions, with this file and the
  coordinator's positions under what it must not open. No confirmer: the coordinator opens each quoted passage
  at its place.
- **Cost:** one agent; tokens `unknown` until it runs (the coordinator's 0.4 to 0.5M was for four agents).
- **Decisions it can change:** whether a finding may be staged as a proposed edit; what triggers a study;
  whether the comparison rules need a guard against a gamed check. Not route against separate skill.

### Order

1. Rename to `AGENTS.md`, verified as in answer 4; baselines before it marked not comparable.
2. Link the method from the Research runs rule; disposition table of `RESEARCH.md`.
3. Record the Codex pilot at an address; find the sentence that stopped it.
4. The prior-art read, on the owner's word, at any point from now; its return waits for item 3.
5. rnd's own steps for the route: fresh cases, the selection batch as answer 3, the handoff as its own Change.

### Still open between us

- Nothing on the read. On P9 and P6 my marks in section B stand; the coordinator has not answered them here.

## D. PR 120 at `c435d99`: my read, the coordinator's observations, and the plan

Order of reading, stated honestly: I read the diff, the PR body and ran the gate first; the command that ran my
last two checks also printed `coordinator-pr120-update.md`, so that file was open before this section was
written down. The findings marked N below come from the diff and my own runs.

### D1. What the update took from sections A and C, and what it did not

Taken: the route is three steps in SKILL.md and names "the decision it can inform" (a1); absolute and relative
marks are separated (`checks.md`, Test cases item 5; `research.md`, Material and evaluation); baseline reuse is
conditional (`checks.md`, What a check may spend, bullet 2; The baseline, item 5); `unknown` is a mark.

Not taken: the rename (rec. 1; `AGENT.md` and a three-line `AGENTS.md` both stand); the pilot at an address
(rec. 3); the disposition table before the move (rec. 2; the method was moved whole); fresh cases and the
selection check (rec. 4; the PR body: "one formative scenario", "automatic selection was not observable"); the
handoff as its own Change (rec. 4); a result form for Research (`SKILL.md:226` still opens "whether the work
was kept, undone or left unchecked"); "read-only" shown by a script (a1).

### D2. The gate, run by me

`check.mjs <new rnd> --against <main rnd> --installed <new plugin>`: exit 1, **44 lines lost, 0 answered**; the
ordinary check passes 8 of 8 (description 547 of 1024, body 227 of 499). 44 is the PR's 13 plus 31, but no
dispositions file is in the PR, so the 13 cannot be checked. With `RESEARCH.md` placed in the base as
`references/research.md`, **7 more lines** are lost, which the PR's run never saw: the method's first paragraph
(old lines 1 and 3 to 7, with the link to the review protocol and "not results retroactively obtained under this
one") and old line 69.

Can the flagged lines be answered in the present format? Yes, nearly all. The script's own text offers
`retired | <place> | <file>:<line of the user's saved message> | <the user's words>`. The PR body's claim that
the format "cannot record that plan approval" does not hold; what is missing is the plan and the owner's words
saved in a file. By kind:

- `moved` answers the rewordings that keep the fact: `SKILL.md:16, 39, 41, 45, 54, 56, 214`,
  `checks.md:117-118, 131, 173, 188, 192`, `critics.md:175`, `plan.md:10`.
- `retired` with the owner's words answers the facts the PR comment names: the description (`SKILL.md:4-8`),
  baseline reuse (`checks.md:36-38, 97`), all-fail statements (`checks.md:135-136, 156-158`), the handoff
  (`SKILL.md:48-53`, `analysis.md:107, 122`).
- Neither answers three changes of value that the owner's comment does not name; each is a question to the
  owner that names the fact (`SKILL.md`, Change step 3):
  1. `checks.md:70-73`: each session no longer gets its own copy of the working tree;
  2. `critics.md:193`: an unconfirmed mark no longer counts as the weakest;
  3. `checks.md:42-43`: a statement no session could pass is no longer fixed before the rest start.

### D3. New defects the update brings

- **N1. No record of the run.** No sheet, sources table, plan, dispositions file or messages file is tracked
  (`SKILL.md:241-243` on main requires them). "The approved plan" in the PR body has no address.
- **N2. Research can spend without a shown plan.** `research.md:8-13`: "follow this method using the
  permissions and budget that actually apply ... A session does not by itself require the Create or Change plan
  form, judges, reflection or orchestration." The route (`SKILL.md`, Research 1 to 3) has no step that shows
  agents, models and cost and waits. Against `AGENT.md:54` and `checks.md` ("Every session, reader and judge is
  paid for by the user").
- **N3. Research is not read-only.** "without necessarily changing one"; step 3: "If changes were separately
  authorized in an approved plan, carry them out under that scope." An edit made there passes none of Change's
  steps, the gate included.
- **N4. The handoff rule takes a parent's claim as the user's approval**, for agents and spend, with no path to
  the plan or to the user's saved word (new standing rule, "a parent may pass the relevant scope").
- **N5. Rules that compute verdicts for Create and Change changed under a Research title**: the three values of
  D2, and the transfer test's floor (`checks.md`, A transfer test, item 2). Results recorded under the old rules
  (v2's I4 `not needed`) are not comparable with later ones.
- **N6. Scope contradiction stays**: `SKILL.md:18` "every step here is written for work on a skill" beside
  `research.md:3` "research across the marketplace".
- **N7. `evals/review/protocol.md:62`** drops "stop to agree on a next step". A stop removed from a protocol
  without the owner's words for it.
- **N8. One commit, at least five themes** (`AGENT.md:20`): route, method move, check rules, handoff, the move
  of "A correction".

### D4. The coordinator's observations

| # | Mark | Reason | Address |
|---|---|---|---|
| O1 | holds | Both files stand on the branch. | tree of `c435d99` |
| O2 | holds | Reproduced, and the format does take the owner's words. Add: three of the lines are value changes that go to the owner as questions naming the fact, not as rows of a list to approve; and the 13 answered lines are not in the PR. | D2 |
| O3 | holds | The exclusion of "reviewing a skill or running its evals with nothing to change" is gone and "a skill's operation" is wide. Unmeasured, as it says. | new `SKILL.md:4-9` |
| O4 | holds | And the rule is unsafe as written (N4). | new standing rule |
| O5 | holds | One of the three unnamed value changes. | `checks.md:70-73` on main |
| O6 | part | The move is real. Keeping one sentence is the wrong fix: nothing needed the move (227 of 499 lines), so revert it whole; that also removes a gate line and 40 diff lines. | `plan.md`, A correction; `SKILL.md:214` |
| O7 | holds | The sentence is unchanged at `checks.md:36`; "proceed with useful authorized checks" is at `:41`. | new `checks.md` |
| O8 | part | Addressed, and past what the comment named (N5). | `critics.md:193`; transfer test item 2 |
| O9 | part | Not "moved whole": seven lines of the method changed outside the gate's view (D2). Pinning the old links to the original revision is what "retain their original source" means and is the least bad repair of a link in a frozen record; that half of O9 does not hold, and I withdraw my objection to pinning in P9. The cross-plugin link holds. My P9 objection to deletion is met: the lines moved. | D2; `plugins/terse/research/README.md:6` |
| O10 | holds | The PR body says so itself. | PR body, Evidence |

### D5. The draft plan challenged

- **Order.** Item 3 reconciles the does-not-run sentence (O7) before item 4 finds which sentence stopped the
  pilot. The pilot record comes first; it is one reader.
- **Missing.** The run record (N1), without which the gate cannot be answered at all. The spend step for
  Research (N2). The read-only boundary (N3). The three value questions to the owner (D2). The gate rerun with
  `RESEARCH.md` in the base. The scope line (N6). One quality read of the final text. One theme a commit (N8).
- **Cut.** Item 7 (the remaining `13-next` items) is a backlog, not part of this plan; rank it after the release.
  "Keep one sentence in SKILL.md" becomes "revert the move".
- **Costs too much to bundle.** "The route's first use is v3's open question" is a comparison with sessions on
  two hosts; v3's own showed 2.2x to 11.6x the cost of the host alone. It is a separate study with its own costed
  plan and word, after the release, and the release says the route is unmeasured.
- **Item 1** posts on the PR: an outward act, on the owner's word, and one comment, not a thread.
- **Fable.** One use only: the quality read of the final text (item 9 below). I have served as the architecture
  critic; no second one unless the approach changes.

### D6. The plan as I would have it

| # | Action | What it decides | Cost | Owner's word |
|---|---|---|---|---|
| 1 | One PR comment: this review (D2 to D4), the request for the pilot transcript at an address, and the request for the run record (sheet, plan, the 13 dispositions, the owner's messages file) | whether items 3 to 7 can start | none | yes: it is posted outward |
| 2 | Rename `AGENT.md` to `AGENTS.md` with the pointer line; `RELEASING.md:58`; `rnd/SKILL.md:32-33` untouched; own commit. Verify: owner's `/memory` in Claude Code, one external Claude agent through the driver here, one fresh Codex session quoting the Fan-outs rule. Merge Danger: earlier baselines not comparable | whether any host loads the rules; the conditions of every later run | one commit; one external session; two minutes of the owner's | yes, for the session |
| 3 | Pilot transcript read by one executor-tier reader: which sentence the agent cited when it declined | whether the fix is the does-not-run sentence (O7), and so the size of item 5 | one agent | yes |
| 4 | Three questions to the owner, each naming the fact: per-session copies; an unconfirmed mark counts weakest; an impossible statement fixed before the rest. And one: does the method for all research belong in a skill "written for work on a skill" (N6) | which of the unnamed value changes stand; the scope line | none | yes: these are the answers |
| 5 | Fixes on the branch, one theme a commit: reconcile `checks.md:36` with `:41` in one bullet per item 3; a plan-and-word step for Research sessions (N2); Research ends with findings, an edit goes to Change (N3); a result form for Research; description narrowed (O3); revert the move of "A correction" (O6); restore `protocol.md:62` or retire it on the owner's words (N7) | the text that is validated | coordinator's time; no agents | no |
| 6 | Handoff split into its own commit and Change: the child gets the path of the plan file and of the user's saved word, and checks them (N4, O4) | whether a child can act without a claim standing in for approval | one dry run, one agent | yes, for the agent |
| 7 | Dispositions file: `moved` and `retired` as in D2, the base including `RESEARCH.md`; gate to exit 0; verifier on the dispositions (executor tier), as `critics.md` requires when the list held a line | whether anything was lost; the PR's Evidence line | one agent | yes |
| 8 | Prior-art read as section C | staging of findings, triggers, a guard against a gamed check | one agent, tokens unknown | yes; may run any time, its return waits for item 3 |
| 9 | One quality critic on the final text, top tier | defects of the agent's reading before sessions are spent | one Fable agent | yes: the only top-tier spend |
| 10 | Validation: fresh cases written by an agent that saw none of this; selection batch of 3 meant and 3 near misses a host from a full written set, on its own plan line (full set about 3 USD on Claude Code by `13-next.md:84`, Codex unknown), the rest named as unrun | whether the description selects and excludes; whether the route runs at all on a case it was not written from | 12 selection sessions; 2 to 3 route sessions; one reader | yes: more than five sessions |
| 11 | Release by the owner: version bump as its own commit, changelog, tag; the notes say the route's benefit over the host alone is unmeasured | ships | none | yes |
| later | v3's open question as the route's first study; the `13-next` backlog | whether rnd earns its cost | separate costed plan | yes |

### D7. Where I disagree with the coordinator's plan

1. Pilot record before the O7 fix, not after (its items 3 and 4 swap).
2. O6: revert the move, do not keep one sentence.
3. O9: the method was not moved whole; pinning historical links is right.
4. Its plan has no run record, no spend step for Research, no read-only boundary, no handling of the handoff's
   trust in a parent's claim, and no questions to the owner on the three unnamed value changes.
5. Its items 6 (v3's question) and 7 (backlog) leave this plan; one Fable read enters it.
