# Verifier Q return: the fixes after cafbb8d against the quality critic's findings

Read: D/quality-return.md, D/execQ-brief.md, `git diff cafbb8d..HEAD` (7 commits, 79d27c2 to c4961ae), SKILL.md and the
changed references at HEAD. I ran `check-skill.mjs` (ok, 12 of 12, body 19922/20001 characters) and
`rnd/scripts/check.mjs --installed` (ok, 8 of 8). Paths are under `plugins/entrust/plugin/skills/rnd/`.

## Table

| Id | Mark | Place, or what is missing |
|---|---|---|
| B1 | fixed | Every link to the stub is repointed: SKILL.md:132, :149 (both), :155; critics.md:99; checks.md:100, :206; reflection.md:28, :33, :106; plan.md:83 is in-page. `grep` finds no `../SKILL.md#a-correction`. critics.md:99 "whose item 3" now lands on plan.md item 3; "Past its limit" lands on the paragraph that holds the limit. Departure recorded: research README.md (f). The coordinator's decision (stay in plan.md) is followed. |
| B2 | fixed | SKILL.md:46-59: the three cases in order, rule 1 stops "even when an edit is named", rule 2 the edit and two commands, rule 3 reading and a reported answer. Two residues are under item 2 (A). |
| S1 | fixed | SKILL.md:70-71 saves the user's messages in step 1; critics.md:164-165 "or on Research the plan alone, with the messages file that step 1 saved". |
| S2 | fixed | SKILL.md:18 "changing none"; :83 "a request that also asks for an edit takes Change". The latter sits in step 4, after steps 1 to 3 (item 2, F). |
| S3 | fixed | Reader before the answer's delivery in step 4; "put its marks into the result, whose first two bullets do not apply" names the bullets. A new gap in the delivery sentence is under item 2 (C). |
| S4 | fixed | SKILL.md:58-59 "Do the independent authorized work, then return an unclear decision". |
| S5 | fixed | SKILL.md:48-49 "the scope is what they show, and what the parent adds is a claim". What is done with a claim beyond the paths is unsaid (item 2, E). |
| S6 | fixed | checks.md:34, :37 "check, and each practical run" and "check or a practical run"; research.md:16, :47 "practical run(s)"; no "practical check" or "practical observation" left. The rule now names the run. |
| S7 | fixed | analysis.md:107, :122 "a scope passed as the standing rule says". |
| S8 | fixed | SKILL.md:74-75 "Show the plan, on every Research ... the reader of step 4 among them"; research.md:11-12 carries the same approval clause. |
| S9 | fixed | research.md:16-19 names [the sessions], [what a check may spend] and the blind reader and confirmer. One new tension is under item 2 (B). |
| S10 | fixed | SKILL.md:38-39 "and blockers, all blockers in one message". Wording is redundant ("blockers, all blockers") and still lets the four kinds read as one message or as separate ones. |
| S11 | fixed | checks.md:38-40 one sentence, condition last, "support the contrast". |
| S12 | part | critics.md:22-24 adds `unknown` ("is no member of a set") and :192-195 says "becomes". Missing: what "false" is in the sets `met`/`not met` and `carried`/`lost`. The only counting rule now stands at checks.md:126-127, in test cases item 2, written for `true`/`false` statements; critics.md:24 links to it for every set. Also the confirmer: critics.md:23 "does not open it" against :192-193 (item 2, D). |
| S13 | fixed | SKILL.md:4-8 third person, one list. |
| S14 | part | Done: SKILL.md:7 "reviewing code, a pull request or a change to a skill's text". Not done: "say what the research decides". Against the finding: the description now says "finds why a skill failed or how it works" (item 3). |
| S15 | fixed | plan.md's paragraph cut; SKILL.md:72-73 names the three kinds. The "by the question" clause left SKILL.md; it stands at research.md:43 and checks.md:10-11, and SKILL.md:70 still has "its kind". The paragraph's content stands at research.md:47-49 and :105-106. |
| S16 | fixed | SKILL.md:77 ends at "using that method"; the removed sentences stand in research.md (:39, :45-46, :92-96). |
| S17 | fixed | SKILL.md:74 "what step 1 found". |
| C1 | fixed | The sentence is gone from SKILL.md; research.md:15-16 still says "actual permissions". |
| C2 | fixed | The stub and the clause in step 10 are gone; each stands once, critics.md:174-175 and plan.md:151 (item 1). |
| C3 | fixed | SKILL.md:227-229 names the two returns and links them; critics.md:172-173 and reflection.md keep the handling. |
| C4 | fixed | checks.md owns the rule; critics.md links it; the duplicate in checks.md:142 is cut; README (b) reads "unsaid, it counts as `false`". |
| C5 | fixed | checks.md:201 and :206 "none, shown by the log". |
| C6 | fixed | SKILL.md:57-58 "by itself a model name, an upper bound or an instruction to investigate authorizes no agent, session or edit". |
| C7 | not fixed | SKILL.md:84-85 is unchanged: still a privacy sentence about "a record" with no statement of what Research records or where. No skip reason is visible in the diff. |
| C8 | fixed | research.md:5-6 "which exists only in this repository's checkout"; :8 "On the Research route". |
| C9 | fixed | research.md:11 "(the reader of the user's words excepted)". |
| C10 | fixed | critics.md:178 "on Research the plan lists it, and how it starts, with the other agents". The table at :55-60 still has no Research column; the finding asked only for the clause. |
| C11 | fixed | checks.md:101 links [what a check may spend]; hosts.md:20 "the check script and the `--against` command". |
| C12 | fixed | plan.md:154 plain apostrophe. |

Counts: fixed 29, part 2 (S12, S14), not fixed 1 (C7), made worse 0.

`part` and `not fixed`, in full:

- S12: the count of `unknown` in the sets other than test-case statements (`met`/`not met`, `carried`/`lost`) is not given; "counts as `false`" has no meaning there.
- S14: the research the skill takes is not said to decide anything; "how it works" was added to the description.
- C7: no sentence says what Research records or where.

## 1. Rules and sentences removed from SKILL.md

- The stub "Follow a correction when the sheet or text misses what the user wants. Words of the user that do not fit the design are asked about, never read to fit." The definition and item 1 stand at plan.md:145-153. A model following SKILL.md meets it only through the four links (Create step 4, step 8 twice, step 9) or plan.md itself, which SKILL.md opens only for a plan file (SKILL.md:43-45) or a close-out. For a plan that is a message, a user's reply that adds a condition (a correction by plan.md:146-148) has no pointer from SKILL.md. Partly met: stands, but a model may not reach it when it needs it.
- "the return is a correction only by the user's reply" (old step 10): stands at critics.md:174-175 and plan.md:145-146, and step 10 links the reader's section. Met.
- "Tool and platform permissions still apply.": stands only as "actual permissions" in research.md:15-16 and checks.md ("Respect actual permissions"). Not stated for Create or Change; an agent holds to them untold. Met in effect.
- Step 3, "Preserve attempts, failures, uncertainty and material differences in conditions. Report only contrasts the evidence supports.": stands at research.md:39, :45-46, :92-96; step 1 has the model read research.md and step 3 says "using that method". Met.
- Step 4 "Deliver the answer ...": the verb is gone; see item 2 (C).
- Result bullet 5, "marked `missing` or `part` ... report each `unknown` ... as unverified": the marks stand at critics.md:172-173 and the table at reflection.md:56; "each `unknown` as unverified" stays. Met through the links.
- plan.md's paragraph "For research or evaluation, select the protocol by the question ... Record available, selected and delivered ... unknown remains unknown": stands at research.md:43-49 and :105-106. A Create or Change plan with an evaluation inside no longer meets it on plan.md, but Research is the route that takes it.
- "with or without an edit" (description) and "without necessarily changing one" (line 18): replaced by "changing none"; consistent with SKILL.md:82.
- "by the question" (step 1): stands at research.md:43 and checks.md:10-11. Met.
- critics.md "The plan's rule states before any run how `unknown` counts toward the verdict; unsaid, it counts as `false`": stands once at checks.md:126-127 and is linked from critics.md:24. For the sets that are not test-case statements the link leads to a text that does not speak of them (S12).

## 2. New contradictions, double readings and steps a model could not perform

A. A child with no user and an instruction to investigate (the case B2 asked about).
SKILL.md:54-55 "With no scope claimed, an instruction to investigate authorizes reading and a reported answer, and no agent or session." Against SKILL.md:74-76 "Show the plan, on every Research ... Wait for the user's word" together with :46 "When no user can answer, your return stands where a step says to tell the user", and :80 "Start [the reader] ..." (an agent). Reading one: the child shows the plan as its return and stops. Reading two: it reads and answers. :59 "If no judge reads it, say so in the result" covers the reader only on reading two.

B. research.md:11 "judges (the reader of the user's words excepted)" against research.md:17-19 "a statement it marks takes the blind reader and the confirmer of [test cases] item 4". Both are judges, and SKILL.md:74-75 lists only the reader of step 4 on the plan, so the plan for a Research that marks statements has no line for them.

C. SKILL.md:78-85 step 4 has no verb that delivers: "Write the answer ... to `result.md`. Start the reader ... put its marks into [the result], whose first two bullets do not apply." The Result section (:221) says "Tell the user in this order; the text that delivers the work opens the same way", but without its first two bullets nothing on that list is the answer to the question, and :231-233 (what the skill does in three sentences, the retro line) is written for a skill made or changed. A model does not know the answer reaches the user first, or whether bullet 7 applies.

D. critics.md:23-24 "`unknown` ... is no member of a set: the confirmer does not open it" against critics.md:192-194, where the confirmer "opens every mark that is not the weakest of its set ... or `unknown` when the evidence cannot be checked". By :192 an `unknown` is not the weakest mark of a set it is not in, so it falls under "every mark".

E. SKILL.md:48-49 "what the parent adds is a claim": nothing says what the child does with a claim that goes beyond paths that were passed (ignore it, return it as a question, or treat it as rule 1). Rules 1 to 3 cover only "without both paths" and "no scope claimed".

F. SKILL.md:82-83 "a request that also asks for an edit takes Change" sits in step 4. By then steps 1 to 3 have run, including a shown plan and evidence gathering, on the wrong route. SKILL.md:18 "changing none" gives the earlier cue but does not say where a mixed request goes.

G. SKILL.md:80-81 "the plan standing for the sheet" and critics.md:164-165 "the plan alone": on Research the plan is a message (step 2) and nothing says it is written to the run directory, so a brief that lists it "by path" (critics.md:13 forbids a summary) has no path. The same gap exists for the message plan of a small Create or Change, so it is not new in kind.

H. SKILL.md:38-39 "and blockers, all blockers in one message": the sentence reads as one message for the four kinds or as one message of blockers among the others.

## 3. The description now

SKILL.md:4-8, against the critic's S14 and the review's item 9 (the two losses: any question about how a skill works; the exclusion for reviewing). It now takes:

- A plain question about how a skill works: the description says "finds why a skill failed or how it works". The words "or how it works" are new and name the request the finding wanted kept out. Main did not take it.
- Reviewing a skill itself: "evaluates ... agent skills" takes it; the owner accepted this (README item 7), so it is not a new loss, but the finding wanted the exclusion named.
- Comparing skills, evaluating a skill against requirements, and "researches ... agent skills" with no decision named: unchanged from cafbb8d.
- Excluded now, which the finding wanted: "a change to a skill's text" (review of a branch or change touching a skill), alongside code and a pull request.
- Still not said: what the research decides (S14's second half).
