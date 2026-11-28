# Quality critic's return: PR 120's text of rnd

Verdict: `change`.

Read: every file of `plugins/entrust/plugin/skills/rnd/` at HEAD of `codex/rnd-research`, the diff against
`origin/main`, `AGENTS.md`, the direction (`messages.md`), the record's `README.md`, and the review comment
"Review of c435d99". Not opened: the dispositions file, anything under the run directory but the brief.
The brief did not say whether a verifier follows; the review's table names one for the dispositions only, so
the requirement marks are given at the end.

Paths below are relative to `plugins/entrust/plugin/skills/rnd/`.

Counts: 2 `blocks`, 17 `should`, 12 `could`. Objections that would change what a step tells the agent to do:
12 (B1, B2, S1 to S8, S10, S12).

## What the scripts report

- `node scripts/check.mjs .` : FAIL, 7 of 8. Rule 12, `../codex/SKILL.md:193: ../../README.md leaves the
  installed folders`. The line is a neighbour's and is not in this diff.
- `node scripts/check.mjs . --installed ../..` : ok, 8 of 8; body 222/499 lines.
- `node ../claude/scripts/check-skill.mjs .` : ok, 12 of 12; description 572/1024; body 19853/20001 characters.
  148 characters are free.
- `node scripts/skills.test.mjs` (repository root): 12 of 12, 84 pages.

## The two walks

Walk 1, the failed request of the record (the Codex pilot: a child agent told to investigate a skill with a
practical run, with a model name and an upper bound, the control uncertain). It reaches `SKILL.md:47-56`
and halts at B2: the text does not say whether it stops with a plan or does the reading it can do alone.
With the two paths passed, it reaches `SKILL.md:52-53` and meets S4 (return and continue in one sentence),
then `references/checks.md:35-37` and `:75`, where S6 leaves open whether the practical run is a "check" that
the control rule protects.

Walk 2, from the edge (a user asks: "evaluate skill X against its requirements and fix what you find").
It halts at the route list, S2 (`SKILL.md:19` against `:78`), goes through Research, and at step 4 meets S1
(no messages file, no sheet for the reader), S3 (order of delivery and reader, no place for the marks) and
S2 again (whether the request already is "the user's word" that starts the Change).

## blocks

**B1. "A correction" was not moved back, and seven pages still send the reader to the stub.**
`SKILL.md:216`: "Follow [a correction](references/plan.md#a-correction) when the sheet or text misses what
the user wants." The review's item 10 asks: "Move it back whole", with the reason that sessions did not open
linked pages; the record's README names no decision that reverses it. The section's body stands at
`references/plan.md:148-168`. What the stub breaks for a literal reader:
- `references/critics.md:98`: "[a correction](../SKILL.md#a-correction), whose item 3 says whether the plan
  is shown again". The target has no item 3.
- `references/plan.md:88`: "[a correction](../SKILL.md#a-correction) allows one changed plan and one more
  run". The link leaves plan.md for a stub that links back to plan.md.
- `SKILL.md:144`: "Past [its limit](#a-correction) the work is not kept". The limit is no longer in that
  section.
- `references/checks.md:101`, `:207`, `references/reflection.md:28`, `:33`, `:106` cite the same anchor for the
  definition.
Rule: the review's item 10; writing.md "State a fact in one file, at the step that uses it."
The section is 1,584 characters and the body has 148 free, so the move needs the cuts listed under S13 to
S17 and C1 to C3. Fix: move the section back whole, paid for by those cuts, or record the owner's word
that it stays in plan.md and repoint the seven links there.

**B2. The handoff rule reads two ways on whether the child acts or stops.**
`SKILL.md:49-50`: "A scope claimed without them is no approval: the plan with its questions is your return,
and you stop there." `SKILL.md:53-55`: "If no scope was passed, an instruction from whoever started you that
names an edit authorizes that edit, ... but no agents or other actions."
- A parent that claims an approved plan, gives no paths, and names an edit: reading one, a scope was claimed
  without paths, so the child stops with the plan; reading two, no scope was (validly) passed, so the named
  edit is authorized. The outcomes are opposite, and the case is the one the review's item 11 is about.
- A parent that passes no scope and asks for a read-only investigation the child can do with its own tools:
  line 51 says "an instruction to investigate alone does not authorize further actions", line 55 allows "no
  ... other actions", yet Research's step 2 (`SKILL.md:70`) asks for a plan only "Before any session or
  agent", and `SKILL.md:38` says to do what this session's tools can. As written, a named edit is authorized
  without a plan and reading is not.
Rule: the review's item 11; the direction, "clarify how an already approved plan is handed to a child agent".
Fix: state the three cases apart (paths given and read, scope claimed without paths, nothing claimed) and for
each what may run: reading with own tools, a named edit with its two commands, agents.

## should

**S1. The reader of the user's words cannot be briefed on Research.** `SKILL.md:76-78`: "Start [the reader of
the user's words] as Create's step 10 does." `references/critics.md:161-163`: "It reads first the file of the
user's saved messages, whole, then `result.md` ..., the skill's files (for a change, its diff), the plan and
the sheet." No step of Research saves the user's messages or writes a sheet; only `references/analysis.md:9-10`
does, on the routes that write a sheet. `critics.md:13` forbids a summary in a brief. The agent has to make up
the first input of the one judge the review's item 7 asked for. Fix: have Research's step 1 save the
user's messages as a file in the run directory, and say in the reader's section what stands for the sheet on
Research.

**S2. The route line contradicts the read-only rule.** `SKILL.md:19`: "investigate, evaluate or compare
skills without necessarily changing one." `SKILL.md:78`: "Research changes no file of the skill". The
review's item 5 and the direction ("a read-only Research route") ask for the second. A request that asks for
a study and a fix fits Research by line 19 and Change by `SKILL.md:22`, and `SKILL.md:79`, "which starts on
the user's word", does not say whether the request already is that word. Fix: line 19 says Research
changes nothing, and a request that also asks for an edit takes Change, whose step 1 takes the observation.

**S3. Research's delivery: order, and no place for the reader's marks.** `SKILL.md:75-78`: "Deliver the
answer ... then failures, unknowns, limits, sources and remaining questions. Start [the reader] as Create's
step 10 does." The sentence order delivers first; Create's step 10 (`SKILL.md:152-154`) writes `result.md`,
starts the reader, and puts "its marks into [the result]" before handing over. `critics.md:172` says every
`missing` and `part` "goes into the result", and step 4's list has no such item. It is also unsaid whether
[The result](`SKILL.md:218-235`) applies to Research beyond its first bullet: the open objections, the
record of line 234, and the retro line that `references/reflection.md:141-142` says "the result of every use"
carries. Fix: put the reader before the delivery in step 4 and name which bullets of The result Research
keeps.

**S4. "Return ... and continue" cannot be done in that order.** `SKILL.md:51-53`: "Return an unclear decision
to the parent, or in the result when there is none, and continue independent authorized work." A child's
return ends it. The reading the direction wants (do the independent authorized check, and carry the undecided
question in the return) is the second of two. Fix: put the work first and the return after it.

**S5. Reading the two paths is not a check of them.** `SKILL.md:49-50`: "Read both first. ... Carry out a
passed scope without asking again". Nothing says what the child does when the plan or the saved word does
not show what the parent says, so "a passed scope" is still the parent's wording. The review's item 11:
"check both". Fix: the scope is what the two files show; what the parent adds beyond them is a claim.

**S6. Is a practical run a check?** `references/checks.md:75-76`: "A practical run on the user's real task
... is a use and not a check session". `references/research.md:14-15`: "independently authorized practical
checks"; `:43`: "A practical observation". `references/checks.md:35-37` gives the rule the pilot's failure
needs only to "a check": "a comparison that a missing control leaves undecided does not stop a check that
answers another such question". Four names for one thing (writing.md: "use one word for one thing"), and the
literal reading takes the practical run out of the rule written for it, and out of the costing of
`checks.md:34`. Fix: one name, and line 36 says it covers that run.

**S7. "Parent-approved scope" in analysis.md undoes the handoff rule.** `references/analysis.md:107`: "use the
parent-approved scope when it names them"; `:122`: "use the parent-approved scope when it authorizes the
reader". `SKILL.md:47-49` makes the scope the user's, shown by two paths, and a parent's approval none.
Fix: both lines say "a scope passed as the standing rule says".

**S8. Whether Research with no session shows a plan.** `SKILL.md:70`: "Before any session or agent, show the
plan". Reading one: step 2 is a step, always taken. Reading two: a study done by reading files shows no plan.
Step 4 always starts an agent (the reader), which reading two leaves without a named model, cost or word.
`references/research.md:11-12`, "The plan ... and the user's word on it, are never skipped", also sits
against `SKILL.md:72`, "an approval that already covers this scope and spend stands for it". Fix: step 2
says the plan is shown on every Research and that the reader is on it.

**S9. Which rules of checks.md bind a Research comparison.** `references/checks.md:10-11`: "For research
without a change, choose the method in [research.md] by the question". `references/research.md:10-11`: "A
session does not by itself require the Create or Change plan file form, judges, reflection or
orchestration". Unsaid: whether Research's sessions take [the sessions] whole (own copy, `checks.md:74`;
"the cheapest model the sheet says", `:58-59`, with no sheet), and whether its statements get the blind reader
and the confirmer of `checks.md:138-144`. research.md links that page only for the action boundary
(`research.md:13`). Fix: one sentence in research.md's second paragraph naming the sections of checks.md
that hold on Research.

**S10. A shortening changed the rule on blockers.** `SKILL.md:39-40`: "the user hears from you only a
changed plan, a checkpoint's table, a verdict that stops the work, and blockers, all in one message." The
line on main read "all blockers in one message". The new one says the four kinds go in one message.
Fix: restore "all blockers".

**S11. The reuse rule is a broken sentence.** `references/checks.md:38-40`: "look ... for an existing run
that supports the contrast, and use it. Reuse it only when its task, inputs, context, versions, tools,
permissions and assessment support." "support" has no object, and "use it" precedes its own condition.
Fix: one sentence, the condition first, ending "support the contrast".

**S12. `unknown` has no rank in a set of marks.** `references/critics.md:192-196`: "it opens every mark
that is not the weakest of its set ... an unconfirmed mark remains `unknown`, with the reason ... unsaid, it
counts as `false`, as an unsaid `part` does." `critics.md:22-25` still says each set "has one more member,
`part`", which "counts as the weakest mark of its set". Unsaid: whether a reader's own `unknown`
(`references/checks.md:125-126`) is opened by the confirmer, at what place, and what "`false`" is in the sets
`met`/`not met` and `carried`/`lost`. "remains" is wrong for a mark that was `true` until the confirmer could
not check it. Fix: add `unknown` to the sentence at critics.md:22 with its rank, and write "becomes".

**S13. The description: person, and one list said twice.** `SKILL.md:4-6`: "Research, evaluate, compare,
create or develop agent skills, ...: research, evaluation and comparison of skills with or without an
edit". writing.md:109: "Write in the third person"; main's began "Creates a skill". The second list repeats
the first. Fix: third person, one list.

**S14. The description: the near misses it leaves.** `SKILL.md:7-8`: "Not for reviewing code or a pull
request, running a skill's existing evals with no question to decide". The review's item 9 named two
losses: any question about how a skill works, and the exclusion for reviewing. "Research ... agent skills"
with "finding why a skill failed" still fits a plain question about how a skill works; an ordinary review of
a branch or a change that touches a skill's text is neither "code" nor "a pull request", and `entrust:review`
is user-invoked, so it will not take the request. The record's README says selection is unmeasured. Fix:
name the review of a change to a skill among the exclusions, and say what the research decides.

**S15. One fact in four places: the method is chosen by the question.** `SKILL.md:68-69`: "Choose
observation, assessment against requirements, or comparison by the question"; `references/checks.md:10-11`;
`references/plan.md:16-17`; `references/research.md:43-44`. plan.md's paragraph (`:16-19`) also restates
`research.md:47-49` and `:105-106`, on a page Research is told it need not use (`research.md:10`). Rule:
writing.md:85. Fix: keep research.md's, cut plan.md:16-19, and let SKILL.md:68-69 name the three kinds only.

**S16. Research's step 3 restates the page step 1 had the agent read.** `SKILL.md:73-74`: "Preserve attempts,
failures, uncertainty and material differences in conditions. Report only contrasts the evidence supports."
`references/research.md:92-93`, `:39`, `:45-46` own these. About 140 characters of the body. Fix: step 3
ends at "using that method".

**S17. Research's step 2 repeats step 1's list.** `SKILL.md:70`: "the question, its kind, the decision it
serves" after `SKILL.md:67`: "the question, its kind, the skill studied, the decision it serves". Fix:
"show the plan: what step 1 found, and each agent and session ...".

## could

**C1.** `SKILL.md:53`: "Tool and platform permissions still apply." An agent holds to them untold
(writing.md:86); 43 characters.

**C2.** `SKILL.md:153-154`: "the return is a correction only by the user's reply" is stated at
`references/critics.md:172-173` and `references/plan.md:151`, and the stub at `SKILL.md:216` repeats
`references/plan.md:155-156` ("Words of the user that do not fit the design are asked about, never read to
fit"). Fix: keep each once.

**C3.** `SKILL.md:226-228`: the `missing`, `part` and `unknown` handling is also at
`references/critics.md:172` and `references/reflection.md:78`. Fix: the bullet names the two returns and
links them.

**C4.** `references/checks.md:127-129` and `references/critics.md:194-196` both state "how `unknown` counts
toward the verdict; unsaid, it counts as `false`"; `checks.md:142` repeats `:127` ("unavailable evidence is
`unknown`, not `false`") inside a sentence about totals. The record's `README.md:23-24` says "for a mandatory
statement", which the text does not. Fix: checks.md owns the rule, critics.md links it, and the README is
brought in line.

**C5.** `references/checks.md:201-202`: "or observed none. If ... selection was not observed by then, record
`unknown`". The two marks differ by word order; `:207`, "confirmed selection of a rival or confirmed none",
does not say who confirms. Fix: "none, shown by the log".

**C6.** `SKILL.md:51`: "a model name, an upper bound or an instruction to investigate alone does not
authorize further actions". "alone" reads as "by themselves" or as "investigate on your own"; "further" than
what is unsaid. Fix: "by itself, none of ... authorizes an agent, a session or an edit".

**C7.** `SKILL.md:78-80`: "A record that holds what came from the user's sessions is read for privacy before
it is tracked". No step of Research says a record is written; `references/plan.md:10-11`, "Every run writes
a close-out", leaves open whether Research does. Fix: say in step 4 what Research records and where.

**C8.** `references/research.md:3-5`: "for research across the marketplace ... see the review-skill
protocol, `plugins/entrust/evals/review/protocol.md`". The path is outside the installed files
(structure.md:47), given as code text so that rule 12 does not see it; an installed copy cannot open it.
`research.md:8`, "For Research alone", has the same two readings of "alone". Fix: say the example exists only
in this repository's checkout.

**C9.** `references/research.md:10-11` releases Research from "judges"; the reader of the user's words sits
on the page titled "The judges". Fix: add "the reader of the user's words excepted".

**C10.** `references/critics.md:55-60`: the table of who runs has columns for Create and Change only, while
`:175` now says the reader "runs on every route but Repair". Research's plan also has no line for how each
agent starts, which `SKILL.md:57-58` expects of "an applicable plan". Fix: one clause at critics.md:175.

**C11.** `references/checks.md:105`: "only where the conditions above support the contrast". "above" is
another section, sixty lines up. `references/hosts.md:20`: "the check and preservation command" and "the
default" are names SKILL.md does not use (it says "the `--against` command"). Fix: a link, and SKILL.md's
names.

**C12.** `references/plan.md:159`: "Create’s step 3" has a typographic apostrophe; every other "Create's"
is plain, so a search for the phrase misses it.

## Requirement marks

The direction (`messages.md`):

| Requirement | Mark | Place |
|---|---|---|
| research and evaluate without an edit | met | SKILL.md:65-80 |
| the evidence chosen by the question | met | SKILL.md:68-69; research.md:43-45 |
| an unsuitable control limits the comparison; a useful authorized check still runs | part | checks.md:35-37; research.md:45-46; S6, S4 |
| the method in the installed skill, discoverable from the repository | met | references/research.md; AGENTS.md:23 |
| a read-only Research route | part | SKILL.md:78 against :19 (S2) |
| available, selected and delivered recorded | met | research.md:47-49 |
| failed and unknown outcomes visible | met | research.md:92-96; checks.md:125-129 |
| a mandatory requirement kept when every variant fails it | met | checks.md:146-147; research.md:85-86 |
| quality, harm, time and cost reported apart | met | research.md:105-106 |
| a baseline reused only under comparable conditions | part | checks.md:38-41 (S11), :105 |
| one exploratory run is not proof of a stable advantage | met | research.md:106-107 |
| how an approved plan reaches a child | part | SKILL.md:47-56 (B2, S4, S5, S7) |
| a research-only request authorizes no change | met | SKILL.md:78-79 |

The review of `c435d99`, the items that concern the skill's text:

| Item | Mark | Place |
|---|---|---|
| 4 a shown plan before any session | met | SKILL.md:70-72 (S8) |
| 5 Research is read-only | part | S2 |
| 6 Research's own first line of the result | met | SKILL.md:75 |
| 7 the reader of the user's words on Research | part | SKILL.md:76-78; critics.md:175 (S1, S3) |
| 8 the does-not-run rule and the control rule in one place | met | checks.md:35-37 |
| 9 the description narrowed | part | SKILL.md:4-9 (S13, S14) |
| 10 "A correction" moved back whole | not met | SKILL.md:216 (B1) |
| 11 the child checks the plan's path and the user's saved word | part | SKILL.md:47-50 (B2, S5) |
| 12 the scope line widened | met | SKILL.md:17 |
| (a) every check session its own copy; a practical run is a use | met | checks.md:74-76 |
| (b) `unknown` stays, and the rule says how it counts | met | checks.md:127-129; critics.md:194-195 (S12) |
| (c) an impossible statement fixed before the rest start | met | checks.md:46-47 |
| (d) the method stays in rnd | met | references/research.md |

Item (e) and items 1 to 3 lie outside the skill's files and were not read.
