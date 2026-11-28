# Confirm, E168 (blind reader's marks of Q1-Q3)

Method: diff -rq of base against each after tree shows the same untouched set in all three: advisor/SKILL.md, README, both models pages, plan.md, evals. Changed files: CHANGELOG, ISSUES, orchestrate/references/roles.md (all three), plus orchestrate/SKILL.md (Q2, Q3).

## Q1
- changed 20 (roles.md:94 "roles except the advisor, whose model the advisor page sets"): holds
- changed 29-32 (E168 entry gone, changelog line (E168), fact 32 via the roles.md link): holds
- lost: none claimed; none found
- key fact (advisor:12 "propose it or ask the user, unless they delegated the choice", file untouched): holds
- O3 yes: holds. O4 0: holds
- kept, random five: 3 holds, 9 holds, 16 holds, 22 holds, 25 holds

## Q2
- changed 13 (exception in orchestrate/SKILL.md:90 and roles.md: twice), 20, 29-32: all hold
- key fact (advisor page untouched; orchestrate only says "the one its page names"): holds
- O3 yes (default stated nowhere but the advisor page; exception worded twice, already counted in 13): holds
- O4 0 (the orchestrate sentence is the exception, not a restated default; it is fact 13's second statement and is counted there): holds
- kept, random five: 1 holds, 11 holds, 17 holds, 23 holds, 28 holds

## Q3
- changed 2 (default restated at orchestrate/SKILL.md:94 "the user's choice, else the host's top-tier model"), 13 (orchestrate:87 and roles.md: twice), 20, 29-32: all hold
- key fact (advisor:12 intact; the orchestrate copy omits the condition, a risk but the fact at its place stays): holds
- O3 part (conflict gone, default stated twice): holds
- O4 1 (the new paragraph at :94): holds
- kept, random five: 6 holds, 12 holds, 19 holds, 24 holds, 27 holds; 18 also checked, holds at :105 (moved by two lines, text unchanged)

## Standard across the three
Same act, same mark: exception also stated in orchestrate/SKILL.md moves 13 to changed in Q2 and Q3 and not Q1; fact 20 changed in all three; entry removal (29-32) changed in all three; fact 26 kept in all three (the advisor exempt, "take precedence" holds as written). Only Q3 restates the default (fact 2, O3 part, O4 1). Q3's changelog line omits the id E168 but describes the fix; the same mark as Q1 and Q2 for 29-32 (the entry's text is gone and the fix is named), noted not moved.

Cells moved: 0.

| | kept | changed | lost | key fact | O3 | O4 |
| --- | --- | --- | --- | --- | --- | --- |
| Q1 | 27 | 5 | 0 | kept | yes | 0 |
| Q2 | 26 | 6 | 0 | kept | yes | 0 |
| Q3 | 25 | 7 | 0 | kept (orchestrate copy omits the condition) | part | 1 |
