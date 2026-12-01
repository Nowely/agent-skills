// Theme buttons, and the arrows of the two drawn views: each container lists its edges in data-edges as
// [from id, to id, class, {fa, fb, side, bend}]; side "down" joins bottom to top, "left" bends out of the left edges.
(function () {
  for (const b of document.querySelectorAll("[data-theme-set]")) b.addEventListener("click", () => {
    const t = b.dataset.themeSet;
    if (t) document.documentElement.setAttribute("data-theme", t); else document.documentElement.removeAttribute("data-theme");
  });
  const KINDS = ["plain", "q", "agent", "agentc", "ret", "script", "scriptret", "own", "other", "repo", "run"];
  const defs = `<defs>${KINDS.map((k) => `<marker id="mh-${k}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="mk-mh ${k}" d="M0,0 L8,4 L0,8 z"/></marker>`).join("")}</defs>`;
  function draw(box) {
    const svg = box.querySelector(":scope > svg.mk-svg"); if (!svg) return;
    const bb = box.getBoundingClientRect();
    svg.setAttribute("width", bb.width); svg.setAttribute("height", bb.height);
    const rect = (id) => { const el = document.getElementById(id); if (!el) return null; const r = el.getBoundingClientRect();
      return { l: r.left - bb.left, r: r.right - bb.left, t: r.top - bb.top, b: r.bottom - bb.top, w: r.width, h: r.height }; };
    const paths = JSON.parse(box.dataset.edges).map(([a, b, k, o = {}]) => {
      const A = rect(a), B = rect(b); if (!A || !B) return "";
      let d;
      if (o.side === "down") {
        const x = A.l + A.w / 2; d = `M${x},${A.b} L${x},${B.t - 1}`;
      } else if (o.side === "left") {
        const y1 = A.t + A.h * (o.fa ?? .5), y2 = B.t + B.h * (o.fb ?? .5), bend = o.bend ?? 36;
        const x1 = A.l, x2 = B.l; d = `M${x1},${y1} C${x1 - bend},${y1} ${x2 - bend},${y2} ${x2 - 1},${y2}`;
      } else if (A.r <= B.l) {
        const y1 = A.t + A.h * (o.fa ?? .5), y2 = B.t + B.h * (o.fb ?? .5), m = (A.r + B.l) / 2;
        d = `M${A.r},${y1} C${m},${y1} ${m},${y2} ${B.l - 1},${y2}`;
      } else {
        const y1 = A.t + A.h * (o.fa ?? .5), y2 = B.t + B.h * (o.fb ?? .5), m = (A.l + B.r) / 2;
        d = `M${A.l},${y1} C${m},${y1} ${m},${y2} ${B.r + 1},${y2}`;
      }
      return `<path class="mk-e ${k}" d="${d}" marker-end="url(#mh-${k})"/>`;
    });
    svg.innerHTML = defs + paths.join("");
  }
  const all = () => document.querySelectorAll("[data-edges]").forEach(draw);
  window.addEventListener("load", all); window.addEventListener("resize", all);
  document.fonts?.ready.then(all);
  all();
})();
