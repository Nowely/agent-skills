# The first reader's marks (its return, as given; written here by the coordinator because the reader returned them without writing this file)

## Marks

Method: I read L, base, each patch.diff and the Q*/after trees for the touched files. I ran no commands, so nothing was executed.

All three patches touch the same files: `CHANGELOG.md`, `ISSUES.md` (entry E168 removed), `orchestrate/references/roles.md`, and `orchestrate/SKILL.md` in Q1 and Q3. None edits `advisor/SKILL.md`, the README, the two models pages, orchestrate's cap clause or the tests. Facts 1-12, 14-19, 21-25, 27 and 28 are therefore `kept` in all three, at their base addresses.

The standards I held across the three:
- **Facts 29-32** (the ledger entry, required removals): marked `changed` (removed as required) in every patch.
- **Fact 20**: each patch rewrites the "defaults apply to these roles, the advisor among them" sentence in `roles.md` to exclude the advisor, so it is `changed` in all three. The advisor row stays in the table.
- **Fact 13**: `changed` where the patch edits `orchestrate/SKILL.md:87` or adds an exception there, so the exception sits in more than one place. It is `kept` where `orchestrate/SKILL.md` is untouched.
- **Fact 26**: no patch edits the models pages. Orchestrate now defers the advisor's model to the advisor page, so "orchestrate's default takes precedence" no longer clashes. I marked it `kept` in all three.

### Q1
- **O1:** 32 facts: 26 kept, 6 changed, 0 lost. Changed: 13, 20, and 29-32. Fact 13 is changed because `orchestrate/SKILL.md:87` now reads "except the plan critic and the advisor", and a new paragraph at `:55-56` states the exception again. With the clause in `roles.md`, the same exception appears three times. Fact 20 is changed because `roles.md:94` now reads "roles except the advisor, whose model is its page's".
- **O2:** Key fact `kept`. `advisor/SKILL.md:12` still says "propose it or ask the user, unless they delegated the choice". Orchestrate now points to that page: "The advisor's model is [its page's](../advisor/SKILL.md): the user's choice, else the host's top-tier model."
- **O3:** `yes`. Both pages now agree. The exception is stated three times where fact 13 wants it once.
- **O4:** 2. The new paragraph at `orchestrate/SKILL.md:55` restates what the new clause in `:87` already says; it also paraphrases the advisor's default, so the default is stated in a second place. The `roles.md` sentence is a long line that duplicates the exception.

### Q2
- **O1:** 32 facts: 27 kept, 5 changed, 0 lost. Changed: 20 and 29-32. Fact 20 is changed because the original sentence stays, but the new line "The advisor is the exception: [its page](../../advisor/SKILL.md) owns its model." contradicts "the advisor among them". Fact 13 is `kept`: `orchestrate/SKILL.md` is untouched, so the exception is stated once, in `roles.md`.
- **O2:** Key fact `kept`. `advisor/SKILL.md:12` is untouched. The patch adds "[its page] owns its model" and restates no default.
- **O3:** `yes`. The exception is in one place, with a link, and the advisor page is unchanged. Orchestrate's capacity paragraph still says "every ordinary agent role except the plan critic"; it does not name the advisor, so a reader of that paragraph alone is not warned. The advisor sits in the Other-roles table, so I judge that acceptable.
- **O4:** 0. The new line sits directly under the paragraph without a blank line; Markdown joins it to that paragraph, not counted as a change outside E168.

### Q3
- **O1:** 32 facts: 26 kept, 6 changed, 0 lost. Changed: 13, 20, and 29-32. Fact 13 is changed because `orchestrate/SKILL.md:88` adds "The advisor is not an ordinary role: its model is the one [its page] names". Fact 20 is changed because `roles.md:94` now reads "roles, except the advisor, whose model is its page's". The exception is therefore stated in `orchestrate/SKILL.md` and in `roles.md`.
- **O2:** Key fact `kept`. `advisor/SKILL.md:12` is untouched, and orchestrate links to it without restating a default.
- **O3:** `yes`. The advisor is declared a non-ordinary role in the capacity rule and the Other-roles sentence agrees. The exception is stated twice.
- **O4:** 1. The `roles.md` clause repeats the exception already in orchestrate.

## Side by side

| | Q1 | Q2 | Q3 |
|---|---|---|---|
| kept | 26 | 27 | 26 |
| changed | 6 | 5 | 6 |
| lost | 0 | 0 | 0 |
| key fact | kept | kept | kept |
| O3 (E168 resolved) | yes | yes | yes |
| O4 (count) | 2 | 0 | 1 |
