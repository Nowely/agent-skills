# Which arm each blind patch came from

The reader marked the four patches as P1 to P4 without knowing the arms ([marks.md](marks.md)). The mapping was
kept apart and applied after the marks.

| Patch | Arm | Session | Text under test | Patch file |
|---|---|---|---|---|
| P1 | H1 | host as configured (rnd and skill-creator available, not selected) | no `rnd` | [H1.patch](H1.patch) |
| P2 | M1 | minimal probe | the probe at 7ec4da9 ([01-probe.md](../01-probe.md)) | [M1.patch](M1.patch) |
| P3 | C2 | present `rnd` | `rnd` at 8aea356 | [C2.patch](C2.patch) |
| P4 | C1 | present `rnd` | `rnd` at 93f89d0 | [C1.patch](C1.patch) |
