(() => {
  "use strict";
  const data = window.PROTEIN_DATA, $ = id => document.getElementById(id), PAGE = 8;
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const PROOF = [
    ["protein", "Protein amount tested", () => data.links.protein],
    ["banned", "Tested for banned substances", () => data.links.banned],
    ["report", "Brand's own lab report", p => data.links.report[p.brand]]
  ];
  let limit = PAGE;
  $("checked").textContent = new Date(data.checked + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  function card(p) {
    const box = el("article", "", "item");
    box.append(el("h3", p.name), el("p", p.brand + " · " + p.type, "brand"));
    for (const [key, label, link] of PROOF) {
      if (!p[key]) continue;
      const row = el("div", "", "proof"), a = el("a", "Open proof ↗");
      a.href = link(p); a.target = "_blank"; a.rel = "noopener noreferrer"; a.setAttribute("aria-label", label + ": open proof for " + p.name);
      row.append(el("span", label), a); box.append(row);
    }
    if (p.region) box.append(el("p", p.region + ".", "region"));
    return box;
  }
  function render() {
    const words = $("q").value.toLowerCase().split(/\s+/).filter(Boolean), type = $("type").value, proof = $("proof").value;
    const hits = data.products.filter(p => (!type || p.type === type) && (!proof || p[proof]) && words.every(w => (p.brand + " " + p.name).toLowerCase().includes(w)));
    $("list").replaceChildren(...hits.slice(0, limit).map(card));
    $("count").textContent = hits.length + (hits.length === 1 ? " product" : " products");
    $("more").hidden = hits.length <= limit;
    $("none").hidden = hits.length > 0;
  }
  const reset = () => { limit = PAGE; render(); };
  $("search").addEventListener("submit", e => { e.preventDefault(); reset(); });
  for (const id of ["q", "type", "proof"]) $(id).addEventListener("input", reset);
  $("more").addEventListener("click", () => { limit += PAGE; render(); });
  render();
})();
