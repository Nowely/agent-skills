# Round 12: the dispositions reader (Sonnet) on round 11's answers to the gate

On iteration 10 at 603e30f; the brief gave it the four bases of round 11's passes, their dispositions files, the
answers round 11 changed in the two older files, and messages.md. Kept as returned.

Counts by pair. Each count is of listed lines (a line with several dispositions counts once). The gate exits 0 for
each pass: 0 lost, no BAD.

| Pair | Listed lines | holds | does not hold |
|---|---|---|---|
| 1. base11 with dispositions-07 | 32 | 32 | 0 |
| 2. base12 with dispositions-08 | 15 | 15 | 0 |
| 3. base13 with dispositions-09 | 6 | 6 | 0 |
| 4. base14 with dispositions-10 | 3 | 3 | 0 |
| 5. answers changed or added in dispositions-06.md (base 8be04bc) and dispositions.md (base 4accfe8) | 25 (20 + 5) | 25 | 0 |

Pair 5 detail: dispositions-06.md changed or added 26 answer lines for 20 old lines (SKILL.md 87, 40, 50, 59, 80, 82, 83,
86, 96, 97, 31, 37; reflection.md 75, 76, 29, 46, 80, 81; writing.md 43, 47). dispositions.md changed 7 answer lines for
5 old lines (SKILL.md 120 and 180, critics.md 34 and 174, reflection.md 140), which only re-point a place. I ran the gate
for both bases as well: 0 lost, no BAD.

## does not hold

None.

## Judgements at level 2 (marked `holds`; named so a stricter reader can overrule them)

- `tracked file` became `the repository` in the privacy reader row, in step 2 and in the record's privacy paragraph
  (SKILL.md:60, 83-84; reflection.md:120-121). The words differ; an untracked file in the repository is the only gap.
  The rule of AGENTS.md ties the two.
- SKILL.md:89, `each source read` became `each source read before the plan`. A plan can list only what was read before
  it, and the later lens reads start after the plan's word, so no fact is lost.
- reflection.md:73, the retired `a Create` and the no-row and newer-version conditions on a rewrite rest on item 17's
  `on a new skill no prior art lens runs, and on a rewrite only for a sources.md row read in part`, which names both.
- reflection.md:74 old `offered in the report once its condition holds; on the user's yes to that offer` is answered
  by item 17's `on the plan's yes` and by the lens paragraph at reflection.md:65-67 (the plan names the lens; the user's
  acceptance starts it).
- reflection.md:107, `the user starts it` became `ask the user to start it`; same fact.
- SKILL.md:96 named in dispositions.md for the old SKILL.md:180 holds only through the five-line window (the text is at
  SKILL.md:99); the fact stands there.
