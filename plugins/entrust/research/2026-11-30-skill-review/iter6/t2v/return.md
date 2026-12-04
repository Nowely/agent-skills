# T2v return: the meanings reader's 20 findings checked against rnd at e7576fc

## What I used

- **rnd text.** Read with `git show` at e7576fc and at 9d2c878. Between them, three commits change rnd:
  - 2e966bc: check.mjs only;
  - b627fcc: SKILL.md and reflection.md;
  - 612a802: SKILL.md, reflection.md and writing.md.
  research.md is unchanged.
- **The owner's decisions.** I read three sources:
  - items 36-39 of the research folder's messages.md;
  - the 11 `questions` of iter5/review/review.json, numbered Q1-Q11 in record order, which is the numbering item 37 uses;
  - plugins/entrust/DECISIONS.md at e7576fc.
- **Items 40-41.** The research folder's messages.md ends at item 39, so I read items 40-41 in the run directory's
  messages.md. Item 40 approves plan 8 and item 41 approves this check and a fix of the update's cost. Neither decides
  a finding.
- **Recommendations the owner took.** In item 36 the owner took every recommendation the review's questions carried:
  - Q1: keep the gate;
  - Q2: `link`;
  - Q3: `return-list`;
  - Q8: `reader-checks`;
  - Q10: `keep-narrow`;
  - Q11: `three`.
- **Line numbers.** Places are at e7576fc unless marked "old".

## Marks

| # | Mark | Place at e7576fc | Acts wrongly |
|---|---|---|---|
| 1 | fixed since b627fcc (owner: item 37 Q5) | SKILL.md:21; reflection.md:150-151 | — |
| 2 | fixed since 612a802 | writing.md:9 | — |
| 3 | confirmed in part (half fixed since b627fcc, Q2) | SKILL.md:99, :120-121, :128; reflection.md:73 | no |
| 4 | confirmed in part | SKILL.md:32, :89; reflection.md:13-15, :46, :136-138 | no |
| 5 | confirmed | research.md:131-132 against :81-93 and SKILL.md:94-102 | no |
| 6 | decided (D25; item 37 Q4) | SKILL.md:62, :131; reflection.md:16-17 | — |
| 7 | confirmed in part | SKILL.md:63, :91-93; research.md:156-157; reflection.md:161 | no |
| 8 | refuted | SKILL.md:109-112; claude/references/external.md:89-91 | — |
| 9 | refuted | research.md:97-99, :112-113 | — |
| 10 | confirmed in part | SKILL.md:48-49, :64, :95; reflection.md:86-88 | no |
| 11 | decided (D2, D9) | reflection.md:90-93, :101; SKILL.md:100-101 | — |
| 12 | decided (Q3 `return-list`, item 36) | SKILL.md:78-80 | — |
| 13 | refuted (and D7) | reflection.md:86-87, :99, :150-156 | — |
| 14 | confirmed | research.md:33-34; SKILL.md:96-98; reflection.md:99 | yes |
| 15 | confirmed | SKILL.md:147; reflection.md:136-141 | no |
| 16 | confirmed, and wider than stated | SKILL.md:138-147; reflection.md:72-75, :81-82, :128 | yes |
| 17 | confirmed in part | SKILL.md:132-135 against reflection.md:76-77 | no |
| 18 | confirmed in part | research.md (unchanged) | no |
| 19 | confirmed | SKILL.md:48; writing.md:36; reflection.md:90-91, :118, :146; research.md:8, :86, :128, :131 | no |
| 20 | confirmed in part | research.md:4-5, :9-13, :151; reflection.md:6-8 | no |

## Why each mark

**1. Fixed since b627fcc.**
- SKILL.md:21 now says "changes no file of the skill".
- The record now covers Research: reflection.md:150-151 says "on Research the skill it studies". So `scorecard.md` and
  the rule now have a place in the record.
- This follows the owner's pick at item 37 Q5 (review Q5, SKILL.md:21 old).

**2. Fixed since 612a802.**
- writing.md:9 now says "rewords or moves a line, and removes one only as [Facts] allows", the change the finding asked
  for.
- One gap is left, not a defect:
  - Facts (SKILL.md:36-42) has no rule of its own on removing a line.
  - The rule that a removal needs the user's word is step 6's (SKILL.md:120-121), and the gate enforces it.
  - So a removal made on a reader's finding ends with the user, not in a loop.

**3. Confirmed in part.**
- Fixed since b627fcc:
  - "exported answer bundle", "source record", "synthetic actor" and "owner" are gone from steps 6-7;
  - step 6 now links review's check of an export (SKILL.md:123-124), and step 7's parenthesis is gone (:126);
  - the owner decided this at Q2 (`link`), through item 36, and at item 39 declined to restore them.
- Still stands: Terms (SKILL.md:24-34) defines none of the following, against writing.md:14 ("one word for one
  thing").
  - The user's word is named three ways: "the user's saved words" (:120), "attributable decision" (:121, and
    reflection.md:73) and "attributable words" (:128).
  - The list is named three ways: "saved list of what goes" (:120-121), "approved removal-list item" (:128), and in
    step 2 "saved in the messages file with the user's word on it" (:99).
- Acts wrongly: no. Step 7 ties its words to step 6 ("as step 6 says", :128), so the agent can map one name to the
  other.

**4. Confirmed in part.**
- Still stands:
  - the run directory is "temporary, outside the repository" and has no location (SKILL.md:32);
  - the step-2 file has no name (SKILL.md:89). It is called "the messages file" at :99 and reflection.md:13, and
    "step 2's file" at SKILL.md:144;
  - the transcript is read "where the host keeps one" (reflection.md:46, :136-138), and rnd links no adapter page for
    a session's transcript.
- Overstated: "every Retro" must guess.
  - A retro in the session that ran has all three in context, and step 9's "a retro on this session" (SKILL.md:147)
    invites that.
  - Only a retro in a later session has to guess.
- Acts wrongly: no. A retro starts only when the user asks, so the agent can ask the user for the paths. The auditor
  also returns what it could not read (reflection.md:68).

**5. Confirmed.**
- research.md:131-132 is unchanged.
- Neither the plan's list in step 2 (SKILL.md:94-102) nor the rule's list (research.md:81-93) has an item on how
  `unknown` counts.
- The closest, research.md:86-87, says how uncertainty "will be reported", not how it counts.
- Requirement 25 of the review record asks the plan to say this beforehand.
- Acts wrongly: no. The default (`false`, :132) leaves no verdict undecided. The cost is that the user never sees the
  choice.

**6. Decided.**
- D25 (item 37 Q4; review Q4 at SKILL.md:62) says no fresh agent reads a Research answer, so the row stays "Create;
  Change; a retro" (SKILL.md:62).
- Step 8 starts the reader only "when the request reader's row holds" (SKILL.md:131), so step 8 reads one way.
- "or on Research the answer" (reflection.md:17) serves a retro of a Research session. The "at step 8 as it stands"
  beside it (:16) is loose wording, nothing more.

**7. Confirmed in part.**
- Still stands:
  - The condition is stated twice: in step 2 (SKILL.md:91-93) and in the privacy reader's row (:63). That goes
    against writing.md:15 ("A fact has one place").
  - "leave the machine" has no limit. Whether handing run-directory files to one's own agents, or to an external
    worker on another provider, counts as leaving reads either way.
- Refuted: the claim that there are two readings over explicit authorization.
  - The privacy reader's marks do not clear material on their own.
  - Each `private` line "goes, or is put to the user" (reflection.md:161), and that is the explicit authorization
    research.md:156-157 asks for.
- Acts wrongly: no. The cautious reading costs at most an extra privacy read.

**8. Refuted.**
- Step 4 (SKILL.md:109-112, unchanged) links Claude's adapter, and that page settles both readings.
- Claude's check "runs the shared common rules and Claude-specific rules" and takes `--installed`
  (claude/references/external.md:89-91).
- So a skill aimed at Claude and Codex gets the common rules under either reading:
  - inside Claude's check;
  - or again from check.mjs.
- Whichever command runs is the one that takes `--installed`.

**9. Refuted.**
- research.md:97-99 allows a restriction when "the user asks for it or the approved comparison requires it", so it is
  not true that nothing may be restricted.
- :112 offers simulation in place of a stop.
- :113 makes the practical run an exception: it "keeps its actual permissions".

**10. Confirmed in part.**
- Still stands: reflection.md:86-88 restates the offer of SKILL.md:48-49 and :95, against writing.md:15.
- Not a contradiction:
  - SKILL.md:64 makes a lens's condition "its row in reflection.md holds".
  - It links the section that opens with the scorecard exclusion.
  - So an agent that checks the condition reads the exclusion too.
- Acts wrongly: no.

**11. Decided.**
- D2: the fresh reader reads once, and the round is kept for a round whose regressions are half its findings or more.
- D9: the round, its regressions and the stop after such a round belong to rnd. D9 rejected two options:
  - a second critic start "when the fresh reader runs twice";
  - a `default` start of the critic.
- So rounds with no step that makes a second one is the owner's design. Rounds come from work that iterates, and step 2
  (SKILL.md:100-101) names where that work stops.
- "before step 3" (reflection.md:101) reads one way, beside "with no pass before the user answers".
- What remains is style: the cell packs two conditions.

**12. Decided.**
- Review Q3 (SKILL.md:76 old): the owner took `return-list` through item 36, and b627fcc applied it.
- SKILL.md:78-80 now:
  - lets the named edit run by steps 3, 4 and 6;
  - "neither starts an agent or a session" (:79), so the text reads one way;
  - returns the gate's list unanswered.
- Q3's own context weighed this against D12 (the auditor on every Change). The owner took the variant that runs no
  agent.

**13. Refuted.**
- With no record, both readings lead to the same action:
  - no rows means no "last two runs" with nothing taken, so the lens exclusion (reflection.md:86-87) excludes nothing;
  - a source with no row meets prior art's condition (reflection.md:99), so prior art is offered.
- That files stay in the temporary folder where the rules keep no record is D7.

**14. Confirmed.**
- research.md:33-34 asks for prior work before "a new skill, procedure or unfamiliar solution" settles.
- The only ways in are:
  - step 2's sources bullet, "on Create" (SKILL.md:96-98);
  - the Research route.
- The prior art lens (reflection.md:99) covers a Change made because of a source, not a Change that brings an
  unfamiliar procedure.
- Requirement 23 of the review record asks for prior work to be read before a design settles.
- Acts wrongly: yes. On such a Change, the agent settles the design without the survey.

**15. Confirmed.**
- SKILL.md:147 is unchanged.
- In a retro run in the same session, two agents repeat step 8's work with the same questions:
  - the auditor reads its list "of that session" (reflection.md:136-138);
  - the request reader reads the same session (:140).
- Nothing says what a same-session retro adds beyond reflection.md:132's opening.
- Acts wrongly: no. It costs two agents on a retro plan the user approves, and no result goes wrong.

**16. Confirmed, and wider than stated.**
- Step 9 (SKILL.md:138-147) still lacks:
  - the scorecard file (reflection.md:128: "The report names the file");
  - the count of `answers.md`'s departures (reflection.md:81-82).
- 612a802 added a third report item outside step 9: the file that holds the marks on matters the user already decided
  (reflection.md:72-75).
- The "same item twice" (:144-145) is an overlap, not a repeat: its second half adds each part of the plan from the
  file.
- Acts wrongly: yes, slightly. A report built from step 9's list leaves these out.

**17. Confirmed in part.**
- Exact duplicate: how to handle findings, at SKILL.md:132-135 and reflection.md:76-77.
- Near-duplicates:
  - "never the expected answer": SKILL.md:46 and writing.md:35;
  - the judgement override: SKILL.md:67-68 and writing.md:37.
  - writing.md states both as rules for any skill rnd writes, rnd included.
- The readers' independence appears three times (reflection.md:18, :50-51, :140-141), each for a different agent or
  route.
  - The finding is right that :18 never applies at step 8, where the request reader runs first.
  - :18 does apply in a retro, where the auditor goes first.
- Acts wrongly: no. The copies agree.

**18. Confirmed in part.**
- research.md is unchanged.
- The theme "claim no more than the evidence shows" recurs at :42, :49, :58, :64-65, :68-69, :82-83, :102, :138 and
  :151. By writing.md:12 these would become one concept.
- Not shown: whether the model already holds these caveats unprompted.
- Refuted: the three "said twice" pairs. Each pair sits at a different stage, with a different object:
  - :59 is inputs before the run; :114 is feedback during it;
  - :73-74 is choosing controls; :121-122 is recording delivery;
  - :28-29 is an exploratory question; :149-150 is the confirmatory analysis.
- :18, :53 and :148 are the unit, the selection and the pilot: related, and distinct.
- Acts wrongly: no.

**19. Confirmed.**
- `default` is a launch mode at SKILL.md:48, while writing.md:36's "A default rule" covers offering too.
- "pass" means three things:
  - a round's edits (reflection.md:90-91);
  - an evaluator's "confirmed pass" (research.md:128);
  - the opposite of a failure (research.md:131).
- "budget" (research.md:8, :86) is undefined beside a plan with no price and no token limit (SKILL.md:102; D5).
- "the observation of a Change" (reflection.md:118, :146) is undefined.
- Acts wrongly: no. Each sense is fixed by its context. The nearest risk is a price recorded as the rule's budget,
  which step 2's "no price and no token limit" works against.

**20. Confirmed in part.**
- These stand as lines no step uses:
  - research.md:4-5, a path that exists only in the repository, on an installed page;
  - reflection.md:6-8, a contents list;
  - research.md:151, the hash caveat.
- research.md:9-13 mostly repeats the heading order.
- Refuted for the rest:
  - research.md:5-6 is a rule, not history: results under an earlier method do not count under this one.
  - reflection.md:103-104 carries the critic of direction's question, which its row lacks. It also keeps the critic's
    reading list apart from the two lenses its condition names (D17).
  - writing.md:39-40 ties the fresh reader to the concern it serves.
- Removing any of these lines needs the user's word (writing.md:50, and the gate).
- Acts wrongly: no.

## Counts

| Mark | Count | Findings |
|---|---|---|
| confirmed | 12 | 5, 14, 15, 16 and 19 whole; 3, 4, 7, 10, 17, 18 and 20 in part |
| refuted | 3 | 8, 9, 13 |
| fixed since | 2 | 1 (b627fcc), 2 (612a802) |
| decided | 3 | 6 (D25, item 37 Q4), 11 (D2, D9), 12 (Q3 `return-list`, item 36) |

- **Confirmed findings that make an agent act wrongly: 2 of 12.**
  - 14: a Change that brings an unfamiliar procedure skips the review of prior work.
  - 16: step 9's list leaves out three report items.
- **The other 10 confirmed findings cost reading or an agent's time, not a wrong action.**
- **Partial marks.** Some findings hold parts that take another mark:
  - part of 3 is fixed since b627fcc;
  - parts of 7, 10, 17, 18 and 20 are refuted.
- **ISSUES.md.** E220 lists findings 3-20 as unchecked. This return gives each one's state.
