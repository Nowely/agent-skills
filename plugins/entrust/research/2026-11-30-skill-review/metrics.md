# Metrics

Host-reported per agent turn (raw): tokens, duration, tool uses as the task notification gives them; a continued agent's figures are per turn (v0/run.md). Derived rows are sums of raw rows.

| id | role | model | tokens | duration | tool uses | iteration | kind |
|---|---|---|---|---|---|---|---|
| FP1 | architect: plan v1 | Fable | 217123 | 500.5 s | 32 | 0 | raw |
| FP1 cont. | architect: plan v2 | Fable | 283956 | 432.4 s | 13 | 0 | raw |
| FP1 cont. | architect: plan v3 | Fable | 350424 | 323.6 s | 16 | 0 | raw |
| X1 | scout: external references | Sonnet | 111772 | 113.8 s | 29 | 1 | raw |
| A1 | architecture critic | Fable | 171413 | 278.2 s | 19 | 1 | raw |
| P0 | plan critic | Opus | 175057 | 450.6 s | 31 | 1 | raw |
| T0 | worker: task files | Sonnet | 86897 | 38.4 s | 7 | 1 | raw |
| U1 t1 | v0 reviewer: record, helper briefs | Fable | 249307 | 712.5 s | 29 | 1 (run) | raw |
| H4 | v0 helper: tests | Sonnet | 207395 | 425.4 s | 42 | 1 (run) | raw |
| H1 | v0 helper: behavior | Opus | 281000 | 955.7 s | 68 | 1 (run) | raw |
| H3 | v0 helper: design | Opus | 302898 | 1070.3 s | 59 | 1 (run) | raw |
| H2 | v0 helper: necessity | Opus | 393682 | 1343.3 s | 112 | 1 (run) | raw |
| U1 t2 | v0 reviewer: reconcile, draft, printout | Fable | 408394 | 676.5 s | 28 | 1 (run) | raw |
| C1 | v0 critic | Fable | 245243 | 464.9 s | 42 | 1 (run) | raw |
| V1 | v0 verifier | Sonnet | 264686 | 472.5 s | 67 | 1 (run) | raw |
| U1 t3 | v0 reviewer: reconcile challenges, final record and page | Fable | 461243 | 329.7 s | 10 | 1 (run) | raw |
| U1 t4 | v0 reviewer: gaps.md (outside the run) | Fable | 467752 | 421.9 s | 11 | 1 (gaps) | raw |
| G1 | worker: page screenshots and mock-ups | Opus | 352183 | 1109.5 s | 100 | 1 (outside run) | raw |
| v0 run total | U1 ×3, H1–H4, C1, V1 | — | 2813848 | 6450.8 s (107.5 agent-min); wall 59 min | — | 1 | derived |
| V1o | orchestrate verifier, iteration 1 | Sonnet | 115153 | 78.7 s | 14 | 1 (outside run) | raw |
| Au1 | auditor, iteration 1 | Sonnet | 107174 | 96.3 s | 12 | 1 (reflection) | raw |
| CD1 | critic of direction, iteration 1 | Fable | 166195 | 220.6 s | 21 | 1 (reflection) | raw |
