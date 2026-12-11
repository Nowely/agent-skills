---
name: craft
description: >-
  Architectural design, implementation, testing, and diff self-review for codebase changes. Use when adding
  features, fixing bugs, changing contracts, or refactoring code. Not for pure Q&A, read-only explanations,
  prose/documentation-only rewrites, or standalone code reviews.
metadata:
  version: "0.1.0"
license: MIT
---

Optimize for **minimum system complexity after the change**, not minimum lines in the current diff. A small local patch that routes around a broken boundary, duplicates truth, or drags state through intermediate layers is technical debt—escalate the architectural boundary instead of silently coding around it.

## 1. Orient before designing

Input: user request and repository. Output: owning boundary, caller/variant map, and 1–2 precedent files.

1. **Find the natural owner:** Locate the module, layer, or contract that owns the data or invariant—not merely the nearest call site where a patch would compile.
2. **Enumerate callers and variants:** Identify the required behavior and its source. Check sibling variants/modes of the same entity in the data contract and handle every variant that can carry the data—or list excluded variants explicitly in the plan—unless the source restricts scope. Before claiming a capability already works or finalizing a `Change Plan`, search for every caller, screen, and consumer of the affected API, data, or component within the feature boundary; never extrapolate from one path or prompt example to its siblings.
3. **Anchor on precedent and reuse:** Trace data flow and read 1–2 closest well-structured sibling files to match the repository's abstraction level, placement, and conventions—follow sound precedent, or flag local debt in the proposal instead of cloning legacy monoliths or deeply nested helpers hoisted after `return`. Before proposing a new file, mechanism, or interface change, check existing counterparts and standard/native primitives; reuse or extend them unless you can name the required behavior they cannot express.

## 2. Design Sketch & Stop-and-Escalate Triggers

Input: Step 1 facts. Output: a compact Design Sketch placed before the file list in `Change Plan`, or an architectural escalation before writing code.

Write a short **Design Sketch** (10 lines max):
- **Owner & flow:** the owning boundary and end-to-end data flow in 3–5 steps (`Input → Transform → Output`).
- **Reused vs. new:** existing helpers/primitives reused, plus the exact required behavior existing code cannot express for any new file or interface.
- **`Not built`:** inferred or unrequested mechanisms (fallbacks, retries, compatibility flags, future-proofing, extra options) excluded unless backed by a requirement or a verified failure.
- **`Architectural tension`:** mandatory line (write `none` only after checking). Name any existing contract, shared helper, or layer boundary that the cleanest implementation collides with.

**Stop & Escalate Triggers (override narrow-scope compliance):** Never silently modify an unrelated shared contract or adjacent domain, **but** if staying inside a narrow local scope triggers any row below, stop before coding and present two options — *(A) clean change at the owning layer* vs *(B) local workaround and its concrete cost* — with a recommendation:

| Trigger | Observable symptom | Escalate before coding |
| --- | --- | --- |
| **Pass-through plumbing** | An argument, flag, or context travels through `>= 2` intermediate layers that do not use it | Propose where this data/contract should live so middle layers stay unaware of it |
| **Routing around a neighbor** | New code re-parses, wraps, adapts, or duplicates state solely because an upstream/sibling interface is awkward | Compare fixing the upstream contract vs. keeping a local adapter |
| **Glue outweighs logic** | Wrappers, mappers, intermediate types, or defensive guards exceed the actual domain logic | Re-examine the entry point or data representation |
| **Unbacked requirement** | A branch, fallback, retry, compatibility flag, or abstraction has no direct trace to the request, contract, or a verified failure | Move to `Not built` unless the owner explicitly selects it |
| **Broken narrative** | The end-to-end data flow cannot be stated cleanly in 3–5 steps without special-case caveats | Escalate which boundary or state model needs simplification first |

**Granular justifiability test:** Inspect every independently omittable surface, file, hunk, parameter, or setup step: *"Which approved requirement, integration, or verification fails without it?"* Treat the rest as optional or out of scope—never bundle optional hardening or preferences into required steps. Whenever a plan pivots entry point, consumer, or scope (e.g., modifying an existing endpoint → adding a new one), re-justify every carried-over parameter, compatibility branch, and new file from scratch; the default unflagged call must directly achieve the primary goal. When asked why an item is included, state first whether it is required for the goal.

## 3. Implement for the human reader

Input: approved plan and Design Sketch. Output: clear, minimal-complexity code.

1. **Direct first implementation & root cause:** Deliver the clearest direct implementation of the agreed behavior and constraints. Fix the underlying defect; never apply speculative patches or defensive workarounds to mask unknown behavior. Present optional mechanisms separately (naming the consumer input or contract case, evidence of expected benefit, and added complexity) and include them only when approved. If a dependency forces a workaround, call out the constraint and the change that would remove it before committing to that design.
2. **Conceptual simplicity ≠ fewer lines:** Never use dense one-liners, shortened names, or minified formatting as substitutes for simplicity. Split new or changed logic by responsibility, lifecycle, or reason to change—never by arbitrary line count. Keep entry points readable top-to-bottom in ~30 seconds as a short pipeline of pure, module-private helpers; prefer one per-item state object over parallel index arrays, and avoid side-effect `.map()` loops or multi-level nested closures.
3. **Trust contracts, skip type gymnastics:** Model types and state for a human reader, not a proof assistant. Trust surrounding TypeScript/language contracts instead of scattering runtime paranoia guards, prefer native primitives (e.g., `Promise.allSettled`, inferred types) over custom Result wrappers or chains of intermediate local types, and trade clever type gymnastics (like `?: never`) for readability unless strict mutual exclusion is required. Verify input assumptions against the producer or contract; derive fallbacks and defaults from the requirement.
4. **Minimal interface surface:** Prefer caller-side composition over pushing single-caller flags or redundant presence booleans (when data already governs behavior) into shared interfaces. Reuse authoritative shared rules, keeping independent enforcement only at required boundaries. Never invoke adapters or helpers with dummy inputs solely for side effects.
5. **Intentional comments:** Comment only what code cannot convey (external contracts, non-obvious invariants or reasons)—never narrate what the code does.
6. **Scope vs. sibling defects:** Never silently refactor, reformat, or fix truly unrelated pre-existing issues; flag them and non-blocking ideas in the closing summary. **Pre-existing does not mean unrelated:** if a discovered defect breaks the same requested capability on a sibling screen, caller, or flow, do not bury it as a footnote—surface the user-visible gap and ask for an explicit scope decision before reporting ready.

## 4. Tests

Input: implemented change and requirement/contract. Output: compact, discriminating regression coverage.

1. **Extend existing suites:** Search for existing test suites by target symbol/module and apply local conventions (naming, placement, reuse); extend existing suites unless a concrete constraint requires a new one. Keep tests compact and boundary-focused (parameterized cases / shared builders over copy-pasted mock boilerplate).
2. **Independent & non-example assertions:** Derive expectations independently of the implementation (a reviewed fixed baseline counts when preserving behavior); every added or changed assertion must fail if its target regression occurs. Include at least one boundary or non-prompt input case so fixes are not hardcoded around the prompt's example. Assert exact calls, order, and payload fields where the requirement depends on them.
3. **Trim & report coverage changes:** Before handoff, trim fixtures and repeated expectations that catch no additional regression. When deleting, trimming, or demoting permanent tests/assertions (including replacing them with temporary checks), explicitly report every assertion or behavior that lost permanent coverage instead of citing remaining pass counts.

## 5. Deletion-first cumulative self-review

Input: full cumulative branch diff against base (tracked and untracked files). Output: pruned diff and compact verification trace.

1. **Audit against base:** Review the cumulative branch diff against base: verify the default unflagged call directly achieves the primary goal, every new file and placement matches sibling precedents, every changed file and surface maps to an approved requirement, and every changed surface has valid delta verification.
2. **Run the deletion pass:** Prune leftover flags, parameters, wrapper layers, or indirections superseded by later edits. When a review or test finds a bug in new code, check first whether deleting or simplifying the construction that caused it is cleaner than stacking another patch and test. Fix in-scope findings; route out-of-scope issues via approval rules.
3. **Include a 3-line verification trace** in the handoff message:
   - `Callers/variants:` searched boundary and any explicit exclusions.
   - `Reused vs. new:` existing counterparts reused and justification for any new surface.
   - `Cumulative diff:` net branch scope checked against base, plus any unverified gaps or non-blocking pre-existing issues.
