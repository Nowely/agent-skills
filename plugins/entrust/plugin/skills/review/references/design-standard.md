# Design standard

What this review counts as clean structure, and how it compares two solutions.

## The measure

A structure costs when one change of the task touches several places that must agree, needs unrelated code read to
make it safely, or hides something the person changing it needed to know (Ousterhout's change amplification,
cognitive load and unknown unknowns). Cleanest means the result: code that is easy to read and change, each rule owned
once, every concept earning its place. It does not mean the smallest diff or the fewest functions or files.

## Principles

Where the literature disagrees, the side this review takes is stated.

1. **One owner per rule.** Changing a rule edits several places that must stay in step (shotgun surgery). Look-alike
   code that serves different rules is not a copy; merging it couples what changes apart.
2. **One reason to change per unit.** Two unrelated changes edit the same body, each reading the other's state, or a
   mode parameter switches a unit between unrelated contracts. Rules in the order they win, each reading only its
   own inputs, are already apart, even in one function.
3. **Rules do not talk through shared state.** Moving or changing one rule changes another's outcome: precedence made
   by later assignments overwriting earlier ones, a flag one rule sets and another tests. Ordered guards with early
   returns are not this.
4. **Decisions apart from effects.** Changing a decision means reading or keeping the order of writes, requests,
   counters or timers around it, or testing it needs a fake store or clock. One effect after a short decision is fine.
5. **A boundary hides a decision.** A unit earns its place when a likely change is made inside it and its callers do
   not change (Parnas; Ousterhout's deep modules). One that only forwards or renames obvious lines adds a concept.
   Deep modules over small functions: when non-trivial calculations obscure the precedence of several rules, prefer
   a short coordinator that reads as the rules in the order they win, each such calculation named; a rule that reads
   at a glance stays inline.
6. **Interfaces hide internals.** A caller interprets another unit's partial flags or intermediate values, or a unit
   changes an argument or shared object its caller does not expect.
7. **Phases own their knowledge.** Splitting work into read, parse, decide and write is sound when each phase reads
   only the previous phase's result; two phases that must agree on a format or decision are one decision split apart.
8. **Fewest concepts.** Each mechanism, option, layer and piece of state is weighed against its benefit and against
   what existing code, inputs or contracts already provide.
9. **No speculative generality.** An option, mode, registry, configuration or interface needs a concrete need in
   the task or code; one caller alone is not a defect.
10. **Trust the contract; check at the boundary.** A guard, fallback or conversion is a claim about the data, checked
    where the data comes from: noise inside a boundary that guarantees it, required at an untrusted one.
11. **Dependencies point one way.** No cycles, no lower layer knowing a higher one, no caller depending on a callee's
    internals. Compare with the project's closest precedent.
12. **Names say what.** A name that is hard to pick, or needs "and", points at a unit with two jobs.

## Leads

Sweep the changed code, kept blocks included, for these and check each before it is anything — the actual coupling,
what calls it, what the project already does: code that reaches into another unit's internals (its markup, class
names, private fields, an undocumented format); a workaround and its marks (a timer, retry or sleep, a suppressed
check, a forced cast, a comment that says hack or temporary); generality with one user; a second way to do what the
project already does; a mechanism kept beside a new default with no one asking for it. A lead ends as a finding, a
question, an idea, or a candidate set aside on the place that refutes it, which the record keeps as a challenge from
`reviewer`. A construct kept at a cost the owner may not want to pay — a mechanism's `cost`, a kept unit's `reason`
that names a burden — goes to the owner as an idea, never only in Details.

## Structure and target

Trace each mechanism's owner, inputs, effects and lifetime, and tell missing context from entanglement: overwritten
state, flags crossing rules, unrelated work needed to reach an outcome, a scattered rule, a caller reading another
unit's partial result. Difficulty tracing is a lead, not a finding.

Decide for each unit of the change: `keep` it, `fix` it in place, `split` it (its decisions from its effects, or two
jobs apart), `merge` it with a unit it must agree with, or `remove` it; while its premise is unread it is a `question`.
Record the `reason`, a kept unit included. If the burden is unclear, use the comparison below even for a keep.

Then sketch the target before the detailed passes: its units, what each owns and reuses, and the mechanisms it needs.
It is provisional and does not inherit the change's premises. Trace every requirement and rule through it. Keep the
timing, failure, retry and no-input behavior that the task, an owner decision or a contract requires, citing it; a
required outcome does not by itself require the automatic way the change reaches it. For a mechanism whose need is
unproven, sketch the simplest alternative without it: what then triggers the required behavior, what is lost, what is
unknown. An unresolved tradeoff goes to the owner as a question. Where the change already has the right structure,
say so.

## Structural comparison

First make sure both designs meet the requirements. Trace one real edit from the task, callers or shared
contract through both. Give the author the comparison:

- **Today.** What must a maintainer read and change together, and what mistake or extra work does that invite?
- **Proposed.** Who owns the decision now? What work disappears and what dependency or coordination does it add?
  Several local edits can be easier to understand than one.
- **Preserved.** Check the same behavior and effects, including a case that could invalidate the proposal.
  Similar rules may need to differ. A split can hide shared state. Keep cohesive code when a split brings no benefit.
