# OpenCode V2 Model Catalogue Readiness Probes

- **Date:** 2026-12-03
- **Scope:** `entrust:opencode`, [`ISSUES.md` (`E141`)](../ISSUES.md)
- **Origin:** Pin-tag source inspection (`v2.1.2`, `v2.4.3`, `sst/opencode`) and live HTTP polling (`100 ms` intervals over `6 s`) across cold/warm/plugin-delayed runs of released Linux x64 `@opencode/cli` binaries (`2.1.2`, `2.4.3`, `2.4.4`), independently replicated by a second reader.

## Key Findings

### 1. No Final-Catalogue Signal Exists

Across every candidate route and SSE event in V2:
- `GET /api/model` (`2.1.2` only) waited up to `5 s` for plugins (returning `503` if a `7 s` plugin timed out); **`2.4.3` and `2.4.4` removed `awaitPlugins` completely** and explicitly warn in OpenAPI that snapshots precede initial plugin settlement.
- `GET /api/info`, `POST /api/plugin/await-activation` (404), `GET /api/plugin` (`[]` until first activation; models appeared both before and `~145 ms` after inventory populated), `models-dev.refreshed` (silent on cache hit), and volatile SSE events (`plugin.updated`, `model.updated`) provide **no guarantee** that delayed plugins or late transforms have finished.
- `catalogueCompleteness` must remain **`unknown`** when no signal exists (`opencode/SKILL.md`, `E141`).

### 2. Observed Cold Settlement Timings (from First `/api/model` Answer)

In `12` isolated empty-home runs (`10–11` free built-in models, excluding private user provider credentials):

| CLI Version | First Answer (after spawn) | First Models Present | Last Catalogue Change | Notes |
| --- | --- | --- | --- | --- |
| `2.1.2` (`4` runs) | `785–879 ms` | Immediate (`10` models) | **`222–904 ms`** | Cold `models.dev` refresh swapped `5/10` free models |
| `2.4.3` (`7` runs) | `391–683 ms` (`1570 ms` once) | `596–738 ms` after 1st answer | **`604–919 ms`** | First response returns empty `0` models (`MODEL=none` without wait) |
| `2.4.4` (`1` run) | `454 ms` | `376 ms` after 1st answer | **`376 ms`** | `GET /api/model/default` likewise returns `null` for `~0.3–0.6 s` |

- **Delayed/late plugins:** A `3 s` `setup()` plugin blocked `2.1.2` for `3.3–3.6 s`, whereas `2.4.3` answered empty immediately (`39–104 ms`) and exposed the plugin's changes at **`4.1–5.0 s`**; post-`setup` late transforms (`+3 s`) added model variants at `3.7–3.8 s` with no `plugin.updated` event.

## Resulting Protocol & Design

1. **Bounded stability polling (`status.mjs`, `client.mjs`):** Poll after first `/api/model` response until plugin inventory is non-empty and model snapshot stabilizes unchanged for **`1.5 s`**, hard-capped at **`5 s`** (`0.58 s` safety margin above `0.92 s` cold tail; flags `CATALOGUE_SETTLED=no` / `catalogueSettled: false` if hit).
2. **Server-canonical resolution ([ADR-0013](../decisions/0013-resolve-opencode-model-families-from-catalogue-newest-first.md)):** Never infer availability from Desktop GUI SQLite stores; sort server family candidates newest release first and disclose partial snapshots transparently when capped (`E141`).
