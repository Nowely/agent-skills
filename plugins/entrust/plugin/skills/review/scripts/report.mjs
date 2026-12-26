#!/usr/bin/env node
// A review written as data: checked against its diff, printed as the report, and drawn as a page.
//
//   node report.mjs scaffold <diff> <review.json>   write the record's mechanical part: one block per run of changed lines
//   node report.mjs carry <previous/review.json> <review.json>   on a fresh scaffold, take over the previous record's blocks whose lines are unchanged
//   node report.mjs lines <diff | review.json>   print every changed line of a diff, or of a record's saved diff, with its address
//   node report.mjs witness <review.json>   fill each meaning's witness that has an address and no quote from the saved diff
//   node report.mjs comparisons <review.json> [<base-root> <head-root>]   emit the independent reader's source inventory as JSON
//   node report.mjs ground <review.json> <repo>   read every quote at its place in the repository, list the entry points
//                                          the changed code makes and the places outside the diff that cite its lines,
//                                          and save them beside the record for check and render
//   node report.mjs export <review.json> <answers.json>   write the owner's chat answers as the page's export,
//                                          decisions-<key>.json beside the record
//   node report.mjs check <review.json> [<repo>]    validate without writing HTML
//   node report.mjs render <review.json> [<repo>]   check the review; write <review>.html beside it and print the report
//
// It reads only the files it is given, anywhere; references/report-data.md tells the reviewer what to write.
// `render` refuses a review whose change map leaves a nonblank changed line out, puts one in two blocks, or names
// an id nothing defines, and lists every such fault: that every nonblank changed line belongs to one block is checked here,
// not taken on trust.

import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { address, blank, changedLines, numberOf, parseDiff } from "./diff.mjs";
import { comparisons } from "./comparisons.mjs";
import { candidatesOf, checkoutOf, citationsOf, cliEvidenceOf, driftOf, placeOf, GROUND, HEADING } from "./ground.mjs";
import { labelsOf, languageOf } from "./labels.mjs";
import { createSyntax } from "./highlight.mjs";
import { page } from "./page.mjs";
import { sourceSide } from "./skill-comparison.mjs";
import { choose, defer, empty, exportOf, itemsOf, progress, write } from "./decisions.mjs";
import { blockLines, check, compact, isSkillReview, keyOf, lineRead, modelOf, mechanismCounts, observationCurrent, ownerOf, routeMatrix, sameRevision, sourceOf, staleCarried, weightCountsText, weightOverview, ACTORS, ESTABLISHED, VERDICTS, PURPOSES, SHOTS } from "./review.mjs";

const cited = (ids) => ids?.length ? ` (${ids.join(", ")})` : "";
// What a block or unit rests on: its findings, or for a question the questions it waits on.
const grounds = (item) => cited(item.verdict === "question" ? item.questions.map((n) => `Q${n}`) : item.findings);

// Keep recorded comparison fields literal when the printout is read as Markdown.
const markdownText = (value) => String(value).replace(/[ \t]*[\r\n]+[ \t]*/g, " ")
  .replace(/[\\`*_{}\[\]<>#|~&]/g, (c) => `&#${c.charCodeAt(0)};`);
function witnessBlock(quote) {
  const width = [...quote.matchAll(/`+/g)].reduce((max, run) => Math.max(max, run[0].length + 1), 3);
  const fence = "`".repeat(width);
  return `  ${fence}\n  ${quote.replaceAll("\n", "\n  ")}\n  ${fence}`;
}

// The review in the shape SKILL.md gives the report. The full text carries the decision cards, the tradeoffs and
// the coverage limits: the critic and the verifier read this, not the page, so nothing analytical lives only in HTML.
function markdown(review, { blocks, requirements, units, target, mechanisms, scenarios, together, questions, screens, key, recordSha, purpose, carried, ground, skillComparison, meanings }, t) {
  const list = (items, line) => items?.length ? items.map(line) : [t("none")];
  const word = (kind, value) => t(`${kind}.${value}`), capital = (text) => text[0].toUpperCase() + text.slice(1);
  const coverageWord = (kind) => t(kind === "not_checked" ? "coverage.not-checked" : `coverage.${kind}`);
  const srcs = (sources) => (sources ?? []).map((s) => sourceOf(s, review).text).filter(Boolean).join("; ");
  // The checking agents read the whole card here, not the page.
  const questionText = (q, index) => {
    const n = index + 1;
    const lines = [`- Q${n} \`${q.at}\`: ${q.text} (${word("question.kind", q.kind)}${q.resolver ? `; ${q.resolver}` : ""})`];
    if (q.parent) lines.push(`  ${t("question.parent")}: Q${q.parent.question} (${q.parent.variants.join(", ")})`);
    if (q.context?.length) lines.push(`  ${t("question.context")}:`, ...q.context.map((c) => `  - ${c.text} (${srcs(c.sources)})`));
    if (q.variants?.length) lines.push(`  ${t("question.variants")}:${q.multiple ? ` ${t("p.choose-several")}` : ""}`, ...q.variants.flatMap((v) => [`  - ${v.id}: ${v.text}`,
      ...(v.consequences ?? []).map((c) => `    ${t("question.consequences")}: ${c.text} (${srcs(c.sources)})`)]));
    if (q.recommendation) lines.push(`  ${t("recommendation")}: ${q.recommendation.text}${q.recommendation.variant ? ` [${q.recommendation.variant}]` : q.recommendation.variants?.length ? ` [${q.recommendation.variants.join(", ")}]` : ""} (${srcs(q.recommendation.sources)}) — ${t("question.recommendation-note")}`);
    if (q.remainingEvidence?.length) lines.push(`  ${t("question.remaining-evidence")}: ${q.remainingEvidence.map((m) => `Q${m}`).join(", ")}`);
    if (q.zones?.length) lines.push(`  ${t("question.zones")}:`, ...q.zones.map((z) => `  - ${z.text} (${srcs(z.sources)})`));
    return lines.join("\n");
  };
  // the model's state in words; an unchecked one whose unchecked part is named says it once
  const state = (r) => [{ permission: () => t("permission"), fail: () => `${t("fails")}: ${r.broken.join(", ")}`, met: () => `${t("met")}, ${word("evidence", r.met)}`, unchecked: () => !r.not_checked && t("not-checked") }[r.state](),
    r.not_checked && `${t("not-checked")}: ${r.not_checked}`, r.untested.length && `${t("no-test")}: ${r.untested.join(", ")}`].filter(Boolean).join("; ");
  const unit = (u, status) => `- \`${u.name}${u.uses.length ? ` -> ${u.uses.join(", ")}` : ""}\`: ${u.jobs.join(", ")}. ${capital(status)}.${u.reason ? ` ${t("reason")}: ${u.reason}` : ""}`;
  const side = (s) => s ? `${t("edit")}: ${s.edit.join("; ")}. ${t("read")}: ${s.read ? s.read.join("; ") || t("nothing") : t("read-unlisted")}.` : t("as-now");
  const written = new Set(units.filter((u) => !u.existing).map((u) => u.name));
  const names = (label, ids) => ids?.length ? ` ${t(label)} ${ids.join(", ")}.` : "";
  // A run that confirms a step, a link or a check: the run and the quoted line that shows it, for the verifier to check.
  const evidenceKey = (list) => {
    const runs = list.map((s) => /^\/coverageStructured\/(\d+)$/.exec(String(s.ref ?? ""))).filter(Boolean)
      .map((m) => review.coverageStructured?.[+m[1]]).filter((c) => c?.kind === "ran");
    const head = review.passport?.head;
    return runs.some((c) => sameRevision(c.revision, head)) ? "p.flow.confirmed"
      : runs.some((c) => !c.revision || !head) ? "p.flow.confirmed-unknown" : "p.flow.confirmed-other";
  };
  const confirmed = (list) => list?.length ? ` (${t(evidenceKey(list))}: ${srcs(list)})` : "";
  // The routes that say who acts, side by side at the session's steps they share: each cell is the route's step there,
  // with the steps of the user, the agents and the scripts an edge joins to it, a return into it, its findings and
  // questions, and the run that confirms it.
  const matrix = routeMatrix(review);
  const actorWord = (actor) => t(`p.lane.${actor}`).toLowerCase();
  const cell = (route, c) => { const marks = [...c.users.map((k) => `${actorWord("user")} ${k + 1}`), ...c.agents.map((a) => `${a.name} ${a.k + 1}`), ...c.scripts.map((k) => `${actorWord("script")} ${k + 1}`),
    ...(c.back ? ["↩"] : []), ...(c.items ? [t.count("p.count.items", c.items)] : []), ...(c.confirmed ? [t(evidenceKey(route.steps[c.step].confirmedBy))] : [])];
    return `${c.step + 1}${marks.length ? ` (${marks.join("; ")})` : ""}`; };
  // The places outside the diff that cite its lines and that nothing in the record follows, by the file that cites.
  const loose = (ground?.citations?.list ?? []).filter((c) => !c.followed);
  const citing = [...loose.reduce((m, c) => m.set(c.file, [...(m.get(c.file) ?? []), c]), new Map())];
  const resultWord = (r) => ({ pass: t("check.result.pass"), fail: t("check.result.fail"), "could-not-run": t("check.result.could-not-run"), observed: t("check.result.observed") })[r];
  const skillSides = { before: "skill.compare.before", after: "skill.compare.after", searched: "skill.compare.searched" };
  // The meanings of the skill's pages, by block, and their totals: what each page holds, the lines two or more meanings
  // witness, and the meanings that run on past the block that owns their first line.
  const meaningLines = (b) => (meanings?.byBlock[b.id] ?? []).map((m) => `  - B${b.id}.${m.n} ${m.text} (${m.witnesses.map((w) => w.at).join(", ")})`);
  const meaningTotals = () => {
    const all = Object.entries(meanings.byBlock).flatMap(([id, list]) => list.map((m) => ({ m, b: blocks[id - 1] }))), times = new Map();
    for (const { m, b } of all) for (const n of m.lines) times.set(`${b.path}\n${n}`, (times.get(`${b.path}\n${n}`) ?? 0) + 1);
    const shared = [...times.values()].filter((n) => n > 1).length, past = all.filter(({ m, b }) => m.lines.some((n) => !b.added.includes(n))).length;
    return `${t("meanings")}: ${meanings.count}. ${meanings.files.map((f) => `${f.path}: ${t("meanings.page", f.count, f.cover)}`).join("; ")}. ${capital(t("meanings.shared", shared))}. ${capital(t("meanings.past", past))}.`;
  };
  const obligations = skillComparison ? [`## ${t("skill.compare")}`, t("skill.compare.note"), ...skillComparison.routes.flatMap((route) => [
    `### ${markdownText(route.currentTitle ?? route.previousTitle)}`,
    ...["before", "after"].map((key) => `${t(skillSides[key])}: ${markdownText(skillComparison[key].revision ?? t("p.compare.unknown"))} · ${t("passport.diffSha")} ${skillComparison[key].diff}`),
    `${t("skill.compare.reader")}: ${markdownText(route.reader)}`,
    `${t("skill.compare.second")}: ${route.secondRead ? `${markdownText(route.secondRead.by)} — ${markdownText(route.secondRead.note)}` : t("skill.compare.no-second")}`,
    `${t("skill.compare.limits")}: ${markdownText(route.limits)}`,
    ...route.obligations.flatMap((row) => [`- ${t(`skill.fate.${row.fate}`)}: ${markdownText(row.text)} — ${t("skill.compare.reason")}: ${markdownText(row.reason)}`,
      ...Object.entries(skillSides).flatMap(([key, label]) => row[key].map((s) => `  ${t(label)}: ${markdownText(s.at)}\n\n${witnessBlock(s.quote)}\n`))]),
  ]), ""] : [];
  return [
    ...(review.passport ? [`${t("passport")}: ${(review.passport.links ?? []).map((l) => `${l.label} (${l.url})`).join("; ")}${review.passport.links?.length ? "; " : ""}`
      + `${review.passport.repository} · ${t("passport.base")} ${markdownText(review.passport.base)} → ${t("passport.head")} ${markdownText(review.passport.head)} · ${t("passport.reviewed-at")} ${review.passport.reviewedAt}`, ""] : []),
    `## ${t("change")}`, [review.change.goal, review.change.why].filter(Boolean).join(" "), ...review.change.parts.map((part) => `- ${part}`),
    `${t("sources")}: ${review.change.sources.join("; ")}`,
    `${t("requirements")}:`, ...requirements.map((r) => `${r.id}. ${r.text} (${word("source", r.source)}${ESTABLISHED.has(r.source) ? "" : `, ${t("req.to-confirm")}`}; ${state(r)})${r.sources?.length ? ` — ${srcs(r.sources)}` : ""}${r.doubt ? ` ${t("reconsider")}: ${r.doubt}` : ""}`), "",
    // A route follows one behaviour through the code; the checking agents read its roles, links, stops and the tests
    // that confirm them here, and the verifier checks each confirmation against its run and its quoted assertion.
    ...(review.routes?.length ? [`## ${t("routes")}`, ...review.routes.flatMap((r) => [`### ${markdownText(r.title)}${r.kind === "states" ? ` (${t("route.states")})` : ""}${r.requirements?.length ? ` (${t("requirement").toLowerCase()} ${r.requirements.join(", ")})` : ""}`,
      ...(r.phases ?? []).map((p) => `- **${markdownText(p.title)}** (${t("p.phase.steps", p.steps.join(", "))}): ${markdownText(p.outcome)}`),
      ...r.steps.map((step, k) => `${k + 1}. ${step.block !== undefined ? `B${step.block} \`${blocks[step.block - 1]?.path}:${blocks[step.block - 1]?.where}\`` : `\`${step.at}\` «${step.quote}» (${t("route.unchanged")})`}: ${step.role}`
        + `${step.actor !== undefined ? ` ${t("route.actor")}: ${ACTORS.includes(step.actor) ? actorWord(step.actor) : step.actor}` : ""}${step.userWait ? ` · ${t("p.phase.wait")}` : ""}${step.value ? ` ${t("route.value")}: ${step.value}` : ""}${step.via ? ` ${t("route.via")}: ${step.via}` : ""}`
        + `${step.stops ? ` ${t("route.stops")}: ${step.stops.finding !== undefined ? step.stops.finding : `Q${step.stops.question}`}` : ""}`
        + `${step.findings?.length || step.questions?.length ? ` (${[...(step.findings ?? []).map(String), ...(step.questions ?? []).map((q) => `Q${q}`)].join(", ")})` : ""}${confirmed(step.confirmedBy)}`),
      ...(r.links ?? []).map((l) => `   ${l.from} → ${l.to}: ${l.via}${l.question !== undefined ? ` (Q${l.question})` : ""}${confirmed(l.confirmedBy)}`)]),
      ...(matrix ? [`${t("route.matrix")}: ${matrix.columns.map((b) => `B${b}`).join(", ")}`, ...matrix.rows.map((row) => `- ${markdownText(review.routes[row.route].title)}: ${row.cells
        .map((c, j) => `B${matrix.columns[j]} ${c ? cell(review.routes[row.route], c) : "—"}`).join(" · ")}`)] : []), ""] : []),
    ...obligations,
    ...(ground?.unlisted.length ? [`${t("ground.unlisted", ground.unlisted.length, ground.found)}:`, ...ground.unlisted.map((c) => `- ${c.kind} \`${c.name}\` \`${c.at}\`: ${c.quote}`), ""] : []),
    ...(ground?.cliMismatches?.length ? [`${t("ground.cli-title")}:`, ...ground.cliMismatches.map((m) =>
      `- ${t("ground.cli-mismatch", m.at, m.flag)}; ${t("ground.cli-options", m.scriptAt, m.options.join(", "))}${m.followed ? ` · ${t("p.ground.followed")}` : ""}\n\n${witnessBlock(m.quote)}`), ""] : []),
    // the other side: steps the script found no entry point for, which the verifier confirms by reading
    ...(ground?.unseen?.length ? [`${t("ground.unseen", ground.unseen.length, ground.steps)}:`, ...ground.unseen.map((u) => `- ${markdownText(review.routes[u.route].title)}, ${u.step + 1}. ${u.block ? `B${u.block} ` : ""}\`${u.block ? `${blocks[u.block - 1]?.path}:${blocks[u.block - 1]?.where}` : u.at}\`: ${review.routes[u.route].steps[u.step].role}`), ""] : []),
    // the places outside the diff that cite its lines and that the record does not follow, for the checking agents
    ...(citing.length ? [`${t("ground.citations", loose.length, ground.citations.found)}:`, ...citing.map(([f, list]) => `- \`${f}\` (${list.length}): ${list
      .map((c) => `${c.at.slice(f.length + 1)} → \`${c.cites}\`${c.beyond ? ` (${t("ground.beyond")})` : ""}`).join("; ")}`), ""] : []),
    `## ${t("verdict")}`, review.verdict, `${t("now")}: ${review.now}`, `${t("target")}: ${review.target}`, `${t("recommendation")}: ${review.recommendation}`,
    ...(review.steps ?? []).map((step, index) => `${index + 1}. ${step.text}${cited(step.findings)}`), "",
    `## ${t("findings")}`, ...list(review.findings, (f) => `### ${f.id}. ${f.title} (${word("direction", f.direction)}; ${word("evidence", f.evidence)})\n\`${f.at}\`: ${f.what}`
      + `${names("breaks", f.breaks)}${names("untested", f.untested)}\n${t("shown-by")}: ${f.shown_by}\n${t("fix")}: ${f.fix}\n`), "",
    `## ${t("ideas")}`, ...list(review.ideas, (idea) => `- ${idea.at ? `\`${idea.at}\`: ` : ""}${idea.title}: ${idea.text}`), "",
    ...(review.tradeoffs?.length ? [`## ${t("tradeoffs")}`, ...review.tradeoffs.map((x) => `- ${x.text} ${t("tradeoff.consequence")}: ${x.consequence} (${srcs(x.sources)})`), ""] : []),
    ...(review.checks?.length ? [`## ${t("checks")}`, t("checks-note"), ...review.checks.map((c, index) =>
      `${index + 1}. ${c.from ? `${t("from")}: ${c.from} ` : ""}${t("do")}: ${c.do.join("; ")} ${t("expect")}: ${c.expect}${c.requirements?.length ? ` (${t("requirement").toLowerCase()} ${c.requirements.join(", ")})` : ""}`
        + `${c.route ? ` (${c.route.step !== undefined ? t("route.of-check.step", c.route.route, c.route.step) : c.route.link !== undefined ? t("route.of-check.link", c.route.route, c.route.link) : t("route.of-check", c.route.route)})` : ""}${confirmed(c.confirmedBy)}`
        + (c.observations ?? []).map((o) => `\n   ${t("check.observed", o.by ?? t("check.owner"), o.revision ?? o.diff.slice(0, 12))}${observationCurrent(o, review) ? "" : ` (${t(o.diff === review.diff.sha256 ? "check.not-current" : "check.earlier")})`}: ${resultWord(o.result)}${o.conditions ? `; ${o.conditions}` : ""}${o.note ? ` — ${o.note}` : ""}`).join("")), ""] : []),
    ...(screens.length ? [`## ${t("screens")}`, ...screens.flatMap((s) => { const historical = s.provenance.startsWith("historical"); return [
      `- ${s.name}: ${SHOTS.filter((shot) => s[shot]).map((shot) => t(shot).toLowerCase()).join(", ") || t("no-pictures")}.${s.match ? ` ${t("matches")}` : ""}${historical ? ` (${t("screen.historical")}${s.revision ? ` @ ${s.revision}` : ""})` : ""}${historical && s.sources?.length ? ` (${srcs(s.sources)})` : ""}`,
      ...(s.differences ?? []).map((d) => `  - ${d.what}${d.why ? ` ${t("reason")}: ${d.why}` : ""}${d.finding === undefined ? "" : ` (${d.finding})`}`),
      ...(s.missing ? [`  - ${t("not-compared")}: ${s.missing}`] : [])]; }), ""] : []),
    ...(review.mechanisms?.length ? [`## ${t("mechanisms")}`, mechanismCounts(review).map(([change, count]) => `${word("change", change)}: ${count}`).join("; "), t("weight.limit"),
      ...(together ? [`${t("weight.together")} (${together.names.join(", ")}): ${weightOverview(together, t, languageOf(review)).map((row) => `${t(`weight.category.${row.kind}`)}: ${row.text}`).join("; ") || t("weight.unchanged")}`] : []),
      ...mechanisms.flatMap((m) => [
      `### ${m.name} (${word("change", m.change)}; ${word("evidence", m.evidence)})`,
      `${t("units")}: ${(m.units ?? []).join(", ") || t("none")}`,
      // The findings a mechanism names stand as related findings, never as an invented consequence of it.
      ...(m.findings?.length ? [`${t("findings")}: ${m.findings.join(", ")}`] : []),
      // Weight is printed for a mechanism whose blocks were named; the others have none to show.
      ...(m.weight ? [`${t("weight")}:`, ...(() => { const rows = weightOverview(m.weight, t, languageOf(review)); return rows.length
        ? rows.map(row => `${t(`weight.category.${row.kind}`)}: ${row.text}`) : [t("weight.unchanged")]; })(),
      ...(m.weight.shared.length ? [`${t("weight.exclusive")}: ${weightCountsText(m.weight.exclusive, t)}`] : []),
      ...m.weight.shared.map(s => `${t("weight.shared")} ${s.with.join(", ")}: ${weightCountsText({ [s.kind]: s }, t)} (B${s.block})`),
      `${t("weight.evidence")}: ${m.blocks.map(id => `B${id}`).join(", ")}`, t("weight.note")] : []),
      ...["purpose", "basis", "instead", "benefit", "cost", "decision"].filter((key) => m[key]).map((key) => `${t(key)}: ${m[key]}`), ""]) ] : []),
    `## ${t("structure")}`, ...list(units, (u) => unit(u, u.existing ? t("existing") : `${word("verdict", u.verdict)}${grounds(u)}`)),
    ...(target.length ? [`${t("target")}:`, ...target.map((u) => unit(u, t(u.existing ? "existing" : written.has(u.name) ? "from-change" : "to-write")))] : []), "",
    ...(scenarios.length ? [`## ${t("scenarios")}`, t("scenarios-note"), ...scenarios.map((s) => `${s.id}. ${s.change}${s.requirements.length ? ` (${t("requirement").toLowerCase()} ${s.requirements.join(", ")})` : ""}`
      + `\n   ${t("as-written")}: ${side(s.now)}\n   ${t("target")}: ${side(s.target)}${s.findings.length ? `\n   ${t("findings")}: ${s.findings.join(", ")}` : ""}`), ""] : []),
    // Every block with its description, verdict and reason, so the checking agents read what the page shows; the
    // lines stay on the page and in `lines`.
    `## ${t("map")}`, `${t("map-summary", blocks.length)} ${VERDICTS.map((v) => `${word("verdict", v)}: ${blocks.filter((b) => b.verdict === v).length}`).join("; ")}.`,
    `${t("purpose")}: ${PURPOSES.map((p) => `${t(`purpose.${p}`)} ${purpose.counts[p].blocks}`).join("; ")}. ${t("purpose.lines-note")}`,
    ...(meanings ? [meaningTotals()] : []),
    ...blocks.flatMap((b) => [`- B${b.id} \`${b.path}:${b.where}\`: ${b.does ? `${b.does} ` : ""}${b.serves.length ? `${t("serves")} ${b.serves.join(", ")}` : t("serves-nothing")}. ${capital(word("verdict", b.verdict))}${grounds(b)}${b.carried ? ` (${t("carried").toLowerCase()})` : ""}.${b.whole ? ` ${t("whole")}: ${b.whole}` : ""}`, ...meaningLines(b)]),
    ...requirements.filter((r) => !r.blocks.length).map((r) => `- ${t("requirement")} ${r.id}: ${t("no-block")}.`), "",
    ...(review.challenges?.length ? [`## ${t("challenges")}`, ...review.challenges.map((c, index) =>
      `${index + 1}. ${t(`challenger.${c.from}`)}: ${c.point} ${capital(t(`outcome.${c.outcome}`))}: ${c.note}${c.at ? ` (\`${c.at}\`)` : ""}`), ""] : []),
    `## ${t("questions")}`, ...list(review.questions, questionText), "",
    ...(review.replies?.length ? [`## ${t("replies")}`, ...review.replies.map((x, index) => `${index + 1}. ${x.place}: «${x.comment}» — ${x.text} (${srcs(x.sources)})`), ""] : []),
    `## ${t("coverage")}`,
    ...(carried?.length ? [`${t("carried")}: ${carried.map((id) => `B${id}`).join(", ")}`] : []),
    // the comparison pass, counted by outcome: what reached the author, what a source settled, what stays unchecked
    ...(Array.isArray(review.comparisonReview?.decisions) ? [t("comparison.count", review.comparisonReview.decisions.length,
      Object.entries({ ref: t("comparison.ref"), settled: t("comparison.settled"), unchecked: t("comparison.unchecked") })
        .map(([k, word]) => `${word} ${review.comparisonReview.decisions.filter((d) => d && Object.hasOwn(d, k)).length}`).join(", "))] : []),
    ...(review.coverageStructured ?? []).map((c) => `- ${coverageWord(c.kind)}: ${c.text}${c.revision ? ` @ ${c.revision}` : ""}${c.by ? `; ${t("coverage.by", c.by)}` : ""}${c.where ? `; ${t("coverage.where", c.where)}` : ""} (${srcs(c.sources)})`),
    review.coverage || t("none"), "",
    `${t("report-details")}: ${review.range} · ${key} · ${t("passport.diffSha")} ${review.diff?.sha256 ?? t("none")} · ${t("passport.record")} ${recordSha ?? t("none")}`,
  ].join("\n");
}

// What a script can know of a review before anyone reads the code: the diff's identity, saved beside the record, and
// one block per run of changed lines with nothing but context between, its lines already numbered. The reviewer
// writes the meaning: what each block does, what it serves and its verdict, and divides a block that holds two
// decisions. Every field left empty is a fault `check` names.
function scaffold(input, target) {
  const saved = target.replace(/(\.json)?$/, ".diff");
  for (const file of [target, saved]) if (fs.existsSync(file)) throw new Error(`${file} exists; scaffold writes a new record and never replaces one: to start over, delete ${path.basename(target)} and ${path.basename(saved)}`);
  const bytes = fs.readFileSync(input), files = parseDiff(bytes.toString("utf8")), digest = createHash("sha256").update(bytes).digest("hex");
  const blocks = files.flatMap((file) => file.hunks.flatMap((hunk) => {
    const runs = [[]], prose = /\.(md|markdown)$/i.test(file.path);
    // A run ends at unchanged context, and at a declaration: in code, a line at the margin after a blank changed
    // line; in Markdown, a heading, since a paragraph of prose is rarely a decision of its own.
    for (const line of hunk) {
      const run = runs.at(-1), last = run.at(-1);
      if (line.kind === "ctx") { if (run.length) runs.push([]); continue; }
      const starts = prose ? run.some((l) => !blank(l)) && HEADING.test(line.text) : last && blank(last) && !blank(line) && /^\S/.test(line.text);
      if (starts) runs.push([line]); else run.push(line);
    }
    return runs.filter((run) => run.some((line) => !blank(line))).map((run) => {
      const of = (kind) => compact(run.filter((l) => l.kind === kind).map(numberOf));
      return { path: file.path, ...(of("add") ? { added: of("add") } : {}), ...(of("del") ? { removed: of("del") } : {}), does: "", serves: [], verdict: "" };
    });
  }));
  fs.mkdirSync(path.dirname(path.resolve(target)), { recursive: true });
  fs.writeFileSync(saved, bytes);
  const review = { title: "", language: "en", range: "", diff: { file: path.basename(saved), sha256: digest },
    change: { goal: "", parts: [], sources: [] },
    verdict: "", now: "", target: "", recommendation: "", requirements: [], findings: [], units: [], mechanisms: [], blocks, challenges: [], coverage: "" };
  fs.writeFileSync(target, `${JSON.stringify(review, null, 2)}\n`);
  return { blocks: blocks.length, files: files.length, saved };
}

// A continuation: the new record's blocks whose changed lines read exactly as one of the previous record's blocks, in
// the same order and found once in each diff, take that block's description, unit, kind and requirements, and its
// meanings at the lines they now stand on. A block the previous record kept stays kept and is marked carried, not read
// again; one it did not keep is left to judge. The rest of the scaffold stays as it was, less the lines carried.
// Nothing is matched by a near likeness.
function carry(previousPath, target) {
  const prevBytes = fs.readFileSync(previousPath), prev = JSON.parse(prevBytes.toString("utf8"));
  const p = changeOf(prev, path.dirname(path.resolve(previousPath)));
  if (p.fault) throw new Error(`the previous record: ${p.fault}`);
  const review = JSON.parse(fs.readFileSync(target, "utf8")), dir = path.dirname(path.resolve(target)), cur = changeOf(review, dir);
  if (cur.fault) throw new Error(cur.fault);
  if (review.blocks.some((b) => b.verdict || b.does || b.carried) || review.previous) throw new Error(`${target} is not a fresh scaffold; carry runs right after scaffold, before any block is written`);
  const prevOwner = ownerOf(prev, p.files), curOwner = ownerOf(review, cur.files), key = (file, l) => `${file.path}\n${address(l)}`, taken = new Set();
  const carriedBlocks = [], moved = new Map();
  const uniqueStart = (lines, seq) => {
    let found = -1;
    for (let i = 0; i + seq.length <= lines.length; i++) {
      if (!seq.every((value, j) => lineRead(lines[i + j]) === value)) continue;
      if (found !== -1) return -1;
      found = i;
    }
    return found;
  };
  prev.blocks.forEach((b, i) => {
    const pf = p.files.find((f) => f.path === b.path), nf = cur.files.find((f) => f.path === b.path);
    if (!pf || !nf) return;
    const plines = changedLines(pf), at = plines.map((l, k) => prevOwner.get(key(pf, l)) === i ? k : -1).filter((k) => k >= 0);
    if (!at.length || at.at(-1) - at[0] + 1 !== at.length) return;
    const seq = at.map((k) => lineRead(plines[k]));
    if (uniqueStart(plines, seq) === -1) return;
    const nlines = changedLines(nf), start = uniqueStart(nlines, seq);
    if (start === -1) return;
    const run = nlines.slice(start, start + seq.length);
    if (run.some((l) => taken.has(key(nf, l)))) return;
    run.forEach((l, k) => { taken.add(key(nf, l)); if (l.kind === "add") moved.set(`${nf.path}\n${plines[at[k]].new}`, l.new); });
    const of = (kind) => compact(run.filter((l) => l.kind === kind).map(numberOf));
    carriedBlocks.push({ from: i + 1, at: [cur.files.indexOf(nf), start], block: { path: nf.path, ...(of("add") ? { added: of("add") } : {}), ...(of("del") ? { removed: of("del") } : {}),
      does: b.does ?? "", serves: b.serves ?? [], ...(b.unit ? { unit: b.unit } : {}), ...(b.kind ? { kind: b.kind } : {}), ...(b.verdict === "keep" ? { verdict: "keep", carried: true } : { verdict: "" }) } });
  });
  const rest = review.blocks.flatMap((b, j) => {
    const nf = cur.files.find((f) => f.path === b.path), mine = changedLines(nf).filter((l) => curOwner.get(key(nf, l)) === j && !taken.has(key(nf, l)));
    if (!mine.some((l) => !blank(l))) return [];
    const of = (kind) => compact(mine.filter((l) => l.kind === kind).map(numberOf));
    return [{ at: [cur.files.indexOf(nf), changedLines(nf).indexOf(mine[0])], block: { path: b.path, ...(of("add") ? { added: of("add") } : {}), ...(of("del") ? { removed: of("del") } : {}), does: "", serves: [], verdict: "" } }];
  });
  // A meaning comes with its block when every line it cites moved with a block carried over, each witness's lines
  // still one run; one that cites a line read anew — one that changed, or a changed neighbour's — is left for the
  // reviewer to write again, and listed.
  const dropped = [];
  for (const c of carriedBlocks) {
    const meanings = (prev.blocks[c.from - 1].meanings ?? []).flatMap((meaning, n) => {
      const witnesses = (meaning.witnesses ?? []).map((w) => {
        const p = placeOf(w.at ?? ""), lines = p ? Array.from({ length: p.to - p.from + 1 }, (_, k) => moved.get(`${p.path}\n${p.from + k}`)) : [];
        return lines.length && lines.every((line, k) => line === lines[0] + k) ? { ...w, at: `${p.path}:${lines[0]}${lines.length > 1 ? `-${lines.at(-1)}` : ""}` } : null;
      });
      if (witnesses.length && witnesses.every(Boolean)) return [{ ...meaning, witnesses }];
      dropped.push({ from: c.from, n: n + 1, text: meaning.text, at: (meaning.witnesses ?? []).map((w) => w.at) });
      return [];
    });
    if (meanings.length) c.block.meanings = meanings;
  }
  const ordered = [...carriedBlocks, ...rest].sort((x, y) => x.at[0] - y.at[0] || x.at[1] - y.at[1]);
  review.blocks = ordered.map((x) => x.block);
  // The structure tied to the blocks comes with them, its block numbers renumbered: units and target units as they were
  // named, a unit judged anew where the previous record did not keep it; mechanisms with the blocks that came over;
  // routes whose every step came over. What pointed at the previous findings or questions is left for this review.
  const renumber = new Map(ordered.map((x, i) => [x.from, i + 1]).filter(([from]) => from !== undefined));
  review.units = (prev.units ?? []).map(({ findings, questions, ...u }) => u);
  review.target_units = prev.target_units ?? [];
  review.mechanisms = (prev.mechanisms ?? []).map(({ findings, blocks, ...m }) => ({ ...m, ...(blocks ? { blocks: blocks.map((n) => renumber.get(n)).filter(Boolean) } : {}) }))
    .map((m) => m.blocks && !m.blocks.length && m.change !== "reused" ? (({ blocks, ...rest }) => rest)(m) : m);
  // A step at unchanged code comes over as it is; what pointed at the previous findings, questions and runs does not.
  const touched = new Set(cur.files.map((f) => f.path));
  const routes = (prev.routes ?? []).filter((r) => r.steps.every((s) => s.block === undefined ? !touched.has(String(s.at).replace(/:\d+$/, "")) : renumber.has(s.block)));
  if (routes.length) review.routes = routes.map((r) => ({ ...r,
    steps: r.steps.map(({ stops, confirmedBy, findings, questions, ...s }) => s.block === undefined ? s : { ...s, block: renumber.get(s.block) }),
    ...(r.links ? { links: r.links.map(({ question, confirmedBy, ...l }) => l) } : {}) }));
  // A carried block serves the previous record's requirements by their ids: they come with it, each still to be checked.
  // A source that pointed into the previous record by `ref` would name another entry here: it is left out, and a
  // requirement left with no source is refused until this review cites one again.
  const unsourced = [];
  review.requirements = (prev.requirements ?? []).map(({ id, text, source, sources, permission }) => {
    const kept = (sources ?? []).filter((x) => x?.ref === undefined);
    if (kept.length !== (sources ?? []).length) unsourced.push(id);
    return { id, text, source, ...(kept.length ? { sources: kept } : {}), ...(permission ? { permission } : {}) };
  });
  // A kept block is carried only while what it was kept for stands, as staleCarried says: in code, a skill's scripts
  // included, while its unit and what that uses, at any remove, are unchanged, and a block with no unit while its file
  // is; on a skill's Markdown page, while the lines its meanings cite stand together in carried blocks. The rest are
  // read again, until nothing more changes.
  review.previous = { record: path.relative(dir, path.resolve(previousPath)), sha256: createHash("sha256").update(prevBytes).digest("hex") };
  const prevRecord = { review: prev, files: p.files, owner: prevOwner };
  for (let again = true; again;) {
    const stale = staleCarried(review, cur.files, ownerOf(review, cur.files), prevRecord);
    again = stale.some(Boolean);
    stale.forEach((why, i) => { if (why) { const { carried, ...b } = review.blocks[i]; review.blocks[i] = { ...b, verdict: "" }; } });
  }
  // A unit with a block read again, changed or gone is judged again, its reason with it; one whose blocks all stand
  // keeps its verdict.
  const reread = new Set(review.blocks.filter((b) => b.carried !== true && b.unit).map((b) => b.unit)), ownerNow = ownerOf(review, cur.files);
  const standing = new Set(review.blocks.map((b, i) => b.carried === true ? `${b.path}\n${blockLines(cur.files, ownerNow, i, b.path)}` : null).filter(Boolean));
  prev.blocks.forEach((b, i) => { if (b.unit && !standing.has(`${b.path}\n${blockLines(p.files, prevOwner, i, b.path)}`)) reread.add(b.unit); });
  review.units = review.units.map((u) => u.existing || (u.verdict === "keep" && !reread.has(u.name)) ? u : { ...u, verdict: "", reason: "" });
  fs.writeFileSync(target, `${JSON.stringify(review, null, 2)}\n`);
  const kept = review.blocks.filter((b) => b.carried).length;
  return { kept, judge: carriedBlocks.length - kept, fresh: rest.length, routes: [routes.length, (prev.routes ?? []).length], unsourced,
    meanings: review.blocks.reduce((sum, b) => sum + (b.meanings?.length ?? 0), 0), dropped: dropped.map((d) => ({ ...d, block: renumber.get(d.from) })) };
}

// The quotes a reviewer leaves to the script: each witness of a meaning with an address and no quote takes its full lines
// from the new side of the saved diff, read after the digest check. A quote that is there stays as it is; an address
// that side does not hold refuses the record, and nothing is written.
function witness(target) {
  const review = JSON.parse(fs.readFileSync(target, "utf8")), { files, fault } = changeOf(review, path.dirname(path.resolve(target)));
  if (fault) throw new Error(fault);
  const head = sourceSide(files, "new"), refused = [];
  let filled = 0, kept = 0;
  (Array.isArray(review.blocks) ? review.blocks : []).forEach((block, i) => (Array.isArray(block?.meanings) ? block.meanings : []).forEach((meaning, j) =>
    (Array.isArray(meaning?.witnesses) ? meaning.witnesses : []).forEach((w, k) => {
      if (w?.at === undefined) return;
      if (w.quote !== undefined) { kept++; return; }
      const p = typeof w.at === "string" ? placeOf(w.at) : null, side = p && p.to >= p.from && head.lines(p.path);
      const lines = side ? Array.from({ length: p.to - p.from + 1 }, (_, n) => side[p.from - 1 + n]) : [null];
      if (lines.some((line) => typeof line !== "string")) refused.push(`block ${i + 1} meaning ${j + 1} witness ${k + 1}: ${w.at}`);
      else { w.quote = lines.join("\n"); filled++; }
    })));
  if (refused.length) throw new Error(`The new side of the saved diff does not hold these ${refused.length} addresses, and nothing was written:\n${refused.map((r) => `- ${r}`).join("\n")}`);
  fs.writeFileSync(target, `${JSON.stringify(review, null, 2)}\n`);
  return { filled, kept };
}

// The diff a record judges is the copy saved beside it, checked against its digest.
function changeOf(review, directory) {
  if (review.diff === undefined) return { files: [], fault: "the record has no saved diff" };
  const file = path.resolve(directory, String(review.diff?.file ?? ""));
  if (!review.diff?.file || !fs.existsSync(file)) return { files: [], fault: `the saved diff "${review.diff?.file ?? ""}" is not beside the record` };
  const bytes = fs.readFileSync(file);
  if (createHash("sha256").update(bytes).digest("hex") !== review.diff.sha256)
    return { files: [], fault: `the saved diff "${review.diff.file}" is not the one this record was scaffolded from; scaffold a new record for another change` };
  return { files: parseDiff(bytes.toString("utf8")) };
}

// The answers the owner gave in the chat, written as the page would export them: `answers` maps an item's key (q3, f2,
// i1) to {variant}, {variants}, {option}, {text} or {deferred: reason}. The digests and the key come from the record's
// bytes and its saved diff; a key, variant or option the record does not hold, or an answer to an item its parent
// retires, writes nothing. The file is the one the page downloads; one already there with other content stays.
function exportAnswers(recordPath, answersPath) {
  const bytes = fs.readFileSync(recordPath), review = JSON.parse(bytes.toString("utf8")), directory = path.dirname(path.resolve(recordPath));
  const { fault } = changeOf(review, directory);
  if (fault) throw new Error(fault);
  const given = JSON.parse(fs.readFileSync(answersPath, "utf8"));
  const items = itemsOf({ questions: (review.questions ?? []).map((q, i) => ({ ...q, id: i + 1 })), findings: review.findings ?? [], ideas: review.ideas ?? [] });
  // which kinds of item each form answers; text and a deferral answer any
  const FORMS = { variant: ["decision"], variants: ["decision"], option: ["finding", "idea"], text: null, deferred: null };
  let state = empty();
  const faults = [];
  for (const [key, answer] of Object.entries(given ?? {})) {
    const item = items.find((i) => i.key === key), [form, ...more] = Object.keys(answer ?? {});
    if (!item) { faults.push(`${key}: the record holds no such item`); continue; }
    if (!(form in FORMS) || more.length) { faults.push(`${key}: an answer is one of ${Object.keys(FORMS).map((f) => `{${f}}`).join(", ")}`); continue; }
    if (FORMS[form] && !FORMS[form].includes(item.kind)) { faults.push(`${key} is a ${item.kind}, which takes no ${form}`); continue; }
    if (form === "variants" && !item.multiple) { faults.push(`${key} takes one variant, not several`); continue; }
    if (!String(answer[form] ?? "").trim()) { faults.push(`${key}: the ${form} is empty`); continue; }
    try {
      const was = state;
      if (form === "variant" || form === "option") state = choose(items, state, key, answer[form]);
      else if (form === "variants") for (const id of [].concat(answer.variants)) state = choose(items, state, key, id);
      else state = (form === "text" ? write : defer)(items, state, key, answer[form]);
      if (state === was) faults.push(`${key}: not answered, since its parent's answer retires it`);
    } catch (error) { faults.push(error.message); }
  }
  if (faults.length) throw new Error(`No export written; fix these ${faults.length} in ${answersPath}:\n${faults.map((f) => `- ${f}`).join("\n")}`);
  const key = keyOf(review), target = path.join(directory, `decisions-${key}.json`);
  const payload = exportOf(items, state, { recordSha: createHash("sha256").update(bytes).digest("hex"), diffSha: review.diff.sha256, key,
    title: review.title, range: review.range, revision: review.passport?.head ?? null });
  const text = JSON.stringify(payload, null, 2);
  if (fs.existsSync(target) && fs.readFileSync(target, "utf8") !== text) throw new Error(`${target} is there with other answers, such as the page's export: move it away to write this one`);
  fs.writeFileSync(target, text);
  return { target: path.join(path.dirname(recordPath), path.basename(target)), progress: progress(items, state) };
}

const [command, argument] = process.argv.slice(2);
try {
  if (command === "scaffold" && argument && process.argv[4]) {
    const made = scaffold(argument, process.argv[4]);
    console.log(`${process.argv[4]}: ${made.blocks} blocks over ${made.files} files; the diff is saved as ${made.saved}. Fill in \`range\` (how the diff was obtained and the state its files are read at; read them there), the change's sources, and each block's verdict, what it serves and what it does and why; divide a block that holds two decisions; then run check.`);
  } else if (command === "carry" && argument && process.argv[4]) {
    const made = carry(argument, process.argv[4]);
    console.log(`${process.argv[4]}: ${made.kept} kept blocks carried unchanged, not to be read again; ${made.judge} blocks of the previous record to judge again, their descriptions kept — not kept before, or kept for what changed: in code, a unit or file; on a skill's page, lines a meaning cites; ${made.fresh} blocks new or changed.${made.meanings ? ` ${made.meanings} meanings came with their blocks, at the lines they now stand on.` : ""}${made.dropped.length ? ` Not carried, since a line each cites was read anew; write each again in its block: ${made.dropped.map((d) => `B${d.block} «${d.text}» (B${d.from}.${d.n} of the previous record, at ${d.at.join(", ")})`).join("; ")}.` : ""}${made.unsourced.length ? ` Requirements ${made.unsourced.join(", ")} lost sources that pointed into the previous record; cite them again.` : ""} The previous requirements, units, target units, mechanisms and ${made.routes[0]} of ${made.routes[1]} routes came with them, renumbered; check each again — requirements come without met or doubt, units not kept without a verdict — and add what the export's answers make, with new ids.`);
  } else if (command === "comparisons" && argument && [4, 6].includes(process.argv.length)) {
    const review = JSON.parse(fs.readFileSync(argument, "utf8"));
    const { files, fault } = changeOf(review, path.dirname(path.resolve(argument)));
    if (fault) throw new Error(fault);
    const inventory = comparisons(review, files, process.argv[4], process.argv[5]);
    console.log(JSON.stringify(inventory, null, 2));
  } else if (command === "export" && argument && process.argv[4]) {
    const { target, progress: p } = exportAnswers(argument, process.argv[4]);
    console.log(`${target}: the owner's answers as the page's export, ${p.done} of ${p.total} items answered, ${p.open} open, ${p.deferred} deferred. A review of the next revision copies it to previous/export.json.`);
  } else if (command === "witness" && argument) {
    const made = witness(argument);
    console.log(`${argument}: ${made.filled} quotes written from the saved diff; ${made.kept} quotes that were there left as they were. Run check.`);
  } else if (command === "lines" && argument) {
    // A record's own diff when given a record, so the addresses are the ones its check reads.
    const files = argument.endsWith(".json") ? (({ files, fault }) => { if (fault) throw new Error(fault); return files; })(
      changeOf(JSON.parse(fs.readFileSync(argument, "utf8")), path.dirname(path.resolve(argument)))) : parseDiff(fs.readFileSync(argument, "utf8"));
    for (const file of files) console.log([file.path, ...changedLines(file).map((l) => `  ${address(l).padEnd(6)} ${l.text}`)].join("\n"));
  } else if (command === "ground" && argument && process.argv[4]) {
    const review = JSON.parse(fs.readFileSync(argument, "utf8")), directory = path.dirname(path.resolve(argument)), repo = path.resolve(process.argv[4]);
    const { files, fault } = changeOf(review, directory);
    if (fault) throw new Error(fault);
    if (!fs.existsSync(repo) || !fs.statSync(repo).isDirectory()) throw new Error(`${process.argv[4]} is not a directory: give the checkout at the reviewed state`);
    // The checkout at its commit: every line the diff adds must stand there, or this is not the reviewed state.
    const checkout = checkoutOf(repo), drift = driftOf(files, checkout, review.passport?.head);
    if (drift) throw new Error(`${checkout.root}${checkout.sha ? ` at ${checkout.sha.slice(0, 12)}` : ""} is not the reviewed state: ${drift}. Check out the reviewed head and run ground again`);
    if (!checkout.sha) console.error(`warning: ${checkout.root} is no git checkout: its files are read as they are now, and no callers or citations of its lines are listed`);
    if (!review.passport?.head && files.every((f) => !f.hunks.flat().some((l) => l.kind === "add"))) console.error("warning: the diff has no added lines and names no reviewed head; the checkout's revision is not established");
    const cites = citationsOf(files, checkout), { mismatches: cliMismatches } = cliEvidenceOf(files, checkout);
    fs.writeFileSync(path.join(directory, GROUND), `${JSON.stringify({ diff_sha256: review.diff.sha256, repo: checkout.root, sha: checkout.sha, candidates: candidatesOf(files, checkout),
      ...(cites ? { citations: cites.citations, citations_more: cites.more } : {}), ...(cliMismatches.length ? { cliMismatches } : {}) }, null, 1)}\n`);
    const { errors, warnings, ground } = check(review, files, directory, checkout.root);
    for (const warning of warnings) console.error(`warning: ${warning}`);
    if (errors.length) console.error(`Fix these ${errors.length} and run check again:\n${errors.map((e) => `- ${e}`).join("\n")}`);
    const c = ground?.citations;
    console.log(`${GROUND}: ${ground?.found ?? 0} places found in the changed code, ${ground?.unlisted.length ?? 0} on no route; ${ground?.unseen?.length ?? 0} of ${ground?.steps ?? 0} route steps in production code it did not find; `
      + `${c ? `${c.found}${c.more ? ` (and ${c.more} more not listed)` : ""} places outside the diff cite its lines, ${c.beyond} past the end of a file, ${c.list.filter((x) => !x.followed).length} followed by nothing in the record; ` : ""}`
      + `${ground?.checked ?? 0} quotes read at their places, ${ground?.skipped ?? 0} not read (another revision, a base line, or no file).`);
    process.exit(errors.length ? 1 : 0);
  } else if (["render", "check"].includes(command) && argument) {
    const bytes = fs.readFileSync(argument), review = JSON.parse(bytes.toString("utf8")), directory = path.dirname(path.resolve(argument));
    const trustedRepo = process.argv[4] ? path.resolve(process.argv[4]) : undefined;
    const { files, fault } = changeOf(review, directory), { errors, warnings = [], owner, ground = null, checkout, skillComparison, meanings = null } = fault
      ? { errors: [fault], owner: new Map() } : check(review, files, directory, trustedRepo);
    if (errors.length) {
      console.error(`The review does not match the diff; fix these ${errors.length} and check again:\n${errors.map((e) => `- ${e}`).join("\n")}`);
      process.exit(1);
    }
    // The record's identity is computed from its bytes, never stored in it; the page and the printout carry it.
    const model = { ...modelOf(review, files, owner, directory), recordSha: createHash("sha256").update(bytes).digest("hex"), ground, skillComparison, meanings };
    for (const warning of warnings) console.error(`warning: ${warning}`);
    // One verdict over a large block is where a needless part hides: the check cannot see decisions, only size. A block
    // that says in "whole" why it is one decision is not warned of; the printout carries the reason to the critic. Nor
    // is one with meanings, which lists its parts.
    for (const b of model.blocks.filter((b) => b.verdict === "keep" && !b.whole && !b.meanings && b.weightLines.added + b.weightLines.removed >= 40))
      console.error(`warning: block ${b.id} (${b.path} ${b.where}) keeps ${b.weightLines.added + b.weightLines.removed} lines under one verdict; divide it, or say in "whole" why it is one decision`);
    for (const [ids, what] of [[model.unasked.unlinked, "serve no requirement"], [model.unasked.assumed, "serve only requirements to confirm"]])
      if (ids.length) console.error(`warning: kept blocks ${ids.join(", ")} ${what}; name what each serves, or make it a question or an idea for the owner`);
    for (const u of model.units.filter((u) => u.verdict === "keep" && u.blocks.some((b) => b.verdict !== "keep")))
      console.error(`warning: unit ${u.name} is kept, and its blocks ${u.blocks.filter((b) => b.verdict !== "keep").map((b) => b.id).join(", ")} are not; say what the unit's verdict leaves open`);
    if (command === "check") { console.log("Review data matches the diff."); process.exit(0); }
    const target = argument.replace(/(\.json)?$/, ".html");
    // One Shiki highlighter per render: the page receives ready spans and CSS, and the HTML loads nothing.
    const syntax = await createSyntax(files);
    const cliContracts = checkout && !driftOf(files, checkout, review.passport?.head) ? cliEvidenceOf(files, checkout).contracts : undefined;
    fs.writeFileSync(target, page(review, files, model, { syntax, directory, cliContracts }));
    console.log(`${markdown(review, model, labelsOf(review, isSkillReview(files)))}\n\n${labelsOf(review)("page")}: ${target}`);
  } else {
    console.error("usage: report.mjs scaffold <diff> <review.json> | report.mjs carry <previous/review.json> <review.json> | report.mjs lines <diff | review.json> | report.mjs witness <review.json> | report.mjs export <review.json> <answers.json> | report.mjs ground <review.json> <repo> | report.mjs comparisons <review.json> [<base-root> <head-root>] | report.mjs check <review.json> [<repo>] | report.mjs render <review.json> [<repo>]");
    process.exit(2);
  }
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
