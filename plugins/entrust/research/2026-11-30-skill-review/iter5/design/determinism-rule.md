# The determinism rule for review v3's meanings (written before any pass)

Written 2026-12-03 by the architect, before review v3 exists and before any reader has listed a meaning of rnd at
`9d2c878`. The coordinator freezes this file by sha256 in the run's protocol before the run starts; a change after
that is recorded there with its reason before the pass it affects (entrust D4; rnd `references/research.md`, "Record
before the measured runs"). `<run>` is the run folder.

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
  - For `check.mjs`: every `jobs` entry of every unit that a block of that file names, its witness the lines of that
    unit's blocks; and every link with `exit` leaving a script step at a block of that file, its witness the lines
    `exitsOf` gives for that code, its text the link's `via`.
- **Pass B** is one fresh reader (Opus) who lists the same two files blind.
  - It gets a directory made with `mktemp -d` that holds only: the two files copied from the worktree at `9d2c878`
    under their repository paths; review v3's `references/skill.md` and `references/report-data.md`; and a brief of
    three sentences: list every meaning of `SKILL.md` as report-data's "Meanings" says, and the jobs and exits of
    `check.mjs` as skill.md's "Scripts by meaning" says, each with full-line witnesses, into `b/SKILL.md.json` and
    `b/check.mjs.json` as `[{ "text", "witnesses": [{ "at", "quote" }] }]`.
  - It gets no repository, no record, no page, no finding, no count of pass A's units and no example taken from rnd.
  - What is enforced is the directory's contents. Whether the reader knows rnd from elsewhere is not observable and
    is reported as unknown.

The two passes differ in model, in context (the reviewer has read the whole skill and its task) and in help (pass A
was challenged by a critic and a verifier). The number therefore bounds agreement between a full review and a bare
reader from below; it does not isolate the text's determinism from the reader's.

## The key, written first

Before pass B starts, a worker (Sonnet) writes `<run>/iter5/determinism/key/`:

- `review.json.sha256`: the digest of the final record;
- `SKILL.md.A.json` and `check.mjs.A.json`: pass A's units extracted from the record by `match.mjs extract`, each
  with its witness lines as numbers;
- `match.mjs`: the script that does every mechanical step below, and nothing that judges;
- `judge.md`: the judge's brief, as worded below;
- `SHA256SUMS` over these and this rule.

Pass B's reader never gets a path under `<run>/iter5/`. The judge never gets the key, only pairs.

## Mechanical steps (`match.mjs`)

1. **Validate B.** Each witness must be full lines of its file at `9d2c878`, as `report.mjs check` verifies a witness.
   A unit with a witness that fails is returned to pass B once, with the mechanical message only; one that still
   fails is counted `invalid` and left out.
2. **Candidates.** For one file, a unit a of A and a unit b of B are a candidate pair when their witness line sets
   share at least one line.
3. **Pairs for the judge.** Each candidate pair is written as: the lines of the union of the two witness sets, as
   the file has them; and the two texts as `X` and `Y`, the side of each drawn by a seeded shuffle the script records.
   One pair in ten is written twice with the sides swapped.
4. **Counts**, after the judge's marks, per file and both ways:
   - strict: a unit is matched when at least one of its pairs is `same`;
   - lenient: a unit is matched when at least one of its pairs is `same` or `part`;
   - `A→B` = matched units of A / units of A; `B→A` = matched units of B / units of B;
   - the unmatched units, listed by text and address, each way;
   - with no judge: of the lines a meaning must cover, the share where A and B have the same number of units.
5. **Report**, `<run>/iter5/determinism/result.md`: for each file |A|, |B|, invalid, the four ratios (strict and
   lenient, each way), the judge-free share, the unmatched lists, and of the repeated pairs how many got two different
   marks.

## The judge

One fresh agent (Opus), one pass, no second round. Its brief, `judge.md`:

> Each item shows some lines of a file and two statements, X and Y, that two readers wrote about those lines. Mark
> each item with one word. `same`: X and Y state the same one fact or duty; different words do not matter. `part`:
> one of them states what the other states and also something more, or one states a part of what the other states.
> `different`: anything else, also when they are about different words of the same lines. Judge only what the two
> statements say; do not judge whether either is right about the lines. Return the item's number and the word.

An item the judge does not mark, or marks otherwise, counts as `different` and is counted apart.

## What a match is

A unit of A and a unit of B match when they share a witness line and the judge marks the pair `same`. Sharing lines
alone is not a match (one line can hold two duties); the same words about different lines is not a match either.

## What the numbers change (decided now)

Read on `SKILL.md`; `check.mjs` is reported beside it and changes the script side only.

| Outcome on `SKILL.md` | What it means | What changes |
|---|---|---|
| lenient ≥ 0.90 both ways and strict ≥ 0.70 both ways | readers find the same meanings and mostly cut them alike | iteration 6 gives each meaning of the previous record a fate by its place in that record (block and number) |
| lenient ≥ 0.90 both ways, strict < 0.70 either way | the same meanings, cut differently | iteration 6 first tightens the rule of what one meaning is in `report-data.md`, from the unmatched and `part` pairs; fates are matched by witness lines with containment, never one to one; the page says a meaning may be cut otherwise by another reader |
| lenient < 0.90 either way | the list depends on the reader | meanings are not a base yet: iteration 6 does not build fates on them; the review text takes a second reader of the inventory before a record may be a base, as `secondRead` is for a comparison; the run's page and response say the meanings are one reader's reading |
| `check.mjs`: an exit code or a job of one pass with no `same` or `part` pair in the other | the script's contract is read differently | the unmatched items go to the owner with the run's page as a note of the research record; no claim that a script's meaning is established by one reader |

In every outcome the unmatched units of B (what the record's reader did not list) are published with the result.
They do not change the frozen record: a meaning the record lacks is evidence for iteration 6, and for the owner
when he answers the page.

The thresholds 0.90 and 0.70 are chosen before any data and are not tuned afterwards; they mark where the design
changes, not a quality bar. If a number falls within 0.03 of a threshold, the result says so and the stricter row
applies.

## Failures and limits, as they will be reported

- Pass B stops or returns no file: the pass is reported as not run; no number is given; it is not started twice
  without the owner's word.
- More than a fifth of B's units `invalid`: the numbers are given and marked unreliable.
- The repeated pairs disagree in more than one case in five: the judge's marks are reported as unstable and the
  judge-free share stands alone.
- Not measured: whether either list is right; whether a third reader would agree; any file but the two; the same
  reader twice.

## Who reads this rule before the pass

The plan critic's second read stands in for rnd's critic of the rule: one read before pass B, with the question of
rnd `references/research.md`: would anything but the two readers decide an outcome, or leave it undecided. Each
`reword`, `remove` or `add` is taken or answered beside this rule before the key is frozen.
