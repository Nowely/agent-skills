# Releasing

One procedure for every plugin in the marketplace. Releases use annotated `<plugin>@X.Y.Z` tags and matching GitHub
releases. Never move or recreate a published tag, and never publish from an unclean tree.

> Entrust tags start at `entrust@0.16.0`; earlier `codex-delegate@*` tags are the same plugin under its previous name.

## 1. Prepare on the PR branch

All product work, reviews, and local checks finish on the PR branch before setting the version.

1. **Bump version and changelog** in one command (updates `plugin.json`, every `SKILL.md` `metadata.version`,
   entrust's `driver.mjs` `VERSION` when present, and promotes `## Unreleased` in `CHANGELOG.md`):

   ```bash
   node scripts/release.mjs bump <plugin> <X.Y.Z>
   ```

   Commit the bump as its own commit on the PR branch.
2. **Run local checks for what changed:**
   - `node scripts/skills.test.mjs` when any `SKILL.md` or linked file changed.
   - `entrust`: affected suites in `plugins/entrust/evals/` (including `node evals/conformance.test.mjs` if the Codex
     driver, fixture, or conformance suite changed).
   - `terse`: `node plugins/terse/evals/pages.test.mjs` and `node plugins/terse/plugin/skills/rewrite/scripts/selftest.mjs`.
   - Token-spending or live checks (`fidelity.test.mjs --require-live`, `orchestrate-live.test.mjs`, `clarity` trigger
     runs, cross-plugin live probes) are not release requirements and run only when explicitly requested.
3. **Review and verify:** review the release diff (no scratch files or credentials) and run:

   ```bash
   node scripts/release.mjs verify <plugin> <X.Y.Z>
   ```

4. **Get one approval for the package:** show the version, diff summary, changelog notes, checks run (and live checks
   not run), and whether local plugin caches should be updated. One approval covers push, PR, squash merge, tag, GitHub
   release, and any listed local update; editing the tree afterwards voids it.

## 2. Wait for PR CI

Push the branch, open the PR, and wait for required CI (`gh pr checks <n> --watch`). PR CI runs the full offline set
on Ubuntu. Test macOS behaviour locally when the diff touches it. Do not rerun green CI on the same head.
A red PR run blocks the release.

## 3. Publish

> **Already merged candidate:** when publishing an already merged, versioned PR, confirm required PR CI was green on its
> head and start here. Do not reopen development, edit the changelog, or propose new tests, live checks, or reviews.

1. **Merge** (skip if already merged):

   ```bash
   gh pr merge <n> --squash --match-head-commit <head>
   ```

2. **Check out the merge commit and verify no release-path drift:**

   ```bash
   git fetch origin
   MERGE=$(gh pr view <n> --json mergeCommit -q .mergeCommit.oid)
   git switch --detach "$MERGE"
   node scripts/release.mjs verify <plugin> <X.Y.Z> --head <head>
   ```

    Stop if verification fails (non-empty diff means `main` moved under the plugin during merge). Before tagging
    `entrust`, confirm the full offline suite passes on Apple silicon at `$MERGE`. Use the macOS CI job on `main`,
    or run `(cd plugins/entrust && CI=true node evals/run-all.mjs --skip-conformance)` locally on Apple silicon.
3. **Tag and create the GitHub release:**

   ```bash
   node scripts/release.mjs notes <plugin> <X.Y.Z> --out "$TMPDIR/notes-<plugin>-<X.Y.Z>.md"
   git tag -a <plugin>@<X.Y.Z> -m '<plugin> <X.Y.Z>' "$MERGE"
   git push origin <plugin>@<X.Y.Z>
   gh release create <plugin>@<X.Y.Z> --verify-tag --title '<plugin> <X.Y.Z>' \
     --notes-file "$TMPDIR/notes-<plugin>-<X.Y.Z>.md"
   ```

   Confirm with `gh release view <plugin>@<X.Y.Z> --json isDraft,url` that it is published (not draft), and leave the
   worktree on `$MERGE`.
4. **Update local plugins** (only when approved/requested):
   - Claude Code: `claude plugin update <plugin>@nowely` then `claude plugin list`.
   - Codex: `codex plugin marketplace upgrade nowely` then `codex plugin list`.
