/* Search box for the tools list. Hidden until this script runs, so the page works without it. */
(() => {
  "use strict";
  const box = document.getElementById("finder"), input = document.getElementById("find"), found = document.getElementById("found");
  const cards = [...document.querySelectorAll("[data-find]")], groups = [...document.querySelectorAll(".group")];
  box.hidden = false;
  input.addEventListener("input", () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    cards.forEach(c => { c.hidden = !words.every(w => c.dataset.find.includes(w)); if (!c.hidden) shown++; });
    groups.forEach(g => { g.hidden = !g.querySelector("[data-find]:not([hidden])"); });
    found.textContent = !words.length ? "" : shown ? shown + (shown === 1 ? " tool found" : " tools found") : "Nothing yet. DM me and I might build it.";
  });
})();
