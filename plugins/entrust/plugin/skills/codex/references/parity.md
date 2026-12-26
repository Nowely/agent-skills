# Parity with native subagents

Measured 2026-08-30/31 on this repo (driver 0.1.0–0.4.0); the memory and overhead figures are the oldest
numbers here and were not re-measured for the 0.153.4 pin. Treat them as an order of magnitude, and
re-check them on your own machine before sizing a fan-out against them.

## Contents

- [Capability table](#capability-table)
- [Qualifications](#qualifications): [Read and isolated write](#read-and-isolated-write),
  [Isolation, MCP, and search](#isolation-mcp-and-search), [Effort](#effort),
  [Attachments and pasted images](#attachments-and-pasted-images),
  [Watching a turn, and answer shape](#watching-a-turn-and-answer-shape)
- [Fan-out and reporting](#fan-out-and-reporting)
- [Browser-mode sandbox](#browser-mode-sandbox)
- [Pasted-media handling](#pasted-media-handling)

## Capability table

The driver's `--help` is canonical for flags, with the formats in [environment-and-internals.md](environment-and-internals.md); each cell here gives only the routing choice
and one qualification.

| Native capability | Codex equivalent | Parity |
| --- | --- | --- |
| `Explore` (read-only) | `--cwd <repo>` | reads and runs node tests with constraints; see `--help` |
| agent with `isolation: "worktree"` | `--worktree <repo>` | writes in a tree of its own, not the live one; see `--help` and [Worktree ledger and destination](environment-and-internals.md#worktree-ledger-and-destination) |
| the same, committing | none | an agent's sandbox ends at its own tree; the work returns as a diff ([Git-directory grant](environment-and-internals.md#git-directory-grant)) |
| one-call wrapped subagent | one Agent call, foreground for the one agent the coordinator waits for and background for those that run side by side, a Haiku wrapper around one launcher run, the prompt through `--new` and the report at `--report-file` | the wrapper is the agent's lifetime, its card is the agent's on the agent map, and the file is the delivery; see `--help` |
| fan-out of many agents | concurrent driver invocations | memory-bound rather than throttled; see [Fan-out and reporting](#fan-out-and-reporting) |
| stopping a running agent | `SIGTERM` to the announced pid, or stopping its task | the turn is interrupted and the report it earned is still written; see `--help` |
| continuing an agent's context | `--resume <threadId\|last>` | rights are declared again per call; see `--help` |
| a subagent's MCP tools | none | a Codex agent runs in an isolated Codex home, without the caller's MCP servers or plugin runtime; enabled skill paths come from a separate caller-home probe, which cannot see caller-process extra roots; `--host-home` brings the host configuration, on the driver's own command line only, which the one call does not reach |
| web search | `--web-search <mode>` | the provider's own tool is off unless requested; the shell reaches the network either way; see `--help` |
| a local image or audio file | `--attach <file>` | repeatable and command-line only; see `--help` |
| an image the user pasted | `scripts/attach-pasted.mjs` | decodes transcript images before delegation; see `--help` |
| a schema-validated return | `--output-schema <file>` | spends one corrective turn before exit 13; see `--help` |
| a short return plus transcript | `--brief` | full generated text remains at `answerPath`; see `--help` |
| a review pass | [adversarial-review.md](adversarial-review.md) plus [`review-output.schema.json`](../schemas/review-output.schema.json) | one prompt agent under a strict schema, grounded ship/no-ship |
| a permission prompt | a command request waits for the coordinator's decision — every agent has a mailbox — and an accepted one runs as the user with no sandbox; a file change inside the agent's writable roots is accepted by the driver itself; everything else, a file change outside them among it, is declined and recorded; exit 6 only when a request was declined or expired unanswered | inspect `escalations` and the answer before judging completeness; a denied command need not have requested approval |

Settle rights through [SKILL.md's rights rules](../SKILL.md#rights).

## Qualifications

### Read and isolated write

A read agent matches native reading, grep, git, node, lint, and node-environment vitest when vitest uses
`--configLoader runner`. Browser-mode vitest cannot run because Chromium needs the override
[Browser-mode sandbox](#browser-mode-sandbox) puts at the tree root, and a composite-project
`tsc --noEmit` fails when it writes `tsbuildinfo`: both are writes outside `$TMPDIR`.

`--worktree` starts a new thread's tree at repository HEAD, not the live tree, and a resumed one at its
recorded base: commit relevant WIP first, since a stash does not reach either, or use
`--level write --cwd <repo>` after settling that blast radius with the user. Dependencies and ignored
files are absent; a check that needs them fails unless they are installed in the agent's tree.
Browser tests need the serial Chromium override in
[Browser-mode sandbox](#browser-mode-sandbox) and no file parallelism. Egress is not what makes an install
work: the caches live under `$HOME`, which no level grants, so `npm install --cache "$PWD/.npm-cache"`
keeps its cache in the tree, while `pnpm install --frozen-lockfile` works against a warm store.

An agent cannot commit under the grant a `RIGHTS:` line makes, so `worktreeCommitsRef` carries commits only
where a `WRITABLE: <repo>/.git` grant let it; a completed agent retains them even when the tree is
otherwise clean. `WRITABLE: <repo>/.git` re-grants the common dir a commit needs and is a widening to
settle first ([Git-directory grant](environment-and-internals.md#git-directory-grant)).

### Isolation, MCP, and search

Isolation is described in [environment-and-internals.md](environment-and-internals.md#the-isolated-home);
what matters for parity is that the private home carries none of the caller's MCP servers, and that
`--host-home` restores the whole host configuration, its servers and its nondeterminism together.

An agent reaches the network at both levels, which is what a native subagent has, and no host list narrows
it; `NETWORK: no` is the whole of the opposite, and the applied sandbox is asserted either way. Nothing
about files moves with it — a read agent still writes only `$TMPDIR` — and whatever an agent can read it
can send.

Supplying a model or effort triggers `model/list` validation before the thread starts. The driver also
reads `account/rateLimits/read` once: an exhausted primary window is refused, while an unavailable
snapshot is reported on stderr and does not block the agent.

Web search is disabled unless a mode is requested. A managed device may allow only some modes and narrow a
requested one, which no response field reports; where such a policy exists the driver says so on stderr.

### Effort

Role and tier effort defaults live in [models.md](models.md) (overridden by the active workflow's `## Agents` table or [shared adapter policy](../../../modules/adapter/README.md#unavailability-tiers-and-effort)). Codex also accepts `max` and `ultra` for the hardest problems; delegating to its own subagent threads is the model's choice at any effort (measured on 0.153.4).

### Attachments and pasted images

`--attach` emits protocol `localImage` or `localAudio` items before the prompt and validates every file
before starting a turn. It is unavailable in prompt files because an injected field could upload an
unapproved file. Flags are canonical in `--help`, formats and limits in [environment-and-internals.md](environment-and-internals.md); ordering details are in
[environment-and-internals.md](environment-and-internals.md).

Claude Code retains pasted images only inside its transcript. `attach-pasted.mjs` decodes them before it
calls the driver and preserves turn order; selection, age limits, storage, and downscaling are in
[Pasted-media handling](#pasted-media-handling).

### Watching a turn, and answer shape

There is no progress stream: `threadId` reaches stderr as soon as the thread exists and the rollout under
`~/.codex/sessions` is the full live transcript to tail. The latest `turn/diff/updated` payload is
retained at `turnDiffPath`.

`--output-schema` constrains generation and then validates independently. Every object in the schema
must set `additionalProperties: false` and list all properties in `required`; express optionality with a
nullable type.

`--brief` both asks the model for a short answer and caps the inline copy. The full text the model
actually generated is normally at `answerPath`, but text it never generated cannot be recovered; a null
path is explained in [environment-and-internals.md](environment-and-internals.md).

## Fan-out and reporting

Each delegation has its own app-server and, under `--host-home`, its own MCP-server load.
Measured median memory was about 181 MB per isolated agent (four processes) and 471 MB with `--host-home`
(seven); turn overhead was 7–12 seconds and dominated by provider round-trips. Exceeding the machine budget ends runs with
SIGTERM rather than degrading gracefully. Count every in-flight delegation, drain waves, and give each
concurrent writer its own cwd; read agents take no lock and may share one.

From the main conversation an agent is the `proxy` wrapper, an Agent call — foreground for the one
agent the coordinator waits for, background for those that run side by side — whose own foreground Bash call
runs the driver through the launcher; the wrapper has one card on the agent map, no call cap, and a background
one notifies on completion (measured 2026-09-12 and 2026-09-17).

| Launch shape | Notification behaviour | Use when |
| --- | --- | --- |
| one wrapper Agent call per agent | each reports as its wrapper ends | normal fan-out |
| Workflow agents | each reports by phase | verification and synthesis are staged |
| one shell that ends in `wait` | reports after the slowest child | the next step requires all results |

Do not background a wrapper script that forks driver calls with `&` and exits: the harness tracks its
parent, the children are reparented, and no result returns. The driver finds `codex` through PATH and
standard install locations, so a non-login shell needs no PATH export.

## Browser-mode sandbox

Chromium dies under the seatbelt sandbox with `MachPortRendezvousServer: Permission denied`: the profile is
`deny default` and never grants `mach-register`, so `bootstrap_check_in()` fails in the browser process.
`--single-process` never constructs that server. With the override below the full suite ran green inside
the sandbox — 121 files, 2518 passed, identical to an unsandboxed reference run, serial and ~1.6× slower
(measured once on another repository, before driver 0.4.0 and codex 0.150.1; the shape of the fix is what
carries over, not the numbers — re-measure on yours).

Write this **untracked** file at the worktree root, so the repo's own config is untouched. Note that a
completed `--worktree` turn now archives every untracked file into `worktreeUntrackedPath`, so this
config rides into the harvest: drop it before applying the archive anywhere.

```ts
// <worktree>/vite.codex.config.ts
import {playwright} from '@vitest/browser-playwright'
import baseConfig from './vite.config'
const config = baseConfig as any
for (const project of config.test.projects) {
	if (project.test?.browser) {
		project.test.browser.provider = playwright({launchOptions: {args: ['--single-process']}})
	}
}
export default config
```

Then run with `--no-file-parallelism`, which is mandatory. Egress is there by default and is not
sufficient for `pnpm install`: the store under `$HOME` is not writable at write level and the driver
refuses to grant `$HOME`, so a COLD store fails even with egress — the run below assumes a warm one.

```
pnpm install --frozen-lockfile && pnpm -w exec vitest run --config vite.codex.config.ts --no-file-parallelism
```

`--single-process` is not a supported Chromium configuration: the renderer shares the browser process's
thread, and it supports exactly ONE BrowserContext — a second context, a popup or a real second tab kills
the browser rather than failing a test. That is a Chromium limit, reproduced identically outside the
sandbox, which is why `--no-file-parallelism` is mandatory and the whole run is serial (~1.6× slower).
The network is needed twice over — for `pnpm install`, and because vitest's Vite server binds loopback
TCP, which is `EPERM` without the network grant at either level (measured 2026-09-10 on 0.153.4) — so
`NETWORK: no` ends a browser run before it starts. The override casts the imported config to `any` and mutates
`test.projects[].test.browser`. If the repo's `vite.config.ts` is refactored into a FUNCTION, `config.test`
is undefined and the config load throws a `TypeError` — vitest never starts, which is loud. The silent
path is the `project.test?.browser` guard: reshape `test.projects` and the loop quietly becomes a no-op,
the flag stops applying, and the run reverts to the Mach-port crash.

## Pasted-media handling

Selection flags, the `--list` window and the reach-back guard are in
`node "${CLAUDE_SKILL_DIR}/scripts/attach-pasted.mjs" --help`.
Everything after a bare `--` is the driver's; that `--` is what ends attach-pasted's own flags. If the
latest human turn carries no image it refuses with exit 2 and names `--list` rather than reaching back.

There is deliberately **no offset selector** (`back:2`, `--turns N`): machine records — task
notifications, the skill loader's own injections, tool results — share the `user` type and interleave
with yours, and a message queued while you compose the call shifts the count. An offset therefore
selects a *different* image with no error. Copy a uuid from `--list`, which a human can check at a
glance. Record uuids are also **not** stable across sessions: a resumed session copies earlier turns
into its own file with fresh ids, which is what the reach-back guard (`--pasted-allow-old`) is for.

Each image is validated before anything is written (media type against the record, magic bytes against
the media type, and the count and size limits `--help` states), lands in a
per-run directory under the state dir's `pasted/` (the file keeps the source type's extension), mode 0600
in a 0700 directory, and is removed when the run ends. The stderr receipt names
each image — turn, timestamp, the turn's text, index, stored dimensions, size, sha256, path — and says
out loud that it goes to the model provider.

The destination is deliberately not `$TMPDIR`: that is the read level's one writable root, so the very
agent being shown the images could edit them. Two facts before asking for pixel coordinates: Claude Code
**downscales** a paste to at most ~2000 px before storing it (its own meta records say "Multiply
coordinates by 1.73 to map to the original"), so the receipt's `WxH` is the space the agent answers in;
and the images carry no names, so a prompt that says "the first screenshot" must number them itself —
the driver adds no sentence of its own to a prompt you wrote.
