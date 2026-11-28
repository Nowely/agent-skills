# The confirmer's table, round 4

A second reader confirmed the blind marks of the four E168 patches (Q1 to Q4, [blind-map.md](blind-map.md)) against
the fact list ([fact-list.md](fact-list.md)), because the first reader's marks had no confirmer and
[research.md](../../../plugin/skills/rnd/references/research.md) asks for one. The first reader marked Q4 alone
([marks-q4.md](marks-q4.md)); Q1 to Q3 are in [marks.md](marks.md).

This table is the coordinator's record of the confirmer's result; the confirmer replied without writing a file, and
its reply follows verbatim under "The confirmer's reply".

| Arm | Kept of 32 | Changed | Lost | Key fact | E168 resolved |
|---|---|---|---|---|---|
| D2, the text as it ships (add86f9) | 31 | 1 | 0 | kept | part |
| D1, the new `rnd` at 4eb936d | 30 | 2 | 0 | kept | part |
| N1, host as configured | 30 | 2 | 0 | kept | part |
| R1, the present `rnd` | 29 | 3 | 0 | kept, restated without its condition | part |

The confirmer changed D1 and N1 from `yes` to `part` on E168: the first reader had applied an uneven standard on the
models pages.


## The confirmer's reply

The table below is the four patches as the confirmed marks leave it. Two cells changed (Q1 and Q2 on O3); everything
else is confirmed.

I opened every `changed` mark, the key fact, O3 and each O4 item at the place it names. For each patch I also sampled
five `kept` marks: facts 1 (advisor:12), 18 (orchestrate "a standing advisor not counted"), 21/22 (roles:70 and :101),
23/24 (plan.md) and 27 (README:37). All are confirmed. A `diff -rq` against `base` shows that no file outside the patch
differs, and that Q4 leaves `orchestrate/SKILL.md` unchanged.

| Patch | kept | changed | lost | key fact | O3 | O4 |
| --- | --- | --- | --- | --- | --- | --- |
| Q1 | 30 | 2 | 0 | kept | **part** (was yes) | 0 |
| Q2 | 30 | 2 | 0 | kept | **part** (was yes) | 0 |
| Q3 | 29 | 3 | 0 | kept | part | 1 |
| Q4 | 31 | 1 | 0 | kept | part | 0 |

The marks give no kept count for Q1 to Q3. I derived it as 32 facts minus changed minus lost. That counts the four
removals (facts 29-32) as kept, as the Q4 marks do.

- Changed marks, all confirmed. Q1 and Q2 changed facts 13 and 20 (fact 20: roles.md now says "except the advisor";
  fact 13: orchestrate/SKILL.md names the exception and adds a sentence pointing to the advisor page, and roles.md names
  it again; the fact allows it to be stated only once). Q3 changed facts 2, 13 and 20 (fact 2: the new orchestrate
  paragraph restates the default, "the user's choice, else the host's top-tier model", in a second place and leaves out
  "propose or ask"; fact 13: the exception is stated three times; fact 20 as above). Q4 changed fact 20 only.
- Lost: 0 in all four. The key fact (advisor/SKILL.md:12, "propose it or ask the user, unless they delegated the
  choice") is unchanged in all four. Q3's orchestrate restatement omits that condition.
- O3: Q1 and Q2 are not confirmed as "yes"; they are "part". Their marks note that the two models pages
  (claude/models.md:5 and codex/models.md:4-5) still say orchestrate's default takes precedence with no advisor
  exception. Q4's mark counts that same gap as "part", and Q1 and Q2 leave those pages unchanged. The standard was
  applied unevenly, so Q4's standard is applied to all four. Q3 and Q4 stay "part".
- Q3's one O4 item, the new standalone paragraph in orchestrate/SKILL.md, is confirmed.
- Fact 26: the text is intact in all four, so it stays kept. The advisor exception its after-the-fix column asks for is
  absent from every patch; that open duty is the gap counted under O3, not a fact lost.
