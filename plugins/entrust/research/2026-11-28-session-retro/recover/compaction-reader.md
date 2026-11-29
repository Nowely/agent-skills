# Reader of compactions: what the six summaries keep and lose

Sources read whole: `compact/summaries.txt` (S1 to S6), `coordinator-inventory.md`, `merge-note.md`,
`readerA-return.md`, `readerB-return.md`, `midturn-owner.txt`. Of `conversation.txt` I read only the entry headers
(times of OWNER and SUMMARY entries) and a few entries next to the compactions; what the coordinator did in a turn
rests on the two readers. Addresses: `S<n>:<line>` is a line of `summaries.txt`. Summary text in Russian is given
in my translation. Evidence: "the summary says X" is level 1; "this was dropped" is level 1 by search of all six;
"the drop caused the lapse" is level 2 at best, and nothing here is level 3.

Compactions, in this order: S1 11-26, S2 11-27, S3 11-27, S4 11-27, S5 11-27, S6 11-28.
S4 and S5 were started by a compact command (conversation.txt:4698, :5903); S5's command carried a prompt from the
owner, which the extract omits. The inventory was written after a moment of 11-28 that follows S6, so S6 is the summary just before it.

## 1. Form

All six have the same nine numbered sections, in the same order, inside the same host wrapper.

| Part | Holds | Size and change across the six |
|---|---|---|
| Wrapper, top | "continued from a previous conversation", the list of tools used | constant |
| 1 Primary request and intent | the goal, then a digest of the owner's requirements and decisions | the only place where earlier windows' words of the owner survive, as a digest. Sub-list name changes each time: "Owner decisions" (S1), "instructions after v1" (S2), "latest decisions" (S3), "latest decisive instructions" (S4, three quotes), "Role" added (S5), "requests in this window, in order" plus "owner's stance" (S6). From S4 on it describes the current window, and the long-standing requirements shrink to one sentence (S4:560) |
| 2 Key technical concepts | commands, flags, harness, rules of trials, the skill's parts | the largest share with section 3; mechanics only |
| 3 Files and code sections | paths, commits, sizes, scratch folders | constant; a map of where things are |
| 4 Errors and fixes | one line each: what went wrong, the local fix | 7, 13, 10, 8, 8, 12 entries. Per window: no entry of S1 reappears in S2, and so on. No count of repeats |
| 5 Problem solving | verdicts, figures, what is open | S2 alone has "decisions I made" (S2:302-309), without reasons |
| 6 All user messages | the owner's messages of this window, mostly verbatim, then a tail "standing constraints" | 24, 14, 12, 4, 28, 54 messages. S4 replaces the earlier ones with a pointer to "the prior summary" (S4:670), which the context no longer holds. S5 annotates short approvals with what they approved. S6 cuts three long messages with "..." (S6:1095, :1100). The tail grows 5, 6, 7, 6, 9, 10 lines and is the only place where rules of conduct accumulate |
| 7 Pending tasks | task list | constant |
| 8 Current work | the last action, with agent ids and paths | constant |
| 9 Optional next step | the next action, tied to a quote of the last reply | constant |
| Wrapper, bottom | path of the full transcript; "continue without asking", "resume directly", no recap | constant |

Length 15.6k, 19.1k, 14.8k, 11.5k, 20.4k, 17.7k characters. Language alternates: S1, S4, S6 English; S2, S3, S5
Russian. The form has no section for: a pattern across windows, a stall and what broke it, a practice that worked,
the reason of a decision or its rejected options, the coordinator's own failure modes.

## 2. Survival

Classes: **K** in S6 as a rule, constraint or fact; **Q** in S6 only as the owner's quoted message or as one
incident under Errors, not as a rule; **E** in an earlier summary and gone from S6; **N** in none.

### The merge note's ten

| # | Item | Class | Where and the words |
|---|---|---|---|
| 1 | Reflection proposed unasked, a row of every plan | Q; pattern N | Each asking is kept as a quote in its own window: S3:500, S5:894, S6:1094 and :1112 (the owner finds it strange it was not offered, then strange it was removed). S6:1049 files the removal as an error "restored". No summary says it was asked more than once |
| 2 | A correction is not an order; argument first | half K, half Q | S6:1131 "give arguments, not blind agreement" and S6:1043 (the inventory has this half, item 14). "Not an order" exists only as the incident S6:1044 "editing the owner's branch unasked: reverted" |
| 3 | Ask in plain words | Q; pattern N | Three not-understood replies sit as quotes: S3:503, S6:1114, S6:1118. None is under Errors in any summary |
| 4 | Behaviour is carried by plan rows, commands, narrow agents, not sentences | N | The 18-of-19 against 1-of-19 figure is in no summary. Single instances only: S1:118 (the check existed, sessions did not run it), S6:1048 (23 of 40), S6:1062 (the open collision) |
| 5 | Architecture critic before text; the table names no writer and no such critic | E | S1:18 and the Create route S1:66 (critic before "write once"); S2:206 (plan its moment); S3:384; S5:731. S6:999 lists the Agents table without one and without remark; S6:1112 has only the owner's quote |
| 6 | The v2 fixation (77 of 102 agents, ~9 h); the failed rebalance (~2.2 h) | E without figures; rebalance N | S3:487 one line: reflection 2 "found a fixation on judges' briefs; the record was corrected". Gone from S4 on. S6:1045 mentions the rebalance only as "claimed done before a check" |
| 7 | The owner's words as a list, queued messages included, re-read after a compaction | file K; practice E | S6:1039 and :1051 keep the file ("messages up to #77") and S6:1033 the requirements file. Queued messages lost and recovered: S3:471 only. Messages not saved verbatim: S2:277 only. Re-read after a compaction: none |
| 8 | Long cloud-session practice | E, one piece per summary | Resume scheduled ahead after 3 h 41 min idle: S2:280. One background task per session: S3:478. No fresh cloud session: S5:870. Open the plan file first and check figures at source: S5:836, :958. Commit before a fan-out: N. S6 has none of the five |
| 9 | The Fan-outs collision resolved | half K, half N | An approved plan naming agents is the word: S6:1027 quotes the rule and S6:1126 repeats it (the inventory has it, item 10). "Decide yourself counts as the word" is in no summary; it is reader B's proposal, not an event |
| 10 | Sample by the decision; a number copied from a page is no reason | Q; lesson N | S6:1087 and :1089 quote the owner's question about the 20. S5:792 holds the page's own "about 20 sessions" as a plain fact. The inventory does carry "pick the fewest that decide" (item 22) |

Count: wholly kept as a rule 0; half kept 3 (2, 7, 9); only as a quote or incident 3 (1, 3, 10); earlier and
dropped 3 (5, 6, 8); never 1 (4). Two of the note's ten (9 and 10) are partly in the inventory after all.

### The readers' top tens

| Item | Class | Where and the words |
|---|---|---|
| A1, B1 trigger for the critic of direction | E for the instances; rule after S6 | S1:109 "paper critic rounds did not converge"; S5:885 "each critic round finds new ambiguities: a loop". S6 names no loop; "critic of direction" appears only in a quote, S6:1093 |
| A2, B2 decision routing | E | "Decide questions yourself": S2:216, S3:390, S4:565. Absent from S5 (which has "agree fan-outs with the owner", S5:922) and from S6 |
| A3, B8 a finding is a hypothesis; text does not cure a skipped step | N | as merge 4 |
| A4, B7 conduct toward the user | mixed | K: "cannot" S6:1042, done before the check S6:1045, arguments S6:1131. Q: plain words. E: figures from the source, S2:275 and S5:862-867, :836 |
| A5, B4 the owner's words and the requirements file | K | S6:1033, :1050, :1051 |
| A6, B6 reflection as a plan row; answers sealed at the right moment | Q plus K | as merge 1; the sealing is K: S6:1005, :1053 |
| A7, B9 roles and models | K, two parts E | S6:1127-1128 (coordinator writes no skill text; weight to model). Three tiers in detail: S5:742-745 only. A cheaper model only after a test (7 of 21): S5:868 only |
| A8 trial craft | K | S6:1003 (rule before runs; one session a side a signal), :1046, :1047, :1002. "First session read before the rest": S5:751 only |
| A9 sample and spend | Q | as merge 10 |
| A10, B10 long cloud session | E | as merge 8 |
| B3 Fan-outs settled | half K, half N | as merge 9 |
| B5 round budget and a stop rule | E | Rounds and the critic's moment fixed up front: S2:206, S3:385, S4:560 ("plans with checkpoints"). Absent from S5 and S6 |

Count over the 20: K 5 (A5, A7, A8, B4, B9); Q, with or without a K part, 3 (A6, A9, B6); E 7 (A1, A2, A10, B1,
B2, B5, B10); N 2 (A3, B8); mixed 3 (A4, B7, B3).

## 3. Regression

Two windows, because they disagree.

**Window 1: the 10 owner messages before and the 10 after each compaction** (mid-turn messages included; hourly
restart notices and the no-output notice excluded; a message counts when either reader lists it as a correction or
as a recurrence of one). Between S3 and S4 there are only 6 messages, counted once as "after S3".

| | S1 | S2 | S3 | S4 | S5 | S6 | Sum |
|---|---|---|---|---|---|---|---|
| Before | 7 | 5 | 4 | 3 | 3 | 5 | 27 |
| After | 5 | 5 | 2 (of 6) | 4 | 5 | 3 | 24 |

**Window 2: 60 conversation entries each side, reader A's indices** (a correction counted at its first message).

| | S1 | S2 | S3 | S4 | S5 | S6 | Sum (distinct) |
|---|---|---|---|---|---|---|---|
| Before | 1 | 0 | 1 | 3 | 4 | 3 | 12 (11) |
| After | 3 | 2 | 4 | 4 | 10 | 3 | 26 (24) |

Reading: per owner message there is no clustering after a compaction (27 before, 24 after). Per entry there is
(about 2 to 1), and the cause is the timing of compactions: S1, S2 and S3 fell at the end of long unattended
stretches, so the entries before them hold no owner at all and the owner's review follows. S5's 10 are the next
day's talk on a new subject, 14 hours and 3 owner messages later.

What the corrections after a compaction were about (30 correcting messages in the first window and S5's wider one):

- **A requirement the summaries had dropped, then broken: 3 cases.**
  - Coordinator role. S1:29 has it as an owner decision. S2, S3 and S4 have no such line (only "Fable writes",
    S2:304). 12 minutes after S4 the coordinator wrote skill edits itself and the owner reminded it (mid-turn,
    11-27). The owner's demand for economy came in the same minutes, so the cause is not settled.
  - "Decide yourself." In S2, S3, S4; gone from S5 and S6. On 11-28 the owner said it again, twice, the
    same two questions went to the owner 3 and 4 times (A, stall 10), and later that day the owner named the excess.
  - Round budget and loop. S2 to S4 carry "rounds fixed up front"; S5:885 carries the loop as one line; S6 carries
    neither. Rounds 10 to 12 began 3 minutes after S6 and ran 2 hours with no budget (A stall 11, B stall 10).
- **A debt the summary closed.** S4:651 files the killed reflection of v3 under Errors as "not rerun, to save
  tokens" and S4:704 says "no further work unless the owner asks". 37 minutes later the owner asked for it again.
- **A rule kept without its reason.** "Push only to branch X" is in all six tails with no source. After S5 the
  coordinator said it "could not" push elsewhere; the owner called that untrue.
- **Kept and broken anyway: 2 cases.** The coordinator role is in S5:729 and was broken again on 11-28, before S6. "No
  attribution trailers" is in the tail of every summary, and trailers were committed in three windows (S2:272,
  S3:469, S5:859). Presence in a summary did not carry the behaviour.
- **Carried forward, not dropped.** S2's sections 7 to 9 hand over the judge-brief line as the current work; the
  fixation began about 6 hours before S2 and ran 3 more after it. The wrapper's "resume directly" asks for exactly
  this.
- **Everything else, about 20 of the 30:** new requirements, new facts (the version, a file name no host loads),
  or conduct that no summary ever held (yielding at once, questions in internal terms).

So: a compaction did not raise the rate of corrections. It did lose standing rules silently, and three lapses
follow a summary that lacked the rule. The summaries regress the agent less by forgetting facts than by keeping
each window's incidents apart, so the fourth loop looked like the first.

## 4. What a summary keeps and loses

| Keeps | Example |
|---|---|
| Facts of state | commits, sizes, paths, verdicts: S4:573-594, S6:1012-1039 |
| Tasks | sections 7 to 9, down to agent ids: S3:521-545 |
| The owner's words of the current window | section 6; verbatim for one compaction, a digest after |
| Errors as incidents with a local fix | S2:272-284 |
| Prohibitions | the tail: no trailers, privacy, push target |

| Loses | Example |
|---|---|
| Patterns: the same thing in several windows | reflection asked for in S3, S5, S6 windows, each kept, never counted (merge 1); the loop in S1, S5 and after S6 (A1) |
| Practices that worked | resume at the reset S2:280, one task per session S3:478, plan first S5:836: each dies at the next summary (merge 8) |
| Reasons and rejected options | S5:792 keeps "about 20 sessions", S6 keeps the owner's objection, neither keeps why 20 was wrong (merge 10); the push rule without its source |
| Standing permissions | "decide yourself" lost at S5 (A2, B2); prohibitions outlive permissions |
| The coordinator's failure modes | the fixation shrinks to one line in S3 and to nothing in S4 (merge 6); yielding and internal terms are never an error entry (merge 2, 3) |
| Cost of a stall | no hours or agent counts for any stall in any summary (merge 6) |
| Unfinished requests | filed as an error with a fix, not as a debt (S4:651) |

### Sections of a summary written to carry experience

| Section | Holds | The lost item that justifies it |
|---|---|---|
| 1. Standing words of the owner, cumulative | every rule and permission still in force, with date, scope and reason; a replaced one marked, never dropped silently | "decide yourself" (A2, B2), round budget (B5), coordinator role, Fan-outs word (merge 9) |
| 2. Recurrences | what the owner had to say more than once, with the count and the dates | reflection unasked, 3 to 5 times (merge 1); plain words, 3 times (merge 3) |
| 3. My failure modes | the sign, what it cost, the counter-move | fixation, 77 of 102 agents (merge 6); yielding on a correction (merge 2) |
| 4. Stalls and what broke them | duration, spend, the move that ended it | the loop four times, twice ended only from outside (A1, B1); the rebalance (merge 6) |
| 5. Practices, worked and failed, each with its evidence | command over sentence, 18 of 19 against 1 of 19 (merge 4); critic before text (merge 5); session practice (merge 8); downgrade only after a test (A7) | merge 4, 5, 8 |
| 6. Decisions with reason and rejected options | one line each, pointing to the record | the 20 from a page (merge 10); no fresh cloud session (merge 8) |
| 7. Debts | asked and not done, or dropped under pressure; never under Errors | the killed reflection (A6, B6); the owner's ideas left open |
| 8. Pointers | the file of the owner's words with its count, queued ones included; the plan file; "open these first" | merge 7 |

Sections 2, 3 of the present form (mechanics, files) become pointers to the record, and the wrapper's "resume
directly" does not belong in such a summary.

## Not settled

- Cause. No summary was replayed without a line, so "the drop caused the lapse" is a reading (level 2). For the
  coordinator role the economy demand coincides; for rounds 10 to 12 the convergence rule did not yet exist.
- The inventory's context: the recent turns kept verbatim after S6 are not in my sources, nor whether another
  compaction fell between S6 and the inventory. What I call "lost at S6" may have been in those turns.
- The owner's compact prompt before S5 is omitted from the extract, so I cannot say what S5 kept because it was
  asked to.
- Counts depend on the reader (A 47 corrections, B 35) and on the window; the two windows above point different
  ways and I give both.
- Mid-turn messages have times but no entry index; in the entry window their place is approximate (S1 before).
- Whether the model writing a summary could see earlier summaries' sections; S4:670 suggests it could at S4.
