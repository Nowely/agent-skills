---
name: rethink
description: >-
  Decides what a text should say, in what order and in what form, before it is written: the genre's
  order, a plan on one screen, and the form and rationalizer critics on that plan. Returns the plan and
  stops; `rewrite` writes from it. Use when you want to agree the shape first.
disable-model-invocation: true
metadata:
  version: "0.7.0"
license: MIT
---

The shape first, when the user wants to see it before any prose. The same roles `rewrite` runs, stopped
at the plan: [roles.md](../../references/roles.md), working from
[rules.md](../../references/rules.md), a pleasant read first. The writer gets the sentence layer,
[writing-rules.md](../../references/writing-rules.md) and [curse-of-knowledge.md](../../references/curse-of-knowledge.md),
as its brief's `<SENTENCES>`; how a claim is checked against its world is in [truth.md](../../references/truth.md).

1. **One message to the user.** Ask, in one message: the path of an `audit` report on this text, if there is
   one; what the text is for and who reads it, in their words; what it must and must not say; for an existing
   text, whether its shape stands or should follow the genre. Given an audit report, its reader profile and
   shape verdict answer what they cover, and only the rest is asked. When the user says the shape stands, the
   plan keeps that shape and the critics judge what each part says. It names no mode: no role here runs code. In the same message,
   announce the agents, each with its model from the tiers in `roles.md`: the writer (brief 1), the genre scout
   (brief 2) when the kind has no notes, and the two critics (briefs 4 and 5). Then wait for the
   word. Keep the user's answers verbatim, every message that carries them, in `purpose.md` of the run directory, created by
   [run.md](../../references/run.md) with a slug ending in `-rethink`.
2. **The best texts of its kind.** From [genres/](../../references/genres/) where the kind has notes;
   otherwise the genre scout, brief 2, first; its table goes into the run directory as `genre.md`. On the user's
   word it becomes a note under `references/genres/` in the checkout of this plugin they name.
3. **The context, then the plan.** The writer, brief 1, stopped before the text: `context.md` first —
   what the thing is, who reads it, what they need first, what would make them want it and choose it over
   what it resembles, the one thought — then each part, what it gives this reader, the device that carries
   it — the plan's share of a pleasant read — and a word budget, in `01-plan.md`. One screen: the plan, not
   `context.md`. Add to brief 1: "Stop after the plan: write no text, and write the plan to `<OUT>/01-plan.md`."
4. **Two independent critics on the frozen plan**: form, brief 5, and the rationalizer, brief 4, each asking of every
   part whether this reader needs it here or would want it. Batch them to the host's capacity as `roles.md` says:
   both at once when the host allows two agents, otherwise one after the other. In both briefs `<DOC>` is
   `01-plan.md`.
5. **The hand-over.** Continue the same writer, as the host continues an agent, with both reports, still stopped
   before prose, to write `02-plan.md` and the list of findings applied or declined with reasons. Return that plan
   and what is asked of the user: their word on it, or the sections that are wrong. Then stop. `rewrite` starts
   from the plan they agreed, given its path. Use the [relayed-result note](../../references/genres/relayed-result.md), and
   account for later objections through the [owner-feedback brief](../../references/roles.md#13-owner-feedback):
   the same writer takes them, and its plan takes the next number.

Agreeing the shape first reduces the risk of polishing a draft that solves the wrong problem; the dated record is
[M26](../../references/measurements.md#m26) and [M29](../../references/measurements.md#m29).
