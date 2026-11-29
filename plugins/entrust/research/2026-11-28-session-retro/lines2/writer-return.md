# Writer's return: two lines into rnd

K = `<repo>/plugins/entrust/plugin/skills/rnd`. No shell command ran; the gate and the format checks
were not run. Files edited: K/SKILL.md, K/references/reflection.md. Files written: this one and
`<X>/dispositions.md`.

## The changed lines as they now stand

K/SKILL.md:61 (replaced; "a Change" added, "the fresh reader runs twice" folded in):

    | auditor | Create; a Change; a retro; the evaluator's row holds; the user gave an instruction after the plan's word; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |

K/SKILL.md:96-97 (added, a plan item of step 2, between "on a rewrite" and "a rough estimate"):

       - on work that runs [rounds](references/reflection.md#lenses), the round after which the run stops; the user's
         number replaces yours;

K/references/reflection.md:83-84 (replaced; the clause on the stop gives way to a link to its one statement):

    direction to start after its word, before step 3, with no pass before the user answers;
    [the plan](../SKILL.md#take-the-steps) names where a run stops.

Step 8 is unchanged: it already writes `answers.md` and starts the auditor "when the auditor's row holds", which now
includes every Change. No other line changed; every line after SKILL.md:95 is two lines lower than in X/base.

## The dispositions

    moved | SKILL.md:61 | SKILL.md:61 | auditor | Create; a Change; a retro; the evaluator's row holds; the user gave an instruction after the plan's word; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor)
    moved | SKILL.md:61 | SKILL.md:57 | fresh reader | Create; a Change that adds a step, a route or a file
    moved | references/reflection.md:83 | references/reflection.md:83 | direction to start after its word, before step 3, with no pass before the user answers
    moved | references/reflection.md:83 | SKILL.md:96 | on work that runs [rounds](references/reflection.md#lenses), the round after which the run stops; the user's number replaces yours
    moved | references/reflection.md:84 | SKILL.md:96 | on work that runs [rounds](references/reflection.md#lenses), the round after which the run stops; the user's number replaces yours

No `retired` line: every fact of the three listed lines stands at a named place. The owner's word is cited in the
file's comments by absolute path: session-retro `messages.md:61`, `:62` (item 20) and `:68` (item 21).

## Judgements, level 2

- The fold. "The fresh reader runs twice" says nothing "Create; a Change" does not cover: the fresh reader's row
  (SKILL.md:57) holds only on Create or a Change, and no other route runs step 5. The second `moved` line names that
  row so the gate's part check and the dispositions reader both find the fact.
- One statement. The round and the user's number stand only at SKILL.md:96-97; reflection.md:84 links there and
  restates neither, as the gate's own advice asks of a page a fact left.
- Expected gate result, unrun: three base lines listed (SKILL.md:61, references/reflection.md:83 and :84), all
  answered; I traced each quote against the five-line window and the part check in `check.mjs:288-303` and `:395-427`.

## Left for the coordinator (outside the two files I may edit)

- entrust `DECISIONS.md:48`, D4's "Stands at", names rnd's `reflection.md`, "Lenses", for the user's number of rounds;
  that fact now stands at rnd's `SKILL.md`, step 2. The entry needs its address moved in this change, or it becomes a
  defect by the Decisions rule.
- The CHANGELOG entry under Unreleased, and the format checks (`check.mjs K --installed <plugin-root>`,
  `node scripts/skills.test.mjs`), have not been run or written.
