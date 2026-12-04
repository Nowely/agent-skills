# The answer

## Lint and measure

Lint the draft
with `node "<skill-dir>/scripts/lint-draft.mjs" --agents "<Model> <id>, …" --receipts <ledger> <draft>`, the
workers' and the verifier's ledgers as receipts (`--help` defines them).
Before the answer, where the host's adapter says how to measure a run ([Claude's](../../claude/SKILL.md): `prepare-feedback`'s `measure`), run that
measurement with `--card <scope>/card.md` and report its context figures; where it says none, the answer says the
run was not measured.
Measure before the final read, so the reader reads the figures; the final reader's own launch falls outside them, and the
answer says so.

## Before it goes out

The answer names every agent that ran, or names it as dropped, with any dropped task or check, and a success
claim names the evidence behind it or says it is unverified. A verdict the verifier marked as judgement alone,
with no executed check, goes into the answer as such, and says so when its judge shares the workers' model family.
Before the answer goes out, run `card.mjs check` and settle the problems it lists; name a dropped agent in the answer.
The answer gives no card path or link.
Your own reads stand beside the agents' tokens, and `unknown` where nothing counted them.

## A recommendation

Recommend only what an analysis stands behind. For each item the user must decide: the problem, what it costs the user, two or more options with closing it among them, what each removes or moves and who relies on it, and an outside critic's view of the recommendation. An item with no such analysis goes to the user as a question with the options known so far, never as a recommendation.

## The read

On the [mechanical-edit route](mechanical-edit.md), lint the draft with the worker's ledger alone, then report the worker's read-back or its failure and finish here: no final reader reads it.

One reader reads the linted draft before it goes out, never per return; a publication (a README, a changelog, a
synthesis) is read the same way. The card decides who reads: when it ran the architecture critic or no verifier,
or the answer is a publication, a fresh [final reader](roles.md#other-roles), given only the request, the draft's
path and the artifact paths; otherwise the verifier's thread, continued. Either reader:

1. re-reads the user's request verbatim;
2. tags each claim of the draft as backed by a raw artifact, by its own earlier report only, or unbacked;
3. lists each request item the draft does not answer.

It also checks that the draft dropped or softened no caveat that changes the decision (lost permanent test coverage,
changed live parameters, a do-not-ship or conditional verdict) from the verifier's or a reviewer's artifacts.
It returns three lists in `result`: the claims a raw artifact backs, the claims backed only by its own earlier
report or by nothing, and the request items the draft does not answer.

Standing lines the user's or the host's rules require (such as `Next:`) are in the draft before the read. A follow-up
on delivered work closes the card with `add stage … --state done` and a phase report, without the full ceremony.
Lint the draft last, then start the read with a message that names the draft's path. Fix each gap or name it
open; a changed draft is linted again and gets the second read, and no answer gets more than two. After the
second read the only change allowed is an `Open:` list appended to the draft, each item quoting a gap the reader
returned; then send it. The user receives the text that was read: a shorter message sent instead quotes it and
restates nothing, and any change after a read is a new read.
