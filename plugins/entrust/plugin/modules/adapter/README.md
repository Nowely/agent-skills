# Shared adapter runtime and model routing

Single source of truth for cross-host model routing, external adapter selection, effort and fallback policy, and per-invocation skills. `<plugin-root>` is the physical installed `entrust` plugin root (`PLUGIN_ROOT="$(cd -P -- "<skill-dir>/../.." && pwd -P)"` from any skill, resolving symlinked skill directories before walking up).

Contents: [Module layout](#module-layout) · [Provider and model routing](#provider-and-model-routing) · [Unavailability, tiers, and effort](#unavailability-tiers-and-effort) · [Skills per invocation](#skills-per-invocation)

## Module layout

| File | Responsibility |
| --- | --- |
| `adapters.mjs` | Discovers installed adapters from `skills/<id>/adapter.json`. |
| `adapter-status.mjs` | Runs read-only status probes across adapters (`--skip <host-adapter>`). |
| `agent-run.mjs` | Shared external launcher (`--plan`, `--new`, `--run`, `--watch`, `--status`, `--pending`, `--decide`, `--stop`, `--handback`). |
| `drivers.mjs` | Shared driver primitives (`EXIT`, `RIGHTS`, model/rights plan checks, write-root guards, `standingRules`, git worktrees). |
| `mailbox.mjs` | Shared approval mailbox protocol and 30-minute expiry clock. |
| `json-schema.mjs` | Local JSON Schema subset validator for structured returns and proxy replies. |
| `five-fields.schema.json` | Strict five-field return schema (`status`, `result`, `evidence`, `artifacts`, `open`) with size caps. |
| `external.md` | Full external-agent lifecycle protocol (prompts, `--plan`, `--new`, relay `--run`, `--handback`, `--decide`, `RESUME`, `--stop`, budgets). |

## Provider and model routing

- **Host-native first:** Run models the active host supports natively through the host's own delegation. Native delegation needs no external adapter merely because a model shares the same vendor.
- **External providers are opt-in only:** A provider, model, or route other than the host's own appears only when the user names it, in the conversation or in user/project instructions (`CLAUDE.md`, `AGENTS.md`). Never propose another provider unprompted, a cross-family second opinion included. A model mentioned only for information or discussion requests no worker.
- **Main-session proxy handoff:** A request to make a model the main coordinator ("Прокси на `<model>`") starts no worker here: answer it with `/entrust:proxy <model>` (`$entrust:proxy <model>` in Codex), whose one final confirmation is the only consent ([main proxy mode](../../skills/proxy/references/main-proxy.md); direct proxy transport supports Claude models only).
- **Discovering non-native routes:** For any named model the host does not run natively, run `node "<plugin-root>/modules/adapter/adapter-status.mjs" --skip <the adapter of the host's own provider>` and route each named model through the adapter that lists it:
  - Codex models (`astra`, `sol`, `terra`, `luna`, or Codex slugs) → [codex](../../skills/codex/SKILL.md).
  - Claude models (`fable`, `opus`, `sonnet`, `haiku`, or `claude-*`) → native on Claude Code; otherwise [claude](../../skills/claude/SKILL.md). When the user names a Claude model without specifying a route, CLI, or provider and both native Claude and Claude CLI are unavailable, check [opencode](../../skills/opencode/SKILL.md) before reporting failure.
  - Models outside native Codex and Claude → [opencode](../../skills/opencode/SKILL.md), where "lists it" means `status.mjs --catalogue --family <name>` (run only when OpenCode is a candidate route; Desktop's stored list is display only).
- **Preserve explicit route constraints:** A request naming a specific CLI or provider confines routing to that route; never switch providers or model versions silently.
- **Availability is launch-validated:** A model an adapter's status lists is a recent reference, not proof that a call will succeed; an absent or unsupported source stays `unknown` or `unsupported`. The adapter's launch validates the exact model and variant before starting; a refusal stops the launch and requires a decision rather than silent substitution.
- **External call procedure:** Once an external adapter is selected, load that adapter's `SKILL.md` and follow `external.md` in this module (`<plugin-root>/modules/adapter/external.md`).

## Unavailability, tiers, and effort

- **Tier maps:** Host model tiers (`top`, `strong`, `cheap`, `bulk`, plus the non-tier `relay` row) live once on the host adapter tables ([Claude Code](../../skills/claude/references/models.md), [Codex](../../skills/codex/references/models.md)). Each workflow skill maps its roles to those tiers; explicit user choices of model, effort, route, exclusions, or team size take precedence for their stated scope.
- **No silent substitution:** A tier does not select a replacement model or authorize a fallback. An unavailable requested model or unsupported effort goes to the user with the available alternatives and waits for approval unless an approved fallback already covers them.
- **Explicit effort and inheritance:** Set explicit `EFFORT:` (or the adapter's variant header) on every external launch and continuation where the selected model supports effort or variants — defaulting to the coordinator's effort unless the active workflow or user specifies another effort, never leaving it to the external CLI's config default. Exception: when the user left effort unspecified and the selected model advertises no variants (for example OpenCode `variants=none`), omit `EFFORT:`/`VARIANT:`; when the user requires a specific effort the model does not advertise, do not omit it — ask the user before launch per the unavailability rule above. Trust inheritance only when the active runtime confirms it and the approved plan covers that exact allocation; otherwise treat it as `unknown` and propose a concrete effort for decision before launch. Where a host cannot pass effort on a native call, show the session's effort as the upper bound and report `unknown` at launch checks.
- **High-cost effort bounds:** Selecting `max` or `ultra` requires explicit user authorization (including when inherited unless existing authorization covers it). Existing authorization covers continuations within its scope; a previous report alone is not proof of authorization.
- **Host vs adapter authority:** Take host identity, native model and effort choices, delegation features, and read-only usage windows from the active runtime; do not serialize them into a status-script input or infer them from another CLI, and keep any missing fact as `unknown`. Each adapter owns its provider's model lookup, launch parameters, and runtime metadata. A transport relay keeps the `relay` row of its host's `models.md` (`entrust:relay` on Haiku in Claude Code; native Luna at `medium` effort in Codex).

## Skills per invocation

Workers use the skills their runtime makes available by default, subject to the adapter's documented limits. If the user asks for an invocation without skills, put “Do not use skills in this invocation” in that worker's brief. For a task-wide request, include it in every affected launch and continuation without asking again; for a single invocation, do not carry it to another. An invocation with no such instruction uses the ordinary settings. The coordinator carries the user's scope in the conversation; no skills mode is stored.

This is an instruction, not removal from the runtime's catalogue or a file-access restriction. A resumed thread may still contain skills read earlier. If the user needs a history without them, start a new context without inherited history: omit `RESUME:` for an external worker, and select the host's no-history fork for a native worker when available ([Codex](../../skills/codex/references/models.md#native-history)). If the host cannot provide it, report the limitation. Claude's `SAFE_MODE` also suppresses other configuration and approvals, so choose it only when that broader mode is explicitly requested.
