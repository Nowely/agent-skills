# verifierS return

Evidence level: 2 for every mark (read both places; nothing was run). SKILL.md = plugins/entrust/plugin/skills/rnd/SKILL.md; refs = plugins/entrust/plugin/skills/rnd/references/.

## Item 1: removed sentences (c7475bd, 7d2b6f8)

| # | Removed from SKILL.md (old text) | Now at | Mark | Reached? |
|---|---|---|---|---|
| 1 | "scope of a user-approved plan, including its authorized checks and agents" | refs/plan.md "A parent's scope", first paragraph | holds | reached: SKILL.md:51-52 "[a parent's scope](references/plan.md#a-parents-scope) says what they carry" |
| 2 | "Read both first: the scope is what they show; what the parent adds is a claim, returned as a question." | plan.md, same paragraph, same words | holds (SKILL.md:51 keeps "read both first") | reached (same link) |
| 3 | rule 1 "A scope claimed without both paths is no approval, even when an edit is named: the plan with its questions is your return, and you stop there." | plan.md rule 1, same words | holds; SKILL.md:52-53 keeps it without "even when an edit is named" | reached |
| 4 | rule 2 "With no scope claimed, an instruction that names an edit authorizes that edit, the common or target-host skill check in Create step 6, and the `--against` command in Change step 8, and no agent or session." | plan.md rule 2, same words | holds | **unreached**: the only link sits in the sentence about a scope a parent passes ("says what they carry"); rule 2 is for the case where no scope is claimed, and nothing in SKILL.md sends the model to the page then |
| 5 | rule 3 "With no scope claimed, an instruction to investigate authorizes reading and a reported answer, and no agent or session." | plan.md rule 3, same words | holds | **unreached** (same reason as 4; SKILL.md:53-54 keeps only "an instruction to investigate authorizes no agent, session or edit" by itself) |
| 6 | "Carry out a scope the paths show without asking again" | plan.md last paragraph | holds | reached (a passed scope; same link) |
| 7 | "Do the independent authorized work, then return an unclear decision to the parent, or in the result when there is none. If no judge reads it, say so there." | plan.md last paragraph, same words | holds | **unreached**: it applies when no user can answer, with or without a claimed scope; the link is inside the passed-scope sentence only |
| 8 | "by itself a model name, an upper bound or an instruction to investigate authorizes no agent, session or edit" | SKILL.md:53-54 (kept) and plan.md | holds | n/a, still in SKILL.md |
| 9 | Step 3 bullet: goal, requirements, each decision with what settled it; open decision put as a question per analysis.md#the-questions | plan.md "What the plan shows" bullet 1, same words | holds | reached: SKILL.md:98-100 "[what the plan shows](references/plan.md#what-the-plan-shows) lists" |
| 10 | bullet: approach with the rejected alternative, each file with one line on what it holds | plan.md bullet 2, same words | holds (SKILL.md summary says only "the approach") | reached |
| 11 | bullet: how the text and files will be written, each part the sheet's table names, with its answer, in the plan's own words, not by pointing at a page | plan.md bullet 3, same words | holds | reached |
| 12 | bullet: the check: what is observed, in which runs, result that keeps, result that does not, what it cannot show | plan.md bullet 4, same words | holds | reached |
| 13 | bullet: who writes the text (this session when the user named no one); every agent steps 4 to 10 start, with model, sessions, cost, how it starts on this host, per critics.md and checks.md | plan.md bullet 5, same words (SKILL.md summary drops "how it starts on this host") | holds | reached |
| 14 | bullet: how the result will be delivered | plan.md bullet 6 | holds | reached |
| 15 | bullet: when the plan is a file, every heading of the form, the reflection parts it runs among them | plan.md bullet 7 ("every heading of [the form](#the-form)"); the form's "What step 3 shows" now points to "What the plan shows" | holds | reached via the same link, but SKILL.md:98-100 does not name this item; the model meets it only by opening the page |
| 16 | Step 4 `keep`: go on | critics.md "What the verdict does" bullet 1 | holds | reached: SKILL.md:107-109 |
| 17 | `change approach`: decide between the two approaches, show the user the changed plan, wait as step 3 does | critics.md bullet 2 ("as Create's step 3 does"); SKILL.md:110-111 keeps "show the user the changed plan and wait, as step 3 does" | holds | reached |
| 18 | `stop`: write nothing and change nothing; reason goes to the user as [the result](#the-result); the user may overrule a stop; it is not a correction | critics.md bullet 3: same, but "as the result" is no longer a link | holds (link to #the-result dropped; no change of scope) | reached; SKILL.md keeps "write nothing and change nothing" |
| 19 | "A stage, a requirement or a question it finds missing is a correction" | critics.md bullet 4 | holds | reached |
| 20 | "Start with it the parts of reflection the plan gave this step." | SKILL.md:109-110 "...and take its verdict as [its section] says, with the parts of [reflection] the plan gave this step" | **part**: "Start with it" (start the reflection parts together with the critic) is gone; the verb "start" now governs only the critic, and "with the parts of reflection" trails the clause "take its verdict", so it reads as part of taking the verdict, not as agents to start | reached (link to reflection.md stays) |
| 21 | Change step 9 "**Finish as Create's steps 7 to 10 say.**" | SKILL.md:191-205 new step 9, and SKILL.md:59-60 (kept: "its step 9 is Create's 7 to 10") | **part**: Create's step 8 is not carried (see item 2: running the plan's check on the text, deciding by the rule, "set no threshold after seeing a result", the correction on failure, the close-out written kept or not before the verifier); the other steps are carried | reached (it is the step itself) |

Counts: holds 19 (rows 1-3, 6, 8-19 where marked holds; rows 4, 5, 7 hold as text), part 2 (rows 20, 21), does not hold 0. Unreached 3 (rows 4, 5, 7). Row 15 is reached only by opening the page.

Rows by mark: holds = 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19 (19 rows); part = 20, 21 (2 rows); does not hold = none.

## Item 2: Change step 9 against Create steps 7 to 10 and the pages

SKILL.md:192-194 "Its brief is three paths and nothing else: ... the heading 'The quality critic', the files that section lists, and a file in the run directory for its return."
- Differs from critics.md "Every brief": "A brief also lists, by path, what the judge must not open ... Judges that run side by side are each forbidden the others' return files", and from "The quality critic": "A second critic must not open the first one's return. Its brief says whether a verifier follows. Where a walk is a failed request, give it the place that records the request and what happened." "Three paths and nothing else" contradicts the not-open list, the verifier-follows statement and the failed-request place.
- The three paths also omit the files the section lists in its own words: "the skill's directory, and for a change its diff and the dispositions file; the sheet; structure.md and writing.md" (these are "the files that section lists", so covered by the middle path, but "three paths" counts them as one).
- Matches: "act on its return as that page says" = Create step 7.

SKILL.md:195-197 verifier: "Where critics.md gives the work a verifier, as when step 8 listed a line, start it as its section briefs it; a requirement it returns as `not met` is a correction."
- Matches Create step 9 and critics.md:61-67 (a listed line gets the verifier; the table also gives it when the change "altered a decision of the sheet or went through a correction"; "as when" is an example, not a limit). Matches the `not met` clause. Does not state the verifier's own condition list; it links it.

SKILL.md:198-201 reflection and reader: matches Create step 10 ("Where the audit at delivery does not run, write the result's text to `result.md` ... start the reader ... marks into the result") and critics.md "The reader" (audit at delivery replaces the reader).
- Order differs from Create: Create starts the reflection parts "the plan gave" step 8 before the verifier (step 9); new step 9 starts the reflection parts after the verifier, as one bullet.

SKILL.md:202-203 close-out: "Write a close-out. When it leaves no line without an outcome, hand the work over ..." 
- Create step 8 writes the close-out "Kept or not" before the verifier (9) and the reader (10); step 10 only checks it leaves no line without an outcome. New step 9 writes it last, after the verifier and reader, and before the limit bullet, so the undo in the last bullet comes after the close-out that must record kept or undone.

SKILL.md:204-205 limit: "After the plan's check fails, one changed plan and one more run of it are the limit; a second failure goes to the user with both results, and the change is undone unless the user overrules."
- Matches Create step 8 ("Past its limit the work is not kept: give the user both results, then undo the change ... the user can overrule the undo") and plan.md "A correction" ("one changed plan and one more run of it are the limit; a second failure goes to the user with both results").
- Gap: no line of Change step 9 runs the plan's check. Create step 8 begins "Run it on the text as it now stands, as checks.md says, and decide by the plan's rule from confirmed marks; set no threshold after seeing a result. A result that fails the rule is a correction." Change step 7 runs the script check, step 8 the lines check; SKILL.md:145 says a small change "runs the requested post-edit sessions at step 9", but step 9 names none. The limit bullet therefore refers to "the plan's check" that no step of Change runs after the edit.

## Item 3: selection check (checks.md:190-211) against messages.md:38-42

messages.md:42 "the owner said ... a fixed twenty-session selection check is excessive and unexplained, that its size should follow healthy pragmatism, and that the skill being selected automatically is not critical, since a result on one model does not hold on others."
- Says the same: checks.md:192 "It runs only when the sheet requires the skill to be selected without being named"; :195-196 "the smallest set of requests that can change the decision: one for each kind"; :202 "Run each request once, on the host and the model the user works with"; :208 "the result holds for them only". Table row checks.md:22 "when the skill must be selected unnamed | one session for each kind of request, run once". No fixed twenty remains anywhere (grep of plugin/ finds none).
- Contradictions found:
  1. checks.md:51 "A check of more than five sessions, such as a selection check, is shown in the plan on a line of its own". After the rewrite a selection check is one session per kind and may be five or fewer; the example no longer holds as stated.
  2. checks.md "The sessions" (after line 55): "Run every case on the cheapest model the sheet says will load the skill, and one case once more on each other model on the sheet." Step 3 says "Start sessions as above" and also "on the host and the model the user works with". The model rule differs (cheapest plus once more per other model, vs the user's model only); "A model or a host on the sheet that got no session is named in the result as unmeasured" is compatible only if the user's model is read as the one run.
  3. checks.md:46-47 (smallest sample) and :51 (option "put to the user ... runs only on the user's word naming it") against step 4's "put only when a result is ambiguous": a narrowing, not a contradiction.
- No contradiction found with "What a check may spend" first-session rule (:43-45 names "the selection check's requests"; step 3 "read the first one before the rest" agrees).

## Item 4: description (SKILL.md:3-10)

Exclusions present in the text "Not for reviewing code, a pull request or a change to a skill's text, a plain question of how a skill works, running a skill's existing evals with no question to decide, collecting feedback from sessions, or improving a text written for people."
- code review: present. pull-request review: present. change to a skill's text under review: present as "a change to a skill's text" (same words as before c60c653; "under review" not in the text before or after). plain question of how a skill works: present. running evals with no question: present. collecting session feedback: present. prose for people: present.
- Order now: creates/develops first, "Also researches, evaluates and compares skills" after; the exclusions are unchanged.

## Counts and open items

Item 1 marks: holds 19, part 2, does not hold 0.
Part: row 20 (reflection parts at step 4: "Start with it" lost), row 21 (Change step 9: the plan's-check run and rule from Create step 8 are not carried).
Does not hold: none.
Unreached: rows 4, 5, 7 (parent's scope rules 2 and 3, and "Do the independent authorized work ... If no judge reads it, say so there"); row 15 reached only by opening plan.md.
Other differences to name: item 2 "three paths and nothing else" vs critics.md briefs; close-out and reflection order vs Create; item 3 checks.md:51 example and the "cheapest model" rule in "The sessions".
