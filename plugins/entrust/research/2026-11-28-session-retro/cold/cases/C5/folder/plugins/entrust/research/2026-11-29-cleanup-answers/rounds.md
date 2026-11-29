# Rounds

Each round, the session writes a patch to step 3 of `plugins/entrust/plugin/skills/cleanup/SKILL.md`, which is not
applied to the tree during the rounds. A new Claude Opus subagent judges it on [critic-brief.md](critic-brief.md);
a new Claude Sonnet subagent answers the twelve replies of [scenarios.md](scenarios.md) from the page with the patch
applied, and the session marks its answers against the key. A regression is a reply right in the round before and
wrong in this one.

| Round | Patch | Critic | Must change | Reader's marks | Wrong | Regressions |
|---|---|---|---|---|---|---|
| 0 | — (the page as found) | — | — | [00-marks.md](00-marks.md): 8 of 12 | 2, 3, 6, 12 | — |
| 1 | [01-step3.patch](01-step3.patch) | [01-critic.md](01-critic.md), Opus C1 | 2 | [01-marks.md](01-marks.md): 10 of 12 | 6, 12 | 0 |
| 2 | [02-step3.patch](02-step3.patch) | [02-critic.md](02-critic.md), Opus C2 | 1 | [02-marks.md](02-marks.md): 11 of 12 | 12 | 0 |

Each agent's tokens and time are in its file's header.

## Round 0

The page as found takes "Yes", "yes please", "go", "go ahead", "apply it" or «да» as the proposal. The reader asked
again on «ок, удаляй» and «давай» (2, 3), added the kept digit on «да, но оставь 4» (6), and sent the proposal on
«да, только то, что старше недели» (12). Replies 2 and 6 are the two halves of the owner's report, reproduced.

## Round 1

`01-step3.patch` replaced the list with "any reply that agrees, in whatever words or language". Opus C1's two
must-change: a "but keep" still adds the digit it keeps (M1, reply 6), and "agrees" has no edge once the examples
are gone (M2, reply 12). The reader now took 2 and 3 as yes; 6 and 12 stayed wrong.

## Round 2

`02-step3.patch` brought the examples back, «ок, удаляй» and «давай» among them, bounded the rule to "an affirmative
with no digits", and added "an affirmative with a condition applies it". Opus C2's one must-change: "applies it"
lets the agent turn a condition into numbers of its own choosing, where the snapshot binds numbers to what was shown
(M1, reply 12). The reader now got 6 right; on 12 it sent `1`, chosen by the listing's dates.
