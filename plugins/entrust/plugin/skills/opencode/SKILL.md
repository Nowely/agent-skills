---
name: opencode
description: >-
  Runs OpenCode workers: launches, continues and stops workers, answers their permission and question callbacks, and picks a model OpenCode offers. Use when the user asks
  for OpenCode, for a model outside native Codex and Claude, or for a named Claude model without a specified
  route when both native Claude and Claude CLI are unavailable and OpenCode may offer it. This includes calls or pools (“Позови DeepSeek, GLM”, “Use
  deepseek, glm in pool”, “Задействуй модели OpenCode”), even before the task is stated. A request to make a
  model the coordinator (“Прокси на GLM”) is answered with the explicit proxy command; ordinary native
  Codex/Claude delegation uses native agents.
metadata:
  version: "0.59.0"
license: MIT
---

Resolve `<skill-dir>` to this installed directory. The adapter starts a private loopback server with the
installed `opencode` CLI for each worker and stops it when that worker finishes. It uses the user's
existing OpenCode configuration and credentials; there is no server to configure. Every worker gets its
own session. Continuing a worker reuses that session under a fresh report path.
On every platform, Entrust prefers OpenCode Desktop's CLI when it is strictly newer than the CLI on PATH or no
PATH CLI is present (where it looks: [parity](references/parity.md#where-desktop-keeps-its-files)). Set
`ENTRUST_OPENCODE` to the literal value `path` to use PATH, or to an absolute executable path.

## Route named models

A request to make a model the coordinator (“Прокси на <model>”) starts nothing here: the explicit proxy skill,
`/entrust:proxy` (`$entrust:proxy` in Codex), owns that switch and its one confirmation, and it activates Claude
sessions only, since the direct proxy transport is implemented for Claude
([main proxy mode](../proxy/references/main-proxy.md)). An ordinary request such as “Позови <model>: проверь diff”
delegates one worker and follows the launch steps below.

When the user asks to call, use or include a named model outside Codex and Claude in an agent pool, route
that worker through OpenCode even when the user does not say “OpenCode” or has not stated the task yet.
For a named Claude model with no specified route, also check OpenCode when the native and Claude CLI routes
are unavailable. A named CLI or provider confines the search to that route; do not switch it silently.
Choose the route first; when task details are missing, ask for them before checking status or starting a
worker. “Позови DeepSeek, GLM” and “Use DeepSeek, GLM in pool” request one worker for each named family.
“Задействуй модели OpenCode” explicitly selects this adapter; choose its model by the ordinary rule
below. A model mentioned only for information or discussion does not request a worker. Cross-provider routing
rules live in [shared adapter routing](../../modules/adapter/README.md#provider-and-model-routing).
What an explicit request authorizes the provider to receive is the shared call page's
[before the first call](../../modules/adapter/external.md#before-the-first-call). Follow its
[relay context](../../modules/adapter/external.md#in-codex-or-opencode) even without an orchestration plan.

## Select and launch

If the user supplied a complete `provider/model` ID, skip step 1 and keep that exact ID in the plan or
prompt. The driver checks the model and requested variant on its own server before submitting input.

1. Run `node <skill-dir>/scripts/status.mjs --catalogue` once for the whole request, adding `--family <name>` for
   each named family (the user's own wording, such as `--family "GLM 5.2"`). It starts a private server for the
   current directory, as a worker's does, and lists `MODEL=` lines for the enabled catalogue models
   (`SOURCE=catalogue`): newest release first, then provider ID, then model ID in code-unit order, a model without a
   release date after the dated ones, each with the variants it advertises and the identity it carries
   (`family=`, `name=`, `upstream=`). It does not prove a model call will succeed. Plain
   `node <skill-dir>/scripts/status.mjs` lists, for display only, the entries Desktop's store marks
   `visibility: show`, in stored order, that the catalogue still offers (`SOURCE=desktop`; the whole catalogue
   without that store), each with the variant stored for it. That list is not Desktop's picker and never selects a
   model.
   Both modes read the catalogue after a bounded wait: they re-read until the plugin inventory is not empty (or its
   route is absent) and the model list, in order, has held for 1.5 s, at most 5 s after the first answer;
   `--catalogue` always reads to that cap and returns its last list. `CATALOGUE_SETTLED=no`
   (`catalogueSettled: false` in JSON) says the cap ended while the list was still changing or empty (with
   `--catalogue`, that the list had not held for 1.5 s at the cap). Both lists have unknown completeness
   (`CATALOGUE_COMPLETENESS=unknown` in text, `catalogueCompleteness` in JSON). `MODEL=none` means the list was empty.
   `DESKTOP_NOT_OFFERED=<provider/model>` lines (`models.desktopNotOffered` in JSON, plain status only) name stored
   entries the settled catalogue does not offer. Do not launch them: report each as not offered. With
   `CATALOGUE_SETTLED=no` the line carries `provisional=yes` (`models.desktopNotOfferedProvisional` is `true`): the
   entry may only be missing from an incomplete read, so run status once more before reporting it.
   `DEFAULT=` is the model the OpenCode configuration names (its last document that sets `model`), not the server's
   own fallback. `OPENCODE=missing` means no CLI could be resolved. `OPENCODE=unavailable` says why no server answered.
2. Choose `MODEL: inherit` only when the user did not name a model family: it runs `DEFAULT`, waits for that exact
   model to appear in the catalogue, does not inherit a `#variant` written in the configuration, and is refused when
   `DEFAULT` is `none`. When the user names a family such as DeepSeek or GLM, the `FAMILY=` line that step 1's
   `--family` printed for it decides, on the catalogue and never on Desktop's list: `RESULT=use` names the `MODEL=`
   to launch, by its catalogue `provider/id`, and you report that exact ID; `RESULT=ask` means ask the user, showing
   the `CANDIDATES=` IDs (`REASON=several-providers`, or `version-missing` when the requested version, such as 5.2,
   is in none of them); `RESULT=unresolved` means report the unresolved family before launching. The code matches on
   what a model is, not on how it is routed: its `family` field as lowercase tokens (an exact family line, such as
   `glm`, is the only one used while it exists, so `GLM` does not take `glm-flash`, which `GLM Flash` names; with no
   exact line, every line starting with the request's tokens, newest first across them); for a model with no
   `family`, its `name`, then the last segment of its upstream ID; a version must be a token of the name or upstream
   ID. The provider ID and the catalogue ID never decide a family. If the list says `CATALOGUE_SETTLED=no`, run the
   same `--catalogue --family` command once more; if it still says `no`, follow the outcome of that last run and
   report that the catalogue may have been incomplete, also when the answer is unresolved. For a chosen model,
   `VARIANT:` is one it advertises, picked by the effort policy below; when the user left effort unspecified and
   the model advertises none (`variants=none`), omit `VARIANT:`; when the user requires an effort the model does not
   advertise, the policy below decides instead of an omission. Never use `inherit` or another family for that
   request; preserve an explicitly requested version or exact ID. A
   continuation retains its previous model and variant. Explicit `MODEL: provider/model` overrides
   selection; preserve slashes inside the model ID.
   `VARIANT:` must be advertised by that model; `EFFORT:` is an alias for an explicit variant. A requested
   variant is not proof of the provider's effective reasoning effort. Under a coordinated plan use
   [shared effort policy](../../modules/adapter/README.md#unavailability-tiers-and-effort); otherwise the coordinator chooses low,
   medium, high or xhigh as appropriate, and max and ultra require a separate explicit user request. Existing
   authorization applies to continuations in its scope; a previous report alone is not
   proof of authorization. The runtime cannot verify authorization and reports the effective effort as unknown
   when unconfirmed.
3. For a coordinated plan, read [orchestration.md](references/orchestration.md). Resolve and pin the model
   before registering the approved plan. Use the shared [five-field schema](../../modules/adapter/five-fields.schema.json).
4. Make, run, read, continue and stop the worker as the
   [shared call page](../../modules/adapter/external.md) says; without a plan, `--new` takes
   `--adapter opencode`. The prompt carries `MODEL: <resolved provider/model>`.

   Each invocation starts a private loopback server on its first run call.

5. The proxy follows the shared page's host-specific continuation rule: in Claude Code use the `entrust:relay`
   agent; in Codex use a native subagent on Luna at `medium` effort ([models](../codex/references/models.md)).
   Reuse an existing native task through an explicit follow-up when the host supports it, and verify that the new
   turn ran the requested command. Use a fresh context for a measured stale-hand-back case. Report unavailable
   settings before launching rather than silently inheriting another model. Name it as the shared page says. An
   OpenCode worker asks through permissions and questions, which you decide: read
   [interactions.md](references/interactions.md) for the decision procedure.

## Scope and results

`RIGHTS: read <cwd>` selects the working directory and grants no file-tool writes; it does not limit which paths
the worker may read. `write <cwd>` scopes file-tool changes; reads remain unrestricted. `worktree <repo>` gives
write access to a fresh copy. Entrust allows OpenCode external-directory reads without a path prompt, while
edit/write rules still govern file-tool changes. The shell tool remains unbounded by those file rules.
Other permission requests carry the complete native request; grant one action within the approved scope or ask its owner.
Each concurrent writer gets a distinct worktree. Rights changes need their own authority.
Read-only agents may share a directory when its tooling permits it.

New sessions allow the `skill` tool; older resumed sessions keep their original permission rules and may
still ask for skill access. OpenCode can also discover skills from its own configuration and policy.

To observe an active invocation without reading its server credentials, run
`node <skill-dir>/scripts/observe.mjs --report-file <absolute-report>`; add `--messages` to request content,
and `--cursor <cursor>` to read the next page. If an oversized message is reached, the ordinary command
returns an error instead of skipping it. Repeat that page with `--messages --large`, and keep `--large` on
its continuation requests. A large message is returned as `oversized`, not inside `messages`: its
`contentCursor` reads the first part using `--messages --large --cursor <contentCursor>`, while
the page's separate `cursor` continues after the message without waiting for its content. Each content reply
has a `fragment` with a base64 `data` field, `byteOffset`, `totalBytes` and `sha256`; its `cursor` reads the
next part. Concatenate decoded bytes by offset, verify the total and SHA-256, then decode UTF-8 and parse JSON.
Those bytes encode `JSON.stringify` of the observed message object, not the server's original wire bytes.
Descriptor and fragment replies mark `partial: true` and `complete: false` because the returned page does
not contain the whole message. For live reads, `sourcePartial` is the observation's original `partial`, or null
if absent. For terminal reads, it is the run's `partial`, conservatively true if absent. These replies omit a
present tool list and mark `toolsOmitted: true`; read status or an ordinary page for that list when available.
`state: stale` means the message or page anchor changed: discard incomplete parts and read a fresh descriptor.
Programmatic `readObservation` callers pass `{large: true}` as the fourth argument to opt into descriptors.
A legacy caller instead gets `unavailable` at an oversized message, not a silently incomplete page.
Cursors identify content; they are not authorization. A live owner from an earlier version remains readable
with its original report address when the request fits 4096 bytes; an old owner cannot handle the hash-only
address needed for a longer request. An earlier live owner cannot split an oversized message, even when this
CLI is called with `--large`; after it finishes, read its existing terminal transcript if available. A legacy
offset cursor embeds the full report path: if its request exceeds the IPC bound, start again with `--large` on
the current owner or the terminal transcript to obtain a compact cursor.
Reads are non-atomic, may be incomplete, and do not renew
the worker's lease. Status is server activity, not proof of task progress; unknown or unavailable is not idle.
The live channel uses a private local Unix socket and stores no text. Processes running as the same user can
still access it. Once the run ends, message reads use the existing transcript if available; a missing transcript
or owner is unavailable. Terminal transcript reads are limited to 32 MiB; live reads still collect the observed
history in memory. Do not replace `--pending` or `--handback` with this view for permission decisions.

Read the report even when the exit is nonzero:
partial answers, native command outcomes and callback decisions remain useful evidence.
`receiptOk` establishes attribution, while independent gates establish the result.
The report's `model` is observed attribution; `requestedModel` preserves the selection even after Stop.
`outputTruncated` in report tools, shell commands and live tool summaries is OpenCode's boolean truncation
metadata, or null when unknown; live running tools show the current snapshot. EXPECT succeeds on a proven
match from a successful command. Truncated or unknown output cannot prove a match or mismatch; if no command
proves a match and any is unknown, exit 5 reports unknown. OpenCode's exact `(no output)` may represent empty
output or that literal text, so EXPECT is decisive only when both candidates give the same result. Other
untruncated output is checked as OpenCode returned it, not as raw stdout bytes.
Scope declarations do not configure a sandbox.

Where the host delivers Stop on the proxy to its command as a signal, the driver aborts its own sessions, records
cancellation and stops its server. A waiting hand-back leaves no proxy in flight: start one to regain Stop. A proxy
the host interrupted without a signal (one measured Codex host did not signal its command) leaves its driver to the keeper, which cuts it when the proxy does not
call again, and to `--stop --report-file <report>`, which you run once the proxy's task ends interrupted; both are in
the shared page's [Stop an agent](../../modules/adapter/external.md#7-stop-an-agent), and a hand-made signal on
the driver's pid is the recovery for what neither reaches. Verify the external outcome;
a missing report or uncertain cancellation is unknown, never success.

The local server's owner closes its own child when the driver's private channel disconnects. `serverCleanup`
reports whether the server and owner processes exited; it does not prove the listener closed or detached
descendants stopped. A crash of the owner itself is outside this guarantee.

Read [parity.md](references/parity.md) before relying on active clarification, schema delivery,
attachments, tool selection or billing. API presence alone is not evidence of working execution.
The adapter speaks OpenCode's V2 API: the V1 path it ran until 2026-10-21, and the pilot that first
measured V2, are in the repository's research.
