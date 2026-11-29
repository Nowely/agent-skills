# Round 2 critic: Opus C2 on 02-step3.patch

Launched 2026-11-29 through native delegation, read-only, on [critic-brief.md](critic-brief.md). 51k tokens,
4 min 2 s (the harness's figures). Copied from its return unchanged below the line.

---

**Verdict: one must-change.** Round 1's two are answered: the examples are back and bound what counts (M2), and
«да, но оставь 4» is no longer read as adding 4 (M1).

**M1. "Applies it" lets the agent choose the numbers.** «an affirmative with a condition applies it» hands the
agent any condition to resolve on its own reading. «да, только то, что старше недели» becomes a filter the agent
runs over the listing's dates and turns into numbers the user never saw chosen; the snapshot binds each number to
what was shown (step 3's last paragraph), not to a condition. Key reply 12. The one condition the numbers can decide
is digits to keep; name it, and send any other condition back to the user.

**Notes.**
- Both commands and the snapshot rule are untouched; the recipe cases in `cleanup.test.mjs` are unaffected.
- The dash-set list of examples reads well beside the "All" question that follows.
