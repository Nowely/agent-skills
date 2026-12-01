# Checking skill selection

The [orchestration suite](../../evals/orchestrate.test.mjs) includes “skills requests apply to each invocation with their stated scope”. It checks the policy for a one-off request, a task-wide request, and the difference between a skill being available and the agent using it. Run `node evals/orchestrate.test.mjs` from `plugins/entrust/`.

To evaluate an optional skill on a task, record whether the agent opened it and which decision its contents supported. A listing in a catalogue establishes availability alone.
