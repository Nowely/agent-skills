# The run directory

Each skill that makes a run uses this recipe (`SKILL_DIR` is the directory containing the active skill's `SKILL.md`).
Keep the run outside the repository that holds the text unless the user explicitly chooses otherwise. Leave `RUN_ROOT`
empty for the runtime's default temporary workspace (`<tmp>/terse/<project>/run-<slug>-<hex>/`), or set it to an
absolute durable directory—or an active `entrust` `<run>` directory—to nest the run there (`<root>/terse-<slug>-<hex>/`).
Temporary storage may be purged by the operating system, so a run needed later requires supplying a durable
`RUN_ROOT` or copying files out. `<slug>` is a single filename naming the text; a `rethink` slug ends in `-rethink`.

```bash
SKILL_DIR="<installed-skill>"
RUN_ROOT=""
RUN=$(node "$SKILL_DIR/../../scripts/run.mjs" init ${RUN_ROOT:+--root "$RUN_ROOT"} "<slug>") && printf '%s\n' "$RUN"
```

Pass `RUN` in later commands and agent briefs; keep the owner's words in `purpose.md`, and name the path to the user
and in the run's files (the next skill receives it from the user or `latest`). After compaction, recover the latest run
with `node "$SKILL_DIR/../../scripts/run.mjs" latest ${RUN_ROOT:+--root "$RUN_ROOT"} [--slug <slug>]` (prints `RUN=`, `ARTIFACTS=`,
and `ROOT_ARTIFACTS=` when `--root` holds known artifacts). Read any linked `requirements.md` with its contract.
If `contract.md` or `purpose.md`
already exists in `RUN` or `RUN_ROOT` (for example from an upstream `entrust:analyst` run), reuse its verified facts
and owner-confirmed decisions (such as a `Status: ready` contract) instead of re-asking answered questions, while
treating open choices and analyst recommendations in a `Status: draft` or `Status: gaps` contract as unconfirmed
inputs to confirm rather than settled requirements. An audit's report goes into the repository only in the folder the
user settles; every path in that report is relative to the repository. Running code in full mode still uses a disposable
copy under the runtime's temporary root, even when the report directory is durable.
