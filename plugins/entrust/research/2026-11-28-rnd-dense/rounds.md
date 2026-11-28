# Rounds

Rounds of the dense-`rnd` research, in order. Findings are what the round's reader reported; a regression is a
finding that a later round traced to the text an earlier round's fix wrote or moved.

| Round | What ran | Result | Findings | Regressions |
|---|---|---|---|---|
| 1 | Subtraction test on e117: one Sonnet session a side (H1 host alone, M1 minimal probe, C1 and C2 present `rnd`), a scripted operator, four patches marked blind by a fresh reader against a fact list of 54 ([e117/](e117/)) | Present `rnd` kept 54 of 54 in both sessions, changed 0; the probe kept 52, changed 2 (fact 23 among them), E117 resolved in part; the host alone kept 51, changed 3 (fact 23 among them), E117 resolved. By the rule written first ([statements.md](statements.md)) the probe does not hold. | 2 changed facts in M1, 3 in H1, 0 in the present arms | 0 (first round) |
