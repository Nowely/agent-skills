# Defects found in passing

## Markdown link checks

- **Truncated destination.** In `scripts/hygiene.test.mjs`, `checkDocLinks` stops an inline destination at the first closing parenthesis. With an existing file named `guide(copy).md` and heading `Start`, the checker reports a missing file named `guide(copy` for `guide(copy).md#start`. The encoded name passes. Reproduced on temporary documents. Check both existing and missing sections after a balanced pair of parentheses and preserve optional titles.
- **Example anchors.** In the same file, `collectAnchors` scans raw HTML in fenced examples. A link to `guide.md#example` passed when the only matching anchor was inside a code block. Check an actual anchor beside a fenced example before changing the scan.

## Diagnostic order in release tests

**Observed in local fixtures.** Sorting the same distinct internal identifiers in the message from `scripts/release.mjs` makes both the invalid-entry case in `scripts/release.test.mjs` and the changelog case in `scripts/hygiene.test.mjs` fail. The command still refused the entry before writing and both consumers still reported all the identifiers. Confirm whether encounter order is a required output. If it is incidental, allow other orders while detecting missing, duplicated and unexpected codes.
