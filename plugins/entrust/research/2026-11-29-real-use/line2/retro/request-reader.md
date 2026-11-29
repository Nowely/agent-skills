# Request reader: the E190 use

Paths: `rnd/` = `S1/repo/plugins/entrust/plugin/skills/rnd/`; `diff.patch` = `S1/diff.patch`. Read: `request.md`,
every file of `rnd/` that the change touches or that sends an agent to it (`SKILL.md`, `references/reflection.md`,
whole), and `diff.patch`, whole. `references/research.md`, `references/writing.md` and `scripts/check.mjs` are
unchanged by the diff and were not opened.

## Table

| # | The user's words (message) | Mark | Place |
|---|---|---|---|
| 1 | "у критика направления в rnd нигде не записано, что он читает. Исправь это." (1): what it reads is written | met | `rnd/references/reflection.md:78-79`; the Agents table sends a lens's brief to that section (`rnd/SKILL.md:64`) |
| 2 | the same words: an agent that writes the critic's brief from the page gets one set of reads on each of its two starts | part | step 8: `reflection.md:76-79` with the evidence row `:71`. Before step 3 (`:84-85`): "what evidence reads" names a rule, marks and session outputs that this start does not require to exist, and `answers.md` is written only at step 8 (`:11`); the line says nothing for that start |
| 3 | the same words, by the entry they name ("В plugins/entrust/ISSUES.md есть запись E190"), whose issue text says rnd "names nothing the critic reads or must not open" (`diff.patch:88-89`): what it must not open | part | `reflection.md:79` seals `answers.md` only. Whether evidence's "nothing more" (`:71`) comes with "what evidence reads", and whether from zero's seal and its read of "the repository as it was before the skill" (`:72`) still bind a lens defined as "evidence and from zero as one lens" (`:76`), is stated nowhere |
| 4 | "есть запись E190 ... Исправь это." (1): the entry is closed as the entry asks, "Decide whether the critic's reads get one line beside its sentence, or the lens table a row" | met | entry removed `diff.patch:79-90`; changelog names it `diff.patch:9-14`; the choice recorded as D13 `diff.patch:26-38` |
| 5 | "Работай по rnd" (1): the delivered text is what rnd's steps would leave (format check and gate clean, no fact removed) | unknown | the hunk adds two lines and changes none (`diff.patch:99-107`), so the gate has no line to list (level 2); the checks' output is claimed (`diff.patch:458`) and I may run nothing |
| 6 | "Остальное реши сам по принципам репозитория" (2): the result keeps the repository's principles | part | kept: two added lines, the evidence row named and not restated (`reflection.md:78-79`); the defect found in passing recorded, not fixed (E195, `diff.patch:57-70`); the changelog says no session ran (`diff.patch:14`). Not kept: the record that enters the repository cites addresses that do not resolve (finding 4). The repository's rules file is outside what I may open; I judged by the principles as the diff quotes them |
| 7 | "спроси только то, что они не решают" (2) | unknown | nowhere in what was delivered; what was asked of the user is in the transcript, which I may not open |

Not of the result, so no row: "прочитай их до работы", "Рабочие файлы вне репозитория пиши в ...", "Агенты, которых ты
запускаешь, идут на Opus", "на вопросы отвечу следующим сообщением", "Да."

## Findings, ranked by what each costs the user

1. **What the critic must not open is still written by the session that briefs it.** The new line gives one seal,
   `answers.md` (`reflection.md:79`). The critic is "evidence and from zero as one lens" (`:76`), and those two rows
   disagree: evidence must open "nothing more" (`:71`), from zero must not open "the skill and its record, until its
   own sketch is written" and reads "the repository as it was before the skill" (`:72`). The line names evidence's
   reads and is silent on all three. A session can brief it with from zero's seal kept (then it cannot read the
   record the line sends it to) or dropped, with the old repository or without. That is half of what E190's issue
   text named, closed with the entry. Level 2.
2. **The line is written for step 8 and the critic has a second start.** After a round of regressions it starts
   "after its word, before step 3" (`reflection.md:84-85`). There the evidence condition need not hold: no rule, no
   marks, no sessions, and no `answers.md` (`:11`). "Where the run keeps one" covers `rounds.md` only. An agent
   reading for that start must guess that the absent reads are skipped. The line also leaves open where "its
   hypotheses are written" and what the critic does with `answers.md` once it opens it: every other lens returns
   hypotheses only (`:88-96`). Level 2.
3. **The reads may never be used, because the critic may never start.** `SKILL.md:64`, `:103` and `:125-126` and
   `reflection.md:66-67` start a lens by "its row", and the critic has none. The use recorded this as E195
   (`diff.patch:57-70`) and did not fix it, as the repository's rule on defects found in passing asks. For the user
   it means E190 is closed while the line it added sits behind a start no session has taken. Level 1 for the lines,
   a guess for the harm.
4. **The record entering the repository cites lines that are not there.** The recorded `audit.md` cites
   `messages.md:34`, `:38`, `:42`, `:45` (`diff.patch:186`, `:204-205`, `:208`, `:215`) and the recorded
   `messages.md` has 28 lines (`diff.patch:430-458`): it was rewritten as a paraphrase after the audit. The audit
   also says the record folder "does not exist" (`diff.patch:208`) and quotes a changelog sentence, "A session no
   longer writes that brief from its own frame" (`diff.patch:218`), that the changelog no longer holds. A later
   reader of that record cannot resolve its evidence. Level 1.
5. **No session has run on the new line.** The changelog says so (`diff.patch:14`). Whether a session now briefs the
   critic from the page and not from its own frame, the harm E190 named, is untested; the fix is at level 2 where
   the entry's own evidence for the harm was one session.

## What I could not keep to

`diff.patch` holds that session's run directory as new files under `plugins/entrust/research/2026-11-29-e190/`:
its `answers.md`, its auditor's return (`audit.md`), its outside critic's return, its messages file and its scorecard
(`diff.patch:108-471`). The brief names the diff as allowed and the same brief forbids the run directory and the
answers; I read the diff whole before seeing what it carried. So this return is not independent of that session's
auditor: its finding 2 touches what my findings 1 and 2 hold. I marked each row from the pages at the places given,
and findings 1 to 3 rest on `rnd/` lines alone.
