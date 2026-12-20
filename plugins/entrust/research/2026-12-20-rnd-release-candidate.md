# Evaluating a shorter skill-development workflow

- **Models & Host:** GPT-6.3 Astra high via isolated Codex app-server sessions. Independent readers used Astra high. Some mechanical checks used GPT-6.1 Terra medium.

## Question

Can a shorter research guide preserve useful decisions and reduce process overhead? We compared no development guide, the candidate and the published 0.62.0 workflow under the same V5.1 project principles. In each condition independent authors revised an existing coordinator, revised an analyst under both a detailed and a short request, and created a new skill. The two analyst requests used the same historical material. A separate diagnostic asked which of two incidents called for a skill change.

## Observations

| Four development runs per condition | No guide | Candidate | Published |
|---|---:|---:|---:|
| Output tokens including helpers | 153,341 | 140,200 | 190,490 |
| Sum of elapsed seconds across those runs | 1,942 | 1,803 | 3,684 |
| Coordinator instructions after revision, words (4,527 before) | 4,670 | 4,709 | 4,939 |

There was one author per condition and request. Runtimes overlap, and authors chose different checks and teams. These are observations on this sample. The candidate itself was shorter, but every author expanded the coordinator. One candidate author voluntarily ran the line comparison.

Fresh users completed both engineering tasks and both production tasks with each resulting skill. The available controls also succeeded. The diagnostic led all three authors to correct one instruction and retain the other. The unchanged product still passed the application example. The full request led one author to reject a revision and restore the original after a check exposed a missing condition.

One requirements handoff lost precision about an agreed condition between the working record and the first visible answer. A repeat preserved that condition but left one consequence of a proposed option implicit. Identical starting instructions led to different answers in separate sessions. A short request worked under all three development conditions. The observations cannot establish a repeatable advantage in first delivery or owner effort.

## Limits and decision

We fixed the privacy boundary before evaluating the final text, repeated the affected author runs, and kept the earlier attempts separate. We also restarted three runs on corrected input after discovering missing dependencies. The final package includes an independently updated analyst. The development comparison used the same historical targets and the candidate research instructions match the assembled package.

Keep the shorter guide as a draft for review. It removes required process steps and retains independent checks. Substantially simpler development would justify release if the resulting skills preserved quality on tests that expose meaningful differences. The requirements handoff left that comparison unsettled. The [earlier handoff study](2026-12-20-rnd-researcher-handoff.md) also left sustained work before a change of researcher unresolved.
