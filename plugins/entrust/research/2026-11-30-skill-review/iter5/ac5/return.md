status:    done
result:    keep. Strongest alternative weighed: a flat per-file `meanings` list, its block derived from witness lines (one
 owner, no nesting). Nested wins only because `carry` moves a block with what it holds; that needs objections 1-2 taken.
 1. The next run cannot carry it as designed (design "How the next run reads it"; part 4, T's sentence "base is `<base>`,
    head `<dir>`"; the row's brief; report.mjs:248-249). A change diff has blocks only on changed lines, so record 2 holds
    meanings of the edit only and run 3 has no whole base; `carry` writes a fixed field list, so carried blocks lose
    `meanings` and rule 5 then errors in every file that mixes carried and fresh blocks. Fails: the card's "next run reads
    them as the base" beyond one hop; iteration 6's "every previous meaning has a row". Fix: the loop's review is the whole
    skill from the empty tree with `previous` (base stayed: report-data's continuation), `<base>`..`<dir>` only "what
    changed since"; `carry` copies `meanings` of a carried block, witnesses re-addressed, one case; if R is full, name it
    in "leaves out" + ISSUES and make rule 5 skip carried blocks.
 2. Where a meaning stands is said twice: by nesting and by witness lines; rule 3 lets them differ (any line of the block)
    and the page places by first line (VQ 4) while the printout and `#diff/b12/m2` name by nesting. Fails: the VQ 4 case
    against P1's printout address for a meaning that starts on a neighbour's line. Fix: one rule, checked: a meaning nests
    in the block owning its first witnessed added line; page and printout read the nesting.
 3. Blocks and meanings cut at one grain (skill.md:18-19 against "what one meaning is"): ~349 blocks beside 400-550
    meanings on 367 lines; on a one-line block `does` and `text` say one thing twice. Fails: P3's metrics (the inventory
    paid twice; one run per version, so learned too late) and a page whose block head repeats its only meaning. Fix (open
    point 8, settle now): on a page with meanings a block divides where verdict, `serves`, unit or route step differs (a
    step, a table, a list); meanings divide the rest.
 4. Two owners of a fact's fate after an edit: rnd's gate, dispositions and step 7's reader (rnd SKILL.md:113-124;
    check.mjs:268-430) and, from iteration 6, review's fates after step 7. Fails: design-standard 1; iteration 6's first
    design. Fix now: one line in "leaves out" and PLAN.md: iteration 6 first decides between fates in review and the last
    record's meanings at the gate's lost lines as step 7's list; no fates page before that.
 5. The rule leaves a verdict undecided and measures format in three places (appendix: 5 reword, 5 add). Fails: P3's
    "names the row that applies". Fix: the appendix, before the digest.
 On 1 (model): keep nested with fixes 1-2. Finer blocks cannot split a line; a top list naming blocks has two owners;
 promoted obligations sit under routes and need a fate. Nested owns the fact once only when nesting is derived (fix 2).
 On 2: `exit` keep (the card's "each exit's via" has no other pairing); say how a terminal exit is answered: a link needs
 `to` and `stops` takes a finding or question, so exit 2 warns with no legal answer. `witness` keep, and say a filled quote
 proves the address, not a reading. Role-numeral warning drop (T's sentence; R is first and alone). D25 keep, after Q3.
 Blocks: coarse, as fix 3.
 On 3: keep the row and `offer`; condition "Create; Change" stands (known at plan time; the narrower one misses rewording).
 Reword the brief per fix 1; Create has no `<base>`; the cell names what it could show and its cost, as `offer` requires.
 rnd -> review now closes a cycle with review -> rnd (skill.md:5; ground's option loop); accept it, name it in D25.
 On 4: refutable upward only: a high number refutes "readers differ"; a low one cannot tell text from model, context or
 help. Thresholds and the key-first order are sound; the blinding holds for content, not for language or coverage.
 Would change the verdict: the run giving meanings:blocks near 1:1 under the coarse rule (then meanings are `does`: drop
 them, cut blocks finer); more than a tenth of meanings crossing block borders (then the flat list); B against a second B
 high while A against B is low (then the text is fine and the base needs no second reader).
evidence:  Read: roles.md row and section; research.md:77-93; design-standard.md; iter5-request.md; card-iter5.md; design-v3.md
           whole; determinism-rule.md; u1-plan-v3.md; pc6 and rr returns (vq: only as the design cites it); review SKILL.md
           :1-25, references/skill.md whole, report-data.md:215-245, 295-362, 453-522; skill-comparison.mjs whole;
           review.mjs:600-630, 730-765, 805-825; report.mjs carry (:215-297); evals/review-report.test.mjs:1937-1946; rnd
           SKILL.md:30-124, check.mjs header and :268-487; entrust DECISIONS.md D8; iter4/whole-skill.md:14-21; run
           decisions.md 51-54. Ran: greps only; no suite, no page, no check.
artifacts: iter5/ac5/return.md
open:      Whether `carry` can re-address witnesses when a meaning reaches into a changed neighbour (open point 4 of the
           design): unbuilt, so unknown. Whether a whole-skill diff from two directories (rnd's `<base>`, `<dir>`, no
           commit) verifies every witness: read as yes for an all-added patch, not run. A second pass B on B's model would
           make a low number readable; it adds an agent to an approved team, so it is the owner's word, not mine. Why
           iter4 removed rnd's link to "The next revision" is recorded as a fact with no reason.

## Appendix: marks on `determinism-rule.md` (rnd's critic of the rule, one read)

Question: would anything but the two readers decide an outcome or the verdict, or leave either undecided?

| Item | Mark | Line after, or why |
|---|---|---|
| The question; n = 1 a file | keep | |
| Pass A, `SKILL.md` | keep | |
| Pass A, `check.mjs` exits: text is the link's `via` | reword | "For exits no judge: A and B each give the set of `{code, line}`; the report lists the codes and lines one pass has and the other lacks. Jobs go to the judge." A `via` says what the route does next and B has no route, so the pair is `different` by form. |
| Pass B types `quote` | reword | "B gives `at` only; `match.mjs` fills each quote from the file, as `report.mjs witness` does for A." Typing is not what is measured, and a typo removes a unit of B and so lowers A→B. |
| Pass B's brief, three sentences | add | "Write each text in the language of pass A's record (Russian)." Else every pair is cross-language and the sides are not hidden. |
| Validate B | add | "`match.mjs` also returns to B, once, the coverage message `check` gave A (`no meaning covers added <n>`), words unchanged." A was made under that error and B was not; without it B's gaps are the tool's, not the reader's. |
| The two passes differ in model, context and help | keep | |
| The key, written first | add | "The key holds the shuffle's seed and the numbers of the repeated pairs." |
| Candidates; counts; strict and lenient | keep | Report `|A|/|B|` beside them: lenient is met by one pass summarising a paragraph in one unit. |
| The judge, one pass | add | "Ten pairs with a known mark, written from the fixture skill before pass B and kept in the key, are mixed in; three or more missed: the marks are reported as unreliable." Swapped repeats show the judge agrees with itself, not that `same` against `part` is drawn where the rule means. |
| Row 1, "fate by place" | keep | |
| Row 3, "the list depends on the reader" | reword | "the lists differ; the reader, the model, the context and the help are not told apart". The action stands: it is the cautious one. |
| Thresholds 0.90, 0.70; the 0.03 band | keep | Design switches, fixed before data; with about 130 units the band is four units. |
| More than a fifth invalid: "marked unreliable" | reword | "no row applies; the result says so and iteration 6 treats the meanings as row 3 does." |
| Repeated pairs disagree: "the judge-free share stands alone" | reword | the same line: no row applies, row 3's action. The judge-free share has no threshold and decides nothing. |
| Pass B not run | keep | |
| Who reads this rule | reword | name this read (AC5) and where each mark is answered. |
