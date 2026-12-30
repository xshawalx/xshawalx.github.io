/*
  Email sign-up card, shared by every page (Kit, kit.com).
  ACTIVATE: put the public Kit form number in KIT_FORM_ID. Until then nothing shows.
  Rules: appears after 2 minutes on the site, then not again for 7 days, never after sign-up.
*/
(() => {
  "use strict";
  const KIT_FORM_ID = ""; // digits only
  if (!/^\d+$/.test(KIT_FORM_ID)) return;
  const ACTION = "https://app.kit.com/forms/" + KIT_FORM_ID + "/subscriptions";
  // Sign-up boxes that are part of a page (for example on /tools/) stay hidden until the form is connected.
  document.querySelectorAll("[data-signup]").forEach(box => { box.querySelector("form").action = ACTION; box.hidden = false; });

  const WAIT = 2 * 60 * 1000, SNOOZE = 7 * 24 * 60 * 60 * 1000;
  const read = (store, key) => { try { return window[store].getItem(key); } catch { return null; } };
  const write = (store, key, value) => { try { window[store].setItem(key, value); } catch { /* storage blocked */ } };

  if (read("localStorage", "xshawalx-signup-done")) return;
  if (Date.now() - Number(read("localStorage", "xshawalx-signup-shown") || 0) < SNOOZE) return;

  // The two minutes count across pages in the same visit.
  let start = Number(read("sessionStorage", "xshawalx-visit-start"));
  if (!start) { start = Date.now(); write("sessionStorage", "xshawalx-visit-start", String(start)); }

  function tryShow() {
    const typing = document.activeElement && document.activeElement.matches("input,textarea,select");
    if (document.hidden || typing || document.querySelector("dialog[open]")) { setTimeout(tryShow, 5000); return; }
    if (Date.now() - Number(read("localStorage", "xshawalx-signup-shown") || 0) < SNOOZE) return;
    show();
  }

  function show() {
    const card = document.createElement("aside");
    card.className = "signup";
    card.setAttribute("aria-labelledby", "signup-title");
    card.innerHTML =
      '<button type="button" class="signup-close" aria-label="Close">×</button>' +
      '<h2 id="signup-title">Want the next one by email?</h2>' +
      '<p>I only use your email to tell you about new tools, prompts and ebooks I make. Unsubscribe anytime.</p>' +
      '<form method="post" target="_blank"><label for="signup-email">Email</label>' +
      '<input id="signup-email" name="email_address" type="email" autocomplete="email" required maxlength="200">' +
      '<button type="submit" class="signup-send">Keep me posted</button></form>';
    const form = card.querySelector("form");
    form.action = ACTION;
    const close = () => { card.remove(); document.removeEventListener("keydown", onKey); };
    const onKey = event => { if (event.key === "Escape") close(); };
    card.querySelector(".signup-close").addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    form.addEventListener("submit", () => {
      write("localStorage", "xshawalx-signup-done", "1");
      window.dispatchEvent(new CustomEvent("xshawalx:analytics", { detail: { event: "email_signup" } }));
      setTimeout(close, 0);
    });
    document.body.append(card);
    write("localStorage", "xshawalx-signup-shown", String(Date.now()));
  }

  setTimeout(tryShow, Math.max(0, start + WAIT - Date.now()));
})();
