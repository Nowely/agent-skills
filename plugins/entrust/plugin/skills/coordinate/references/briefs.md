# Briefs, checklists, and checkpoint

## Brief structure

Write non-trivial briefs to `<tmp>/brief-<role>-<n>.md` and send a short launch prompt pointing to that file.
Separate every implementation or review brief into four labeled blocks—never blend coordinator speculation
into the user's request block:

1. **Goal & verbatim decisions** — the actual user problem and source-attributed decisions (naming the target
   object each quote governs; strip `"go"` and thread-relay boilerplate).
2. **Settled contract & placement** — consumer, **default unflagged call** and expected call/perf budget,
   exact target file/placement from the approved plan (never downgraded to an optional new file), brief code
   skeleton for non-trivial logic (discriminated types + 3–4 pure helpers), exact verbatim edits when
   applicable, and explicit exclusions (including dropped legacy options after a pivot).
3. **Check-only hypotheses** — open risks or questions explicitly tagged *observe and report only*: never put
   implementation instructions in this block, and never implement defensive fallbacks, retries, or isolation
   paths without a separate approved change.
4. **Verification & return** — required checks, artifact paths to write (versioned per attempt, e.g.
   `attempt-1.diff`), and the return budget below.

## Return contract

Require every subagent to wait for all shell commands to complete and return **≤ 3–4 KB** in plain Markdown:

- **Status:** `done` | `partial` | `blocked` (never mark an early-stopped run without a full check `done`).
- **Result:** 1-sentence conclusion + concise factual bullets with exact `path:line`, SHAs, and counts.
- **Checks / Delta:** commands run with exit codes, env/parameter differences from the target scenario, and
  any permanent assertions removed or demoted.
- **Artifacts:** paths to saved full outputs/diffs under `<tmp>/` (filter/aggregate large logs before
  printing).
- **Open:** unverified gaps, risks, or blockers.

## Role checklists

### `scout`
- Inputs: raw goal, paths/sources, exact questions—no coordinator hypotheses.
- Output: verified facts, `path:line` citations, sibling conventions, and saved raw extracts under `<tmp>/`.

### `worker`
- Inputs: 4-part brief, exact verbatim replacements where needed, batched pre-review chain (`edit → diff/byte
  check → tests → save attempt-<n>.diff`). Commit/push only after review clears and when explicitly authorized.
- Rules: prefer `read`/`edit` over brittle regex/sed scripts; fix own shell/PATH mistakes silently; stop and
  report only on real target discrepancies (missing file/anchor, dirty VCS, unexpected SHA, failing test).
- Save `attempt-<n>.diff` (including new untracked files) and report both incremental and cumulative diff
  scope.

### `verifier`
- Inputs: raw user goal, settled contract, final tree path, required checks—no worker commentary.
- Run the applicable checks scoped in the brief (mark non-applicable items `N/A` with reason; never expand
  past the agreed check depth):
  1. Inventory of **tracked and untracked** changes (`git status --short` + diff against base).
  2. For executable changes, the **default unflagged call** first, asserting behavior and key invariants/counts.
  3. Required test/typecheck/lint/read-back suite.
  4. Test-coverage delta: explicitly list any permanent test or assertion deleted, trimmed, or replaced with a
     temporary mock.

### `critic`
- Inputs: raw user goal + (pre-code: proposed plan + 1–2 key interfaces) OR (post-code: full tracked +
  untracked diff + 1–2 closest sibling files). Never pass worker rationalizations.
- Read-only (read only the brief, diff, and 1–2 sibling files; run no builds or tests). If any required input
  is missing or truncated, return `partial` naming what was skipped—never `approve`. Otherwise state a clear
  verdict (`approve` | `simplify` | `reject`) and answer:
  1. **Default call:** Does the simplest unflagged call achieve the primary goal directly?
  2. **Deletability & precedent:** Does every new file, parameter, branch, or wrapper beat extending the
     closest sibling—or a direct re-export/alias when no new behavior is needed? Name what to delete.
  3. **Code craft & runtime traps:** Readable top-to-bottom in ~30s? Clean helper pipeline without parallel
     index arrays, closures hoisted after `return`, or dummy adapter calls? Inspect the body of every reused
     helper across **all** union/enum input variants (not only tested fixtures), keep response-level validation
     outside item-level `try/catch`, test every new `throw` branch with its message, and check runtime/type
     traps (`in` checks on optional fields, `undefined` keys in `isEqual`, `tsconfig` target). Flag mega-tests
     (>60–80 lines bundling unrelated invariants) and collapse repetitive matrices into parameterized cases
     (`it.each` / table-driven tests).
  4. **Integrity:** Any defensive workaround for an unverified hypothesis, hidden caveat, or lost permanent
     coverage?

## Compaction checkpoint (`<tmp>/plan.md`)

Keep one tiny file updated at stage boundaries:

```markdown
# Plan — <task>
- **Goal:** <1 sentence>
- **Decisions:** <bullet per approved decision + source>
- **Stage:** discover | plan | execute | verify | done
- **Artifacts:** <paths to attempt-N.diff, verifier/critic returns, dumps>
- **Open:** <unresolved gaps>
```
