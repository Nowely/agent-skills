# Session retro: what the coordinator of a week's rnd work knew that rnd does not say

**Question.** The owner judged that a fresh session running `entrust:rnd` is not as good as the coordinator that
developed it over a week (2026-11-21 to 2026-11-28; runs `2026-11-26-skill-creator`, `2026-11-28-rnd-research`,
`2026-11-28-rnd-dense`), because what the coordinator learned lives in its context. What is it, and where does each
part belong? The owner's words for this run: [messages.md](messages.md).

**Method.**
1. The coordinator wrote its own inventory from context alone and sealed it (a SHA-256 digest, kept outside the
   repository) before opening either reader's return: [coordinator-inventory.md](coordinator-inventory.md), 37 items.
2. A script extracted the owner's messages and the coordinator's replies from the session's transcript (a private
   extract, not kept); a second pass recovered 22 messages the owner sent mid-turn, which the first had dropped.
3. Two fresh readers read it independently: [reader-a.md](reader-a.md) (Fable), [reader-b.md](reader-b.md) (Opus).
4. The coordinator compared them with its inventory: [merge-note.md](merge-note.md).
5. Two critics on Fable: one on where decisions are recorded ([adr-critic.md](adr-critic.md)), one of direction on what
   goes where and how to show it works ([critic-of-direction.md](critic-of-direction.md)).
6. A privacy reader (Opus) read every file before it entered the repository; quotations of the owner are paraphrased,
   other Russian quotes translated, clock times of the owner's messages removed. The briefs as sent:
   [briefs.md](briefs.md) (their `readerA-return.md` and the like are this folder's `reader-a.md` and the like).

**Results.**
- Ten things only the readers found, lost from the coordinator's context or never seen as a pattern
  ([merge-note.md](merge-note.md)): among them reflection proposed unasked, which the owner had to ask for 3 to 5 times;
  the v2 fixation, the longest loop of the week; questions in the coordinator's own terms; a correction from the owner
  taken as an order; long cloud-session practice.
- Decisions put to the owner: 67 by reader A, 53 by reader B (they count differently); the owner took the
  recommendation in 37 of each, and in every one of the last seven.
- The critic of direction's finding: what the coordinator has and a fresh session lacks is mostly steering between
  runs, and rnd describes one run; about half of the list is text rnd already has and the coordinator did not follow,
  which more text does not cure. Its changes, by expected effect: the critic of direction as its own `default` lens on
  an observable non-convergence or the user's ask, with the user's round budget in the plan; `AGENTS.md` saying what
  proceeds without the owner (reversible, critic-backed, reported) and what waits (the owner's values, a fact's value,
  irreversible or outside steps, spend beyond the plan); the user's requirements as a file of the skill's record.
- The ADR critic: one `DECISIONS.md` per plugin and one at the root, entries `## D<n>.`, admitted only when the owner
  chose among options and a later session would propose a rejected one again; rnd gains no line for it.

**Next** (approved by the owner, [messages.md](messages.md) item 3): a test on forks, not requests: two run folders
caught in the middle, the current rnd run on them first, and a change written only for a fork it gets wrong.
