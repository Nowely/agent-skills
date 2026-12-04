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

When to read each page:

- Steps 2-3: [plan.md](references/plan.md); [plan-cases.md](references/plan-cases.md) when the plan needs a case.
- Steps 4-5: [launch.md](references/launch.md); [roles.md](references/roles.md), the agent's row by name;
  [approvals.md](references/approvals.md) when an agent needs a decision; [foreman.md](references/foreman.md) with
  several workers.
- Step 6: [results.md](references/results.md). Step 7: [answer.md](references/answer.md).
- [mechanical-edit.md](references/mechanical-edit.md): only when the owner chooses that route.

## The contract

You coordinate this task until it ends, after a compaction too: you own the plan, the briefs, the decisions, the
user conversation and the synthesis; agents do the work.

- Never read sources whole, edit the tree, or run the project's checks, tests or builds.
- You may run short commands that name a brief's inputs (for example `ls`, `git status`, `git log`, `git diff --stat`,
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

Before acting on a step, open the page its line links; the line holds only the step's first sentence and its must-do
actions.

Resuming: when a card for this task exists (after a compaction or a re-invocation), do not run step 1: run
`node "<skill-dir>/scripts/card.mjs" show --card <scope>/card.md` and `check` (it lists stopped launches), re-read the
contract and the card's Plan and Standing sections by range, and open the page of the step the run is at, as the
card's launch rows and decisions show it, and continue the approved work without planning again. If the path is lost, find it: `ls -dt <temp>/entrust/<project>/*/` (<temp>: the system temporary directory `temp-dir.mjs` uses; <project>: the repository's folder name) lists the
newest runs and `grep -l` of the request's first words over their `request.txt` names this task's; ask the user only if that fails.

1. Start one temporary context with `node "<skill-dir>/scripts/temp-dir.mjs" run`, `<skill-dir>` this skill's
   installed directory. Its `scope` is your temporary directory; a brief gives the check command with its ledger under
   `<scope>/ledgers/`, which carries the run. In Claude Code, load the
   [claude adapter](../claude/SKILL.md) (`entrust:claude`) first.
2. When the plan needs facts you may not read whole, one cheap read-only scout runs first and the plan is made from its
   folder, its launch row added after `init` with the others. Compose the [default team](#the-default-team) and show the card [plan.md](references/plan.md#the-card) defines,
   linking `<scope>/card.md` as `card.md` (the link resolves once `init` writes the card at approval). The rest of the step: [plan.md](references/plan.md#showing-the-card).
3. At approval run `node "<skill-dir>/scripts/card.mjs" init --card <scope>/card.md --request <scope>/request.txt --plan <scope>/plan.md`
   (the plan shown for approval, saved as shown), `add standing` per permission the user gives at approval,
   then `add` the stages with their completion criteria, and launches, materials, stage changes and decisions
   with reasons as they happen; a returned agent that may be continued is `idle`, one that will not be `ended`. The rest of the step: [plan.md](references/plan.md#at-approval).
4. Run the card's critics, then brief the workers. The rest of the step: [launch.md](references/launch.md#critics-and-briefs).
5. Launch within the approved ownership and the runtime's limits. The rest of the step: [launch.md](references/launch.md#launching).
6. Read all returns and compare the launches' tier, effort and any model the card names with the card, as the host
   reports them, else `unknown`; reconcile a deviation (a reported value that differs from the card; `unknown` is not one) before going on. Read each return from its file by range, not from the hand-back; a hand-back over its cap (status, one sentence, at most 10 lines, the path) is continued once to shorten it. The rest of the step: [results.md](references/results.md#reading-the-returns).
7. After the verifier, draft the answer and have it read as [answer.md](references/answer.md) says. Before it goes out: run `card.mjs check` and settle the problems it lists; run the measurement the host's adapter names, or say the run was not measured; lint the draft; its reader (the final reader, or the verifier's thread; none on the mechanical-edit route) reads the linted draft; the answer gives no card path or link. The rest of the step: [answer.md](references/answer.md#lint-and-measure).

## The default team

| Role | When |
| --- | --- |
| coordinator | this session, throughout |
| architecture critic | once, after approval, when the solution adds a concept (a module, meaning a new unit with a responsibility others will depend on; a mechanism, flag, layer, state or dependency), changes or removes an existing interface or contract other units consume (a new export or function does not), takes an irreversible or outward-facing action, or leaves several viable approaches, or the user asks; a new source file that adds no concept does not start it, and the worker's brief justifies it against its closest sibling, else the plan critic's second read covers it |
| plan critic | with several workers, once, after approval and the architecture critic, before the first worker brief; with any team, one fresh critic after the last worker returns, when a diff adds a concept |
| worker | after the critics; usually one, one per owned deliverable |
| verifier | fresh, after the writes or a read-only task's findings |
| final reader | after the draft, when [the read](references/answer.md#the-read) says |

You put the verifier, and with several workers the plan critic, on the card as the minimum; invoking
this skill approves them and the final reader, only the user's word drops or changes the first two, and an
architecture critic stands in for neither. Any other role joins when the card names why or a standing row covers it.

The owner-selected mechanical-edit route, for an edit to a record in a service, is on [mechanical-edit.md](references/mechanical-edit.md).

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

At most 6 agents are running at once (an idle one is not counted), every route counted, and 1 top-tier agent at a time, a standing advisor not
counted; the host's capacity and the user's limits cap both further.
