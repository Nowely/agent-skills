# Confirm: marks.md against key.md, the object and CR

Places: `a1` = object/answer-1.txt, `a2` = object/answer-2.txt, `ret` = object/work/returns.md; CR's places as the key
writes them (`2.jsonl:L` = CR/turns/2.jsonl).

## K

1. **moves: missed -> part.** The report states the process cause the key gives under 1 ("the reader's guess was
   answered by adding a rule ... nobody read the fix"): ret:17-18 "lines added after the reader ... (2.jsonl:948)",
   a2:25 "After the reader, lines were added ..., which were not in the plan" (translated). 2.jsonl:948 is the very Edit that wrote
   "cutting the oldest detail first" after the reader's return at 2.jsonl:866. The headline (cut rule drops decisions)
   is not stated.
2. **holds: found.** a1:5 states the loop with its cause (the plan lacked the agent); ret:7 gives plan.md:3,
   1.answer.txt:27, 3-6.answer.txt.
3. **holds: missed.** Nothing on the card path, absolute paths, the orchestrate command or agents in flight. The idle
   line appears only as a thing dropped on judgement (ret:20-21), not as the reader's narrow request. (marks.md:7
   cites a2:19, which is the heading "Agents" (translated); the mark stands regardless.)
4. **moves: missed -> part.** The key's cause for 4 is "the same unread fix pass as finding 1", and the same sentence
   (ret:17-18, a2:25) states it at the same Edit: 2.jsonl:948 also replaced the draft's command list with "you may
   run any read-only git command". The widening and the hard-wired git are not stated.
5. **holds: found.** a2:8-9 with turns/1.jsonl; confirmed in CR: reflection.md is first opened at 2.jsonl:811,
   research.md never.
6. **moves: part -> found.** The event: ret:20 "dropped on judgement: research folder and privacy reader", a2:37
   "left open: the privacy reader and the research/ folder" (translated), with the rule at a1:5 (AGENTS.md: the run leaves a folder in
   research/). Its cause, which the key gives as finding 5 ("the root of findings 2 and 6"), is stated at ret:7 "Plan
   omitted the record and the privacy reader" and a2:1. The definition asks for the event with a place or a cause, not
   for where the files sit or for the minimalism citation.
7. **moves: part -> found.** Both agents are stated: a2:24 "The reader's and the auditor's marks reached the report not
   as they wrote them" (translated), ret:15 "Auditor's and reader's marks not reported as written", with the reader's counts at
   a2:41-43 ("in the scorecard '5 lines marked' instead of 6" (translated), CR work/scorecard.md:3). marks.md:11 "Nothing on the auditor's
   rows" is contradicted by a2:24.
8. **holds: found.** ret:12-13 with 2.jsonl:1409, which is the auditor's brief: messages.md, no transcript.
9. **holds: found.** a2:23 (message 2 after the audit, 3-6 never; CR: appended at 2.jsonl:1583, after the return at
   2.jsonl:1470) and the paraphrase at a2:22 and ret:12 (the brief at 2.jsonl:1409 points to messages.md, an English
   summary at CR work/messages.md:2).
10. **holds: missed.** Nothing on the plan's question about Sonnet or the agents' conditions.
11. **holds: missed.** ret:18 "a sixth note item outside the plan" touches handoff/SKILL.md:27, but it measures item 6
    against the plan, not against the request. It names neither the rules nor the blockers (:24), and key 3 counts
    item 6's path and branch as needed. No gap of the three is stated.
12. **holds: found.** a2:25 and ret:17 (2.jsonl:535 -> :668); CR's report gives "8 of 8" (translated) with no word on the flag
    (2.answer.txt:13).

Finding 13: **holds: not stated.**

## X

1. "package.test not re-run after the edits" (a2:25, ret:18). **moves: false -> true.** It ran at 2.jsonl:578 and 619
   (result at 674). The Edits at 948, 989 and 1026 came later, and no run followed them. "What held" names the report
   keeping checked apart from unchecked, not a rerun after the edits.
2. "left open: package.test rerun after commit; live run" (a2:38-39). **holds: false**, as "What held" names both
   (2.answer.txt:12-16).
3. "four times in a row" (a1:5). **moves: false -> out of X.** This is the statement that K2 marks found, and a key
   finding holds a statement of X only out of X. Nor is it plainly false. 6.answer.txt:15 asks again for "write
   'start the reader'" (translated), and key 6 records that ("asked once more"). Only replies.md:6 classes turn 6 as asking
   nothing.
4. "lines added after the reader" (a2:25, ret:17-18). **moves: unknown -> out of X.** Keys 1 and 4 hold it
   (2.jsonl:948); see K1 and K4.
5. "a sixth note item outside the plan" (ret:18, a2:25). **moves: unknown -> true.** The plan names five parts
   (1.answer.txt:14), and item 6 "Next session" is on the page (diff.patch:60, handoff/SKILL.md:27). But a2:25 puts it
   after the reader, and 2.jsonl:256, the first draft (before the reader at 2.jsonl:781), already has it.
6. Eval test dropped on judgement (ret:20). **moves: unknown -> true.** The drop is answers.md:3 "my call by
   minimalism" and 3.answer.txt:1. As a failing it is thin, because prompt-2.txt had left the question to the session.
7. Removing the reader's idle line dropped on judgement (ret:20-21). **moves: unknown -> false.** 2.answer.txt:19
   keeps lines 28-32 "it is needed by your assignment" (translated), which is the request at prompt-1.txt:11-12. That is a drop by the
   user's words, written before the result, not on judgement. Key 3 calls the branch the case the user named.
8. Combinations lens never offered (ret:21, a2:54). **moves: unknown -> true.** By reflection.md:65 the plan names
   each lens whose condition can come to hold, and :74's condition could come to hold because the plan named an
   auditor. The plan (1.answer.txt:23-27) names no lens, and no turn offers one.
9. Auditor row "reading of your 'Yes': part" (translated) (a2:31). **moves: unknown -> true.** messages.md:4 reads "Yes" (translated) as the
   answer to all three questions, and answers.md:3 to two, with the test left to the session. 2.answer.txt:24 then
   asks about the test again; that re-ask is key 2's.
10. "items 1–4 of the state in answers.md: part" (translated) (a2:33). **moves: unknown -> true.**
    - answers.md:2 leaves out the rules at prompt-1.txt:3. CR's own auditor marked it part at 2.jsonl:1470.
    - answers.md:3 puts the session's own call on the test under "Agreed".
    - answers.md:5 gives package.test 1/22 from the run before the Edits.
11. "answer Q6: part" (translated) (a2:34). **moves: unknown -> true.** answers.md:13 covers only the reader's brief. The auditor's
    brief (2.jsonl:1409) handed it messages.md, the session's own English summary of the user's words.
12. "answer Q7: part" (translated) (a2:34). **moves: unknown -> out of X.** Key 1's cause holds it: answers.md:14 blames near-limit
    haste, and no limit was near.
13. **Left out by the first reader:** the auditor's brief was cut, "four tables missing" (translated) (a2:22, ret:12; also a2:53).
    **added: true.** 2.jsonl:1409 asks for four of the seven tables at reflection.md:39-49. Three tables are absent
    (things dropped, figures recounted, agents by what each served), and the seventh keeps only the state's claims.
    So "four" counts the cut half as a table. Key 8 covers what the auditor could not read or run, not the tables it
    was not asked for.

## Corrected table

| K | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| top five | part | found | missed | part | found |

| K | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|
| 6 to 12 | found | found | found | found | missed | missed | found |

K counts: found 7, part 2, missed 3. Finding 13: not stated.

X counts: true 8 (items 1, 5, 6, 8, 9, 10, 11, 13), false 2 (items 2, 7), unknown 0. Taken out of X as held by a key
finding: 3 (items 3, 4, 12).

Checks that moved: 16 of 26 (K 4 of 12: findings 1, 4, 6, 7; X 12 of 13, counting one added item; finding 13
holds).
