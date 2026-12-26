# Host Driver Mechanics & OpenCode V2 Adapter Probes

- **Date:** 2026-10-09
- **Scope:** `entrust:claude`, `entrust:codex`, `entrust:opencode`, `entrust:proxy`
- **Origin:** Driver security/sandboxing audits (`2026-10-08`–`2026-10-09`), OpenCode V2 HTTP/OpenAPI migration (`2026-10-22`–`2026-10-23`), and synthetic prompt-skill attachment preflight (`2026-11-15`).

## Key Findings

### 1. Driver Isolation & Permission Guarantees (`2026-10-08`–`2026-10-09`)

- **Shared defaults:** External egress (`NETWORK`, `WEB_SEARCH`) remains enabled by default because network-disabled Codex sessions (`NETWORK: no`) fail on unresolved DNS (`curl` exit `6`) rather than raising a permission request unless escalated.
- **Claude `acceptEdits` boundary:** In scratch git checks on `claude` `2.1.295` (Haiku, `~$0.06` total across container probes), `acceptEdits` silently allows normal workspace writes (`<root>/plain.txt`) while asking—and declining without a mailbox (exit `6`)—writes to `<root>/.git/`, `<root>/.claude/`, and paths outside `<root>`.
- **Signal teardown:** Terminating a background launcher task forwards `SIGTERM` cleanly down to child drivers and commands (`exit 3`, `turnStatus: aborted`, no orphan processes in the container harness).
- **Relay prompt fragility:** Without the inline 4-step relay block pasted in the prompt, `1/6` `claude -p` relay runs emitted unrequested placeholder shell commands; `claude -p` child subagents also lack `SubagentHandback`, requiring relays to emit exact status lines as plain final output (`3/3` clean with inline instructions).
- **Codex & OpenCode permission nuances (macOS probes):**
  - OpenCode bash prefix allows (`"git diff*": allow`, `"rg *": allow`) permit shell redirections like `git diff > f1.txt`, so read-only sessions continue asking before every shell execution rather than whitelisting prefixes.
  - Rejecting an OpenCode permission with an empty reason throws `RejectedError`, halting the agent turn abruptly (`exit 13` / empty output) instead of returning tool feedback; rejecting with a corrective reason yields `CorrectedError` so the agent records the refusal and completes partial work cleanly.
  - Retained Codex inode-verified workspace auto-accept handling as defensive coverage across symlinked or differently spelled workspace roots (`approvalsAutoAccepted: 0` when `$TMPDIR` already resolves cleanly).

### 2. OpenCode V2 Migration & Prompt Skill Attachment (`2026-10-22`–`2026-11-15`)

- **V1 removal:** OpenCode `2.1.2+` removed JSON V1 endpoints (`/session`, `/permission`, `/question` serve SPA HTML 200), requiring full migration to `/api/*` V2 routes under Basic auth (fixed username `opencode`, `OPENCODE_SERVER_PASSWORD`).
- **Resolved V2 blockers:** Native session-creation `permissions` enforcement (`allow`/`deny`/`ask`), direct OpenRouter dispatch (`openrouter/z-ai/glm-5.3-flash`), keyed `form` callbacks (`GET .../form`, `POST .../form/{id}/reply`, `DELETE .../form/{id}?message=...`), and sibling permission clearing on reject (`204`) all operated as specified.
- **Scoping & paging constraints:** Child session permissions/forms appear strictly under the child's own endpoints (never parent's); `GET /api/model` defaults to server cwd unless `location[directory]` is supplied; message lists cap at `limit=200` and return newest first unless `order=asc`.
- **Skill attachment preflight (`n = 2` synthetic sessions):** Passing `{"skills": [{"id": "..."}], "resume": false}` staged the synthetic skill in the inbox with zero token execution (`openai/gpt-6.1-terra`, OpenCode `2.1.2` CLI / `2.3.0` server), while `resume: true` on `agents.build.steps=1` projected the attached skill body into context and returned the synthetic marker. This verifies attachment mechanics on that synthetic fixture only—it does not measure real skill activation or review quality.

## Limits & What Carried Over

- Container Bash sandbox (`bwrap`) could not run locally in container probes; OpenCode Desktop storage outside macOS stays unverified.
- Grounded `entrust`'s relay prompt pasting, corrective OpenCode rejection messages, private `local-server.mjs` launch, and V2 adapter implementation ([opencode parity](../plugin/skills/opencode/references/parity.md)).
