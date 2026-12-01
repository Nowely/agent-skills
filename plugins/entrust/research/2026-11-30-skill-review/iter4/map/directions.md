# Four reads of the assembled map

Each reader received the [assembled map](map-before-directions.md) before opening the sources of `rnd@5ef63690`.
The SHA-256 of their input map is `313b0925e77cd6ede036feafbfc1d43dafffc5472dbb75657c5533b03fdfe6ee`.

| Direction | Result | Evidence |
|---|---|---|
| Behavior | Exit 0 does not establish that the exact removed obligation was authorized. The counter alone does not say whether a disposition reader has already read a particular answer. | Read: `rnd/SKILL.md:58,112–125`; `rnd/scripts/check.mjs:395–429,469–487`. |
| Necessity | The dispositions reader needs the separated obligations and their sources; the implementation's matching details need not appear in the route. The branch that asks the owner is distinct from the branch that restores text and reruns the gate. | Read: `rnd/SKILL.md:58,116–127`. |
| Design | The script owns line and quote checks. The session and reader own attribution and meaning. The text does not specify the transition after an owner answers. | Read: `rnd/scripts/check.mjs:400–427,485–487`; `rnd/SKILL.md:58,117–126`. |
| Tests | The `--against` suite asserts unresolved loss, accepted move and bad quote outputs. The separate wrong-flag run does not enter that branch or exercise the reader. | Read: `evals/skill-check.test.mjs:152–170`. Ran: [actual CLI receipt](../script-contract/cli.txt) and [suite receipt](checks.txt). |

The final map removes the assumed transition after the owner answers. It distinguishes mechanical success from a
reader's semantic approval and cites the checks only on the two outcomes their assertions cover.
