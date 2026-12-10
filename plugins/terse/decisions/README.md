# terse — Architecture Decision Records

Plugin-specific architectural and methodological decisions for `terse`. Cross-repository rules live in [root ADRs](../../../decisions/README.md); plugin goals and boundaries live in [DESIGN.md](../DESIGN.md).

## Index

| ID | Title | Scope | Status | Summary |
| --- | --- | --- | --- | --- |
| [ADR-0001](0001-require-shape-agreement-before-rewriting-prose.md) | Require shape agreement before rewriting prose | terse, rethink, rewrite | Accepted | Agree document genre, reader goals, and section structure (`rethink`) before prose rewriting; reject standalone `triage` skill and effect-tuple handover |
| [ADR-0002](0002-distill-prose-rules-by-context-and-drop-unproven-label-check.md) | Distill prose rules by context and drop unproven label check | terse, clarity, rules | Accepted | Frame guidance as reader-context questions grounded in owner feedback and remove the ineffective heading/label-fit check from `clarity` |
| [ADR-0003](0003-verify-claims-against-code-and-use-opus-judge-for-nuanced-graders.md) | Verify claims against code and use Opus judge for nuanced graders | terse, audit, rewrite, evals | Accepted | Check claims against sources plus post-repair structural metrics (no 8-rule static gate), and judge nuanced `pr35` eval graders with `--judge-model opus` |
