# E190: outside critic

Paths are under R = the repository root. Levels are AGENTS.md's: 1 the line resolves, 2 an independent reader would
agree, 3 it was seen.

## 1. Which option wins

**A wins, with a two-sentence reads line, not B.**

| Principle | A (one line beside the sentence) | B (fifth row, conditions moved in) |
|---|---|---|
| Minimalism | Adds one short paragraph tail and changes no line. The gate lists nothing (level 2). | Adds a row and rewrites `reflection.md:76-77` and `:82-84`. lines/design.md:29-43 also moved the round paragraph up so the row's terms come first. That means three changed passages and gate dispositions for each (level 1 for the design, level 2 for the count). |
| No crutches | Fixes the cause where it is: the reads are missing in "Lenses" (ISSUES.md:32-37; level 1). | Fixes the same cause in the same unit, plus a restructuring that the cause does not need (level 2). |
| One owner per fact | Each fact keeps one owner. The step-8 condition and start stay at `:76-77`, the round condition and start at `:82-84`, and the reads go in the new line. They are spread out but not duplicated (level 1). | Gathers the condition, start, reads and seal into one row. That is the one real gain (level 2). |
| A page says what the code does | Leaves `SKILL.md:64` ("its row in reflection.md holds"), `:103`, `:126` and `reflection.md:67` keyed on a row the critic does not have. They are inexact for the critic (level 1). | Makes those four lines exact with no SKILL.md edit (level 1, lines/design.md:44-45). |

What decides it is the evidence, not the table:

- The sentences that carry the offer worked. Both C1 sessions offered the critic from the round paragraph alone
  (cold/result.md:18, :32-36). That is level 3 on two sessions.
- B rewrites exactly those sentences. The week's main lesson is that findings cluster on lines the previous pass
  rewrote: 14 of round 12's 19 findings (DECISIONS.md D2). direction/critic.md:196 already calls B "a regression
  check of a sentence that worked". Rewriting a carrier with no session on the new text is a risk the record
  measured. Its harm is level 2; the pattern behind it is level 3 on the rnd-dense rounds.
- B also changes behaviour beyond the reads. A lens row is offered when its condition "holds or can come to hold"
  (`reflection.md:65`). With the round condition in a row, every plan of work that runs rounds would name the critic
  at step 2, and an early yes would start it automatically after such a round. Today the offer comes at the moment of
  regression, "with no pass before the user answers" (`:82-84`). That is a new, untested behaviour (level 2).
- The cause E190 names is only the reads (ISSUES.md:39-41). A answers all of it.

The inexactness A leaves in SKILL.md is a separate, smaller defect. Its harm to the offer did not happen: two
sessions offered with no row (level 3). Its harm to the start has not been observed (a guess). See section 3.

Better than both? I looked at A plus rewording the four row-keyed lines to "its condition". The lines critic rejected
that as a crutch (lines/design.md:51). I would call it a generalisation rather than a crutch, but it is four edits
for a harm no one has seen, so it loses to A alone under minimalism (level 2).

## 2. What the critic reads, and what it must not open

The evidence is how both real critics of direction were briefed:

- **Order.** Both briefs put the owner's messages first and the skill last. In between came the goal, the rounds,
  earlier critics' and auditors' returns, then the decisions and issues (direction/brief.md:14-23,
  direction2/brief.md:14-25; level 1).
- **Seal.** Both sealed only the coordinator's own reading, until the critic had written its answers
  (direction/brief.md:25, :33; direction2/brief.md:27, :39; level 1). Neither sealed the skill or the record.
  lines/design.md:50 cites a critic that wrote its own view first and overturned two positions, and called its marks
  less independent the one time it saw the coordinator's file first (level 2, one critic).
- **In rnd terms.** The coordinator's sealed reading is `answers.md`, written "from what you hold in context" (`:11-12`).
  The auditor already uses this pattern: it reads `answers.md` last, "after its other tables are written" (`:34`).

That gives these reads, in order:

1. the user's messages and the plan;
2. `rounds.md` with each round's iteration and returns;
3. what evidence reads: the skill, the record, the rule and its marks, every session's outputs and transcript.

Point 3 names the evidence row instead of restating it, which keeps one owner.

It must not open `answers.md` until its hypotheses are written.

- **At step 8**, `answers.md` exists, and the seal is what keeps the critic's hypotheses independent.
- **Before step 3**, after a round with half its findings or more as regressions, there is no `answers.md`. The line
  then costs nothing. The session's frame is kept out by the Agents rule, "paths and no summary, and never the
  expected answer" (SKILL.md:46).
- **From zero's own seal** (no skill or record until its sketch) is dropped for this lens. That is right: the critic
  must read the record to say where the result came from. The line closes the two readings that lines/design.md:51
  found in "evidence and from zero as one lens" (level 2).

Wording. Append it to the paragraph at `reflection.md:76-77`, changing no existing line:

> It reads the user's messages and the plan, then `rounds.md` with each round's iteration and returns, then what
> evidence reads. It opens `answers.md` only after its hypotheses are written.

## 3. What else becomes wrong or inexact

**With A:**

- `SKILL.md:64`, `:103` and `:126` and `reflection.md:67` key on "its row", and the critic has none (level 1).
- The start before step 3 is stated only in `reflection.md:82-84`. Step 3 says "whose row starts it before step 3"
  (level 1). A session following step 3 literally might not start an accepted critic there; that is a guess, since no
  session has started it.
- My recommendation is not to change these lines in the same change. A commit carries one theme (AGENTS.md:30), and
  E190's theme is the reads. Record the row-keyed lines as a new ISSUES.md entry, because "defects found in passing"
  are recorded, not fixed in the change that finds them (AGENTS.md:12-15).

**With B:**

- No line of SKILL.md is wrong (lines/design.md:44-45; level 1).
- The plan-time offer changes as described in section 1 (level 2).
- The round paragraph's last sentence must keep the "no pass before the user answers" move and its link to the stop
  (`:82-84`).

**Either way:**

- Remove E190 from ISSUES.md and name it in Unreleased. The 0.52.2 line "still stands nowhere" (CHANGELOG.md:28-30)
  is a released entry and stays.
- Add a DECISIONS.md entry (D13). A later session would propose B again, as lines/design.md:26-52 did, so B should be
  recorded as a rejected option with why it lost. Rejecting it also answers refl2/audit.md finding 3: E190 is then
  closed by a change on its real ground, not "with no change".
- Say in the changelog that no session has run on the new line. C1-T2 writing the reads from its own frame is level 2
  (refl2/audit.md:135), and no session has started the critic.
