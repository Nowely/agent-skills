# Defects found in passing

## Markdown link checks

- **Truncated destination.** In `scripts/hygiene.test.mjs`, `checkDocLinks` stops an inline destination at the first closing parenthesis. With an existing file named `guide(copy).md` and heading `Start`, the checker reports a missing file named `guide(copy` for `guide(copy).md#start`. The encoded name passes. Reproduced on temporary documents. Check both existing and missing sections after a balanced pair of parentheses and preserve optional titles.
- **Example anchors.** In the same file, `collectAnchors` scans raw HTML in fenced examples. A link to `guide.md#example` passed when the only matching anchor was inside a code block. Check an actual anchor beside a fenced example before changing the scan.

## Diagnostic order in release tests

**Observed in local fixtures.** Sorting the same distinct internal identifiers in the message from `scripts/release.mjs` makes both the invalid-entry case in `scripts/release.test.mjs` and the changelog case in `scripts/hygiene.test.mjs` fail. The command still refused the entry before writing and both consumers still reported all the identifiers. Confirm whether encounter order is a required output. If it is incidental, allow other orders while detecting missing, duplicated and unexpected codes.

## Historical release sections without Unreleased

**Observed in a copy of the changelog test in `scripts/hygiene.test.mjs`.** The current `checkChangelogs` checks historical sections after a release. Its test accepts a clean history without `Unreleased` but also passed when a temporary change skipped every historical section in that situation. Use an invalid historical section with no current section to distinguish the two behaviors. Preserve the existing case where an invalid heading and a content error occur together. Only the [experimental rewrite](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7938855836) lost that latter check.
