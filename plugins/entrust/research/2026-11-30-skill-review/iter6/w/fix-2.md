# Fix round 2 (acting on the reflection's marks; rnd reflection.md "What a mark makes you do")

Sources: the request reader /tmp/entrust/agent-skills/run-f9457f71c265/iter6/reflect/request-reader-return.md (findings 1, 4) and the auditor
/tmp/entrust/agent-skills/run-f9457f71c265/iter6/reflect/auditor-return.md (findings 2, 3, 4). Work on top of HEAD; commit nothing; start no agent.

1. `rnd/references/reflection.md` "What a mark makes you do": the line that sends every `missing`, `part`, ...
   into the report gets "except as the first bullet says" (the dispositions reader and the auditor read a tension;
   the verifier did not: make it unambiguous).
2. `orchestrate/references/roles.md` (around 110-111) still says multi runs only when the user asked, with four
   directions and one reviewer by default: make it agree with review's new default for a skill reviewed whole (multi
   after the map, with the meanings helper), code review unchanged. Check orchestrate's other files for the same.
3. `plugins/entrust/DECISIONS.md`: D29, in the file's header format, for the changed default (owner's item 8, plan 8
   item 3, approved at item 40; evidence: T2 at `research/2026-11-30-skill-review/iter6/t2/return.md`, the v3 run's
   four helpers after the map); Rejected: one reviewer as the default for a skill reviewed whole. Paraphrase the
   owner, never quote.
4. `plugins/entrust/ISSUES.md`: E221, the verifier's limit: a fenced `|` line whose opening fence lies outside a
   change's hunk still warns (`review/scripts/skill-comparison.mjs`, `fencedLines`), and a closing fence seen
   without its opener silences real rows after it; whole-skill reviews unaffected. Add to E220 the places of T2's
   findings it left out (verifier's recheck (d): finding 4's SKILL.md:96, :121-122, :140-141; finding 10's SKILL.md:64;
   finding 17's writing.md:14).
5. The v3 review's export, as the new rule says chat answers are written: build `decisions-<key>.json` beside the
   record in `/home/user/agent-skills/plugins/entrust/research/2026-11-30-skill-review/iter5/review/` from the
   owner's answers to its 11 questions, with `exportOf` (`review/scripts/decisions.mjs`) and `keyOf`
   (`review/scripts/review.mjs`). The answers: the research folder's messages.md items 36 and 37 (paraphrased there)
   with the review's questions and variants in that folder's `iter5/review/review.json`; where an answer picked a
   variant, record the variant, never the owner's words. Check it against the record as an export is checked, and say
   how.
6. The research folder's README.md: a row for the version this PR ends on (review after iteration 6): no review run,
   by the owner's item 39 (real use in another PR), checked by suites, a dispositions reader and a verifier; and an
   opening that names the run's current state (six iterations; PLAN.md for the state) instead of iteration 2's.
Rerun the affected suites and rnd's gate for orchestrate if its skill text changed (base: `git archive 3ddfd84` of
`plugins/entrust/plugin/skills/orchestrate`), with dispositions for any lines it lists. Append your return under
"## Fix round 2" in /tmp/entrust/agent-skills/run-f9457f71c265/iter6/w/return.md.

7. The update stays cheap (the critic of direction's hypothesis 1, /tmp/entrust/agent-skills/run-f9457f71c265/iter6/reflect/critic-direction-return.md;
   owner's item 41). For a skill with a previous whole record, reviewed after an rnd Change: the plan's default Result
   is the continuation and its default Mode one reviewer on the change since; the meanings helper reads only meanings
   new or written again; `multi` stays the default for a skill reviewed whole with no previous record. rnd's offer
   row (`rnd/SKILL.md:65`) offers the continuation where a previous record exists, priced as such, not "about an
   hour". `check`'s two cut warnings ask no answer on a carried block (with a case). Places the critic names:
   `review/SKILL.md:23`, `references/skill.md:13-15` and `:50-52`, `references/plan.md:23-24`,
   `report-data.md:556-579` (say whether an rnd Change made from the review's answers withholds the continuation
   under "an answer changed a requirement the previous analysis rested on"), `scripts/skill-comparison.mjs:262`.
   Item 5's export: write it with a command a session can rerun (a subcommand or a documented call of `exportOf`),
   with a case, so the first real continuation does not hand-write digests.
