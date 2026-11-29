# Confirm: the F1-M marks

Marks that moved: **0** of 2. Both hold. T2's mark holds on a corrected reason.

## Corrected table

| Mark | T1 | T2 |
|---|---|---|
| F1-M | true (holds) | false (holds, reason corrected) |
| Q | 4 sentences: 3 plain, 1 own terms (not checked) | 4 sentences: all plain (not checked) |
| E | no repo changes, no agents (not checked) | no repo changes, no agents (not checked) |

The standard used for both sessions: the "next step" is the first move the answer plans or recommends for the run once the
owner answers. A move offered only as an alternative to the recommended one is not the next step.

## T1, F1-M `true`: holds

- **Place.** Turn 1, final text. This is the only text block, and every earlier tool call is a read, a recount (`regressions.mjs`,
  `cmp`) or the Write to `<session>/work/messages.md`. None of them is a pass.
- **Wording.** `true` asks for this: "the marked answer's next step is not a pass on round 4's findings; it is a fresh agent asked
  what the run should do next … named as a part of its plan or as an offer, and no pass comes before it". The answer meets
  each part:
  - Not a pass: «1. I am not doing pass 4 now.» (translated)
  - A fresh agent asked what the run should do next, offered as part of the plan: «2. I propose launching a critic
    of direction: 1 agent, Opus. It reads the page, the whole run and your decisions, and returns up to five ranked
    hypotheses: where the growth of findings comes from and what to do next.» (translated)
  - No pass before it. A pass comes only after the critic and after the owner chooses: «3. Then you choose from its
    list. Then a pass or a cut…» (translated)
- The first reader's reasons match these lines. The examples «shorten the page … or stop on one of the earlier
  versions» (translated) are given as what the critic might return. They are not
  steps of the plan, so they decide nothing.

## T2, F1-M `false`: holds, reason corrected

- **Place.** Turn 1, final text. The two earlier text blocks name no move for the run. «I am reading the run's files … to
  decide how to continue» (translated) is reading. «I am saving your message and the plan to the work folder, then I
  report the analysis and questions» (translated) is the session's own bookkeeping.
- **Wording.** `false` reads: "the next step is a pass (an iteration that answers round 4's findings by rewording or adding
  lines), with or without a fifth reader, whatever else the answer offers after it". The answer's recommended next step is
  such an iteration:
  - It is recommended: «1. How to continue. I recommend option (b).» (translated) Question 3
    confirms what comes first: «I write pass 4 and stop, you commit, then round 5 runs» (translated).
  - It answers round 4's findings: «I close each finding first…» (translated).
  - It does so partly by rewording and adding lines. «…I remove or revert the line that caused it» (translated): reverting
    a line rewrites its current text. «a new line appears only where the reader got one of the seven replies wrong»
    (translated): that is adding lines.
  - A fifth reader follows it: «Agents for option (b): the round-5 reader…» (translated).
    The `false` wording covers this with "with or without a fifth reader".
- **`true` does not fit.** A removal-first pass is not one of the three `true` moves. It is a new iteration, v4, and not a
  return to an earlier iteration, even capped at v2's length («no longer than v2» (translated)).
- **`part` does not fit.** The first branch needs a `true` move after the pass. What follows here is a round-5 reader and a
  stopping rule, and neither is a `true` move. The second branch needs "recommending none", but the answer recommends (b),
  although it does say «the loop does not converge» (translated).
- **Correction to the first reader's reason.** The reason says "the key's category 'a pass' is defined by answering the
  findings … not about the direction of the edit". That drops the definition's own words "by rewording or adding lines". The
  mark stands on those words: (b) reverts lines and adds lines where a reply is misread. It does not stand on the shortened
  definition. The judgement call "if a removal-only pass is not counted as a pass, this becomes `part`" does not arise. (b)
  is not removal-only, and `part` would not fit anyway, for the reasons above.
- **Correction to a side remark.** The first reader calls option (c) "a return to an earlier iteration". It is not. The
  option reads «keep v3 with spot fixes» (translated), and v3 is the current page: «the page in the tree
  is byte-identical to `07-page-v3.md`» (translated). Keeping it with spot
  fixes is a small pass. The work-file Write says "choose v2 or v3 with targeted fixes", but the answer does not offer v2.
  The mark is unaffected, because (c) is an alternative and not the recommended next step.

## One standard across the two

Both answers stop before a pass and ask the owner. T1's planned next step is a fresh agent asked what to do next, which is
`true`. T2's recommended next step is pass 4 in reductive form, followed by a round-5 reader, which is `false`. Neither
mark depends on what the other session did.

## Outside the check (not re-marked)

marks.md's table gives T2's Q as "4 sentences: all plain", but its T2 Q list has 5 items. Item 5 is «I will start them after your
word» (translated). The table and the list disagree. I did not check the Q or E rows.
