#!/usr/bin/env node
// Does the review skill's report script hold a review to its diff? Runs plugin/skills/review/scripts/report.mjs
// on one prepared case with a review written here; it calls no model. It checks that a complete review becomes
// a page and a printout in the shape SKILL.md gives the report, and that an incomplete one is refused with every
// fault listed; review-page.test.mjs checks the page itself. Run it after an edit to those scripts, to
// references/report-data.md or to the report's shape in SKILL.md.
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { ROOT, registry, runCases, skip, summarize } from "./lib/harness.mjs";
import { prepare } from "./review/prepare.mjs";
import { reportFixtures, hostileFixture, meaningsFixture, skillComparisonFixture } from "./review/report-fixtures.mjs";
import { CATALOGS, LABELS, labelsOf, languageOf } from "../plugin/skills/review/scripts/labels.mjs";
import { check, edgesOf, exitsOf, hasLanes, isSkillReview, laneOf, modelOf, routeMatrix, weightOverview, sourceOf, ACTORS, LANES, BLOCK_KINDS, REQUIREMENT_STATES, PROVENANCES, CHALLENGERS, DIRECTIONS, EVIDENCE, MECHANISM_CHANGES, OUTCOMES, SHOTS, SOURCES, UNIT_VERDICTS, VERDICTS, QUESTION_KINDS, COVERAGE_KINDS, PURPOSES, purposeOfPath } from "../plugin/skills/review/scripts/review.mjs";
import { page } from "../plugin/skills/review/scripts/page.mjs";
import { createSyntax, highlight } from "../plugin/skills/review/scripts/highlight.mjs";
import { parseDiff } from "../plugin/skills/review/scripts/diff.mjs";
import { candidatesOf, checkoutOf, checkQuotes, citationsOf, cliEvidenceOf, driftOf, entriesOf } from "../plugin/skills/review/scripts/ground.mjs";
import { checkMeanings, structuralLine, SKILL_FATES } from "../plugin/skills/review/scripts/skill-comparison.mjs";

const { cases: TESTS, test } = registry();
const SKILL = path.join(ROOT, "skills", "review"), SCRIPT = path.join(SKILL, "scripts", "report.mjs");
const { run } = prepare("currency-contract", "clean"), repo = path.join(run, "repo");
const data = path.join(run, "review.json"), html = path.join(run, "review.html");
const patch = path.join(run, "source.diff"), generated = spawnSync("git", ["-c", "core.quotepath=off", "diff", "--no-color", "--no-ext-diff", "--no-renames", "-U3", "HEAD~1..HEAD", "--"], { cwd: repo });
if (generated.status !== 0) throw new Error(`Could not prepare the test diff: ${generated.stderr}`);
fs.writeFileSync(patch, generated.stdout);

const { REVIEW, THEMED } = reportFixtures(createHash("sha256").update(generated.stdout).digest("hex"));
// The two pictures that review names, beside its data: one pixel each.
for (const name of ["before.png", "after.png"])
  fs.writeFileSync(path.join(run, name), Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", "base64"));
const report = (...args) => spawnSync(process.execPath, [SCRIPT, ...args], { cwd: repo, encoding: "utf8" });
// The review with one part replaced, rendered: `change` gets a copy to alter.
const render = (change = () => {}) => {
  const review = structuredClone(REVIEW);
  change(review);
  fs.rmSync(html, { force: true });
  fs.writeFileSync(data, JSON.stringify(review));
  return report("render", data);
};
// The record as the page carries it to its runtime: the JSON island.
const dataOf = (pageHtml) => JSON.parse(pageHtml.match(/<script type="application\/json" id="data">(.*?)<\/script>/s)[1]);

test("the phase map groups the route's actual steps, waits, links and linked losses",
  "missing or duplicated steps and losses assigned to nonexistent steps make a misleading phase graph",
  () => {
    const { record, diff, beside } = skillComparisonFixture();
    const [route] = record.routes;
    route.steps[0] = { ...route.steps[0], actor: "user", userWait: true };
    route.phases = [{ title: "Approve", outcome: "The owner gives the word.", steps: [1] },
      { title: "Handle the result", outcome: "The outcome is recorded.", steps: [2] }];
    record.skillComparison.routes[0].obligations[3].currentStep = 2;
    const dir = path.join(run, "phased-skill"), target = path.join(dir, "review.json");
    fs.mkdirSync(dir);
    for (const [file, bytes] of Object.entries({ ...beside, "source.diff": diff })) fs.writeFileSync(path.join(dir, file), bytes);
    const runReport = (mode, draft) => {
      fs.writeFileSync(target, JSON.stringify(draft));
      return report(mode, target);
    };
    const result = runReport("render", record);
    if (result.status !== 0) return result.stderr;
    const { phases, across } = dataOf(fs.readFileSync(path.join(dir, "review.html"), "utf8")).routes[0].phaseMap;
    if (phases[0].waits.join() !== "0" || phases[1].losses.join() !== "3" || !phases[0].next || across[0].target !== 1)
      return JSON.stringify({ phases, across });
    for (const [alter, want] of [
      [(draft) => { draft.routes[0].phases[1].steps = [1]; }, "step 1 already belongs to a phase"],
      [(draft) => { draft.routes[0].phases.pop(); }, "phases must cover every step exactly once"],
      [(draft) => { draft.routes[0].steps[0].actor = "script"; }, '"userWait" is a boolean for a user step'],
      [(draft) => { draft.skillComparison.routes[0].obligations[3].currentStep = 3; }, "currentStep must name a step of the current route"],
    ]) {
      const bad = structuredClone(record);
      alter(bad);
      const checked = runReport("check", bad);
      if (checked.status !== 1 || !checked.stderr.includes(want)) return `Expected ${want}: ${checked.stderr}`;
    }
    return true;
  });

test("the skill comparison binds saved quotes to each revision and keeps the reader's fates despite unchanged roles",
  "a stable route can hide lost obligations, and a wrong address, wrong side, or invented quotation must fail check",
  () => {
    const { record, diff, before, beside, marker } = skillComparisonFixture();
    const dir = path.join(run, "skill-comparison"), target = path.join(dir, "review.json");
    const literal = "<strong>&nbsp;````";
    const updatedDiff = diff.replace(marker, marker + literal);
    record.diff.sha256 = createHash("sha256").update(updatedDiff).digest("hex");
    const reading = record.skillComparison.routes[0], searched = reading.obligations[3].searched[0];
    searched.quote = searched.quote.replace(marker, marker + literal);
    reading.reader = "<strong>Reader</strong>\n`alias` &nbsp;";
    fs.mkdirSync(dir);
    for (const [file, content] of Object.entries({ ...beside, "source.diff": updatedDiff })) fs.writeFileSync(path.join(dir, file), content);
    fs.writeFileSync(target, JSON.stringify(record));
    const result = report("render", target);
    if (result.status !== 0) return result.stderr;
    const pageHtml = fs.readFileSync(path.join(dir, "review.html"), "utf8"), view = dataOf(pageHtml);
    const { comparison, skillComparison } = view;
    if (JSON.stringify(comparison.before.routes[0].steps.map((s) => s.role)) !== JSON.stringify(comparison.now.routes[0].steps.map((s) => s.role)))
      return "fixture did not keep the same roles";
    if (skillComparison.before.revision !== before.record.passport.head || skillComparison.after.revision !== record.passport.head
      || skillComparison.routes[0].obligations.map((row) => row.fate).join() !== "preserved,moved,changed,lost,unknown"
      || !result.stdout.includes("Lost: Escalate after rejection.") || !result.stdout.includes("Area searched after the change: skills/upload/SKILL.md:4-8")
      || pageHtml.includes(marker) || !pageHtml.includes("&lt;/script&gt;&lt;img")) return "fates, sources or escaped quotations were lost";
    if (!result.stdout.includes(`  \`\`\`\`\`\n${searched.quote.split("\n").map((line) => `  ${line}`).join("\n")}\n  \`\`\`\`\``)
      || !result.stdout.includes("First reader: &#60;strong&#62;Reader&#60;/strong&#62; &#96;alias&#96; &#38;nbsp;")) return "Markdown interpreted a quote or a reader field";
    for (const [alter, want] of [
      [(_route, rows) => { rows[2].after[0].quote = rows[2].before[0].quote; }, "quote differs at line 3"],
      [(_route, rows) => { rows[1].before[0].at = "skills/upload/SKILL.md:7"; }, "quote differs at line 7"],
      [(_route, rows) => { rows[0].before[0].at = "SKILL.md:2"; }, "outside this side of the saved diff"],
      [(_route, rows) => { rows[3].searched[0].at = "skills/upload/SKILL.md:4-9"; }, "quote exactly the number of lines"],
      [(_route, rows) => { delete rows[3].searched; }, "searched: give a nonempty list"],
      [(route) => { route.previousRoute = 2; }, "previousRoute must name a route"],
      [(route) => { route.currentRoute = 2; }, "currentRoute must name a route"],
    ]) {
      const bad = structuredClone(record), route = bad.skillComparison.routes[0];
      alter(route, route.obligations);
      fs.writeFileSync(target, JSON.stringify(bad));
      const checked = report("check", target);
      if (checked.status !== 1 || !checked.stderr.includes(want)) return `expected refusal for ${want}: ${checked.stderr}`;
    }
    const file = record.blocks[0].path;
    for (const [badDiff, side] of [[updatedDiff.replace(`--- a/${file}`, "--- /dev/null"), "old"],
      [updatedDiff.replace(`+++ b/${file}`, "+++ /dev/null"), "new"]]) {
      fs.writeFileSync(path.join(dir, "source.diff"), badDiff);
      record.diff.sha256 = createHash("sha256").update(badDiff).digest("hex");
      fs.writeFileSync(target, JSON.stringify(record));
      const checked = report("check", target);
      if (checked.status !== 1 || !checked.stderr.includes(`lines on the ${side} /dev/null side`)) return checked.stderr || `accepted ${side} /dev/null`;
    }
    return true;
  });

test("annotated route pairs take precedence and point to valid routes in the prior record",
  "a digest alone does not establish route structure, and title matching must not override a marked pair",
  () => {
    const { record, diff, before, beside } = skillComparisonFixture();
    const dir = path.join(run, "skill-pairing"), target = path.join(dir, "review.json");
    fs.mkdirSync(dir);
    for (const [file, bytes] of Object.entries({ ...beside, "source.diff": diff })) fs.writeFileSync(path.join(dir, file), bytes);
    const original = before.record.routes[0];
    const paired = { ...structuredClone(original), title: "Former upload route" };
    paired.steps[0].role = "Old approved gate";
    const detached = { ...original, title: "Detached route" };
    const past = [original, paired, detached];
    const write = (current, routes) => {
      const bytes = JSON.stringify({ ...before.record, routes, previous: { record: "unavailable.json" } });
      fs.writeFileSync(path.join(dir, "previous.json"), bytes);
      const sha256 = createHash("sha256").update(bytes).digest("hex");
      fs.writeFileSync(target, JSON.stringify({ ...current, previous: { ...current.previous, sha256 } }));
    };
    record.routes.push({ ...original, title: paired.title }, detached);
    const annotation = record.skillComparison.routes[0];
    annotation.previousRoute = 2;
    const { currentRoute, ...removed } = { ...annotation, previousRoute: 3 };
    record.skillComparison.routes.push(removed);
    write(record, past);
    const result = report("render", target);
    if (result.status !== 0) return result.stderr;
    const view = dataOf(fs.readFileSync(path.join(dir, "review.html"), "utf8")), { pairs } = view.comparison;
    const matches = pairs.map(({ current, previous }) => [current, previous]);
    if (JSON.stringify(matches) !== JSON.stringify([[0, 1], [1, null], [2, null], [null, 0], [null, 2]])
      || pairs[0].by !== "record" || view.comparison.before.routes[pairs[0].previous].steps[0].role !== "Old approved gate") return JSON.stringify(pairs);
    for (const [badRoute, fault] of [
      [{ title: paired.title }, "fewer than two steps"],
      [{ ...paired, steps: [{ ...paired.steps[0], block: 99 }, paired.steps[1]] }, "names block 99"],
      [{ ...paired, links: [{ from: 1, to: 3, via: "Invalid step" }] }, "to is a step number"],
    ]) {
      write(record, [original, badRoute, detached]);
      const checked = report("check", target);
      if (checked.status !== 1 || !checked.stderr.includes("skillComparison previous route 2") || !checked.stderr.includes(fault)) return checked.stderr || fault;
    }
    for (const [routes, basis, fault] of [
      [[annotation, { ...removed, previousRoute: 2 }], "previous", "previousRoute 2 already has a skill comparison"],
      [[annotation, { ...removed, currentRoute }], "previous", "currentRoute 1 already has a skill comparison"],
      [[{ ...annotation, previousRoute: undefined, obligations: [{ ...annotation.obligations[0],
        before: [{ at: `${record.blocks[0].path}:1`, quote: "# Checklist" }] }] }], "base", 'needs basis "previous"'],
    ]) {
      write({ ...record, skillComparison: { basis, routes } }, past);
      const checked = report("check", target);
      if (checked.status !== 1 || !checked.stderr.includes(fault)) return checked.stderr || fault;
    }
    return true;
  });

test("the base comparison can read immutable lines outside the patch only in an explicitly supplied repository",
  "neither the working tree nor a file beside review.json can stand in for the named before or after revision",
  () => {
    const dir = path.join(run, "skill-comparison-base"), checkout = path.join(dir, "repo"), target = path.join(dir, "review.json");
    const main = "skills/upload/SKILL.md", linked = "skills/upload/result.md";
    fs.mkdirSync(path.join(checkout, "skills/upload"), { recursive: true });
    const git = (...args) => {
      const result = spawnSync("git", ["-C", checkout, "-c", "user.email=t@example.com", "-c", "user.name=t", ...args], { encoding: "utf8" });
      if (result.status !== 0) throw new Error(result.stderr);
      return result.stdout;
    };
    git("init", "-q");
    for (const [phase, limit, receipt] of [["base", 2, "locally"], ["head", 4, "in the register"]]) {
      fs.writeFileSync(path.join(checkout, main), `# Upload\n- Upload up to ${limit} files.\n- Follow result.md.\n`);
      fs.writeFileSync(path.join(checkout, linked), `# Receipt\n- Store the receipt ${receipt}.\n`);
      git("add", "--", main, linked);
      git("commit", "-qm", phase);
    }
    const base = git("rev-parse", "HEAD~1").trim(), head = git("rev-parse", "HEAD").trim();
    const diff = git("diff", "--no-ext-diff", "--no-color", "-U0", base, head, "--", main);
    const { record } = skillComparisonFixture();
    delete record.previous;
    Object.assign(record.passport, { base, head });
    record.diff.sha256 = createHash("sha256").update(diff).digest("hex");
    record.blocks = [{ ...record.blocks[0], added: "2", removed: "2" }];
    record.routes[0].steps[1] = { at: `${main}:3`, quote: "- Follow result.md.", role: "Handle result", via: "Linked instructions" };
    record.skillComparison = { basis: "base", routes: [{ currentRoute: 1, reader: "Reader", limits: "Read the linked result instructions.",
      obligations: [{ text: "Store the receipt.", fate: "changed", reason: "Receipts now go in a register.",
        before: [{ at: `${linked}:2`, quote: "- Store the receipt locally." }],
        after: [{ at: `${linked}:2`, quote: "- Store the receipt in the register." }] }],
    }] };
    fs.writeFileSync(path.join(dir, "source.diff"), diff);
    fs.writeFileSync(target, JSON.stringify(record));
    fs.mkdirSync(path.join(dir, "skills/upload"), { recursive: true });
    fs.copyFileSync(path.join(checkout, linked), path.join(dir, linked));
    fs.writeFileSync(path.join(checkout, linked), "# Receipt\n- Store the receipt in the working tree.\n");
    const untrusted = report("check", target);
    if (untrusted.status !== 1 || !untrusted.stderr.includes("outside this side of the saved diff")) return "accepted an untrusted source";
    const valid = report("check", target, checkout);
    if (valid.status !== 0) return valid.stderr;
    record.passport.base = head;
    fs.writeFileSync(target, JSON.stringify(record));
    const wrong = report("check", target, checkout);
    return wrong.status === 1 && wrong.stderr.includes("quote differs at line 2 in this revision's trusted commit") || wrong.stderr;
  });

test("the printout says when a decision's variants combine and names every variant its recommendation names",
  "the critic and verifier read the printout: a recommendation of several variants printed as none of them",
  () => {
    const result = render((r) => Object.assign(r, structuredClone(THEMED), { questions: THEMED.questions.map((q, i) => i !== 2 ? q
      : { ...q, multiple: true, recommendation: { text: q.recommendation.text, variants: ["status-quo", "extend"], sources: q.recommendation.sources } }) }));
    if (result.status !== 0) return `render refused: ${result.stderr}`;
    const q3 = result.stdout.split("\n").filter((l) => /status-quo|extend|One or more/.test(l)).join("\n");
    return /\[status-quo, extend\]/.test(q3) && /One or more may be chosen/.test(q3) || q3;
  });

test("check and render refuse a question without kind",
  "a question must declare whether it is a decision, fact, or evidence",
  () => {
    const invalid = structuredClone(REVIEW);
    delete invalid.questions[0].kind;
    fs.writeFileSync(data, JSON.stringify(invalid));
    for (const command of ["check", "render"]) {
      const result = report(command, data);
      if (result.status === 0 || !result.stderr.includes("kind is one of decision, fact, evidence"))
        return `${command} accepted a question without kind: ${result.stderr}`;
    }
    return true;
  });

test("render handles an idea whose address is beyond the changed lines without hanging or attaching it",
  "a number beyond the safe integer limit made the placement loop stop advancing",
  () => {
    const r = structuredClone(REVIEW);
    r.ideas[0].at = "src/invoices/archive.js:9007199254740992";
    fs.writeFileSync(data, JSON.stringify(r));
    const result = spawnSync(process.execPath, [SCRIPT, "render", data], { cwd: repo, encoding: "utf8", timeout: 3000 });
    if (result.status !== 0) return `render did not finish: ${result.error?.message ?? result.stderr}`;
    return dataOf(fs.readFileSync(html, "utf8")).ideas[0].blocks.length === 0 || "idea was attached to a block";
  });

test("a record without questions checks and renders, and both renderings read it as no questions",
  "the contract leaves questions optional and check accepts the record, so a render that requires the list crashes on a valid review",
  () => {
    const result = render((r) => { delete r.questions; });
    if (result.status !== 0) return `a record without questions was not rendered: ${result.stderr}`;
    const t = labelsOf(REVIEW);
    if (dataOf(fs.readFileSync(html, "utf8")).questions.length) return "the page carries questions the record does not have";
    return result.stdout.includes(`## ${t("questions")}\n${t("none")}\n`) || "the printout does not say there are no questions";
  });

test("lines prints every changed line under its file, with the address a block names it by",
  "a reviewer who computes line numbers from hunk headers gets them wrong; the listing is where blocks take them from",
  () => {
    const { stdout, status } = report("lines", patch);
    const archive = stdout.split("test/archive.test.js")[0];
    return status === 0 && archive.startsWith("src/invoices/archive.js\n") && ["+2", "-3", "+4"].every((a) => archive.includes(`\n  ${a} `))
      && stdout.includes("\n  +8 ") || `unexpected listing:\n${stdout}`;
  });

test("a frozen comparison can be traced to the final report or to an explicit limit",
  "a clean render must not silently drop an issued comparison or accept a link that names no author-facing item",
  () => {
    fs.writeFileSync(data, JSON.stringify(REVIEW));
    const emitted = report("comparisons", data);
    if (emitted.status !== 0) return emitted.stderr;
    const inventory = JSON.parse(emitted.stdout);
    if (inventory.diffSha256 !== REVIEW.diff.sha256 || !inventory.comparisons.length ||
        !inventory.comparisons.some(c => c.left.side === "base" && c.right.side === "head" && c.left.value !== c.right.value))
      return "patch replacements or their revision sides were lost";
    const name = "comparisons.json";
    fs.writeFileSync(path.join(run, name), emitted.stdout);
    const pass = { inventory: name, sha256: createHash("sha256").update(emitted.stdout).digest("hex"),
      decisions: inventory.comparisons.map((row, i) => i === 0 ? { key: row.key, ref: "/findings/0" }
        : { key: row.key, unchecked: "No runtime contract was available." }) };
    const valid = render(r => { r.comparisonReview = pass; });
    if (valid.status !== 0) return valid.stderr;
    // the printout counts the decisions by outcome, as the data contract says
    const n = pass.decisions.length;
    if (!valid.stdout.includes(`Comparison pass: ${n} pairs decided (to the author 1, settled 0, unchecked ${n - 1})`)) return `no count: ${valid.stdout.slice(-600)}`;
    for (const [alter, fault] of [
      [p => p.decisions.pop(), "missing decision"],
      [p => p.decisions.push(p.decisions[0]), "duplicate comparison decision"],
      [p => { p.decisions[0].ref = "/findings/99999"; }, "does not resolve"],
      [p => { p.decisions[0].settled = "also closed"; }, "choose one"],
      [p => { p.sha256 = "stale"; }, "inventory digest"],
    ]) {
      const result = render(r => { r.comparisonReview = structuredClone(pass); alter(r.comparisonReview); });
      if (result.status === 0 || !result.stderr.includes(fault)) return "failed to detect " + fault;
    }
    return true;
  });

test("comparison witnesses preserve source values, or record why a parser could not supply them",
  "a plausible but false agreement can hide a change when a snapshot is stale or a string literal is normalized",
  () => {
    const fixture = fs.mkdtempSync(path.join(run, "pairs-"));
    const base = path.join(fixture, "base"), head = path.join(fixture, "head");
    fs.mkdirSync(base); fs.mkdirSync(head);
    const inputs = [
      ["message.ts", ["export const names = [{id: 'a', label: getLabel()}, {id: 'b', label: getLabel()}];"],
        ["export const names = [{id: 'a', label: 'A  B'}, {id: 'b', label: getLabel()}];"]],
      ["box.scss", [".box { color: red; }", ".outer { padding: 0; }"],
        [".box { color: red; }", ".outer { padding: 0; }", ".box { margin: 0; }"]],
    ];
    let diff = "";
    for (const [file, a, b] of inputs) {
      fs.writeFileSync(path.join(base, file), a.join("\n") + "\n");
      fs.writeFileSync(path.join(head, file), b.join("\n") + "\n");
      diff += ["diff --git a/" + file + " b/" + file, "--- a/" + file, "+++ b/" + file,
        "@@ -1," + a.length + " +1," + b.length + " @@", ...a.map(l => "-" + l), ...b.map(l => "+" + l)].join("\n") + "\n";
    }
    const record = path.join(fixture, "review.json");
    fs.writeFileSync(path.join(fixture, "input.diff"), diff);
    fs.writeFileSync(record, JSON.stringify({diff: {file: "input.diff", sha256: createHash("sha256").update(diff).digest("hex")}}));
    const build = () => report("comparisons", record, base, head);
    const first = build();
    if (first.status !== 0 || build().stdout !== first.stdout) return "source inventory not reproducible: " + first.stderr;
    const {comparisons: pairs, limits} = JSON.parse(first.stdout);
    const resolver = createRequire(path.join(repo, "package.json"));
    const installed = name => { try { resolver.resolve(name); return true; } catch { return false; } };
    if (installed("typescript")) {
      const item = pairs.find(p => p.contrast?.fieldForms?.label);
      if (!item || item.contrast.fieldForms.label.base !== "CallExpression" || item.contrast.fieldForms.label.head !== "StringLiteral" ||
          !item.right.value.includes("'A  B'") || item.left.side !== "base") return "source change lost its provenance or literal whitespace";
      fs.writeFileSync(path.join(head, "message.ts"), "export const unrelated = 1;\n");
      const stale = JSON.parse(build().stdout);
      if (!stale.limits.some(l => l.file === "message.ts" && l.reason.includes("differs from the saved patch")) ||
          stale.comparisons.some(p => p.file === "message.ts" && p.contrast)) return "stale snapshot presented as structural evidence";
    } else if (!limits.some(l => l.file === "message.ts" && l.reason.includes("parser unavailable"))) return "missing parser was unreported";
    if (installed("postcss-scss")) {
      const css = pairs.find(p => p.file === "box.scss" && p.contrast);
      if (!css || css.left.line !== 1 || css.right.line !== 3 || css.contrast.interveningSiblings.join() !== ".outer:2") return "cascade context missing";
    } else if (!limits.some(l => l.file === "box.scss" && l.reason.includes("parser unavailable"))) return "missing style parser was unreported";
    return true;
  });

test("two reviews of one change keep their decisions apart, and one review rendered twice keeps them together",
  "decisions stored under the title and the range of one review were applied to another review of the same change",
  () => {
    const key = () => dataOf(fs.readFileSync(html, "utf8")).digest.key;
    render(); const first = key();
    render(); const again = key();
    render((r) => { r.findings[1].title = "Another defect"; });
    return first === again && first !== key() || "the page's name for its decisions does not follow the review's content";
  });

test("the printout presents the verdict, current solution, target and recommendations in that order",
  "a conclusion without a distinguishable current and target solution hides what the recommendation changes",
  () => {
    const out = render().stdout, labels = ["## Verdict", "How it works now:", "Target solution:", "Recommendation:"];
    const positions = labels.map((label) => out.indexOf(label));
    return positions.every((pos, i) => pos >= 0 && (i === 0 || pos > positions[i - 1])) || "summary order differs";
  });

test("the printout lists each route's steps in order, each with its block, place, role and how it gets its input, and each requirement with its origin and quote",
  "the critic and the verifier read the printout: a route or a requirement's source they cannot see is one they cannot check",
  () => {
    const out = render((r) => { r.requirements[2].source = "author"; }).stdout;
    if (!/- B3 `test\/outputs\.test\.js:[^`]+`: Tests the three outputs\. Serves requirement 1\. Keep\./i.test(out)) return `a kept block's description is not in the printout: ${out.slice(out.indexOf("## "), out.indexOf("## ") + 0)}${out.slice(-1500)}`;
    const route = /## How it works\n### An archived invoice shows its currency in upper case \(requirement 1\)\n1\. B1 `src\/invoices\/archive\.js:[^`]+`: Converts the code while it reads each row\.\n2\. B3 `test\/outputs\.test\.js:[^`]+`: Checks the three outputs of the conversion\. Gets it from: readArchive's return/.test(out);
    const req = /3\. A requirement that fails\. \(proposed by the author, to confirm; [^)]*\) — TASK-9 “wherever a price is shown”/.test(out);
    return route && req || out.slice(0, 1600);
  });

test("a candidate the reviewer set aside on a place is recorded as its own, so the owner sees it was considered",
  "a smell another model raised could not be told apart: missed, set aside, or recorded where no one looks",
  () => {
    const done = render((r) => { r.challenges.push({ from: "reviewer", point: "The reader finds the display by its CSS class.", outcome: "rejected", at: "src/invoices/archive.js:4", note: "It reads its own rows; no class is involved." }); });
    if (done.status !== 0) return done.stderr;
    return /4\. reviewer's own candidate: The reader finds the display by its CSS class\. Rejected: .*src\/invoices\/archive\.js:4/.test(done.stdout) || done.stdout.slice(done.stdout.indexOf("## Challenges"), done.stdout.indexOf("## Challenges") + 600);
  });

test("carry takes over the previous record's blocks whose lines read the same: a kept one stays kept and is marked carried, one to fix is judged again, and check proves each carried block from the previous record",
  "a follow-up review re-read and re-judged every block, so each turn of the cycle paid a full review, and nothing could show which parts were read again",
  () => {
    // the previous review, beside its saved diff, under previous/; then a fresh scaffold of the same change
    const dir = fs.mkdtempSync(path.join(run, "continuation-")), prev = path.join(dir, "previous");
    fs.mkdirSync(prev);
    fs.writeFileSync(path.join(prev, "source.diff"), generated.stdout);
    for (const name of ["before.png", "after.png"]) fs.copyFileSync(path.join(run, name), path.join(prev, name));
    fs.writeFileSync(path.join(prev, "review.json"), JSON.stringify(REVIEW));
    const target = path.join(dir, "review.json");
    const made = report("scaffold", patch, target);
    if (made.status !== 0) return made.stderr;
    const carried = report("carry", path.join(prev, "review.json"), target);
    if (carried.status !== 0) return carried.stderr;
    const record = JSON.parse(fs.readFileSync(target, "utf8"));
    const kept = record.blocks.filter((b) => b.carried), judge = record.blocks.filter((b) => !b.carried && b.does);
    // the previous requirements come with the blocks, so a carried block serves what it served
    if (JSON.stringify(record.requirements.map((r) => [r.id, r.text])) !== JSON.stringify(REVIEW.requirements.map((r) => [r.id, r.text])) || record.requirements.some((r) => r.met)) return `requirements ${JSON.stringify(record.requirements)}`;
    if (kept.length !== 2 || kept.some((b) => b.verdict !== "keep") || judge.length !== 1 || judge[0].verdict !== "" || judge[0].does !== "Tests it.") return `carried ${JSON.stringify(record.blocks)}`;
    if (!/2 kept blocks carried unchanged/.test(carried.stdout)) return carried.stdout;
    // the structure tied to the blocks comes with them: units as they were, the route whose every step came over
    if (JSON.stringify(record.units.map((u) => [u.name, u.verdict ?? null])) !== JSON.stringify([["readArchive", "keep"], ["rows", null]])
      || JSON.stringify(record.routes?.map((r) => r.steps.map((x) => x.block))) !== "[[1,3]]" || !/1 of 1 routes came with them/.test(carried.stdout))
      return `structure ${JSON.stringify({ units: record.units, routes: record.routes })} ${carried.stdout}`;
    // the reviewer fills the rest: the check accepts the carried blocks it can prove, and refuses one it cannot
    const filled = { ...structuredClone(REVIEW), diff: record.diff, previous: record.previous,
      blocks: record.blocks.map((b) => b.carried ? b : { ...b, verdict: "fix", findings: [1] }) };
    for (const name of ["before.png", "after.png"]) fs.copyFileSync(path.join(run, name), path.join(dir, name));
    fs.writeFileSync(target, JSON.stringify(filled));
    const ok = report("render", target);
    if (ok.status !== 0) return ok.stderr;
    if (!/Carried from the previous review, not read again: B1, B3/.test(ok.stdout)) return ok.stdout.slice(-800);
    const forged = { ...filled, blocks: filled.blocks.map((b, i) => i === 1 ? { ...b, verdict: "keep", carried: true, findings: undefined } : b) };
    fs.writeFileSync(target, JSON.stringify(forged));
    const refused = report("check", target);
    if (refused.status !== 1 || !refused.stderr.includes("block 2 is marked carried, and no block the previous record kept has its lines")) return `a forged carried block passed: ${refused.stderr}`;
    fs.writeFileSync(target, JSON.stringify({ ...filled, previous: { ...filled.previous, sha256: "0".repeat(64) } }));
    const moved = report("check", target);
    if (moved.status !== 1 || !moved.stderr.includes('"previous" cannot be read: the previous record "previous/review.json" is not the one')) return `a changed previous record passed: ${moved.stderr}`;
    // a previous record that is not JSON is a fault of check, never a crash of render
    fs.writeFileSync(path.join(prev, "review.json"), "not json");
    fs.writeFileSync(target, JSON.stringify({ ...filled, blocks: filled.blocks.map(({ carried, ...b }) => b), previous: { ...filled.previous, sha256: createHash("sha256").update("not json").digest("hex") } }));
    const broken = report("render", target);
    return broken.status === 1 && broken.stderr.includes('"previous" cannot be read: the previous record "previous/review.json" is not JSON') || `an unreadable previous record: ${broken.status} ${broken.stderr}`;
  });

test("a reply to a previous comment keeps the place the comment had, needs its words and sources, and the printout lists every reply",
  "a reply placed at a line of this diff by a quote the reviewer chose tells the owner the old comment's code is still there",
  () => {
    const reply = { comment: "Why convert here?", place: "src/invoices/archive.js:4", text: "Because the archive keeps lower case.", sources: [{ at: "src/invoices/archive.js:2", quote: "The archive holds currencies in lower case" }] };
    const listed = render((r) => { r.replies = [reply, { ...reply, comment: "And this?", place: "src/old.js:9" }]; });
    if (listed.status !== 0) return listed.stderr;
    if (!/## Replies to your comments on the previous review\n1\. src\/invoices\/archive\.js:4: «Why convert here\?» — Because the archive keeps lower case\. \(src\/invoices\/archive\.js:2/.test(listed.stdout)) return listed.stdout.slice(listed.stdout.indexOf("## Replies"), listed.stdout.indexOf("## Replies") + 400);
    const thin = render((r) => { r.replies = [{ ...reply, text: " ", sources: [] }]; });
    return thin.status === 1 && thin.stderr.includes('reply 1 has no "text"') && thin.stderr.includes("reply 1 names no source") || `a reply without words or sources passed: ${thin.stderr}`;
  });

test("kept code that serves only requirements to confirm is warned of until a question asks about them, as kept code that serves none is",
  "an error here and a warning for unlinked code made unlinking the cheaper way to hide where a requirement came from",
  () => {
    const asked = render((r) => { r.blocks[0].serves = [3]; });
    const unlinked = render((r) => { r.blocks[0].serves = []; });
    return asked.status === 0 && asked.stderr.includes("warning: requirement 3 is to confirm, and kept code serves only such requirements") && asked.stderr.includes("kept blocks 1 serve only requirements to confirm")
      && unlinked.status === 0 && unlinked.stderr.includes("serve no requirement")
      || `${asked.status} ${asked.stderr} | ${unlinked.status} ${unlinked.stderr}`;
  });

// A continuation in a folder of its own: the previous record and diff under previous/, a scaffold of the new diff.
function continuation(name, prevRecord, prevDiff, nextDiff) {
  const dir = fs.mkdtempSync(path.join(run, `${name}-`)), prev = path.join(dir, "previous");
  fs.mkdirSync(prev);
  fs.writeFileSync(path.join(prev, "source.diff"), prevDiff);
  fs.writeFileSync(path.join(prev, "review.json"), JSON.stringify(prevRecord));
  const input = path.join(dir, "next.diff"), target = path.join(dir, "review.json");
  fs.writeFileSync(input, nextDiff);
  const made = report("scaffold", input, target);
  if (made.status !== 0) throw new Error(made.stderr);
  const carried = report("carry", path.join(prev, "review.json"), target);
  if (carried.status !== 0) throw new Error(carried.stderr);
  return { dir, target, out: carried.stdout, record: JSON.parse(fs.readFileSync(target, "utf8")) };
}
test("a malformed previous route leaves the current report renderable, while a changed digest is refused",
  "a digest-valid previous record without route steps passed check but crashed render",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "malformed-route-"));
    fs.copyFileSync(patch, path.join(dir, "source.diff"));
    const old = structuredClone(THEMED); old.diff.file = "source.diff"; old.routes = [{ title: "broken" }];
    const oldText = JSON.stringify(old), oldPath = path.join(dir, "old.json");
    fs.writeFileSync(oldPath, oldText);
    const current = structuredClone(THEMED); delete current.screens; current.diff.file = "source.diff";
    current.previous = { record: "old.json", sha256: createHash("sha256").update(oldText).digest("hex") };
    const target = path.join(dir, "current.json"); fs.writeFileSync(target, JSON.stringify(current));
    const checked = report("check", target), rendered = report("render", target);
    if (checked.status !== 0 || rendered.status !== 0) return `check ${checked.status}, render ${rendered.status}: ${checked.stderr} ${rendered.stderr}`;
    const pageData = dataOf(fs.readFileSync(path.join(dir, "current.html"), "utf8"));
    if (pageData.comparison !== null) return "a malformed route was compared";
    current.previous.sha256 = "0".repeat(64); fs.writeFileSync(target, JSON.stringify(current));
    const refused = report("render", target);
    return refused.status === 1 && refused.stderr.includes('"previous" cannot be read') || `a changed digest passed: ${refused.status} ${refused.stderr}`;
  });

test("carry leaves repeated lines to review when only one previous occurrence survives",
  "the first previous block took the surviving line even when it belonged to a different section (E209)",
  () => {
    const patchOf = (lines) => ["diff --git a/steps.md b/steps.md", "new file mode 100644", "--- /dev/null", "+++ b/steps.md",
      `@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => "+" + line), ""].join("\n");
    const before = patchOf(["# Approval", "Wait.", "# Response", "Wait.", "Send the reply."]);
    const after = patchOf(["# Response", "Wait.", "Send the reply."]);
    const prev = { diff: { file: "source.diff", sha256: createHash("sha256").update(before).digest("hex") },
      units: [{ name: "reply", jobs: ["Sends a reply"], verdict: "keep", reason: "One job." }],
      blocks: ["Approval section.", "Waits for approval.", "Response section.", "Waits for a response.", "Sends the reply."]
        .map((does, i) => ({ path: "steps.md", added: String(i + 1), does, serves: [], verdict: "keep", ...(i === 4 ? { unit: "reply" } : {}) })) };
    const { record } = continuation("ambiguous-carry", prev, before, after);
    const wait = record.blocks.find((block) => block.added === "2"), reply = record.blocks.find((block) => block.added === "3");
    return wait?.does === "" && wait.verdict === "" && !wait.carried
      && reply?.does === "Sends the reply." && reply.carried === true || JSON.stringify(record.blocks);
  });

// A two-file change: a.js's total uses b.js's rate. The next revision changes only the rate.
const RATE = (n) => [`diff --git a/src/b.js b/src/b.js`, "new file mode 100644", "--- /dev/null", "+++ b/src/b.js", "@@ -0,0 +1,1 @@", `+export const rate = ${n};`,
  `diff --git a/src/a.js b/src/a.js`, "new file mode 100644", "--- /dev/null", "+++ b/src/a.js", "@@ -0,0 +1,2 @@", `+import { rate } from "./b.js";`, "+export const total = (n) => n * rate;", ""].join("\n");
const sha = (text) => createHash("sha256").update(text).digest("hex");
const twoUnits = (diffText, blocks) => ({ title: "Rates", range: "two commits", language: "en", diff: { file: "source.diff", sha256: sha(diffText) },
  change: { goal: "Totals use a rate.", parts: ["A rate and a total."], sources: ["TASK-2"] }, verdict: "Done.", now: "Now.", target: "Same.", recommendation: "Accept.",
  requirements: [{ id: 1, text: "A total uses the rate.", source: "task", sources: [{ at: "TASK-2", quote: "a total uses the rate" }] }], findings: [],
  units: [{ name: "total", jobs: ["computes a total"], uses: ["rate"], verdict: "keep", reason: "One job." }, { name: "rate", jobs: ["holds the rate"], verdict: "keep", reason: "A constant." }],
  blocks, challenges: [], coverage: "All of it." });

test("a block carried by its own lines is read again when its unit uses a unit that changed, the changed unit is judged again, and check refuses such a block marked carried",
  "a consumer whose producer changed in another file stayed carried and kept, and a changed unit kept its earlier verdict and reason",
  () => {
    const before = RATE(2), after = RATE(3);
    const prev = twoUnits(before, [{ path: "src/b.js", added: "1", unit: "rate", does: "The rate.", serves: [1], verdict: "keep" },
      { path: "src/a.js", added: "1-2", unit: "total", does: "The total, times the rate.", serves: [1], verdict: "keep" }]);
    const c = continuation("dependency", prev, before, after);
    const a = c.record.blocks.find((b) => b.path === "src/a.js"), units = Object.fromEntries(c.record.units.map((u) => [u.name, u.verdict]));
    if (a.carried || a.verdict !== "" || a.does !== "The total, times the rate." || units.total !== "" || units.rate !== "" || !/0 kept blocks carried/.test(c.out))
      return JSON.stringify({ a, units, out: c.out });
    // marked carried by hand anyway, it is refused
    const filled = { ...twoUnits(after, c.record.blocks.map((b) => b.path === "src/a.js" ? { ...b, verdict: "keep", carried: true } : { ...b, does: "The rate, now 3.", serves: [1], unit: "rate", verdict: "keep" })), diff: c.record.diff, previous: c.record.previous };
    fs.writeFileSync(c.target, JSON.stringify(filled));
    const refused = report("check", c.target);
    return refused.status === 1 && refused.stderr.includes("is marked carried, and its unit total changed since the previous review, or uses a unit that did") || `a stale carried block passed: ${refused.stderr}`;
  });

test("carry leaves out a requirement's source that pointed into the previous record, says so, and check refuses the requirement until it is cited again",
  "a carried requirement's /screens/0 named another screen in the new record, and check accepted it",
  () => {
    const before = RATE(2), prev = twoUnits(before, [{ path: "src/b.js", added: "1", unit: "rate", does: "The rate.", serves: [1], verdict: "keep" },
      { path: "src/a.js", added: "1-2", unit: "total", does: "The total.", serves: [1], verdict: "keep" }]);
    prev.requirements.push({ id: 2, text: "The rate matches the mockup.", source: "author", sources: [{ ref: "/blocks/0" }] });
    const c = continuation("sources", prev, before, before);
    const r2 = c.record.requirements.find((r) => r.id === 2);
    if (r2.sources !== undefined || !/Requirements 2 lost sources that pointed into the previous record/.test(c.out)) return JSON.stringify({ r2, out: c.out });
    fs.writeFileSync(c.target, JSON.stringify({ ...twoUnits(before, c.record.blocks), requirements: c.record.requirements, diff: c.record.diff, previous: c.record.previous }));
    const refused = report("check", c.target);
    return refused.status === 1 && refused.stderr.includes("requirement 2 names no source") || `a requirement with its source dropped passed: ${refused.stderr}`;
  });

test("the earlier answers are not offered to a conditional question whose parent's condition changed, though the rest of it reads the same",
  "an answer given while the parent took one variant was offered and marked decided under another",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "condition-")), prev = path.join(dir, "previous");
    fs.mkdirSync(prev);
    for (const d of [dir, prev]) { fs.writeFileSync(path.join(d, "source.diff"), generated.stdout); for (const name of ["before.png", "after.png"]) fs.copyFileSync(path.join(run, name), path.join(d, name)); }
    fs.writeFileSync(path.join(prev, "review.json"), JSON.stringify(THEMED));
    const next = structuredClone(THEMED);
    next.title = "Where the conversion lives, revised";
    next.questions[3].parent = { ...next.questions[3].parent, variants: ["status-quo"] };
    next.previous = { record: "previous/review.json", sha256: sha(JSON.stringify(THEMED)) };
    fs.writeFileSync(path.join(dir, "review.json"), JSON.stringify(next));
    const done = report("render", path.join(dir, "review.json"));
    if (done.status !== 0) return done.stderr;
    const pairs = dataOf(fs.readFileSync(path.join(dir, "review.html"), "utf8")).previous?.pairs.map(([now]) => now) ?? [];
    return pairs.includes("q3") && !pairs.includes("q4") || `offered ${pairs.join(", ")}`;
  });

test("the earlier answers are not offered to a conditional question whose parent's variant changed its meaning under the same id",
  "a child answered under one meaning of the parent's variant was offered and marked decided under another",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "meaning-")), prev = path.join(dir, "previous");
    fs.mkdirSync(prev);
    for (const d of [dir, prev]) { fs.writeFileSync(path.join(d, "source.diff"), generated.stdout); for (const name of ["before.png", "after.png"]) fs.copyFileSync(path.join(run, name), path.join(d, name)); }
    fs.writeFileSync(path.join(prev, "review.json"), JSON.stringify(THEMED));
    const next = structuredClone(THEMED);
    next.title = "Where the conversion lives, revised";
    // the child applies under "extend"; its id stays, what it means does not
    next.questions[2].variants[1] = { ...next.questions[2].variants[1], text: "Move it to a display unit every page shares" };
    next.previous = { record: "previous/review.json", sha256: sha(JSON.stringify(THEMED)) };
    fs.writeFileSync(path.join(dir, "review.json"), JSON.stringify(next));
    const done = report("render", path.join(dir, "review.json"));
    if (done.status !== 0) return done.stderr;
    const pairs = dataOf(fs.readFileSync(path.join(dir, "review.html"), "utf8")).previous?.pairs.map(([now]) => now) ?? [];
    return pairs.includes("q1") && !pairs.includes("q3") && !pairs.includes("q4") || `offered ${pairs.join(", ")}`;
  });

test("check warns when many blocks serve a requirement and no route follows it, and not once a route does",
  "a requirement linked to every block read as a long list of excerpts with no role for any of them",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "many-")), lines = Array.from({ length: 9 }, (_, i) => `+export const r${i} = ${i};`);
    const text = ["diff --git a/src/r.js b/src/r.js", "new file mode 100644", "--- /dev/null", "+++ b/src/r.js", "@@ -0,0 +1,9 @@", ...lines, ""].join("\n");
    fs.writeFileSync(path.join(dir, "source.diff"), text);
    const rec = { ...twoUnits(text, lines.map((_, i) => ({ path: "src/r.js", added: String(i + 1), does: `Rate ${i}.`, serves: [1], verdict: "keep" }))), units: [] };
    fs.writeFileSync(path.join(dir, "review.json"), JSON.stringify(rec));
    const first = report("check", path.join(dir, "review.json"));
    if (first.status !== 0 || !first.stderr.includes("requirement 1 is served by 9 blocks and no route follows it")) return `no warning: ${first.status} ${first.stderr}`;
    rec.routes = [{ title: "The rates", requirements: [1], steps: [{ block: 1, role: "The first rate." }, { block: 2, role: "The second.", via: "src/r.js:2" }] }];
    fs.writeFileSync(path.join(dir, "review.json"), JSON.stringify(rec));
    const second = report("check", path.join(dir, "review.json"));
    return second.status === 0 && !second.stderr.includes("served by 9 blocks") || `with a route: ${second.status} ${second.stderr}`;
  });

test("a large kept block is warned of until it says in «whole» why it is one decision, and the printout gives the reason to the checking agents",
  "a table losing one column in 42 rows was warned of with no way to answer, and reviewers split it into pieces that meant nothing",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "whole-")), lines = Array.from({ length: 40 }, (_, i) => `+| row ${i} | value |`);
    const text = ["diff --git a/docs/t.md b/docs/t.md", "new file mode 100644", "--- /dev/null", "+++ b/docs/t.md", "@@ -0,0 +1,40 @@", ...lines, ""].join("\n");
    fs.writeFileSync(path.join(dir, "source.diff"), text);
    const block = { path: "docs/t.md", added: "1-40", does: "The table of rates.", serves: [1], verdict: "keep" };
    const write = (b) => fs.writeFileSync(path.join(dir, "review.json"), JSON.stringify({ ...twoUnits(text, [b]), units: [] }));
    write(block);
    const warned = report("check", path.join(dir, "review.json"));
    if (warned.status !== 0 || !/keeps 40 lines under one verdict; divide it, or say in "whole" why it is one decision/.test(warned.stderr)) return `no warning: ${warned.stderr}`;
    write({ ...block, whole: "one table, each row the same rate format" });
    const quiet = report("render", path.join(dir, "review.json"));
    if (quiet.status !== 0 || /under one verdict/.test(quiet.stderr) || !/Keep\. One decision: one table, each row the same rate format/.test(quiet.stdout)) return `with whole: ${quiet.stderr} ${quiet.stdout.slice(-600)}`;
    write({ ...block, whole: " " });
    const refused = report("check", path.join(dir, "review.json"));
    return refused.status === 1 && refused.stderr.includes('"whole" says why the block is one decision') || `an empty whole passed: ${refused.stderr}`;
  });

// ---- flows (PR 119): routes through unchanged code, forks and states, stops, tests that confirm, checks the owner ran
// A route of the themed record that passes unchanged code, forks after its first step, and stops where a finding says.
const FLOW = () => ({ title: "A code reaches the screen", requirements: [1], steps: [
  { block: 1, role: "Converts the code.", value: "\"usd\" becomes \"USD\"" },
  { at: "src/main.js:4", quote: "print(row.code)", role: "Prints the code as read.",
    confirmedBy: [{ ref: "/coverageStructured/0" }, { at: "test/archive.test.js:5", quote: "assert upper" }] },
  { block: 3, role: "Checks the outputs." },
  { at: "src/old.js:2", quote: "legacy(row)", role: "The legacy reader.", stops: { finding: 2 } }],
  links: [{ from: 1, to: 2, via: "readArchive's return" }, { from: 1, to: 3, via: "the test's call" }, { from: 1, to: 4, via: "the legacy path", question: 1 }] });
const withFlow = (edit) => render((r) => { Object.assign(r, structuredClone(THEMED)); r.routes = [FLOW()]; edit?.(r, r.routes[0]); });

test("a route may pass through unchanged code, fork, carry a value and stop where a finding says, and the printout gives each step, link and test that confirms one",
  "a route could only list blocks of the diff in a line: the code a value passes through unchanged, a fork and an end that is a defect had no place, and the checking agents saw none of it",
  () => {
    const done = withFlow();
    if (done.status !== 0) return `refused: ${done.stderr}`;
    const out = done.stdout, part = out.slice(out.indexOf("## How it works"), out.indexOf("## Verdict"));
    const want = ["1. B1 `src/invoices/archive.js:", "Converts the code. Value: \"usd\" becomes \"USD\"",
      "2. `src/main.js:4` «print(row.code)» (unchanged code): Prints the code as read. (Confirmed by a run: ",
      "4. `src/old.js:2` «legacy(row)» (unchanged code): The legacy reader. Stops here: 2", "1 → 2: readArchive's return", "1 → 4: the legacy path (Q1)"];
    const missing = want.filter((w) => !part.includes(w));
    return !missing.length || `missing ${JSON.stringify(missing)} in:\n${part}`;
  });

test("check refuses a malformed flow: a step with both or neither of a block and a place, a place without its line, via beside links, a link outside the route or to itself, states without links, a stop the route goes on from, a confirmation without a run or a quoted assertion, a step on no link",
  "a flow drawn from a malformed record shows a path the code does not take, or a test that does not assert it",
  () => {
    const cases = [
      ["both a block and a place", (r, f) => { f.steps[0].at = "src/a.js:1"; f.steps[0].quote = "x"; }],
      ["neither a block nor a place", (r, f) => { delete f.steps[2].block; }],
      ['a place outside the diff needs "at" and the "quote" of its line', (r, f) => { delete f.steps[1].quote; }],
      ['has "via", and the route has links', (r, f) => { f.steps[2].via = "the call"; }],
      ["to is a step number of this route", (r, f) => { f.links[1].to = 9; }],
      ["leads a step to itself", (r, f) => { f.links.push({ from: 3, to: 3, via: "again" }); }],
      ["follows states and has no links", (r, f) => { f.kind = "states"; delete f.links; for (const s of f.steps.slice(1)) s.via = "a move"; delete f.steps[3].stops; }],
      ["stops, and the route goes on from it", (r, f) => { f.steps[0].stops = { question: 1 }; }],
      ["stops, and the route goes on from it", (r, f) => { delete f.links; f.steps.forEach((s, k) => { if (k) s.via = "the call"; }); f.steps[1].stops = { finding: 2 }; delete f.steps[3].stops; }],
      ["stops names one finding or one question", (r, f) => { f.steps[3].stops = { finding: 2, question: 1 }; }],
      ['confirmedBy names no "ran" coverage statement', (r, f) => { f.steps[1].confirmedBy[0] = { ref: "/coverageStructured/1" }; }],
      ["confirmedBy quotes nothing that shows it", (r, f) => { f.steps[1].confirmedBy[1] = { at: "test/archive.test.js:5" }; }],
      ["step 4 is on no link", (r, f) => { f.links.pop(); }],
      ["names finding 9, which is not listed", (r, f) => { f.steps[3].stops = { finding: 9 }; }],
      ["confirmedBy cites coverage statement 2, which is not_checked, not a run", (r, f) => { f.steps[1].confirmedBy.push({ ref: "/coverageStructured/1" }); }],
      ["confirmedBy cites /requirements/0; it cites runs and assertions only", (r, f) => { f.steps[1].confirmedBy.push({ ref: "/requirements/0" }); }],
      ["names question 9, which is not listed", (r, f) => { f.steps[0].questions = [9]; }],
    ];
    const wrong = cases.map(([want, edit], i) => [want, i, withFlow(edit)]).filter(([want, , r]) => r.status !== 1 || !r.stderr.includes(want))
      .map(([want, i, r]) => `case ${i + 1} (${want}): ${r.status} ${r.stderr.slice(0, 300)}`);
    return !wrong.length || wrong.join("\n");
  });

test("a route of states takes its states as steps and its transitions as links, several triggers between two states and a state that stays, and the printout says it follows states",
  "a part of the interface that moves between states could not be written as a route at all",
  () => {
    const done = render((r) => { Object.assign(r, structuredClone(THEMED)); r.routes = [{ title: "The viewer", kind: "states", requirements: [1], steps: [
      { block: 1, role: "Closed." }, { block: 2, role: "Fitted." }, { block: 3, role: "Own size." }],
      links: [{ from: 1, to: 2, via: "a click on a thumbnail" }, { from: 2, to: 3, via: "a click on the picture" }, { from: 2, to: 3, via: "Actual size" },
        { from: 3, to: 3, via: "→ to the next picture" }, { from: 3, to: 1, via: "Escape" }] }]; });
    if (done.status !== 0) return `refused: ${done.stderr}`;
    return /### The viewer \(states\) \(requirement 1\)/.test(done.stdout) && done.stdout.includes("2 → 3: Actual size") && done.stdout.includes("3 → 3: → to the next picture")
      || done.stdout.slice(done.stdout.indexOf("## How it works"), done.stdout.indexOf("## Verdict"));
  });

test("a check keeps the point of a flow it exercises, the test that asserts the same and the owner's earlier results at their revisions, and check refuses a result without one",
  "an owner's observation travelled as a bare result, and the next review could read an old observation as a result for the new revision",
  () => {
    const good = (r) => { Object.assign(r, structuredClone(THEMED)); r.routes = [FLOW()];
      Object.assign(r.checks[0], { route: { route: 1, step: 2 }, confirmedBy: [{ ref: "/coverageStructured/0" }, { at: "test/archive.test.js:5", quote: "assert upper" }],
        observations: [{ result: "pass", diff: "a".repeat(64), revision: "abc123", conditions: "Chrome 130, the demo data", note: "Upper case in the list." },
          { result: "could-not-run", diff: "a".repeat(64), revision: "abc123", by: "the author" }] }); };
    const done = render(good);
    if (done.status !== 0) return `refused: ${done.stderr}`;
    const part = done.stdout.slice(done.stdout.indexOf("## Check by hand"), done.stdout.indexOf("## Check by hand") + 900);
    if (!part.includes("(route 1, step 2) (Confirmed by a run: ") || !part.includes("Observed by the owner at abc123 (another diff): pass; Chrome 130, the demo data — Upper case in the list.")
      || !part.includes("Observed by the author at abc123 (another diff): could not run")) return part;
    const cases = [["has no \"diff\"", (r) => { delete r.checks[0].observations[0].diff; }], ["result is one of", (r) => { r.checks[0].observations[0].result = "ok"; }],
      ["route 1 has no step 7", (r) => { r.checks[0].route.step = 7; }], ["route names route 4, which is not listed", (r) => { r.checks[0].route = { route: 4 }; }],
      ["route names a step or a link, not both", (r) => { r.checks[0].route = { route: 1, step: 2, link: 1 }; }]];
    const wrong = cases.map(([want, edit]) => [want, render((r) => { good(r); edit(r); })]).filter(([want, r]) => r.status !== 1 || !r.stderr.includes(want)).map(([want, r]) => `${want}: ${r.stderr.slice(0, 300)}`);
    return !wrong.length || wrong.join("\n");
  });

test("a confirmation needs a known matching head, and an observation needs both the same diff and revision",
  "without a passport a run on old code was shown as current; an old observation on the same diff was shown as current",
  () => {
    const old = "abc1234", current = "def5678";
    const runCase = (withPassport) => {
      const result = render((r) => {
        if (withPassport) r.passport = { repository: "example/repo", base: "0000000", head: current, reviewedAt: "2026-01-01" };
        r.coverageStructured = [{ kind: "ran", text: "A prior run.", revision: old, sources: [{ at: "logs/run.txt:1", quote: "ok" }] }];
        const confirmedBy = [{ ref: "/coverageStructured/0" }, { at: "test/archive.test.js:5", quote: "assert upper" }];
        r.routes = [{ title: "A path", steps: [{ block: 1, role: "Read.", confirmedBy }, { block: 2, role: "Use.", via: "the value" }] }];
        r.checks = [{ do: ["Open it."], expect: "It opens.", confirmedBy, observations: [{ result: "pass", diff: r.diff.sha256, revision: old }] }];
      });
      if (result.status !== 0) return result.stderr;
      const markup = fs.readFileSync(html, "utf8"), d = dataOf(markup);
      if (d.routes[0].steps[0].confirmedBy.runs[0].here !== (withPassport ? false : null)) return "wrong current-run state";
      if (d.checks[0].observations[0].current) return "old observation marked current";
      const expected = withPassport ? "Run on other code" : "Run; revision match unknown";
      if (!markup.includes(expected) || !result.stdout.includes(expected) || !result.stdout.includes("not established on this revision")) return "static or print label missing";
      return true;
    };
    return runCase(true) === true && runCase(false) === true || `with passport: ${runCase(true)}, without: ${runCase(false)}`;
  });

test("check warns of a confirmation by a run on other code and of a step at a line the diff changes, and a step names what was found or asked at it without ending the path",
  "a test run at another revision read as tested here, an «unchanged» step stood on a changed line, and a finding in the middle of a loop needed a duplicated step (PR 119 trial)",
  () => {
    const done = withFlow((r, f) => { r.coverageStructured.push({ kind: "ran", text: "An older run.", revision: "abc1234", sources: [{ at: "logs/old.txt:1", quote: "ok" }] });
      f.steps[1].confirmedBy[0] = { ref: "/coverageStructured/2" }; f.steps[0].findings = [1]; f.steps[0].questions = [2];
      f.steps.push({ at: "src/invoices/archive.js:2", quote: "the changed line", role: "A step on a changed line." }); f.links.push({ from: 3, to: 5, via: "the call" }); });
    if (done.status !== 0) return `refused: ${done.stderr}`;
    const warned = ["route 1 step 2: confirmedBy cites a run at abc1234, not the reviewed head HEAD", "route 1 step 5 is at src/invoices/archive.js:2, a line this diff changes: name its block instead"]
      .filter((w) => !done.stderr.includes(w));
    return !warned.length && done.stdout.includes("Converts the code. Value: \"usd\" becomes \"USD\" (1, Q2)") || JSON.stringify({ warned, err: done.stderr.slice(0, 900) });
  });

test("a coverage statement says who ran it and where, and the printout gives both",
  "a green CI job that skipped a suite read the same as a run on a checkout: where a test ran was nowhere in the record",
  () => {
    const done = render((r) => { Object.assign(r, structuredClone(THEMED)); Object.assign(r.coverageStructured[0], { by: "the reviewer", where: "a local checkout" }); });
    if (done.status !== 0 || !done.stdout.includes("The suite ran on the working copy. @ head; by the reviewer; in a local checkout")) return done.stderr || done.stdout.slice(-1200);
    const empty = render((r) => { Object.assign(r, structuredClone(THEMED)); r.coverageStructured[0].where = " "; });
    return empty.status === 1 && empty.stderr.includes("coverageStructured 1: where is empty") || empty.stderr;
  });

test("carry brings a route's steps at unchanged code with its carried blocks, and leaves its stops, links' questions and confirmations for this review",
  "a route through unchanged code was dropped as if its step were a block that did not come over, and a stop citing the previous findings would have pointed at this review's",
  () => {
    const before = RATE(2);
    const prev = { ...twoUnits(before, [{ path: "src/b.js", added: "1", unit: "rate", does: "The rate.", serves: [1], verdict: "keep" },
      { path: "src/a.js", added: "1-2", unit: "total", does: "The total, times the rate.", serves: [1], verdict: "keep" }]),
      findings: [{ id: 1, title: "A finding", direction: "behavior", evidence: "read", at: "src/a.js:2", what: "What.", shown_by: "The line.", fix: "Fix." }],
      routes: [{ title: "A total", requirements: [1], steps: [{ block: 1, role: "The rate." }, { block: 2, role: "The total." },
        { at: "src/print.js:3", quote: "print(total(n))", role: "Prints it.", stops: { finding: 1 } }],
        links: [{ from: 1, to: 2, via: "the import" }, { from: 2, to: 3, via: "the call", question: 1 }] },
        // a step at a file the new diff touches: its line may have moved or changed, so the route is left for this review
        { title: "A rate", requirements: [1], steps: [{ block: 1, role: "The rate." }, { at: "src/a.js:9", quote: "total(1)", role: "Uses it.", via: "the import" }] }] };
    const c = continuation("flow-carry", prev, before, before), r = c.record.routes?.[0];
    return r && c.record.routes.length === 1 && r.steps.length === 3 && r.steps[2].at === "src/print.js:3" && r.steps[2].stops === undefined && r.links[1].question === undefined && r.links[1].via === "the call"
      || JSON.stringify(c.record.routes);
  });

// ---- who acts on a step (v1, C1): a skill's routes in lanes, and the steps several routes share
// A skill's pages and its script, as blocks: three steps of SKILL.md, the script, an agent's brief, a research page.
const SKILL_ROUTES = () => ({ blocks: [{ path: "skill/SKILL.md" }, { path: "skill/SKILL.md" }, { path: "skill/SKILL.md" }, { path: "skill/scripts/check.mjs" },
  { path: "skill/references/critic.md" }, { path: "skill/references/research.md" }], routes: [
  // the session plans, waits for the word, runs the check, which the script does and a critic reads, and returns to it
  { title: "Change", steps: [{ block: 1, role: "Plans.", findings: [1], questions: [2] }, { block: 2, actor: "user", role: "Says the word." },
    { block: 3, role: "Runs the check.", confirmedBy: [{ ref: "/coverageStructured/0" }, { at: "run.md:3", quote: "the check ran" }] }, { block: 4, role: "Checks the page." },
    { block: 5, actor: "critic", role: "Reads the change." }],
  links: [{ from: 1, to: 2, via: "a" }, { from: 2, to: 3, via: "b" }, { from: 3, to: 4, via: "c" }, { from: 3, to: 5, via: "d" }, { from: 5, to: 3, via: "e" }, { from: 3, to: 4, via: "c, again" }] },
  { title: "Create", steps: [{ block: 1, actor: "session", role: "Plans." }, { block: 3, role: "Runs the check." }, { block: 6, role: "Researches." }, { block: 4, role: "Checks." }] },
  // the same steps with no actor: drawn as today, in no lane and in no row
  { title: "Read only", steps: [{ block: 1, role: "Plans." }, { block: 3, role: "Runs the check." }] },
  { title: "Research", steps: [{ block: 6, actor: "session", role: "Researches." }, { block: 1, role: "Plans." }, { block: 4, role: "Checks." }] },
  { title: "Viewer", kind: "states", steps: [{ block: 1, actor: "user", role: "Open." }, { block: 3, role: "Closed." }], links: [{ from: 1, to: 2, via: "x" }, { from: 2, to: 2, via: "stays" }] }] });

test("who acts at a step is its actor, any other name an agent's lane, and with none the session's in a page and a script's in code",
  "v0's record held the order of a skill's steps and nothing of who acts: every lane of the mock-ups was its author's reading (design-v1 C1)",
  () => {
    if (JSON.stringify(ACTORS) !== '["user","session","script"]' || JSON.stringify(LANES) !== '["user","session","agent","script"]') return `the vocabulary: ${ACTORS} / ${LANES}`;
    const review = SKILL_ROUTES();
    const cases = [[{ block: 1 }, "session"], [{ block: 4 }, "script"], [{ at: "skill/references/critic.md:3", quote: "x" }, "session"], [{ at: "skill/scripts/check.mjs:3-5", quote: "x" }, "script"],
      [{ block: 4, actor: "user" }, "user"], [{ block: 4, actor: "session" }, "session"], [{ block: 1, actor: "script" }, "script"], [{ block: 1, actor: "dispositions reader" }, "agent"]];
    const wrong = cases.filter(([step, lane]) => laneOf(step, review) !== lane).map(([step, lane]) => `${JSON.stringify(step)} is in ${laneOf(step, review)}, not ${lane}`);
    const lanes = review.routes.map(hasLanes);
    return !wrong.length && JSON.stringify(lanes) === "[true,true,false,true,false]" || `${wrong.join("\n")} lanes ${JSON.stringify(lanes)}`;
  });

test("a route's edges are its links, one per pair of steps, or its steps in order; an edge that returns to a step on the way to it is back, and the matrix sets the routes in lanes side by side at the session's steps two of them share",
  "the matrix's cells were the mock-up author's reading of the skill; drawn from the record, a return into a step is the one the flow draws (writers-amend 5)",
  () => {
    const review = SKILL_ROUTES(), word = (e) => `${e.from}>${e.to}:${e.js.join(",")}${e.back ? " back" : ""}${e.self ? " self" : ""}`;
    const edges = review.routes.map((r) => edgesOf(r).map(word).join(" | "));
    const want = ["0>1:0 | 1>2:1 | 2>3:2,5 | 2>4:3 | 4>2:4 back", "0>1: | 1>2: | 2>3:", "0>1:", "0>1: | 1>2:", "0>1:0 | 1>1:1 self"];
    if (JSON.stringify(edges) !== JSON.stringify(want)) return `edges: ${JSON.stringify(edges)}`;
    const none = { users: [], agents: [], scripts: [], back: false, items: 0, confirmed: false };
    const expected = { columns: [1, 3, 6], rows: [
      { route: 0, cells: [{ step: 0, ...none, users: [1], items: 2 }, { step: 2, ...none, users: [1], agents: [{ k: 4, name: "critic" }], scripts: [3], back: true, confirmed: true }, null] },
      { route: 1, cells: [{ step: 0, ...none }, { step: 1, ...none }, { step: 2, ...none, scripts: [3] }] },
      { route: 3, cells: [{ step: 1, ...none, scripts: [2] }, null, { step: 0, ...none }] }] };
    const order = (m) => m && { columns: m.columns, rows: m.rows.map((r) => ({ route: r.route, cells: r.cells.map((c) => c && Object.fromEntries(Object.keys(none).concat("step").sort().map((k) => [k, c[k]]))) })) };
    const matrix = routeMatrix(review);
    if (JSON.stringify(order(matrix)) !== JSON.stringify(order(expected))) return `matrix: ${JSON.stringify(matrix)}`;
    // with no actor there are no lanes and no matrix; with one block two routes share there is one column, and no matrix
    const bare = SKILL_ROUTES(); for (const r of bare.routes) for (const s of r.steps) delete s.actor;
    const narrow = SKILL_ROUTES(); narrow.routes = narrow.routes.slice(0, 2); narrow.routes[1].steps.splice(1, 1);
    return routeMatrix(bare) === null && routeMatrix(narrow) === null || `bare ${JSON.stringify(routeMatrix(bare))}, narrow ${JSON.stringify(routeMatrix(narrow))}`;
  });

test("prose under tests and assets defaults to the session lane, unless an actor is named",
  "directory classifications for code must not turn prose into a script step",
  () => {
    const review = SKILL_ROUTES();
    const steps = [{ at: "skill/tests/notes.md:1" }, { at: "skill/assets/readme.md:1" }, { at: "skill/tests/notes.md:1", actor: "script" }];
    return JSON.stringify(steps.map((step) => laneOf(step, review))) === '["session","session","script"]' || JSON.stringify(steps.map((step) => laneOf(step, review)));
  });

test("matrix cells choose the first session step and leave routes with only other actors empty",
  "a shared block could open a user step or appear in a route without a session step",
  () => {
    const review = SKILL_ROUTES();
    review.routes = [
      { title: "A", steps: [{ block: 1, actor: "user" }, { block: 1, actor: "session" }, { block: 1, actor: "session" }, { block: 3, actor: "session" }] },
      { title: "B", steps: [{ block: 1, actor: "session" }, { block: 3, actor: "session" }] },
      { title: "C", steps: [{ block: 1, actor: "user" }, { block: 3, actor: "session" }] },
    ];
    const matrix = routeMatrix(review);
    return matrix.rows[0].cells[0].step === 1 && matrix.rows[2].cells[0] === null || JSON.stringify(matrix);
  });

// A route of the themed record in lanes: the owner's word, the session's conversion, an agent that reads the outputs.
const LANED = () => ({ title: "A word, then the conversion", requirements: [1], steps: [
  { block: 2, actor: "user", role: "The owner says to go." },
  { block: 1, actor: "session", role: "Converts the code.", via: "the word, test/archive.test.js:1" },
  { block: 3, actor: "outputs reader", role: "Reads the outputs.", via: "readArchive's return, test/outputs.test.js:3" }] });
const checkLaned = (edit) => { const r = structuredClone(THEMED); r.routes = [LANED()]; edit?.(r, r.routes[0]); fs.writeFileSync(data, JSON.stringify(r)); return report("check", data); };

test("check refuses an actor that is no name, a reserved word written otherwise, one agent by two names and an actor in a route of states",
  "a lane drawn from a slip — «User» as an agent, one agent as two — shows an actor the skill does not have (design-v1 C1)",
  () => {
    const base = checkLaned();
    if (base.status !== 0) return `the route in lanes: ${base.status} ${base.stderr}`;
    const cases = [
      ['route 1 step 1: actor names who acts there — "user", "session", "script" or the agent the session starts', (r, f) => { f.steps[0].actor = " "; }],
      ["route 1 step 2: actor names who acts there", (r, f) => { f.steps[1].actor = 3; }],
      ['route 1 step 1: actor "User" is "user" written otherwise: write "user"', (r, f) => { f.steps[0].actor = "User"; }],
      ['route 1 step 2: actor " session" is "session" written otherwise', (r, f) => { f.steps[1].actor = " session"; }],
      ['route 2 step 2: the agent "Outputs  Reader" and "outputs reader" (route 1 step 3) differ only by case or spaces', (r) => {
        r.routes.push({ title: "Read again", steps: [{ block: 1, role: "Converts." }, { block: 3, actor: "Outputs  Reader", role: "Reads.", via: "the return" }] }); }],
      ["route 2 step 1 names an actor, and a state has none", (r) => {
        r.routes.push({ title: "States", kind: "states", steps: [{ block: 1, actor: "user", role: "Open." }, { block: 3, role: "Closed." }], links: [{ from: 1, to: 2, via: "a click" }] }); }],
    ];
    const wrong = cases.map(([want, edit], i) => [want, i, checkLaned(edit)]).filter(([want, , r]) => r.status !== 1 || !r.stderr.includes(want))
      .map(([want, i, r]) => `case ${i + 1} (${want}): ${r.status} ${r.stderr.slice(0, 400)}`);
    return !wrong.length || wrong.join("\n");
  });

test("the printout names who acts at a step and sets the routes in lanes side by side at the steps they share; a record with no actor prints its routes as before",
  "the checking agents read the printout, not the page: lanes and a matrix only on the page would be analysis they never see (report.mjs:33-34; writers-amend 6)",
  () => {
    const plain = render((r) => Object.assign(r, structuredClone(THEMED)));
    const was = "## How it works\n### An archived invoice shows its currency in upper case (requirement 1)\n1. B1 `src/invoices/archive.js:+2, 4 -3`: Converts the code while it reads each row.\n"
      + "2. B3 `test/outputs.test.js:+1-13`: Checks the three outputs of the conversion. Gets it from: readArchive's return, test/outputs.test.js:3\n\n## Verdict";
    if (plain.status !== 0 || !plain.stdout.includes(was) || THEMED.routes.some(hasLanes) || routeMatrix(THEMED) !== null) return `no actor: ${plain.stderr} ${plain.stdout.slice(plain.stdout.indexOf("## How it works"), plain.stdout.indexOf("## Verdict"))}`;
    const printLanes = (language) => render((r) => { Object.assign(r, structuredClone(THEMED)); r.language = language; r.routes = [LANED(), { title: "The conversion, checked", steps: [
      { block: 1, actor: "session", role: "Converts the code." },
      { block: 3, actor: "session", role: "Checks the outputs.", confirmedBy: [{ ref: "/coverageStructured/0" }, { at: "test/archive.test.js:5", quote: "assert upper" }] },
      { at: "src/main.js:4", quote: "print(row.code)", actor: "outputs reader", role: "Reads what was printed." },
      { block: 2, actor: "script", role: "Prints the result." }],
      links: [{ from: 1, to: 2, via: "readArchive's return" }, { from: 2, to: 3, via: "the printed code" }, { from: 2, to: 4, via: "the checked outputs" }] }];
      r.routes[0].steps[1].findings = [1]; r.routes[0].steps[2].actor = "session"; });
    const done = printLanes("en");
    if (done.status !== 0) return `refused: ${done.stderr}`;
    const part = done.stdout.slice(done.stdout.indexOf("## How it works"), done.stdout.indexOf("## Verdict"));
    const want = ["1. B2 `test/archive.test.js:+1-8`: The owner says to go. Who acts: user", "3. `src/main.js:4` «print(row.code)» (unchanged code): Reads what was printed. Who acts: outputs reader", "2 → 3: the printed code",
      "Routes side by side at the session's steps they share: B1, B3", "- A word, then the conversion: B1 2 (user 1; 1 item) · B3 3",
      "- The conversion, checked: B1 1 · B3 2 (outputs reader 3; script 4; Confirmed by a run)"];
    const missing = want.filter((w) => !part.includes(w));
    if (missing.length) return `missing ${JSON.stringify(missing)} in:\n${part}`;
    const ru = printLanes("ru"), matrix = ru.stdout.split("\n").filter((line) => /^- (?:A word, then the conversion|The conversion, checked):/.test(line)).join("\n");
    return ru.status === 0 && matrix.includes("пользователь 1") && matrix.includes("outputs reader 3; скрипт 4") && !/\b(?:user|script) \d/.test(matrix)
      || `Russian matrix:\n${matrix}\n${ru.stderr}`;
  });

// ---- outside places that cite the diff's lines (v1, C3), as ground lists them in ground.json and check follows them
// One citation of a line the diff adds from a ledger's section, one of a line past the end of an added file from code,
// one from a directory of old records.
const CITATIONS = [
  { at: "docs/ledger.md:4", cites: "src/invoices/archive.js:2", quote: "readArchive at src/invoices/archive.js:2 converts", in: [3, 6] },
  { at: "src/use.js:7", cites: "test/archive.test.js:12", quote: "// see test/archive.test.js:12", beyond: true, lines: 8 },
  { at: "notes/old/log.md:2", cites: "test/outputs.test.js:3", quote: "outputs.test.js:3 checks it", in: [1, 2] }];
const cited = (edit, ground = { citations: CITATIONS, citations_more: 0 }) => {
  const dir = fs.mkdtempSync(path.join(run, "cited-")), r = structuredClone(REVIEW);
  r.screens = [];
  r.coverageStructured = [{ kind: "read", text: "The archive reader, read whole.", sources: [{ ref: "/blocks/0" }] }];
  edit?.(r);
  fs.copyFileSync(patch, path.join(dir, "source.diff"));
  fs.writeFileSync(path.join(dir, "review.json"), JSON.stringify(r));
  fs.writeFileSync(path.join(dir, "ground.json"), JSON.stringify({ diff_sha256: r.diff.sha256, repo: dir, sha: null, candidates: [], ...ground }));
  return { dir, ...check(r, parseDiff(fs.readFileSync(patch, "utf8")), dir) };
};

test("a citation beyond the checked revision asks for its revision and context before judging the citing source",
  "a valid historical citation was called a defect without identifying its revision",
  () => {
    const warning = cited().warnings.find((w) => w.includes("src/use.js:7 cites")) ?? "";
    return warning.includes("checked revision") && warning.includes("cited revision and context") && !warning.includes("is a finding about the citing file") || warning;
  });

test("the skill describes citation search as a bounded list of places found",
  "ground cannot find every external citation or resolve every ambiguous path",
  () => {
    const text = fs.readFileSync(path.join(SKILL, "references/skill.md"), "utf8");
    return text.includes("places it finds") && text.includes("2,000") && text.includes("ambiguous") && text.includes("other relevant external sources") && text.includes("search limits in coverage") || "citation coverage is not described";
  });

test("check reads the places ground found citing the diff's lines, marks each one the record follows, and warns apart of those that cite an added line and those that cite past a file's end",
  "four of v0's six findings on a skill's pages were ledger entries citing its lines, found by search; one cited line 191 of a file of 140 lines (design-v1 C3)",
  () => {
    const first = cited();
    if (first.errors.length) return first.errors.join("; ");
    const c = first.ground?.citations, words = (w) => w.filter((x) => /outside the diff/.test(x));
    const want = { found: 3, files: 3, beyond: 1, more: 0, list: [
      { at: "docs/ledger.md:4", file: "docs/ledger.md", cites: "src/invoices/archive.js:2", quote: CITATIONS[0].quote, in: [3, 6], beyond: false, lines: null, followed: false },
      { at: "src/use.js:7", file: "src/use.js", cites: "test/archive.test.js:12", quote: CITATIONS[1].quote, in: null, beyond: true, lines: 8, followed: false },
      { at: "notes/old/log.md:2", file: "notes/old/log.md", cites: "test/outputs.test.js:3", quote: CITATIONS[2].quote, in: [1, 2], beyond: false, lines: null, followed: false }] };
    if (JSON.stringify(c) !== JSON.stringify(want)) return `citations: ${JSON.stringify(c)}`;
    const both = ["2 places in 2 files outside the diff cite lines it adds, and nothing in the record follows them (docs/ledger.md 1; notes/old/log.md 1)",
      "1 places outside the diff cite a line past the end of its file, and nothing in the record follows them (src/use.js:7 cites test/archive.test.js:12, past the end of test/archive.test.js, which has 8 lines)"];
    if (words(first.warnings).length !== 2 || both.some((w) => !first.warnings.some((x) => x.startsWith(w)))) return `warnings: ${JSON.stringify(first.warnings)}`;
    // a place the record names in the ledger's section follows its citation; one outside the section does not
    const followed = (edit) => cited(edit).ground.citations.list.map((x) => x.followed).join();
    const cases = [
      ["true,false,false", (r) => { r.ideas[0].at = "docs/ledger.md:3"; }],
      ["false,false,false", (r) => { r.ideas[0].at = "docs/ledger.md:8"; }],
      ["false,true,false", (r) => { r.findings[0].at = "src/use.js:7"; }],
      ["false,false,false", (r) => { r.findings[0].at = "src/use.js:8"; }],
      // a statement naming a folder that is not under a research/ path segment follows nothing; one naming the file does
      ["false,false,false", (r) => { r.coverageStructured[0].text = "`notes/old/` holds records of earlier revisions; their citations were not followed."; }],
      ["false,false,false", (r) => { r.coverageStructured[0].text = "Not followed: `notes/old`."; }],
      ["false,false,true", (r) => { r.coverageStructured[0].text = "Not followed: `notes/old/log.md`."; }],
      ["false,false,false", (r) => { r.coverageStructured[0].text = "Not followed: `notes/ol`."; }],
      ["false,true,false", (r) => { r.coverageStructured[0].text = "`src/use.js` cites an older revision."; }],
      // a reply's places are of the previous review, as check reads its quotes: they follow nothing here
      ["false,false,false", (r) => { r.replies = [{ comment: "Is the ledger right?", place: "B1", text: "It is.", sources: [{ at: "docs/ledger.md:4", quote: "readArchive at src/invoices/archive.js:2 converts" }] }]; }]];
    const wrong = cases.map(([want, edit], i) => [want, i, followed(edit)]).filter(([want, , got]) => want !== got).map(([want, i, got]) => `case ${i + 1}: ${got}, not ${want}`);
    if (wrong.length) return wrong.join("\n");
    // each warning goes when what it names is followed
    const lines = cited((r) => { r.ideas[0].at = "docs/ledger.md:3"; r.coverageStructured[0].text = "`notes/old/log.md` was not followed."; });
    if (words(lines.warnings).length !== 1 || !words(lines.warnings)[0].startsWith("1 places outside the diff cite a line past the end")) return `lines followed: ${JSON.stringify(lines.warnings)}`;
    const all = cited((r) => { r.ideas[0].at = "docs/ledger.md:3"; r.coverageStructured[0].text = "`notes/old/log.md` and `src/use.js` were not followed."; });
    if (words(all.warnings).length) return `all followed: ${JSON.stringify(all.warnings)}`;
    // a folder statement follows citing files under a research/ path segment, and only those
    const archive = [{ at: "plugins/x/research/2026-01-a/log.md:2", cites: "test/outputs.test.js:3", quote: "outputs.test.js:3 checks it", in: [1, 2] },
      { at: "docs/research-notes/log.md:2", cites: "test/outputs.test.js:3", quote: "outputs.test.js:3 checks it", in: [1, 2] },
      { at: "docs/log.md:2", cites: "test/outputs.test.js:3", quote: "outputs.test.js:3 checks it", in: [1, 2] }];
    const folder = (text) => cited((r) => { r.coverageStructured[0].text = text; }, { citations: archive, citations_more: 0 }).ground.citations.list.map((x) => x.followed).join();
    const folders = [["true,false,false", "`plugins/x/research/` was not walked."], ["true,false,false", "`plugins/x/research/2026-01-a` was not walked."], ["true,false,false", "`plugins/x/research` was not walked."],
      ["false,false,false", "`docs/` was not walked."], ["false,false,false", "`docs/research-notes/` was not walked."], ["false,false,true", "`docs/log.md` was not walked."], ["true,false,false", "`plugins/x/research/2026-01-a/log.md` was not walked."]]
      .map(([want, text]) => [want, text, folder(text)]).filter(([want, , got]) => want !== got).map(([want, text, got]) => `${text} ${got}, not ${want}`);
    if (folders.length) return folders.join("\n");
    // a citation past the end without the file's length names none
    const unsized = cited(undefined, { citations: [{ ...CITATIONS[1], lines: undefined }] }).warnings.find((w) => /past the end/.test(w));
    if (!unsized?.includes("past the end of test/archive.test.js)")) return `no length: ${unsized}`;
    // a ground.json without citations gives no list; an empty one an empty list; one past the limit says how many more
    const none = cited(undefined, {}), empty = cited(undefined, { citations: [], citations_more: 0 }), more = cited(undefined, { citations: CITATIONS, citations_more: 5 });
    return none.ground.citations === null && JSON.stringify(empty.ground.citations) === '{"found":0,"files":0,"beyond":0,"more":0,"list":[]}' && !words(empty.warnings).length
      && more.ground.citations.more === 5 || JSON.stringify({ none: none.ground.citations, empty: empty.ground.citations, warnings: empty.warnings, more: more.ground.citations.more });
  });

test("ground lists the places in the repository that cite the diff's lines by a path or its tail, with a page's section and a file's length past its end, and leaves out a base name two files share, a file outside the diff and a line the diff adds; check's warnings go as the record follows them",
  "the ledger entries that cite a skill's lines were found by search, by hand: one cited line 191 of a file of 140 lines (design-v1 C3)",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "cites-")), repoDir = path.join(dir, "repo"), out = path.join(dir, "out"), lone = path.join(dir, "lone");
    const put = (files) => { for (const [f, t] of Object.entries(files)) { const p = path.join(repoDir, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t); } };
    const git = (...a) => spawnSync("git", ["-C", repoDir, "-c", "user.email=t@example.com", "-c", "user.name=t", ...a], { encoding: "utf8" });
    for (const d of [repoDir, out, lone]) fs.mkdirSync(d, { recursive: true });
    git("init", "-q");
    put({ "vendor/SKILL.md": "# Vendor\nline 2\nline 3\n" });
    git("add", "-A"); git("commit", "-qm", "base");
    put({ "plugins/x/skill/SKILL.md": "# Skill\n\n## Step\nRun run.mjs:2 and wait.\nDone.\n", "plugins/x/skill/run.mjs": "export const a = 1;\nexport const b = 2;\nexport const c = 3;\n",
      "plugins/x/skill/lone.md": "# Lone\nnobody cites this\n",
      "ISSUES.md": "# Issues\n\n## The step waits\nThe step at skill/SKILL.md:3 waits for nothing; see also vendor/SKILL.md:1.\nIt stands.\n## Another\nNothing here.\nAlso skill/SKILL.md:5 again.\n",
      "src/use.js": "export const use = 1;\n// see plugins/x/skill/run.mjs:9-10 for the rest\n", "notes.md": "SKILL.md:2 is the plan\nvendor/SKILL.md:9 is gone, and vendor is not in the diff\n" });
    git("add", "-A"); git("commit", "-qm", "head");
    const record = (where, pathspec, blocks) => {
      const diffText = git("diff", "--no-color", "--no-ext-diff", "-U3", "HEAD~1..HEAD", "--", pathspec).stdout;
      fs.writeFileSync(path.join(where, "source.diff"), diffText);
      const r = { ...twoUnits(diffText, blocks.map(([p, added]) => ({ path: p, added, does: "A part of the skill.", serves: [1], verdict: "keep" }))), units: [] };
      fs.writeFileSync(path.join(where, "review.json"), JSON.stringify(r));
      return { r, file: path.join(where, "review.json"), files: parseDiff(diffText) };
    };
    const main = record(out, "plugins/x/skill", [["plugins/x/skill/SKILL.md", "1-5"], ["plugins/x/skill/lone.md", "1-2"], ["plugins/x/skill/run.mjs", "1-3"]]);
    const g = report("ground", main.file, repoDir), saved = JSON.parse(fs.readFileSync(path.join(out, "ground.json"), "utf8"));
    const want = [
      { at: "ISSUES.md:4", cites: "plugins/x/skill/SKILL.md:3", quote: "The step at skill/SKILL.md:3 waits for nothing; see also vendor/SKILL.md:1.", in: [3, 5] },
      { at: "ISSUES.md:8", cites: "plugins/x/skill/SKILL.md:5", quote: "Also skill/SKILL.md:5 again.", in: [6, 8] },
      { at: "src/use.js:2", cites: "plugins/x/skill/run.mjs:9-10", quote: "// see plugins/x/skill/run.mjs:9-10 for the rest", beyond: true, lines: 3 }];
    if (JSON.stringify(saved.citations) !== JSON.stringify(want) || saved.citations_more !== 0) return `ground.json: ${JSON.stringify({ citations: saved.citations, more: saved.citations_more, err: g.stderr })}`;
    if (!g.stdout.includes("3 places outside the diff cite its lines, 1 past the end of a file, 3 followed by nothing in the record;")) return `closing line: ${g.stdout}`;
    const warned = ["warning: 2 places in 1 files outside the diff cite lines it adds, and nothing in the record follows them (ISSUES.md 2)",
      "warning: 1 places outside the diff cite a line past the end of its file, and nothing in the record follows them (src/use.js:2 cites plugins/x/skill/run.mjs:9-10, past the end of plugins/x/skill/run.mjs, which has 3 lines)"];
    if (warned.some((w) => !g.stderr.includes(w))) return `warnings: ${g.stderr}`;
    // a finding at the first citing line and an idea in the second's section follow both; a coverage statement the third
    const again = (edit) => { const r = structuredClone(main.r); edit(r); fs.writeFileSync(main.file, JSON.stringify(r)); return report("check", main.file, repoDir); };
    const finding = { id: 1, title: "A stale step", direction: "behavior", evidence: "read", at: "ISSUES.md:4", what: "It says the step waits for nothing.", shown_by: "The step.", fix: "Correct the entry." };
    const one = again((r) => { r.findings = [finding]; });
    if (one.status !== 0 || !one.stderr.includes("warning: 1 places in 1 files outside the diff cite lines it adds")) return `one followed: ${one.stderr}`;
    const lines = again((r) => { r.findings = [finding]; r.ideas = [{ title: "Another", text: "The second entry.", at: "ISSUES.md:7" }]; });
    if (lines.status !== 0 || /cite lines it adds/.test(lines.stderr) || !/cite a line past the end/.test(lines.stderr)) return `lines followed: ${lines.stderr}`;
    const all = again((r) => { r.findings = [finding]; r.ideas = [{ title: "Another", text: "The second entry.", at: "ISSUES.md:7" }];
      r.coverageStructured = [{ kind: "not_checked", text: "`src/use.js` cites an older layout; not followed.", sources: [{ ref: "/requirements/0" }] }]; });
    if (all.status !== 0 || /outside the diff/.test(all.stderr)) return `all followed: ${all.stderr}`;
    // the list stops at its limit and counts the rest; with no commit there is no list; a diff no file cites has an empty one
    const checkout = checkoutOf(repoDir), capped = citationsOf(main.files, checkout, { limit: 1 });
    if (capped.citations.length !== 1 || capped.more !== 2 || citationsOf(main.files, { root: repoDir, sha: null }) !== null) return `limit: ${JSON.stringify(capped)}`;
    const quiet = record(lone, "plugins/x/skill/lone.md", [["plugins/x/skill/lone.md", "1-2"]]), q = report("ground", quiet.file, repoDir);
    const empty = JSON.parse(fs.readFileSync(path.join(lone, "ground.json"), "utf8"));
    return q.status === 0 && JSON.stringify(empty.citations) === "[]" && empty.citations_more === 0 && !/outside the diff/.test(q.stderr) || `uncited: ${q.stderr} ${JSON.stringify(empty.citations)}`;
  });

test("ground follows the installed plugin boundary in the shipped rnd instructions",
  "reviewing the format checker should surface the installation option that its caller documents",
  () => {
    const script = "skills/rnd/scripts/check.mjs";
    const { contracts, mismatches } = cliEvidenceOf([{ path: script, hunks: [] }], { root: ROOT });
    const calls = contracts.get(script)?.commands ?? [];
    return (!mismatches.length && calls.some((c) => c.additions.some((a) => a.quote.includes("--installed"))))
      || JSON.stringify({ calls, mismatches });
  });

test("ground finds unsupported options in documented skill calls and keeps them visible once addressed",
  "a script contract mismatch is a finding about the skill, not an invalid review or a reason to run the documented command",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "skill-cli-")), repoDir = path.join(dir, "repo"), out = path.join(dir, "out");
    const skill = "skills/sample/SKILL.md", script = "skills/sample/scripts/check.mjs", opaque = "skills/sample/scripts/opaque.mjs";
    fs.mkdirSync(path.join(repoDir, "skills/sample/scripts"), { recursive: true });
    fs.mkdirSync(out);
    const git = (...args) => spawnSync("git", ["-C", repoDir, "-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid", ...args], { encoding: "utf8" }).stdout;
    const put = (file, contents) => fs.writeFileSync(path.join(repoDir, file), contents);
    const nodeCheck = 'node "<skill-dir>/scripts/check.mjs"', command = `${nodeCheck} <dir> --against <base>`;
    const instructions = (installed) => [
      "", "4. **Check the format.**", `   \`${nodeCheck} <skills>\``,
      `   When the skill sits in a plugin, add \`${installed} <plugin-root>\` to this command and step 6's.`,
      "", "6. **Run the gate.**", "", "   ```sh",
      `   ${command} --dispositions <file> --result "# value" --shell-typo # no --bogus here; \`verbatim\``,
      "   ```", "",
    ].join("\n");
    put(skill, `# Sample\nRun \`${command} --outputs <file>\`.\n${instructions("--installed")}`);
    const parser = (flag) => `const dirs = [], option = {};\nfor (let args = process.argv.slice(2), i = 0; i < args.length; i++) {
  if (args[i] === "--against" || args[i] === "--dispositions" || args[i] === "--installed" || args[i] === "${flag}") option[args[i].slice(2)] = args[++i] ?? "";
  else dirs.push(args[i]);
}
const usage = (refused) => {
  console.error(refused);
  process.exit(2);
};
const unknown = dirs.find((d) => d.startsWith("-"));
if (unknown) usage(\`\${unknown} is not an option\`);
throw new Error("ground must never execute this file");\n`;
    put(script, parser("--outputs"));
    put(opaque, 'console.log("usage: --something");\n');
    git("init", "-q"); git("add", "-A"); git("commit", "-qm", "base");
    put(skill, `# Sample\nRun \`${command} --outputs <file>\`.\nRun \`${command} --output <file>\`.\nRun \`${command} --result "--value"\`.\nRun \`node "<skill-dir>/scripts/opaque.mjs" --dynamic\`.\n${instructions("--instaled")}`);
    put(script, parser("--result"));
    git("add", "-A"); git("commit", "-qm", "head");
    // A worktree edit after the commit is immaterial.
    put(script, parser("--output"));
    const diffText = git("diff", "--no-color", "HEAD~1..HEAD");
    const file = path.join(out, "review.json");
    const r = { ...twoUnits(diffText, [
       { path: skill, added: "3-5,9", removed: "6", does: "Documents the commands.", serves: [1], verdict: "keep" },
      { path: script, added: "3", removed: "3", does: "Enumerates the accepted flags.", serves: [1], verdict: "keep" },
    ]), units: [] };
    fs.writeFileSync(path.join(out, "source.diff"), diffText);
    const save = () => fs.writeFileSync(file, JSON.stringify(r));
    save();
    const grounded = report("ground", file, repoDir);
    const { cliMismatches } = JSON.parse(fs.readFileSync(path.join(out, "ground.json"), "utf8"));
    const listed = cliMismatches?.map(({ at, scriptAt, flag, options }) => [at, scriptAt, flag, options.join(" ")]);
    const accepted = "--against --dispositions --installed --result";
    const expected = [[2, "--outputs"], [3, "--output"], [14, "--shell-typo"], [9, "--instaled"]]
      .map(([line, flag]) => [`${skill}:${line}`, `${script}:3`, flag, accepted]);
    if (grounded.status !== 0 || JSON.stringify(listed) !== JSON.stringify(expected) || !grounded.stderr.includes(`${skill}:3 uses --output,`))
      return `ground: ${grounded.stderr}\n${JSON.stringify(listed)}`;
    r.questions = [{ at: `${skill}:3`, kind: "fact", text: "Which spelling should the instruction use for --output?" }];
    save();
    const rendered = report("render", file, repoDir);
    const island = dataOf(fs.readFileSync(path.join(out, "review.html"), "utf8"));
    const contract = island.files.find((f) => f.path === script).cli;
    const [format, gate] = contract?.commands.filter((c) => c.title) ?? [];
    if (format?.title !== "Check the format." || format.command !== `${nodeCheck} <skills>` ||
      gate?.title !== "Run the gate." || gate.command !== `${command} --dispositions <file> --result "# value" --shell-typo` ||
      format.additions[0]?.at !== `${skill}:9` || gate.additions[0]?.at !== `${skill}:9` ||
      contract.options.join(" ") !== accepted || JSON.stringify(contract).includes("ground must never execute"))
      return `command contract: ${JSON.stringify(contract)}`;
    const legacy = report("render", file);
    if (legacy.status !== 0 || dataOf(fs.readFileSync(path.join(out, "review.html"), "utf8")).files.some((f) => f.cli))
      return `render without a trusted checkout: ${legacy.stderr}`;
    // Only the prose line changes; neither invocation nor the parser appears in this diff.
    put(skill, fs.readFileSync(path.join(repoDir, skill), "utf8").replace("--instaled", "--installled"));
    git("add", "--", skill); git("commit", "-qm", "change the addition only");
    const { mismatches } = cliEvidenceOf(parseDiff(git("diff", "--no-color", "HEAD~1..HEAD")), checkoutOf(repoDir));
    if (mismatches.map((m) => `${m.at} ${m.flag}`).join() !== `${skill}:9 --installled`) return `prose only: ${JSON.stringify(mismatches)}`;
    return rendered.status === 0 && !rendered.stderr.includes(`${skill}:3 uses --output,`) && rendered.stderr.includes(`${skill}:2 uses --outputs,`)
      && rendered.stdout.includes("Documented calls with unsupported options") && island.ground.cliMismatches.map((m) => m.followed).join() === "false,true,false,false"
      || `${rendered.stderr}\n${JSON.stringify(island.ground.cliMismatches)}`;
  });

test("citation search reads Git paths with non-ASCII characters, colons and spaces without losing ordinary matches",
  "Git quotes non-ASCII paths and colon-separated output is ambiguous; a newline path cannot be read by the batch reader",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "citation-paths-")), git = (...args) => spawnSync("git", ["-C", dir, "-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid", ...args], { encoding: "utf8" });
    git("init", "-q"); fs.writeFileSync(path.join(dir, "base"), "base\n"); git("add", "-A"); git("commit", "-qm", "base");
    fs.writeFileSync(path.join(dir, "target.md"), "# Target\n");
    const names = ["confirmed.md", "Данные.md", "notes:1:overview.md", "space notes.md"];
    for (const name of names) fs.writeFileSync(path.join(dir, name), "target.md:1\n");
    git("add", "-A"); git("commit", "-qm", "head");
    const files = parseDiff(git("diff", "HEAD~1..HEAD", "--", "target.md").stdout), result = citationsOf(files, checkoutOf(dir));
    const actual = result?.citations.map((c) => c.at).sort(), expected = names.map((name) => `${name}:1`).sort();
    if (JSON.stringify(actual) !== JSON.stringify(expected)) return `paths: ${JSON.stringify(result)}`;
    fs.writeFileSync(path.join(dir, "line\nbreak.md"), "target.md:1\n"); git("add", "-A"); git("commit", "-qm", "newline");
    const oldError = console.error, warnings = [];
    let newline;
    try { console.error = (...args) => warnings.push(args.join(" ")); newline = citationsOf(files, checkoutOf(dir)); }
    finally { console.error = oldError; }
    return newline === null && warnings.some((w) => /citation search not confirmed/.test(w)) || `newline: ${JSON.stringify(newline)} ${warnings.join(" ")}`;
  });

test("citation search does not claim a complete list when Git reports a diagnostic or cannot run",
  "grep can return either success with partial results or no-match on a missing blob, and old ground data must not survive a rerun",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "citation-failure-")), repoDir = path.join(dir, "repo");
    fs.mkdirSync(repoDir);
    const git = (...args) => spawnSync("git", ["-C", repoDir, "-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid", ...args], { encoding: "utf8" });
    git("init", "-q"); fs.writeFileSync(path.join(repoDir, "base"), "base\n"); git("add", "-A"); git("commit", "-qm", "base");
    fs.writeFileSync(path.join(repoDir, "target.md"), "# Target\n");
    fs.writeFileSync(path.join(repoDir, "silent.md"), "# Silent\n");
    fs.writeFileSync(path.join(repoDir, "citing.md"), "target.md:1\n");
    fs.writeFileSync(path.join(repoDir, "damaged.md"), "an unrelated unique blob\n");
    git("add", "-A"); git("commit", "-qm", "head");
    const make = (name) => {
      const out = path.join(dir, name); fs.mkdirSync(out);
      const diffText = git("diff", "--no-color", "HEAD~1..HEAD", "--", `${name}.md`).stdout;
      const r = { ...twoUnits(diffText, [{ path: `${name}.md`, added: "1", does: "A page.", serves: [1], verdict: "keep" }]), units: [] };
      fs.writeFileSync(path.join(out, "source.diff"), diffText); fs.writeFileSync(path.join(out, "review.json"), JSON.stringify(r));
      return { out, file: path.join(out, "review.json") };
    };
    const target = make("target"), silent = make("silent");
    const call = (command, f, env = {}) => spawnSync(process.execPath, [SCRIPT, command, f.file, repoDir], { encoding: "utf8", env: { ...process.env, ...env } });
    const saved = (f) => JSON.parse(fs.readFileSync(path.join(f.out, "ground.json"), "utf8"));
    const problems = [];
    const first = call("ground", target), empty = call("ground", silent);
    if (first.status !== 0 || saved(target).citations?.length !== 1 || empty.status !== 0 || JSON.stringify(saved(silent).citations) !== "[]" || /citation search.*not confirmed/i.test(empty.stderr)) problems.push("clean search or no-match");
    const traced = call("ground", silent, { GIT_TRACE: "1" });
    if (traced.status !== 0 || !/citation search.*not confirmed/i.test(traced.stderr) || !/git grep/i.test(traced.stderr) || !/trace:/i.test(traced.stderr) || "citations" in saved(silent)) problems.push(`trace: ${traced.stderr}`);
    const oid = git("rev-parse", "HEAD:damaged.md").stdout.trim(), blob = path.join(repoDir, ".git", "objects", oid.slice(0, 2), oid.slice(2)), bytes = fs.readFileSync(blob);
    fs.unlinkSync(blob);
    for (const [f, expectedStatus] of [[target, 0], [silent, 1]]) {
      const native = git("grep", "-n", "-I", "-F", "--full-name", "-e", `${path.basename(f.file === target.file ? "target.md" : "silent.md")}:`, "HEAD", "--");
      const result = call("ground", f), value = saved(f), checked = call("check", f);
      if (native.status !== expectedStatus || !native.stderr || result.status !== 0 || !result.stderr.includes(oid) || !/unable to read/.test(result.stderr) || !/citation search.*not confirmed/i.test(result.stderr) || "citations" in value || !Array.isArray(value.candidates) || !/citation search.*not confirmed/i.test(checked.stderr)) problems.push(`missing blob ${expectedStatus}: native=${native.status}, ground=${result.stderr}, check=${checked.stderr}`);
    }
    fs.writeFileSync(blob, bytes);
    const realGit = spawnSync("which", ["git"], { encoding: "utf8" }).stdout.trim(), bin = path.join(dir, "bin"); fs.mkdirSync(bin);
    const shim = path.join(bin, "git"), writeShim = (body) => fs.writeFileSync(shim, `#!/bin/sh\n${body}\n`, { mode: 0o755 });
    const checkout = checkoutOf(repoDir), files = parseDiff(fs.readFileSync(path.join(target.out, "source.diff"), "utf8"));
    writeShim(`if [ "$3" = cat-file ]; then echo simulated-reader-failure >&2; exit 7; fi\nexec "${realGit}" "$@"`);
    const oldPath = process.env.PATH, oldError = console.error, diagnostics = [];
    let failedRead;
    try {
      process.env.PATH = `${bin}:${oldPath}`;
      console.error = (...args) => diagnostics.push(args.join(" "));
      failedRead = citationsOf(files, checkout);
    } finally { process.env.PATH = oldPath; console.error = oldError; }
    if (failedRead !== null || !diagnostics.join("\n").includes("simulated-reader-failure")) problems.push(`cat-file: ${JSON.stringify(failedRead)} ${diagnostics.join(" ")}`);
    for (const [label, body] of [["missing", 'while IFS= read -r line; do printf "%s missing\\n" "$line"; done'], ["truncated", 'printf "abc blob 100\\nshort"']]) {
      writeShim(`if [ "$3" = cat-file ]; then ${body}; exit 0; fi\nexec "${realGit}" "$@"`);
      const messages = [];
      let result;
      try {
        process.env.PATH = `${bin}:${oldPath}`;
        console.error = (...args) => messages.push(args.join(" "));
        result = citationsOf(files, checkout);
      } finally { process.env.PATH = oldPath; console.error = oldError; }
      if (result !== null || !messages.length) problems.push(`cat-file ${label}: ${JSON.stringify(result)} ${messages.join(" ")}`);
    }
    writeShim(`if [ "$3" = ls-tree ]; then echo simulated-tree-diagnostic >&2; exit 7; fi\nexec "${realGit}" "$@"`);
    const failedTree = call("ground", target, { PATH: `${bin}:${process.env.PATH}` });
    if (failedTree.status !== 0 || !/ls-tree/i.test(failedTree.stderr) || !/simulated-tree-diagnostic/.test(failedTree.stderr) || "citations" in saved(target)) problems.push(`ls-tree: ${failedTree.stderr}`);
    writeShim(`if [ "$3" = ls-tree ]; then kill -TERM $$; fi\nexec "${realGit}" "$@"`);
    const signalled = call("ground", target, { PATH: `${bin}:${process.env.PATH}` });
    if (signalled.status !== 0 || !/ls-tree/i.test(signalled.stderr) || !/SIGTERM/.test(signalled.stderr) || "citations" in saved(target)) problems.push(`signal: ${signalled.stderr}`);
    writeShim(`if [ "$3" = ls-tree ]; then /bin/rm "$0"; fi\nexec "${realGit}" "$@"`);
    const failedSpawn = call("ground", target, { PATH: bin });
    if (failedSpawn.status !== 0 || !/grep/i.test(failedSpawn.stderr) || !/ENOENT/.test(failedSpawn.stderr) || "citations" in saved(target)) problems.push(`spawn: ${failedSpawn.stderr}`);
    const old = saved(target); delete old.citations; fs.writeFileSync(path.join(target.out, "ground.json"), JSON.stringify(old));
    if (!/citation search.*not confirmed/i.test(call("check", target).stderr)) problems.push("legacy SHA without citations");
    old.sha = null; fs.writeFileSync(path.join(target.out, "ground.json"), JSON.stringify(old));
    if (/citation search.*not confirmed/i.test(call("check", target).stderr)) problems.push("no-SHA ground");
    return !problems.length || problems.join("\n");
  });

test("a recorded session confirms a step as a run does: a ran statement whose source is the session's record passes, the printout gives what ran, at which revision, by whom and where, and a session at an earlier revision is a run on other code",
  "on a skill's text a test of behaviour is a session: the table of which session ran on which text reached no field, and the page called a run a test (design-v1 C2)",
  () => {
    const session = (revision) => render((r) => { Object.assign(r, structuredClone(THEMED));
      r.coverageStructured.push({ kind: "ran", text: "A session followed the route on the skill's text.", revision, by: "a session of the owner", where: "research/real-use/result-2.md",
        sources: [{ at: "research/real-use/result-2.md:14", quote: "the session waited for the word" }] });
      r.routes[0].steps[1].confirmedBy = [{ ref: "/coverageStructured/2" }, { at: "research/real-use/result-2.md:14", quote: "the session waited for the word" }]; });
    const here = session("HEAD");
    if (here.status !== 0 || /confirmedBy/.test(here.stderr)) return `at the head: ${here.status} ${here.stderr}`;
    const want = ["(Confirmed by a run: coverageStructured 3; research/real-use/result-2.md:14 “the session waited for the word”)",
      "- Ran: A session followed the route on the skill's text. @ HEAD; by a session of the owner; in research/real-use/result-2.md"];
    if (want.some((w) => !here.stdout.includes(w))) return `printout: ${here.stdout.slice(here.stdout.indexOf("## How it works"), here.stdout.indexOf("## Verdict"))}`;
    const earlier = session("8a98edf");
    return earlier.status === 0 && earlier.stderr.includes("route 1 step 2: confirmedBy cites a run at 8a98edf, not the reviewed head HEAD: the page shows it as a run on other code")
      && earlier.stdout.includes("(Run on other code: coverageStructured 3;") || `earlier: ${earlier.status} ${earlier.stderr}`;
  });

test("carry keeps who acts at a step of a route it carries",
  "a carried route that lost its actors would fall out of its lanes and the matrix on the next revision (design-v1 C1)",
  () => {
    const before = RATE(2), prev = { ...twoUnits(before, [{ path: "src/b.js", added: "1", unit: "rate", does: "The rate.", serves: [1], verdict: "keep" },
      { path: "src/a.js", added: "1-2", unit: "total", does: "The total.", serves: [1], verdict: "keep" }]),
      routes: [{ title: "A total", requirements: [1], steps: [{ block: 1, actor: "user", role: "Gives the rate." }, { block: 2, actor: "totals agent", role: "Totals it.", via: "the import" }] }] };
    const c = continuation("actor-carry", prev, before, before), steps = c.record.routes?.[0]?.steps ?? [];
    return steps.map((s) => s.actor).join() === "user,totals agent" || JSON.stringify(c.record.routes);
  });

test("the printout lists the places outside the diff that cite its lines and that the record does not follow, by citing file, and marks one past a file's end",
  "the checking agents read the printout: a citation list only on the page would be a finding they cannot check (design-v1 C3)",
  () => {
    const { dir } = cited((r) => { r.ideas[0].at = "docs/ledger.md:3"; });
    const done = report("render", path.join(dir, "review.json"));
    if (done.status !== 0) return done.stderr;
    const want = ["Places outside the diff that cite its lines and that nothing in the record follows: 2 of 3:", "- `src/use.js` (1): 7 → `test/archive.test.js:12` (past the end of its file)",
      "- `notes/old/log.md` (1): 2 → `test/outputs.test.js:3`"];
    const part = done.stdout.slice(done.stdout.indexOf("Places outside the diff"), done.stdout.indexOf("## Verdict")), missing = want.filter((w) => !part.includes(w));
    return !missing.length && !part.includes("docs/ledger.md") || `missing ${JSON.stringify(missing)} in:\n${part}`;
  });

test("ground reads every quote at its place in the repository — check then refuses one that is not there — and lists the entry points the changed production code makes and its callers, warning of those no route names",
  "the first real review's reviewer wrote its own script to check its quotes, and a hand-made list of triggers missed six of 22 that were in the code (PR 119)",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "ground-")), repoDir = path.join(dir, "repo"), out = path.join(dir, "out");
    fs.mkdirSync(path.join(repoDir, "src"), { recursive: true }); fs.mkdirSync(out);
    const git = (...a) => spawnSync("git", ["-C", repoDir, "-c", "user.email=t@example.com", "-c", "user.name=t", ...a], { encoding: "utf8" });
    git("init", "-q");
    fs.writeFileSync(path.join(repoDir, "src/a.js"), "export const x = 1;\n");
    fs.writeFileSync(path.join(repoDir, "src/use.js"), "import { total } from './a.js';\nexport const y = () => total(2);\n");
    fs.writeFileSync(path.join(repoDir, "src/a.test.js"), "total(3);\n");
    fs.writeFileSync(path.join(repoDir, "README.md"), "Call total(n).\n");
    git("add", "-A"); git("commit", "-qm", "base");
    fs.writeFileSync(path.join(repoDir, "src/a.js"), 'export const x = 1;\nexport function total(n) {\n  switch (n) {\n    case "two": return 2;\n  }\n  document.addEventListener("keydown", () => {});\n}\n');
    git("add", "-A"); git("commit", "-qm", "head");
    const diffText = git("diff", "--no-color", "--no-ext-diff", "-U3", "HEAD~1..HEAD", "--").stdout;
    fs.writeFileSync(path.join(out, "source.diff"), diffText);
    const routed = { ...twoUnits(diffText, [{ path: "src/a.js", added: "2-7", does: "A total.", serves: [1], verdict: "keep" }]), units: [],
      routes: [{ title: "A total", requirements: [1], steps: [{ block: 1, role: "Totals." }, { at: "src/use.js:2", quote: "export const y = () => total(2);", role: "Uses it.", via: "the import, src/use.js:1" }] }] };
    const write = (r) => fs.writeFileSync(path.join(out, "review.json"), JSON.stringify(r));
    write(routed);
    const g = report("ground", path.join(out, "review.json"), repoDir), saved = JSON.parse(fs.readFileSync(path.join(out, "ground.json"), "utf8"));
    const kinds = saved.candidates.map((c) => `${c.kind} ${c.name} ${c.at}`).sort();
    const want = ["call total src/use.js:2", "case two src/a.js:4", "function total src/a.js:2", "listener keydown src/a.js:6"];
    if (g.status !== 0 || JSON.stringify(kinds) !== JSON.stringify(want) || !/4 places found in the changed code, 0 on no route; 0 of 2 route steps in production code it did not find; 0 places outside the diff cite its lines, 0 past the end of a file, 0 followed by nothing in the record; 1 quotes read/.test(g.stdout)) return JSON.stringify({ status: g.status, out: g.stdout, err: g.stderr, kinds });
    // without a route, check names what the script found; a quote not at its place is refused, saying what is there
    write({ ...routed, routes: [] });
    const bare = report("check", path.join(out, "review.json"), repoDir);
    if (bare.status !== 0 || !/4 of 4 places the script found in the changed code are on no route \(function total at src\/a\.js:2; case two at src\/a\.js:4/.test(bare.stderr)) return `no route: ${bare.stderr}`;
    write({ ...routed, routes: [{ ...routed.routes[0], steps: [routed.routes[0].steps[0], { ...routed.routes[0].steps[1], quote: "total(9)" }] }] });
    const wrong = report("check", path.join(out, "review.json"), repoDir);
    return wrong.status === 1 && wrong.stderr.includes("routes 1 steps 2: «total(9)» is not at src/use.js:2, which reads «export const y = () => total(2);»") || wrong.stderr;
  });

test("ground checks quoted string contents and the named line, and a supplied checkout is the only repository check reads",
  "a changed string or a quote on the next nonblank line passed, and a ground file could select an unrelated local directory",
  () => {
    const out = fs.mkdtempSync(path.join(run, "ground-trust-")), outside = path.join(out, "unrelated"), recordDir = path.join(out, "record");
    fs.mkdirSync(outside); fs.mkdirSync(recordDir);
    fs.writeFileSync(path.join(outside, "sample.js"), '\n\nassert.equal(code, "A B");\n');
    const quoted = (at, quote) => checkQuotes({ source: { at, quote } }, { roots: [{ root: outside }] });
    if (quoted("sample.js:3", 'assert.equal(code, "AB");').mismatches.length !== 1) return "changed string value passed";
    if (quoted("sample.js:1", 'assert.equal(code, "A B");').mismatches.length !== 1) return "empty line passed";
    if (quoted("sample.js:3", 'assert.equal( code, "A B" );').checked !== 1) return "formatting around the string did not match";
    const r = structuredClone(REVIEW);
    r.screens = [];
    r.requirements[0].sources = [{ at: "sample.js:3", quote: "not present" }];
    fs.copyFileSync(patch, path.join(recordDir, "source.diff"));
    fs.writeFileSync(path.join(recordDir, "review.json"), JSON.stringify(r));
    fs.writeFileSync(path.join(recordDir, "ground.json"), JSON.stringify({ diff_sha256: r.diff.sha256, repo: outside, sha: null, candidates: [] }));
    const file = path.join(recordDir, "review.json"), untrusted = report("check", file), trusted = report("check", file, outside);
    return untrusted.status === 0 && /not supplied as a trusted repository/.test(untrusted.stderr)
      && !untrusted.stderr.includes('assert.equal(code, "A B")') && trusted.status === 1 && trusted.stderr.includes('assert.equal(code, "A B")')
      || JSON.stringify({ untrusted: untrusted.stderr, trusted: trusted.stderr });
  });

test("ground refuses a deleted file that still exists and finds two renamed calls on one line",
  "a deletion has no additions to check, and the alias search stopped at the first match on a line",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "ground-alias-"));
    const git = (...a) => spawnSync("git", ["-C", dir, "-c", "user.email=t@example.com", "-c", "user.name=t", ...a], { encoding: "utf8" });
    git("init", "-q");
    fs.writeFileSync(path.join(dir, "lib.js"), "export function first() { return 1; }\nexport function second() { return 1; }\n");
    fs.writeFileSync(path.join(dir, "caller.js"), "import { first as a, second as b } from './lib.js';\na(); b();\n");
    fs.writeFileSync(path.join(dir, "gone.js"), "gone\n");
    git("add", "-A"); git("commit", "-qm", "base");
    fs.writeFileSync(path.join(dir, "lib.js"), "export function first() { return 2; }\nexport function second() { return 2; }\n");
    git("add", "-A"); git("commit", "-qm", "changed");
    const changed = parseDiff(git("diff", "HEAD~1", "HEAD").stdout), calls = candidatesOf(changed, checkoutOf(dir)).filter((c) => c.kind === "call").map((c) => c.name).sort();
    fs.rmSync(path.join(dir, "gone.js")); git("add", "-A"); git("commit", "-qm", "deleted");
    const deleted = parseDiff(git("diff", "HEAD~1", "HEAD").stdout);
    git("checkout", "-q", "HEAD~1");
    const drift = driftOf(deleted, checkoutOf(dir));
    return JSON.stringify(calls) === JSON.stringify(["first", "second"]) && /deleted by the diff but exists/.test(drift ?? "")
      || JSON.stringify({ calls, drift });
  });

test("ground reads at the reviewed commit and refuses a checkout that is not there; a quote passes where it stands beside the record or in the code, never outside them; a removed line without (base) is named, not refused; a change to a function's body lists the function and the calls that reach it, a caller only by its place, and tests, prose and namesakes are no entry points",
  "the critic of ground: a later checkout made check refuse a valid record, the repository's own task.md shadowed the one beside the record, a path could read /etc/passwd, and a change inside a function found nothing (PR 119)",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "ground2-")), repoDir = path.join(dir, "repo"), out = path.join(dir, "out");
    fs.mkdirSync(path.join(repoDir, "src"), { recursive: true }); fs.mkdirSync(path.join(repoDir, "tests"), { recursive: true }); fs.mkdirSync(out);
    const git = (...a) => spawnSync("git", ["-C", repoDir, "-c", "user.email=t@example.com", "-c", "user.name=t", ...a], { encoding: "utf8" });
    git("init", "-q");
    const body = (n) => `export function total(n) {\n  const k = ${n};\n  return n * k;\n}\nexport const old = 1;\n`;
    fs.writeFileSync(path.join(repoDir, "src/a.js"), body(2));
    fs.writeFileSync(path.join(repoDir, "src/use.js"), "import { total } from './a.js';\nexport const y = () => total(2);\n");
    fs.writeFileSync(path.join(repoDir, "tests/test_a.py"), "def test_total():\n    total(1)\n");
    // no callers: a module with a total of its own, a total in a message, one that does not import it
    fs.writeFileSync(path.join(repoDir, "src/own.js"), "const total = (x) => x;\nexport const w = () => total(1);\n");
    fs.writeFileSync(path.join(repoDir, "src/say.js"), "import { total } from './a.js';\nexport const s = () => { throw new Error(`cannot total (${total})`); };\n// total(n) is the sum\n");
    fs.writeFileSync(path.join(repoDir, "src/free.js"), "export const z = () => total(4);\n");
    fs.writeFileSync(path.join(repoDir, "task.md"), "The repository's own notes.\n");
    git("add", "-A"); git("commit", "-qm", "base");
    fs.writeFileSync(path.join(repoDir, "src/a.js"), body(3).replace("export const old = 1;\n", ""));
    fs.writeFileSync(path.join(repoDir, "tests/test_a.py"), "def test_total():\n    total(3)\n");
    git("add", "-A"); git("commit", "-qm", "head");
    const diffText = git("diff", "--no-color", "--no-ext-diff", "-U3", "HEAD~1..HEAD", "--").stdout;
    fs.writeFileSync(path.join(out, "source.diff"), diffText);
    fs.writeFileSync(path.join(out, "task.md"), "# Task\nMake the rate three.\n");
    const record = { ...twoUnits(diffText, [{ path: "src/a.js", added: "2", removed: "2, 5", does: "The rate.", serves: [1], verdict: "keep" },
      { path: "tests/test_a.py", added: "2", removed: "2", does: "Its test.", serves: [1], verdict: "keep" }]), units: [],
      requirements: [{ id: 1, text: "A total uses the rate.", source: "task", sources: [{ at: "task.md:2", quote: "Make the rate three." },
        { at: "src/a.js:5", quote: "export const old = 1;" }, { at: "../../../../../etc/passwd:1", quote: "root" }] }],
      routes: [{ title: "A total, as the total call makes it", requirements: [1], steps: [{ block: 1, role: "The rate." }, { block: 1, role: "Its total.", via: "the rate it reads, src/a.js:3" }] }] };
    fs.writeFileSync(path.join(out, "review.json"), JSON.stringify(record));
    const file = path.join(out, "review.json");
    // not at the reviewed commit: refused before anything is saved
    git("checkout", "-q", "HEAD~1");
    const early = report("ground", file, repoDir);
    git("checkout", "-q", "-");
    if (early.status !== 1 || !/is not the reviewed state: src\/a\.js:2 reads «const k = 2;», and the diff adds «const k = 3;» there/.test(early.stderr) || fs.existsSync(path.join(out, "ground.json"))) return `drift: ${early.stderr}`;
    const g = report("ground", file, repoDir), saved = JSON.parse(fs.readFileSync(path.join(out, "ground.json"), "utf8"));
    const found = saved.candidates.map((c) => `${c.kind} ${c.name} ${c.at}`).sort();
    if (g.status !== 0 || JSON.stringify(found) !== JSON.stringify(["call total src/use.js:2", "function total src/a.js:1"])) return JSON.stringify({ status: g.status, err: g.stderr, found });
    // the caller is followed by its place only, not by the word in the title; the removed line and the outside path are named
    if (!/1 of 2 places the script found in the changed code are on no route \(call total at src\/use\.js:2\)/.test(g.stderr) || !/src\/a\.js:5 quotes a line the diff removes: mark the place \(base\)/.test(g.stderr)
      || !/etc\/passwd:1 is no file in the checkout or beside the record/.test(g.stderr) || /root:x:/.test(g.stdout + g.stderr)) return `warnings: ${g.stderr}`;
    // a later checkout changes nothing: the quotes are read at the saved commit
    git("checkout", "-q", "HEAD~1");
    const later = report("check", file, repoDir);
    git("checkout", "-q", "-");
    if (later.status !== 0) return `after a checkout: ${later.stderr}`;
    // without the trusted checkout one warning says the code was not read, not one for every place in it
    const bare = report("check", file);
    return bare.status === 0 && (bare.stderr.match(/not supplied as a trusted repository/g) ?? []).length === 1 && !/is no file in the checkout/.test(bare.stderr) || `no repository: ${bare.stderr}`;
  });

test("ground's reading holds at the edges: a CRLF file is the reviewed state, a JSON quote must begin on its line, a removed line in a deleted file is a base line, a directory is no file; a call is found across a multi-line import, through a namespace, after an apostrophe and inside a template, and not in a trailing comment, in a copy of the module elsewhere, or for a change in an object literal",
  "the verifier of ground: CRLF files made ground refuse every checkout, an escaped JSON line let the next line's quote pass, and the import test kept or dropped callers by the look of a line (PR 119)",
  () => {
    const base = fs.mkdtempSync(path.join(run, "ground3-")), faults = [];
    const repo = (name, before, after) => {
      const d = path.join(base, name), git = (...a) => spawnSync("git", ["-C", d, "-c", "user.email=t@example.com", "-c", "user.name=t", ...a], { encoding: "utf8" });
      const put = (files) => { for (const [f, t] of Object.entries(files)) { const p = path.join(d, f); fs.mkdirSync(path.dirname(p), { recursive: true }); if (t === null) fs.rmSync(p); else fs.writeFileSync(p, t); } };
      fs.mkdirSync(d); git("init", "-q"); put(before); git("add", "-A"); git("commit", "-qm", "b"); put(after); git("add", "-A"); git("commit", "-qm", "h");
      return { checkout: checkoutOf(d), files: parseDiff(git("diff", "--no-color", "--no-ext-diff", "--no-renames", "-U3", "HEAD~1..HEAD", "--").stdout) };
    };
    const quote = (r, at, q) => checkQuotes({ x: { at, quote: q } }, { roots: [{ root: r.checkout.root, sha: r.checkout.sha }], diffFiles: r.files });
    const crlf = repo("crlf", { "a.js": "export function f() {\r\n  return 1;\r\n}\r\n" }, { "a.js": "export function f() {\r\n  return 2;\r\n}\r\n" });
    if (driftOf(crlf.files, crlf.checkout)) faults.push(`crlf: ${driftOf(crlf.files, crlf.checkout)}`);
    const json = repo("json", { "p.json": "{\n}\n" }, { "p.json": '{\n  "a": "say \\"hi\\"",\n  "b": 1\n}\n' });
    if (quote(json, "p.json:2", '"a": "say "hi""').mismatches.length || !quote(json, "p.json:2", '"b": 1').mismatches.length) faults.push("json");
    const gone = repo("gone", { "old.js": "export const k = 1;\n", "b.js": "x\n" }, { "old.js": null, "b.js": "y\n" });
    if (quote(gone, "old.js:1", "export const k = 1;").base.length !== 1) faults.push("a removed line in a deleted file");
    const a = "export function total(n) {\n  return n;\n}\n", a2 = "export function total(n) {\n  return n * 2;\n}\n";
    const callers = {
      "src/multi.js": "import {\n  total,\n} from './a.js';\nexport const m = () => total(1);\n",
      "src/ns.js": "import * as a from './a.js';\nexport const n = () => a.total(1);\n",
      "src/apos.js": "import { total } from './a.js';\nconst s = \"it's\"; export const p = () => total(1);\n",
      "src/tpl.js": "import { total } from './a.js';\nexport const t = (n) => `v ${total(n)}`;\n",
      "src/cmt.js": "import './a.js';\nexport const c = () => 1; // total(2) is the sum\n",
      "copy/a.js": a, "copy/use.js": "import { total } from './a.js';\nexport const u = () => total(3);\n",
      "src/cfg.js": "function helper() {}\nexport const cfg = {\n  k: 1,\n};\n",
    };
    const calls = repo("calls", { "src/a.js": a, ...callers }, { "src/a.js": a2, "src/cfg.js": callers["src/cfg.js"].replace("k: 1", "k: 2") });
    const found = candidatesOf(calls.files, calls.checkout).map((c) => `${c.kind} ${c.name} ${c.at}`).sort();
    const want = ["call total src/apos.js:2", "call total src/multi.js:4", "call total src/ns.js:2", "call total src/tpl.js:2", "function total src/a.js:1"];
    if (JSON.stringify(found) !== JSON.stringify(want)) faults.push(`calls: ${JSON.stringify(found)}`);
    // git shows a directory as a listing of its files: that is no file to quote
    if (quote(calls, "src:3", "a.js").checked) faults.push("a directory read as a file");
    return !faults.length || faults.join("; ");
  });

test("ground shows the disagreement both ways: a route's step in production code the script found no entry point for is listed, as no fault, in the printout and its counts; a step in a function it found, or in the function a found call is in, is seen",
  "Fable's research: static call graphs of JavaScript find 76-88% of calls, so the script's list is never complete and the useful signal is where it and the routes disagree, in both directions (PR 119)",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "ground4-")), repoDir = path.join(dir, "repo"), out = path.join(dir, "out");
    const put = (files) => { for (const [f, t] of Object.entries(files)) { const p = path.join(repoDir, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t); } };
    const git = (...a) => spawnSync("git", ["-C", repoDir, "-c", "user.email=t@example.com", "-c", "user.name=t", ...a], { encoding: "utf8" });
    fs.mkdirSync(repoDir, { recursive: true }); fs.mkdirSync(out); git("init", "-q");
    const total = (k) => `export default function total(n) {\n  return n * ${k};\n}\n`, rate = (k) => `export function rate(v) {\n  return v + ${k};\n}\n`;
    put({ "src/a.js": total(2), "src/b.js": rate(1),
      "src/as.js": "import { rate } from './b.js';\nexport function use() {\n  const v = 1;\n  return rate(v);\n}\n",
      "src/free.js": "export const z = 1;\n" });
    git("add", "-A"); git("commit", "-qm", "base");
    put({ "src/a.js": total(3), "src/b.js": rate(2) });
    git("add", "-A"); git("commit", "-qm", "head");
    const diffText = git("diff", "--no-color", "--no-ext-diff", "-U3", "HEAD~1..HEAD", "--").stdout;
    fs.writeFileSync(path.join(out, "source.diff"), diffText);
    const record = { ...twoUnits(diffText, [{ path: "src/a.js", added: "2", removed: "2", does: "The total.", serves: [1], verdict: "keep" },
      { path: "src/b.js", added: "2", removed: "2", does: "The rate.", serves: [1], verdict: "keep" }]), units: [],
      routes: [{ title: "A total, through its rate", requirements: [1], steps: [{ block: 1, role: "Multiplies." },
        { at: "src/as.js:3", quote: "const v = 1;", role: "Takes the value.", via: "its own constant, src/as.js:3" },
        { at: "src/free.js:1", quote: "export const z = 1;", role: "Holds a value the script cannot tie in.", via: "a name read at run time, src/free.js:1" }] }] };
    fs.writeFileSync(path.join(out, "review.json"), JSON.stringify(record));
    const g = report("ground", path.join(out, "review.json"), repoDir), saved = JSON.parse(fs.readFileSync(path.join(out, "ground.json"), "utf8"));
    const found = saved.candidates.map((c) => `${c.kind} ${c.name} ${c.at}`).sort();
    const want = ["call rate src/as.js:4", "function rate src/b.js:1", "function total src/a.js:1"];
    if (g.status !== 0 || JSON.stringify(found) !== JSON.stringify(want)) return JSON.stringify({ status: g.status, err: g.stderr, found });
    // three steps in production code; the block is in total, as.js:3 is in use(), where rate is called; free.js is seen by nothing
    if (!/1 of 3 route steps in production code it did not find/.test(g.stdout)) return `counts: ${g.stdout}`;
    const printed = report("render", path.join(out, "review.json"));
    return printed.status === 0 && /On a route, not found by script: 1 of 3 steps:\n- A total, through its rate, 3\. `src\/free\.js:1`: Holds a value/.test(printed.stdout) && !/On a route, not found[^#]*src\/as\.js/.test(printed.stdout)
      || `printout: ${printed.stderr} ${printed.stdout.slice(printed.stdout.indexOf("On a route"), printed.stdout.indexOf("On a route") + 400)}`;
  });

test("a call through a name the importing file gives the changed function — its default import, or `{ f as g }` — is a caller; the same name imported from another module is not",
  "a call through a renamed import was the known gap the verifier of ground left: the call regex looked for the function's own name only (PR 119)",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "ground5-")), put = (files) => { for (const [f, t] of Object.entries(files)) { const p = path.join(dir, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t); } };
    const git = (...a) => spawnSync("git", ["-C", dir, "-c", "user.email=t@example.com", "-c", "user.name=t", ...a], { encoding: "utf8" });
    git("init", "-q");
    const total = (k) => `export default function total(n) {\n  return n * ${k};\n}\n`, rate = (k) => `export function rate(v) {\n  return v + ${k};\n}\n`;
    put({ "src/a.js": total(2), "src/b.js": rate(1),
      "src/alias.js": "import tot from './a.js';\nexport const x = () => tot(1);\n",
      "src/as.js": "import {\n  rate as r,\n} from './b.js';\nexport const w = () => r(2);\n",
      "src/c.js": "export default function other() {}\n", "src/elsewhere.js": "import tot from './c.js';\nexport const y = () => tot(2);\n" });
    git("add", "-A"); git("commit", "-qm", "base");
    put({ "src/a.js": total(3), "src/b.js": rate(2) });
    git("add", "-A"); git("commit", "-qm", "head");
    const files = parseDiff(git("diff", "--no-color", "--no-ext-diff", "--no-renames", "-U3", "HEAD~1..HEAD", "--").stdout);
    const found = candidatesOf(files, checkoutOf(dir)).filter((c) => c.kind === "call").map((c) => `${c.name} ${c.at}`).sort();
    return JSON.stringify(found) === JSON.stringify(["rate src/as.js:4", "total src/alias.js:2"]) || JSON.stringify(found);
  });

test("ground lists the change's entry points, not its plumbing: a new file is entered by what it exports, a change in a nested helper by the outermost function, a call on a line the diff adds is part of the change, and a member call is the function's only through the module's own name",
  "on a new 270-line module the script listed 23 functions and 49 calls, most of them between its own helpers, the reviewer wrote five routes to cover them, and `seen.add(` of a Set counted as a call of the module's helper `add` (the second real trial, PR 119)",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "ground6-")), put = (files) => { for (const [f, t] of Object.entries(files)) { const p = path.join(dir, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t); } };
    const git = (...a) => spawnSync("git", ["-C", dir, "-c", "user.email=t@example.com", "-c", "user.name=t", ...a], { encoding: "utf8" });
    git("init", "-q");
    const old = (k) => `export function run(x) {\n  const inner = (y) => {\n    return y + ${k};\n  };\n  return inner(x);\n}\n`;
    put({ "src/old.js": old(1), "src/user.js": "import { run } from './old.js';\nimport { build } from './fresh.js';\nconst seen = new Set();\nexport const u = () => { seen.add(1); return build([run(2)]); };\n",
      "src/fresh.js": "export const placeholder = 0;\n" });
    git("add", "-A"); git("commit", "-qm", "base");
    fs.rmSync(path.join(dir, "src/fresh.js"));
    git("add", "-A"); git("commit", "-qm", "no fresh");
    put({ "src/old.js": old(2), "src/fresh.js": "function add(rows, x) {\n  rows.push(x);\n}\nexport function build(rows) {\n  add(rows, 1);\n  return rows;\n}\n" });
    git("add", "-A"); git("commit", "-qm", "head");
    const files = parseDiff(git("diff", "--no-color", "--no-ext-diff", "--no-renames", "-U3", "HEAD~1..HEAD", "--").stdout);
    const all = candidatesOf(files, checkoutOf(dir)), entries = entriesOf(all).map((c) => `${c.kind} ${c.name} ${c.at}`).sort();
    const inner = all.filter((c) => c.kind === "inner").map((c) => `${c.name} ${c.at}`);
    return JSON.stringify(entries) === JSON.stringify(["call build src/user.js:4", "call run src/user.js:4", "function build src/fresh.js:4", "function run src/old.js:1"])
      && JSON.stringify(inner) === JSON.stringify(["add src/fresh.js:1"]) || JSON.stringify({ entries, inner });
  });

test("a quote may begin inside a string or after an apostrophe in prose and still stand at its place, while the spaces inside a string are the file's: a quote that closes them up is refused",
  "keeping the spaces inside strings counted quote marks from the quote's own start, so «the reviewer's job» in prose and «quick brown fox» inside a string were refused at their own lines (PR 119)",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "ground7-")), git = (...a) => spawnSync("git", ["-C", dir, "-c", "user.email=t@example.com", "-c", "user.name=t", ...a], { encoding: "utf8" });
    git("init", "-q");
    fs.writeFileSync(path.join(dir, "task.md"), "It's the reviewer's job to read it.\n");
    fs.writeFileSync(path.join(dir, "a.js"), 'const msg = "the quick brown fox";\nfoo("a b", c);\n');
    git("add", "-A"); git("commit", "-qm", "head");
    const checkout = checkoutOf(dir), stands = (at, quote) => !checkQuotes({ x: { at, quote } }, { roots: [{ root: checkout.root, sha: checkout.sha }], diffFiles: [] }).mismatches.length;
    const faults = [["task.md:1", "the reviewer's job", true], ["task.md:1", "It's the reviewer's job", true], ["a.js:1", "quick brown fox", true],
      ["a.js:2", 'b", c);', true], ["a.js:1", "quickbrownfox", false], ["a.js:2", 'foo("ab", c);', false], ["a.js:1", "foo(", false]]
      .filter(([at, quote, want]) => stands(at, quote) !== want).map(([at, quote, want]) => `${at} «${quote}» ${want ? "refused" : "accepted"}`);
    return !faults.length || faults.join("; ");
  });

test("check validates without rendering or changing the canonical record; delayed rendering keeps it unchanged",
  "the review must exist before a request for HTML, and rendering must not reconstruct its analysis",
  () => {
    render(); fs.rmSync(html);
    const before = fs.readFileSync(data);
    const checked = report("check", data);
    if (checked.status !== 0 || fs.existsSync(html) || !before.equals(fs.readFileSync(data))) return `check mutated artifacts: ${checked.stderr}`;
    const drawn = report("render", data), first = fs.readFileSync(html);
    const again = report("render", data);
    if (drawn.status || again.status || !before.equals(fs.readFileSync(data)) || !first.equals(fs.readFileSync(html))) return "delayed rendering is not byte-stable";
    const bad = JSON.parse(before); bad.blocks.pop(); fs.writeFileSync(data, JSON.stringify(bad)); fs.rmSync(html);
    const rejected = report("check", data);
    return rejected.status === 1 && rejected.stderr.includes("no block covers") && !fs.existsSync(html) || "check accepted an incomplete map";
  });

test("English and Russian hold the same words, every word the page and the printout ask for is in both, and none is left over",
  "a word one catalog lacks reaches that language's reader as its key; a word nobody asks for is dead text that drifts from the page",
  () => {
    for (const [lang, catalog] of Object.entries(CATALOGS)) {
      if (Object.keys(catalog).sort().join() !== Object.keys(LABELS).sort().join()) return `${lang}: incomplete catalog`;
      for (const [key, value] of Object.entries(catalog))
        if (!value.trim() || ["{n}", "{m}"].some((slot) => LABELS[key].includes(slot) !== value.includes(slot))) return `${lang}: invalid ${key}`;
    }
    // The keys the scripts name outright, on every path: t("…") in the check and the page's title, every key the
    // printout names (it also hands keys to t through a variable), L("…") in the page's runtime and the "p." keys it
    // holds in a variable; a count, P("…"), in every plural form either language has.
    const read = (name) => fs.readFileSync(path.join(SKILL, "scripts", name), "utf8");
    const plurals = [...new Set(["en", "ru"].flatMap((language) => new Intl.PluralRules(language).resolvedOptions().pluralCategories))];
    const scripts = ["review.mjs", "sources.mjs", "page.mjs", "page/document.mjs"].map(read).join("\n"), printout = read("report.mjs"), runtime = read("page/runtime.js");
    const counts = [...new Set([...runtime.matchAll(/"(p\.[\w.-]+)"/g), ...scripts.matchAll(/\bt\.count\("([^"]+)"/g)].map((m) => m[1])
      .filter((key) => !Object.hasOwn(LABELS, key) && Object.hasOwn(LABELS, `${key}.other`)))];
    const named = [...scripts.matchAll(/\bt\("([^"]+)"\s*[,)]/g), ...runtime.matchAll(/\bL\("([^"]+)"/g), ...runtime.matchAll(/"(p\.[\w.-]+)"/g)]
      .map((m) => m[1]).filter((key) => !key.endsWith(".") && !counts.includes(key))
      .concat([...printout.matchAll(/"([\w.-]+)(?=")/g)].map((m) => m[1]).filter((key) => Object.hasOwn(LABELS, key)));
    if (!counts.length) return "the runtime names no count";
    // The keys a template builds, over the list that owns the values it can take: a record need not use them all.
    const families = [["verdict.", [...VERDICTS, ...UNIT_VERDICTS]], ["direction.", DIRECTIONS], ["evidence.", EVIDENCE],
      ["source.", SOURCES], ["challenger.", CHALLENGERS], ["outcome.", OUTCOMES], ["question.kind.", QUESTION_KINDS],
      ["purpose.", PURPOSES], ["purpose.rules.", PURPOSES], ["change.", MECHANISM_CHANGES], ["weight.", BLOCK_KINDS], ["weight.category.", BLOCK_KINDS],
      ["p.req.", REQUIREMENT_STATES], ["p.screen.", PROVENANCES], ["p.lane.", LANES], ["skill.fate.", SKILL_FATES],
      ["coverage.", COVERAGE_KINDS.map((kind) => kind.replace("_", "-"))], ["", SHOTS],
      ...["weight.added.", "weight.removed.", "weight.shared-count.", ...counts.map((key) => `${key}.`)].map((prefix) => [prefix, plurals])];
    const built = families.flatMap(([prefix, values]) => values.map((value) => prefix + value));
    // And the keys a full render reads through the catalogs, the printout's computed ones included.
    const hook = path.join(run, "asked-labels.mjs"), asked = path.join(run, "asked-labels.json");
    fs.writeFileSync(hook, `import fs from "node:fs";
import { CATALOGS } from ${JSON.stringify(pathToFileURL(path.join(SKILL, "scripts", "labels.mjs")).href)};
const asked = new Set();
for (const language of Object.keys(CATALOGS)) CATALOGS[language] = new Proxy(CATALOGS[language], { get: (words, key) => (typeof key === "string" && asked.add(key), words[key]) });
process.on("exit", () => fs.writeFileSync(${JSON.stringify(asked)}, JSON.stringify([...asked])));
`);
    const computed = [];
    for (const language of ["en", "ru"]) {
      const review = structuredClone(THEMED);
      review.language = language;
      review.blocks.forEach((b) => { b.kind = "code"; });
      review.mechanisms = [{ ...MECHANISM, name: "A", blocks: [1, 2] }, { ...MECHANISM, name: "B", blocks: [2] }, { ...MECHANISM, name: "Unknown" }];
      fs.writeFileSync(data, JSON.stringify(review)); fs.rmSync(asked, { force: true });
      const result = spawnSync(process.execPath, ["--import", pathToFileURL(hook).href, SCRIPT, "render", data], { cwd: repo, encoding: "utf8" });
      if (result.status !== 0) return `${language}: ${result.stderr}`;
      // The page hands its whole catalog over as JSON, and JSON.stringify asks every object for toJSON first.
      computed.push(...JSON.parse(fs.readFileSync(asked, "utf8")).filter((key) => !Object.hasOwn(LABELS, key) && key !== "toJSON"));
    }
    const asking = new Set([...named, ...built]);
    // A skill's review reads a key's `<key>.skill` variant wherever it asks for the key: labelsOf and the runtime's L.
    for (const key of [...asking]) if (Object.hasOwn(LABELS, `${key}.skill`)) asking.add(`${key}.skill`);
    const missing = [...new Set([...asking, ...computed])].filter((key) => !Object.hasOwn(LABELS, key) || !Object.hasOwn(CATALOGS.ru, key));
    if (missing.length) return `asked for, but not in both catalogs: ${missing.join(", ")}`;
    const unused = Object.keys(LABELS).filter((key) => !asking.has(key));
    return !unused.length || `in the catalogs, but nothing asks for them: ${unused.join(", ")}`;
  });

test("check accepts the language as one well-formed tag and refuses anything else",
  "the tag reaches the page's lang attribute and picks the catalog: a malformed one is markup or a language nobody reads",
  () => {
    const { diff, record } = hostileFixture(), files = parseDiff(diff);
    for (const language of [undefined, "en", "ru", "ru-RU", "de", "zh-Hant-TW"]) {
      const { errors } = check({ ...structuredClone(record), language }, files, ".");
      if (errors.length) return `${language} was refused: ${errors.join("; ")}`;
    }
    for (const language of ["bad_tag", "ru--RU", 'en"><img', "", " ", null, 5, ["en"]]) {
      const { errors } = check({ ...structuredClone(record), language }, files, ".");
      if (errors.join() !== `"language" is not a language tag: ${JSON.stringify(language)}`) return `${JSON.stringify(language)}: ${errors.join("; ") || "accepted"}`;
    }
    return true;
  });

test("language picks Russian for ru and ru-*, English for any other tag, and a record that carries labels is refused",
  "two catalogs remain, so every tag must reach one of them; words carried in the record would be a third catalog nobody keeps",
  () => {
    for (const [language, words] of [["ru-RU", CATALOGS.ru], ["de", LABELS]]) {
      const result = render((r) => { r.language = language; });
      if (result.status !== 0) return `${language}: ${result.stderr}`;
      const page = fs.readFileSync(html, "utf8");
      if (!page.includes(`<html lang="${language}">`)) return `${language}: the page does not carry the record's language`;
      if (JSON.stringify(dataOf(page).labels) !== JSON.stringify(words)) return `${language}: the page does not carry its catalog`;
      if (!result.stdout.includes(`## ${words.verdict}`)) return `${language}: the printout is not in its catalog's words`;
      if (words === LABELS && /\p{Script=Cyrillic}/u.test(page + result.stdout)) return `${language}: Russian reached an English report`;
    }
    const carried = render((r) => { r.labels = { findings: "Befunde" }; });
    return carried.status === 1 && carried.stderr.includes('"labels" is not a field of the record') || `a record carrying labels was not refused: ${carried.stderr}`;
  });

const MECHANISM = { name: "Normalization <rule>", change: "reused", units: ["readArchive"], purpose: "Consistent display.",
  basis: "Requirement 1; existing conversion.", benefit: "Readable codes.", cost: "No extra state; test the boundary.",
  decision: "Keep the conversion.", evidence: "judgment", findings: [1] };
test("mechanisms keep purpose, cost and decision in both renderings and resolve their references",
  "a mechanism can span units; its cost must not disappear behind a function count or unlinked verdict",
  () => {
    const result = render((r) => { r.mechanisms = [MECHANISM]; });
    if (result.status !== 0) return result.stderr;
    const carried = dataOf(fs.readFileSync(html, "utf8")).mechanisms[0];
    if (!result.stdout.includes("added: 0; reused: 1; changed: 0; removed: 0")) return "mechanism counts differ from the inventory";
    if (!["purpose", "basis", "benefit", "cost", "decision"].every((field) => carried[field] === MECHANISM[field] && result.stdout.includes(MECHANISM[field]))) return "mechanism evidence lost in presentation";
    for (const [patch, error] of [[{ units: ["absent"] }, "names unit absent"], [{ findings: [88] }, "names finding 88"],
      [{ change: "keep" }, "change is one of"], [{ cost: "" }, 'has no "cost"'], [{ evidence: "guessed" }, "evidence is one of"]]) {
      const bad = render((r) => { r.mechanisms = [{ ...MECHANISM, ...patch }]; });
      if (bad.status !== 1 || !bad.stderr.includes(error)) return `accepted malformed mechanism: ${JSON.stringify(patch)}`;
    }
    if (render((r) => { r.mechanisms = [{ ...MECHANISM, units: [], findings: undefined }]; }).status !== 0) return "a file-level mechanism without findings was refused";
    // What a change brings in says what was already there; what it only reuses need not.
    const brought = render((r) => { r.mechanisms = [{ ...MECHANISM, change: "added" }]; });
    if (brought.status !== 1 || !brought.stderr.includes('has no "instead"')) return "an added mechanism that does not say what was already available was accepted";
    const cited = render((r) => { r.mechanisms = [{ ...MECHANISM, change: "added", instead: "Read the existing contract; it provides no cache." }]; });
    if (cited.status !== 0) return "a source described without a particular filename syntax was refused";
    const answered = render((r) => { r.mechanisms = [{ ...MECHANISM, change: "added", instead: "The archive reader converts already: src/archive.js:12." }]; });
    if (answered.status !== 0 || !answered.stdout.includes("Already available: The archive reader converts already: src/archive.js:12.")) return "the answer to what was already available is not printed";
    if (render((r) => { r.mechanisms = [{ ...MECHANISM, units: undefined }]; }).status !== 0) return "omitted optional units were refused";
    if (render((r) => { r.mechanisms = {}; }).status !== 1) return "accepted a non-list inventory";
    return render((r) => { r.mechanisms = []; }).status === 0 && !dataOf(fs.readFileSync(html, "utf8")).mechanisms.length || "empty inventory is not supported";
  });

test("scenarios render and reference validation survives without a numerical design gate",
  "a structural tradeoff may improve readability with more edit locations, and a simple review may need no scenario",
  () => {
    const DESIGN = { id: 3, title: "A rule cannot change alone", direction: "design", evidence: "judgment", at: "src/invoices/archive.js:2",
      what: "The format and the conversion share one loop.", shown_by: "Scenario 1.", fix: "Name the conversion; scenario 1 stays in two places without it.", scenarios: [1] };
    const good = render((r) => { r.findings.push(DESIGN); });
    if (good.status !== 0) return good.stderr;
    const island = dataOf(fs.readFileSync(html, "utf8"));
    if (island.scenarios[0]?.change !== "Another <code> format is read." || island.findings.find((f) => f.id === "3")?.scenarios.join() !== "1") return "the scenario or the finding naming it is not carried";
    if (island.units[0].reason !== "One job, read whole at a glance." || !good.stdout.includes("Reason: One job, read whole at a glance.")) return "a kept unit's reason is lost in presentation";
    if (!good.stdout.includes("## Changes tried") || !good.stdout.includes("1. Another <code> format is read. (requirement 1)") || !good.stdout.includes("Target solution: edit: src/invoices/upper.js: upper. read: nothing.")) return `the printout lacks the scenario:\n${good.stdout}`;
    const refused = [
      [(r) => { r.findings.push({ ...DESIGN, scenarios: [9] }); }, "names scenario 9"],
      [(r) => { r.scenarios[0].now.edit = []; }, '"now.edit" lists no place'],
      [(r) => { delete r.units[0].reason; }, 'unit readArchive has no "reason"'],
    ];
    for (const [change, error] of refused) {
      const bad = render(change);
      if (bad.status !== 1 || !bad.stderr.includes(error)) return `not refused with "${error}": ${bad.stderr.slice(0, 300)}`;
    }
    const tradeoff = render((r) => {
      r.findings.push(DESIGN);
      r.scenarios[0].now = { edit: ["src/invoices/archive.js: readArchive"], read: ["src/invoices/archive.js: whole loop"] };
      r.scenarios[0].target = { edit: ["src/invoices/a.js: first", "src/invoices/b.js: second"], read: ["src/invoices/a.js: a short rule"] };
    });
    if (tradeoff.status !== 0) return `a tradeoff with more edits and less code to read was refused: ${tradeoff.stderr}`;
    const same = render((r) => { delete r.scenarios[0].target; delete r.scenarios[0].now.read; });
    if (same.status !== 0) return "a scenario whose target is the code as written was refused";
    if (!same.stdout.includes("Target solution: as now") || !same.stdout.includes("read: not specified") ||
      !fs.readFileSync(html, "utf8").includes("read: not specified")) return "omitted reading work was presented as an empty list";
    if (render((r) => { delete r.scenarios; }).status !== 0) return "a simple review with changed units was asked for scenarios";
    return render((r) => { delete r.scenarios; r.findings.push({ ...DESIGN, scenarios: undefined }); }).status === 0 || "a design finding without a scenario was refused";
  });

test("mechanism weights count nonblank +/- lines, separate shared blocks and retain unknowns",
  "shared wiring and test code must not inflate a mechanism's exclusive production weight",
  () => {
    const r = structuredClone(REVIEW);
    r.blocks[0].added = "2-4";
    ["code", "test", "other"].forEach((kind, i) => { r.blocks[i].kind = kind; });
    r.mechanisms = [{ ...MECHANISM, name: "A", blocks: [1, 2] }, { ...MECHANISM, name: "B", blocks: [1, 3] },
      { ...MECHANISM, name: "Unassessed" }, { ...MECHANISM, name: "Reused", blocks: [] }];
    const added = (n, blank = false) => ({ kind: "add", new: n, text: blank ? " " : "code" });
    const files = [{ path: r.blocks[0].path, hunks: [[added(2), added(3, true), { ...added(4), text: "// comment counts as nonblank" }, { kind: "del", old: 3, text: "old" }]] },
      { path: r.blocks[1].path, hunks: [Array.from({ length: 8 }, (_, i) => added(i + 1, i === 3))] },
      { path: r.blocks[2].path, hunks: [Array.from({ length: 13 }, (_, i) => added(i + 1))] }];
    const checked = check(r, files, run);
    if (checked.errors.length) return checked.errors.join("; ");
    // Structural validity is not semantic proof: the checker cannot know which lines serve a mechanism.
    const falselyAttributed = structuredClone(r); falselyAttributed.mechanisms[0].blocks = [3];
    if (check(falselyAttributed, files, run).errors.length) return "the checker claims to decide semantic ownership";
    const model = modelOf(r, files, checked.owner, run), [a, b, unknown, reused] = model.mechanisms;
    if (model.blocks[0].added.length !== 3 || model.blocks[0].size !== 4) return "existing block representation changed";
    if (a.weight.exclusive.code.added !== 0 || a.weight.exclusive.test.added !== 7 || b.weight.exclusive.other.added !== 13) return "exclusive/category counts differ";
    if (a.weight.shared.length !== 1 || a.weight.shared[0].added !== 2 || a.weight.shared[0].removed !== 1 || a.weight.shared[0].with.join() !== "B" || a.weight.sharedCounts.code.added !== 2) return "shared/blank/removed counts differ";
    if (unknown.weight !== null || reused.weight === null || reused.weight.exclusive.code.added !== 0) return "unknown and verified zero conflated";
    for (const ids of [[1, 1], [0], [99], ["1"], null]) {
      const bad = structuredClone(r); bad.mechanisms[0].blocks = ids;
      if (!check(bad, files, run).errors.length) return `accepted invalid references ${JSON.stringify(ids)}`;
    }
    const missing = structuredClone(r); delete missing.blocks[0].kind;
    if (!check(missing, files, run).errors.some(e => e.includes("explicit kind"))) return "unit inferred code kind";
    const invalid = structuredClone(r); invalid.blocks[2].kind = "guess";
    if (!check(invalid, files, run).errors.some(e => e.includes("kind is one of"))) return "invalid kind accepted";
    const empty = structuredClone(r); empty.mechanisms[3] = { ...MECHANISM, name: "Added", change: "added", instead: "source.js:1", blocks: [] };
    if (!check(empty, files, run).errors.some(e => e.includes("empty blocks"))) return "added mechanism accepted zero attribution";
    return true;
  });

test("weight overview leads with the full footprint, not exclusive lines or net change",
  "44 attributed lines must not be presented as 10, and +50/-12 must not become 38",
  () => {
    const counts = (added = 0, removed = 0) => ({ added, removed });
    const weight = { exclusive: { code: counts(10), test: counts(), other: counts() }, sharedCounts: { code: counts(34), test: counts(), other: counts() } };
    const ru = labelsOf({ language: "ru" }), en = labelsOf({ language: "en" });
    let rows = weightOverview(weight, ru, "ru");
    if (rows[0].text !== "добавлено 44 строки (34 общие)") return "shared subset missing or double-counted";
    weight.exclusive.code = counts(20, 8); weight.sharedCounts.code = counts(30, 4);
    if (weightOverview(weight, ru, "ru")[0].text !== "добавлено 50 строк (30 общих), удалено 12 строк (4 общие)") return "mixed delta conflated";
    weight.exclusive.code = counts(0, 30); weight.sharedCounts.code = counts();
    if (weightOverview(weight, ru, "ru")[0].text !== "удалено 30 строк") return "zero addition exposed";
    weight.exclusive.code = counts(); weight.sharedCounts.code = counts(34);
    if (weightOverview(weight, ru, "ru")[0].text !== "добавлено 34 строки (34 общие)") return "fully shared case misrepresented";
    weight.sharedCounts.code = counts();
    if (weightOverview(weight, ru, "ru").length || weightOverview(null, ru, "ru").length) return "empty overview invented counts";
    for (const [n, expected] of [[1,"добавлена 1 строка"],[2,"добавлено 2 строки"],[5,"добавлено 5 строк"],[21,"добавлена 21 строка"]]) {
      weight.exclusive.code = counts(n);
      if (weightOverview(weight, ru, "ru")[0].text !== expected) return `bad Russian count ${n}`;
    }
    weight.exclusive.code = counts(1);
    if (weightOverview(weight, en, "en")[0].text !== "1 line added") return "bad English singular";
    weight.exclusive.code = counts(2);
    if (weightOverview(weight, en, languageOf({ language: "ar" }))[0].text !== "2 lines added") return "a language without a catalog does not count by the English plural rules";
    weight.exclusive.code = counts(44);
    return weightOverview(weight, en, "en")[0].text === "44 lines added" || "bad English plural";
  });

test("weight is rendered in HTML and text without changing the review record",
  "a mechanism without line attribution and shared block evidence must be visible in both outputs",
  () => {
    const result = render(r => {
      r.blocks.forEach(b => { b.kind = "code"; });
      r.mechanisms = [{ ...MECHANISM, name: "A", blocks: [1] }, { ...MECHANISM, name: "B", blocks: [1] }, { ...MECHANISM, name: "Unknown" }];
    });
    if (result.status !== 0) return result.stderr;
    const island = dataOf(fs.readFileSync(html, "utf8")), raw = JSON.parse(fs.readFileSync(data, "utf8"));
    // A mechanism nobody weighed carries no weight; the printout, read back by the reviewer, leaves it out.
    if (island.mechanisms[2].weight || result.stdout.includes("Not assessed")) return "an unweighed mechanism carries a weight or is printed";
    // Weighed together, a block two mechanisms share counts once: the lines a decision on both would touch.
    const together = "Weighed mechanisms together, each block counted once (A, B): Code: 2 lines added, 1 line removed";
    if (!result.stdout.includes(together) || island.together?.names.join() !== "A,B" || !together.endsWith(island.together.rows.map((row) => `${row.kind}: ${row.text}`).join())) return `no combined weight:\n${result.stdout.split("## Mechanisms")[1]?.slice(0, 400)}`;
    return island.mechanisms[0].weight.shared.length === 1 && result.stdout.includes("Shared with")
      && result.stdout.includes("Touched in this change") && raw.mechanisms.every(m => m.weight === undefined) || "the shared block or the weight is missing, or derived totals persisted";
  });

test("a review that does not match the diff is refused, every fault is listed, and no page is written",
  "a page over a partly mapped change reads as a complete review",
  () => {
    const faults = [
      [(r) => { r.blocks[1].added = "1-7"; }, "test/archive.test.js: no block covers added 8"],
      [(r) => { r.blocks.push({ ...r.blocks[0], added: "2", removed: "" }); }, "src/invoices/archive.js +2 is in block 1 and in block 4"],
      [(r) => { r.blocks[1].findings = [9]; }, "block 2 names finding 9, which is not listed"],
      [(r) => { r.blocks[0].serves = [7]; }, "block 1 names requirement 7, which is not listed"],
      [(r) => { r.blocks[1].findings = []; }, "block 2 is to fix and names no finding"],
      [(r) => { r.blocks[0].unit = "rows"; }, 'block 1: "rows" is marked existing, untouched code: a block\'s unit is one the change writes or alters'],
      [(r) => { r.blocks[0].unit = "nowhere"; }, 'block 1: "nowhere" is not a unit of the change: list it in "units", or name the unit the change writes'],
      [(r) => { delete r.blocks[0].unit; }, "unit readArchive has no block"],
      [(r) => { r.units[0].uses = ["nobody"]; }, "units: readArchive names unit nobody, which is not listed"],
      [(r) => { r.findings[1].breaks = [5]; }, "finding 2 names requirement 5, which is not listed"],
      [(r) => { r.findings[0].breaks = [1]; }, 'finding 1 is about tests: it lists requirements under "untested", not "breaks"'],
      [(r) => { r.findings[1].untested = [1]; }, 'finding 2 is not about tests: it lists requirements under "breaks", not "untested"'],
      [(r) => { r.requirements[2].met = "read"; }, "requirement 3 is marked met, and finding 2 breaks it"],
      [(r) => { r.requirements[0].met = "judgment"; }, "requirement 1: met is one of ran, read"],
      [(r) => { r.requirements[0].not_checked = " "; }, 'requirement 1: "not_checked" says what of it you did not check'],
      [(r) => { r.checks[0].do = []; }, 'check 1 has no "do"'],
      [(r) => { delete r.checks[0].expect; }, 'check 1 has no "expect"'],
      [(r) => { r.checks[0].requirements = [6]; }, "check 1 names requirement 6, which is not listed"],
      [(r) => { delete r.now; }, '"now" is missing'],
      [(r) => { delete r.requirements[0].source; }, "requirement 1: source is one of task, discussion, project, author, contract, assumption, question"],
      [(r) => { delete r.requirements[0].sources; }, "requirement 1 names no source: an analytical claim needs one"],
      [(r) => { r.requirements[0].sources = [{ at: "TASK-9" }]; }, "requirement 1 is task: quote where it is stated, as {at, quote}, or cite the screen it comes from"],
      [(r) => { r.questions = [{ at: "a.js:1", text: "Which?", kind: "decision", variants: [{ id: "a", text: "A", consequences: [{ text: "x", sources: [{ ref: "/requirements/0" }] }] }, { id: "b", text: "B", consequences: [{ text: "y", sources: [{ ref: "/requirements/0" }] }] }] }]; },
        "question 1 is a decision with no recommendation: name the variant you recommend"],
      [(r) => { r.questions = [{ at: "a.js:1", text: "Which?", kind: "decision", variants: [{ id: "a", text: "A", consequences: [{ text: "x", sources: [{ ref: "/requirements/0" }] }] }, { id: "b", text: "B", consequences: [{ text: "y", sources: [{ ref: "/requirements/0" }] }] }],
        recommendation: { text: "Probably A.", sources: [{ ref: "/requirements/0" }] } }]; }, "question 1 recommendation names no variant: name the one you recommend, or open its text with «No clear recommendation»"],
      [(r) => { r.ideas[0].sources = [{ ref: "/ideas/0" }]; }, 'idea 1: source ref "/ideas/0" is the entry that makes the claim'],
      [(r) => { delete r.blocks[0].does; }, 'block 1 has no "does": say what it does and why it is there'],
      [(r) => { r.challenges.push({ from: "reviewer", point: "The guard looks like a hack.", outcome: "owner", note: "Unsure." }); }, "challenge 4 is the reviewer's own candidate: record it only when you set it aside on a place, as rejected"],
      [(r) => { r.routes[0].steps = [r.routes[0].steps[0]]; }, "route 1 has fewer than two steps"],
      [(r) => { delete r.routes[0].steps[1].via; }, 'route 1 step 2 has no "via": how it gets what step 1 produced'],
      [(r) => { r.routes[0].steps[0].block = 9; }, "route 1 step 1 names block 9, which is not listed"],
      [(r) => { r.routes[0].requirements = [7]; }, "route 1 names requirement 7, which is not listed"],
      [(r) => { r.steps[0].findings = [8]; }, "step 1 names finding 8, which is not listed"],
      [(r) => { delete r.findings[1].shown_by; }, 'finding 2 has no "shown_by"'],
      [(r) => { r.units[0].verdict = "improve"; }, "unit readArchive: verdict is one of keep, fix, split, merge, remove"],
      [(r) => { r.screens[1].match = true; }, "screen 2 is said to match, and has no mockup picture"],
      [(r) => { r.screens[0].match = true; }, "screen 1 is said to match, and lists differences"],
      [(r) => { delete r.screens[1].missing; }, 'screen 2 has no difference and no "match"'],
      [(r) => { r.blocks[0].added = "all"; }, 'block 1: "all" is for a block to remove'],
      [(r) => { delete r.change; }, '"change.goal" is missing'],
      [(r) => { delete r.recommendation; }, '"recommendation" is missing'],
      [(r) => { r.ideas[0].text = ""; }, 'idea 1 has no "text"'],
      [(r) => { r.screens[0].before = "absent.png"; }, 'screen 1: before "absent.png" is neither a picture file there'],
      [(r) => { delete r.screens[0].differences[0].why; }, 'screen 1: a difference has neither "why" nor "finding"'],
    ];
    for (const [change, fault] of faults) {
      const { status, stderr } = render(change);
      if (status !== 1 || !stderr.includes(fault)) return `expected "${fault}", got status ${status}: ${stderr}`;
      if (fs.existsSync(html)) return `a page was written despite "${fault}"`;
    }
    const both = render((r) => { r.blocks[1].added = "1-7"; r.blocks[1].findings = [9]; }).stderr;
    return both.includes("fix these 2") || `two faults were not listed together: ${both}`;
  });

test("a block to remove may name a whole file",
  "a file that goes entirely is one decision; the rule against \"all\" is for code that stays",
  () => {
    const { status, stderr } = render((r) => { Object.assign(r.blocks[1], { added: "all", verdict: "remove" }); });
    return status === 0 || `refused: ${stderr}`;
  });

test("scaffold writes the record's mechanical part: nonblank changed lines in blocks, the diff saved and named, and never over a record",
  "line numbers and coverage were the reviewer's to work out by hand, the commonest reason a record failed its check and a large part of a review's time",
  () => {
    const out = path.join(run, "scaffold"), target = path.join(out, "review.json");
    fs.rmSync(out, { recursive: true, force: true });
    const made = report("scaffold", patch, target);
    if (made.status !== 0) return made.stderr;
    const record = JSON.parse(fs.readFileSync(target, "utf8")), saved = fs.readFileSync(path.join(out, "review.diff"), "utf8");
    if (record.diff?.file !== "review.diff" || record.diff.sha256 !== createHash("sha256").update(saved).digest("hex")) return "the record does not name the saved diff and its digest";
    if (record.range !== "" || record.change.sources.length) return "scaffold claimed a scope or source not supplied in the diff";
    if (record.blocks.some((b) => b.does !== "" || b.verdict !== "")) return "scaffold wrote meaning a reviewer must write";
    // Filled with any meaning, the scaffold's blocks pass the nonblank line check.
    const filled = { ...structuredClone(REVIEW), diff: record.diff, units: [], scenarios: undefined, screens: undefined,
      blocks: record.blocks.map((b) => ({ ...b, does: "Something.", verdict: "keep" })) };
    fs.writeFileSync(target, JSON.stringify(filled));
    const checked = report("check", target);
    if (checked.status !== 0) return `the scaffold's blocks do not cover the diff: ${checked.stderr}`;
    const listed = report("lines", target);
    if (listed.status !== 0 || !listed.stdout.includes("src/invoices/archive.js")) return `lines does not read the record's saved diff: ${listed.stderr}`;
    fs.rmSync(target);
    const again = report("scaffold", patch, target);
    if (again.status === 0 || !again.stderr.includes("never replaces")) return "scaffold wrote over an existing saved diff";
    // The record judges the diff it was made from; a saved diff that changed is refused.
    fs.writeFileSync(target, JSON.stringify(filled));
    fs.appendFileSync(path.join(out, "review.diff"), "\n");
    const refused = report("check", target);
    return refused.status === 1 && refused.stderr.includes("is not the one this record was scaffolded from") || "a record checked against another diff was accepted";
  });

test("scaffold reads a supplied diff outside a repository, splits at declarations, and check warns on one verdict over a large block",
  "the report must work with an existing diff without making a repository snapshot",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "worktree-")), git = (...args) => spawnSync("git", args, { cwd: dir, encoding: "utf8" });
    git("init", "--quiet"); git("config", "user.email", "t@example.invalid"); git("config", "user.name", "t");
    fs.writeFileSync(path.join(dir, "a.js"), "export const a = 1;\n");
    git("add", "a.js"); git("commit", "--quiet", "-m", "base");
    fs.appendFileSync(path.join(dir, "a.js"), "\nexport function one() {\n  return 1;\n}\n\nexport function two() {\n  return 2;\n}\n");
    fs.writeFileSync(path.join(dir, "new.js"), `export function big() {\n${Array.from({ length: 44 }, (_, i) => `  const v${i} = ${i};`).join("\n")}\n}\n`);
    fs.writeFileSync(path.join(dir, "notes.md"), "# Results\n\nOne paragraph.\n\nAnother paragraph.\n\n## Round two\n\nA third.\n\nA fourth.\n");
    git("add", "--all");
    const input = path.join(dir, "input.diff"), prepared = git("-c", "core.quotepath=off", "diff", "--cached", "--no-renames", "-U3");
    if (prepared.status !== 0) return prepared.stderr;
    fs.writeFileSync(input, prepared.stdout);
    const isolated = path.join(run, "outside-repository");
    fs.mkdirSync(isolated, { recursive: true });
    const tool = (...args) => spawnSync(process.execPath, [SCRIPT, ...args], { cwd: isolated, encoding: "utf8", env: { ...process.env, PATH: "" } });
    const made = tool("scaffold", input, path.join(dir, "out", "review.json"));
    if (made.status !== 0) return made.stderr;
    const record = JSON.parse(fs.readFileSync(path.join(dir, "out", "review.json"), "utf8"));
    const of = (file) => record.blocks.filter((b) => b.path === file);
    if (of("new.js").length !== 1) return "a new untracked file is missing from the record";
    if (of("a.js").length < 2) return `two declarations stayed one block: ${JSON.stringify(of("a.js"))}`;
    // Prose is divided at its headings, not at every paragraph.
    if (of("notes.md").length !== 2) return `a Markdown file with two headings made ${of("notes.md").length} blocks`;
    // Every block, kept or not, says what it does and why it is there.
    const filled = { ...structuredClone(REVIEW), diff: record.diff, units: [], scenarios: undefined, findings: [], steps: [], checks: undefined, screens: undefined, ideas: undefined, routes: undefined,
      requirements: [{ id: 1, text: "A requirement.", source: "task", sources: [{ at: "TASK-1", quote: "a requirement" }] }], blocks: record.blocks.map((b) => ({ ...b, does: "A part of the change, for no stated reason.", verdict: "keep" })) };
    fs.writeFileSync(path.join(dir, "out", "review.json"), JSON.stringify(filled));
    const checked = tool("check", path.join(dir, "out", "review.json"));
    if (checked.status !== 0) return checked.stderr;
    if (!checked.stderr.includes("keeps 46 lines under one verdict")) return `no warning about the large block: ${checked.stderr}`;
    if (!checked.stderr.includes("serve no requirement")) return `no warning about kept blocks that serve nothing: ${checked.stderr}`;
    // The record checks its saved diff, even if the input is later changed.
    fs.appendFileSync(input, "later changes");
    const later = tool("check", path.join(dir, "out", "review.json"));
    return later.status === 0 || `a record no longer checks after the input changed: ${later.stderr}`;
  });

test("unsupported or incomplete diffs and records without a saved diff are refused",
  "a partial or unrecognized diff must not become a complete-looking report",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "invalid-diff-")), input = path.join(dir, "input.diff"), target = path.join(dir, "review.json");
    const first = "diff --git a/a.js b/a.js\n--- a/a.js\n+++ b/a.js\n@@ -1 +1 @@\n-old\n+new\n";
    for (const value of [first + "diff --git a/old.js b/new.js\n@@ -1 +1 @@\n-a\n+b\n",
      first + "+lost\n", first + "--- a/b.js\n+++ b/b.js\n@@ -1 +1 @@\n-a\n+b\n",
      "diff --git a/a.js b/a.js\n--- a/b.js\n+++ b/b.js\n@@ -1 +1 @@\n-a\n+b\n",
      "diff --git a/a.js b/a.js\nold mode 100644\nnew mode 100755\n--- a/a.js\n+++ b/a.js\n@@ -1 +1 @@\n-a\n+b\n",
      "diff --git a/a.js b/a.js\n--- a/a.js\n+++ b/a.js\n@@ -1,3 +1,3 @@\n one\n", "not a diff\n"]) {
      fs.writeFileSync(input, value);
      const result = report("scaffold", input, target);
      if (result.status !== 1 || fs.existsSync(target)) return `accepted unsupported or incomplete diff: ${value}`;
    }
    // Every file the blocks cannot hold is named in one refusal, so one corrected diff is enough.
    fs.writeFileSync(input, `${first}diff --git a/logo.png b/logo.png\nindex 1..2 100644\nBinary files a/logo.png and b/logo.png differ\n`
      + "diff --git a/run.sh b/run.sh\nold mode 100644\nnew mode 100755\n");
    const named = report("scaffold", input, target);
    if (named.status !== 1 || !named.stderr.includes("logo.png (no text lines") || !named.stderr.includes("run.sh (a file mode change)")) return `the files the blocks cannot hold were not all named: ${named.stderr}`;
    fs.writeFileSync(input, "\x1b[1mdiff --git a/a.js b/a.js\x1b[m\n");
    const colored = report("scaffold", input, target);
    if (colored.status !== 1 || !colored.stderr.includes("--no-color")) return `a colored diff gave no way out: ${colored.stderr}`;
    const undiffed = { ...structuredClone(REVIEW) };
    delete undiffed.diff;
    fs.writeFileSync(target, JSON.stringify(undiffed));
    const result = report("check", target);
    return result.status === 1 && result.stderr.includes("no saved diff") || "a record without a saved diff was accepted";
  });

test("a block kept for a rule of the project instructions is not warned about as kept for an assumption",
  "version bumps and docs required by the project could only be labelled assumptions, and the warning named dozens of blocks that asked nothing",
  () => {
    const done = render((r) => { r.requirements.find((q) => q.id === 3).source = "project"; r.blocks[0].serves = [3]; });
    if (done.status !== 0) return done.stderr;
    return !done.stderr.includes("serve only assumed requirements") || `warned: ${done.stderr}`;
  });

test("a diff whose filename has spaces is read with its file headers",
  "ordinary file headers may end in a tab after the path",
  () => {
    const input = path.join(run, "space.diff");
    fs.writeFileSync(input, "diff --git a/hello world.txt b/hello world.txt\n--- a/hello world.txt\t\n+++ b/hello world.txt\t\n@@ -1 +1 @@\n-before\n+after\n");
    const result = report("lines", input);
    return result.status === 0 && result.stdout.includes("hello world.txt\n") && /\+1\s+after/.test(result.stdout) || result.stderr || result.stdout;
  });

test("a block or unit whose premise is unread is a question, and a point against the draft is rejected only on a place that refutes it",
  "an unknown premise could only be recorded as keep, and the points of the independent target, the critic and the verifier left no trace on the page",
  () => {
    const asked = render((r) => { r.blocks[2].verdict = "question"; r.units[0].verdict = "question"; r.challenges[0].at = ""; });
    if (asked.status !== 1) return "a question naming no question, and a rejection citing no place, were accepted";
    for (const fault of ["block 3 is a question and names none", "unit readArchive is a question and names none", "challenge 1 is rejected"])
      if (!asked.stderr.includes(fault)) return `not refused: ${fault}\n${asked.stderr}`;
    const done = render((r) => { r.blocks[2] = { ...r.blocks[2], verdict: "question", questions: [1], unit: "readArchive" }; r.blocks[0].serves = [3];
      r.questions[0].context = [{ text: "The reader converts on an assumed reading.", sources: [{ ref: "/requirements/2" }] }]; });
    if (done.status !== 0) return done.stderr;
    // a question asks about R3, which the block serves: the owner is asked, so nothing is warned of
    if (done.stderr.includes("serve only requirements to confirm")) return `a block kept for a requirement a question asks about was still warned of: ${done.stderr}`;
    if (!done.stderr.includes("unit readArchive is kept, and its blocks 3 are not")) return `no warning about a kept unit with an open block: ${done.stderr}`;
    const island = dataOf(fs.readFileSync(html, "utf8"));
    if (island.challenges.length !== 3 || island.blocks[2].questions.join() !== "1") return "the page carries no challenges or no link from the block to its question";
    return /## Challenges\n1\. critic: The reader should not convert\. Rejected: .*src\/main\.js:4/.test(done.stdout) && done.stdout.includes("Question (Q1)") || `the printout lacks the challenges or the question:\n${done.stdout}`;
  });

test("the page that tells a reviewer what to write names every word the check accepts, and its example parses",
  "the vocabulary lives in the check; a page that teaches another word sends the reviewer into a refusal",
  () => {
    const page = fs.readFileSync(path.join(SKILL, "references", "report-data.md"), "utf8");
    // and the fields a skill's reading adds: a block's meanings with their witnesses, and a link's exit
    const absent = [...VERDICTS, ...UNIT_VERDICTS, ...DIRECTIONS, ...EVIDENCE, ...SOURCES, ...CHALLENGERS, ...OUTCOMES, ...QUESTION_KINDS, ...COVERAGE_KINDS, ...ACTORS,
      "meanings", "witnesses", "exit"].filter((word) => !page.includes(`\`${word}\``));
    if (absent.length) return `report-data.md does not name ${absent.join(", ")}`;
    const example = /\n {4}\{\n[\s\S]*?\n {4}\}\n/.exec(page);
    // The example carries the optional fields of the decision cards too; the minimal REVIEW renders without them.
    try { return Object.keys(JSON.parse(example[0])).sort().join(" ") === [...Object.keys(REVIEW), "language", "mechanisms", "tradeoffs", "coverageStructured", "passport", "previous", "replies"].sort().join(" ") || "the example's fields differ from the fields this suite renders"; }
    catch (error) { return `the example is not JSON: ${error.message}`; }
  });

const parseThemeDiff = () => parseDiff(generated.stdout.toString("utf8"));
const modelOfThemed = () => {
  const files = parseThemeDiff(), { errors, owner } = check(THEMED, files, run);
  if (errors.length) throw new Error(errors.join("; "));
  return modelOf(THEMED, files, owner, run);
};

test("the minimal record is valid and warning-free; the themed record with decision cards passes check",
  "optional fields must not make a record without them deficient, and a record of another theme and order must stand on its own",
  () => {
    const files = parseThemeDiff();
    const minimal = check(REVIEW, files, run);
    if (minimal.errors.length || minimal.warnings.length) return `minimal record: ${[...minimal.errors, ...minimal.warnings].join("; ")}`;
    const themed = check(THEMED, files, run);
    if (themed.errors.length) return `themed record: ${themed.errors.join("; ")}`;
    // An external source is a place in the repository or a file beside the record; with its quote it travels, and no warning names it.
    if (themed.warnings.some((w) => w.includes("source"))) return `a quoted source was warned of: ${themed.warnings}`;
    const result = render((r) => Object.assign(r, structuredClone(THEMED)));
    return result.status === 0 || `themed render refused: ${result.stderr}`;
  });

test("check refuses broken card references: cycles, self-parent, bad refs, duplicate variant ids, permission met",
  "a card whose links do not resolve reads as grounded when it is not",
  () => {
    const files = parseThemeDiff();
    const faults = [
      [(r) => { r.questions[2].parent = { question: 4, variants: ["narrow"] }; }, "parent chain is a cycle"],
      [(r) => { r.questions[2].parent = { question: 3, variants: ["status-quo"] }; }, "parent is itself"],
      [(r) => { r.questions[3].parent = { question: 9, variants: ["x"] }; }, "parent names question 9"],
      [(r) => { r.questions[3].parent.variants = ["absent"]; }, 'names "absent", which is not a variant of question 3'],
      [(r) => { r.questions[2].context[0].sources = [{ ref: "/requirements/99" }]; }, 'source ref "/requirements/99" names nothing'],
      [(r) => { r.questions[2].context[0].sources = [{ ref: "/nope/0" }]; }, "names nothing in the record"],
      [(r) => { r.questions[2].context[0].sources = []; }, "names no source"],
      [(r) => { r.questions[2].variants[1].id = "status-quo"; }, 'variant id "status-quo" appears twice'],
      [(r) => { r.questions[2].recommendation.variant = "absent"; }, 'names variant "absent", which is not listed'],
      [(r) => { r.questions[2].remainingEvidence = [2]; }, "which is not of kind evidence"],
      [(r) => { r.questions[2].remainingEvidence = [9]; }, "names question 9, which is not listed"],
      [(r) => { r.questions[0].kind = "visual"; }, "kind is one of decision, fact, evidence"],
      [(r) => { r.requirements[3].met = "read"; }, "is a permission, not an obligation"],
      [(r) => { r.coverageStructured[0].kind = "guessed"; }, "kind is one of ran, read, not_checked"],
      [(r) => { r.tradeoffs[0].sources = undefined; }, "names no source"],
      [(r) => { r.passport.links[0].url = "javascript:alert(1)"; }, "url is an http(s) link"],
      [(r) => { r.questions[3].parent.variants = []; }, "parent lists no variants"],
      // A claim cannot cite the entry that makes it: that says where the claim stands, not what shows it.
      [(r) => { r.questions[2].variants[0].consequences[0].sources = [{ ref: "/questions/2" }]; }, 'source ref "/questions/2" is the entry that makes the claim'],
      [(r) => { r.questions[2].recommendation.sources.push({ ref: "/questions/2" }); }, 'source ref "/questions/2" is the entry that makes the claim'],
      [(r) => { r.screens[1].sources = [{ ref: "/screens/1" }]; }, 'source ref "/screens/1" is the entry that makes the claim'],
      [(r) => { r.questions[2].context[0].sources = [{ ref: "/questions/02" }]; }, 'source ref "/questions/02" is the entry that makes the claim'],
      // Variants that combine: only on a decision, only true, and a recommendation of several only there.
      [(r) => { r.questions[0].multiple = true; }, "multiple is only for a decision whose variants combine"],
      [(r) => { r.questions[2].multiple = "yes"; }, "multiple is only for a decision whose variants combine"],
      [(r) => { r.questions[2].recommendation.variants = ["extend"]; }, "variants is for a decision whose variants combine"],
      [(r) => { r.questions[2].multiple = true; delete r.questions[2].recommendation.variant; r.questions[2].recommendation.variants = ["absent"]; }, 'names variant "absent", which is not listed'],
      [(r) => { r.questions[2].multiple = true; delete r.questions[2].recommendation.variant; r.questions[2].recommendation.variants = []; }, "variants lists the variant ids it recommends"],
      [(r) => { r.questions[2].multiple = true; r.questions[2].recommendation.variants = ["extend"]; }, 'names one in "variant" and several in "variants"'],
    ];
    for (const [change, fault] of faults) {
      const r = structuredClone(THEMED); change(r);
      const { errors } = check(r, files, run);
      if (!errors.some((e) => e.includes(fault))) return `expected "${fault}", got: ${errors.join("; ") || "no errors"}`;
    }
    // Warnings, not faults: a historical picture without a revision, an external source without a quote.
    const thin = structuredClone(THEMED);
    delete thin.screens[1].revision;
    thin.questions[1].context = [{ text: "A claim.", sources: [{ at: "elsewhere.md:3" }] }];
    const { errors, warnings } = check(thin, files, run);
    return !errors.length && warnings.some((w) => w.includes("names no revision")) && warnings.some((w) => w.includes("has no quote"))
      || `thin card: errors ${errors.join("; ")}; warnings ${warnings.join("; ")}`;
  });

test("a decision is refused with fewer than two variants or a variant without consequences; other kinds keep the warning",
  "a choice of one is no choice, and a variant without what it brings cannot be weighed; the owner answers with a variant or in their own words",
  () => {
    const files = parseThemeDiff();
    const faults = [
      [(r) => { delete r.questions[2].variants; }, "question 3 is a decision with no variants: give at least two, each with its consequences"],
      [(r) => { r.questions[2].variants = []; }, "question 3 is a decision with no variants"],
      [(r) => { r.questions[3].variants.pop(); }, "question 4 is a decision with one variant"],
      [(r) => { delete r.questions[2].variants[1].consequences; }, "question 3 variant extend lists no consequences"],
      [(r) => { r.questions[2].variants[0].consequences = []; }, "question 3 variant status-quo lists no consequences"],
    ];
    for (const [change, fault] of faults) {
      const r = structuredClone(THEMED); change(r);
      const { errors } = check(r, files, run);
      if (!errors.some((e) => e.includes(fault))) return `expected "${fault}", got: ${errors.join("; ") || "no errors"}`;
    }
    const fact = structuredClone(THEMED);
    fact.questions[1].variants = [{ id: "one", text: "One answer" }];
    const { errors, warnings } = check(fact, files, run);
    return !errors.length && warnings.some((w) => w.includes("question 2 variant one lists no consequences"))
      || `a fact with a variant without consequences: errors ${errors.join("; ")}; warnings ${warnings.join("; ")}`;
  });

test("check lists faults instead of throwing on malformed lists, and a run without a revision is warned about",
  "a non-array field crashed the validation with an exception instead of a fault list; a ran claim on an external source said nothing about its version",
  () => {
    const files = parseThemeDiff();
    const mutations = [
      [(r) => { r.questions[3].parent.variants = "extend"; }, "parent"],
      [(r) => { r.questions[2].variants = "status-quo"; }, "variants is not a list"],
      [(r) => { r.questions[2].context = "plain text"; }, "context is not a list"],
      [(r) => { r.questions[2].variants[0].consequences = "plain text"; }, "consequences is not a list"],
      [(r) => { r.questions[2].context[0].sources = "a source"; }, "names no source"],
      [(r) => { r.questions[2].remainingEvidence = "1"; }, "remainingEvidence is not a list"],
      [(r) => { r.questions[0].zones = "a zone"; }, "zone is not a list"],
      [(r) => { r.steps = "a step"; }, '"steps" is not a list'],
      [(r) => { r.checks = "a check"; }, '"checks" is not a list'],
      [(r) => { r.ideas = "an idea"; }, '"ideas" is not a list'],
      [(r) => { r.challenges = "a challenge"; }, '"challenges" is not a list'],
      [(r) => { r.screens = "a screen"; }, '"screens" is not a list'],
      [(r) => { r.units = "a unit"; }, '"units" is not a list'],
      [(r) => { r.target_units = "a unit"; }, '"target_units" is not a list'],
      [(r) => { r.screens[0].differences = "a difference"; }, "differences is not a list"],
    ];
    for (const [change, fault] of mutations) {
      const r = structuredClone(THEMED); change(r);
      let result;
      try { result = check(r, files, run); } catch (error) { return `check threw on ${fault}: ${error.message}`; }
      if (!result.errors.length || !result.errors.some((e) => e.includes(fault))) return `expected a fault containing "${fault}", got: ${result.errors.join("; ") || "none"}`;
    }
    // A ran statement on an external source without a revision: a warning; a read statement without one: none.
    const ran = structuredClone(THEMED); delete ran.coverageStructured[0].revision;
    const warned = check(ran, files, run);
    if (warned.errors.length || !warned.warnings.some((w) => w.includes("without a revision"))) return `a run without a revision was not warned about: ${warned.errors.join("; ")} / ${warned.warnings.join("; ")}`;
    const read = structuredClone(THEMED);
    read.coverageStructured = [{ kind: "read", text: "The contract was read.", sources: [{ at: "elsewhere.md:3", quote: "the rule" }] }];
    read.screens[1].sources = [{ ref: "/coverageStructured/0" }];
    const readChecked = check(read, files, run);
    if (readChecked.errors.length) return `the read statement record broke elsewhere: ${readChecked.errors.join("; ")}`;
    if (readChecked.warnings.some((w) => w.includes("without a revision"))) return "a read statement was asked for a revision";
    return true;
  });

test("a finding id that names itself a finding is warned about, since the page writes F before it",
  "the second real trial wrote f_coverage_count, and the page showed Ff_coverage_count (PR 119)",
  () => {
    // only the id changes, so the references to it no longer resolve: the warning is what this case reads
    const files = parseThemeDiff(), r = structuredClone(THEMED), warned = (id) => { r.findings[0].id = id; return check(r, files, run).warnings.some((w) => w.startsWith(`finding ${id}: the page writes F`)); };
    return warned("f_coverage") && warned("F2") && !warned("coverage") && !warned("fix-a") || "warned wrongly";
  });

test("a finding id is validated, and even a hostile one reaches an href escaped",
  "an id with a quote or markup rode into a source anchor unescaped; the check accepted any string as an id",
  () => {
    const files = parseThemeDiff(), hostile = '1" onmouseover="alert(1)';
    const r = structuredClone(THEMED);
    r.findings[0].id = hostile;
    // Keep the references resolving, so only the id format is at fault and the renderer can be exercised.
    r.blocks[1].findings = [hostile]; r.steps[0].findings = [hostile]; r.screens[0].differences[1].finding = hostile;
    r.questions[2].context[0].sources = [{ ref: "/findings/0" }];
    const { errors } = check(r, files, run);
    if (!errors.some((e) => e.includes('id is letters, digits'))) return `a hostile finding id was accepted: ${errors.join("; ")}`;
    // Defense in depth: even a record that never passed the check reaches the page as data, never as markup.
    const { owner } = check(THEMED, files, run);
    const html = page(r, files, modelOf(r, files, owner, run));
    if (html.includes(hostile) || dataOf(html).findings[0].id !== hostile) return "the hostile id reached the page outside its data";
    return true;
  });

test("modelOf derives children, unique counters and file status",
  "stored children drift from parents, summed counters double-count, and a fixed short path guesses the package root",
  () => {
    const model = modelOfThemed();
    if (model.questions[2].children.join() !== "4" || model.questions[3].children.length) return "children are not derived from parent alone";
    // One block names both evidence questions: each question counts it once, as its own related code shows.
    if (model.counters.decisions !== 2 || model.counters.blocks !== 3) return "decision or block counters differ";
    const byPath = Object.fromEntries(model.files.map((f) => [f.path, f]));
    if (byPath["src/invoices/archive.js"].status !== "M" || byPath["test/archive.test.js"].status !== "A" || byPath["test/outputs.test.js"].status !== "A") return "file status is not taken from the diff headers";
    if (model.counters.addedFiles !== 2 || model.counters.removedFiles !== 0 || model.counters.modifiedFiles !== 1) return "file counters differ from the statuses";
    // A deleted file keeps its status; the source of a claim resolves to the item it names.
    const deleted = parseDiff("diff --git a/gone.js b/gone.js\n--- a/gone.js\n+++ /dev/null\n@@ -1 +0,0 @@\n-old\n");
    if (deleted[0].status !== "D") return "a deleted file is not marked D";
    if (sourceOf({ ref: "/requirements/3" }, THEMED).text !== "R4") return "an internal source does not resolve to its requirement id";
    if (sourceOf({ ref: "/questions/0" }, THEMED).text !== "Q1") return "an internal source does not resolve to its question number";
    if (!sourceOf({ at: "a.js:1", revision: "abc", quote: "x" }, THEMED).text.includes("@ abc")) return "an external source loses its revision";
    return true;
  });

test("the full printout carries the cards, tradeoffs and coverage limits, and the digest of the record's bytes",
  "the critic and verifier read text, not HTML: an analytical field that lives only on the page is unchecked",
  () => {
    const result = render((r) => Object.assign(r, structuredClone(THEMED)));
    if (result.status !== 0) return result.stderr;
    const out = result.stdout;
    for (const part of ["TASK-9 (https://tracker.example/TASK-9)", "example/repo", "## Accepted tradeoffs", "Legacy keeps the old path.",
      "What remains: External consumers of it are unknown.", "R4", "(decision; owner)", "status-quo: Keep the conversion in the reader",
      "Consequences: No new unit; the display stays simple. (R1)", "Keep it in this change. [status-quo]", "The reviewer's opinion; the owner decides.",
      "What this decision does not replace: Q1, Q5", "Depends on: Q3 (extend)", "Zones to check:", "Ran: The suite ran on the working copy. @ head",
      "Not checked: The list was not seen on screen.", "(historical revision @ abc123)", "permission, not an obligation"])
      if (!out.includes(part)) return `the printout lacks "${part}"`;
    const digest = createHash("sha256").update(fs.readFileSync(data)).digest("hex");
    if (!out.includes(`record ${digest}`)) return "the printout does not carry the record's byte digest";
    if (!out.includes(`diff sha256 ${THEMED.diff.sha256}`)) return "the printout does not carry the diff digest";
    // The minimal record's printout has no card machinery, no passport, no invented sections.
    const minimal = render();
    if (minimal.status !== 0) return minimal.stderr;
    for (const absent of ["## Accepted tradeoffs", "Passport:", "(decision", "Ran:"])
      if (minimal.stdout.includes(absent)) return `the minimal printout grew "${absent}"`;
    if (!minimal.stdout.includes("- Q1 `docs/billing.md`: A question.")) return "the minimal record's question line changed";
    return minimal.stdout.includes(`record ${createHash("sha256").update(fs.readFileSync(data)).digest("hex")}`) || "the minimal printout lacks the digest";
  });

test("a mechanism's findings stand as related findings, never as an invented consequence; historical screens carry their sources in the printout",
  "the first finding's text presented as the mechanism's consequence is analysis outside the record; the printout dropped the screen's sources",
  () => {
    const result = render((r) => { Object.assign(r, structuredClone(THEMED)); r.mechanisms = [{ ...MECHANISM, findings: [1, 2] }]; });
    if (result.status !== 0) return result.stderr;
    if (dataOf(fs.readFileSync(html, "utf8")).mechanisms[0].findings.join() !== "1,2") return "the related findings are not carried as ids";
    const md = result.stdout.split("## Mechanisms")[1].split("## Structure")[0];
    if (!md.includes("Findings: 1, 2") || md.includes("What happens.") || md.includes("Why change it")) return "the printout lacks the neutral related findings or invents a consequence";
    if (!result.stdout.includes("(coverageStructured 2)")) return "the historical screen's sources are missing from the printout";
    return true;
  });

test("the passport's digest words are localized in the printout",
  "hardcoded English words in the details line stood untranslated in a Russian report",
  () => {
    const result = render((r) => { Object.assign(r, structuredClone(THEMED)); r.language = "ru"; });
    if (result.status !== 0) return result.stderr;
    const digest = createHash("sha256").update(fs.readFileSync(data)).digest("hex");
    if (!result.stdout.includes(`sha256 diff ${THEMED.diff.sha256}`) || !result.stdout.includes(`запись ${digest}`)) return "the printout's digest words are not localized";
    return true;
  });

test("purpose is the model's deterministic classification, and the page carries its counters",
  "a purpose guessed at render time or a counter that differs from the model misstates what the change touches",
  () => {
    const model = modelOfThemed();
    const byPath = Object.fromEntries(model.files.map((f) => [f.path, f.purpose]));
    if (byPath["src/invoices/archive.js"] !== "production" || byPath["test/archive.test.js"] !== "tests" || byPath["test/outputs.test.js"] !== "tests") return "file purposes differ from the rules";
    if (model.blocks.some((b) => model.purpose.block[b.id] !== model.purpose.file[b.path])) return "a non-test block follows its file";
    const total = Object.values(model.purpose.counts).reduce((sum, c) => sum + c.blocks, 0);
    if (total !== model.blocks.length || model.purpose.counts.tests.blocks !== 2 || model.purpose.counts.production.blocks !== 1) return "purpose counters are not over the blocks";
    if (model.purpose.counts.tests.lines !== model.blocks.filter((b) => b.path.startsWith("test/")).reduce((sum, b) => sum + b.size, 0)) return "purpose lines are not the sum of block sizes";
    // The disclosed edge rules: stories are tests, keysets are assets, i18n modules are production, configs are config.
    const cases = [["src/__stories__/a.stories.tsx", "tests"], ["src/i18n/keysets/en.json", "assets"], ["src/i18n/en.ts", "production"],
      ["tsconfig.base.json", "config"], ["a.yaml", "config"], ["s.scss", "styles"], ["CHANGELOG.md", "docs"], ["assets/logo.svg", "assets"], ["src/a.test.ts", "tests"]];
    for (const [p, want] of cases) if (purposeOfPath(p) !== want) return `purposeOfPath(${p}) is not ${want}`;
    // A test block inside a production file counts as tests; the bar shows the model's numbers.
    const r = structuredClone(THEMED);
    r.blocks[0].kind = "test";
    const files = parseThemeDiff(), checked = check(r, files, run);
    if (checked.errors.length) return checked.errors.join("; ");
    const m = modelOf(r, files, checked.owner, run);
    if (m.purpose.block[1] !== "tests" || m.purpose.counts.production.blocks !== 0) return "a test block of a production file is not tests";
    const result = render((rr) => Object.assign(rr, structuredClone(THEMED)));
    if (result.status !== 0) return result.stderr;
    const island = dataOf(fs.readFileSync(html, "utf8"));
    if (JSON.stringify(island.purposeCounts) !== JSON.stringify(model.purpose.counts) || island.purposes.join() !== PURPOSES.join()) return "the page's purpose counters are not the model's";
    if (island.blocks.some((b) => b.purpose !== model.purpose.block[b.id])) return "a block's purpose on the page is not the model's";
    // The classification is derived, never written into the record.
    return !fs.readFileSync(data, "utf8").includes('"purpose"') || "the render persisted a derived field into the record";
  });

test("the Shiki syntax is sequence-wide per hunk, deterministic, and falls back honestly",
  "line-by-line tokenization loses multi-line constructs, a global highlighter leaks between renders, state must not cross the gap between hunks, and an unsupported language must stay plain",
  () => {
    const files = [{ path: "a.ts", hunks: [[
      { kind: "ctx", old: 1, new: 1, text: "/* start" },
      { kind: "del", old: 2, text: "end */ const old = 1;" },
      { kind: "add", new: 2, text: "end */ const x: number = 2; // tail" },
      { kind: "add", new: 3, text: "" }], [
      // A comment that opens on a context line and closes after the removed line: the removed line is comment.
      { kind: "ctx", old: 10, new: 10, text: "/* begin" },
      { kind: "del", old: 11, text: "inside comment" },
      { kind: "add", new: 11, text: "inside comment v2" },
      { kind: "ctx", old: 12, new: 12, text: "*/" }]] },
      { path: "b.bin", hunks: [[{ kind: "add", new: 1, text: "<x> & \"y\"" }]] },
      // Non-adjacent hunks: the first ends inside an open template (new side) / comment (old side); the
      // second hunk's code must be tokenized as itself, not as the continuation of the skipped construct.
      { path: "c.ts", hunks: [[{ kind: "add", new: 1, text: "const a = `template" }], [{ kind: "add", new: 5, text: "const b = 2;" }]] },
      { path: "d.ts", hunks: [[{ kind: "add", new: 1, text: "const b = 2;" }]] },
      { path: "e.ts", hunks: [[{ kind: "ctx", old: 1, new: 1, text: "/* open" }, { kind: "del", old: 2, text: "inside" }], [{ kind: "del", old: 6, text: "const c = 3;" }]] },
      { path: "f.ts", hunks: [[{ kind: "del", old: 1, text: "const c = 3;" }]] }];
    return (async () => {
      const first = await createSyntax(files), second = await createSyntax(files);
      if (!first || !second) return "the vendored bundle did not load";
      const addLine = files[0].hunks[0][2];
      const html = first.line(addLine, "a.ts");
      if (!/^<span class="t\d+">/.test(html) || html.includes("style=")) return "the added line is not drawn with token classes";
      // The comment that began on the context line keeps its comment class on the added line: the sequence was tokenized whole.
      const classOf = (h) => h.match(/class="(t\d+)"/)?.[1];
      const ctxClass = classOf(first.line(files[0].hunks[0][0], "a.ts"));
      if (!ctxClass || classOf(html) !== ctxClass) return "the multi-line comment lost its coloring across lines";
      // The old side is del+ctx together: the removed line inside the comment carries the comment's class, which
      // holds both themes' colors, not the plain code color.
      const delHtml = first.line(files[0].hunks[1][1], "a.ts"), openHtml = first.line(files[0].hunks[1][0], "a.ts");
      if (!classOf(delHtml) || classOf(delHtml) !== classOf(openHtml)) return `the removed line inside a comment lost the comment color: del ${classOf(delHtml)}, ctx ${classOf(openHtml)}`;
      // Every class has a light rule and a dark one for each way the dark theme is chosen.
      for (const name of new Set([...first.css.matchAll(/\.(t\d+)\{/g)].map((m) => m[1])))
        if (!first.css.includes(`:root[data-theme="dark"] .${name}{`) || !first.css.includes(`:root:not([data-theme="light"]) .${name}{`)) return `the class ${name} has no dark rule`;
      if (delHtml.includes("const") || !delHtml.includes("inside comment")) return "the removed line's text is wrong";
      // State does not cross the gap between non-adjacent hunks, on either side.
      if (first.line(files[2].hunks[1][0], "c.ts") !== first.line(files[3].hunks[0][0], "d.ts")) return "the new side carried an open template across the gap between hunks";
      if (first.line(files[4].hunks[1][0], "e.ts") !== first.line(files[5].hunks[0][0], "f.ts")) return "the old side carried an open comment across the gap between hunks";
      if (first.line(addLine, "a.ts") !== second.line(addLine, "a.ts")) return "two renders differ";
      if (first.line(files[0].hunks[0][3], "a.ts") !== "") return "a blank line is not empty";
      if (first.line(files[1].hunks[0][0], "b.bin") !== "&lt;x&gt; &amp; &quot;y&quot;") return "an unsupported language is not escaped plain";
      // The pattern fallback still draws code when no syntax is given, and page() uses it.
      if (!highlight("const x = 1;", "a.js").includes('class="t-k"')) return "the pattern fallback broke";
      const model = modelOfThemed(), patternPage = page(THEMED, parseThemeDiff(), model);
      if (!patternPage.includes('class="t-k"') || /class="t\d+"/.test(patternPage)) return "page() without a syntax did not fall back";
      return true;
    })();
  });


// ---- a skill read by meaning (iteration 5): its pages' meanings, its scripts' jobs and exits
// The meanings fixture in a directory of its own, beside its saved diff and the task; `write` replaces the record there.
const meaningsAt = (edit = () => {}) => {
  const { record, diff, beside, facts } = meaningsFixture(), dir = fs.mkdtempSync(path.join(run, "meanings-")), target = path.join(dir, "review.json");
  for (const [file, bytes] of Object.entries({ ...beside, "source.diff": diff })) fs.writeFileSync(path.join(dir, file), bytes);
  edit(record, facts);
  const write = (r) => fs.writeFileSync(target, JSON.stringify(r));
  write(record);
  return { record, diff, files: parseDiff(diff), facts, dir, target, write, run: (mode) => report(mode, target) };
};
// A file's added lines in an all-added diff, and an all-added diff section of a file: the next heads of a continuation.
const pageLinesOf = (text, file) => { const rest = text.split(`+++ b/${file}\n`)[1].split("\n").slice(1); return rest.slice(0, rest.findIndex((l) => !l.startsWith("+")) >>> 0).map((l) => l.slice(1)); };
const addedSection = (file, lines) => [`diff --git a/${file} b/${file}`, "new file mode 100644", "--- /dev/null", `+++ b/${file}`, `@@ -0,0 +1,${lines.length} @@`, ...lines.map((l) => `+${l}`)].join("\n");
const warningsOf = (stderr) => stderr.split("\n").filter((line) => line.startsWith("warning: ")).map((line) => line.slice(9));
const EXIT_2 = "skills/demo/scripts/check.mjs:8 exits 2, and no link from its step names that exit";

test("a skill's page is read by meaning: a line with two duties gives two meanings, a meaning may run on into the next block, and the model and the printout hold each under its block with the totals by page",
  "a line belonged to one block with one description, so a passage that promises two things showed one, and a later revision had no list to give fates to",
  () => {
    const m = meaningsAt(), done = m.run("render");
    if (done.status !== 0) return done.stderr;
    if (warningsOf(done.stderr).join("\n") !== EXIT_2) return `warnings: ${done.stderr}`;
    const { errors, meanings } = check(m.record, m.files, m.dir);
    if (errors.length) return errors.join("; ");
    // SKILL.md has 21 added lines; 1, 4 (frontmatter fences), 5 (heading), 10, 15, 18 (blank), 11 and 12 (a table's header
    // and delimiter) and 19, 21 (a code fence) need no meaning; limits.md has 4, its heading needs none.
    const want = [{ path: m.facts.page, count: 12, cover: 11, structural: 10 }, { path: m.facts.limits, count: 3, cover: 3, structural: 1 }];
    if (meanings?.count !== 15 || JSON.stringify(meanings.files) !== JSON.stringify(want)) return `totals ${JSON.stringify(meanings && { count: meanings.count, files: meanings.files })}`;
    const two = meanings.byBlock[2];
    if (two.map((x) => [x.n, x.lines.join()]).join(" ") !== "1,7 2,7 3,8 4,9,13,14" || meanings.byBlock[5] !== undefined
      || JSON.stringify(two[3].witnesses.map(({ at, from, to }) => [at, from, to])) !== JSON.stringify([[`${m.facts.page}:9`, 9, 9], [`${m.facts.page}:13-14`, 13, 14]]))
      return `block 2 ${JSON.stringify(two)}`;
    const out = done.stdout;
    const lines = ["  - B2.1 Ask the user before uploading. (skills/demo/SKILL.md:7)", "  - B2.2 Stop when the user refuses. (skills/demo/SKILL.md:7)",
      "  - B2.4 Upload the file only within the limits of the table. (skills/demo/SKILL.md:9, skills/demo/SKILL.md:13-14)",
      "Meanings: 15. skills/demo/SKILL.md: 12 meanings cover all 11 lines that need one; skills/demo/references/limits.md: 3 meanings cover all 3 lines that need one. Lines witnessed by two or more meanings: 3. Meanings that run past their block: 1."];
    const missing = lines.filter((line) => !out.includes(line));
    if (missing.length) return `missing ${JSON.stringify(missing)}`;
    // under its own block: B2's meanings follow B2's line, and the script's block lists none
    const map = out.slice(out.indexOf("## Change map"));
    if (!(map.indexOf("- B2 `") < map.indexOf("  - B2.1 ") && map.indexOf("  - B2.4 ") < map.indexOf("- B3 `")) || /  - B5\.1/.test(map)) return map;
    return true;
  });

test("check refuses a meaning that does not hold: a changed quote, a missing meaning, a witness in another file, a first line another block owns, meanings on a script or on a block with no added line, and a malformed entry",
  "a reading the check cannot bind to the lines is a description again: a drift in the text, a line no meaning covers or a meaning filed under another block would pass unseen",
  () => {
    const m = meaningsAt(), page = m.facts.page, line = (n) => m.diff.split(`+++ b/${page}`)[1].split("\n").slice(2)[n - 1].slice(1);
    const cases = [
      [(r) => { r.blocks[1].meanings[0].witnesses[0].quote += "s"; }, `block 2 meaning 1 witness 1: ${page}:7: the quote differs at line 7 in this revision's saved diff`],
      [(r) => { r.blocks[1].meanings.splice(2, 1); }, `${page}: no meaning covers added 8`],
      [(r) => { r.blocks[1].meanings[2].witnesses = [{ at: `${m.facts.limits}:2`, quote: "- At most 2 files per upload." }]; }, `block 2 meaning 3 witness 1: ${m.facts.limits}:2 is in ${m.facts.limits}, and its block's page is ${page}`],
      [(r) => { r.blocks[1].meanings[0].witnesses = [{ at: `${page}:6-7`, quote: `${line(6)}\n${line(7)}` }]; }, `block 2 meaning 1: its first line, ${page}:6, is not an added line of block 2`],
      [(r) => { r.blocks[4].meanings = [{ text: "Exits 2 on a bad call.", witnesses: [{ at: `${m.facts.script}:8`, quote: "  process.exit(2);" }] }]; }, `block 5: meanings are for a Markdown page (.md, .mdx), and ${m.facts.script} is not one`],
      [(r) => { r.blocks[1].meanings = []; }, "block 2: meanings is a nonempty list of {text, witnesses}"],
      [(r) => { r.blocks[1].meanings[0].kind = "condition"; }, "block 2 meaning 1: a meaning is {text, witnesses}"],
      [(r) => { r.blocks[1].meanings[0].text = " "; }, "block 2 meaning 1: a meaning is {text, witnesses}"],
      [(r) => { delete r.blocks[1].meanings[0].witnesses; }, "block 2 meaning 1 witness: give a nonempty list of {at, quote}"],
    ];
    for (const [alter, want] of cases) {
      const bad = structuredClone(m.record);
      alter(bad);
      m.write(bad);
      const checked = m.run("check");
      if (checked.status !== 1 || !checked.stderr.includes(want)) return `expected «${want}»: ${checked.status} ${checked.stderr}`;
    }
    // A block with removed lines only has no line a meaning could stand on.
    const diffText = ["diff --git a/skills/x/SKILL.md b/skills/x/SKILL.md", "--- a/skills/x/SKILL.md", "+++ b/skills/x/SKILL.md", "@@ -1,2 +1,2 @@", "-Old rule.", "+New rule.", " Kept.", ""].join("\n");
    const files = parseDiff(diffText), record = { ...twoUnits(diffText, [{ path: "skills/x/SKILL.md", removed: "1", does: "Drops the old rule.", serves: [1], verdict: "keep", meanings: [{ text: "x", witnesses: [{ at: "skills/x/SKILL.md:1", quote: "New rule." }] }] },
      { path: "skills/x/SKILL.md", added: "1", does: "The new rule.", serves: [1], verdict: "keep" }]), units: [] };
    const { errors } = check(record, files, m.dir);
    return errors.includes("block 1: meanings are for a block with added lines, and it has none") || errors.join("; ");
  });

test("a line needs no meaning when it is structural by one rule — blank, a heading, a fence, a table's delimiter row and the header above it — and a carried block's lines need theirs",
  "a rule that asked a meaning of every line would fill a page that opens on meanings with entries that say nothing, and one that skipped a table row would let a value go unread",
  () => {
    const { diff, facts } = meaningsFixture(), lines = diff.split(`+++ b/${facts.page}`)[1].split("\n").slice(2, 23).map((l) => l.slice(1));
    const structural = lines.map((_, i) => i + 1).filter((n) => structuralLine(lines, n - 1));
    if (structural.join() !== "1,4,5,10,11,12,15,18,19,21") return `structural ${structural}`;
    for (const [text, next, want] of [["  ```js", undefined, true], ["~~~", undefined, true], ["#tag is not a heading", undefined, false], ["| a | b |", "| c | d |", false],
      ["| a | b |", "| :--- | ---: |", true], ["a | b", "--- | ---", true], ["- a list item", undefined, false], ["   ", undefined, true]])
      if (structuralLine([text, next], 0) !== want) return `«${text}» above «${next}» is ${want ? "" : "not "}structural`;
    // a block without meanings leaves its lines uncovered, carried or not: carry brings a carried block's meanings with it
    const m = meaningsAt((r) => { delete r.blocks[2].meanings; }), owner = check(m.record, m.files, m.dir).owner;
    for (const carried of [false, true]) {
      m.record.blocks[2].carried = carried;
      const open = checkMeanings(m.record, m.files, owner).errors;
      if (open.join() !== `${facts.page}: no meaning covers added 16-17, 20`) return `carried ${carried}: ${open}`;
    }
    return true;
  });

test("a skill's record with no meanings checks with one warning a page, a large kept block with meanings is not warned of as one verdict, and a code review gets neither",
  "an error for every page without meanings would refuse the archived records; with no warning a review of a skill could leave its pages unread unseen",
  () => {
    const m = meaningsAt((r) => r.blocks.forEach((b) => { delete b.meanings; })), done = m.run("check");
    const want = [`${m.facts.page}: 11 added lines of a skill's page have no meanings`, `${m.facts.limits}: 3 added lines of a skill's page have no meanings`, EXIT_2];
    if (done.status !== 0 || warningsOf(done.stderr).sort().join("\n") !== want.sort().join("\n")) return `${done.status} ${done.stderr}`;
    if (!isSkillReview(m.files) || isSkillReview(parseThemeDiff())) return "isSkillReview reads the wrong diffs";
    // 40 kept lines under one verdict, each a rule of its own
    const dir = fs.mkdtempSync(path.join(run, "large-")), rules = Array.from({ length: 40 }, (_, i) => `- Rule ${i + 1}.`);
    const text = ["diff --git a/skills/x/SKILL.md b/skills/x/SKILL.md", "new file mode 100644", "--- /dev/null", "+++ b/skills/x/SKILL.md", "@@ -0,0 +1,40 @@", ...rules.map((r) => `+${r}`), ""].join("\n");
    fs.writeFileSync(path.join(dir, "source.diff"), text);
    const block = { path: "skills/x/SKILL.md", added: "1-40", does: "The rules.", serves: [1], verdict: "keep" };
    const listed = { ...block, meanings: rules.map((r, i) => ({ text: r.slice(2), witnesses: [{ at: `skills/x/SKILL.md:${i + 1}`, quote: r }] })) };
    const run40 = (b) => { fs.writeFileSync(path.join(dir, "review.json"), JSON.stringify({ ...twoUnits(text, [b]), units: [] })); return report("check", path.join(dir, "review.json")); };
    const quiet = run40(listed), loud = run40(block);
    if (quiet.status !== 0 || warningsOf(quiet.stderr).length) return `with meanings: ${quiet.stderr}`;
    return loud.status === 0 && /block 1 \(skills\/x\/SKILL\.md \+1-40\) keeps 40 lines under one verdict/.test(loud.stderr) && loud.stderr.includes("skills/x/SKILL.md: 40 added lines of a skill's page have no meanings")
      || `without meanings: ${loud.stderr}`;
  });

test("check warns of the two cuts the rule of one meaning decides by form: a table row fewer meanings witness than it has filled cells after the first, and a frontmatter value more than one meaning witnesses; a row cut by cell, one meaning a value, a `|` line inside a fenced code block and a carried block's lines stay quiet",
  "two readers cut 111 units apart where the rule decides 81 of them, and the record followed it in 2 of 15 places: eight agent rows of four filled cells cut in two each and a description cut in three checked clean",
  () => {
    const page = "skills/x/SKILL.md", lines = ["---", "name: x", "description: >-", "  Uploads a file the user names.", "  Note: not for deleting one.", "  Asks before each upload.",
      "metadata:", '  version: "1.0.0"', "---", "| Agent | Runs when | Start | Model |", "|---|---|---|---|", "| reader | a Change | default | strongest |", "| auditor | every route | offer | |",
      "```markdown", "| example | a | b |", "```"];
    const text = [`diff --git a/${page} b/${page}`, "new file mode 100644", "--- /dev/null", `+++ b/${page}`, `@@ -0,0 +1,${lines.length} @@`, ...lines.map((l) => `+${l}`), ""].join("\n");
    const dir = fs.mkdtempSync(path.join(run, "cut-")), at = (from, to = from) => ({ at: `${page}:${from}${to === from ? "" : `-${to}`}`, quote: lines.slice(from - 1, to).join("\n") });
    fs.writeFileSync(path.join(dir, "source.diff"), text);
    const meaning = (words, ...witnesses) => ({ text: words, witnesses });
    const checked = (meanings) => {
      fs.writeFileSync(path.join(dir, "review.json"), JSON.stringify({ ...twoUnits(text, [{ path: page, added: `1-${lines.length}`, does: "The skill.", serves: [1], verdict: "keep", meanings }]), units: [] }));
      return report("check", path.join(dir, "review.json"));
    };
    const name = meaning("The skill is named x.", at(2)), version = meaning("The skill's version is 1.0.0.", at(7, 8));
    // a `|` line inside a fence is an example, no table row: one meaning for the block
    const example = meaning("The page shows an example row of results.", at(14, 16));
    // by the rule: one meaning a frontmatter value, the indented «Note:» part of the description's value; one a filled cell
    const byRule = checked([name, meaning("The skill uploads a file the user names, after asking, and does not delete one.", at(3, 6)), version,
      meaning("The reader runs on a Change.", at(12)), meaning("The reader starts by default.", at(12)), meaning("The reader runs on the strongest model.", at(12)),
      meaning("The auditor runs on every route.", at(13)), meaning("The auditor is offered.", at(13)), example]);
    if (byRule.status !== 0 || warningsOf(byRule.stderr).length) return `cut by the rule: ${byRule.status} ${byRule.stderr}`;
    // as iteration 5's record cut them: the description in three (B1.2-B1.4), a row by two of its cells or whole (B5.9)
    const cut = [name, meaning("The skill uploads a file the user names.", at(3, 4)), meaning("The skill does not delete a file.", at(5)), meaning("The skill asks before each upload.", at(6)), version,
      meaning("The reader runs on a Change.", at(12)), meaning("The reader starts by default on the strongest model.", at(12)), meaning("The auditor runs on every route and is offered.", at(13)), example];
    const whole = checked(cut);
    const want = [`${page}:3-6: 3 meanings witness the frontmatter value of description; a value in frontmatter gives one`,
      `${page}:12: a table row with 3 filled cells after the first is witnessed by 2 meanings; a row gives one for each that holds a rule`,
      `${page}:13: a table row with 2 filled cells after the first is witnessed by 1 meaning; a row gives one for each that holds a rule`];
    if (whole.status !== 0 || warningsOf(whole.stderr).join("\n") !== want.join("\n")) return `cut as the record did: ${whole.status} ${whole.stderr}`;
    // a continuation's carried block keeps the cut the previous record made and is not read again: neither cut asks an
    // answer of its lines, while a block read again on the same page is still warned of
    const files = parseDiff(text), split = { ...twoUnits(text, [{ path: page, added: "1-12", does: "The skill and its reader.", serves: [1], verdict: "keep", meanings: cut.slice(0, 7) },
      { path: page, added: "13-16", does: "The auditor and an example.", serves: [1], verdict: "keep", meanings: cut.slice(7) }]), units: [] };
    const owner = check(split, files, dir).owner;
    split.blocks[0].carried = true;
    const carried = checkMeanings(split, files, owner).warnings;
    return carried.join("\n") === want[2] || `a carried block: ${carried.join("; ")}`;
  });

test("export writes the owner's chat answers as the page's export, decisions-<key>.json beside the record with the record's digests and the same bytes on a rerun, and writes nothing for an item, a variant or a form the record does not hold, or over other answers",
  "the owner answered a review's questions in the chat, and a continuation reads only an export: written by hand, its digests and key are the likeliest first stop",
  () => {
    const dir = fs.mkdtempSync(path.join(run, "export-")), record = structuredClone(REVIEW);
    record.questions.push({ kind: "decision", text: "Which rate does a total use?", variants: [{ id: "fixed", text: "A fixed rate." }, { id: "daily", text: "The day's rate." }] });
    const bytes = JSON.stringify(record), recordPath = path.join(dir, "review.json"), answers = path.join(dir, "answers.json");
    fs.writeFileSync(recordPath, bytes);
    fs.copyFileSync(patch, path.join(dir, "source.diff"));
    const exported = (given) => { fs.writeFileSync(answers, JSON.stringify(given)); return report("export", recordPath, answers); };
    const given = { q1: { text: "By the task's figures." }, q2: { variant: "daily" }, f1: { option: "fix" }, f2: { deferred: "After the release." }, i1: { option: "skip" } };
    const done = exported(given), key = createHash("sha256").update(bytes).digest("hex").slice(0, 10), target = path.join(dir, `decisions-${key}.json`);
    if (done.status !== 0 || !fs.existsSync(target)) return `${done.status} ${done.stderr}`;
    const written = fs.readFileSync(target, "utf8"), out = JSON.parse(written);
    if (out.schema_version !== 9 || out.record_sha256 !== createHash("sha256").update(bytes).digest("hex") || out.diff_sha256 !== record.diff.sha256 || out.key !== key
      || out.title !== record.title || out.range !== record.range || out.revision !== null) return `the digests: ${JSON.stringify({ ...out, items: undefined })}`;
    const answered = JSON.stringify(out.items.map(({ item, status, variant, option, text, reason }) => ({ item, status, variant, option, text, reason })));
    const want = JSON.stringify([{ item: "q1", status: "answered", text: "By the task's figures." }, { item: "q2", status: "decided", variant: { id: "daily", text: "The day's rate." } },
      { item: "f1", status: "decided", option: "fix" }, { item: "f2", status: "deferred", reason: "After the release." }, { item: "i1", status: "decided", option: "skip" }]);
    if (answered !== want || JSON.stringify(out.progress) !== JSON.stringify({ total: 5, done: 4, open: 0, deferred: 1 })) return `the items: ${answered} ${JSON.stringify(out.progress)}`;
    const again = exported(given);
    if (again.status !== 0 || fs.readFileSync(target, "utf8") !== written) return `a rerun: ${again.status} ${again.stderr}`;
    const refused = exported({ q9: { variant: "fixed" }, q2: { variant: "weekly" }, q1: { variant: "fixed" }, f1: { option: "fix", text: "Now." } });
    const faults = ["- q9: the record holds no such item", "- q2 has no option weekly", "- q1 is a fact, which takes no variant", "- f1: an answer is one of"];
    if (refused.status !== 1 || faults.some((f) => !refused.stderr.includes(f)) || fs.readFileSync(target, "utf8") !== written) return `refused: ${refused.status} ${refused.stderr}`;
    const other = exported({ ...given, q2: { variant: "fixed" } });
    return other.status === 1 && other.stderr.includes("is there with other answers") && fs.readFileSync(target, "utf8") === written || `over other answers: ${other.status} ${other.stderr}`;
  });

test("a row of the next revision's comparison that copies a previous record's meaning as its before checks with no new code, and one changed character fails",
  "the meanings of a whole-skill record are the next run's baseline only if a copied meaning is verified against the record it came from",
  () => {
    const m = meaningsAt(), prev = path.join(m.dir, "previous");
    fs.mkdirSync(prev);
    fs.writeFileSync(path.join(prev, "source.diff"), m.diff);
    const bytes = JSON.stringify(m.record);
    fs.writeFileSync(path.join(prev, "review.json"), bytes);
    const before = m.record.blocks[1].meanings[1];
    const next = { ...structuredClone(m.record), previous: { record: "previous/review.json", sha256: createHash("sha256").update(bytes).digest("hex") },
      skillComparison: { basis: "previous", routes: [{ previousRoute: 1, currentRoute: 1, reader: "Reviewer", limits: "The upload route.",
        obligations: [{ text: before.text, fate: "preserved", reason: "The same line states it.", before: structuredClone(before.witnesses), after: structuredClone(before.witnesses) }] }] } };
    m.write(next);
    const ok = m.run("check");
    if (ok.status !== 0) return ok.stderr;
    next.skillComparison.routes[0].obligations[0].before[0].quote = before.witnesses[0].quote.replace("refusal", "refusals");
    m.write(next);
    const refused = m.run("check");
    return refused.status === 1 && refused.stderr.includes(`obligation 1 before 1: ${m.facts.page}:7: the quote differs at line 7`) || refused.stderr;
  });

test("a continuation carries each block's meanings to the lines they now stand on, leaves out and lists one that cites a line read anew, and checks whole once that one is said again",
  "a continuation's record held meanings only for the lines read again, so the review after it had no whole baseline; a meaning moved by guess would cite lines that no longer say it, and one dropped in silence would be lost",
  () => {
    const { record, diff, facts } = meaningsFixture(), dir = fs.mkdtempSync(path.join(run, "continue-")), prevDir = path.join(dir, "previous"), target = path.join(dir, "review.json");
    // The previous whole-skill review, its third block given a unit; in a skill it is carried by its lines either way.
    const previous = structuredClone(record);
    previous.units.push({ name: "batch", jobs: ["handles a batch of files"], verdict: "keep", reason: "One rule of the page." });
    previous.blocks[2].unit = "batch";
    fs.mkdirSync(prevDir);
    fs.writeFileSync(path.join(prevDir, "source.diff"), diff);
    fs.writeFileSync(path.join(prevDir, "review.json"), JSON.stringify(previous));
    // The next head, again from the empty tree: a row of the table changes and a row is added, so the page's last block
    // moves down one line; block 2's fourth meaning cites the changed rows.
    const page = pageLinesOf(diff, facts.page), next = [...page.slice(0, 12), "| files | 3 |", page[13], "| kinds | text |", ...page.slice(14)];
    fs.writeFileSync(path.join(dir, "next.diff"), [addedSection(facts.page, next), addedSection(facts.limits, pageLinesOf(diff, facts.limits)), addedSection(facts.script, pageLinesOf(diff, facts.script))].join("\n") + "\n");
    const made = report("scaffold", path.join(dir, "next.diff"), target), carried = made.status ? made : report("carry", path.join(prevDir, "review.json"), target);
    if (carried.status !== 0) return carried.stderr;
    const dropped = `B3 «Upload the file only within the limits of the table.» (B2.4 of the previous record, at ${facts.page}:9, ${facts.page}:13-14)`;
    if (!carried.stdout.includes("9 meanings came with their blocks") || !carried.stdout.includes(`write each again in its block: ${dropped}.`)) return carried.stdout;
    const after = JSON.parse(fs.readFileSync(target, "utf8")), ats = (b) => JSON.stringify((b.meanings ?? []).map((m) => m.witnesses.map((w) => w.at)));
    const quotes = (b) => JSON.stringify((b.meanings ?? []).map((m) => m.witnesses.map((w) => w.quote)));
    const [, , steps, batch, limits, script] = after.blocks;
    // the last block moved down one line, its quotes as they were; the other page's block stands where it stood
    if (!batch.carried || ats(batch) !== JSON.stringify([[`${facts.page}:17`], [`${facts.page}:18`], [`${facts.page}:20-22`]]) || quotes(batch) !== quotes(previous.blocks[2]))
      return `the moved block: ${JSON.stringify(batch)}`;
    if (!limits.carried || ats(limits) !== ats(previous.blocks[3]) || !script.carried || script.meanings) return `the blocks that stayed: ${JSON.stringify([limits, script])}`;
    // the steps' block is read again in a changed page: three meanings came with it, the fourth did not
    if (steps.carried || steps.verdict !== "" || JSON.stringify(steps.meanings.map((m) => m.text)) !== JSON.stringify(previous.blocks[1].meanings.slice(0, 3).map((m) => m.text)))
      return `the steps: ${JSON.stringify(steps)}`;
    // the reviewer writes the blocks read anew; the steps keep three meanings until the fourth is said again
    const at = (from, to = from) => ({ at: `${facts.page}:${from}${to === from ? "" : `-${to}`}`, quote: next.slice(from - 1, to).join("\n") });
    const meaning = (text, ...witnesses) => ({ text, witnesses });
    const fourth = previous.blocks[1].meanings[3].text;
    const fill = (steps4) => {
      const r = { ...structuredClone(record), units: after.units, requirements: after.requirements, routes: after.routes, diff: after.diff, previous: after.previous, blocks: structuredClone(after.blocks) };
      Object.assign(r.blocks[0], { does: "The skill's name and trigger.", serves: [1], verdict: "keep",
        meanings: [meaning("The skill is named demo.", at(2)), meaning("The skill is for uploading a file the user names, after asking.", at(3))] });
      Object.assign(r.blocks[1], { does: "Its purpose and the limits of an upload.", serves: [1], verdict: "keep",
        meanings: [meaning("One upload takes one file the user names.", at(6)), meaning("At most 3 files are uploaded.", at(13)), meaning("A file is at most 10 MB.", at(14)), meaning("Only text files are uploaded.", at(15))] });
      Object.assign(r.blocks[2], { verdict: "keep", meanings: [...r.blocks[2].meanings, ...steps4] });
      return r;
    };
    const checked = (r) => { fs.writeFileSync(target, JSON.stringify(r)); return report("check", target); };
    const open = checked(fill([]));
    if (open.status !== 1 || !open.stderr.includes(`${facts.page}: no meaning covers added 9`)) return `the fourth meaning left out: ${open.status} ${open.stderr}`;
    const reworded = checked(fill([meaning("Upload only files within the table's limits.", at(9), at(13, 15))]));
    const warned = `block 3 holds the lines of the previous record's block 2, and not its meaning 4, «${fourth}»`;
    if (reworded.status !== 0 || !warningsOf(reworded.stderr).some((w) => w.startsWith(warned))) return `reworded: ${reworded.stderr}`;
    const rowed = fill([meaning("Upload only files within the table's limits.", at(9), at(13, 15))]);
    rowed.skillComparison = { basis: "previous", routes: [{ previousRoute: 1, currentRoute: 1, reader: "Reviewer", limits: "The upload route.",
      obligations: [{ text: fourth, fate: "changed", reason: "The table now has three rows.", before: previous.blocks[1].meanings[3].witnesses, after: [at(9), at(13, 15)] }] }] };
    const answered = checked(rowed);
    if (answered.status !== 0 || warningsOf(answered.stderr).some((w) => w.startsWith(warned))) return `a comparison row: ${answered.stderr}`;
    const whole = fill([meaning(fourth, at(9), at(13, 15))]), done = checked(whole);
    if (done.status !== 0 || warningsOf(done.stderr).join("\n") !== EXIT_2) return `said again: ${done.stderr}`;
    // the record is a whole baseline: every line of the page to cover, the carried block's included, has a meaning
    const files = parseDiff(fs.readFileSync(path.join(dir, after.diff.file), "utf8")), { meanings } = check(whole, files, dir);
    if (JSON.stringify(meanings.files[0]) !== JSON.stringify({ path: facts.page, count: 13, cover: 12, structural: 10 })) return `totals ${JSON.stringify(meanings.files)}`;
    whole.blocks[3].meanings.shift();
    const lost = checked(whole);
    return lost.status === 1 && lost.stderr.includes(`${facts.page}: no meaning covers added 17`) || `a carried block's line left without a meaning: ${lost.stderr}`;
  });

test("a meaning whose witness spans two carried blocks is left out and listed when a line comes between them, never stretched over that line, and its block is read again",
  "two blocks can each be carried line for line while the passage a meaning cites across them is cut by a new line; one address over both would quote a line the meaning never cited",
  () => {
    const { record, diff, facts } = meaningsFixture(), dir = fs.mkdtempSync(path.join(run, "apart-")), prevDir = path.join(dir, "previous"), target = path.join(dir, "review.json");
    const page = pageLinesOf(diff, facts.page), at = (from, to = from) => ({ at: `${facts.page}:${from}${to === from ? "" : `-${to}`}`, quote: page.slice(from - 1, to).join("\n") });
    // The previous record: the page's last block divided at the blank line before the command, both halves of one unit,
    // and a meaning of the first half whose witness runs on from the link to the end of the command.
    const previous = structuredClone(record), [batch, steps, limits, script] = [previous.blocks[2], previous.blocks[1], previous.blocks[3], previous.blocks[4]];
    previous.units.push({ name: "batch", jobs: ["handles a batch of files"], verdict: "keep", reason: "One rule of the page." });
    const first = { ...batch, added: "15-17", unit: "batch", meanings: [batch.meanings[0], batch.meanings[1], { text: "See the limits, then run the check.", witnesses: [at(17, 21)] }] };
    const second = { ...batch, added: "18-21", unit: "batch", does: "The check's command.", meanings: [batch.meanings[2]] };
    previous.blocks = [previous.blocks[0], steps, first, second, limits, script];
    previous.routes[0].steps.forEach((s) => { s.block = { 4: 5, 5: 6 }[s.block] ?? s.block; });
    fs.mkdirSync(prevDir);
    fs.writeFileSync(path.join(prevDir, "source.diff"), diff);
    fs.writeFileSync(path.join(prevDir, "review.json"), JSON.stringify(previous));
    const valid = check(previous, parseDiff(diff), prevDir).errors;
    if (valid.length) return `the previous record: ${valid.join("; ")}`;
    // The next head: one line between the link and the blank line before the command, so each half reads as before and
    // the second moves down one line.
    const next = [...page.slice(0, 17), "Read the limits before the check.", ...page.slice(17)];
    fs.writeFileSync(path.join(dir, "next.diff"), [addedSection(facts.page, next), addedSection(facts.limits, pageLinesOf(diff, facts.limits)), addedSection(facts.script, pageLinesOf(diff, facts.script))].join("\n") + "\n");
    const made = report("scaffold", path.join(dir, "next.diff"), target), carried = made.status ? made : report("carry", path.join(prevDir, "review.json"), target);
    if (carried.status !== 0) return carried.stderr;
    const after = JSON.parse(fs.readFileSync(target, "utf8")), ats = (b) => JSON.stringify((b?.meanings ?? []).map((m) => m.witnesses.map((w) => w.at)));
    const [one, two] = after.blocks.filter((b) => b.unit === "batch");
    if (one?.carried || one?.verdict !== "" || !two?.carried || ats(one) !== JSON.stringify([[`${facts.page}:16`], [`${facts.page}:17`]]) || ats(two) !== JSON.stringify([[`${facts.page}:20-22`]]))
      return `the halves: ${JSON.stringify([one, two])}`;
    const listed = `B4 «See the limits, then run the check.» (B3.3 of the previous record, at ${facts.page}:17-21)`;
    return carried.stdout.includes(listed) && carried.stdout.includes("9 meanings came with their blocks") || carried.stdout;
  });

// A previous skill record and the next head's diff, from the meanings fixture: `edit` changes the record, `lines` the
// next head of each file.
const skillNext = (edit, lines) => {
  const { record, diff, facts } = meaningsFixture(), previous = structuredClone(record);
  edit(previous, facts, diff);
  const next = [facts.page, facts.limits, facts.script].map((file) => addedSection(file, (lines[file] ?? ((x) => x))(pageLinesOf(diff, file)))).join("\n") + "\n";
  return { previous, diff, next, facts };
};
// check's refusals of carried blocks in a carried record, its words taken from the previous record so check reads on.
const staleErrors = (c, words, record = c.record) => {
  const filled = { ...record, ...Object.fromEntries(["title", "range", "verdict", "now", "target", "recommendation", "change", "coverage"].map((k) => [k, words[k]])) };
  return check(filled, parseDiff(fs.readFileSync(path.join(c.dir, record.diff.file), "utf8")), c.dir).errors.filter((e) => e.includes("is marked carried"));
};

test("in a skill's record a page that uses a changed page is carried by its own lines, its unit keeps its verdict and check accepts it; a script whose unit uses the changed unit is read again, as code, and so is the page in a code record of the same change",
  "a continuation of rnd carried 2 of 80 blocks: its pages use each other, so one changed line sent every page that used it to be read again",
  () => {
    const s = skillNext((r) => {
      r.units.push({ name: "limits", jobs: ["states the limits of an upload"], verdict: "keep", reason: "One list." },
        { name: "batch", jobs: ["handles a batch of files"], uses: ["limits"], verdict: "keep", reason: "One rule of the page." });
      r.blocks[2].unit = "batch"; r.blocks[3].unit = "limits"; r.units[0].uses = ["limits"];
    }, { "skills/demo/references/limits.md": (l) => l.map((x) => x === "- At most 2 files per upload." ? "- At most 3 files per upload." : x) });
    const c = continuation("skill-uses", s.previous, s.diff, s.next);
    const batch = c.record.blocks.find((b) => b.unit === "batch"), units = Object.fromEntries(c.record.units.map((u) => [u.name, u.verdict]));
    if (!batch?.carried || batch.verdict !== "keep" || units.batch !== "keep" || units.limits !== "") return JSON.stringify({ batch, units, out: c.out });
    // the script is code: its unit uses the changed one, so it is read again and its unit judged again
    const k = c.record.blocks.findIndex((b) => b.unit === "check"), script = c.record.blocks[k];
    if (script?.carried || script?.verdict !== "" || units.check !== "") return `the script: ${JSON.stringify({ script, units })}`;
    // the route steps on the changed page, so it does not come
    if (!/0 of 1 routes came with them/.test(c.out)) return c.out;
    const stale = staleErrors(c, s.previous);
    if (stale.length) return `check refuses what carry carried: ${stale.join("; ")}`;
    const forged = structuredClone(c.record);
    Object.assign(forged.blocks[k], { verdict: "keep", carried: true });
    if (!staleErrors(c, s.previous, forged).some((e) => e.startsWith(`block ${k + 1} is marked carried, and its unit check changed since the previous review, or uses a unit that did`)))
      return `the script marked carried passed: ${staleErrors(c, s.previous, forged).join("; ")}`;
    // the same change in code, with no SKILL.md: the block is read again for what its unit uses
    const rename = (text) => text.replaceAll(s.facts.page, "skills/demo/GUIDE.md"), previous = JSON.parse(rename(JSON.stringify(s.previous)));
    previous.diff.sha256 = sha(rename(s.diff));
    const code = continuation("code-uses", previous, rename(s.diff), rename(s.next)), read = code.record.blocks.find((b) => b.unit === "batch");
    if (read?.carried || read?.verdict !== "" || Object.fromEntries(code.record.units.map((u) => [u.name, u.verdict])).batch !== "") return `code: ${JSON.stringify(read)} ${code.out}`;
    read.verdict = "keep"; read.carried = true;
    const refused = staleErrors(code, previous);
    return refused.some((e) => e.includes("its unit batch changed since the previous review, or uses a unit that did")) || `code: ${refused.join("; ")}`;
  });

test("in a skill's record a block whose meaning cites a line that changed is read again and check refuses it marked carried; a route whose every step's block came over comes with them",
  "carried by its own lines alone, a block would keep a meaning that runs on into a passage that now says something else",
  () => {
    let first;
    const s = skillNext((r, facts, diff) => {
      // the page's last block divided at the blank line before the command, a meaning of the first half running on to the command's end
      const page = pageLinesOf(diff, facts.page), batch = r.blocks[2];
      first = { ...batch, added: "15-17", meanings: [batch.meanings[0], batch.meanings[1], { text: "See the limits, then run the check.", witnesses: [{ at: `${facts.page}:17-21`, quote: page.slice(16, 21).join("\n") }] }] };
      r.blocks = [r.blocks[0], r.blocks[1], first, { ...batch, added: "18-21", does: "The check's command.", meanings: [batch.meanings[2]] }, r.blocks[3], r.blocks[4]];
      r.routes[0].steps.forEach((step) => { step.block = { 4: 5, 5: 6 }[step.block] ?? step.block; });
    }, { "skills/demo/SKILL.md": (l) => l.map((x) => x === "node scripts/check.mjs upload.txt" ? "node scripts/check.mjs --strict upload.txt" : x) });
    const c = continuation("skill-cites", s.previous, s.diff, s.next);
    const i = c.record.blocks.findIndex((b) => b.added === "15-17"), one = c.record.blocks[i];
    if (!one || one.carried || one.verdict !== "" || one.does !== first.does || one.meanings?.length !== 2) return JSON.stringify({ one, out: c.out });
    // the route's steps are on blocks that came over, so it comes, each step on its block's new number
    const does = (record, n) => record.blocks[n - 1]?.does;
    if (!/1 of 1 routes came with them/.test(c.out) || c.record.routes[0].steps.some((step, k) => does(c.record, step.block) !== does(s.previous, s.previous.routes[0].steps[k].block)))
      return `the route: ${JSON.stringify(c.record.routes)} ${c.out}`;
    const forged = structuredClone(c.record);
    Object.assign(forged.blocks[i], { verdict: "keep", carried: true });
    const refused = staleErrors(c, s.previous, forged);
    return refused.some((e) => e.startsWith(`block ${i + 1} is marked carried, and a line its meaning 3 cites, in ${s.facts.page}:17-21 of the previous review, is in no carried block now`)) || refused.join("; ") || "nothing refused";
  });

test("witness fills each meaning's quote from the saved diff, keeps a quote that is there, and refuses an address the diff's new side does not hold, writing nothing",
  "some 500 quotes typed by hand cost turns on whitespace and escaping; a fill that replaced a quote would hide a drift, and a half-written record would pass for a finished one",
  () => {
    const m = meaningsAt(), bare = structuredClone(m.record);
    bare.blocks.forEach((b) => b.meanings?.forEach((x) => x.witnesses.forEach((w) => { delete w.quote; })));
    bare.blocks[0].meanings[0].witnesses[0].quote = "name: kept as written";
    m.write(bare);
    const filled = report("witness", m.target);
    if (filled.status !== 0 || !filled.stdout.includes("15 quotes written from the saved diff; 1 quotes that were there left as they were")) return `${filled.stderr} ${filled.stdout}`;
    const after = JSON.parse(fs.readFileSync(m.target, "utf8")), quotes = (r) => r.blocks.flatMap((b) => (b.meanings ?? []).flatMap((x) => x.witnesses.map((w) => w.quote)));
    const want = quotes(m.record);
    want[0] = "name: kept as written";
    if (JSON.stringify(quotes(after)) !== JSON.stringify(want)) return `quotes ${JSON.stringify(quotes(after))}`;
    const checked = m.run("check");
    if (checked.status !== 1 || !checked.stderr.includes(`block 1 meaning 1 witness 1: ${m.facts.page}:2: the quote differs at line 2`)) return `the kept quote: ${checked.stderr}`;
    bare.blocks[0].meanings[0].witnesses[0] = { at: `${m.facts.page}:22` };
    bare.blocks[3].meanings[0].witnesses[0] = { at: `${m.facts.limits}:0-1` };
    m.write(bare);
    const written = fs.readFileSync(m.target), refused = report("witness", m.target);
    return refused.status === 1 && refused.stderr.includes(`- block 1 meaning 1 witness 1: ${m.facts.page}:22`) && refused.stderr.includes(`- block 4 meaning 1 witness 1: ${m.facts.limits}:0-1`)
      && fs.readFileSync(m.target).equals(written) || `${refused.status} ${refused.stderr}`;
  });

test("a script is read by its jobs and exits: every code inside process.exit with its line, each answered by a link with that exit, a finding or a question on its line; an exit on another actor's link or outside 0-255 is refused, and a script with no unit is warned of",
  "a script's card listed exit statements with nothing that tied a code to the link that explains it, and an empty record for a script was not named",
  () => {
    const m = meaningsAt(), script = m.files.find((f) => f.path === m.facts.script);
    if (JSON.stringify(exitsOf(script)) !== JSON.stringify([{ line: 8, codes: [2], text: "  process.exit(2);" }, { line: 11, codes: [1, 0], text: "process.exit(failed ? 1 : 0);" }]))
      return `exitsOf ${JSON.stringify(exitsOf(script))}`;
    const other = parseDiff(["diff --git a/a.mjs b/a.mjs", "new file mode 100644", "--- /dev/null", "+++ b/a.mjs", "@@ -0,0 +1,3 @@",
      "+if (x === 1) process.exit(lost.length || problems.length ? 1 : 0);", "+process.exitCode = failed ? 3 : 0;", "+process.exit(code);",
      "diff --git a/a.py b/a.py", "new file mode 100644", "--- /dev/null", "+++ b/a.py", "@@ -0,0 +1 @@", "+sys.exit(2)  # process.exit(2)", ""].join("\n"));
    if (JSON.stringify(exitsOf(other[0]).map((e) => [e.line, e.codes])) !== "[[1,[1,0]],[2,[3,0]],[3,[]]]" || exitsOf(other[1]).length) return `other languages and forms ${JSON.stringify(other.map(exitsOf))}`;
    const model = modelOf(m.record, m.files, check(m.record, m.files, m.dir).owner, m.dir);
    if (JSON.stringify(model.exits) !== JSON.stringify({ [m.facts.script]: [{ code: 0, lines: [11], links: [{ route: 0, link: 2 }], items: [] },
      { code: 1, lines: [11], links: [{ route: 0, link: 3 }], items: [] }, { code: 2, lines: [8], links: [], items: [] }] })) return `model ${JSON.stringify(model.exits)}`;
    const finding = { id: 7, title: "Exit 2 is unexplained", direction: "behavior", evidence: "read", at: `${m.facts.script}:8`, what: "The page says nothing of it.", shown_by: "The page.", fix: "Say it." };
    for (const [name, alter, warned] of [
      ["the fixture", () => {}, true],
      ["a question on the exit's line", (r) => { r.questions = [{ at: `${m.facts.script}:8`, text: "What follows exit 2?", kind: "fact" }]; }, false],
      ["a finding on the exit's line", (r) => { r.findings = [finding]; }, false],
      ["a question on another line", (r) => { r.questions = [{ at: `${m.facts.script}:9`, text: "What follows?", kind: "fact" }]; }, true],
      ["a link with that exit", (r) => { r.routes[0].links.push({ from: 3, to: 5, via: "a call without a file", exit: 2 }); }, false],
      ["a link with that exit from another step", (r) => { r.routes[0].steps[3] = { block: 5, actor: "script", role: "Exits." }; r.routes[0].links.push({ from: 4, to: 5, via: "x", exit: 2 }); }, false],
      ["no route stepping into the script", (r) => { delete r.routes; }, false],
    ]) {
      const r = structuredClone(m.record);
      alter(r);
      m.write(r);
      const done = m.run("check");
      if (done.status !== 0 || warningsOf(done.stderr).includes(EXIT_2) !== warned) return `${name}: ${done.status} ${done.stderr}`;
    }
    const q = structuredClone(m.record);
    q.questions = [{ at: `${m.facts.script}:8`, text: "What follows exit 2?", kind: "fact" }];
    if (JSON.stringify(modelOf(q, m.files, check(q, m.files, m.dir).owner, m.dir).exits[m.facts.script][2].items) !== '["q1"]') return "the question is not the exit's item";
    for (const [alter, want] of [
      [(r) => { r.routes[0].links[0].exit = 0; }, "route 1 link 1 has an exit, and step 1 is not a script's"],
      [(r) => { r.routes[0].links[2].exit = 256; }, "route 1 link 3: exit is the code the script ends with, an integer from 0 to 255"],
      [(r) => { r.routes[0].links[2].exit = "0"; }, "route 1 link 3: exit is the code the script ends with"],
      [(r) => { r.routes[0].links[2].exit = -1; }, "route 1 link 3: exit is the code the script ends with"],
    ]) {
      const r = structuredClone(m.record);
      alter(r);
      m.write(r);
      const done = m.run("check");
      if (done.status !== 1 || !done.stderr.includes(want)) return `expected «${want}»: ${done.stderr}`;
    }
    const r = structuredClone(m.record);
    delete r.blocks[4].unit; r.units = [];
    m.write(r);
    const done = m.run("check");
    return done.status === 0 && warningsOf(done.stderr).includes(`${m.facts.script}: no unit says what this script does`)
      && !warningsOf(done.stderr).some((w) => w.includes("SKILL.md: no unit")) || done.stderr;
  });

test("each route of a skill comparison counts its rows by fate",
  "a loss among preserved rows is seen only when the page can say how many of each fate there are",
  () => {
    const { record, diff, beside } = skillComparisonFixture(), dir = fs.mkdtempSync(path.join(run, "fates-"));
    for (const [file, bytes] of Object.entries({ ...beside, "source.diff": diff })) fs.writeFileSync(path.join(dir, file), bytes);
    const counts = (r) => { const { errors, skillComparison } = check(r, parseDiff(diff), dir); return errors.length ? errors.join("; ") : JSON.stringify(skillComparison.routes[0].counts); };
    const one = counts(record);
    if (one !== JSON.stringify({ preserved: 1, moved: 1, changed: 1, lost: 1, unknown: 1 })) return one;
    const changed = structuredClone(record);
    changed.skillComparison.routes[0].obligations[0].fate = "changed";
    const two = counts(changed);
    return two === JSON.stringify({ preserved: 0, moved: 1, changed: 2, lost: 1, unknown: 1 }) || two;
  });

test("in a skill's review a key with a .skill variant reads as the variant, every other key as itself, and a code review never reads a variant",
  "the skill's words were chosen key by key in two mechanisms, a map in the printout and a ternary at each place in the page, and a place that missed one said code of a skill's text",
  () => {
    for (const language of ["en", "ru"]) {
      const skill = labelsOf({ language }, true), code = labelsOf({ language }), words = CATALOGS[language];
      const variants = Object.keys(words).filter((key) => key.endsWith(".skill") && Object.hasOwn(words, key.slice(0, -6)));
      if (variants.length < 15) return `${language}: only ${variants.length} variants`;
      const filled = (key) => words[key].replace("{n}", "N").replace("{m}", "M");
      const wrong = variants.filter((key) => skill(key.slice(0, -6), "N", "M") !== filled(key) || code(key.slice(0, -6), "N", "M") !== filled(key.slice(0, -6)));
      if (wrong.length) return `${language}: ${wrong.join(", ")}`;
      if (skill("verdict") !== words.verdict || skill("p.count.lines", 3, 4) !== code("p.count.lines", 3, 4)) return `${language}: a key with no variant changed`;
    }
    return labelsOf({ language: "ru" }, true)("units") === "Единицы" || "units";
  });

test("a skill's printout says text where a code review's says code, and a code review's printout keeps its words",
  "a review of a skill called its pages code: the units, a step at unchanged text and what was read without a run",
  () => {
    const m = meaningsAt((r) => {
      r.language = "ru";
      r.findings = [{ id: 1, title: "Выход 2 не объяснён", direction: "behavior", evidence: "read", at: "skills/demo/scripts/check.mjs:8", what: "Страница молчит.", shown_by: "Страница.", fix: "Сказать." }];
      r.mechanisms = [{ ...MECHANISM, name: "Проверка", units: ["check"], evidence: "read", findings: [1] }];
      r.routes.push({ title: "Прочесть описание", steps: [{ block: 1, role: "Называет навык." }, { at: "skills/demo/README.md:3", quote: "Upload only with the user's word.", role: "Повторяет правило.", via: "ссылка" }] });
    }), done = m.run("render");
    if (done.status !== 0) return done.stderr;
    const skill = done.stdout, words = ["прочитано, без запуска", "(неизменённый текст)", "Единицы: check"].filter((w) => !skill.includes(w));
    if (words.length || /Единицы кода|по коду, без запуска|неизменённый код/.test(skill)) return `skill printout: ${words} ${skill.match(/.*(?:Единицы кода|по коду|неизменённый код).*/)?.[0]}`;
    const code = withFlow((r) => { r.language = "ru"; r.mechanisms = [{ ...MECHANISM }]; });
    if (code.status !== 0) return code.stderr;
    return ["проверено по коду, без запуска", "(неизменённый код)", "Единицы кода: readArchive"].every((w) => code.stdout.includes(w)) || "the code review lost its words";
  });

process.exit(summarize(await runCases(TESTS), TESTS.length));
