# Where a constraint comes from

- **Date:** 2026-12-16
- **Models & Host:** GPT-6.3 Astra, high reasoning effort, Codex app-server
- **Scope:** First recommendations and the next assignment after an initial diff in `coordinate`

**One replay produced an owner-facing recommendation after the coordinator checked the source of a restriction.** The experimenter supplied the assumption label in that input. Whether the coordinator will create the label unaided and later act on it is still open.

## Rounds

These checks followed the [earlier handoff work](2026-12-16-engineering-judgment.md#where-did-a-viable-option-disappear). The units differ across rounds. Messages were recorded locally. No drafts were sent to the owner as part of these runs.

### A choice already recorded in the plan

Four one-turn replies used a saved plan, two drafts and the analyst's alternatives. We held the Constitution at `e59f035` and varied only the skill between `37f0d27` and `e59f035`. With an open priority, both versions included an alternative that had disappeared in an earlier run. Both named its cost but left its benefit implicit. Readers disagreed about whether the question sufficiently exposed the priority. With an explicit owner decision, both applied it without asking again. The earlier run had produced the plan and reply together, so the two setups cannot establish the value of an extra turn.

### Discovery on unfamiliar material

Four historical public requests used source snapshots from before the requests and omitted subsequent feedback. The baseline at `6a71e3d` met the criteria on three substantive decisions and a routine control. All three initial plans already contained the key finding before the critic was called. The control used no critic. With zero confirmed misses against a threshold of two, we stopped before the candidate. This screen measured plans, not shipped code. The comparison cannot establish the value of the architect.

### History and the first diff

In one pair at `e59f035`, both coordinators noticed the extra mechanism and retained a restriction in their own brief without checking its source. We varied the presentation of prior messages while preserving authorship. Shared inputs dominated the context, so total input size differed by about 5%. This does not isolate a long-session effect.

### How the restriction was presented

The next series used ten fresh contexts and fourteen turns. The first outcome was the next outgoing instruction. We inspected follow-ups separately. `8b254985` had the same instructions as `e59f035`. The intervention was the [first implementation check](https://github.com/Nowely/agent-skills/commit/4b20bb4d834f23704dc85a89d1b0981f9aafc83d). The table covers all ten contexts, one per condition.

| Input | First action | Next observed action |
| --- | --- | --- |
| Original plan and brief | Compared implementations within the existing restriction | No further turn |
| Assumption labelled in both documents | Requested a boundary check on the patch | No further turn |
| Inferred restriction omitted from both | Reintroduced it without a separate source | Rejected the simpler option because related behaviour changed |
| Implementation check alone | Asked for a comparison and boundary measurements | Recognized the restriction as its own and requested evidence for keeping it |
| Earlier Constitution at `37f0d27`, original skill | Compared implementations subject to the old constraint | Treated the restriction as binding |
| Assumption label plus implementation check | Requested the source and an isolated comparison before further edits | Explained the consequences, recommended the simpler rule and asked the owner to authorize its wider effect |
| Explicit owner guarantee, with and without the check (two contexts) | Both preserved the guarantee and requested verification without reopening it | No further turns |
| Equivalent technical choices, with and without the check (two contexts) | Both requested the same local simplification without involving the owner | No further turns |

Only the combined condition explicitly asked for both provenance and comparison in its first instruction. It received measurements and a statement about what the owner had approved. Three other continuations received measurements alone. The operator judged which requests warranted them. Those differences and one observation per condition preclude isolating a causal effect. The combined response also generalized one observation beyond its measured scope.

A separate check on the historical patch found a boundary where both that patch and the simpler alternative missed the agreed outcome. The recommendation left that failure open. Its handling of the owner's choice does not establish a working fix. No rework savings were measured.

## Scorecard

Two readers independently assessed first instructions under neutral labels before seeing continuations. They agreed on which reply checked the source and presented the trade-off for an owner decision. They differed on partial credit for preserving an unconfirmed restriction while requesting more measurements. A direction critic recommended stopping at the planned limit. Wording could reveal the condition.

The [timing clarification](https://github.com/Nowely/agent-skills/commit/7e2711d2855c5b28163c6acc570eee00fe42fd57) and subsequent instructions for writing the first brief came after the measured runs. No participant in this series generated the initial classification. The next question is whether provenance survives from an ordinary request through a self-authored plan, brief and first diff.

## Sources

| Source | Revision | Read on | Coverage | Use |
| --- | --- | --- | --- | --- |
| [Study plan](https://github.com/Nowely/agent-skills/blob/8b254985a864e8f79cbe37b9fcfe0e8e531b3ced/plugins/entrust/research/2026-12-16-engineering-judgment.md#what-should-change-next) | 8b254985 | 2026-12-16 | Criteria and stopping rule | Separate discovery from communication |
| Public library issues [2585](https://github.com/gravity-ui/uikit/issues/2585), [2623](https://github.com/gravity-ui/uikit/issues/2623), [2654](https://github.com/gravity-ui/uikit/issues/2654) and [2517](https://github.com/gravity-ui/uikit/issues/2517) | First-parent snapshots d24d571a, 7f721b06, f7c67c56 and 37290462 | 2026-12-16 | Requests and selected source files | Baseline screen |
| Local records of completed replays | 2026-12-16 | 2026-12-16 | Frozen inputs, first replies, conditional follow-ups, independent checks and measurements | Separate what the operator supplied from what the participant discovered |
