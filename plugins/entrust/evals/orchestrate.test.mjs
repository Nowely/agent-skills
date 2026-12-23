#!/usr/bin/env node
// Portable orchestration boundaries, shared routing/analyst handoff, and retired machinery checks.
// Behaviour is checked separately with independent agents; prose wording is not a stable runtime contract.
import fs from "node:fs";
import path from "node:path";
import { ROOT, registry, runCases, summarize } from "./lib/harness.mjs";

const { cases: CASES, test } = registry();

const modes = ["orchestrate", "dispatch"];
const orchestrationPages = modes.map(name => `skills/${name}/SKILL.md`);
const engineering = "modules/engineering/README.md";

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

for (const name of modes) {
  test(`both hosts keep ${name} explicit-only`,
    "host metadata must preserve the user's chosen invocation policy",
    () => {
      const dir = path.join(ROOT, "skills", name);
      return /^disable-model-invocation: true$/m.test(fs.readFileSync(path.join(dir, "SKILL.md"), "utf8"))
        && /^policy:\s*\n\s+allow_implicit_invocation: false\s*$/m.test(
          fs.readFileSync(path.join(dir, "agents/openai.yaml"), "utf8"),
        );
    });
}

test("coordination skills and shared modules have no host tool bindings or external-driver paths",
  "a native plan must not depend on a Claude tool name, skill interpolation or external Codex launch",
  () => {
    const modulePages = ["skills/architect/SKILL.md", "modules/adapter/README.md", "modules/adapter/external.md", "modules/workspace/README.md", engineering];
    const bad = [
      ...orchestrationPages.filter((rel) => hostBindings.test(outsideHostSections(fs.readFileSync(path.join(ROOT, rel), "utf8")).replace(/^## Workflow$/gm, ""))),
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

test("every operational link in a coordination skill resolves within an installed plugin",
  "installed references cannot rely on the source checkout or a deleted skill",
  () => {
    const bad = [];
    for (const name of orchestrationPages) {
      for (const [, target] of fs.readFileSync(path.join(ROOT, name), "utf8").matchAll(/\]\(([^)\s]+)\)/g)) {
        if (/^[a-z]+:/i.test(target)) continue;
        const file = path.resolve(ROOT, path.dirname(name), target.split("#")[0]);
        if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file)) bad.push(`${name}: ${target}`);
      }
    }
    return bad.length === 0 || bad.join("; ");
  });

test("engineering handoffs resolve to the installed design and review sections",
  "independent reviewers must receive the same checks without loading a second workflow",
  () => {
    const headings = fs.readFileSync(path.join(ROOT, engineering), "utf8").split(/\r?\n/);
    const standalone = "skills/review/SKILL.md";
    for (const page of [...orchestrationPages, standalone]) {
      const body = fs.readFileSync(path.join(ROOT, page), "utf8");
      for (const section of page === standalone ? ["Review"] : ["Design", "Review"]) {
        const target = `../../${engineering}#${section.toLowerCase()}`;
        if (!body.includes(`](${target})`) || !headings.includes(`## ${section}`))
          return `${page} cannot reach ${target}`;
      }
    }
    return true;
  });

test("both coordination skills use shared routing and the analyst handoff",
  "both ends of the delegated requirements handoff must be discoverable in the installed plugin",
  () => {
    const analyst = fs.readFileSync(path.join(ROOT, "skills/analyst/SKILL.md"), "utf8");
    const delegated = analyst.split("\n").find(line => line.startsWith("| `Delegated`"));
    const architect = fs.readFileSync(path.join(ROOT, "skills/architect/SKILL.md"), "utf8");
    const archDelegated = architect.split("\n").find(line => line.startsWith("| `Delegated`"));
    return analyst.includes("`<run>/requirements.md`") && modes.every(name => {
      const skill = fs.readFileSync(path.join(ROOT, "skills", name, "SKILL.md"), "utf8");
      return delegated?.includes("`" + name + "`") && archDelegated?.includes("`" + name + "`")
        && skill.includes("(../analyst/SKILL.md)")
        && skill.includes("(../architect/SKILL.md)")
        && /\[architect\]\(\.\.\/architect\/SKILL\.md\)[^.]*opt-in/i.test(skill)
        && skill.includes("(../../modules/adapter/README.md#provider-and-model-routing)")
        && skill.includes("(../../modules/adapter/README.md#unavailability-tiers-and-effort)")
        && skill.includes("(../../modules/workspace/README.md#task-delivery)");
    });
  });

test("both coordination modes route linked task updates through the analyst",
  "the lead must keep the linked description and contract in sync",
  () => orchestrationPages.every(rel => {
    const skill = fs.readFileSync(path.join(ROOT, rel), "utf8");
    return skill.includes("`requirements.md`")
      && /linked task[^.]*analyst[^.]*both files/i.test(skill)
      && skill.includes("(../../modules/workspace/README.md#contractmd-schema)");
  }));

test("retired coordinate and old orchestrate machinery and foreman sections stay absent",
  "the plugin must not keep retired coordination workflows or trigger them from host adapters",
  () => {
    const claudeSkill = fs.readFileSync(path.join(ROOT, "skills/claude/SKILL.md"), "utf8");
    const codexOrch = fs.readFileSync(path.join(ROOT, "skills/codex/references/orchestration.md"), "utf8");
    const problems = [];
    if (fs.existsSync(path.join(ROOT, "skills/coordinate"))) problems.push("unexpected skills/coordinate");
    for (const name of ["scripts", "references"]) {
      if (fs.existsSync(path.join(ROOT, "skills/orchestrate", name))) problems.push(`unexpected orchestrate/${name}`);
    }
    if (/\/entrust:orchestrate/.test(claudeSkill)) problems.push("claude/SKILL.md still triggers on /entrust:orchestrate");
    if (/^## The foreman$/m.test(claudeSkill)) problems.push("claude/SKILL.md still defines ## The foreman");
    if (/^## The foreman$/m.test(codexOrch) || /#the-foreman/.test(codexOrch)) problems.push("codex/references/orchestration.md still carries foreman section or link");
    return problems.length === 0 || problems.join("; ");
  });

const failed = await runCases(CASES);
process.exit(summarize(failed, CASES.length));
