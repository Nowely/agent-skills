#!/usr/bin/env node
// Portable coordination boundaries, coordinate guards and the lightweight orchestrate entry point.
// Behaviour is checked separately with independent agents; prose wording is not a stable runtime contract.
import fs from "node:fs";
import path from "node:path";
import { ROOT, registry, runCases, summarize } from "./lib/harness.mjs";

const { cases: CASES, test } = registry();

const coordDir = path.join(ROOT, "skills/coordinate");
const coordSkill = fs.readFileSync(path.join(coordDir, "SKILL.md"), "utf8");
const coordBriefs = fs.readFileSync(path.join(coordDir, "references/briefs.md"), "utf8");
const coordinationPages = ["skills/coordinate/SKILL.md", "skills/coordinate/references/briefs.md", "skills/orchestrate/SKILL.md"];

const hostBindings = /\$\{CLAUDE_[A-Z_]+\}|~\/\.claude\b|\b(?:Workflow|SendMessage)\b|\bAgent (?:call|tool)\b|codex\/(?:scripts|schemas)\//;
// A page may name a host's own tools in a section headed for that host ("### In Claude Code"), and only there:
// the rest of the page stays host-neutral.
const hostSection = /^(#{2,4}) In (?:Claude Code|Codex|OpenCode)\b/;
const outsideHostSections = (text) => {
  let skip = 0;
  return text.split(/^(?=#{1,6} )/m).filter((part) => {
    const level = /^(#{1,6}) /.exec(part)?.[1].length ?? 0;
    if (skip && level && level <= skip) skip = 0;
    const m = hostSection.exec(part);
    if (m) { skip = m[1].length; return false; }
    return !skip;
  }).join("");
};

for (const name of ["coordinate", "orchestrate"]) {
  const dir = path.join(ROOT, "skills", name);
  test(`both hosts keep ${name} explicit-only`,
    "host metadata must preserve the user's chosen invocation policy",
    () => /^disable-model-invocation: true$/m.test(fs.readFileSync(path.join(dir, "SKILL.md"), "utf8"))
      && /^policy:\s*\n\s+allow_implicit_invocation: false\s*$/m.test(
        fs.readFileSync(path.join(dir, "agents/openai.yaml"), "utf8"),
      ));
}

test("coordination skills and shared modules have no host tool bindings or external-driver paths",
  "a native plan must not depend on a Claude tool name, skill interpolation or external Codex launch",
  () => {
    const modulePages = ["modules/adapter/README.md", "modules/adapter/external.md", "modules/workspace/README.md"];
    const bad = [
      ...coordinationPages.filter((rel) => hostBindings.test(outsideHostSections(fs.readFileSync(path.join(ROOT, rel), "utf8")).replace(/^## Workflow$/gm, ""))),
      ...modulePages.filter((rel) => hostBindings.test(outsideHostSections(fs.readFileSync(path.join(ROOT, rel), "utf8")))),
    ];
    return bad.length === 0 || `host binding in ${bad.join(", ")}`;
  });

test("the host-boundary check rejects a host-specific command in a native reference",
  "a boundary invariant that admits a Claude path would pass the original incompatibility",
  () => hostBindings.test('node "${CLAUDE_SKILL_DIR}/scripts/run.mjs"')
    && hostBindings.test("Continue through SendMessage")
    && hostBindings.test("codex/scripts/driver.mjs")
    && hostBindings.test(outsideHostSections("## Run\n\n### In Claude Code\n\nOne Agent call.\n\n## Read\n\nThen the Agent tool.\n"))
    && !hostBindings.test(outsideHostSections("## Run\n\n### In Claude Code\n\nOne Agent call.\n\n### In Codex\n\nA subagent.\n\n## Read\n")));

test("every operational link in either coordination skill resolves within an installed plugin",
  "installed references cannot rely on the source checkout or a deleted skill",
  () => {
    const bad = [];
    for (const name of coordinationPages) {
      for (const [, target] of fs.readFileSync(path.join(ROOT, name), "utf8").matchAll(/\]\(([^)\s]+)\)/g)) {
        if (/^[a-z]+:/i.test(target)) continue;
        const file = path.resolve(ROOT, path.dirname(name), target.split("#")[0]);
        if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file)) bad.push(`${name}: ${target}`);
      }
    }
    return bad.length === 0 || bad.join("; ");
  });

test("coordinate leaves concurrency to the host and keeps owner limits separate from estimates",
  "completed work must not exhaust the team or serialize independent top-tier tasks",
  () => {
    const problems = [];
    if (!/host capacity/i.test(coordSkill) || !/agent counts as estimates/i.test(coordSkill))
      problems.push("missing host capacity or distinction between estimates and limits");
    if (!/explicit owner limits/i.test(coordBriefs) || !/explicit total budget/i.test(coordBriefs))
      problems.push("missing owner limits or explicit budget accounting");
    if (/<= \d+`? (?:active agents|`?top`?)|the launch limit and the concurrency cap/i.test(coordSkill))
      problems.push("built-in team cap");
    if (!/^- \*\*Active:\*\*/m.test(coordBriefs) || !/^- \*\*History:\*\*/m.test(coordBriefs))
      problems.push("checkpoint must separate active agents from launch history");
    if (/direct launches used and allowed/i.test(coordBriefs))
      problems.push("checkpoint requires a launch budget");
    return problems.length === 0 || problems.join("; ");
  });

test("coordinate preserves lean VCS-neutral and host-neutral guards without cache-TTL or compaction ceremony",
  "transplanted failure-mode guards must stay concise, VCS-neutral, clean up temporary worktrees immediately, and avoid brittle 5-minute TTL assumptions",
  () => {
    const problems = [];
    if (!/3×|3x/i.test(coordSkill) || !/99%/.test(coordSkill))
      problems.push("missing runaway batch (3x) or 99% quota pause rule");
    if (!/overlapping files/i.test(coordSkill) || !/checkout-wide VCS mutations/i.test(coordSkill))
      problems.push("missing VCS-neutral parallel-writer guard");
    if (!/immediately clean up the temporary worktree/i.test(coordSkill))
      problems.push("missing immediate temporary worktree cleanup rule");
    if (/\bgit\s+(?:stash|checkout|reset|restore|clean)\b/i.test(`${coordSkill}\n${coordBriefs}`))
      problems.push("hardcoded git mutation command in VCS-neutral guard");
    if (!/Never resume a thread to judge or verify its own work/i.test(coordSkill))
      problems.push("missing fresh-judge invariant");
    if (/5[- ]?min|five minutes/i.test(coordSkill))
      problems.push("coordinate must not hardcode a 5-minute cache TTL");
    if (!/missing, cut, or\s+timed-out return[\s\S]*`unknown`/i.test(coordSkill))
      problems.push("missing unknown-return side-effect guard");
    if (!/unexecuted decisive check as `unknown`/i.test(coordSkill) || !/unexecuted decisive check is `unknown`/i.test(coordBriefs))
      problems.push("missing unexecuted decisive check = unknown rule");
    if (!/unanimous `pass`\/`approve`[\s\S]*open at least one complete return/i.test(coordSkill))
      problems.push("missing unanimous batch spot-check rule");
    if (!/checkout-wide VCS mutations/i.test(coordBriefs) || !/temporary\s+worktree cleanup to the coordinator/i.test(coordBriefs))
      problems.push("worker checklist missing parallel-writer/worktree rule");
    return problems.length === 0 || problems.join("; ");
  });

test("orchestrate uses the shared analyst and model routing",
  "both ends of the delegated requirements handoff must be discoverable in the installed plugin",
  () => {
    const skill = fs.readFileSync(path.join(ROOT, "skills/orchestrate/SKILL.md"), "utf8");
    const analyst = fs.readFileSync(path.join(ROOT, "skills/analyst/SKILL.md"), "utf8");
    const delegated = analyst.split("\n").find(line => line.startsWith("| `Delegated`"));
    return skill.includes("(../analyst/SKILL.md)") && delegated?.includes("`orchestrate`")
      && skill.includes("(../../modules/adapter/README.md#provider-and-model-routing)")
      && skill.includes("(../../modules/adapter/README.md#unavailability-tiers-and-effort)")
      && skill.includes("(../../modules/workspace/README.md#contractmd-schema)");
  });

test("retired orchestrate machinery and foreman sections stay absent",
  "the new entry point must not restore the old runtime or trigger it from host adapters",
  () => {
    const claudeSkill = fs.readFileSync(path.join(ROOT, "skills/claude/SKILL.md"), "utf8");
    const codexOrch = fs.readFileSync(path.join(ROOT, "skills/codex/references/orchestration.md"), "utf8");
    const problems = [];
    for (const name of ["scripts", "references"]) {
      if (fs.existsSync(path.join(ROOT, "skills/orchestrate", name))) problems.push(`unexpected orchestrate/${name}`);
    }
    if (/\/entrust:orchestrate/.test(claudeSkill)) problems.push("claude/SKILL.md still triggers on /entrust:orchestrate");
    if (/^## The foreman$/m.test(claudeSkill)) problems.push("claude/SKILL.md still defines ## The foreman");
    if (/^## The foreman$/m.test(codexOrch) || /#the-foreman/.test(codexOrch)) problems.push("codex/references/orchestration.md still carries foreman section or link");
    return problems.length === 0 || problems.join("; ");
  });

test("planning and post-code review use separate briefs with decision and outcome records",
  "conditional design input and independent acceptance need distinct entry points",
  () => {
    const problems = [];
    const step = (n) => coordSkill.split(`### ${n}. `)[1]?.split("\n### ")[0] ?? "";
    for (const [role, stage] of [["architect", 2], ["verifier", 4], ["critic", 4]]) {
      const row = `| \`${role}\` | Step ${stage} `;
      if (!coordSkill.split("\n").some((line) => line.startsWith(row)) ||
          !step(stage).includes(`(references/briefs.md#${role})`) ||
          !coordBriefs.includes(`### \`${role}\`\n`))
        problems.push(`missing ${role} assignment or brief in step ${stage}`);
    }
    if (step(2).includes("briefs.md#critic") || step(3).includes("briefs.md#architect"))
      problems.push("design and acceptance roles overlap");
    const checkpoint = coordBriefs.split("## Compaction checkpoint\n")[1] ?? "";
    const critic = coordBriefs.split("### `critic`\n")[1]?.split("\n## ")[0] ?? "";
    for (const field of ["Decisions", "Outcomes", "Open"]) {
      const reader = field === "Open" ? step(2) : critic;
      if (!checkpoint.includes(`- **${field}:**`) || !reader.includes(`**${field}**`))
        problems.push(`missing ${field} in checkpoint or consumer`);
    }
    return problems.length === 0 || problems.join("; ");
  });

test("coordinate checks failures and coverage and resolves blockers before handoff",
  "the verifier probes contract failures and checks for lost coverage when tests move or shrink",
  () => {
    const problems = [];
    if (!/Failure probes/i.test(coordBriefs) || !/Coverage check when tests are removed/i.test(coordBriefs))
      problems.push("verifier checklist missing failure probes or test-reduction coverage check");
    if (!/Resolve every `critic` rejection and every `verifier` failure[\s\S]*before the first handoff/i.test(coordSkill))
      problems.push("step 4 missing closed-loop repair gate for both critic and verifier before first handoff");
    return problems.length === 0 || problems.join("; ");
  });

const failed = await runCases(CASES);
process.exit(summarize(failed, CASES.length));
