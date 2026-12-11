# Skill page or standing agent instructions (provisional)

Start with the vendor's guidance for the model that will load the text: Anthropic's [skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) and its [prompting guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) with the page for that model, OpenAI's [skills](https://learn.chatgpt.com/docs/build-skills) and [prompting](https://learn.chatgpt.com/docs/prompting) guides. The reader of a SKILL.md, a plugin's agent file, or a CLAUDE.md or AGENTS.md section is that model, so these pages are the authority; where a rule is measured on one model, check it against the page for yours.

The model reads the description to decide whether to load the skill, then follows the body for the rest of the session. Say in the description what the skill does and when to use it, trigger words first, and keep it short: hosts budget descriptions and cut them. Let the body route: the steps and standing rules in SKILL.md, detail in files it links directly, a long file opening with its contents. State the result, and fix the process only where the work is fragile, with the reason on that line. Name what to run, what to read, and what must be installed. After a compaction, hosts that re-attach invoked skills (such as Claude Code) trim the body at a per-skill and combined token budget, so any rule past that point is lost for the rest of a long session; re-attachment also belongs to the invoking process and may not survive resuming in a new process. Exact numeric budgets and length limits belong to the vendor documentation, the open specification, and the repository's skill checker — keep this genre note free of hardcoded figures and follow the structural rules:

- a lowercase alphanumeric-and-hyphen `name` matching the skill folder, within the open specification's length cap;
- concise `description` (and `when_to_use` where supported) within host listing and open-specification limits;
- a compact `SKILL.md` body that fits within the open specification's line budget and the host's compaction cap;
- every reference file linked directly from `SKILL.md` (one level deep, not only through another reference);
- a table of contents near the top of long reference files so a truncated preview still surfaces every section;
- forward slashes in file paths, even on Windows.

When a page is cut to fit that budget, a restated fact goes only where its owner states the same fact, in the same words, at the moment the page's reader meets it; a file that holds the topic, or holds the fact at another step, is not its owner. Every event the page handles keeps a line of its own on the page, and a rewritten sentence keeps the old one's conditions, not only its words. Cutting an existing skill page down to fit often loses conditions in exactly these ways unless every removed sentence is audited and a fresh reader tests the result.

Do not restate what the model already does unprompted, turn a dated measurement into an instruction that expires, or add emphasis in capitals. Test the page on realistic requests, with each model that will load it, against a run without it.

## Example

Before: a large delegation skill kept its prompt template, its traps, and its reference list near the bottom. In a long session, compaction cut the tail and the coordinator went on without those sections. After: event-only steps (such as approvals, preserved worktrees, or stopping an agent) moved into the reference files that own them, each linked at the line where the event comes up, so the body fits within the host's compaction budget and re-attaches whole.
