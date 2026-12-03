# OpenCode workers in a plan

Keep the orchestration workflow in [orchestrate](../../orchestrate/SKILL.md). Load this adapter only
for an external OpenCode worker. The host proxy relays each `--run`; use its explicit follow-up mechanism
when it can continue the native task, and use a fresh context only as the shared procedure requires.
The external model does the task. Count each active proxy against host capacity and each external
session against router limits. Use the smallest approved pool.

Record the proxies' model alongside the external worker's model, session and report.
The plan's model column names the external worker; it must not be replaced with the proxy's Luna.
An interrupted proxy is the coordinator's cleanup duty: `--stop` the run bound to that report (the shared page's
[Stop an agent](../../orchestrate/references/external.md#7-stop-an-agent)) and verify its external outcome before
another invocation.

The common launcher accepts an extended plan alongside existing five-column Codex/Claude plans:

```text
id | adapter | model | role | writes | tokens
W1 | opencode | <provider/model from status> | worker | worktree | unknown
R1 | opencode | <second provider/model from status> | verifier | nothing | unknown
```

Register with `node "<orchestrate>/scripts/agent-run.mjs" --plan --run-dir <run>`, `<orchestrate>` the
orchestrate skill installed beside this one. Every OpenCode row
uses a concrete model ID, never `inherit` or a display name. Its prompt carries the same `MODEL:` or none,
which runs on the row's; `inherit` or another model is refused.
Model selection and launch-time validation follow [Select and launch](../SKILL.md#select-and-launch).
The worker validates the pinned ID independently of the discovery snapshot.
A named family is resolved on the catalogue (`status.mjs --catalogue`), never on Desktop's list: one provider offering
it gives its newest model, several providers or a missing requested version are asked about. A model status lists only
as `DESKTOP_NOT_OFFERED` is not in the catalogue and cannot be pinned.
If the family is absent from the catalogue, report the gap and ask for an exact
`provider/model`; do not substitute another listed model silently.
The saved backend and plan model follow the detached keeper; mutable defaults cannot reroute it.
Amend the approved plan before adding a worker or changing its model or write scope.

Every invocation has `<run>/<id>/report.json`; a continuation has `<run>/<id>-2/report.json`, then
`-3`, and waits until its predecessor ended. One session can have several invocations, each with a
new report. Each concurrent worker has a different session and starts its own private loopback
server. A server is not a concurrency slot.

Return [five fields](../../orchestrate/schemas/five-fields.schema.json) through `OUTPUT_SCHEMA:`. The
driver validates them locally and allows one corrective turn. Give a fresh verifier what the orchestrate page's
[Verification](../../orchestrate/SKILL.md#verification) says. Attribute model, tool failures, callback decisions and unknown outcomes separately.
The advisor does not judge work it advised on.

For a bulk batch, pilot the selected model and check quality/usage before widening the pool. A
provider's model name establishes no tier, cost or throughput. The existing swarm launcher accepts
`--adapter opencode`, defaults to concurrency two and requires a pinned provider/model in its brief.
Without that flag it keeps its original Codex backend. Batch approval and pilot rules still apply.
