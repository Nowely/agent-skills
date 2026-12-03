# The determinism rule for review v3's meanings, second iteration (written before any pass)

Written 2026-12-03 by the architect, before review v3 exists and before any reader has listed a meaning of rnd at
`9d2c878`. It replaces `determinism-rule.md` and stands alone. It is privacy-read and committed to the research
record, with the run's protocol and its digests, before the reviewer of the run starts; a change after that is
recorded in the protocol with its reason before the pass it affects (entrust D4; rnd `references/research.md`,
"Record before the measured runs"). `<run>` is the run folder.

## What changed from the first iteration and why

The rule's critic was the architecture critic, AC5 (`iter5/ac5/return.md`, appendix), one read, with rnd's question:
would anything but the two readers decide an outcome or the verdict, or leave either undecided? Each of its marks,
and the plan critic's points on the rule (PC5, `iter5/pc5/return.md`), answered:

| Mark or objection | Answer |
|---|---|
| AC5 reword: exits of `check.mjs` are not for a judge | applied: exits are compared as sets of code and line, with no judge; a `via` says what the route does next and pass B has no route |
| AC5 reword: pass B types `quote` | applied: B gives addresses only and `match.mjs` fills the quotes |
| AC5 add: the language of B's texts | applied: B writes in the language of pass A's record, Russian |
| AC5 add: B gets the coverage message A was made under | applied: returned once, words unchanged |
| AC5 add: the key holds the seed and the repeated pairs | applied |
| AC5 keep, with `|A|/|B|` beside the ratios | applied: both counts and their ratio are reported, with why |
| AC5 add: ten pairs with a known mark | applied: written from the fixture skill before pass B, kept in the key |
| AC5 reword: row 3's meaning | applied: "the lists differ; reader, model, context and help are not told apart" |
| AC5 reword: more than a fifth invalid | applied: no row applies; row 3's action |
| AC5 reword: the repeated pairs disagree | applied: no row applies; row 3's action; the judge-free share decides nothing |
| AC5 reword: who reads this rule | applied: this table |
| AC5: refutable upward only | applied: the "lower bound" sentence is replaced |
| AC5, open: a second blind reader on B's model | not decided here: it adds an agent, so it is the owner's (design, question 3); the rule says how it is counted if he says yes |
| PC5 1: the plan critic's second read cannot be the rule's critic | applied: AC5 is, and was read before the freeze |
| PC5 2: only pass A could see earlier reviews of rnd | applied: "Exposure" below; reported per file |
| PC5 3: committed, not dated; the page cannot say "one reader's" | applied: committed before the reviewer starts, the key before pass B; the outcome is said in `result.md` and the coordinator's report |
| PC5, open: the judge's load on `check.mjs` | applied: jobs are judged on texts alone, all pairs of two short lists; no line is shown |
| AC5 keep: the question, pass A for `SKILL.md`, the differences of the passes, candidates and counts, row 1, the thresholds and the band, pass B not run | unchanged |

## The question

Do two readers, each following review v3's text and neither seeing the other, list the same units of meaning for the
same file? Asked of two files of rnd at `9d2c878`: `SKILL.md` (143 lines, 108 that a meaning must cover) and
`scripts/check.mjs` (504 lines). The answer decides whether a record's meanings can be carried as the base of the
next comparison by identity, by lines only, or not yet.

It is a measurement of one pair of readers on two files, n = 1 a file: it says what happened here and is reported so.

## The two passes

- **Pass A** is the run's final record, `<run>/iter5/review/review.json`, made by the reviewer (Fable) with its
  helpers, critic and verifier.
  - For `SKILL.md`: every entry of `meanings` of every block of that file, each `{ text, witnesses }`.
  - For `check.mjs`, jobs: every `jobs` entry of every unit that a block of that file names; the text only.
  - For `check.mjs`, exits: the set of `{ code, line }` that the record answers, by a link with `exit` or by a
    finding or question on the exit's line.
- **Pass B** is one fresh reader (Opus) who lists the same two files blind.
  - It gets a directory made with `mktemp -d` that holds only: the two files copied from the commit under their
    repository paths; review v3's `references/skill.md` and `references/report-data.md`; and this brief: list every
    meaning of `SKILL.md` as report-data's "Meanings" says, into `b/SKILL.md.json` as
    `[{ "text", "witnesses": [{ "at" }] }]`, addresses of full lines and no quotes; list for `check.mjs`, as
    skill.md's "Scripts by meaning" says, its jobs as `{ "jobs": [text] }` and its exits as
    `{ "exits": [{ "code", "line", "meaning" }] }` into `b/check.mjs.json`; write every text in Russian.
  - It gets no repository, no record, no page, no finding, no count of pass A's units and no example taken from rnd.
  - What is enforced is the directory's contents. Whether the reader knows rnd from elsewhere is not observable and
    is reported as unknown.

The two passes differ in model, in context (the reviewer has read the whole skill and its task) and in help (pass A
was challenged by a critic and a verifier). So the number is refutable upward only: a high one refutes "readers
differ"; a low one cannot tell the text from the model, the context or the help.

**Exposure.** The repository's history holds earlier reviews of rnd: the records of iterations 1 and 2, iteration
4's twenty obligations of steps 6–7 and its map's words for the exits of `check.mjs`, whose blob is the same at
`9d2c878`. Pass B cannot reach them. The run's worktree leaves that folder off the disk where the scripts allow,
which does not take it out of git. So after the run the key worker lists, from the transcripts of the reviewer, the
helpers, the critic and the verifier, every read under `plugins/entrust/research/`, by agent and file; `result.md`
gives the list beside each file's numbers. A read of iteration 4's comparison or map is named beside `SKILL.md`
lines 112–126 and beside the exits.

## The key, committed first

Before pass B starts, the key worker (Sonnet) writes `<run>/iter5/determinism/key/`, and it is committed:

- `review.json.sha256`: the digest of the final record;
- `SKILL.md.A.json` and `check.mjs.A.json`: pass A's units extracted from the record by `match.mjs extract`;
- `match.mjs`: the script that does every mechanical step below, and nothing that judges;
- `judge.md`: the judge's brief, as worded below;
- `seed.txt`: the shuffle's seed, and the rule that picks the repeated pairs (every tenth candidate, in the order
  the script lists them);
- `known.json`: ten pairs with a known mark, written from the fixture skill of review's suite (`meaningsFixture`),
  never from rnd: four `same`, three `part`, three `different`, each with its lines and its mark;
- `SHA256SUMS` over these and this rule.

Pass B's reader never gets a path under `<run>/iter5/`. The judge never gets the key, only items.

## Mechanical steps (`match.mjs`)

1. **Fill and validate B.** The script fills each witness's quote from the file at `9d2c878`, as `report.mjs
   witness` does for pass A. An address that names no full lines of the file is returned to pass B once, with the
   mechanical message only; one that still fails makes its unit `invalid`, left out and counted.
2. **Coverage for B.** The script computes, by the same structural rule, the lines of `SKILL.md` no unit of B
   covers, and returns to pass B once the message `check` gives: `<path>: no meaning covers added <lines>`, words
   unchanged. Pass A was made under that error, so pass B is too. What B still leaves uncovered is counted.
3. **Candidates, `SKILL.md`.** A unit a of A and a unit b of B are a candidate pair when their witness line sets
   share at least one line.
4. **Candidates, jobs of `check.mjs`.** Every pair of a job of A and a job of B. Both lists are short; a job of A
   has no line of its own, so no overlap is asked.
5. **Items for the judge.** A candidate of `SKILL.md` is written as the lines of the union of the two witness sets,
   as the file has them, and the two texts as `X` and `Y`, the side of each drawn by the seeded shuffle. A candidate
   of jobs is the two texts alone. One candidate in ten is written twice with the sides swapped. The ten known pairs
   are mixed in at seeded places.
6. **Exits, no judge.** The script reads the exits of `check.mjs` at `9d2c878` as review's `exitsOf` does and
   reports, for each `{ code, line }`: in A, in B, in both, in neither.
7. **Counts**, after the judge's marks, for `SKILL.md`, both ways:
   - strict: a unit is matched when at least one of its pairs is `same`;
   - lenient: a unit is matched when at least one of its pairs is `same` or `part`;
   - `A→B` = matched units of A / units of A; `B→A` = matched units of B / units of B;
   - |A|, |B| and |A|/|B|: lenient agreement is also met when one pass sums a paragraph up in one unit, and the ratio
     shows it;
   - the unmatched units, listed by text and address, each way;
   - with no judge: of the lines a meaning must cover, the share where A and B have the same number of units.
   For jobs: the same strict and lenient counts, reported and not thresholded.
8. **Report**, `<run>/iter5/determinism/result.md`: the counts above; invalid and uncovered for B; the exits table;
   of the repeated pairs how many got two different marks; of the ten known pairs how many the judge missed; the
   exposure list; and the row of the table below that applies, or that none does.

## The judge

One fresh agent (Opus), one pass, no second round. Its brief, `judge.md`:

> Each item shows two statements, X and Y, that two readers wrote about the same file, and for most items the lines
> they wrote about. Mark each item with one word. `same`: X and Y state the same one fact or duty; different words
> do not matter. `part`: one of them states what the other states and also something more, or one states a part of
> what the other states. `different`: anything else, also when they are about different words of the same lines.
> Judge only what the two statements say; do not judge whether either is right about the lines. Return the item's
> number and the word.

An item the judge does not mark, or marks otherwise, counts as `different` and is counted apart.

## What a match is

A unit of A and a unit of B match when they share a witness line and the judge marks the pair `same`. Sharing lines
alone is not a match (one line can hold two duties); the same words about different lines is not a match either.

## What the numbers change (decided now)

Read on `SKILL.md`.

| Outcome on `SKILL.md` | What it means | What changes |
|---|---|---|
| 1. lenient ≥ 0.90 both ways and strict ≥ 0.70 both ways | readers find the same meanings and mostly cut them alike | iteration 6 gives each meaning of the previous record a fate by its place in that record (block and number) |
| 2. lenient ≥ 0.90 both ways, strict < 0.70 either way | the same meanings, cut differently | iteration 6 first tightens the rule of what one meaning is in `report-data.md`, from the unmatched and `part` pairs; fates are matched by witness lines with containment, never one to one |
| 3. lenient < 0.90 either way | the lists differ; reader, model, context and help are not told apart | meanings are not a base yet: iteration 6 does not build fates on them; the review text takes a second reader of the inventory before a record may be a base, as `secondRead` is for a comparison; `result.md` and the coordinator's report to the owner say so in these words |

No row applies, and row 3's action is taken, when: more than a fifth of B's units are `invalid`; or the repeated
pairs got two different marks in more than one case in five; or the judge missed three or more of the ten known
pairs. The judge-free share has no threshold and decides nothing; it is reported.

`check.mjs` decides no row. An exit one pass has and the other lacks, and a job with no `same` or `part` pair, go
into `result.md` and to the owner with it; one reader does not establish a script's meaning.

In every outcome the unmatched units of B (what the record's reader did not list) are published with the result.
They do not change the frozen record or its page, which the owner's export must match: a meaning the record lacks is
evidence for iteration 6, and for the owner when he answers the page.

The thresholds 0.90 and 0.70 are chosen before any data and are not tuned afterwards; they mark where the design
changes, not a quality bar. If a number falls within 0.03 of a threshold, the result says so and the stricter row
applies.

## If the owner allows a second blind reader

Only on his word (the design's question 3), and only if the first result is not row 1: one more fresh reader on
pass B's model, in the same directory and with the same brief and returns; then B against the second B by steps 3 to
7 with a new judge pass and the same key. Reported beside the first result: where the two bare readers reach row 1
and A against B did not, the text is sound and the difference lies in the review's context and help, and the second
reader of row 3 is not required. It changes no number of the first result.

## Failures and limits, as they will be reported

- Pass B stops or returns no file: the pass is reported as not run; no number is given; it is not started twice
  without the owner's word.
- Not measured: whether either list is right; whether a third reader would agree; any file but the two; the same
  reader twice; pass A without its critic and verifier.

## When each thing happens

The rule and the protocol's digests are committed before the reviewer starts. The run closes and its page goes to
the owner. While he reads: the key is written and committed; pass B; the judge; `result.md`. Nothing of the result
is fed back to the reviewer or into the record.
