# Calling an external agent

An external agent is one run of another CLI (Codex, OpenCode or Claude) that entrust starts, watches and reports
on for you. Every external agent is called the same way, from any host, with the steps on this page. What one
adapter adds is on its own page: [codex](../../skills/codex/SKILL.md), [opencode](../../skills/opencode/SKILL.md),
[claude](../../skills/claude/references/external.md). Read the adapter's page for its models and its extra fields, and
this page for everything else.

First [what holds before the first call](#before-the-first-call); then the steps: [1. the prompt](#1-write-the-prompt), [2. `--new`](#2-make-the-agent---new), [3. the run](#3-run-it),
[4. the result](#4-read-the-result), [5. a request](#5-decide-a-request), [6. continuing](#6-continue-an-agent),
[7. stopping](#7-stop-an-agent), [8. the budget](#8-the-budget), [9. what differs](#9-what-still-differs-by-adapter),
and [what the user reads](#what-the-user-reads).

Two paths appear in the commands. Replace them before running anything:

- `<plugin-root>` is the physical installed directory of the `entrust` plugin: two levels above the `modules/adapter/`
  directory this page is in (from any skill's directory `<skill-dir>`, `PLUGIN_ROOT="$(cd -P -- "<skill-dir>/../.." && pwd -P)"`).
- `<state>` is the state directory: `$ENTRUST_STATE_DIR` when it is set, else `entrust-state` inside the system's
  temporary directory.

## Before the first call

The adapter is the one [provider and model routing](README.md#provider-and-model-routing) selects. A
model its status lists is a recent reference, not proof that it runs now; an absent or unsupported source stays
`unknown` or `unsupported`. The adapter's launch validates the exact model and variant before it makes an agent: a
refusal there stops the launch and amends the plan, and a model that passes is available, not approved.

An approved plan, or the user's explicit request to use an adapter or model for a task, authorizes sending that
provider the prompt and the task's data, a diff and related files included, within that scope and its rights; ask
for no second consent to the same transfer. A model mentioned only for information is not a request, and this
authorizes no unrelated data, other route, write or publication.

In Codex, run the launcher's `--plan`, `--new` and `--decide` without escalation: they need nothing outside the
sandbox. Escalated, a `--new` goes to the reviewer of escalated commands (auto-review), which refused one on an
approval inside a brief the user pasted and passed it on the user's own chat words naming the provider
([measured](../../skills/claude/references/incidents.md#an-approval-in-a-pasted-brief)). If the host refuses, report the
action and its stated reason; do not infer a wording that will make it pass.

The launcher's calls take no `ENTRUST_TEMP_CONTEXT`: external drivers establish and forward the
temporary context themselves. A Codex agent's checks write under a `TMPDIR` its driver makes for that run alone; an
OpenCode or Claude agent inherits yours, so give it its own temporary directory when its checks write.

## 1. Write the prompt

A prompt is a few header lines, then `TASK:` and the task. Header lines come first, one per line, each
`NAME: value` at the start of the line.

| Line | Value | When it is left out |
| --- | --- | --- |
| `RIGHTS:` (first, when present) | `read [<dir>]`: no file-tool writes; optional path selects the working directory, not a read boundary; `write <dir>`: may change files under `<dir>`; `worktree <repo>`: may change files in a fresh copy of `<repo>` | the plan row's writes; without a plan, `read` in the directory you run `--new` in |
| `MODEL:` | a model name from the adapter's models page | the plan row's model; without a plan, the CLI's default |
| `EFFORT:` | the coordinator's effort, or the user's approved override, from the adapter's page | set it on every launch and continuation when the model supports effort or variants (the external CLI's default may differ from the coordinator's); omit only when the user left effort unspecified and the model advertises no variants |
| `OUTPUT_SCHEMA:` | the absolute path of a JSON Schema; workers use `<plugin-root>/modules/adapter/five-fields.schema.json`; the main proxy uses `<plugin-root>/skills/proxy/schemas/proxy-reply.schema.json` | the adapter's default |
| `RESUME:` | the `REPORT=` path of an earlier run of this agent | a new agent |
| `ALLOW_NO_COMMANDS:` | `yes` | a turn that ran no command and read no file fails with exit 5 |

A yes-or-no line takes `yes`, `true` or `1`, or `no`, `false` or `0`. After the header comes the body:

    TASK: what to do, naming every input by its absolute path
    CHECK: how the agent can tell it is right
    RETURN: exactly what to hand back

Apply [skills per invocation](README.md#skills-per-invocation) to this prompt, including each `RESUME:`.
Write one deliverable per agent. Write the task in the user's language. Choose the smallest `RIGHTS` that lets
the agent finish and check the work, and agree any write right with the user before launching.

An OpenCode read agent's Bash is allowed without prompts and is not confined to `RIGHTS`; its read, list, glob and
grep tools may also read outside the working directory without an external-directory prompt. A Claude read agent
asks for commands outside Claude Code's read-only set. Read agents briefed to check with the shell asked 11 and 43
times in one read-only task each under the former policy ([measured](../../skills/claude/references/incidents.md#read-agents-and-the-shell)).
Keep OpenCode shell use within the task: read rights do not sandbox Bash. A mailbox-less agent still declines
other permission requests or questions. Entrust `RIGHTS` paths set the working directory or writable roots, not
read boundaries; host permissions may still deny a path.
For an OpenCode review of a worktree diff, capture the exact diff before launch and include it in the brief or
in a review input file inside the working tree. Do not ask the agent to run `git diff` merely to get the patch:
a worktree's shared `.git` metadata may live outside the checkout. Entrust permits necessary external reads, but
the embedded patch avoids reading unrelated Git metadata and history.

The driver gives every agent standing rules beside the task, so the prompt need not repeat them: what its rights
let it do, that anything else is asked of you (a Codex agent asks by running the refused command again with
escalated permissions, network included; an OpenCode or Claude agent's call itself waits for your decision),
and that a refused or declined action is recorded with what it blocked, never worked around. An agent run with
no mailbox is told that nothing beyond its rights can be granted. A blocked agent answers `status: blocked`
and says what it needs: decide its request (step 5), or continue it with wider rights (step 6).

## 2. Make the agent: `--new`

Choose the report path, `<REPORT>`:

- under a registered plan: `<run>/<id>/report.json`, where `<run>` is `<state>/external/<project-slug>/<run>/`
  (`<run>` unique, `<project-slug>` the working directory's absolute path with every non-alphanumeric character
  replaced by `-`). Register six-column rows `id | adapter | model | role | writes | tokens` (where `adapter`
  is `native` or an installed adapter id) via `node "<plugin-root>/modules/adapter/agent-run.mjs" --plan [--amend] --run-dir "<RUN>"`
  (`--help` defines each column; `--plan` refuses overlapping write trees, and `--new` refuses unlisted IDs).
  An all-native plan needs no registration or external run directory;
- without a plan: `<state>/reports/<a name used once>/report.json`.

Run one shell command. Keep the quotes around `'PROMPT'`, so nothing inside the prompt is expanded:

    node "<plugin-root>/modules/adapter/agent-run.mjs" --new --report-file "<REPORT>" <<'PROMPT'
    RIGHTS: read /path/to/project
    MODEL: <model>
    OUTPUT_SCHEMA: <plugin-root>/modules/adapter/five-fields.schema.json
    TASK: …
    PROMPT

Under a plan the row names the adapter. Without a plan, add `--adapter codex`, `--adapter opencode` or
`--adapter claude` before `--report-file`. Copy a prompt you were given exactly, adding and removing nothing.

- It prints `PROMPT=` and `APPROVALS=`: the agent is made. Go to step 3.
- It prints `ERROR=` and no `PROMPT=`: no agent exists. Fix the prompt and run the same command again. Never
  widen `RIGHTS`, create a directory or change the command to get past a refusal: a refusal about rights or a
  directory goes to the user as a question.
- It exits 2 with `refused:` on stderr: the command itself is wrong, most often a missing `--adapter`. Fix the
  command, not the prompt.

The agent's directory, `<DIR>`, is `agent/` beside `<REPORT>`.

## 3. Run it

The run needs a proxy: a small agent of the host that runs one command, `--run`, waits for it, and hands back
what it printed. The proxy never writes the prompt, never decides a request and never reads the result; that is
your work. Every `--run` goes through such a proxy: never run it from your own shell, in the foreground or the
background, because only the proxy's card can be stopped. Its message is a hand copy of the result; step 4's
`--handback` against the run, not the copy, is what you act on.

A native proxy task can serve more than one relay turn when the host's follow-up mechanism delivers a
new instruction. If its shell call returns a session id without an exit code, keep reading that same call; do not
start another proxy. After hand-back, reuse the native task for a clearly specified next command when the host
supports a follow-up turn, and verify that turn's command or receipt. Use a fresh task when the host cannot provide
or verify that turn. Replaying the identical block after hand-back is a narrower risk: in headless Claude Code
2.1.295, two of three proxies returned their earlier hand-back after the same block was resent
([measured](../../skills/claude/references/incidents.md#a-resent-block)). That does not establish the same failure for
other hosts or changed follow-ups; on that exact path in that host, use a fresh context until reuse is checked.
After a request decision, running the same command with the same `<REPORT>` resumes that external invocation.
`RESUME:` with the next report path starts a new invocation in the prior external session; `--new` without
`RESUME:` starts a new worker. A relay task change does not mean stopping or replacing the external worker. The
command needs nothing of your environment: `--run` starts the driver in the working directory and with the state
directory `--new` recorded, so put no variables before it.

Name the external worker by its model family, stable id and role, for example `GLM W1 · Critic` or
`GLM Flash W2 · Critic`. Omit the model version. Add a task qualifier after the role only when it helps distinguish
the work, for example `GLM W1 · Critic · Naming`; omit it otherwise. Include a provider in parentheses after the
model family only when it distinguishes routes to the same model; keep it out of the role and task qualifier. Keep
the worker id stable across invocations; suffixes such as `-2` belong in report paths, not in the displayed id or
slug. Where a host accepts free text, use the name as written. Codex `task_name` accepts only lowercase letters,
digits and underscores, so encode the same order as a slug such as `glm_w1_critic`, `glm_flash_w2_critic` or
`glm_w1_critic_naming`; the host controls how it renders that slug, so do not promise exact capitalization or
punctuation. Use the same model family, worker id and role for its relay card. If the host displays both cards
separately and their visible labels would otherwise be identical, add a short task-specific qualifier after the
role to the relay card only. Do not use an invocation number or transport term in that qualifier; `OpenCode`,
`proxy`, `relay` and `continue` must not be used as the role or qualifier.

### In Claude Code

Make one call of the Agent tool, the tool that starts a Claude Code subagent:

- `subagent_type`: `entrust:relay`. Give it no `model`: it pins its own small model, and the agent's
  model is the `MODEL:` line of its prompt.
- `description`: the name above.
- `run_in_background`: `false` for the one agent you wait for; `true` for agents that run side by side or while
  you work.
- `prompt`: the block below, with `<DESCRIPTION>` replaced by the description above and `<plugin-root>` and
  `<REPORT>` by their paths, and nothing else changed.

The block, copied whole:

    1. Run this command with the Bash tool, in the foreground, with timeout 600000, and description "<DESCRIPTION>". Write no text before it.

    node "<plugin-root>/modules/adapter/agent-run.mjs" --run --report-file "<REPORT>"

    2. If its result ends with RUNNING=, or is the harness's notice that it moved the command to the background, run the very same command again at once, and again each time either comes back. Each run is safe: the command waits for the run it already started. Do not open, tail or wait on the output file that notice names, and write nothing in between. Any other result, an empty one included, goes to step 3 as it is.

    3. Call SubagentHandback with exactly the lines that result printed, a complete pending request included, nothing added, nothing removed. If you have no SubagentHandback tool, write exactly those lines as your final message instead, and nothing else.

    4. After the hand-back result, and whenever the harness asks you for a visible response, write exactly one line, "<DESCRIPTION>: report delivered", and nothing else.

`--new` and this call may go in the same turn: `--run` waits ten seconds for a prompt `--new` has not written yet.
The proxy's hand-back (its `SubagentHandback`, the tool a Claude Code subagent returns its result with) is the
agent's result. A background call also sends a task notification after it; give that the shortest reply.

### In Codex or OpenCode

Start one native subagent, an agent the host itself starts, on the host's smallest model at the effort of the
relay row of its models page ([Codex](../../skills/codex/references/models.md)); on another host, its smallest model.
Give it the logical name above and the block above, copied whole with the same three replacements. On OpenCode,
that is the whole brief: no task, rights or other page. In Codex, add only a short authorization context for its
justification: quote the user's direct request and any separate approval or applicable standing authorization,
if present; identify the selected adapter, provider and model as resolved (not necessarily named by the user;
mark unknown if unconfirmed), and state the task, needed data and approved scope. Include relevant user
restrictions; do not invent consent or expose the worker's
full prompt or file contents to the relay. Replace `<AUTHORIZATION_CONTEXT>` in the Codex step 1 with that context
before dispatch. The relay still only runs the command and hands back its result; it does not interpret the task,
select rights or read another page. In Codex, pass the semantic slug as
`task_name`; the UI's rendered title is host-controlled. If the host offers a follow-up turn, reuse that native
task for a clearly specified next command and report path; verify that the new turn actually ran. A repeated
identical block may need a fresh context on hosts with a measured stale-hand-back issue (see step 3). Wait for the
current turn; its final message is the agent's result, and `--status` (the nine lines) or `--pending` (a waiting
request) on the same report prints that result again when the message is not it.

In Codex the command runs outside the sandbox: the driver starts the agent's CLI, which writes its own state under
your home directory and reaches the model's provider, and the sandbox allows neither by default. A proxy given the
block alone handed back an OpenCode server that had exited before its run began, where proxies that asked for
escalated permissions started theirs ([measured](../../skills/claude/references/incidents.md#a-proxy-in-the-sandbox)).
Codex's shell tool also comes back while a long command still runs, with a session id and no exit code, and the
block's step 2 passes that empty result on: four of the first five proxies that ran in one Codex run handed back
nothing, or step 4's line, while their agent went on working
([measured](../../skills/claude/references/incidents.md#a-proxy-that-handed-back-a-running-command)). So in Codex replace
the block's steps 1 and 2 with these two and leave out step 4, since the proxy's final message is its hand-back,
`<DESCRIPTION>` replaced as before:

    1. Run this command with your shell tool, with the longest wait it allows, outside the sandbox: ask for escalated permissions with the justification "<DESCRIPTION>: <AUTHORIZATION_CONTEXT>". Copy that context exactly from the brief. Write no text before it.

    2. While the tool's result carries a session id and no exit code, the command is still running: read that session again with no input (write_stdin), with the longest wait it allows, each time it comes back so, and write nothing in between. The command's result is everything it printed across those reads. If that result ends with RUNNING=, run the very same command again and read it the same way; each run is safe. Any other result, an empty one with an exit code included, goes to step 3 as it is.

A proxy that runs it inside the sandbox anyway gets the launcher's refusal on `ERROR=` and starts nothing, where
Codex marks the sandbox (`CODEX_SANDBOX`, its macOS one): retry through a distinct follow-up turn on the same
native task when supported, and verify that the escalated command ran; otherwise use a fresh proxy context. An
escalation the host declines comes back as the proxy's result, like any other: take it to the user.

## 4. Read the result

`--run` ends with one of these:

| It ends with | It means | Do |
| --- | --- | --- |
| nine status lines, the last `REPORT=` | the run is over | read the lines, then the report |
| `RUNNING=` | the run is going on; the call returned before its tool's ten-minute limit | continue the native proxy task if the host supports a distinct follow-up turn; otherwise use a fresh context, with the same command and report path |
| `REQUESTS=`, `WAITING=` and `REPORT=`, after one or more `REQUEST=` blocks | the agent waits on your decision | step 5 |

The nine lines:

| Line | It says |
| --- | --- |
| `DRIVER_EXIT=` | the driver's exit code, or `unknown` |
| `PATH=` | `own`: the file at `<REPORT>` is this run's; `taken`: it is an earlier run's, whatever the other lines say; `none`: the run was refused |
| `EXIT=` | the report's `exitCode` |
| `FIRST=` | the first line of the answer |
| `ANSWER=` | the whole answer on one line, or a pointer to the report when it is longer than 600 characters |
| `ERROR=` | why the exit code is not 0 |
| `RECEIPT=` | the turn's status, whether the CLI's own record confirms the run (`receiptOk`), the model, and `approvals=A/D/E/O`: requests accepted, declined, expired and still open |
| `FILE=` | `exists`, or `missing`: the run ended without a report |
| `REPORT=` | the report's path |

The report is JSON, written whole or not at all; a missing report means unknown, never success. Every adapter's
report has `ok`, `exitCode`, `error`, `turnStatus` (`null` when no turn ran), `turnError`, `receiptOk`, `model`,
`requestedModel`, `answer`, `answerJson` (the parsed answer, with `OUTPUT_SCHEMA:`), `answerPath` (the whole
answer, when a cap clipped `answer`), `cwd`, `rights`, `commands`, `fileChanges` and `escalations` (one entry per
request and its outcome). The adapter's page lists the rest.

| `exitCode` | It means | Do |
| --- | --- | --- |
| 0 | the turn completed and passed its gates | check the answer yourself |
| 1 | the model's turn failed | read `turnError` |
| 2 | refused before a turn, or the CLI refused the request | read `error`; fix the prompt |
| 3 | cut by the budget (step 8); the answer or partial is kept | continue once with `RESUME:` if work remains |
| 4 | the CLI or its server failed, or reported rights other than the ones asked for | with a `turnStatus`, the report is complete: read it; without one, report it |
| 5 | the agent observed nothing, or no command matched `EXPECT:` | do not retry the same prompt |
| 6 | a request was declined or expired | read `escalations` |
| 7 | the agent needed an answer it could not get (a question, or a request with no mailbox) | read `error` |
| 8 | no answer | read the report before relaunching |
| 10 | busy: another run holds the directory, or the run to continue has not finished | wait for it, then run again |
| 13 | the answer does not fit `OUTPUT_SCHEMA:` | continue once asking for the fields |

The proxy's message is a copy a small model made, and it has dropped the last line (`REPORT=`) in three hand-backs
of one measured run ([measured](../../skills/claude/references/incidents.md#a-hand-back-that-lost-its-last-line)). Before you act on one, have the launcher compare it with the run, in a quoted heredoc on
a delimiter you make up that is no line of the message:

    node "<plugin-root>/modules/adapter/agent-run.mjs" --handback --report-file "<REPORT>" <<'<DELIMITER>'
    <the proxy's message, as it came>
    <DELIMITER>

`HANDBACK=exact` (exit 0): the copy is the launcher's. Anything else (exit 3) prints what it should have been
between `CANONICAL<<TOKEN` and `CANONICAL>>TOKEN`, after `HANDBACK=truncated missing=<n> first=<line>` (a dropped
trailer) or `HANDBACK=differs line=<n>`: act on those lines, or on `--status` or `--pending`, which print the same
lines again, never on the copy. With no lines to compare it prints one word (exit 3): `running`, a process shown to be the
run's driver, by its whole command line and owner, is alive and has no result or request to hand back, so the proxy
ended early and you start it again (step 3); `starting`, the same for a driver spawned and not yet announced;
`unknown`, a claim file with no driver recorded, or a process whose identity cannot be read, with a `NOTE=`: nothing
confirms a live run, so read `--status`, or run the same `--run` again through the proxy; `unstarted`, nothing was ever launched for this report, so a
refusal the message shows (the sandbox's, say) was printed by a call that wrote nothing and is not confirmed: put its
cause right and run that call again through the proxy, never read it as a started run. A driver that is gone, or whose
pid another program holds now, compares with the lines the run's own call prints, its report included. A request body is restated from the canonical lines; the accept still
compares it byte for byte. No copy is promised lossless: a small model has dropped a trailer and has rewritten a
tool call's body.

`FILE=missing` or `PATH=taken`: read `RECEIPT=` first. An `approvals=` whose first number is not 0 means a command
ran with your rights and no report says how it ended: read `<DIR>/approvals/`, check what the command touched, and
never relaunch a prompt that would ask for the same thing. `<DIR>/err.txt` holds the reason.

## 5. Decide a request

A waiting result prints each request between marker lines with a fresh token, `TOKEN` below:

- a command, between `COMMAND<<TOKEN` and `COMMAND>>TOKEN`;
- any other call (an OpenCode permission, a Claude tool call), its whole JSON between `REQUEST_BODY<<TOKEN` and
  `REQUEST_BODY>>TOKEN`;
- an OpenCode question, marked `TYPE=opencode.question`.

Read the request whole before deciding. An accepted request runs as you, outside the agent's sandbox. Accept what
is non-destructive and inside the plan: a query, a read, a fetch of a source the plan names, a file written where
the plan puts files, a deletion inside the agent's own temporary directory. Take to the user anything destructive,
irreversible or outside the plan, and decline it when nobody can be asked.

Accept by restating what was printed between the markers, on stdin, in a heredoc whose delimiter you make now
from `ACCEPT_`, the printed token and six hex characters of your own, checking it is no line of the request.
Never use a fixed word or the token alone: a line of the request equal to the delimiter would end the heredoc
and run the rest in your shell. The ID is digits, a hyphen and eight hex characters; quote it, and for anything
else run `--pending --report-file "<REPORT>"` and take the request from there:

    node "<plugin-root>/modules/adapter/agent-run.mjs" --decide '<ID>' --accept --report-file "<REPORT>" <<'<DELIMITER>'
    <the lines between the markers, exactly as printed>
    <DELIMITER>

The launcher compares what it reads with the request and publishes nothing on an empty stdin or any difference:
on that refusal, run `--pending` and copy from what it prints. When your own host blocks the accept, decline.

Decline with `--decide '<ID>' --decline --why "<reason>" --report-file "<REPORT>"`. Answer a question with
`--decide '<ID>' --answer --report-file "<REPORT>"` and `{"answers":[["<choice>"]]}` on stdin, one list per
question. Then continue the proxy task with a distinct turn when the host supports it, following step 3's same
command and report path; otherwise use a fresh context. A request nobody answers is declined after thirty minutes.
A decline answers that one request; the run goes on.

### What each adapter adds

- Codex: a request is a command its sandbox would not run. An accept runs it as you with no sandbox: a
  version-control query runs the repository's configured hooks, monitors and pagers, and a script runs the bytes
  at its path when it runs, not the bytes you read. A file change outside the agent's writable roots is never
  offered: it is declined at once and the run exits 6.
- OpenCode: a request is a permission or a question, its native JSON whole as the body. An accept replies
  `once`, never `always`. A decline, an expiry or an automatic denial rejects every permission pending in that
  session, and their records say so. A question takes `--answer`, never `--accept`. An edit outside the worker's
  roots comes with `CAUSE=outside`: accepting it writes there once, beyond the rights the prompt granted. The
  driver reads the native request again before it answers, and an outcome it cannot establish stays unknown:
  investigate before repeating the action.
- Claude: a Bash call that is only a command and its description is a command request; every other call, an
  edit outside the agent's directory included, comes as `TYPE=claude.permission` with the whole call as the body.
  What runs is the call as it was offered.
- Every adapter: an edit aimed inside `<state>` or the CLI's own configuration is declined at once, never
  offered. An accept is permission, not proof the action ran: read the observed result in the report.

## 6. Continue an agent

Write a new prompt with `RESUME: <its REPORT= path>` and run `--new` under a fresh report path: under a plan
`<run>/<id>-2/report.json`, then `-3`, and so on; without a plan, a new name. The continuation runs in the
earlier run's directory with its rights: leave `RIGHTS:` out or name the same rights. Set the approved model and requested effort again; do not assume the adapter preserves them. Then run it as in step 3,
using a distinct follow-up turn on the existing native task when supported, otherwise a fresh context. This is a
new external invocation continuing that worker; Claude forks the parent session and records its report link.

## 7. Stop an agent

Stop on the proxy's card. Where the host delivers it as a signal (Claude Code sends SIGTERM to the proxy's
command), the launcher forwards it to the driver: the turn is cut and the report written, with its partial.

A host may stop the proxy with no signal at all. On the Codex host measured on 2026-10-18, its native interrupt of
a task left a plain 20-second command running to its end, with no Entrust in it; a click on the card was not
observed, so the card's own Stop is not established either way
([measured](../../skills/claude/references/incidents.md#a-relay-stopped-without-a-signal)). When the host's own task state
says the proxy ended interrupted, cancelled or closed and the run is not over:

- Run `node "<plugin-root>/modules/adapter/agent-run.mjs" --stop [--why "<why>"] --report-file "<REPORT>"`. It is the
  explicit bridge, and the primary one. It signals the driver once, only after the process's whole command line
  proves to be the one the keeper spawned for this report, and prints the nine lines with `stopped=stop`. A driver
  spawned but not yet announced is waited for up to 10 s, so a Stop during startup is not lost; a run that is over
  is only read.
- Otherwise the keeper ends it. A run whose proxy was last seen attached or returning with `RUNNING=` and has not
  called again 180 s later is cut as a Stop would, and `RECEIPT=` reads `stopped=relay-lost`. The interrupted call
  keeps pulsing until its own 570 s return, so with normal scheduling this takes up to 570 s plus 180 s, 750 s; a
  machine that slept restarts the lease at the wake. A request waiting on a
  decision, and a run handed back to you, are never on that clock: they stay yours, as does a run nobody attached.

Read `turnStatus` and `cancellation` in the report: an acceptance is not proof the work stopped, and only the
report and the process show it. `<DIR>/cancel.json` says who asked for the cut. `<DIR>/lifecycle.jsonl` records
each call's attach, return and hand-back, and each signal that reached a `--run` with whether it tried to forward
it; an attempt is not a delivery. `kill -TERM` on the pid on the first line of `<DIR>/err.txt` (`entrust: pid=<n>
identity=… reportPath=…`) stays the recovery for a run no command can reach; its report shows only the driver's own
cancellation, and a pid read from a stale file is yours to verify. Declining a request does not stop the run.

## 8. The budget

Every agent is bounded three ways; none is set in the prompt.

| | Codex | OpenCode | Claude |
| --- | --- | --- | --- |
| silence | 15 minutes | 10 minutes; a session its server reports busy is not silent | 15 minutes without a recognized event of its stream |
| volume | 1,000 commands | 1,000 commands | 1,000 tool calls |
| wall clock | none unless `--timeout` declares one | none unless `--timeout` declares one | none unless `--timeout` declares one |

A relay the host stopped without a signal is bounded by step 7, about 750 s from the interrupt under normal scheduling, not by these.

Silence stands still while a request waits for you; on every adapter it starts again in full once the last
request is decided (OpenCode: from the decision the driver observes; a definite native response to it counts as progress). A declared wall clock stands still through the wait on OpenCode and Claude, which count only the run's
own work (OpenCode ends the wait at the decision, so the native call that follows is work); a declared Codex wall clock keeps running and declines the request still open when it cuts. A cut is
exit 3. While a tool runs in a Claude run's main conversation, Claude Code writes a progress heartbeat every 30
seconds; a tool inside a subagent writes none, and how long a healthy run stays quiet is not measured.

## 9. What still differs by adapter

- The models and efforts, and the extra header lines: the adapter's page.
- What a read agent does without asking: Codex runs any command inside its sandbox, network included; OpenCode
  reads and searches any needed path through file tools and allows Bash without prompts (`RIGHTS` does not bound
  reads or Bash); Claude runs its read-only commands and whatever the user's own settings allow.
- The requests: Codex asks for commands; a Codex file change outside its rights is declined, never offered,
  since its request carries no body to restate. OpenCode asks for permissions and questions, Claude for commands
  and other tool calls, an edit outside the agent's roots included, with the whole edit as the body. In every
  adapter an edit aimed inside `<state>` or a directory the adapter protects (the CLI's own configuration, which
  each adapter's page names) is declined at once, never offered.
- The worktree: Codex makes it under `<repo>/.claude/worktrees/` and reports the diff as a file,
  `worktreeDiffPath`; OpenCode and Claude make it under `<state>/worktrees/` and report `worktreePath`, `base`,
  the `diff` inline and the `untracked` files.
- `EXPECT:`, a pattern a successful command's output must match, exists for Codex and OpenCode.
- Egress is on by default: a Codex agent's commands reach the network unless
  `NETWORK: no`, under which a fetch fails and the agent asks you for one the task needs, and it searches the web through its provider
  only with a `WEB_SEARCH:` line; OpenCode Bash runs without prompts, including network commands, while its native
  fetch tool asks; a Claude agent has no web tools, and a shell command that reaches the network asks unless the
  user's allow rules cover it. A plan row sets neither: settle a `NETWORK: no` or a `WEB_SEARCH:` line with the
  user, and never drop one the user settled.
- The user's MCP servers: a Codex agent runs in an isolated Codex home and has none of them, and no prompt line
  opens them; a Claude agent has the user's, unless `SAFE_MODE: yes`; an OpenCode agent has its user's OpenCode
  configuration, with Entrust allowing read/list/glob/grep and Bash while other tool permissions, including MCP,
  remain under the catch-all ask. Bash is not confined to `RIGHTS`.
- Writers on one tree: under a plan, `--plan` refuses two rows whose trees overlap and `--new` a live tree over
  another row's, in every adapter, so give each writer its own directory or a worktree. Without a plan, only a
  Codex write agent refuses a directory another Codex writer holds (exit 10).

## What the user reads

Tell the user, in their own language, which external worker did what, by model family, stable id and role ("GLM W1
Critic reviewed the diff"); include its provider in parentheses after the model family only when it distinguishes
routes to the same model. Capitalise the display name, never use the model slug from the report. Keep header lines,
status lines, report fields and absolute paths out of it, and say what an agent may write, and where, in plain
words, so the user knows what they approve.
