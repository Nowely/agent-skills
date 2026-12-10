# Releasing

One procedure for every plugin in the marketplace. Releases use annotated `<plugin>@X.Y.Z` tags and matching GitHub
releases. Never move or recreate a published tag, and never publish from an unclean tree.

> Entrust tags start at `entrust@0.16.0`; earlier `codex-delegate@*` tags are the same plugin under its previous name.
>
> GitHub Releases before 2026-12-09 were retrospectively synced to the cleaned `main` changelogs; the original release text stays in git history on the immutable tag commits.

**A request to release is the go-ahead.** When the owner asks for a release, it starts at once and runs to the end.
The request covers the push, the PR, the squash merge, the tag and the GitHub release: no further approval, no
waiting on CI, and no rerun of the suites, which run throughout development
([ADR-0003](decisions/0003-ship-releases-on-owner-request-without-waiting-on-ci.md)).
The checks below take seconds. A CI result already known when the release starts, green or red, goes into the report;
it does not hold the release. Token-spending or live checks (`fidelity.test.mjs --require-live`,
`orchestrate-live.test.mjs`, `clarity` trigger runs, cross-plugin live probes) run only when the owner asks for them.

## 1. Prepare on the PR branch

> **Release notes format:** Write `## Unreleased` for plugin users as short `- ` bullets (<= 400 chars each), optionally
> under standard headings (`Breaking`, `Added`, `Changed`, `Fixed`, `Removed`, `Deprecated`, `Security`). Keep internal
> checks/validation sections, `Known issues`, `research/`, `evals/`, `decisions/`, or `DESIGN.md` paths, and internal
> IDs (`E<n>`, `D<n>`, `ADR-<n>`) out of release notes. `release.mjs bump`, `verify`, and `notes` enforce this automatically.

1. **Bump version and changelog** in one command (updates `plugin.json`, every `SKILL.md` `metadata.version`,
   entrust's `driver.mjs` `VERSION` when present, and promotes `## Unreleased` in `CHANGELOG.md`):

   ```bash
   node scripts/release.mjs bump <plugin> <X.Y.Z>
   ```

   Commit the bump as its own commit on the PR branch.
2. **Review and verify:** read the release diff for scratch files or credentials, then run:

   ```bash
   node scripts/release.mjs verify <plugin> <X.Y.Z>
   ```

   Also run `node scripts/skills.test.mjs` here (the bump edits every `SKILL.md`, and the suite takes under a second).
   Push the branch and open the PR if it is not open.

## 2. Publish

> **Already merged candidate:** when publishing an already merged, versioned PR, start at step 2 of this section. Do
> not reopen development, edit the changelog, or propose new tests, live checks, or reviews.

1. **Merge** right after the push, without waiting for its CI (`<head>` is the commit `verify` passed on):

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

   Stop if verification fails: a non-empty diff means `main` moved under the release paths (the plugin, `AGENTS.md`,
   `RELEASING.md`, `.claude-plugin`) during the merge. CI on `main`, Ubuntu and macOS alike, is not waited for and does
   not hold the release; a failure there goes into the report.
3. **Tag and create the GitHub release:**

   ```bash
   node scripts/release.mjs notes <plugin> <X.Y.Z> --out "${TMPDIR:-/tmp}/notes-<plugin>-<X.Y.Z>.md"
   git tag -a <plugin>@<X.Y.Z> -m '<plugin> <X.Y.Z>' "$MERGE"
   git push origin <plugin>@<X.Y.Z>
   gh release create <plugin>@<X.Y.Z> --verify-tag --title '<plugin> <X.Y.Z>' \
     --notes-file "${TMPDIR:-/tmp}/notes-<plugin>-<X.Y.Z>.md"
   ```

   Confirm with `gh release view <plugin>@<X.Y.Z> --json isDraft,url` that it is published (not draft), and leave the
   worktree on `$MERGE`. A session that may not push tags or create releases (an HTTP 403) gives the owner these
   commands with `$MERGE` filled in, then reports (step 5).
4. **Update local plugins** when the owner asks:
   - Claude Code: `claude plugin update <plugin>@nowely` then `claude plugin list`.
   - Codex: `codex plugin marketplace upgrade nowely` then `codex plugin list`.
5. **Report** the version, the changelog notes, the merge commit, the release URL (or the commands left to the owner),
   and the CI results known at that moment.
