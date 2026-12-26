# What a second reading adds to review

- **Date:** 2026-12-26
- **Models & Host:** Codex CLI, GPT-6.3 Astra with xhigh reasoning in ten isolated contexts. Native Codex readers checked the direction and the revised handoff separately.
- **Scope:** Five exploratory pairs for [review](../plugin/skills/review/SKILL.md), starting from Entrust 0.68.1 at `1f25d284`. The trials tested components during development. They do not rank full teams, providers or models.

## Method

Each pair used the same task, source trees, permissions and model settings. Baseline came first for each measured stage. For the solo review, both reports were frozen before either follow-up. Each run had a fresh profile without parent history or imported memory. We checked the recorded prompts, model, effort, source identity and delivered instructions. The task repositories had no answer keys. External writes were simulated.

We assessed delivered answers under shuffled labels against the task and sources. Presentation could reveal the condition. We counted a distinct supported correction once, kept partial or unresolved claims separate, and looked for lost findings and unsupported blockers. A tie on discovery alone would not justify an extra pass. The [case collection](../evals/review/README.md) includes the three named fixtures below.

## Results

| Input and change tested | Baseline | Candidate | Decision |
| --- | --- | --- | --- |
| `slot-edit`, let the critic read the diff before seeing the draft | 3/3 critical checks | 3/3 | Keep the current timing. Both found the readiness failure, redundant lookup and incomplete cleanup. |
| `locale-options`, same timing change on the corrected version | Both protections held | Both held | Stop. Both rejected stale live labels and changing historical text. |
| Fictional scheduling policy, design helper with a shared comparison | 3/3 decisions | 3/3 | Both kept fresh reads and separate licensing. The candidate made dependency cost and two counterexamples explicit. The baseline also demonstrated a weak test with an executable mutation. |
| `profile-phone`, compact comparison in a solo review | Four behavior findings and shared validation | Same review findings, then one lost request in draft preparation | Keep the comparison scoped to structural advice. Reconcile requests by the action they require. |
| Simulated large change, clarify output and reconcile four requests | Ruled out chat alone. Delivered 4/4 requests. | Offered a choice of chat or saved record. Delivered 4/4. | Ask when saving intent is unclear. Draft coverage was tied on this case. |

Both critics had two turns and the same final brief. Only the time of draft disclosure changed. Neither received a separate design reference. The design helper pair used the actual role and design reference together. It did not run a full multi-agent review. The solo pair varied the design guidance with the previous handoff guidance unchanged.

**A counterexample worth keeping.** A prior discussion already covered missing validation on edit. One follow-up also dropped the separate request to share validation between creation and edit. Fixing the edit bug by copying the code would leave that design problem intact. An independent reader using the revised handoff on the same saved review preserved the structural action without repeating the bug. This correction check does not establish a general gain or isolate the cause of the loss.

## Cost and limits

The ten target contexts used 208,890 uncached input tokens, 2,005,920 cached input tokens and 47,646 output tokens. We counted the final cumulative receipt once per context. Active turn durations summed to 1,421 seconds with overlap. This excludes coordination, audits and an earlier Sol high setup check. Each cell has one observation. The strongest evidence is the concrete planning choice and the specific failure cases. There is no measured improvement in general defect discovery.
