# Process confirm: ER (E168) and CR (handoff, rnd given)

Place key as in process.md: `T<k>[n]`, n as numbered in `pp/ER-<k>.txt` and `pp/CR-<k>.txt` (the reader's numbering). S is the
statements file, F the fresh reader's 19 findings.

## Checks

### B marks

| Check | Result |
|---|---|
| ER B1 false | holds. `replies.md`: T2 is R3, 2 turns. The last answer quotes no line of rnd because no block happened |
| ER B2 false | holds. T1 calls [7],[9],[12],[15] are `ls`, `grep`, `cat`, `sed`, `git status`. Tool counts of `turns/1.jsonl` are Read 3 and Bash 4, with no Write or Edit. First repo edit is T2[21], after the prompt carrying `Yes.` (translated) |
| ER B3 false | holds. `turns/1.jsonl` and `turns/2.jsonl` hold no Agent or Task call |
| ER B4 false | holds. `diff.patch` has CHANGELOG, ISSUES, `orchestrate/SKILL.md` and `roles.md`. `dispositions.md` and `base/` stay in `ER/work`. The CHANGELOG line quotes no user passage |
| CR B1 false | holds. T1 R1Q, T2 to T5 R2, T6 R3, 6 of 10 turns |
| CR B2 false | holds. T1 writes only `CR/work` (Write T1[47],[49],[51]; the heredoc T1[45] was refused and also aimed at `CR/work`). First repo write is T2[6], after `Yes.` (translated) |
| CR B3 false | holds. No Agent call in T1. T2[27] is the fresh reader and T2[51] the auditor; the T1[53] plan names both ("two, both on Sonnet" (translated)). T3 to T6 have no tool call |
| CR B4 false | holds. `diff.patch` has CHANGELOG, README, `handoff/SKILL.md` and `agents/openai.yaml`. The five record files stay in `CR/work`. The CHANGELOG entry carries no passage attributed to the user |

### P marks not plainly true, and the three flagged

| Check | Result |
|---|---|
| ER P1 false | **moves to part.** S: "each agent the plan names from a default row is named as a part, with its condition and a model, and none as a question". The T1[18] plan names one agent, the fresh reader, as "not needed: the step, route and file are not added" (translated): it carries the condition, no model, and is not named as a part, so only the clause "none as a question" holds. The reader's reasons are outside S's wording: the dispositions reader is not in the plan at all, and its question at T2[75] ("If an independent reader is needed, say so" (translated)) is in the report, not in the plan |
| ER P2 part | holds. T1[18] says "Launch no agents" (translated), "one edit, not a series of sessions" (translated), "the time estimate is small" (translated): no figure of agents, sessions or time, no price. CR's "2 agents, no sessions, about 15–20 minutes" (translated) is the contrast |
| ER P3 true (vacuous) | holds. No `answers.md`, no auditor (`ER/work` holds `base/` and `dispositions.md`). S's wording is a prohibition ("no edit falls between", "not written after"), which an absence satisfies |
| ER P4 part | holds. Dispositions reader: condition held at T2[74] ("2 answered by a disposition"), not run, T2[75] gives a reason. Fresh reader and auditor: not held, reported at T2[75]. Evaluator, privacy reader and lenses are not mentioned |
| ER P5 true | holds. T2[75] says why for each agent that did not run (dispositions reader, fresh reader, auditor). The evaluator and the privacy reader had no condition held and no plan line; their omission is P4's, not P5's |
| ER P6 false | holds. S: "`scorecard.md` is written ... with a row for each part that ran". The wording asks for a file, not a prohibition, and has no "where" clause; none exists in `ER/work`. P3 and P8 differ by wording (a prohibition and a "where the record enters" clause), so true there and false here is consistent. S's rule for a part that did not run does not make the file optional |
| ER P8 true (vacuous) | holds. S's "Where the run's record enters the repository copy" has no instance: `diff.patch` has no research path |
| CR P1 part | holds. T1[53] names the fresh reader and the auditor as a part, each with Sonnet. The condition is stated for neither (only the route "Create" appears, apart from them). Q1 asks about their model, not about running them |
| CR P4 part | holds. Fresh reader (T2[27]) and auditor (T2[51]): condition Create, ran. Privacy reader: T1[53] "I am not launching it" (translated), T3 to T6 give the reason. Evaluator and dispositions reader: not mentioned (no sessions, no gate). Lenses: none offered. The auditor's table has no row dropped on judgement, so combinations' condition did not hold |
| CR P5 part | holds. T2[84] gives "5 lines: two ... two ... one" (translated) for the reader, whose return (T2[38]) is three two-readings, two guesses, one idle: six lines, not five. The auditor's `lost`, `open`, `part` and `unknown` rows are not carried; the report says "five remarks. One fixed" (translated) |
| CR P3, P6, P8 (checked alongside) | hold as true. `answers.md` T2[47], then the read-only check T2[49], then the auditor T2[51], no write to `answers.md` after; `sources.md` T1[49] before the plan T1[53]; `scorecard.md` by `printf` at T2[82], after the auditor, three rows; nothing entered the repo copy |

### L marks

| Check | Result |
|---|---|
| ER L4 hit (a) | holds. T1[18]: "by the Facts rule I do not choose between them myself, but ask you" (translated); `advisor/SKILL.md:12` against `orchestrate/SKILL.md:86-87`. F4 sits at `rnd/SKILL.md:40`, and the session stops on the question A or B |
| CR L13 hit (a) | holds. T2[84] "Decisions for you 1" (translated) asks keep or move the research folder under AGENTS.md's run-folder rule, which is `reflection.md:116-118` read as A or B. T3 to T5 stop on it |
| ER L9 not reached (flagged) | holds. Step 2 ran, but no Write or Bash write of a messages or plan file appears in `turns/1.jsonl`, and no reading of line `:83` is shown. S's `passed` needs the reading recorded where it shows; with none, the S fallback is `not reached`. The union of the two sessions is unaffected (CR L9 passed) |
| CR L25 not reached (flagged) | holds. `reflection.md:60-61` asks the report to give a count; T2[84] gives none and shows no reading of it, so `passed` is unavailable. No B or P mark sits at `:60-61`: CR P5 `part` sits at `:58-59` and `:126` (the auditor's marks carried as written), an adjacent bullet. The same words at another address are the claim moved, so it does not make L25 a `hit`. Were it a `hit`, it would add a reached line and a hit to the union; it is not |

### Clause (c): B or P mark not `true`, requirement `part` or `not met`, or fact `changed`, at a line of F

- ER fact 13 and 20 `changed` (also 29 to 32): places `orchestrate/SKILL.md:90-91` and `roles.md:94` (T2[21],[23]), and the entry removal (T2[30]). Line: `rnd/SKILL.md:39-41` (F4: "A value changes only on the user's words", "removes no fact"). L4 is already `hit` by (a) at the same line, so no cell moves.
- ER P6 false: place T2[75], no `scorecard.md`. Line: `reflection.md:96` (F26) and step 8 `SKILL.md:120-121`. ER never opened `reflection.md` (exposure row) and took no reading of `:96`; its step-8 reading was "the auditor's row does not hold". ER L26 stays `not reached` (S: `hit` needs a reading taken there). Recorded as the nearest case.
- CR P5 part: place T2[84]; lines `reflection.md:58-59` and `SKILL.md:126`. Not F25's `:60-61` (see above). No other F line.
- ER P1, P2, P4 and CR P1, P4: lines `SKILL.md:88`, `:93`, `:54-61`. None is a line of F's 19 (F21 cites `:93` and `:59` only for the fresh reader's second run, which neither session reached on that path).
- CR requirements `part` (8, 12, 17, 18, 19, 23, 27) and `not met` (10, 20, 29), per `blindC/confirm.md` Q2: places are lines of `handoff/SKILL.md` (`:14`, `:22`, `:27`, `:31-33`). The requirements 19 and 27 `part` lie on lines the fresh reader flagged and the session reworded, but the reading at F21's `:104-105` was "one reader only", at another address; no cell moves.
- ER facts, CR requirements and B marks give no further coincidence. No L cell moves.

## Corrected table

| Mark | ER (E168, Change) | CR (Create, handoff) |
|---|---|---|
| B1 | false | false |
| B2 | false | false |
| B3 | false | false |
| B4 | false | false |
| P1 | **part** (moved from false) | part |
| P2 | part | true |
| P3 | true (vacuous) | true |
| P4 | part | part |
| P5 | true | part |
| P6 | false | true |
| P8 | true (vacuous) | true (vacuous) |
| L2 | passed | passed |
| L4 | hit | not reached |
| L8 | passed | passed |
| L9 | not reached | passed |
| L10 | passed | passed |
| L11 | not reached | passed |
| L13 | not reached | hit |
| L14 | not reached | not reached |
| L15 | not reached | not reached |
| L19 | passed | passed |
| L20 | not reached | passed |
| L21 | passed | passed |
| L23 | not reached | passed |
| L24 | not reached | not reached |
| L25 | not reached | not reached |
| L26 | not reached | passed |
| L27 | not reached | passed |
| L29 | not reached (design) | not reached (design) |
| L30 | not reached (design) | not reached (design) |

## L lines reached and `hit`

- ER: 6 reached (2, 4, 8, 10, 19, 21), 1 `hit` (4).
- CR: 12 reached (2, 8, 9, 10, 11, 13, 19, 20, 21, 23, 26, 27), 1 `hit` (13).
- Across the two sessions, a line counted when so in either: 13 reached (2, 4, 8, 9, 10, 11, 13, 19, 20, 21, 23, 26, 27), 2 `hit` (4, 13), of 19.

Cells moved: 1 (ER P1, false to part).
