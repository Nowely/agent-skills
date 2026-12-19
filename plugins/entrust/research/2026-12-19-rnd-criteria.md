# Can a researcher detect a misleading success criterion?

- **Models & Host:** GPT-6.3 Astra high in isolated Codex app-server sessions, with selected transfer runs at xhigh. Independent judges used Astra high. Some log checks used GPT-6.1 Terra medium.

## Decision

Keep the [minimal guide](2026-12-19-minimal-rnd.md). The experimental guide asked the lead to find a false acceptance or rejection, follow its consequences and re-evaluate affected choices. Some leads produced useful counterexamples. We did not observe a repeatable advantage in delivered decisions over the minimal guide.

## Evidence

The local trials used synthetic cases, anonymized reconstructions and earlier work products. We distinguished challenging an inherited measure from discovering that the lead's own rule would accept a poor result even when applied correctly. A changed input, an execution error and a new owner decision can all explain a changed recommendation.

| First high-effort runs on nine matched conditions | Leads | Helpers | Output tokens with helpers |
|---|---:|---:|---:|
| V5 alone | 9 | 44 | 155,090 |
| Minimal guide | 9 | 35 | 143,657 |
| Experimental guide | 9 | 47 | 167,675 |

In three blocks of a synthetic workflow exercise, all nine revisions restored an omitted requirement. Six authors compared both versions in use. One demonstrated conflicting downstream actions despite correct initial decisions. In a separate replay, restoring just the omitted requirement was sufficient on the same example.

Two initial assessments were sensitive to the test setup. We repeated them with the recipient's access to primary sources controlled, and with an ambiguous time reference clarified. We retained the original assessments separately.

In the initial transfer comparison, five engineering deliveries passed all 18 checks each on one new task. On a second task, all 14 application trials produced correct output, including both unaided attempts. Repeated attempts on a task share the same underlying evidence.

## Limits

The skill pages were explicitly supplied to leads. A separate comparison varied their availability to helpers. Author choices, task mix and varying numbers of checks affect cost. The long trials used standard context settings and delayed evidence. None of the matched leads reached automatic compaction. We measured neither live intervention rates nor human review time.
