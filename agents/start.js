/* Opens the visitor's AI with the agent's instructions already in the box. Gemini can't do that, so it is copied to paste. */
(() => {
  "use strict";
  const next = document.getElementById("next"), links = [...document.querySelectorAll("[data-ai]")];
  const FILL = { chatgpt: "https://chatgpt.com/?q=", claude: "https://claude.ai/new?q=" };
  let text = "";
  fetch("/agents/resume-builder/SKILL.md").then(r => { if (!r.ok) throw 0; return r.text(); }).then(raw => {
    text = raw.replace(/^---[\s\S]*?---\s*/, "").trim();
    links.forEach(a => { if (FILL[a.dataset.ai]) a.href = FILL[a.dataset.ai] + encodeURIComponent(text); });
  }).catch(() => { next.textContent = "The agent didn't load. Check your connection and refresh the page."; });
  const copy = t => {
    const box = document.createElement("textarea"); box.value = t; box.readOnly = true; box.style.position = "fixed"; box.style.opacity = "0";
    document.body.append(box); box.select(); box.setSelectionRange(0, t.length);
    let ok = false; try { ok = document.execCommand("copy"); } catch { /* not supported */ }
    box.remove(); return ok;
  };
  links.forEach(a => a.addEventListener("click", event => {
    if (!text) { event.preventDefault(); next.textContent = "Still loading. Try again in a second."; return; }
    const copied = copy(text), gemini = a.dataset.ai === "gemini";
    if (gemini && !copied) { event.preventDefault(); next.textContent = "Copy didn't work here. Try ChatGPT or Claude, or open the instructions at the bottom of this page."; return; }
    next.textContent = gemini ? "Copied. In Gemini, paste it in the box and press send." : "If the chat box is empty, paste and press send. It is already copied.";
    window.dispatchEvent(new CustomEvent("xshawalx:analytics", { detail: { event: "open_" + a.dataset.ai, slug: "resume-interviewer" } }));
  }));
})();
