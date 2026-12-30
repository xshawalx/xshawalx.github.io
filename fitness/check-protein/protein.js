(() => {
  "use strict";
  const data = window.PROTEIN_DATA, $ = id => document.getElementById(id), PAGE = 8;
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const PROOF = [
    ["protein", "Protein amount test", () => data.links.protein],
    ["banned", "Banned substance test", () => data.links.banned],
    ["report", "Brand's own report", p => data.links.report[p.brand]]
  ];
  let limit = PAGE;
  $("checked").textContent = new Date(data.checked + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  function card(p) {
    const box = el("article", "", "item"), proofs = el("div", "", "proofs");
    box.append(el("h3", p.name), el("p", p.brand + ", " + p.type.toLowerCase()));
    for (const [key, label, link] of PROOF) {
      if (!p[key]) continue;
      const a = el("a", "✓ " + label);
      a.href = link(p); a.target = "_blank"; a.rel = "noopener noreferrer"; a.setAttribute("aria-label", label + ". Open proof for " + p.name);
      proofs.append(a);
    }
    box.append(proofs);
    if (p.region) box.append(el("p", p.region + ".", "region"));
    return box;
  }
  function render() {
    const words = $("q").value.toLowerCase().split(/\s+/).filter(Boolean), type = document.querySelector('[name="type"]:checked').value;
    const hits = data.products.filter(p => (!type || p.type === type) && (!$("amount").checked || p.protein) && words.every(w => (p.brand + " " + p.name).toLowerCase().includes(w)));
    $("list").replaceChildren(...hits.slice(0, limit).map(card));
    $("count").textContent = hits.length ? hits.length + (hits.length === 1 ? " product" : " products") + ". Tap a test to open the proof." : "";
    $("more").hidden = hits.length <= limit;
    $("none").hidden = hits.length > 0; $("list").hidden = !hits.length;
  }
  const reset = () => { limit = PAGE; render(); };
  $("search").addEventListener("submit", e => { e.preventDefault(); reset(); });
  $("search").addEventListener("input", reset);
  $("more").addEventListener("click", () => { limit += PAGE; render(); });
  render();
})();
