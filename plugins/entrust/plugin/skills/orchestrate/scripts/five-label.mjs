// The pattern that marks one of the five return labels at the start of a line. A module of its own that
// reads nothing at load: lint-draft.mjs reads every adapter.json when it loads, and a script that only
// needs the pattern must not fail on a malformed adapter declaration.
export const FIVE = /^\s*(?:[-*]\s+)?(?:\*\*)?(status|result|evidence|artifacts|open)(?:\*\*)?:/i;
