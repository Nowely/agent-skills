# Critic brief

Frozen on 2026-11-29. Every round sends the text below the line to a new Claude Opus subagent through
native delegation, read-only, with `<PATCH>` replaced by that round's patch.

---

The cleanup skill's page is `plugins/entrust/plugin/skills/cleanup/SKILL.md`; the candidate change to its step 3
is `<PATCH>`, not applied. The failure it answers: a user replied «ок, удаляй» and the agent asked again whether
that was a yes; then, to «да, но оставь 4», it deleted item 4 as well. The twelve replies and their key are in
`plugins/entrust/research/2026-11-29-cleanup-answers/scenarios.md`.

Judge the page as the patch would leave it. A finding is **must change** when the patched page would lead an agent
to delete an item the user did not choose, to send nothing where the user chose, or to break a check the page is
under (`plugins/entrust/evals/cleanup.test.mjs` reads the page's two commands). Anything else is a **note**. For
each: the words, what an agent would do, and the reply in the key or one of your own that shows it. Run nothing
that writes outside your temporary directory.
