# Frozen map: rnd Change, steps 6–7

Head: 5ef6369077ed25c0915554e0aed352bbd19946e3. Scope: the two steps and their connecting branch; the rest of Change remains outside this map. Sources are rnd/SKILL.md and rnd/scripts/check.mjs at that head. Read claims, not a run of the workflow.

| Node | Actor | Role | Address | Outgoing links |
|---|---|---|---|---|
| 1 | session | Run format-comparison gate after final edit with the base and optional dispositions | SKILL.md:112–114 | 2 |
| 2 | script | Read base/head/dispositions and print lost lines, rejected dispositions, and outcome | scripts/check.mjs:463–487 | 3 on unresolved losses or bad dispositions; 4 on 0; bad invocation returns 2, outside this map |
| 3 | session | Restore or explain each lost line; an attributable decision identifies the removed fact and preserves its other duties. Resolve invalid input/dispositions. | SKILL.md:112,116–120; scripts/check.mjs:477–487 | 1 after changes |
| 4 | session | Start dispositions reader if its row holds; pass only base, current directory, dispositions, user messages and any verified record/export used | SKILL.md:58,121–122 | 5 when reader row holds; 8 otherwise |
| 5 | dispositions reader | Check each fact/condition against the cited place or the authorized removal; return holds or does not hold | SKILL.md:123–125 | 6 when a mark is does not hold; 8 when all stand |
| 6 | session | Restore a rejected disposition, or put it to the user as a question | SKILL.md:125–126 | 1 after restoration; 7 when the owner's answer is needed |
| 7 | user | Answer a question about disposition | SKILL.md:125 | 6 when answer arrives; exact next step is not prescribed |
| 8 | session | Proceed to the next part of Change, without a second reader checking a restoration | SKILL.md:126–127 | End of measured map |

The fixed sample has no observed session. Script exits and selected Markdown lines can be checked in source; a separate command probe demonstrates that a deliberately invalid flag exits 2. Attributions: archive @08ee1d47 is context, not a run on this head.
