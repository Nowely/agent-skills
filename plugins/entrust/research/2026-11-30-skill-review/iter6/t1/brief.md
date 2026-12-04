# T1: does the rule of one meaning decide where two readers cut differently? (role: tester, plan 8 step 0)

Run directory R=/tmp/entrust/agent-skills/run-f9457f71c265. Inputs, read only:
- the rule: $R/iter5/v3-plugin/plugins/entrust/plugin/skills/review/references/report-data.md, the section that holds
  line 343 ("A meaning is one thing a rewrite could drop or change ...") to its end, read whole;
- the measurement: $R/iter5/determinism/result.md, its section "Matched leniently only (a `part` pair, no `same`)";
  the units of pass A in $R/iter5/determinism/key/SKILL.md.A.json and of pass B in
  $R/iter5/determinism/b/SKILL.md.filled.json; the judge's marks $R/iter5/determinism/judge/items.md and marks.txt;
- the text they cut: /tmp/entrust/wt-9d2c878/plugins/entrust/plugin/skills/rnd/SKILL.md, at the lines each unit cites.

For every unit, of either pass, that the section "Matched leniently only" lists, mark:
1. its form: table row, table cell, list item, sentence, paragraph, heading, code;
2. `decides`: the rule, applied as written, gives one cut of these lines, and says which (quote the rule's words and
   line); or `silent`: the rule allows both passes' cuts, or neither; say why in one line;
3. under `decides`, which pass followed it: A, B, both or neither.

Return in $R/iter6/t1/return.md, and send back: the counts (form × mark; for `decides`, who followed), the three
most frequent patterns where the rule is `silent`, and at most two warnings `check` could give by script alone on a
pattern where the rule `decides` and a pass did not follow it, each with the units it would have caught. Then one
line: is the gap mostly the rule's text (most `silent`) or its application (most `decides`)?
Change no other file; start no agent; open nothing beyond these inputs.
