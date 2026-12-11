import path from "node:path";
import { readJson } from "./harness.mjs";

// A --new prompt records intent. Each consultation needs its own completed relay and driver report.
export function advisorReportProblems(briefs) {
  const problems = [];
  let threadId;
  for (const [i, brief] of briefs.entries()) {
    const label = `advisor consultation ${i + 1}`;
    if (!brief.done) problems.push(`${label} has no successful relay return`);
    const report = brief.report && readJson(brief.report);
    if (!report?.threadId || report.exitCode !== 0 || report.turnStatus !== "completed")
      problems.push(`${label} has no successful driver report`);
    if (i === 0) {
      threadId = report?.threadId;
      continue;
    }
    const resume = /^RESUME:\s*(\S+)/m.exec(brief.text)?.[1];
    if (!resume || resume === "last") problems.push(`${label} must name the first thread or a prior report`);
    else if ((path.isAbsolute(resume) ? readJson(resume)?.threadId : resume) !== threadId)
      problems.push(`${label} requested a different thread via ${resume}`);
    if (report?.threadId && report.threadId !== threadId)
      problems.push(`${label} returned on ${report.threadId} instead of ${threadId}`);
  }
  return problems;
}
