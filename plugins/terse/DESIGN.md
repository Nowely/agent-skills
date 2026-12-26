# terse — Design & Architectural Boundaries

Documentation evaluation and writing refinement plugin focused on reader comprehension, verifiable truth, and elimination of AI filler.

## Mission

Make technical documents and everyday agent communication dense with accurate meaning: verify every factual claim against its source or codebase, agree the document's structure before rewriting sentences, and test comprehension through fresh cold readers rather than author intuition or stylistic checklists.

## Core Principles

1. **Shape before prose.** A document with the wrong structure or missing reader goals cannot be fixed at the sentence level; agree outline and reader value (`rethink`) before investing in a full rewrite (`rewrite`).
2. **Ground every claim in sources.** Factual statements must trace to real code, configs, or cited measurements; truth critics verify references directly (and execute examples in full mode) rather than trusting plausible wording.
3. **Reader comprehension over author preference.** Measure documentation quality using fresh, naive readers asked concrete task questions with and without the text—not self-reported clarity or generic aesthetic preferences.
4. **Targeted preservation over blind compression.** Brevity never overrides accuracy or safety: conditions, limits, and warnings at decision points stay intact while filler, restatement, and internal history are cut.
5. **Context-first advice, not universal recipes.** Guidelines and genre notes adapt to what a specific reader needs from that artifact (`clarity`, `rules.md`, genre notes); prose checklists never override task context or domain precedent.
6. **Verify repairs do not regress.** Every repair round runs structural checks (such as word-count comparisons per section) and verifies integrity blocks (`writing-rules.md`, `curse-of-knowledge.md` SHA blocks) so fixing one section never breaks another.

## Non-Goals

- **Unverified or speculative copywriting.** `terse` refuses to ship claims unsupported by the repository or measured sources, even if unverified copy reads smoothly.
- **Standalone "no-change" gatekeeper skills.** Assessment (`audit`) reports deficits and reader scores without acting as an automated blocker or adding an extra triage skill in front of the writer.
- **Overwriting user repositories silently.** Deep skills write drafts and diffs into isolated run directories (`run.md`) and wait for explicit owner approval before modifying tracked files.
- **Multi-agent orchestration or code architecture review.** Process orchestration and code/skill engineering belong to `entrust`.

## Skill Map & Boundaries

| Skill | Responsibility | Boundary |
| --- | --- | --- |
| [`audit`](plugin/skills/audit/SKILL.md) | Evaluates an existing document: builds reader profiles, verifies claims against code/sources, quizzes fresh readers with/without the doc, and maps failures to exact file lines. | Diagnostic only; proposes no replacement draft and mutates no tracked documentation. |
| [`rethink`](plugin/skills/rethink/SKILL.md) | Establishes document genre, target readers, section goals, and byte/word proportions via genre survey and relevance critics, returning an agreed structural outline. | Produces only a structural skeleton and reader contract; stops before prose drafting. |
| [`rewrite`](plugin/skills/rewrite/SKILL.md) | Produces a full draft from an audit or agreed shape, runs multi-angle critics (truth, relevance, form, terms, sentences, reader comprehension), repairs defects, and checks repairs structurally. | Requires agreed shape or audit baseline on deep runs; writes draft + diff to `RUN` for owner confirmation. |
| [`clarity`](plugin/skills/clarity/SKILL.md) | Zero-subagent reader checks (three pre-write questions, six drafting mechanisms, six post-write checks) and targeted genre notes for everyday answers, specs, PRs, commits, and comments. | Lightweight single-turn checklist; never launches agents or replaces deep doc engineering on large guides. |

## Shared Reference Contracts

- **Frozen verified rules:** [writing-rules.md](plugin/references/writing-rules.md) and [curse-of-knowledge.md](plugin/references/curse-of-knowledge.md) carry SHA-256 integrity markers tied to measured benchmarks; update rule text and digest notes together.
- **Empirical rules & genre notes:** [rules.md](plugin/references/rules.md) anchors practical rules to corpus/owner measurements; genre notes under `plugin/references/genres/` activate only when document type requires them.
- **Run storage & measurements:** [run.md](plugin/references/run.md) owns run directory setup (`RUN_ROOT`/`RUN`); [measurements.md](plugin/references/measurements.md) holds benchmark provenance and regression history.

## Where Decisions & Evidence Live

- **Workflow & architectural decisions:** [decisions/README.md](decisions/README.md) (ADR index with context, rejected alternatives, and revisit conditions).
- **Empirical findings:** [research/README.md](research/README.md) (distilled notes from the writing-feedback corpus, vendor guidance audits, and clarity field evaluations).
- **Plugin dev rules & overview:** [AGENTS.md](AGENTS.md) and [plugin/README.md](plugin/README.md).
