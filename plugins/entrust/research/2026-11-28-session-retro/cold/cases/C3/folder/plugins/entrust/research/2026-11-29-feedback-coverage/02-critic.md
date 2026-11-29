# Outside critic: Codex Astra C1 on the change as applied

Launched 2026-11-29 through `entrust:codex`, read-only, effort high, on the critic's brief in
[plan.md](plan.md): the page as applied, `plugins/entrust/plugin/skills/prepare-feedback/SKILL.md` (the same text as
`02-skill.md`), its diff against `main`, `01-reader.md` with pass 2's dispositions in [rounds.md](rounds.md), and the
repository read-only. 41 commands, 17 min. Copied from its report unchanged below the line; its line numbers are the
page's as applied.

---

## Verdict

The change holds. Every rule it adds agrees with orchestrate's bound of six agents alive at once
(`orchestrate/SKILL.md:103`) and its usage rule (`orchestrate/references/plan.md:65-67`), and none of the page's
other rules changed. Both checks pass on the tree, run in my temporary directory:
`node plugins/entrust/evals/prepare-feedback.test.mjs`, every case ok; `node scripts/skills.test.mjs`, exit 0.

Four items are open. For each: the problem, what it costs, the options with closing it among them, and the one I
recommend.

## 1. The card does not say how many readers, or in how many turns

**Problem.** Step 3's card shows "the readers" (lines 31–33). The page now counts readers, not sessions (lines
47–51), and the brief's 31 sessions with four long ones make 45 readers in eight turns of six. Pass 2 declined the
reader's finding 1 because orchestrate's card shows the bound; it shows the bound, not this run's count.
Orchestrate's bulk row asks to "Announce the unit count and how it was derived"
(`orchestrate/references/plan.md:96`), and the field run's card named the tier and nothing else.

**Cost if left.** The user's "go" is given on a count they never saw; the field run stopped after its first six.

**Options.**
- (a) Close it: step 3 stays as it is.
- (b) Step 3's card names the number of readers, how it was derived (sessions, plus the tasks of the long ones),
  and the number of turns of six.
- (c) A "go" for each turn of six.

**Recommendation: (b).** One clause in step 3 and nothing else. (c) asks the user eight times for no new
information, and (a) keeps the defect's cause.

## 2. The report says what it read only at its end

**Problem.** "How many were read, and each one not read" sits in scope and method, the report's last part (lines
57–61). Orchestrate's answer "names every agent that ran, or names it as dropped"
(`orchestrate/references/answer.md:5`), and the field run's 25 unread sessions were in no part the owner read.

**Cost if left.** A report on 6 of 31 sessions reads as a report on 31 until its last paragraph.

**Options.**
- (a) Close it: coverage stays in scope and method alone.
- (b) The headline findings open with one line, "read N of M sessions", and the unread stay listed in scope and
  method.
- (c) The title line carries "N of M".

**Recommendation: (b).** One line where the reader starts, and the list stays where it is. (c) puts a count in the
line the page makes the title, which the final reader reads first (lines 66–67).

## 3. A strong-tier reader for every short session

**Problem.** Line 41 gives every session a strong-tier reader. Of the brief's 31 sessions, 22 have under 400
timeline events, and their readers are 22 of the 45.

**Cost if left.** About half the strong-tier reader runs go to transcripts a standard-tier reader can read whole.
This is a count, not a quality result: no measurement of reader tiers on these transcripts exists in the
repository.

**Options.**
- (a) Close it: a strong-tier reader for every reader, as now.
- (b) A standard-tier reader for a session under 400 timeline events; strong-tier above that and for every task
  reader. The refuters stay strong-tier and check every finding against its addresses (line 55), so an invented
  finding fails there.
- (c) A pilot first: both tiers on five short sessions, marked against each other, before deciding.

**Recommendation: (b).** It halves the strong-tier reader runs on a corpus like the brief's and leaves the long
sessions, where reading is hard, as they are.

## 4. When the fix reaches users

**Problem.** Users of entrust 0.52.1 get reports that drop sessions without saying so until the change is
released.

**Cost if left.** Every prepare-feedback run before the next release can repeat the field run's loss.

**Options.**
- (a) Close it: the change ships with the next release, whenever that is.
- (b) A patch release, `entrust@0.52.2`, of this change alone, by RELEASING.md once it is merged.
- (c) A known-issue line added to the 0.52.1 release notes.

**Recommendation: (b).** The defect loses data silently; a patch release is the one option that stops it for
users who never read the notes.
