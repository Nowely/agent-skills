// Builds mockups.html beside this script from the review record, rnd's files at 08ee1d4 and review's page.css.
// Every citation is checked here: the cited line range must hold the expected words, or the build stops (exit 1).
// Reads only; writes only mockups.html beside itself.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = "/home/user/agent-skills";
const RUN = path.resolve(here, "..", "review");
const RND = `${REPO}/plugins/entrust/plugin/skills/rnd`;
const R = JSON.parse(fs.readFileSync(`${RUN}/review.json`, "utf8"));
const CSS = fs.readFileSync(`${REPO}/plugins/entrust/plugin/skills/review/scripts/page/page.css`, "utf8");

const FILES = {
  "SKILL.md": `${RND}/SKILL.md`,
  "writing.md": `${RND}/references/writing.md`,
  "reflection.md": `${RND}/references/reflection.md`,
  "research.md": `${RND}/references/research.md`,
  "check.mjs": `${RND}/scripts/check.mjs`,
  "DECISIONS.md": `${REPO}/plugins/entrust/DECISIONS.md`,
  "ISSUES.md": `${REPO}/plugins/entrust/ISSUES.md`,
  "check-skill.mjs": `${REPO}/plugins/entrust/plugin/skills/claude/scripts/check-skill.mjs`,
  "skills.test.mjs": `${REPO}/scripts/skills.test.mjs`,
  "external.md": `${REPO}/plugins/entrust/plugin/skills/claude/references/external.md`,
  "AGENTS.md": `${REPO}/AGENTS.md`,
};
const TEXT = Object.fromEntries(Object.entries(FILES).map(([k, f]) => [k, fs.readFileSync(f, "utf8").split("\n")]));
const lines = (f, a, b = a) => TEXT[f].slice(a - 1, b).join("\n");
let cites = 0;
const checked = (f, a, b, expect) => {
  const t = lines(f, a, b).split("\n").map((l) => l.replace(/^\s*\/\/\s?/, "")).join(" ").replace(/\s+/g, " ");
  for (const e of [].concat(expect ?? [])) if (!t.includes(e)) throw new Error(`${f}:${a}-${b} does not hold «${e}»`);
  cites++;
};
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// a citation chip: file:line, the line's text in its title; the expected words must stand there
const c = (f, a, b = a, expect) => {
  checked(f, a, b, expect);
  return `<span class="mk-cite" title="${esc(lines(f, a, b))}">${esc(f)}:${a}${b !== a ? "-" + b : ""}</span>`;
};
// compact form for narrow cells: ":101" for SKILL.md, "file:101" otherwise
const cs = (f, a, b = a, expect) => { checked(f, a, b, expect);
  return `<span class="mk-cite" title="${esc(f)}:${a}${b !== a ? "-" + b : ""} — ${esc(lines(f, a, b))}">${f === "SKILL.md" ? "" : esc(f.replace(/\.md$/, "")) }:${a}${b !== a ? "-" + b : ""}</span>`; };
const q = (f, a, b, words) => { checked(f, a, b, words); return `«${esc(words)}» ${c(f, a, b)}`; };

// provenance badges
const P = {
  rec: `<span class="pv rec" title="поле записи ревью review.json">запись ревью</span>`,
  text: `<span class="pv text" title="строка текста rnd на 08ee1d4">текст rnd</span>`,
  code: `<span class="pv code" title="строка кода check.mjs на 08ee1d4">код</span>`,
  g1: `<span class="pv g1" title="вывел составитель макета из названных строк; уровень 1, не сессия">чтение макета</span>`,
  empty: `<span class="pv empty" title="нужен разбор, которого никто не делал">пусто</span>`,
  repo: `<span class="pv repo" title="запись репозитория: DECISIONS.md или ISSUES.md">запись репо</span>`,
};
const EMPTY = (why) => `<span class="mk-empty" title="${esc(why)}">— ${esc(why)}</span>`;

// the record
const F = Object.fromEntries(R.findings.map((f) => [f.id, f]));
const B = (n) => R.blocks[n - 1];
const DIR = { necessity: "необходимость", behavior: "поведение", design: "архитектура", tests: "тесты" };
const EV = { ran: "выполнено и проверено", read: "проверено по коду, без запуска", judgment: "оценка" };
const QK = { decision: "Выбор", fact: "Уточнить факт", evidence: "Получить доказательство" };
const VERD = { keep: ["neutral", "оставить"], fix: ["warn", "исправить"], question: ["q", "вопрос"], remove: ["bad", "удалить"] };
const vtag = (v) => `<span class="tag verdict ${VERD[v][0]}">Ревьюер: <b>${VERD[v][1]}</b></span>`;
const blocksOf = (kind, id) => R.blocks.map((b, i) => [b, i + 1]).filter(([b]) => kind === "f" ? (b.findings ?? []).includes(id) : (b.questions ?? []).includes(id)).map(([, n]) => n);
const fchip = (id) => `<a class="chip" title="${inline(F[id].title)}">F${esc(id)}</a>`;
const qchip = (n) => `<a class="chip" title="${esc(R.questions[n - 1].text)}">Q${n}</a>`;
const ichip = (n) => `<a class="chip" title="${esc(R.ideas[n - 1].title)}">I${n}</a>`;
const clip = (s, n) => (s.length > n ? s.slice(0, n).replace(/\s+\S*$/, "") + " …" : s);
const short = (p) => p.replace("plugins/entrust/plugin/skills/rnd/", "");

// Markdown of rnd, inline only: code, bold, links (own pages blue, another skill violet)
const inline = (s) => esc(s)
  .replace(/`([^`]+)`/g, (m, x) => `<code>${x}</code>`)
  .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, t, d) => `<a class="mk-link ${d.startsWith("../") ? "other" : "own"}" title="${d}">${t}<span class="mk-dest">↗ ${d.replace(/^references\//, "").replace(/^\.\.\//, "")}</span></a>`);
function prose(f, a, b) {
  const out = []; let cur = null;
  const flush = () => { if (cur) out.push(cur.tag === "li" ? `<li>${cur.html}</li>` : `<p${cur.n ? ` class="mk-step"` : ""}>${cur.n ? `<span class="mk-num">${cur.n}</span>` : ""}${cur.html}</p>`); cur = null; };
  for (const raw of TEXT[f].slice(a - 1, b)) {
    const t = raw.trim();
    if (!t) { flush(); continue; }
    let m;
    if ((m = /^##\s+(.*)$/.exec(t))) { flush(); out.push(`<h4 class="mk-h">${inline(m[1])}</h4>`); continue; }
    if ((m = /^(\d+)\.\s+(.*)$/.exec(t))) { flush(); cur = { tag: "p", n: m[1], html: inline(m[2]) }; continue; }
    if ((m = /^-\s+(.*)$/.exec(t))) { flush(); cur = { tag: "li", html: inline(m[1]) }; continue; }
    if (!cur) cur = { tag: "p", html: inline(t) }; else cur.html += " " + inline(t);
  }
  flush();
  return out.join("").replace(/(<li>.*?<\/li>)+/gs, (m) => `<ul class="mk-ul">${m}</ul>`);
}

// the page shell around a frame: masthead and tab bar as review's page draws them
const KICKER = `<div class="kicker"><span>Ревью кода</span><span class="sep">/</span><span>5 файлов (5 новых)</span><span class="sep">·</span><span>+1 009 −0 строк</span><span class="sep">·</span><span>126 блоков</span></div>`;
const shell = (tab, body) => `
<div class="mk-screen">
  <header class="masthead"><div class="mh-main">${KICKER}<h1>${esc(R.title)}</h1></div>
    <div class="mh-right"><button class="btn sm">Экспорт ответов</button></div></header>
  <div class="tabbar"><div class="tabbar-in"><div class="tabs">
    ${[["summary", "Сводка", ""], ["decisions", "Решения", 39], ["diff", "Diff", 37], ["details", "Подробности", ""]].map(([id, t, n]) =>
      `<button class="tab" aria-selected="${id === tab}">${t}${n ? `<span class="count">${n}</span>` : ""}</button>`).join("")}
  </div><div class="tb-right"><span class="progress">Решено 0 из 35 <span class="pbar"><span style="width:0"></span></span></span><span class="progress">Просмотрено файлов: 0 из 5</span></div></div></div>
  ${body}
</div>`;
const frame = (id, letter, title, data, empty, body) => `
<section class="mk" id="mk-${id}">
  <div class="mk-band"><b>макет ${letter}</b> · ${title}
    <div class="mk-src"><span><b>данные:</b> ${data}</span><span><b>пусто:</b> ${empty}</span></div></div>
  ${body}
</section>`;

// ---------------------------------------------------------------- (a) the route-by-step matrix
const STEPNAMES = { 1: [84, "Read the repository's agent instructions"], 2: [86, "Plan, then wait."], 3: [103, "Copy, then edit."], 4: [106, "Check the format"],
  5: [110, "Have the text read fresh"], 6: [112, "Run the gate"], 7: [119, "Have the dispositions read"], 8: [124, "Reflect"], 9: [131, "Report"] };
const STEPBLOCKS = { 1: [26], 2: [27, 28, 29, 30, 31, 32, 33], 3: [34], 4: [35], 5: [36], 6: [37], 7: [38], 8: [39], 9: [40] };
// items the page places on a step's blocks: the blocks that name them, else the block owning the line of `at`
const owner = (at) => { const m = /rnd\/SKILL\.md:(\d+)/.exec(at); if (!m) return null; const ln = +m[1];
  const i = R.blocks.findIndex((b) => b.path.endsWith("rnd/SKILL.md") && b.added.split(/,\s*/).some((r) => { const [x, y = x] = r.split("-").map(Number); return ln >= x && ln <= y; }));
  return i < 0 ? null : i + 1; };
const itemsOn = (n) => {
  const f = R.findings.filter((x) => (B(n).findings ?? []).includes(x.id) || (!blocksOf("f", x.id).length && owner(x.at) === n)).map((x) => x.id);
  const qs = R.questions.map((x, i) => i + 1).filter((k) => (B(n).questions ?? []).includes(k) || (!blocksOf("q", k).length && owner(R.questions[k - 1].at) === n));
  const is = R.ideas.map((x, i) => i + 1).filter((k) => owner(R.ideas[k - 1].at) === n);
  return { f, qs, is };
};
const stepItems = Object.fromEntries(Object.entries(STEPBLOCKS).map(([s, bs]) => {
  const all = bs.map(itemsOn); return [s, { f: [...new Set(all.flatMap((x) => x.f))], qs: [...new Set(all.flatMap((x) => x.qs))], is: [...new Set(all.flatMap((x) => x.is))] }];
}));
const itemChips = (it) => [...it.f.map(fchip), ...it.qs.map(qchip), ...it.is.map(ichip)].join(" ") || `<span class="muted">—</span>`;

const AG = { fresh: ["СЧ", "свежий читатель", 57], disp: ["ЧД", "читатель dispositions", 58], rule: ["КП", "критик правила", 59], eval: ["ОП", "оценщик, затем подтверждающий", 60],
  audit: ["А", "аудитор", 61], req: ["ЧЗ", "читатель запроса", 62], priv: ["ЧП", "читатель приватности", 63], lens: ["Л", "линза (offer)", 64] };
for (const [, [, , ln]] of Object.entries(AG)) checked("SKILL.md", ln, ln, "|");
const ag = (k, cond) => `<span class="mk-ag${cond ? " cond" : ""}" title="${esc(AG[k][1])}: ${esc(lines("SKILL.md", AG[k][2]))}">${AG[k][0]}</span>`;

// cell: [state, agents, marks]; state on | cond | off | loop
const ROUTES_ = 0;
const ROUTES = [
  { name: "Create", sub: "переписывание", cite: cs("SKILL.md", 18, 18, "a rewrite: all"), cells: {
    1: ["on"], 2: ["on", "", "wait"], 3: ["on", ag("lens", 1)], 4: ["on", "", "fmt"], 5: ["on", ag("fresh")], 6: ["on", "", "gate"], 7: ["cond", ag("disp", 1), "ask rerun"], w: ["off"], 8: ["on", ag("req") + ag("audit") + ag("lens", 1), "re46"], 9: ["on"] }, sess: null },
  { name: "Create", sub: "новый навык", cite: cs("SKILL.md", 18, 18, "a new skill: all but 6 and 7"), cells: {
    1: ["on"], 2: ["on", "", "wait"], 3: ["on"], 4: ["on", "", "fmt"], 5: ["on", ag("fresh")], 6: ["off"], 7: ["off"], w: ["off"], 8: ["on", ag("req") + ag("audit") + ag("lens", 1), "re4"], 9: ["on"] }, sess: null },
  { name: "Change", sub: "", cite: cs("SKILL.md", 19, 19, "| all |"), cells: {
    1: ["on"], 2: ["on", "", "wait"], 3: ["on", ag("lens", 1)], 4: ["on", "", "fmt"], 5: ["cond", ag("fresh", 1)], 6: ["on", "", "gate"], 7: ["cond", ag("disp", 1), "ask rerun"], w: ["off"], 8: ["on", ag("req") + ag("audit") + ag("lens", 1), "re46"], 9: ["on"] }, sess: null, sel: 8 },
  { name: "Repair", sub: "", cite: cs("SKILL.md", 20, 20, "1, 3, 4, 6, 9"), cells: {
    1: ["on"], 2: ["loop"], 3: ["on"], 4: ["on", "", "fmt"], 5: ["off"], 6: ["on", "", "gate"], 7: ["off"], w: ["off"], 8: ["off"], 9: ["on"] }, sess: "нет" },
  { name: "Research", sub: "", cite: cs("SKILL.md", 21, 21, "1, 2, the work by"), cells: {
    1: ["on"], 2: ["on", "", "wait"], 3: ["off"], 4: ["off"], 5: ["off"], 6: ["off"], 7: ["off"], w: ["on", ag("rule", 1) + ag("eval", 1), "", "research.md"], 8: ["on", ag("audit") + ag("lens", 1), "noreq"], 9: ["on"] }, sess: "нет" },
  { name: "Retro", sub: "", cite: cs("SKILL.md", 22, 22, "1, 2, the work by"), cells: {
    1: ["on"], 2: ["on", "", "wait"], 3: ["off"], 4: ["off"], 5: ["off"], 6: ["off"], 7: ["off"], w: ["on", ag("audit") + ag("req") + ag("lens", 1), "", "reflection.md#a-retro"], 8: ["off"], 9: ["on"] }, sess: null },
];
const COLS = [1, 2, 3, 4, 5, 6, 7, "w", 8, 9];
const MARK = { wait: `<span class="mk-i wait" title="ждёт слова пользователя (SKILL.md:101)">║</span>`, fmt: `<span class="mk-i scr" title="check.mjs · формат (SKILL.md:107)">⚙</span>`,
  gate: `<span class="mk-i scr" title="check.mjs · gate (SKILL.md:114)">⚙</span>`, ask: `<span class="mk-i ask" title="или вопрос пользователю (SKILL.md:122-123)">?</span>`,
  rerun: `<span class="mk-i scr" title="снова шаг 6 (SKILL.md:123)">↻6</span>`, re46: `<span class="mk-i scr" title="после правки снова шаги 4 и 6, где их берёт маршрут (SKILL.md:126-127)">↻4·6</span>`,
  re4: `<span class="mk-i scr" title="после правки снова шаг 4: шага 6 на этом маршруте нет (SKILL.md:18, :126-127)">↻4</span>`,
  noreq: `<span class="mk-i ask" title="строка читателя запроса: «Create; Change; a retro» (SKILL.md:62) — Research в ней нет; вопрос Q5">Q5</span>` };
checked("SKILL.md", 101, 101, "Wait for the user's word"); checked("SKILL.md", 122, 123, "put it to the user as a"); checked("SKILL.md", 126, 127, "steps 4 and 6");
const cell = (r, k) => {
  const [st, agents = "", marks = "", link = ""] = r.cells[k];
  if (st === "off") return `<td class="mk-c off"><span class="mk-dot off"></span></td>`;
  if (st === "loop") return `<td class="mk-c loop" title="«a line the gate lists makes it a Change: return to step 2» SKILL.md:20"><span class="mk-loop">↩ из 6, если gate перечислил строку</span></td>`;
  return `<td class="mk-c ${st}${r.sel === k ? " sel" : ""}"><span class="mk-dot ${st}"></span>${marks ? `<span class="mk-marks">${marks.split(" ").map((m) => MARK[m]).join("")}</span>` : ""}${agents ? `<span class="mk-ags">${agents}</span>` : ""}${link ? `<span class="mk-wl">↗ ${link}</span>` : ""}</td>`;
};
const wbr = (h) => h.replace(/(<a class="chip"[^>]*>)([^<]*)(<\/a>)/g, (m, a, t, b) => a + t.replace(/-/g, "-<wbr>") + b);
const attrRow = (label, prov, f) => `<tr class="mk-attr"><th>${label} ${prov}</th>${COLS.map((k) => `<td>${wbr(f(k))}</td>`).join("")}<td></td></tr>`;
const WAITS = { 2: `<span class="mk-i wait">║</span> слово на план ${cs("SKILL.md", 101, 102, "Wait for the user's word")}`, 7: `<span class="mk-i ask">?</span> «put it to the user» ${cs("SKILL.md", 122, 123, "put it to the user as a")}` };
const STARTS = {
  2: `${ag("priv", 1)} перед входом в репозиторий ${cs("SKILL.md", 88, 90, "start the privacy reader")}`,
  3: `${ag("lens", 1)} принятые, со стартом до шага 3 ${cs("SKILL.md", 103, 103, "First start each lens")}`,
  5: `${ag("fresh", 1)} по строке ${cs("SKILL.md", 110, 110, "when the fresh reader's row holds")}`,
  7: `${ag("disp", 1)} по строке ${cs("SKILL.md", 119, 119, "when the dispositions reader's row holds")}`,
  8: `${ag("req", 1)} ${cs("SKILL.md", 124, 124, "request reader's row holds")} ${ag("audit", 1)} ${cs("SKILL.md", 127, 128, "start the auditor")} ${ag("lens", 1)} ${cs("SKILL.md", 128, 129, "whose row starts it at step 8")}`,
  w: `${ag("rule", 1)} ${cs("research.md", 89, 89, "A fresh critic of the rule")} ${ag("eval", 1)} ${cs("research.md", 126, 129, "A confirmer")}`,
};
const SCRIPTS = {
  4: `<span class="mk-i scr">⚙</span> check.mjs · формат ${cs("SKILL.md", 107, 107, "scripts/check.mjs\" <skills>")}<br><span class="muted small">или check-skill.mjs Claude ${cs("SKILL.md", 108, 108, "Claude's")}</span>`,
  6: `<span class="mk-i scr">⚙</span> check.mjs · gate ${cs("SKILL.md", 114, 114, "--against <base> --dispositions <file>")}`,
  7: `<span class="mk-i scr">↻</span> шаг 6 ${cs("SKILL.md", 123, 123, "Rerun step 6")}`,
  8: `<span class="mk-i scr">↻</span> шаги 4 и 6 ${cs("SKILL.md", 126, 127, "steps 4 and 6")}`,
};
const sessNo = { 8: `ЧЗ на Create и Change: нет ${fchip("sessions-missing")}` };
const matrix = `
<table class="mk-mx">
  <thead><tr><th class="mk-rh">Маршрут</th>${COLS.map((k) => k === "w" ? `<th class="mk-wcol">работа по ссылке</th>` : `<th title="${esc(STEPNAMES[k][1])}"><span class="mk-sn">${k}</span><span class="mk-st">${esc(STEPNAMES[k][1].replace(/\.$/, ""))}</span></th>`).join("")}<th>в сессиях</th></tr></thead>
  <tbody>
  ${ROUTES.map((r) => `<tr><th class="mk-rh"><b>${r.name}</b>${r.sub ? ` · <span class="muted">${r.sub}</span>` : ""}<div>${r.cite}</div></th>${COLS.map((k) => cell(r, k)).join("")}
    <td class="mk-sess">${r.sess ? `<span class="tag bad">нет сессий</span> ${fchip("sessions-missing")}` : EMPTY("не размечено")}</td></tr>`).join("")}
  </tbody>
  <tbody class="mk-attrs">
  ${attrRow("Ждёт пользователя", P.text, (k) => WAITS[k] ?? "")}
  ${attrRow("Запускает агентов", P.text, (k) => STARTS[k] ?? "")}
  ${attrRow("Запускает скрипт", P.text, (k) => SCRIPTS[k] ?? "")}
  ${attrRow("Ревью v0 на шаге", P.rec, (k) => k === "w" ? `<span class="muted small">на страницах research.md, reflection.md</span>` : itemChips(stepItems[k]))}
  <tr class="mk-attr"><th>Видели в сессиях ${P.rec}</th><td colspan="7">${EMPTY("по шагу никто не размечал")}</td><td></td><td>${wbr(sessNo[8])}</td><td></td><td></td></tr>
  </tbody>
</table>`;
const sel8 = stepItems[8];
const panelA = `
<aside class="panel"><div class="panel-head"><div class="panel-kicker">Маршрут Change · шаг 8 из 9 ${P.text}</div><div class="panel-title">Reflect — что сессия делает на шаге 8 Change</div></div>
<div class="panel-body">
  <div class="mk-quote">${prose("SKILL.md", 124, 130)}</div>
  <dl class="mk-dl">
    <dt>Ждёт</dt><dd>не ждёт; находка, на которую не ответили правкой, идёт в отчёт ${c("SKILL.md", 127, 127, "or name it in the report")}</dd>
    <dt>Запускает</dt><dd>${ag("req")} читатель запроса — default, strongest ${c("SKILL.md", 62, 62, "request reader | Create; Change; a retro | default | strongest")}<br>
      ${ag("audit")} аудитор — после <code>answers.md</code>, default, ordinary ${c("SKILL.md", 61, 61, "auditor | every route but Repair")}<br>
      ${ag("lens", 1)} линзы, принятые со стартом на шаге 8 — offer ${c("SKILL.md", 64, 64, "offer")}</dd>
    <dt>Скрипты</dt><dd>после правки по метке снова шаги 4 и 6 ${c("SKILL.md", 126, 127, "steps 4 and 6")}</dd>
    <dt>Пишет</dt><dd><code>answers.md</code> ${c("SKILL.md", 128, 128, "answers.md")}, строки scorecard ${c("SKILL.md", 130, 130, "the scorecard")}</dd>
    <dt>Решения</dt><dd>D3 стоит здесь ${c("DECISIONS.md", 36, 36, "step 8 and the auditor's row")} ${P.repo}</dd>
    <dt>Ревью v0</dt><dd>${sel8.f.map((id) => `${fchip(id)} ${inline(F[id].title)}`).join("<br>")} ${P.rec}</dd>
    <dt>В сессиях</dt><dd>читатель запроса на шаге 8 Create и Change — ни одной сессии ${fchip("sessions-missing")}; остальное ${EMPTY("не размечено по шагу")}</dd>
  </dl>
</div></aside>`;
const frameA = frame("a", "(a)", "Сводка › «Как это работает» › маршруты и шаги",
  `таблица маршрутов ${c("SKILL.md", 16, 22, "| Route | When | Steps |")}, шаги ${c("SKILL.md", 84, 140, "Read the repository's agent instructions")}, таблица агентов ${c("SKILL.md", 55, 64, "| Agent | Runs when |")} — ${P.text}; пункты ревью на шагах — review.json (блоки и <code>at</code>) ${P.rec}; что ячейка значит на маршруте — ${P.g1}`,
  `«видели в сессиях» по шагу никто не размечал; помечено только то, что говорит находка sessions-missing`,
  shell("summary", `<div class="frame"><div class="col">
    <div class="section-h"><h2>Как это работает</h2><span class="muted">маршруты навыка, где сессия ждёт вас, кого запускает и какие скрипты</span></div>
    <div class="mk-card"><div class="mk-card-h">Маршруты и шаги <span class="muted small">строка таблицы маршрутов выбирает шаги; ячейка Change × 8 выбрана</span></div>
    ${matrix}
    <div class="mk-legend">
      <span><span class="mk-dot on"></span> шаг на маршруте</span><span><span class="mk-dot cond"></span> на маршруте, когда держится строка агента</span><span><span class="mk-dot off"></span> не на маршруте</span>
      <span>${MARK.wait} ждёт слова</span><span>${MARK.ask} вопрос пользователю</span><span><span class="mk-i scr">⚙</span> запускает скрипт</span><span><span class="mk-i scr">↻</span> повтор</span>
      <span>${Object.values(AG).map(([a, n]) => `<b>${a}</b> ${n}`).join(" · ")}; пунктир — по условию строки</span>
    </div></div>
    <ul class="routes mk-routes">${R.routes.slice(0, 3).map((r, i) => `<li class="route-row"><span class="route-t">${esc(r.title)}</span><span class="muted small">${r.steps.length} шагов</span><span class="chips">${r.requirements.map((n) => `<a class="chip">R${n}</a>`).join("")}</span></li>`).join("")}
      <li class="route-row"><span class="muted small">… ещё ${R.routes.length - 3} маршрута записи ревью, как сейчас</span></li></ul>
  </div>${panelA}</div>`));

// ---------------------------------------------------------------- (b) one route as a flow with lanes
const rec = (t, title) => `<span class="mk-rec" title="${esc(title)}">▤ ${t}</span>`;
const pg = (t, d, other) => `<span class="mk-pg ${other ? "other" : "own"}" title="${esc(d)}">↗ ${t}</span>`;
const nodeS = (k, blk, name, body, extra = "") => `<div class="mk-n sess${blk && B(blk).verdict !== "keep" ? " open-v" : ""}" data-row="${k}"><div class="fn-top"><span class="fn-num">${k === 0 ? "" : k}</span><span class="fn-id">B${blk}</span>${blk ? vtag(B(blk).verdict) : ""}</div><div class="fn-role"><b>${name}</b></div>${body}${extra}</div>`;
const R1 = R.routes[0];
const roleOf = (blk) => R1.steps.find((s) => s.block === blk)?.role ?? "";
const lanes = [
  { k: 0, s: nodeS(0, 3, "Choose the route", `<div class="mk-nb">${inline(roleOf(3))} ${c("SKILL.md", 19, 19, "| Change |")}</div>`), u: `<div class="mk-n user" data-row="0">запрос пользователя</div>` },
  { k: 1, s: nodeS(1, 26, "Read the repository's agent instructions", `<div class="mk-nb">AGENTS.md, CLAUDE.md ${c("SKILL.md", 84, 85, "AGENTS.md")}</div>`) },
  { k: 2, s: nodeS(2, 27, "Plan, then wait", `<div class="mk-nb">${inline(roleOf(27))} ${c("SKILL.md", 86, 90, "Save the user's messages")}</div><div class="mk-links">${rec("сообщения и план", "файл в каталоге прогона, SKILL.md:86-87")}${pg("reflection.md#lenses", "раунды, SKILL.md:97")}</div>`, `<div class="fn-items">${fchip("steps-conditions")} ${ichip(6)}</div>`),
    u: `<div class="mk-n user wait" data-row="2"><b>║ слово на план</b><div class="mk-nb">${inline(roleOf(33))} ${c("SKILL.md", 101, 102, "an approval that already covers the plan stands")}</div></div>`,
    a: `<div class="mk-n agent cond" data-row="2"><div class="fn-top">${ag("priv", 1)} <b>читатель приватности</b></div><div class="mk-nb">default · strongest · «before anything of it enters the repository or leaves the machine» ${c("SKILL.md", 88, 90, "leaves the machine")}</div><div class="mk-ret">← <code>private</code> / <code>public</code> ${c("reflection.md", 154, 155, "marks it `private`")}; сессия ждёт метки ${c("SKILL.md", 90, 90, "wait for its marks")}</div></div>` },
  { k: 3, s: nodeS(3, 34, "Copy, then edit", `<div class="mk-nb">${inline(roleOf(34))} ${c("SKILL.md", 103, 105, "copy `<dir>` to `<base>`")}</div><div class="mk-links">${rec("&lt;base&gt;", "копия <dir> до первой правки, SKILL.md:33")}${pg("writing.md", "SKILL.md:105")}</div>`),
    a: `<div class="mk-n agent cond" data-row="3"><div class="fn-top">${ag("lens", 1)} <b>линзы до шага 3</b></div><div class="mk-nb">offer · from zero, prior art ${c("reflection.md", 94, 95, "after the plan's word, before step 3")}</div><div class="mk-ret">← до пяти гипотез; выбирает пользователь ${c("reflection.md", 113, 113, "The user chooses")}</div></div>` },
  { k: 4, s: nodeS(4, 35, "Check the format", `<div class="mk-nb">после каждой правки внутри &lt;skills&gt;, «until it exits 0» ${c("SKILL.md", 106, 106, "until it exits 0")}</div><div class="mk-links">${pg("claude · external.md", "../claude/references/external.md#checking-a-claude-target-skill, SKILL.md:108", 1)}</div>`, `<div class="fn-items">${fchip("ledger-open")}</div>`),
    x: `<div class="mk-n script" data-row="4"><div class="fn-top"><b>⚙ check.mjs · формат</b></div><div class="mk-nb mono">check.mjs &lt;skills&gt; [--installed &lt;plugin-root&gt;] ${c("SKILL.md", 107, 109, "--installed <plugin-root>")}</div>
      <div class="mk-exits"><div><span class="mk-x ok">0</span> дальше</div><div><span class="mk-x bad">1</span> править и снова</div><div><span class="mk-x warn">2</span> ${EMPTY("текст молчит")}</div></div></div>` },
  { k: 5, s: nodeS(5, 36, "Have the text read fresh", `<div class="mk-nb">когда держится строка свежего читателя ${c("SKILL.md", 110, 111, "when the fresh reader's row holds")}</div><div class="mk-links">${pg("writing.md#the-fresh-reader", "SKILL.md:111")}</div>`),
    a: `<div class="mk-n agent cond" data-row="5"><div class="fn-top">${ag("fresh", 1)} <b>свежий читатель</b></div><div class="mk-nb">default · strongest · «a Change that adds a step, a route or a file» ${c("SKILL.md", 57, 57, "a Change that adds a step, a route or a file")}</div><div class="mk-ret">← <code>stops</code> <code>guesses</code> <code>two readings</code> → править; <code>idle</code> → в отчёт ${c("writing.md", 48, 49, "change the line by")}</div></div>` },
  { k: 6, s: nodeS(6, 37, "Run the gate", `<div class="mk-nb">${inline(roleOf(37))}, «until it exits 0» ${c("SKILL.md", 112, 112, "Run the gate")}</div><div class="mk-links">${rec("&lt;base&gt;", "SKILL.md:33")}${rec("&lt;file&gt;", "файл dispositions, SKILL.md:34")}</div>`, `<div class="fn-items">${fchip("pages-say-other")}</div>`),
    x: `<div class="mk-n script sel" data-row="6"><div class="fn-top"><b>⚙ check.mjs · gate</b></div><div class="mk-nb mono">check.mjs &lt;dir&gt; --against &lt;base&gt; --dispositions &lt;file&gt; ${c("SKILL.md", 114, 114, "--against <base>")}</div>
      <div class="mk-exits"><div><span class="mk-x ok">0</span> к шагу 7 по строке читателя</div><div><span class="mk-x bad">1</span> ответить в &lt;file&gt; и снова</div><div><span class="mk-x warn">2</span> ${EMPTY("текст молчит")}</div></div><div class="fn-items">${fchip("gate-ok-exit")} ${fchip("gate-retired")} ${fchip("gate-code-span")} ${fchip("dead-refusal")}</div></div>` },
  { k: 7, s: nodeS(7, 38, "Have the dispositions read", `<div class="mk-nb">${inline(roleOf(38))} ${c("SKILL.md", 119, 120, "give it only the paths")}</div><div class="mk-links">${rec("сообщения", "SKILL.md:120")}<span class="mk-scr">↻ шаг 6 ${c("SKILL.md", 123, 123, "Rerun step 6")}</span></div>`, `<div class="fn-items">${qchip(2)} ${ichip(9)}</div>`),
    u: `<div class="mk-n user ask" data-row="7"><b>? вопрос о строке</b><div class="mk-nb">вместо восстановления ${c("SKILL.md", 122, 123, "put it to the user as a")}</div></div>`,
    a: `<div class="mk-n agent cond" data-row="7"><div class="fn-top">${ag("disp", 1)} <b>читатель dispositions</b></div><div class="mk-nb">default · ordinary ${c("SKILL.md", 58, 58, "dispositions reader")}</div><div class="mk-ret">← <code>holds</code> / <code>does not hold</code> → восстановить или спросить ${c("SKILL.md", 122, 122, "does not hold")}</div></div>` },
  { k: 8, s: nodeS(8, 39, "Reflect", `<div class="mk-nb">${inline(roleOf(39))} ${c("SKILL.md", 124, 130, "Reflect")}</div><div class="mk-links">${rec("request.md", "reflection.md:12")}${rec("answers.md", "SKILL.md:128")}${rec("scorecard.md", "reflection.md:120")}${pg("reflection.md ×4", "#the-request-reader :125, #the-answers :128, #the-scorecard :130; #lenses — без ссылки на :129")}<span class="mk-scr">↻ шаги 4 и 6 ${c("SKILL.md", 126, 127, "steps 4 and 6")}</span></div>`, `<div class="fn-items">${sel8.f.map(fchip).join(" ")}</div>`),
    a: `<div class="mk-n agent" data-row="8"><div class="fn-top">${ag("req")} <b>читатель запроса</b> · strongest</div><div class="mk-ret">← таблица <code>met</code> <code>part</code> <code>not met</code> <code>unknown</code> ${c("reflection.md", 19, 20, "`met`, `part`")}</div>
      <div class="fn-top" style="margin-top:6px">${ag("audit")} <b>аудитор</b> · ordinary</div><div class="mk-ret">← семь таблиц, до пяти находок ${c("reflection.md", 53, 68, "It returns no verdict")}</div>
      <div class="fn-top" style="margin-top:6px">${ag("lens", 1)} <b>линзы шага 8</b> · offer</div><div class="mk-ret">evidence, combinations, критик направления ${c("reflection.md", 93, 97, "step 8")}</div></div>` },
  { k: 9, s: nodeS(9, 40, "Report", `<div class="mk-nb">${inline(roleOf(40))} ${c("SKILL.md", 131, 140, "what changed")}</div><div class="mk-links">${pg("reflection.md#a-retro", "SKILL.md:140")}</div>`),
    u: `<div class="mk-n user" data-row="9"><b>отчёт</b><div class="mk-nb">и что ретро может последовать ${c("SKILL.md", 140, 140, "a retro")}</div></div>` },
];
const idf = (h, id) => (h ? h.replace('<div class="mk-n', `<div id="${id}" class="mk-n`) : "");
const EB = [];
lanes.forEach((l, i) => {
  if (i < lanes.length - 1) EB.push([`s-${l.k}`, `s-${lanes[i + 1].k}`, "plain", { side: "down" }]);
  if (l.u) { if (l.k === 0) EB.push(["u-0", "s-0", "plain"]);
    else if (l.k === 2) { EB.push(["s-2", "u-2", "q", { fa: .3, fb: .3 }]); EB.push(["u-2", "s-2", "plain", { fa: .75, fb: .75 }]); }
    else EB.push([`s-${l.k}`, `u-${l.k}`, l.k === 9 ? "plain" : "q"]); }
  if (l.a) { EB.push([`s-${l.k}`, `a-${l.k}`, /mk-n agent cond/.test(l.a) ? "agentc" : "agent", { fa: .3, fb: .25 }]); EB.push([`a-${l.k}`, `s-${l.k}`, "ret", { fa: .8, fb: .75 }]); }
  if (l.x) { EB.push([`s-${l.k}`, `x-${l.k}`, "script", { fa: .3, fb: .25 }]); EB.push([`x-${l.k}`, `s-${l.k}`, "scriptret", { fa: .8, fb: .75 }]); }
});
const flowLanes = `
<div class="mk-lanes" id="lanes-b" data-edges='${JSON.stringify(EB)}'>
  <div class="mk-lh">Пользователь</div><div class="mk-lh">Сессия · шаги</div><div class="mk-lh">Свежие агенты</div><div class="mk-lh">Скрипты</div>
  ${lanes.map((l) => `<div class="mk-cell u">${idf(l.u, "u-" + l.k)}</div><div class="mk-cell s">${idf(l.s, "s-" + l.k)}</div><div class="mk-cell a">${idf(l.a, "a-" + l.k)}</div><div class="mk-cell x">${idf(l.x, "x-" + l.k)}</div>`).join("")}
  <svg class="mk-svg"></svg>
</div>`;
const panelB = `
<aside class="panel"><div class="panel-head"><div class="panel-kicker">Скрипт · команда «gate» · шаг 6, снова на шагах 7 и 8</div><div class="panel-title">check.mjs --against: потеряна ли строка</div></div>
<div class="panel-body">
  <h4 class="mk-ph">Как вызывает текст ${P.text}</h4>
  <div class="mk-cmd">node "&lt;skill-dir&gt;/scripts/check.mjs" &lt;dir&gt; --against &lt;base&gt; --dispositions &lt;file&gt;</div><div class="small muted">${c("SKILL.md", 114, 114, "--dispositions <file>")} · открыть шаг в тексте (макет e) · карточка скрипта (макет c)</div>
  <h4 class="mk-ph">Смысл ${P.rec}</h4><p class="small">${inline(B(123).does)}</p>
  <h4 class="mk-ph">Результат ведёт поток</h4>
  <dl class="mk-dl">
    <dt><span class="mk-x ok">0</span></dt><dd>шаг 7, когда держится строка читателя dispositions ${c("SKILL.md", 119, 119, "when the dispositions reader's row holds")}; иначе шаг 8 ${P.g1}</dd>
    <dt><span class="mk-x bad">1</span></dt><dd>ответить на каждую строку в <code>&lt;file&gt;</code> ${c("SKILL.md", 116, 117, "Answer each with a")} и запускать снова «until it exits 0» ${c("SKILL.md", 112, 112, "until it exits 0")}; код ${c("check.mjs", 487, 487, "lost.length || problems.length ? 1 : 0")} ${P.code}</dd>
    <dt><span class="mk-x warn">2</span></dt><dd>неверный вызов ${c("check.mjs", 452, 452, "process.exit(2)")} ${P.code}; что делать сессии — ${EMPTY("текст не говорит, никто не разбирал")}</dd>
  </dl>
  <h4 class="mk-ph">Читает и пишет ${P.code}</h4>
  <p class="small">читает Markdown в &lt;dir&gt;, копию &lt;base&gt; и &lt;file&gt; ${c("check.mjs", 5, 5, "--against <base> [--dispositions <file>]")}; пишет ничего: «It changes nothing» ${c("check.mjs", 10, 10, "It changes nothing")}</p>
  <h4 class="mk-ph">Ревью v0 на этой команде ${P.rec}</h4>
  <div class="mk-mini">${["gate-ok-exit", "gate-retired", "gate-code-span", "dead-refusal"].map((id) => `<div>${fchip(id)} ${inline(F[id].title)}</div>`).join("")}<div>${qchip(2)} ${inline(R.questions[1].text)}</div></div>
  <h4 class="mk-ph">В сессиях</h4><p class="small">${EMPTY("по шагу не размечено")}</p>
</div></aside>`;
const frameB = frame("b", "(b)", "Сводка › маршрут Change как поток с дорожками",
  `шаги маршрута и их роли — маршрут 1 записи ревью («${esc(R1.title)}», блоки B3…B40) ${P.rec}; условия, модели, возвраты агентов и команды — строки rnd ${P.text}; коды выхода — check.mjs ${P.code}`,
  `что сессия делает при коде 2; какие шаги видели сессии`,
  shell("summary", `<div class="frame"><div class="col">
    <ul class="routes mk-routes"><li class="route-row sel"><span class="route-t">${esc(R1.title)}</span><span class="muted small">${R1.steps.length} шагов</span><span class="muted small">подтверждено тестом 0 из ${R1.steps.length} перечисленных</span><span class="chips">${R1.requirements.map((n) => `<a class="chip">R${n}</a>`).join("")}</span></li></ul>
    <div class="flow-head mk-fh"><div class="seg"><button>Схема</button><button>Список</button><button aria-pressed="true">Дорожки</button></div>
      <span class="small muted">показывать:</span><div class="seg"><button aria-pressed="true">агенты</button><button aria-pressed="true">скрипты</button><button aria-pressed="true">страницы и записи</button></div></div>
    ${flowLanes}
    <div class="mk-legend"><span>${pg("страница", "")} страница этого навыка</span><span>${pg("навык · страница", "", 1)} страница другого навыка</span><span>${rec("запись", "")} файл прогона</span><span><span class="mk-n agent cond mk-sw"></span> агент по условию строки</span><span>сплошная стрелка — запуск, пунктир — возврат и его метки</span></div>
  </div>${panelB}</div>`));

// ---------------------------------------------------------------- (c) check.mjs by meaning
checked("check.mjs", 450, 451, ["usage: node check.mjs <skill-directory>", "--against <directory snapshot>"]);
const RULES = TEXT["check.mjs"].map((t, i) => [t, i + 1]).filter(([t]) => /^\s+\[\d+, "/.test(t)).map(([t, n]) => { const m = /\[(\d+), "([^"]+)"/.exec(t); return { n: m[1], title: m[2], line: n }; });
const fld = (name, prov, fmt, gate) => `<tr><th>${name}<div>${prov}</div></th><td>${fmt}</td><td>${gate}</td></tr>`;
const cardC = `
<div class="mk-sc-head"><div><div class="mk-sc-t">scripts/check.mjs</div><div class="small muted">${TEXT["check.mjs"].length - 1} строки кода · 2 команды · ${TEXT["check.mjs"].filter((t) => t.startsWith("export ")).length} экспортов · запускают шаги 4 и 6</div></div>
  <div class="seg"><button aria-pressed="true">смысл</button><button>код, как есть</button></div></div>
<table class="tbl mk-sc">
  <thead><tr><th>Поле</th><th>Команда «формат» — держит ли навык механические правила</th><th>Команда «gate» — потеряна ли строка</th></tr></thead>
  <tbody>
  ${fld("Вопрос", P.code, q("check.mjs", 2, 2, "Does a skill keep the mechanical rules its hosts apply to it?"), q("check.mjs", 5, 5, "was a line lost?"))}
  ${fld("Вызов", P.code, `<span class="mk-cmd">check.mjs &lt;skill-directory&gt; … [--installed &lt;directory&gt;]</span> ${c("check.mjs", 450, 450)}`, `<span class="mk-cmd">check.mjs &lt;directory&gt; --against &lt;directory snapshot&gt; [--dispositions &lt;file&gt;] [--installed &lt;directory&gt;]</span> ${c("check.mjs", 451, 451)}<div class="small muted">шапка ${c("check.mjs", 5, 5, "--against <base>")} не называет <code>--installed</code> ${P.g1}</div>`)}
  ${fld("Опции: кто задаёт, зачем, что ломается", `${P.code} ${P.text}`,
    `<b>--installed</b> — агент, «When the skill sits in a plugin» ${c("SKILL.md", 109, 109, "When the skill sits in a plugin")}; почему умолчание не решает и что ломается — в шапке нет ${fchip("installed-flag")}: без неё проверка самого rnd падает на правиле 12 ${P.rec}`,
    `<b>--against</b> — агент: «work that spans commits has no "before" a script could guess»; без неё «a cut that drops a fact passes» ${c("check.mjs", 17, 19, "a cut that drops a fact")}<br><b>--dispositions</b> — агент: «the script cannot know where a run keeps its files»; без неё «no listed line can be answered» ${c("check.mjs", 19, 20, "no listed line can be answered")}<br><b>--installed</b> — как у формата`)}
  ${fld("Выходы и что каждый делает с потоком", `${P.code} ${P.text}`,
    `<div class="mk-xr"><span class="mk-x ok">0</span> все правила держатся → шаг 4 закончен ${c("check.mjs", 501, 501, "failed ? 1 : 0")} ${c("SKILL.md", 106, 106, "until it exits 0")}</div>
     <div class="mk-xr"><span class="mk-x bad">1</span> нарушение или нет SKILL.md → править и снова ${c("check.mjs", 493, 493, "no SKILL.md")} ${fchip("installed-missing-dir")}</div>
     <div class="mk-xr"><span class="mk-x warn">2</span> неверный вызов ${c("check.mjs", 452, 452)} → ${EMPTY("в тексте нет")}</div>`,
    `<div class="mk-xr"><span class="mk-x ok">0</span> ни одной потерянной строки и проблемы → шаг 7 по строке читателя ${c("check.mjs", 487, 487)} ${c("SKILL.md", 119, 119, "when the dispositions reader's row holds")}</div>
     <div class="mk-xr"><span class="mk-x bad">1</span> потерянные строки или проблемы файла → ответить в &lt;file&gt;, снова ${c("SKILL.md", 116, 117, "Answer each with a")}; итоговая строка может сказать <code>ok</code> ${fchip("gate-ok-exit")}</div>
     <div class="mk-xr"><span class="mk-x warn">2</span> неверный вызов ${c("check.mjs", 464, 465, "takes one directory")} → ${EMPTY("в тексте нет")}</div>`)}
  ${fld("Печатает сессии", P.code,
    `<code>FAIL n. правило</code> с нарушениями, затем строку на навык: правила, файлы, длины против пределов ${c("check.mjs", 498, 498, "rules passed")}`,
    `<code>note</code> ${c("check.mjs", 470, 470)}, <code>LOST</code> с заготовкой <code>moved</code> ${c("check.mjs", 472, 472)}, <code>BAD</code> ${c("check.mjs", 476, 476)}, три правила ответа ${c("check.mjs", 477, 484, "Your own judgement that a fact is not needed retires nothing")}, итог ${c("check.mjs", 485, 485)}`)}
  ${fld("Читает", P.code, `SKILL.md и каждый Markdown, до которого доходят относительные ссылки внутри папки навыка ${c("check.mjs", 7, 8, "every markdown file it reaches by relative links")}`,
    `Markdown под &lt;dir&gt; сейчас, копию &lt;base&gt;, файл &lt;file&gt; ${c("check.mjs", 268, 271, "still stands somewhere in the")}`)}
  ${fld("Пишет", P.code, q("check.mjs", 10, 10, "It changes nothing"), q("check.mjs", 10, 10, "It changes nothing"))}
  ${fld("Какие шаги запускают", P.text, `шаг 4 ${c("SKILL.md", 107, 107)}; снова на шаге 8 ${c("SKILL.md", 126, 127, "steps 4 and 6")}; маршруты Create, Change, Repair ${c("SKILL.md", 18, 20, "1, 3, 4, 6, 9")}<div class="small muted">ещё запускает адаптер Claude: <code>main</code> из check-skill.mjs ${c("check-skill.mjs", 6, 6, "main, rules, skillAt")}</div>`,
    `шаг 6 ${c("SKILL.md", 114, 114)}; снова шаг 7 ${c("SKILL.md", 123, 123, "Rerun step 6")} и шаг 8 ${c("SKILL.md", 126, 127)}; маршруты Create (переписывание), Change, Repair ${c("SKILL.md", 18, 20, "all but 6 and 7")}`)}
  ${fld("Что проверяет", P.code, `<ol class="mk-rules">${RULES.map((r) => `<li value="${r.n}">${esc(r.title)} <span class="mk-cite" title="check.mjs:${r.line}">:${r.line}</span></li>`).join("")}</ol>`,
    `строка «до» стоит «сейчас» целыми токенами, или перенесена с опечаткой; иначе нужен ответ <code>moved</code> или <code>retired</code> ${c("check.mjs", 268, 296, "Every other line is a candidate")}`)}
  ${fld("Значения, которыми владеет", P.code, `name 64 · description 1024 · bodyLines 500 ${c("check.mjs", 31, 31, "name: 64, description: 1024, bodyLines: 500")}; страницы их не повторяют ${c("writing.md", 54, 54, "no page restates them")}`, `окно цитаты: строка и четыре следующие ${c("check.mjs", 401, 402, "answer.line + 4")}; слово от четырёх букв ${c("check.mjs", 307, 307, "w.length >= 4")}`)}
  ${fld("Чего не делает", P.code, q("check.mjs", 12, 13, "whether a file under scripts/ or assets/ is used."), `не видит изменённое значение в кодовой вставке ${fchip("gate-code-span")} ${P.rec}`)}
  ${fld("Ревью v0", P.rec, ["installed-missing-dir", "installed-flag", "frontmatter-forms", "links-forms", "tests-cli"].map(fchip).join(" ") + " " + qchip(4),
    ["gate-ok-exit", "gate-retired", "gate-code-span", "dead-refusal", "pages-say-other", "tests-gate"].map(fchip).join(" ") + " " + qchip(2) + " " + qchip(3))}
  </tbody>
</table>
<p class="small muted mk-foot">Код здесь не разбирается построчно. Поле с меткой «код» выводится из строк скрипта; «текст rnd» — из страниц навыка; «запись ревью» — из review.json.</p>`;
const panelC = `
<aside class="panel"><div class="panel-head"><div class="panel-kicker">Связи скрипта ${P.code}</div><div class="panel-title">Кто от него зависит</div></div>
<div class="panel-body">
  <dl class="mk-dl">
    <dt>Импортирует</dt><dd>только <code>node:fs</code>, <code>node:path</code>, <code>node:url</code> ${c("check.mjs", 27, 29, "node:url")}</dd>
    <dt>Импортируют</dt><dd>адаптер Claude — 12 имён ${c("check-skill.mjs", 6, 6, "from \"../../rnd/scripts/check.mjs\"")}<br>набор репозитория — <code>skillAt</code> ${c("skills.test.mjs", 22, 22, "skillAt")}</dd>
    <dt>Тест</dt><dd><code>evals/skill-check.test.mjs</code>: 24 случая прошли ${P.rec}</dd>
    <dt>Шапка против кода</dt><dd>называет 3 экспорта ${c("check.mjs", 22, 24, "`rules`, `skillAt` and `LIMITS` are")}, в коде 13 ${fchip("pages-say-other")}</dd>
    <dt>В сессиях</dt><dd>E188: сессия, открывшая rnd из копии, запускала check.mjs репозитория ${c("ISSUES.md", 58, 58, "still runs the repository's copy of its gate")} ${P.repo}</dd>
  </dl>
</div></aside>`;
const treeC = `<nav class="mk-tree"><div class="mk-th">5 файлов · просмотрено: 0</div>
  <div class="mk-ti dir">plugins/entrust/plugin/skills/rnd/</div><div class="mk-ti dir l1">references/</div>
  <div class="mk-ti l2">reflection.md <span class="mk-cnt">6</span></div><div class="mk-ti l2">research.md <span class="mk-cnt">2</span></div><div class="mk-ti l2">writing.md</div>
  <div class="mk-ti dir l1">scripts/</div><div class="mk-ti l2 sel">check.mjs <span class="muted small">карточка</span> <span class="mk-cnt">18</span></div><div class="mk-ti l1">SKILL.md <span class="mk-cnt">15</span></div></nav>`;
const frameC = frame("c", "(c)", "Diff › scripts/check.mjs как карточка: две команды по смыслу, без кода",
  `шапка, разбор аргументов, выходы и печать check.mjs ${P.code}; где вызывается — SKILL.md ${P.text}; находки и вопросы — review.json ${P.rec}`,
  `что сессия делает при коде 2 у обеих команд; «видели в сессиях» по команде`,
  shell("diff", `<div class="mk-diffbar"><div class="seg"><button>Требует внимания</button><button>Весь</button></div><div class="seg"><button aria-pressed="true">как текст</button><button>как diff</button></div></div>
  <div class="mk-dframe">${treeC}<div class="col mk-ccol">${cardC}</div>${panelC}</div>`));

// ---------------------------------------------------------------- (d) links, as a reverse view from a unit
const D = TEXT["DECISIONS.md"]; const dline = (n) => D.findIndex((t) => t.startsWith(`## D${n}.`)) + 1;
const standsAt = (n) => { const a = dline(n); for (let i = a; i < a + 12; i++) if (D[i - 1].startsWith("- Stands at:")) {
  let t = D[i - 1].replace("- Stands at: ", ""); for (let j = i; D[j]?.startsWith("  "); j++) t += " " + D[j].trim();
  return [i, t.replace(/\[([^\]]+)\]\[[^\]]*\]/g, "$1").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")]; } return null; };
const DEC = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((n) => ({ n, at: standsAt(n) }));
const onRnd = DEC.filter((d) => d.at && /rnd/.test(d.at[1]));
const noRule = DEC.filter((d) => d.at && /^no rule/.test(d.at[1]));
const byPage = (re) => onRnd.filter((d) => re.test(d.at[1])).map((d) => `<span class="chip" title="${esc(d.at[1])}">D${d.n}</span>`).join("");
const ISS = TEXT["ISSUES.md"]; const eline = (n) => ISS.findIndex((t) => t.startsWith(`## E${n}.`)) + 1;
const etitle = (n) => ISS[eline(n) - 1].replace(/^## /, "");
const linkCount = (f, re) => TEXT[f].filter((t) => re.test(t)).reduce((s, t) => s + (t.match(re) ?? []).length, 0);
const nl = (f, re) => { const g = new RegExp(re.source, "g"); return TEXT[f].reduce((s, t) => s + (t.match(g) ?? []).length, 0); };
const L = {
  skillRes: nl("SKILL.md", /\]\(references\/research\.md/), skillRef: nl("SKILL.md", /\]\(references\/reflection\.md/), skillWri: nl("SKILL.md", /\]\(references\/writing\.md/),
  refSkill: nl("reflection.md", /\]\(\.\.\/SKILL\.md/), refWri: nl("reflection.md", /\]\(writing\.md/), resRef: nl("research.md", /\]\(reflection\.md/),
};
const node = (id, cls, title, sub) => `<div class="mk-gn ${cls}" id="${id}"><div class="mk-gt">${title}</div><div class="mk-gs">${sub}</div></div>`;
const SECS = [["Choose the route", 14, 22, ""], ["Terms", 24, 34, byPage(/"Terms"/)], ["Facts", 36, 42, ""], ["Agents", 44, 66, byPage(/"Agents"/)], ["With no user", 68, 77, ""],
  ["шаг 2 · Plan, then wait", 86, 102, byPage(/step 2/) + `<span class="chip">E196</span>`], ["шаг 3", 103, 105, `<span class="chip">E196</span>`], ["шаги 4–7", 106, 123, ""],
  ["шаг 8 · Reflect", 124, 130, byPage(/step 8/) + `<span class="chip">E196</span><span class="chip">E197</span>`], ["шаг 9 · Report", 131, 140, `<span class="chip">E197</span>`]];
for (const [, a] of SECS) if (!TEXT["SKILL.md"][a - 1].trim()) throw new Error("section start blank: " + a);
const ED = [["g-dw", "g-wri", "repo"], ["g-dr", "g-ref", "repo"], ["g-ds", "sec-1", "repo"], ["g-ds", "sec-3", "repo"], ["g-ds", "sec-5", "repo"], ["g-ds", "sec-8", "repo"], ["g-dx", "g-res", "repo"],
  ["g-is", "sec-5", "repo"], ["g-is", "sec-6", "repo"], ["g-is", "sec-8", "repo"], ["g-is", "sec-9", "repo"], ["g-is", "g-chk", "repo"], ["g-ag", "g-chk", "repo"],
  ["sec-0", "g-res", "own", { side: "left", bend: 60 }], ["sec-3", "g-ref", "own", { side: "left", bend: 46 }], ["sec-3", "g-wri", "own", { side: "left", bend: 30 }],
  ["sec-3", "g-mod", "other"], ["sec-7", "g-ext", "other"], ["sec-7", "g-chk", "run", { side: "left", bend: 80 }],
  ["g-cs", "g-chk", "script"], ["g-st", "g-chk", "script"], ["g-ev", "g-chk", "script"]];
const skillNode = `<div class="mk-gn own big" id="g-skill"><div class="mk-gt">SKILL.md <span class="muted small">${R.blocks.filter((b) => b.path.endsWith("rnd/SKILL.md")).length} блоков ревью</span></div>
  <div class="mk-secs">${SECS.map(([t, a, b, ch], i) => `<div id="sec-${i}" class="mk-sec${t.startsWith("шаг 8") ? " sel" : ""}"><span>${t}</span><span class="mk-cite">:${a}-${b}</span><span class="chips">${ch}</span></div>`).join("")}</div></div>`;
const graphD = `
<div class="mk-graph" id="graph-d" data-edges='${JSON.stringify(ED)}'>
  <div class="mk-gcol"><div class="mk-lh">Записи репозитория → навык</div>
    ${node("g-dw", "repo", `DECISIONS.md · ${byPage(/writing\.md|\[writing\]/)}`, "стоят на writing.md")}
    ${node("g-dr", "repo", `DECISIONS.md · ${byPage(/reflection/)}`, "стоят на reflection.md")}
    ${node("g-ds", "repo", `DECISIONS.md · ${byPage(/\[skill\]|SKILL\.md/)}`, "стоят на SKILL.md")}
    ${node("g-dx", "repo", `DECISIONS.md · ${byPage(/research/)}`, "стоят на research.md")}
    ${node("g-is", "repo", `ISSUES.md · <span class="chip">E180</span><span class="chip">E183</span><span class="chip">E185</span><span class="chip">E186</span><span class="chip">E196</span><span class="chip">E197</span>`, "цитируют строки rnd; E188, E194 — без строк")}
    ${node("g-ag", "repo", `AGENTS.md:62`, "«The common rules are owned by entrust's check.mjs»")}
    <div class="small muted">без правила: ${noRule.map((d) => `D${d.n}`).join(", ")} ${c("DECISIONS.md", noRule[0].at[0], noRule[0].at[0], "Stands at: no rule")}</div>
  </div>
  <div class="mk-gcol mid"><div class="mk-lh">rnd: страницы и скрипт</div>
    ${skillNode}
    ${node("g-wri", "own", "references/writing.md", `${L.refWri} ссылка из reflection.md · ${L.skillWri} из SKILL.md`)}
    ${node("g-ref", "own", "references/reflection.md", `${L.skillRef} ссылок из SKILL.md · ${L.refSkill} назад на SKILL.md`)}
    ${node("g-res", "own", "references/research.md", `${L.skillRes} ссылки из SKILL.md · ${L.resRef} на reflection.md`)}
    ${node("g-chk", "script", "scripts/check.mjs", "запускают шаги 4 и 6 · пишет ничего · импортов из навыков нет")}
  </div>
  <div class="mk-gcol"><div class="mk-lh">Другие навыки и кто зависит</div>
    ${node("g-mod", "other", "claude · codex / references/models.md", `← SKILL.md:52, модель агента ${c("SKILL.md", 52, 52, "../codex/references/models.md")}`)}
    ${node("g-ext", "other", "claude / references/external.md", `← SKILL.md:108, проверка вместо своей ${c("external.md", 87, 87, "## Checking a Claude-target skill")}`)}
    ${node("g-cs", "script", "claude/scripts/check-skill.mjs", `импортирует 12 имён ${c("check-skill.mjs", 6, 6, "LIMITS as COMMON")}`)}
    ${node("g-st", "script", "scripts/skills.test.mjs", `импортирует skillAt ${c("skills.test.mjs", 22, 22, "skillAt")}`)}
    ${node("g-ev", "script", "evals/skill-check.test.mjs", "тест скрипта: 24 случая")}
  </div>
  <svg class="mk-svg"></svg>
</div>
<div class="mk-legend"><span class="lg own">синие — ссылки страниц навыка</span><span class="lg other">фиолетовые — в другие навыки</span><span class="lg script">зелёные — запуск и импорт скриптов</span><span class="lg repo">жёлтые — запись репозитория стоит на месте или цитирует строку</span>
  <span>Счёт ссылок посчитан макетом по разметке страниц на 08ee1d4 ${P.g1}; check.mjs знает этот граф (правила 6, 8, 11, 12), но наружу его не отдаёт</span></div>`;
const E = (n, cites, review, note) => `<tr><td><span class="chip">E${n}</span></td><td>${esc(clip(etitle(n), 120))} ${c("ISSUES.md", eline(n), eline(n), `## E${n}.`)}</td><td>${cites}</td><td>${review}</td><td>${note}</td></tr>`;
const panelD = `
<aside class="panel"><div class="panel-head"><div class="panel-kicker">Обратный вид · единица SKILL.md, шаг 8 (B39, :124-130)</div><div class="panel-title">Что стоит на шаге 8 и кто на него ссылается</div></div>
<div class="panel-body">
  <h4 class="mk-ph">Решения, стоящие здесь ${P.repo}</h4>
  <div class="mk-mini"><div><span class="chip">D3</span> ${esc(D[dline(3) - 1].replace(/^## D3\. /, ""))} — «${esc(standsAt(3)[1])}» ${c("DECISIONS.md", standsAt(3)[0], standsAt(3)[0], "step 8")}</div></div>
  <h4 class="mk-ph">ISSUES, цитирующие строки единицы ${P.repo}</h4>
  <div class="mk-mini">
    <div><span class="chip">E197</span> <code>rnd/SKILL.md:126-127</code> ${c("ISSUES.md", 16, 16, "rnd/SKILL.md:126-127")} — строка стоит ${c("SKILL.md", 126, 127, "with a change, after which steps 4 and 6")} ${P.g1}</div>
    <div><span class="chip">E196</span> <code>:129</code> ${c("ISSUES.md", 38, 38, "`:129`")} — строка стоит ${c("SKILL.md", 128, 129, "whose row starts it at step 8")} ${P.g1}</div>
    <div><span class="chip">E186</span> <code>SKILL.md:119-120</code> — адрес на 603e30f ${c("ISSUES.md", 89, 89, "603e30f")}; на 08ee1d4 эти строки — шаг 7 ${P.g1}</div>
  </div>
  <h4 class="mk-ph">Ссылки из единицы ${P.text}</h4>
  <div class="mk-mini"><div>${pg("reflection.md#the-request-reader", "")} ${c("SKILL.md", 125, 125, "#the-request-reader")}</div><div>${pg("reflection.md#the-answers", "")} ${c("SKILL.md", 128, 128, "#the-answers")}</div><div>${pg("reflection.md#the-scorecard", "")} ${c("SKILL.md", 130, 130, "#the-scorecard")}</div><div class="muted small">«each lens» на :129 — без ссылки</div></div>
  <h4 class="mk-ph">Ссылки на единицу</h4>
  <div class="mk-mini"><div>reflection.md → <code>../SKILL.md#take-the-steps</code> ${c("reflection.md", 14, 14, "../SKILL.md#take-the-steps")} ${c("reflection.md", 89, 89, "../SKILL.md#take-the-steps")} — на раздел, не на шаг: якоря у шага нет</div></div>
  <h4 class="mk-ph">Ревью v0 ${P.rec}</h4>
  <div class="mk-mini">${sel8.f.map((id) => `<div>${fchip(id)} ${inline(F[id].title)}</div>`).join("")}<div>маршруты записи через B39: ${R.routes.map((r, i) => r.steps.some((s) => s.block === 39) ? `<span class="chip" title="${esc(r.title)}">маршрут ${i + 1}</span>` : "").join("")}</div></div>
  <h4 class="mk-ph">Исследования за строками</h4><p class="small">${EMPTY("ни запись, ни макет не связывают строки шага 8 с research/")}</p>
</div></aside>`;
const tableD = `
<div class="section-h"><h2>ISSUES, стоящие на rnd</h2><span class="muted">адрес из записи и что он держит сейчас</span></div>
<table class="tbl mk-it"><thead><tr><th>#</th><th>Запись</th><th>Адреса в rnd</th><th>Ревью v0</th><th>Адрес на 08ee1d4 ${P.g1}</th></tr></thead><tbody>
${E(180, `<code>check.mjs:293-295</code>`, `${fchip("gate-code-span")} ${qchip(2)}`, `правило начинается на :292 ${c("check.mjs", 292, 293, "the quote shares a word of four letters or more")}`)}
${E(183, `<code>rnd/SKILL.md:191</code>, <code>:34</code>`, `только как причина в механизме ${(() => { const m = R.mechanisms.findIndex((x) => JSON.stringify(x).includes("E183")); return `<span class="chip" title="${esc(R.mechanisms[m].name)}">M${m + 1}</span>`; })()}; ${EMPTY("не разобрана")}`, `<span class="tag bad">нет строки 191</span> в файле ${TEXT["SKILL.md"].length - 1} строк`)}
${E(185, `<code>check.mjs:461</code>`, fchip("installed-missing-dir"), `стоит ${c("check.mjs", 461, 461, "--installed does not contain")}`)}
${E(186, `19 адресов на 603e30f`, fchip("ledger-open"), EMPTY("адреса другой ревизии; не сверялись"))}
${E(188, `без строки`, fchip("ledger-open"), `ревью ставит на :107 ${c("SKILL.md", 107, 107, "scripts/check.mjs")}`)}
${E(194, `без строк`, fchip("ledger-open"), EMPTY("нет адресов"))}
${E(196, `<code>SKILL.md:92</code>, <code>:103</code>, <code>:129</code>; <code>reflection.md:82</code>, <code>:97</code>`, fchip("lens-offer"), `стоят ${c("SKILL.md", 92, 92, "can come to hold")} ${c("reflection.md", 82, 82, "can come to hold")}`)}
${E(197, `<code>SKILL.md:126-127</code>, <code>:135</code>`, fchip("request-marks"), `стоят ${c("SKILL.md", 135, 135, "each agent's marks")}`)}
</tbody></table>`;
const frameD = frame("d", "(d)", "Подробности › Связи: страницы, другие навыки, записи репозитория — и обратный вид от единицы",
  `ссылки страниц rnd ${P.text}; «Stands at» в DECISIONS.md и адреса в ISSUES.md ${P.repo}; импорты ${P.code}; находки и маршруты — review.json ${P.rec}; сверка адресов — ${P.g1}`,
  `держит ли каждый адрес ISSUES то, что запись о нём говорит; исследования за строками`,
  shell("details", `<div class="frame"><div class="col">
    <div class="seg mk-sub"><button>Структура</button><button>Механики</button><button>Сценарии</button><button aria-pressed="true">Связи</button><button>Покрытие</button></div>
    ${graphD}
    ${tableD}
  </div>${panelD}</div>`));

// ---------------------------------------------------------------- (e) the text as prose, units and findings
const ROLE = { 25: "заголовок и правило", 26: "шаг 1", 27: "шаг 2 · первая часть", 28: "пункт плана", 29: "пункт плана · Create", 30: "пункт плана · переписывание", 31: "пункт плана · раунды",
  32: "пункт плана", 33: "шаг 2 · ожидание", 34: "шаг 3", 35: "шаг 4", 36: "шаг 5", 37: "шаг 6", 38: "шаг 7", 39: "шаг 8", 40: "шаг 9" };
const range = (b) => b.added.split(/,\s*/).map((r) => r.split("-").map(Number)).map(([x, y = x]) => [x, y]);
const fcard = (id, n) => { const f = F[id]; const bs = blocksOf("f", id); const k = bs.indexOf(n) + 1;
  return `<div class="card mk-icard"><div class="card-head"><span class="chip">F${esc(id)}</span><span class="card-type">Замечание · ${DIR[f.direction]} · ${EV[f.evidence]}</span>${bs.length > 1 ? `<span class="small muted">блок ${k || "—"} из ${bs.length}</span>` : ""}<span class="tag open status">Открыто</span></div>
  <div class="card-title">${inline(f.title)}</div>${f.fix ? `<div class="card-fix"><b>Предлагаемое исправление</b>${inline(clip(f.fix, 260))}</div>` : ""}
  <div class="mk-btns"><button class="btn sm"><span class="kbd">f</span> Исправить</button><button class="btn sm"><span class="kbd">n</span> Оставить</button><button class="btn sm"><span class="kbd">o</span> Другое…</button><button class="btn sm">Отложить… <span class="kbd">d</span></button></div></div>`; };
const qcard = (k, n) => { const x = R.questions[k - 1]; const bs = blocksOf("q", k);
  return `<div class="card mk-icard"><div class="card-head"><span class="chip">Q${k}</span><span class="card-type">${QK[x.kind]} · owner</span>${bs.length > 1 ? `<span class="small muted">блок ${bs.indexOf(n) + 1} из ${bs.length}</span>` : ""}<span class="tag open status">Открыто</span></div>
  <div class="card-title q">${inline(x.text)}</div>${x.recommendation ? `<div class="card-rec"><b>Рекомендация ревьюера:</b> ${inline(clip(typeof x.recommendation === "string" ? x.recommendation : (x.recommendation.text ?? JSON.stringify(x.recommendation)), 220))}</div>` : ""}
  <div class="mk-btns"><button class="btn sm">Ответить здесь</button><button class="btn sm">Отложить… <span class="kbd">d</span></button></div></div>`; };
const icard = (k) => { const x = R.ideas[k - 1];
  return `<div class="card mk-icard idea"><div class="card-head"><span class="chip">I${k}</span><span class="card-type">Идея · необязательно</span><span class="tag open status">Открыто</span></div><div class="card-title">${inline(x.title)}</div>
  <div class="mk-btns"><button class="btn sm"><span class="kbd">f</span> Взять</button><button class="btn sm"><span class="kbd">n</span> Пропустить</button></div></div>`; };
const unitE = (n) => { const b = B(n); const it = itemsOn(n); const [[a], last] = [range(b)[0], range(b).at(-1)]; const z = last[1];
  const scr = /scripts\/check\.mjs/.test(lines("SKILL.md", a, z)) ? `<span class="mk-scrchip">⚙ check.mjs · ${n === 35 ? "формат" : "gate"}</span>` : "";
  return `<div class="mk-unit${n === 39 ? " sel" : ""}${b.verdict !== "keep" ? " v-" + b.verdict : ""}">
    <div class="mk-um"><span class="fn-id">B${n}</span><span class="mk-role">${ROLE[n]}</span><span class="mk-cite">:${a}${z !== a ? "-" + z : ""}</span>${vtag(b.verdict)}${scr}</div>
    <div class="mk-ut">${prose("SKILL.md", a, z)}</div>
    <div class="mk-ud"><b>что заставляет делать</b> ${inline(b.does)}</div>
    ${[...it.f.map((id) => fcard(id, n)), ...it.qs.map((k) => qcard(k, n)), ...it.is.map(icard)].join("")}
  </div>`; };
const unitsE = [25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40];
const b39 = B(39);
const panelE = `
<aside class="panel"><div class="panel-head"><div class="panel-kicker">Единица B39 · шаг 8 · SKILL.md:124-130 ${vtag(b39.verdict)}</div><div class="panel-title">Reflect</div></div>
<div class="panel-body">
  <h4 class="mk-ph">Что заставляет делать ${P.rec}</h4><p class="small">${inline(b39.does)}</p>
  <h4 class="mk-ph">Факты</h4><p class="small">${EMPTY("факты внутри единицы не выделял никто: запись делит до блока, не до условия")}</p>
  <h4 class="mk-ph">Основание</h4><p class="small">D3 стоит здесь ${c("DECISIONS.md", standsAt(3)[0], standsAt(3)[0], "step 8")} ${P.repo}; для остальных строк ${EMPTY("не названо")}</p>
  <h4 class="mk-ph">В потоках ${P.rec}</h4><p class="small">${R.routes.map((r, i) => { const k = r.steps.findIndex((s) => s.block === 39); return k < 0 ? "" : `<span class="chip">маршрут ${i + 1} · шаг ${k + 1}</span> `; }).join("")}</p>
  <h4 class="mk-ph">Агенты ${P.text}</h4><p class="small">${ag("req")} читатель запроса ${ag("audit")} аудитор ${ag("lens", 1)} линзы шага 8</p>
  <h4 class="mk-ph">Уровень</h4><p class="small">прочитано; ни одной сессии с читателем запроса на сдаче ${fchip("sessions-missing")}</p>
  <h4 class="mk-ph">Требования ${P.rec}</h4><p class="small">${(b39.serves ?? []).map((k) => `<span class="chip" title="${esc(R.requirements[k - 1]?.text ?? "")}">R${k}</span>`).join(" ")}</p>
</div></aside>`;
const frameE = frame("e", "(e)", "Diff › SKILL.md «как текст»: шаги прозой, единицы ревью, их объяснение и пункты",
  `текст SKILL.md:79-140 ${P.text}; деление на блоки B25…B40, «что заставляет делать», вердикты, находки, вопросы, идеи — review.json ${P.rec}; роль единицы — ${P.g1}`,
  `факты внутри единицы; основание каждой строки (кроме решений DECISIONS); «видели в сессиях» по единице`,
  shell("diff", `<div class="mk-diffbar"><div class="seg"><button aria-pressed="true">Требует внимания</button><button>Весь</button></div><div class="seg"><button aria-pressed="true">как текст</button><button>как diff</button></div>
    <span class="small muted">слой:</span><div class="seg"><button>основание</button><button aria-pressed="true">направления</button><button>изменение</button></div></div>
  <div class="mk-dframe">${treeC.replace('l2 sel">check.mjs', 'l2">check.mjs').replace('l1">SKILL.md', 'l1 sel">SKILL.md')}<div class="col mk-ecol">
    <div class="fh mk-fh2"><span class="path"><span class="dir">plugins/entrust/plugin/skills/rnd/&lrm;</span><b>SKILL.md</b></span><span class="meta">«Take the steps» · ${unitsE.length} единиц · открыто 15 из 15 решений файла</span><label class="viewed-box"><input type="checkbox"> Просмотрен</label></div>
    <div class="mk-fold">… 24 единицы до шагов — Choose the route, Terms, Facts, Agents, With no user — <span class="linkbtn">развернуть</span></div>
    ${unitsE.map(unitE).join("")}
  </div>${panelE}</div>`));

// ---------------------------------------------------------------- (f) review results by version
const cnt = (a, k) => a.reduce((m, x) => (m[x[k]] = (m[x[k]] ?? 0) + 1, m), {});
const byDir = cnt(R.findings, "direction"), byV = cnt(R.blocks, "verdict");
const reqState = (x) => x.met ?? (x.doubt ? "doubt" : "not"); const byMet = R.requirements.reduce((m, x) => (m[reqState(x)] = (m[reqState(x)] ?? 0) + 1, m), {});
const reqIds = (k) => R.requirements.filter((x) => reqState(x) === k).map((x) => `R${x.id}`).join(", ");
const frameF = frame("f", "(f)", "Сводка › ревью по версиям навыка",
  `строка v0 — review.json (passport, findings, questions, ideas, requirements, blocks) ${P.rec}`,
  `v1 и дальше: ревью ещё не было; что изменилось между версиями — нет второй записи`,
  shell("summary", `<div class="frame"><div class="col">
  <div class="section-h"><h2>Ревью по версиям</h2><span class="muted">каждая итерация навыка и что о ней сказало ревью</span></div>
  <table class="tbl mk-vt"><thead><tr><th>Версия</th><th>Ревизия</th><th>Вывод</th><th>Замечания по направлениям</th><th>Вопросы · идеи</th><th>Требования</th><th>Блоки по вердикту</th><th>Сессии</th></tr></thead><tbody>
  <tr class="sel"><td><b>v0</b><div class="small muted">${esc(R.passport.reviewedAt)}</div></td><td class="mono small">${esc(R.passport.head)}<div class="muted">база: ${esc(R.passport.base)}</div></td><td>${esc(R.verdict.split("\n")[0])}</td>
    <td>${Object.entries(byDir).map(([k, v]) => `<div>${DIR[k]} <b>${v}</b></div>`).join("")}</td><td>${R.questions.length} · ${R.ideas.length}</td>
    <td><div>по коду, без запуска <b>${byMet.read ?? 0}</b></div><div>выполнено и проверено <b>${byMet.ran ?? 0}</b></div><div>не выполнено <b>${byMet.not ?? 0}</b> <span class="muted small">${reqIds("not")}</span></div><div>под вопросом <b>${byMet.doubt ?? 0}</b> <span class="muted small">${reqIds("doubt")}</span></div></td>
    <td>${Object.entries(byV).map(([k, v]) => `<span class="tag ${VERD[k][0]}">${VERD[k][1]} ${v}</span>`).join(" ")}</td><td><span class="tag bad">0 запущено</span></td></tr>
  <tr><td><b>v1</b></td><td colspan="7">${EMPTY("ревью ещё не было")}</td></tr>
  </tbody></table>
  <div class="mk-card" style="margin-top:14px"><div class="mk-card-h">v0 → v1: что изменилось в поведении</div><p class="small">${EMPTY("нужна вторая запись; сравнение по единицам и фактам — слой «изменение»")}</p></div>
  </div><aside class="panel"><div class="panel-head"><div class="panel-kicker">v0 · ${esc(R.passport.head)}</div><div class="panel-title">${esc(R.recommendation)}</div></div><div class="panel-body"><p class="small">${esc(R.coverageStructured[8].text)}</p></div></aside></div>`));

// ---------------------------------------------------------------- the page
const MK_CSS = fs.readFileSync(path.join(here, "mockups.css"), "utf8");
const JS = fs.readFileSync(path.join(here, "mockups.js"), "utf8");
const html = `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Макеты ревью навыка</title>
<style>${CSS}</style><style>${MK_CSS}</style></head>
<body>
<header class="mk-top"><div><h1>Макеты видов ревью навыка: rnd на 08ee1d4</h1>
<p>Каждый кадр — макет внутри нынешней оболочки страницы review 0.53.1. Значения взяты из <code>review.json</code> ревью v0, из текста rnd на 08ee1d4 и из DECISIONS.md / ISSUES.md; где значения нужен разбор, которого никто не делал, поле пустое и подписано. Наведите на адрес <span class="mk-cite">файл:строка</span> — увидите строку.</p>
<div class="mk-pvl">${Object.values(P).join(" ")} <span class="mk-empty">— пусто, и почему</span></div></div>
<div class="mk-theme"><button class="btn sm" data-theme-set="light">Светлая</button><button class="btn sm" data-theme-set="dark">Тёмная</button><button class="btn sm" data-theme-set="">Как в системе</button></div></header>
${frameA}${frameB}${frameC}${frameD}${frameE}${frameF}
<script>${JS}</script>
</body></html>`;
fs.writeFileSync(path.join(here, "mockups.html"), html);
console.log(`mockups.html: ${html.length} bytes, ${cites} citations checked`);
