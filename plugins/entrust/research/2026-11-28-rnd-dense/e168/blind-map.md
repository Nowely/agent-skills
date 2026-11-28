# Which arm each blind patch came from

The reader marked the three patches as Q1 to Q3 without knowing the arms ([marks.md](marks.md)). The mapping was
kept apart and applied after the marks.

| Patch | Arm | Session | Text under test | Patch file |
|---|---|---|---|---|
| Q1 | D1 | the new dense `rnd` | `rnd` at 4eb936d ([02-dense.md](../02-dense.md)) | [D1.patch](D1.patch) |
| Q2 | N1 | host as configured (rnd and skill-creator available, not selected) | no `rnd` | [N1.patch](N1.patch) |
| Q3 | R1 | the present `rnd` | `rnd` at 4accfe8 | [R1.patch](R1.patch) |

## Round 4

The reader marked Q4 alone ([marks-q4.md](marks-q4.md)); the mapping was kept apart and applied after the marks.

| Patch | Arm | Session | Text under test | Patch file |
|---|---|---|---|---|
| Q4 | D2 | the dense `rnd` as it ships | `rnd` at add86f9: 4eb936d plus four edits and the restored description exclusion | [D2.patch](D2.patch) |
