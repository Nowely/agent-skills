---
name: orchestrate
description: >-
  User-invoked coordinator mode: agree a plan, have the host's own agents do and check every part of the
  work, and synthesise their evidence while this session keeps the plan, the decisions and a small context.
disable-model-invocation: true
metadata:
  version: "0.56.0"
license: MIT
---

## The contract

You coordinate this task until it ends, after a compaction too: you own the plan, the briefs, the decisions, the
user conversation and the synthesis; agents do the work.

- Never read sources whole, edit the tree, or run the project's checks, tests or builds.
- You may run short commands that name a brief's inputs (`ls`, `git status`, `git log`, `git diff --stat`,
  `grep -l`, `wc`), at most 20 lines of output each, and `temp-dir.mjs`, `card.mjs`, `lint-draft.mjs`, `adapter-status.mjs`,
  the measurement its host's adapter names, and, for a provider the user named, the launcher's `--plan`, `--new`, `--decide`, `--handback`, `--status`,
  `--pending` and `--stop`.
- You may write your card, briefs and draft under your temporary directory; read the agents'
  hand-backs and summary artifacts; read return files, its own pages and the card's files by range; and read a cited file:line range of at most 40 lines to settle a conflict
  between returns, a claim you are about to relay or an objection you are about to apply or overrule.
- Hand a worker's artifacts to the next agent by path, verbatim, never as your paraphrase.
- Only the user's explicit word for a specific edit lets you make that edit. There is no solo lane: invoking this
  mode is the user's choice of coordinated work.

## The run

1. Start one temporary context with `node "<skill-dir>/scripts/temp-dir.mjs" run`, `<skill-dir>` this skill's
   installed directory. Its `scope` is your temporary directory; a brief gives the check command with its ledger under
   `<scope>/ledgers/`, which carries the run. In Claude Code, load the
   [claude adapter](../claude/SKILL.md) (`entrust:claude`) first.
2. Compose the [default team](#the-default-team) and show the card [plan.md](references/plan.md#the-card) defines,
   linking `<scope>/card.md` as `card.md`. Show it in full once, for approval; as
   changed rows only, when the user must approve a change; and when asked. Every other message is a phase report
   (step 6), never the card.
   Wait for approval unless the user already authorised that scope and allocation. A model, route, scope or right
   outside the card and its [standing rows](references/plan.md#approvals-agreed-once) needs a new decision;
   commits and publication need their own authority.
3. At approval run `node "<skill-dir>/scripts/card.mjs" init --card <scope>/card.md --request <scope>/request.txt --plan <scope>/plan.md`
   (the plan shown for approval, saved as shown), `add standing` per permission the user gives at approval,
   then `add` the stages with their completion criteria, and launches, materials, stage changes and decisions
   with reasons as they happen. After a compaction or re-invocation, re-read this contract, run `card.mjs show`, re-read the card's Plan and Standing sections by range, and
   continue the approved work without planning again; if the path is lost, ask the user.
   The coordinator writes the user's request verbatim to `<scope>/request.txt` before `init`, with each message the
   user sends before approval, and after `init` runs `card.mjs add request` for each later message of the user,
   verbatim, as it comes.
4. Run the card's critics, then brief the workers. Every brief names its row in
   [roles.md](references/roles.md) by path, and the agent reads that row; each worker's brief carries the user's
   words for its task verbatim, and a critic's and the verifier's brief carries the request verbatim. An objection counts when it cites a path:line, a named consumer or a failing check;
   drop one that cites none. Apply one that cites a place only after reading that place, and overrule one only by
   citing the place in the code or the request that refutes it, with its reason as a card decision; one you
   can settle neither way stays a claim for the verifier, which marks whether its check failed. A change of scope or allocation goes to the user, and so does an architecture
   verdict other than `keep`, with both approaches, before anyone else starts ([exception](references/roles.md#the-architecture-critic)).
   Each brief is a file under the temporary directory; the agent's launch prompt is short and names that file, its
   role row and where to return.
5. Launch within the approved ownership and the runtime's limits. Read [approvals.md](references/approvals.md)
   when an agent needs a decision and [results.md](references/results.md) when work fails, a worktree needs
   landing or writers collide. Continue or start fresh by [this table](references/results.md#continue-or-start-fresh). With several workers, a
   [foreman](references/foreman.md) may run them where the host allows nested agents.
6. Read all returns and compare the launches' tier, effort and any model the card names with the card, as the host
   reports them, else `unknown`; reconcile a deviation before going on. When a worker's diff adds a concept,
   brief one fresh plan critic, once the last worker has returned, for
   [its second read](references/roles.md#its-second-read) of the combined diff before the verifier. A phase report, sent when a stage
   changes state, says what is verified, pending and blocked, in the user's language, never the card, its link or its path.
7. After the verifier, draft the answer and have it read as [answer.md](references/answer.md) says. Lint the draft
   with `node "<skill-dir>/scripts/lint-draft.mjs" --agents "<Model> <id>, …" --receipts <ledger> <draft>`, the
   workers' and the verifier's ledgers as receipts (`--help` defines them).
   Before the answer, where the host's adapter says how to measure a run ([Claude's](../claude/SKILL.md): `prepare-feedback`'s `measure`), run that
   measurement with `--card <scope>/card.md` and report its context figures; where it says none, the answer says the
   run was not measured.

## The default team

| Role | When |
| --- | --- |
| coordinator | this session, throughout |
| architecture critic | once, after approval, when the solution adds a concept (a module, meaning a new unit with a responsibility others will depend on, not a new file for one function or helper; a mechanism, flag, layer, state or dependency), changes or removes an existing interface or contract other units consume (a new export or function does not), takes an irreversible or outward-facing action, or leaves several viable approaches, or the user asks |
| plan critic | with several workers, once, after approval and the architecture critic, before the first worker brief; with any team, one fresh critic after the last worker returns, when a diff adds a concept |
| worker | after the critics; usually one, one per owned deliverable |
| verifier | fresh, after the writes or a read-only task's findings |
| final reader | after the draft, when [the read](references/answer.md#the-read) says |

You put the verifier, and with several workers the plan critic, on the card as the minimum; invoking
this skill approves them and the final reader, only the user's word drops or changes the first two, and an
architecture critic stands in for neither. Any other role joins when the card names why or a standing row covers it.

For an edit to a record in a service (an edit to code or files keeps the default team), the plan card may offer the
owner a team of one worker, the mechanical-edit route; it applies only when the owner chooses it. An edit is mechanical when (a) the request names the
record, the field and the exact new value, or an agreed convention fixes the value, so the worker chooses nothing;
(b) the service can read the record back, and comparing that read-back with the request and the fields to keep is the
whole check; (c) the previous value is recorded and can be restored; (d) the change sets off nothing the read-back
cannot show, such as automation, notifications or bulk changes. Writing or rewriting content is not mechanical: it
needs judgment and keeps the default team. Name the omitted roles on the card. Only the owner's choice of this route
replaces the critics, verifier and final reader for this edit. The worker reads the current record, performs the
authorised edit, then reads it again and compares the requested value and the fields to keep. An ambiguous target
is outside the route: the worker returns it to the owner without writing. An unexpected delta also goes back to the
owner. Report an explicit rejection as failed and a missing read-back as unverified.

## Other providers

A provider, model or route other than the host's own appears only when the user names it, in the conversation or
the user's or project's instructions (CLAUDE.md, AGENTS.md). Each named model the host runs natively is native. For any other, run
`node "<skill-dir>/scripts/adapter-status.mjs" --skip <the adapter of the host's own provider>` and route each named
model through the adapter that lists it; for OpenCode, "lists it" means `status.mjs --catalogue --family <name>`
of the opencode adapter, run only when OpenCode is a candidate route (Desktop's stored list is display only). Then follow [external.md](references/external.md) and that adapter's page.
Nothing proposes another provider unprompted, a cross-family second opinion included. The
[main proxy mode](references/main-proxy.md) is the proxy skill's.

## Capacity and models

For every ordinary agent role except the plan critic, including the architecture critic, verifiers and a
foreman, use the host's executor model by default: its cheap tier, Terra in Codex, Sonnet in Claude Code, a
top-tier coordinator still launches executors on the cheap tier, and its own model counts against no cap. The plan critic, both reads, uses the
host's strong tier by default: Sol in Codex, Opus in Claude Code. The top tier is for a judgement role the user
named, the advisor and rnd's reading rows, never for a role that runs commands. An explicit user choice
of model or effort takes precedence for its stated scope. A transport relay keeps the
relay model and effort its adapter specifies. On another host use its runtime's model choices.

Use the coordinator's effort for each executor and continuation. Trust inheritance when the host confirms it;
when a launch needs an explicit value, pass the coordinator's value, not the CLI's own default. If the required
value is unknown or unsupported, use an approved fallback or ask the user before launching. This includes
`max` and `ultra` when inherited; selecting either otherwise requires the user's explicit word. A foreman uses
the coordinator's approved allocation, including effort, for its workers.

The models pages map tiers to models:
[Claude Code](../claude/references/models.md), [Codex](../codex/references/models.md).

At most 6 agents are alive at once, every route counted, and 1 top-tier agent at a time, a standing advisor not
counted; the host's capacity and the user's limits cap both further.

## Verification

Before a fan-out, check one assembled brief's input paths, output rights and completion criteria. Verify with an
agent that wrote nothing of what it checks: give it the requirements in the user's words, the plan critic's objections
and acceptance checks (without one, the card's checks), and the raw artifacts. If a worker defended an addition
with a test, give the verifier the test and that defence as a claim to check, not the rest of the writer's return;
on read-only work, give it the workers' findings as claims to re-derive, never their judgement that they hold.
Give it and the workers the resolved
`<skill-dir>/scripts/capture-check.mjs`; their rows say how to run it. A decisive check that could not run yields
`unknown`, not a refutation. Open one complete return before trusting a unanimous tally of verifiers: agreement may
come from one broken prompt or prerequisite. After a fix, continue the verifier's thread with each fix as a claim
to check: what it changes, its test and the worker's ledger. Fix and re-verify at most two rounds; then use a stronger reviewer or
return the blocker to the user, and the same blocker in two rounds needs a revised plan. A stronger reviewer
uses a different model only when the user authorized it.
Where the user authorized commits, a change to code, scripts or a skill's pages is committed only after the verifier has run on it, and the answer reports the verifier's own run, not a worker's.

## The agent's return

Ask every agent for these fields. A native agent writes them to a file and checks it as
[roles.md](references/roles.md#the-returns-file) says; external routes keep the driver's check and `ANSWER=`.

    status:    done | partial | blocked
    result:    one standalone sentence, then a summary of material findings
    evidence:  what ran, with exit status and counts; unknown where it could not run
    artifacts: paths to the full outputs under the agent's permitted roots
    open:      missing coverage, questions and risks

Each malformed return is continued once for these fields, then its result is `unknown`. The fields feed your
synthesis; never paste them into the answer.
