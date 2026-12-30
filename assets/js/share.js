/* Share buttons. Add <section data-share="Short text"></section> to a page.
   Every button sends: the text, an empty line, then the page link. */
(() => {
  "use strict";
  const url = document.querySelector('link[rel="canonical"]')?.href || location.href;
  const track = slug => window.dispatchEvent(new CustomEvent("xshawalx:analytics", { detail: { event: "share_prompt", slug } }));
  document.querySelectorAll("[data-share]").forEach(box => {
    const text = box.dataset.share + "\n\n" + url, q = encodeURIComponent(text);
    box.classList.add("share");
    const h = document.createElement("h2"); h.textContent = "Know someone who needs this?";
    const row = document.createElement("div"); row.className = "share-row";
    const status = document.createElement("p"); status.className = "share-status"; status.setAttribute("role", "status");
    for (const [name, href] of [["WhatsApp", "https://wa.me/?text=" + q], ["Threads", "https://www.threads.com/intent/post?text=" + q], ["LinkedIn", "https://www.linkedin.com/feed/?shareActive=true&text=" + q]]) {
      const a = document.createElement("a"); a.textContent = name; a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", "Share on " + name); a.addEventListener("click", () => track(name.toLowerCase())); row.append(a);
    }
    const copy = document.createElement("button"); copy.type = "button"; copy.textContent = "Copy link";
    copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(text); status.textContent = "Copied. Paste it anywhere."; }
      catch { status.textContent = url; }
      track("copy");
    });
    row.append(copy); box.append(h, row, status);
  });
})();
