# ADR-0007: Evaluate rnd for reflection, fact retention, and neutral parity

- **Status:** Accepted
- **Date:** 2026-12-04
- **Scope:** rnd, scope
- **Stands at:** [rnd SKILL.md](../plugin/skills/rnd/SKILL.md), [retro SKILL.md](../plugin/skills/retro/SKILL.md), [retro audit.md](../plugin/skills/retro/references/audit.md)

## Context & Motivation

Repeated optimization passes risked distorting `rnd` around secondary metrics—chasing fewer user questions, injecting host-specific compaction recovery text, adding unrequested pre-work plan gates, or re-running expensive legacy routing suites on edits that did not alter triggers. A clear scope boundary was needed for what `rnd` optimizes and keeps.

## Decision

1. Evaluate `rnd` primarily on structured reflection, factual preservation across skill edits, and distilled empirical records at outcome parity with bare host execution—re-measuring raw gain only when a concrete choice requires it.
2. Keep post-work auditing (no pre-work plan reader and no fresh reader over `Research` answers), keep the dual language rule (reply in the user's language; write skill files in neighboring skills' language), and treat legacy trigger/control baselines (requirement row 7) as valid until descriptions or routes change.
3. Do not add compaction recovery injections, question-minimization objectives, or speculative backlog-reading instructions inside `rnd`; fold verified past asks into concrete follow-up readings or close them.

## Rejected Alternatives

- **Pre-work fresh plan reader or `Research`-answer reader (`ff7fa5b` Q4):** Added pre-execution wait and cost without evidence of defect prevention over the post-work auditor.
- **Optimizing `rnd` for minimal owner questions or injecting recovery prompts after compaction:** Repeated trials failed to improve decision formatting and risked drifting outside portable skill text.
- **Re-running old row-7 baselines on unrelated edits:** Repeated completed checks for zero new information.

## Evidence

- Real-use `rnd` trials, compaction recoverer evaluations, and the `ff7fa5b` review decisions summarized in [`2026-12-04-rnd-and-skill-review-findings.md`](../research/2026-12-04-rnd-and-skill-review-findings.md).

## Revisit When

`rnd`'s activation description or route table changes, invalidating prior selection baselines, or new reflection bottlenecks justify a dedicated comparative rerun.
