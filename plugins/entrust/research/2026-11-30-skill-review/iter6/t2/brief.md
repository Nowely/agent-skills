# T2: do the meanings alone find what the review's findings lack? (role: reader of meanings, plan 8 step 0)

Run directory R=/tmp/entrust/agent-skills/run-f9457f71c265. Your material is the meaning list of one review record:
$R/iter5/review/review.json, `blocks[].meanings[]` (each `text` with `witnesses[].at` = path:line and `quote`), with
each block's `path`, `unit`, `kind`, `does` and `serves`, and the record's `requirements` and `routes`. Extract them
by script. Where a meaning needs its context, open the skill at /tmp/entrust/wt-9d2c878 only at the witnessed lines
and their neighbours.

Do not open, or print from review.json: `findings`, `questions`, `ideas`, `challenges`, `verdict`, `recommendation`,
`tradeoffs`, `scenarios`; nor any other file of $R/iter5/review/ (response.md, final.txt, draft.txt, helpers/, the
page) or of $R/iter5/reflect/. You are blind to what the review found.

Find in the text of the skill, through its meanings:
- the same fact stated in two places, or a fact restated where a link would do;
- two meanings that contradict, or that an agent could not obey together;
- a meaning that no requirement or route needs;
- a meaning too vague for an agent to act on, or one that needs a term the skill never defines;
- density: words of the witnessed lines per meaning, by file and section; name the outliers either way.

Return in $R/iter6/t2/return.md and send back: at most 20 findings, ranked by what each would cost an agent that
follows the skill, each with the meaning texts, their `at` places, and the one-line change it asks for; then the
density table; then what you could not judge from meanings alone. Change no other file; start no agent.
