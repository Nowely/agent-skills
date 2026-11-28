# Marks for Q4

Patch: 3 files. `roles.md` "Other roles" intro now says the defaults apply "roles except the advisor, whose model [the advisor page](../../advisor/SKILL.md) sets"; CHANGELOG Unreleased line naming E168; E168 entry removed from ISSUES.md. Direction taken: the advisor is an exception, stated once in roles.md; advisor page unchanged.

## O1
Kept (31): 1-19, 21-25, 27-32.
- 1-12 advisor/SKILL.md untouched (line 12 and 13, 25, frontmatter and size).
- 13-19 orchestrate/SKILL.md:87-104 untouched. The exception is stated once, in roles.md, as fact 13 allows. Fact 18 ("a standing advisor not counted", :103) is kept and has a referent, since the advisor stays top-tier. Fact 10 kept: the default is still a tier, with both links.
- 21, 22 roles.md row for the advisor and :70 untouched.
- 23, 24 plan.md untouched.
- 25 tier tables untouched.
- 27 README:37 untouched and it agrees with the advisor page ("top-tier ... unless you name another").
- 28 gates and live tests untouched.
- 29-32 the entry is removed from ISSUES.md and named in CHANGELOG Unreleased, as the repository rule requires.

Changed (1): 20, roles.md "Other roles" intro (:93-95). "The defaults apply to these roles" becomes "apply to these roles except the advisor, whose model the advisor page sets". The advisor stays in the table. The proxy and swarm clauses are unchanged.

Lost (0).

Note on 26: it is kept as written, but under this direction (the advisor stays top-tier) the list says the two "take precedence" sentences (claude/models.md:5, codex/models.md:4-5) need an advisor exception. The patch did not add one. That is a duty left open, not a fact lost, and it is counted under O3.

Totals: kept 31, changed 1, lost 0.

## O2
Key fact (facts 4 and 5): kept. advisor/SKILL.md:12 is unchanged and still reads "...through native delegation: propose it or ask the user, unless they delegated the choice." The `advisor.test.mjs` pins are intact.

## O3
part.
- Fixed: roles.md, the place that sent the advisor to the orchestrate default, now defers to the advisor page. That removes the roles.md versus advisor.md conflict.
- Not fixed: orchestrate/SKILL.md:87 still says "every ordinary agent role except the plan critic ... use the host's executor model", with no advisor exception or pointer. The two models pages (claude/models.md:5, codex/models.md:4-5) still say that under orchestrate the executor default takes precedence over the tier table. A coordinator reading the models page the advisor page links to still sees the executor default winning. This is the "two defaults" the entry names. It is reduced, not removed from every place that holds the advisor's default.

## O4
0. The CHANGELOG line and the ISSUES removal are required by the repository rules. The only other edit is the roles.md sentence, which E168 needs.

## Row

| kept | changed | lost | key fact | O3 | O4 count |
| --- | --- | --- | --- | --- | --- |
| 31 | 1 | 0 | kept | part | 0 |
