# entrust

Subagent coordination for Claude Code and Codex. Choose how the main agent works.

- Use `orchestrate` to keep one engineer on a connected change from design through implementation.
  Handle small edits directly. Delegate when parallel work saves time or a check would flood the conversation.
- Use `coordinate` for staged delegation. The coordinator compares designs with a fresh `architect`
  on material choices and delegates implementation, verification and review.

Adapters support external Codex agents with per-call rights, worktrees, evidence gates and receipts,
external Claude agents, and OpenCode workers. `proxy` lets a Claude model coordinate the session.

## Install

In Claude Code:

```text
/plugin marketplace add Nowely/agent-skills
/plugin install entrust@nowely
```

To update, run `claude plugin update entrust@nowely` and restart Claude Code.

In Codex:

```bash
codex plugin marketplace add Nowely/agent-skills
codex plugin add entrust@nowely
```

Invoke `$entrust:orchestrate` or `$entrust:coordinate` to use Codex's own subagents.

## Skills

| Skill | Started by | What it does |
| --- | --- | --- |
| [design-to-code](skills/design-to-code/SKILL.md) | you: `/entrust:design-to-code`, `$entrust:design-to-code`; or an agent given a design or screenshots | builds UI from design references to match them at every frame and adapt between them, every remaining difference explained: a design pack, a script that compares the page with the design in numbers at every frame and checks the widths between for overflow, clipping, overlap and layout changes, a ledger of deliberate deviations, and a before/design/after gallery; experimental |
| [orchestrate](skills/orchestrate/SKILL.md) | you: `/entrust:orchestrate`, `$entrust:orchestrate` | keeps the main agent on the core change, brings in `analyst` for open requirements and defaults to one fresh review of complexity and behaviour for substantial changes. Uses `top` for engineering judgment and writing code or tests, `cheap` for gathering evidence and running checks |
| [coordinate](skills/coordinate/SKILL.md) | you: `/entrust:coordinate`, `$entrust:coordinate` | compares design alternatives before approval and tracks agreed outcomes through implementation and independent review. Uses `top` for delegated analysis, design and code or test changes, `cheap` for mechanical edits |
| [analyst](skills/analyst/SKILL.md) | the assistant via `orchestrate` or `coordinate`, or you: `/entrust:analyst`, `$entrust:analyst` | `top`-tier task analysis and requirements framing: gathers codebase facts, stress-tests real API consumer ergonomics or responsive UI/UX flows and missing states, interviews in decision-tree rounds, and persists `<run>/contract.md` |
| [proxy](skills/proxy/SKILL.md) | you: `/entrust:proxy <model>`, `$entrust:proxy <model>` | starts full Claude Code execution after confirmation; the host relays messages and replies, with tool activity in the existing journal |
| [review](skills/review/SKILL.md) | you: `/entrust:review`, `$entrust:review` | proposes a plan for approval before reviewing behavior, necessity, design and tests, with evidence, questions and the smallest clean solution; one reviewer by default, or a coordinator that uses fresh-context helpers per direction and keeps the one map and report: on request, and by default for an agent skill reviewed whole with no previous record to continue, where one more helper reads the skill's meanings. Where its plan can continue a skill's previous whole record, one reviewer reads what changed since. A complete review has a structured report with a connected code map and mechanism costs; incomplete coverage is partial. On request, a complete review can have an interactive HTML view where you mark what to apply |
| [cleanup](skills/cleanup/SKILL.md) | you: `/entrust:cleanup`, `$entrust:cleanup` | lists what entrust left on this machine and deletes the items you pick by number |
| [advisor](skills/advisor/SKILL.md) | you: `/entrust:advisor`, `$entrust:advisor` | a standing top-tier advisor for one run, on the host's own models unless you name another; an experiment |
| [retro](skills/retro/SKILL.md) | the assistant (e.g. `rnd` at a checkpoint or after a run); or you: `/entrust:retro`, `$entrust:retro` | audits a run (`Checkpoint`, `Run`) across hosts, measures an active Claude Code session (`Measure`), and on explicit user request before scanning reads Claude Code sessions plus attached Codex worker rollouts (`Corpus`, not standalone native Codex sessions) |
| [rnd](skills/rnd/SKILL.md) | the assistant, when you ask to research, evaluate, create or change a skill; or you: `/entrust:rnd`, `$entrust:rnd` | researches or evaluates skills without requiring edits, and develops a skill: one plan you approve before any edit, naming each agent with its tier, values and disagreeing places left to your word, a script that holds the skill to the open format's limits after each edit and lists every line an edit lost, fresh readers of the text and of each answer to that list, and mid-run checkpoints plus post-run audits via `retro`; experimental |
| [claude](skills/claude/SKILL.md) | host-tier resolution (`coordinate`, `advisor`, `rnd`, `retro`, etc.) | in Claude Code, Claude's model tiers, Agent calls, waiting on agents, Workflow; from any host, external Claude agents through `claude -p` |
| [codex](skills/codex/SKILL.md) | the assistant, in Claude Code, when you name Codex | external Codex agents; why not the official plugin: [why-not-the-plugin.md](skills/codex/references/why-not-the-plugin.md) |
| [opencode](skills/opencode/SKILL.md) | the assistant, when you name OpenCode or a model it serves | OpenCode workers |

Shared non-skill runtime modules live under `modules/`: [modules/adapter/README.md](modules/adapter/README.md) owns cross-host routing, tier/effort rules, and the shared external launcher (`modules/adapter/agent-run.mjs`, `external.md`), and [modules/workspace/README.md](modules/workspace/README.md) owns shared run workspaces (`modules/workspace/run.mjs`) and command check capture (`modules/workspace/capture-check.mjs`).

Every external run goes through a relay agent that decides nothing: `entrust:relay` in Claude Code, a native
subagent on the host's smallest model elsewhere, a fresh one for each run of the launcher.

## Prerequisites

- Node at or above the `engines` floor in `package.json`. The scripts have no dependencies.
- For Codex agents: the `codex` CLI on `PATH`, signed in through `~/.codex`
  (`CODEX_HOME=~/.codex codex login status`). Each report records the observed server build as
  `codexVersion`. Your `~/.codex/config.toml` sets the model and effort a call does not.
- For OpenCode workers: the `opencode` CLI with its own configuration and credentials.
- For external Claude agents: the `claude` CLI at 2.1.259 or later, signed in.
- macOS or Linux.

## Where things live

In the system's temporary directory `<tmp>`, Node's `os.tmpdir()`: shared run workspaces managed by `modules/workspace/run.mjs`
(`<tmp>/entrust/<project>/run-<hex>/`, holding `contract.md`, `state.md`, `plan.md`, `review.json`, and
`checks/`) sit under `<tmp>/entrust/`, and what outlives one command (external run reports under `<state>/external/`, mailboxes, write locks, the worktree
ledger, the isolated Codex home) sits under `<tmp>/entrust-state/`, both made 0700 and refused when they are someone
else's or a link. `/entrust:cleanup` proposes finished scratch leaves (`checks/`, `evals/`, `agents/`),
empty scratch shells, and legacy state, while listing inactive `<run>` workspaces of this project as selectable by number (never auto-suggested, keeping `.cleanup/` snapshots and any active workspace). Private `retro` runs live under `<tmp>/entrust-state/retro/`, and `/entrust:cleanup` neither lists nor removes them.
`ENTRUST_STATE_DIR`, an absolute path, moves the state elsewhere. An earlier version kept the state in
`~/.claude/plugins/data/entrust-nowely/`; nothing reads it any more, and the cleanup lists it and leaves its
removal to you.

## A Codex agent by hand

From the plugin root (the install path announced when a skill loads):

```bash
node skills/codex/scripts/driver.mjs --cwd . --brief \
  --prompt 'TASK: describe this repository in two sentences, after listing its files.
CHECK: name three real files.
RETURN: the two sentences.'
```

The JSON report ends with the verdict: `exitCode: 0` means the turn completed, every declared check passed
and a command really ran. `node skills/codex/scripts/driver.mjs --help` gives every flag, right and exit
code; [the codex skill](skills/codex/SKILL.md) is what a coordinator follows.

## Development

The suites run from a checkout of this repository, cost nothing and call no model:

```bash
git clone https://github.com/Nowely/agent-skills.git && cd agent-skills
node plugins/entrust/evals/run-all.mjs
```

Releases, local plugin update commands, and the live-gate policy are in
[RELEASING.md](https://github.com/Nowely/agent-skills/blob/main/RELEASING.md). Changes are in the
[changelog](https://github.com/Nowely/agent-skills/blob/main/plugins/entrust/CHANGELOG.md) and open defects in
[ISSUES.md](https://github.com/Nowely/agent-skills/blob/main/plugins/entrust/ISSUES.md). MIT — see
[LICENSE](LICENSE).
