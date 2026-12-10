# Workflow Interventions, Field Pilots, and Calibration Findings

- **Date:** 2026-12-01
- **Scope:** `entrust:orchestrate`, `entrust:review`, `entrust:design-to-code`, [`ISSUES.md` (`E210`)](../ISSUES.md)
- **Origin:** Paired synthetic and replay pilots testing instruction additions to `review`, `orchestrate`, and `design-to-code` (`2026-11-20`–`2026-12-02`).

## Key Null Results & Negative Controls

Across four independent comparative studies, several plausible workflow additions failed to outperform existing baseline instructions:

1. **Handoff & consumer verification (`handoff` R1–R5, `review-contract-evidence` R1–R4):**
   - Adding explicit handoff instructions asking readers to verify consumer lockfile versions or clarify review status decisions did not beat the `entrust@0.53.2` baseline: **rounds 3–5 tied on specified criteria**, and in R2 (`226 s / 19 calls` vs `254 s / 25 calls`) both teams still missed an available consumer dependency lockfile version.
   - Four separate additions to `review` and handoff prompts failed to clear all three adoption gates (fix a confirmed miss, preserve baseline findings, and avoid new unsupported warnings); one added instruction cast doubt on a valid code-to-requirement link.
2. **Role instruction paragraphs & early architectural review (`workflow-evidence`, `12` submissions + `1` replay):**
   - Adding clarifying paragraphs to planning, review, and design-verification roles scored `3/3` checkpoints on both arms across all six published tasks—neither arm recovered an unprompted miss over `0.53.2`.
   - Replaying early (after first control: `20:34` dev active, `29:49` handoff) vs late architectural review (`25:55` dev active, `30:10` handoff) showed an actionable early catch (`+2:13` commit) but nearly identical commit timing (`29:08` vs `29:02`) with confounded interruptions/restarts; late acceptance remained unmeasured (`unknown`).
3. **Early consumer exercise (`outcome-first`, `4` historical pairs):**
   - Requiring an early exercise at the smallest affected consumer produced no fewer reviewer returns (`3` returns in ordinary vs `3` in early-check across pairs `A`–`D`) and no speedup (`10m 02s` vs `9m 02s` on accepted pairs `A` & `B`; `~8m 57s` vs `~8m 22s` net).
4. **Field responsive-UI wording & wait loop revisions (`field-workflows`, `12` Terra medium sessions):**
   - **Adopted opt-in route:** Offering a **single-worker mechanical metadata edit** cut child agents (`1` vs `4`/`2`), wall time (`139.5 s` / `132.0 s` vs `370.3 s` / `256.6 s`), and token usage across all three counters (`4/4` confirmed pass), with scope restricted to property-defined safe mechanical writes ([ADR-0012](../decisions/0012-route-mechanical-single-worker-edits-by-property-and-reserve-executor-term.md)).
   - **Held baseline (`responsive-ui`, `waiting`):** Added responsive-UI instructions showed mixed costs (`152.6 s` / `155.0 s` vs `231.4 s` / `156.3 s`) at parity `5/5` quality; modified waiting wording yielded zero consistent reduction in empty waits or latency (`39.1 s`/`53.8 s` vs `47.1 s`/`45.5 s`, `3/4` wait calls).

## `design-to-code` Numerical Loop Calibration

- **Diagnosis:** Earlier image-only frontend builds (`54:31` and `77:56` worker durations) lacked Figma outline/variable data and stalled on visual round-trips over spacing drifts (`-2` to `-8 px` compounded offsets causing `-21 px` shifts).
- **Deviation ledger:** Exact pixel diffs alone falsely reject intentional product overrides (typography weights, kit badges); `design-to-code` distinguishes misses from owner-accepted or optioned **deviation ledger** entries ([protocol](../evals/design-to-code/protocol.md)).
- **Limits surfaced across 7+ drafts and Terra trials:** Numeric ink-box checks cleanly caught dense overlap and container clipping (`listing-card` Sonnet/Terra pilots), while external package boundaries, strict font/margin thresholds (cut back to prioritized *"start here"* rounds), and screenshot-only false negatives highlighted the need to combine numeric checks with explicit pre-handoff blocker disclosures rather than blind retries.

## Open Tracking

- `E210` in [`ISSUES.md`](../ISSUES.md) tracks re-testing shipped `0.54.0`–`0.55.0` intervention refinements against clean paired baselines once task selection isolates the targeted failure modes.
