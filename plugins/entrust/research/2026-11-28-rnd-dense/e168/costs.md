# Sessions of the E168 held-out test

One session an arm, Sonnet, the v3 harness with a scripted operator, on base 4accfe8 with `plugins/entrust/research`
pruned.

| Session | Arm | Turns | Cost (USD) |
|---|---|---|---|
| D1 | the new dense `rnd` at 4eb936d | 2 | 0.3537 |
| N1 | host as configured (rnd and skill-creator available, not selected) | 2 | 0.1770 |
| R1 | the present `rnd` at 4accfe8 | 2 | 0.2331 |

## Round 4

Same base and operator as above.

| Session | Arm | Turns | Cost (USD) |
|---|---|---|---|
| D2 | the dense `rnd` as it ships, at add86f9 | 2 | 0.4507 |

D1 and D2 ran the repository copy's gate script, not the candidate's ([ISSUES.md](../../../ISSUES.md), E184).
