#!/usr/bin/env node
// Structural checks for the advisor page and offline fixtures for the live gate's report checks.
// What the page says is not pinned sentence by sentence here; real routing and continuation belong to
// the live gate.
import fs from "node:fs";
import path from "node:path";
import { ROOT, registry, runCases, summarize, tempDir } from "./lib/harness.mjs";
import { advisorReportProblems } from "./lib/advisor-reports.mjs";

const { cases: CASES, test } = registry();
const file = path.join(ROOT, "skills/advisor/SKILL.md");
const text = fs.readFileSync(file, "utf8");

test("advisor remains explicit-only and concise",
  "the advisor must not start in work that did not request it",
  () => /^name: advisor$/m.test(text)
    && /^disable-model-invocation: true$/m.test(text)
    && text.replace(/\n+$/, "").split("\n").length <= 30
    || "frontmatter or concise-page bound failed");

test("advisor model selection follows user authority",
  "a named model wins, and an unavailable choice is not silently replaced",
  () => text.includes("Use the model the user named")
    && text.includes("unless they delegated the choice")
    && text.includes("wait for approval unless an authorized fallback already covers them")
    || "advisor selection policy is missing");

test("the external adapter owns transport details",
  "the common advisor page should not duplicate a provider's headers and report paths",
  () => !/^ {4}(MODEL|OUTPUT_SCHEMA|TASK):/m.test(text) || "the page carries an adapter's header block");

test("advisor continuations require a successful return and report on the original thread",
  "a prompt alone or a valid RESUME path can mask a missing consultation or a different actual thread",
  () => {
    const dir = tempDir("advisor-");
    const turn = (n, resume, fields = {}) => {
      const report = path.join(dir, `turn-${n}.json`);
      fs.writeFileSync(report, JSON.stringify({ threadId: "first", exitCode: 0, turnStatus: "completed", ...fields }));
      return { text: resume ? `RESUME: ${resume}` : "", report, done: true };
    };
    const initial = turn(1), later = turn(2, initial.report), resumed = turn(4, "first");
    const ok = advisorReportProblems([initial, later, resumed]);
    if (ok.length) return ok.join("; ");
    for (const [label, turns] of [
      ["no relay", [initial, { ...later, done: false }, resumed]],
      ["no report after pause", [initial, later, { ...resumed, report: null }]],
      ["failed report", [initial, turn(5, initial.report, { exitCode: 1 })]],
      ["changed thread", [initial, later, turn(6, later.report, { threadId: "other" })]],
      ["invalid resume", [initial, { ...later, text: "RESUME: last" }]],
    ]) if (!advisorReportProblems(turns).length) return `accepted ${label}`;
    return true;
  });

process.exit(summarize(await runCases(CASES), CASES.length));
