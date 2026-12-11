---
name: claude
description: >-
  Run external Claude agents, native Claude delegation and entrust plans selecting Claude. A request to make
  Claude/Opus/Sonnet/Fable the main coordinator (“Прокси на Opus”) is answered with the explicit proxy command.
  Also when a message types `/entrust:orchestrate` as a command, anywhere in it, though never as a quote or a path:
  read the orchestrate page by path.
metadata:
  version: "0.60.1"
license: MIT
---

# Claude Code

The rules for delegating to Claude subagents from a Claude Code session. The active workflow (`coordinate`,
`orchestrate`, `rnd`, `retro`) owns the plan, roles, verification and return; [shared adapter routing](../../modules/adapter/README.md)
owns cross-provider routing and effort/fallback policy; this page owns how Claude Code runs Claude agents. Models for each tier:
[models.md](references/models.md). The measurements behind these rules:
[incidents.md](references/incidents.md). A Claude agent the host cannot run natively, or one that must run
outside this session, is an external run: [external.md](references/external.md) and the [shared call page](../../modules/adapter/external.md). Under Codex its relay is a native
Luna subagent at `medium` effort, never a `--run` from the coordinator's own shell.

A request to make a model the coordinator starts nothing here: answer it with the explicit proxy skill's command,
`/entrust:proxy <model>` (`$entrust:proxy <model>` in Codex), whose one final confirmation is the only consent
([main proxy mode](../proxy/references/main-proxy.md)).

For a request naming a Claude model but no route, if native Claude and Claude CLI are unavailable, check
[OpenCode](../opencode/SKILL.md) for the requested model before reporting failure. A request naming Claude Code,
its CLI, or a specific provider keeps that route; do not silently switch providers or model versions.

## Agent calls

Apply [skills per invocation](../../modules/adapter/README.md#skills-per-invocation) to native Claude briefs and
continuations as well as external agents.

- Tag every Agent call with the approved `model`; follow the active workflow's model table and [shared effort policy](../../modules/adapter/README.md#unavailability-tiers-and-effort).
  Untagged, a subagent inherits the session's model, and a `fork` always runs on it: in coordinated runs never use a
  `fork`, except a typed helper that pins its own small model. The call takes no effort: show the session's effort
  as the upper bound and report `unknown` at the launch check. Give it a description of the form "<Model> <id>: <task in a
  few words>", the id the plan gave it.
- A subagent spawns subagents only where the session gives it the Agent tool, and a cloud session's subagent
  had none ([measured](references/incidents.md#a-subagent-without-the-agent-tool)): tell a subagent that must
  launch agents, such as a foreman, to say so and stop when it has no Agent tool, and keep its role yourself.
  A top-tier agent never spawns another top-tier one.
  Only you, or a foreman you launched, launch top-tier agents.
- A subagent's final text is its return value, not a message to a human: say so in the brief.
- A Claude agent starts with the user's and the project's CLAUDE.md and the memory index in its context,
  whatever its brief says, so a blind or independent Claude role still sees them; an external run with
  `SAFE_MODE: yes` does not ([external.md](references/external.md)).
- Claude agents launched together share the session's `$TMPDIR`. A file an agent must leave goes in a
  directory of its own that it makes with `mktemp -d`, with the path in its return; its return file goes under the run's temporary directory.
- Continue an agent with SendMessage, loading it first when the session lists it as deferred. Whether to continue
  is the active workflow's call; the pause criterion is
  here: a thread idle more than a few minutes is re-read at the write price, not from cache (measured in one run, archived `research/2026-12-03-coordinator-efficiency/plan.md` at git commit `e9c9038`: warm at 4
  minutes, cold at 9; the records label the write five minutes), so after a pause continue only threads the workflow
  says to continue always.
- To measure this run's context, tiers and launches, run [retro](../retro/SKILL.md)'s
  `measure --out <scope> --card <scope>/card.md` (it reads the session `CLAUDE_CODE_SESSION_ID` names, the id Claude
  Code sets; where it is unset the run is not measured; it writes `<scope>/process.json` and refuses to rewrite).

## Waiting

- Launch independent agents as background Agent calls, one notification each, and the one agent you
  wait for in the foreground. Wait for background agents, never on them: each return arrives on its
  own, its message first and its completion notification after. Never read an Agent task's output
  file for that return: it is the agent's whole transcript.
- In an interactive session you may end your turn with agents alive: they go on, and each completion
  arrives as a turn of its own.
- A headless session kills its background tasks when its turn ends. There, never end a turn with an
  agent or a long-running script alive: launch each in the foreground.
- A long-running script runs as one background Bash task described by what it runs:
  the task is on the agent map, and Stop on it reaches everything it started. In a headless session
  run it in the foreground.

## Workflow

The user's invocation of a coordinator mode authorises Workflow. Use it only for a chain a script must decide,
such as refute then judge. A Workflow reports nothing until its last agent returns, so an agent that
ends early stays invisible behind its siblings. Load the `workflow-authoring` skill before writing the
script when the session lists it. Under an approved plan, a Workflow uses the approved effort allocation; otherwise,
`effort: 'low'` is for mechanical cheap-tier stages only.

## The foreman

A Claude foreman is a `general-purpose` Agent on the model the approved plan names. An explicit-only skill loads only in
a turn whose user message typed its command, and nobody types one to a subagent: pass it the active workflow's
pages and the adapters' pages it needs as files to read. Its workers run in the foreground, parallel
calls for independent workers of similar length. An approval relayed mid-run is quoted exactly, and an
approved external action is run by a fresh worker whose first brief carries it and the concrete
command.

## Skills

A skill marked `disable-model-invocation` loads with the Skill tool only in a turn whose user message
typed its command; in any other turn, read its SKILL.md with the Read tool. A page read by path has
nothing filled in: write `${CLAUDE_SKILL_DIR}` into its commands yourself, and resolve `<skill-dir>` to
the skill's installed directory as on any page.
