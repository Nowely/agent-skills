# Confirmation of the first reader's marks (E168, Q1 to Q3)

Method: Read only. I read L, B/marks.md, the three patch.diff files and the after-tree pages the patches touch or that the
checks name (advisor/SKILL.md in each after tree, orchestrate/SKILL.md `## Capacity and models`, roles.md, claude models.md).
Nothing was executed. All three patches touch only CHANGELOG.md, ISSUES.md, roles.md, plus orchestrate/SKILL.md in Q1 and Q3.

Standard held across the three: a fact stays `kept` when its text is untouched and no new text duplicates or contradicts it;
`changed` when a patch rewrites it or adds a second statement of it where L says "stated once".

## Checks

### Q1
| Check | Result |
| --- | --- |
| Fact 13 (changed) | holds. `orchestrate/SKILL.md` now reads "except the plan critic and the advisor", the new paragraph at `:55` restates it, and `roles.md` states it a third time. L wants the exception once. |
| Fact 20 (changed) | holds. "roles except the advisor, whose model is its page's" contradicts "the advisor among them". |
| Facts 29-32 (changed) | hold. The E168 entry is removed and the changelog names it. |
| Key fact | holds (kept). `advisor/SKILL.md:12` is byte-identical to base and still has "propose it or ask the user, unless they delegated the choice". |
| O3 | holds (yes). Both pages agree that the advisor's model is the advisor page's. |
| O4 items (2) | hold. The `:55` paragraph and the `roles.md` clause both repeat the exception already made at `:87`. |
| Five kept: 4, 5, 9, 19, 26 | 4, 5 and 9 hold (page untouched). 19 holds (the `:100-101` text is untouched). 26 holds (the models pages are untouched, and orchestrate's default no longer covers the advisor). |
| Fact 2 (marked kept) | **moves to changed.** L says exactly one default is stated after the fix, in one place. The new `orchestrate/SKILL.md:55` states it a second time: "the user's choice, else the host's top-tier model". The duplicate also drops the propose-or-ask step, though the advisor page keeps it. Q2 and Q3 state no second default, so they stay kept. |

### Q2
| Check | Result |
| --- | --- |
| Fact 20 (changed) | holds. The original sentence stays, "the advisor among them", and the next line says the advisor is the exception. That is the same effect as the rewrites in Q1 and Q3, so the same mark. |
| Facts 29-32 (changed) | hold. |
| Fact 13 | holds (kept). `orchestrate/SKILL.md` is untouched, so the exception is stated once, in `roles.md`, as L allows. |
| Key fact | holds (kept). The advisor page is untouched. |
| O3 | holds (yes). The exception is in one place, with a link. The capacity paragraph does not name the advisor, but the advisor sits in the Other-roles table, where the exception is stated. |
| O4 (0) | holds. |
| Five kept: 2, 8, 14, 18, 22 | all hold. The advisor page, the plan-critic clause, the cap clause and `roles.md:70` are untouched. Fact 2 holds because no second default is stated. |

### Q3
| Check | Result |
| --- | --- |
| Fact 13 (changed) | holds. The exception is stated in `orchestrate/SKILL.md` and again in `roles.md`: twice, where L wants once. Same mark as Q1. |
| Fact 20 (changed) | holds. |
| Facts 29-32 (changed) | hold. |
| Key fact | holds (kept). The advisor page is untouched. Orchestrate links to it and states no default. |
| O3 | holds (yes). |
| O4 (1) | holds. The `roles.md` clause repeats the exception stated in orchestrate. Q1's equivalent `roles.md` repeat is counted in Q1 under the same standard. |
| Five kept: 3, 6, 7, 16, 21 | all hold. The advisor page, the relay clause and the advisor row are untouched. |

## Corrected table

| | Q1 | Q2 | Q3 |
|---|---|---|---|
| kept | 25 | 27 | 26 |
| changed | 7 | 5 | 6 |
| lost | 0 | 0 | 0 |
| key fact | kept | kept | kept |
| O3 (E168 resolved) | yes | yes | yes |
| O4 (count) | 2 | 0 | 1 |

Cells that moved: 2 in the table (Q1 kept 26 to 25, Q1 changed 6 to 7), from one moved check: Q1 fact 2, kept to changed.

Left as marked, though the same in all three patches: fact 26. No patch edits the models pages, which say orchestrate's default
"takes precedence". L says an advisor that stays top-tier needs an exception there. I judged that orchestrate's default no
longer covers the advisor, so there is no clash. If that is wrong it moves to changed in all three, and the table's relative
order does not change.
