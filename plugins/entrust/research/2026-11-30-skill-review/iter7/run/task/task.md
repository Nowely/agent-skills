Verbatim quotations of the task `rnd` answers, in its owner's words (and the requirements the record attributes to the owner), at commit `7a7c9d927ccef7fc2f1d0b936052038d805bc79c`; frozen for the continuation run of review v4. Every quotation is a repository file's published text, read at `7a7c9d927ccef7fc2f1d0b936052038d805bc79c`, with its file and lines.

## The owner's direction comment on PR 120 (verbatim, public)

`plugins/entrust/research/2026-11-28-rnd-research/messages.md:10-20`

> ## Direction for the next iteration
>
> `rnd` should be able to research and evaluate skills even when the request does not include an edit. A practical run, an evaluation against requirements, and a comparison between variants answer different questions; the workflow should choose the evidence each question needs.
>
> The 0.49.0 work showed two related failure modes. An earlier comparison used a contaminated control, limiting its conclusion. In our later Codex pilot, uncertainty about the control was turned into a reason not to run even a useful practical check. The next iteration should preserve the distinction: an unsuitable control limits the comparison, while an independently useful authorized check can still run.
>
> This PR will move the shared research method into the installed `rnd` skill, make it discoverable from the repository, and add a read-only Research route. Existing live references will move with the method; historical references will retain their original source.
>
> The evaluation workflow should record what was actually available, selected and delivered; keep failed and unknown outcomes visible; retain mandatory requirements even when every variant fails them; and report quality, harm, time and available cost separately. Reusing a baseline requires comparable conditions. A single exploratory run is useful evidence about that run, not proof of a stable advantage.
>
> We will also clarify how an already approved plan is handed to a child agent. A research-only request does not authorize changing the skill. Validation will include practical Codex use, a comparison with an uncertain control, and a nearby ordinary-review request that should not be routed to Research.

## The owner's word on rnd's selection and small route (recorded in the review session, paraphrased by the coordinator per the record)

`plugins/entrust/research/2026-11-28-rnd-research/messages.md:26`

> On 2026-11-28 the coordinator listed, in the review session, seven changes of value that PR 120's first commit made and that the direction comment above does not name; the owner gave a general word for what waited on it, not a word naming each:

`plugins/entrust/research/2026-11-28-rnd-research/messages.md:36`

> The owner also delegated to the review decision (b), that `unknown` stays a mark and the plan says beforehand how it counts toward the verdict; it covers critics.md's line on a mark that is not confirmed.

`plugins/entrust/research/2026-11-28-rnd-research/messages.md:42`

> On 2026-11-28 the owner said in the review session that a fixed twenty-session selection check is excessive and unexplained, that its size should follow healthy pragmatism, and that the skill being selected automatically is not critical, since a result on one model does not hold on others.

`plugins/entrust/research/2026-11-28-rnd-research/messages.md:46`

> On 2026-11-28 the owner approved, on the coordinator's recommendation after the architecture critic, removing the close-out from the small route because it held nothing the result's first bullet lacks.

## The owner's decisions of 2026-11-28 (`messages.md`: paraphrased by the coordinator, approved by the owner for this record)

`plugins/entrust/research/2026-11-28-rnd-dense/messages.md:5-17`

> 1. Skills are written dense: every word, sentence and step carries weight; no caveats or hedges, the essence only;
>    trust the model, even at a small cost in a run's score.
> 2. Skills are structured: numbered steps, one condition per bullet, tables for choices, headings that name what a
>    section does; dense prose does not help.
> 3. Prevent the endless addition of caveats from critics and judges; keep balance.
> 4. Raise the abstraction where the model knows the concept (code smells, programming principles) instead of listing
>    rules.
> 5. A concern an agent cannot hold beside its work goes to a subagent with one focused question; a line in the body
>    that asks for it costs nothing and does nothing.
> 6. The weightier the decision, the stronger the model.
> 7. Standing word: lines of the old `rnd` may be retired by the rewrite unless the test on a held-out case shows that
>    their absence costs.
> 8. Fan-outs: a plan the owner approved that names its agents with their models is the owner's word for them.

`plugins/entrust/research/2026-11-28-rnd-dense/messages.md:23-25`

> 9. The owner accepts the dense `rnd` though it missed the held-out rule's cost bound by 0.004 USD.
> 10. Prices and token limits are not to be fixated on or enforced, since they cause friction; the aim of spend rules is
>     rational use of resources and a rough sense of effort and time.

`plugins/entrust/research/2026-11-28-rnd-dense/messages.md:31-35`

> 11. The owner accepts that the 22 old lines the dispositions reader marked as not held by their `moved` answers are
>     re-answered as retired, under the standing word (item 7).
> 12. The owner accepts the removal of the Create and Research machinery (the analysis, checks, critics, hosts, plan,
>     reflection and structure pages), though no session tested those routes; they are to be tested later on a
>     held-out Create case.

`plugins/entrust/research/2026-11-28-rnd-dense/messages.md:41-54`

> 13. The owner approved recording in requirements.md the requirements that rest on their words in the session:
>     - Row 6: selection of the skill is not critical across models; cheap fixes are still made.
>     - Row 12: the writing style is formed deliberately from what the terse and review skills learnt.
>     - Row 15: the body keeps the essentials and links reference pages for detail.
>     - Row 16: the skill does not grow to its limits.
>     - Row 17: the text's quality and structure decide, not a size check; additions are fine when made dense.
>     - Row 20: a run without the skill is already a baseline.
>     - Row 25: on the word, the session launches its own critics, quality and architecture included.
>     - Row 29: the skill states whether it offers or starts a fresh agent to check, mindful of the curse of knowledge.
>     - Row 30: a fresh agent checks the plan and the delivery against the user's messages.
>     - Row 32: reflection runs in the session on its own run, and the session proposes it unasked.
>     - Row 33: the session answers reflection's questions, past experience and present state included; the most
>       productive questions stay, adapted.
>     - Row 34: a reflection can take a critic of direction.

## What rnd is, in the owner's framing, from the session retro and the real use (`messages.md`: paraphrased in English by the coordinator, never verbatim, as the owner allows)

`plugins/entrust/research/2026-11-28-session-retro/messages.md:7-14`

> 1. Beyond closing round 13, the owner cares most about rnd's effectiveness and the coordinator's experience that lives
>    in its context: a skill run in a clean context would be worse because of the curse of knowledge, so that experience,
>    the clarifications discussed included, should be put on paper. Points to take into account: a text need not be
>    frozen to release, quality is the aim, and the owner may give a number of rounds; the insights of working together
>    count, as with the critic of direction; too many decisions came to the owner, who then used the recommended ones;
>    the skill should let a session correct the direction of the conversation; working well with text and wording is
>    still to be learned, perhaps with something deterministic; a reflection on the session's experience should fix
>    it; recording decisions as ADRs is right.

`plugins/entrust/research/2026-11-28-session-retro/messages.md:23-25`

> 6. The owner framed the work: rnd is a meta-skill, a skill for developing a skill while working on it, which lets the
>    agent improve itself, become aware of itself, and put that behaviour into text so it can be reproduced. Reflection
>    is the most important part of the skill; effective work on a skill's development is the second.

`plugins/entrust/research/2026-11-29-real-use/messages.md:14-16`

> 5. The owner: reflection is very useful even now, so it may be worth recommending not only on Create but always; when
>    to run it is the question. Perhaps also before the session's output, as a judge of completion. Such a role may
>    already exist, and what is needed is to keep it all in notes, as an md or json document.

`plugins/entrust/research/2026-11-29-real-use/messages.md:28-29`

> 11. The owner chose option A on line 3's question: rnd is for reflection, the facts it keeps and the record, at an
>     outcome no worse than the host's, and the comparison with the host stops (`line3/parity-critic.md`).

`plugins/entrust/research/2026-11-29-real-use/messages.md:34-36`

> 14. The owner: a change may land on one session's finding, above all when it is potentially useful. Requiring
>     several sessions makes comparing very costly, and would leave no point in running a single session.
>

## The owner's requirements for rnd (`requirements.md`)

`plugins/entrust/research/2026-11-28-rnd-dense/requirements.md:17-26`

> | # | Requirement | Source |
> |---|---|---|
> | 1 | Research and evaluate skills when the request carries no edit. | PR 120 |
> | 2 | A research-only request does not authorize changing the skill. | PR 120 |
> | 3 | Choose the evidence each question needs: a practical run, an assessment against requirements and a comparison answer different questions. | PR 120 |
> | 4 | The shared research method lives in the installed `rnd`, found from the repository's rules, not in a separate file of the repository. | PR 120 |
> | 5 | Reviewing a skill, whether it works or meets its requirements, is Research; the description no longer excludes it. | accepted 7 |
> | 6 | Automatic selection of the skill is not critical, since a result on one model does not hold on others; fix what is cheap to fix. | dense 13 |
> | 7 | Validate with a practical Codex use, a comparison with an uncertain control, and a nearby ordinary review request that does not route to Research. | PR 120 |
> | 8 | Test the Create and Research routes later on a held-out Create case. | dense 12 |

`plugins/entrust/research/2026-11-28-rnd-dense/requirements.md:67-74`

> | # | Requirement | Source |
> |---|---|---|
> | 31 | Reflection is part of `rnd`. | PR 118 (finding 8); the coordinator's list of gaps, [ar1/statements.md](ar1/statements.md) |
> | 32 | Reflection runs in the session itself, on its own run, and the session proposes it unasked. | dense 13 |
> | 33 | The session answers reflection questions, how its past experience and its present state shape its reading among them; the questions that found most stay in the skill, adapted. | dense 13 |
> | 34 | A reflection can take a critic of direction. | dense 13 |
> | 35 | A retro of a use of the skill is possible, and the skill says how to run it. | PR 118 (finding 8); `rnd@main` references/reflection.md:138-142 |
> | 36 | Read prior art, such as existing systems for an agent's self-reflection, as inspiration and reference, before a design settles. | PR 120 (review of c435d99); `rnd@main` references/research.md:55-58 |

## Earlier owner requirements of the skill-creator run that became rnd

`plugins/entrust/research/2026-11-26-skill-creator/01-requirements.md:37-38`

> | R1 | be one skill for creating skills and for developing them, in general, not a skill made from one session or one piece of feedback | the owner's second message in this run | stated |
> | R2 | rest on best practice and on the owner's own experience of making skills, read from the transcripts | the owner's second message in this run; a later message asking whether the sessions had been read attentively | stated |
