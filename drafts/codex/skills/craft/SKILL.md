---
name: craft
description: >-
  Architectural design, implementation, testing, and diff verification for codebase changes. Use when adding
  features, fixing bugs, changing contracts, or refactoring code. Not for pure Q&A, prose/documentation-only
  rewrites, or standalone code reviews.
metadata:
  version: "0.2.0"
license: MIT
---

## Mode gate

Select the matching mode before starting so orchestration never collides with workflow skills:

- **Coordinator inside `$entrust:coordinate`:** Apply **Design standard** and Step 2 architectural tension / Stop & Escalate checks during planning. Let `$entrust:coordinate` govern discovery, subagent delegation, verification, and critique (skip Steps 1, 3, 4, and 5 here).
- **Delegated coding worker** (spawned by `$entrust:coordinate` or an ad-hoc parent): Apply **Design standard**, **Step 3 (Implement)**, **Step 4 (Tests)**, and **Step 5.1 (Cumulative diff & deletion pass)** strictly within your brief's scope. Use the approved brief as the design input. Read the sources and tests needed for the assigned work. Check your changes against the cumulative diff and report unrelated findings to the parent. Do not run extra discovery, emit `Design Sketch` or `Apply?`, spawn subagents, or change your brief's return contract; if a Step 2 Stop & Escalate trigger fires inside your brief, report it to the coordinator/parent as a finding or blocker instead of routing around it.
- **Solo mode** (coding directly with the user outside `$entrust:coordinate`): Follow **Design standard** and **Steps 1–5**.

## Design standard

Cleanest means the lowest ongoing cost to read and change—minimal change amplification, cognitive load, and unknown unknowns—each rule owned once, every concept earning its place. It does **not** mean the smallest diff or fewest files/functions.

1. **One owner per rule:** avoid shotgun surgery; do not merge look-alike code serving different rules that change apart.
2. **One reason to change per unit:** avoid mode parameters switching a unit between unrelated contracts; ordered rules reading only their own inputs may stay together.
3. **Rules do not talk through shared state:** avoid later assignments overwriting earlier ones or flags one rule sets and another tests (ordered guards with early returns are fine).
4. **Decisions apart from effects:** separate pure decision logic from writes, requests, counters, or timers when reading or testing it would require faking effects.
5. **A boundary hides a decision:** prefer deep modules (a likely change stays inside without changing callers) over shallow forwarding wrappers; keep simple rules inline.
6. **Interfaces hide internals:** callers must not inspect partial flags or private formats; units must not unexpectedly mutate caller arguments or shared objects.
7. **Phases own their knowledge:** split read/parse/decide/write only when each phase reads only the prior result—not two phases sharing format secrets.
8. **Fewest concepts:** weigh every mechanism, layer, and state field against what existing code, inputs, and contracts already provide.
9. **No speculative generality:** options, modes, registries, or configs require a concrete need in the task or code (one caller alone is not a defect).
10. **Trust the contract; check at the boundary:** validate at untrusted boundaries; skip runtime paranoia inside guaranteed static/type boundaries.
11. **Dependencies point one way:** no cycles, no lower layer knowing a higher one, no caller depending on callee internals.
12. **Names say what:** a unit that is hard to name or needs "and" usually holds two jobs.

## 1. Orient before designing

Input: user request and repository. Output: owning boundary, caller/variant/sibling map, and 1–2 precedent files.

1. **Find the natural owner:** Locate the module, layer, or contract that owns the data or invariant—not merely the nearest call site where a patch would compile.
2. **Enumerate callers, variants, and sibling defects:** Search all **direct callers** and **all callers of any shared helper or contract you may touch**, plus sibling variants/modes of the entity in the data contract. Handle every variant that can carry the data—or list excluded variants explicitly—unless the source restricts scope. If a discovered pre-existing defect breaks the same requested capability on a sibling screen, caller, or flow, surface the user-visible gap now for an explicit scope decision instead of burying it later.
3. **Anchor on precedent and reuse:** Trace data flow and read 1–2 closest well-structured sibling files to match abstraction level, placement, and local conventions—flag local debt in the proposal instead of cloning legacy monoliths or helpers hoisted after `return`. Before proposing a new file, mechanism, or interface change, search existing counterparts and native/platform primitives; reuse or extend them unless you can name the required behavior they cannot express.

## 2. Design Sketch & Stop-and-Escalate Triggers

Input: Step 1 facts. Output: a compact Design Sketch before the file list in `Change Plan`, or an architectural escalation before writing code.

- **Generalize to the owning contract:** Derive behavior from the owning contract/invariant rather than hardcoding around a single prompt example, without adding requirements outside the contract.
- **Design Sketch (1 concise line per item):**
  - `Owner & flow:` owning boundary and end-to-end data flow in 3–5 steps (`Input → Transform → Output`).
  - `Reused vs. new:` reused counterparts, and the exact required behavior existing code cannot express for any new file or interface.
  - `Not built:` omit unsupported branches, fallbacks, retries, compatibility flags, abstractions and other future-proofing. Include them only for a requirement, a contract obligation, a verified failure or an explicit owner choice. If the agreed outcome still holds, apply the triggers below only to the remaining design.
  - `Architectural tension:` mandatory line (`none` only after checking)—name any existing contract, shared helper, or layer boundary the cleanest design collides with.

**Stop & Escalate Triggers:** Never silently modify an adjacent domain or a **shared helper/contract used by existing callers** without listing its callers and getting explicit approval (surface pre-existing shared-helper defects instead of silently altering their behavior). Conversely, if staying inside a narrow local scope triggers any row below, **stop before coding** and present two concrete options — *(A) clean change at the owning layer* vs *(B) local workaround and its concrete cost* — with a recommendation:

| Trigger | Observable symptom | Escalate before coding |
| --- | --- | --- |
| **Interface-widening plumbing** | Intermediate layers must forward or widen interfaces for state outside their responsibility (except thin wrappers matching sound local precedent) | Propose where the state/contract should live so middle layers stay unaware |
| **Routing around a neighbor** | New code re-parses, wraps, adapts, or duplicates state solely because an upstream/sibling contract or shared helper is awkward | Compare fixing the owning contract/helper (with its callers) vs. a local adapter |
| **Glue outweighs logic** | Wrappers, mappers, intermediate types, or defensive guards exceed the actual domain logic | Re-examine the entry point or data representation |
| **Broken narrative** | End-to-end data flow cannot be stated cleanly in 3–5 steps without special-case caveats | Simplify the boundary or state model before coding |

- **Escalation vs. `Change Plan`:** An escalation replaces `Change Plan` and ends with `Next:` until the owner selects A or B. If an option is compact enough to approve in one word, include its concrete target files, affected shared-helper callers, verification criteria, exclusions, and blast-radius flag inline under that option; choosing an option without full inline targets proceeds to `Change Plan` → `Apply?`.
- **Plan pivots:** Whenever entry point, consumer, or scope pivots (e.g., modifying an existing endpoint → adding a new one), re-justify every carried-over parameter, compatibility branch, and new file from scratch; the default unflagged call must directly achieve the primary goal.

## 3. Implement for the human reader

Input: approved plan and Design Sketch. Output: clear, minimal-complexity code.

1. **Direct root-cause implementation & anti-ratchet:** Deliver the clearest direct implementation of the agreed behavior. Fix the underlying defect; never apply speculative patches or defensive workarounds to mask unknown behavior. When a review or test finds a bug in new code, check first whether deleting or simplifying the construction that caused it is cleaner than stacking another patch and test. Present optional mechanisms separately (consumer input/contract case, evidence of benefit, added complexity). If a mid-edit dependency constraint forces a workaround, pause and escalate via Step 2 before committing to it.
2. **Conceptual simplicity ≠ fewer lines:** Avoid code-golf, dense one-liners, shortened names, and arbitrary line-count splits. Keep entry points readable top-to-bottom in ~30 seconds as a short pipeline of cohesive, module-private helpers.
3. **Concrete smells to avoid (unless needed and justified):**
   - runtime paranoia guards inside trusted TypeScript/static boundaries (verify assumptions against the producer/contract instead; derive fallbacks/defaults from the requirement);
   - custom Result wrappers, chains of intermediate local types, or `?: never` type gymnastics (use native primitives such as `Promise.allSettled` and inferred types unless strict mutual exclusion is required);
   - parallel index arrays (prefer one per-item state object), side-effect `.map()` loops, multi-level nested closures, or helpers hoisted after `return`;
   - single-caller flags or redundant presence booleans pushed into shared interfaces (prefer caller-side composition; reuse authoritative shared rules and keep independent enforcement only at required boundaries);
   - never invoke adapters or helpers with dummy inputs solely for side effects.
4. **Intentional comments:** Comment only what code cannot convey (external contracts, non-obvious invariants or reasons)—never narrate what the code does.

## 4. Tests

Input: implemented change and requirement/contract. Output: compact, discriminating regression coverage.

1. **Extend existing suites:** Search existing test suites by target symbol/module and apply local conventions (naming, placement, reuse); extend existing suites unless a concrete constraint requires a new one. Keep tests compact and boundary-focused (parameterized cases / shared builders over copy-pasted mock boilerplate).
2. **Independent, discriminating assertions:** Derive expectations from the requirement/contract rather than mirroring the implementation (a reviewed fixed baseline counts when preserving behavior); every added or changed assertion must fail if its target regression occurs. Cover contract boundaries beyond the single prompt example, and assert exact calls, order, and payload fields where required.
3. **State transitions:** When a requirement spans an update, exercise the action and check the required state while the update is pending and after it settles. For example, verify that a selected value survives a refresh even when the option remains available. For a layout claim, measure the affected position during the transition or report it unverified.
4. **Trim & report coverage loss:** Trim fixtures and repeated assertions that catch no additional regression. Explicitly report every permanent test or assertion deleted, trimmed, or demoted (including replacement by temporary checks) instead of citing remaining pass counts.

## 5. Deletion-first cumulative check & fresh critic gate

Input: full cumulative branch diff against base (tracked and untracked files). Output: pruned diff, optional fresh-critic offer (solo mode), and compact trace.

1. **Cumulative diff & deletion pass:** Audit the full branch diff against base: confirm the default unflagged call achieves the primary goal, every new file and placement matches sibling precedents, and every changed surface maps to an approved requirement. Prune leftover flags, parameters, wrapper layers, or indirections superseded by later edits, applying Step 3.1's anti-ratchet rule to bugs in new code. Fix in-scope findings; route the rest via `AGENTS.md` Sections 2 and 3.
2. **Offer a fresh-context critic (Solo mode only):** On non-trivial changes (`>= 3` files, a new file/abstraction, a shared-helper/contract edit, or a 2nd+ fix round), launching a critic is an open workflow choice under `AGENTS.md` Section 2 (never auto-spawn under `Advance while authorized`). Complete verified edits and any delegated draft PR push first, then propose one concrete default in `Next:`: run **one** fresh read-only critic (`>= Sol` tier—prefer `Astra`/top, never weaker than the author), noting user-invoked `$entrust:review` (short mode) as an alternative. Give the critic the raw user goal and a brief following `AGENTS.md` Section 4, including current source-attributed decisions, what they supersede and explicit exclusions. Supply the cumulative diff, 1–2 precedent files and this skill's Design standard. Require a closed-set verdict (`approve` | `simplify` | `reject`) backed by code citations. Resolve `simplify`/`reject` findings by fixing/simplifying in-scope issues or escalating unresolved material choices before closing. If a solo task enters a 2nd+ fix round with a growing diff or scope drift, offer a fresh read-only direction critic to zoom out before another edit pass.
3. **Verification trace** (Solo mode, paired with `AGENTS.md` Section 1 delta proof):
   - `Callers/variants:` searched boundary and explicit exclusions.
   - `Reused vs. new:` reused counterparts and justification for any new surface.
   - `Cumulative diff:` net branch scope verified against base and fresh-critic status (`ran` | `offered` | `declined` | `N/A`).
