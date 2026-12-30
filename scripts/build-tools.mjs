/*
  Rebuilds /tools/ and its sitemap lines from tools/tools.json.
  New tool: add one entry to tools.json, then run: node scripts/build-tools.mjs
  The page, the Google description, the search and the sitemap all update from that list.
*/
import fs from "node:fs";
const root = new URL("../", import.meta.url);
const read = p => fs.readFileSync(new URL(p, root), "utf8");
const write = (p, s) => fs.writeFileSync(new URL(p, root), s);
const SITE = "https://xshawalx.github.io";
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const tools = JSON.parse(read("tools/tools.json"));

// Description: as many tool names as fit in about 155 characters, which is roughly what Google shows.
// The newest tools should come first in each group so their names appear here.
let names = tools.map(t => t.name), description;
do { description = `Free online tools with no account needed: ${names.join(", ")}${names.length < tools.length ? " and more" : ""}.`; names = names.slice(0, -1); }
while (description.length > 155 && names.length);

const title = "Free Tools for Job Hunting, Gym and Everyday Life | Shawal";
const groups = [...new Set(tools.map(t => t.group))];
const card = t => `<a class="project" href="${t.url}" data-find="${esc([t.name, t.text, t.words, t.group].join(" ").toLowerCase())}"><span class="mini" aria-hidden="true">${esc(t.icon)}</span><span><strong>${esc(t.name)}</strong><small>${esc(t.text)}</small></span><span class="arrow" aria-hidden="true">↗</span></a>`;
const ld = { "@context": "https://schema.org", "@type": "ItemList", name: "Useful tools", itemListElement: tools.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: SITE + t.url })) };

write("tools/index.html", `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#101011">
<title>${title}</title>
<meta name="description" content="${esc(description)}"><meta name="author" content="Shawal @xshawalx"><link rel="canonical" href="${SITE}/tools/">
<meta property="og:type" content="website"><meta property="og:site_name" content="Shawal"><meta property="og:title" content="${title}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${SITE}/tools/"><meta property="og:image" content="${SITE}/assets/social-preview.png">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${SITE}/assets/social-preview.png">
<link rel="icon" href="/favicon-shawal.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/css/personal-v2.css"><link rel="stylesheet" href="/assets/css/site-extras.css">
<script src="/assets/js/analytics.js" defer></script><script src="/assets/js/signup.js" defer></script><script src="/tools/tools.js" defer></script>
<script type="application/ld+json">${JSON.stringify(ld)}</script></head>
<body><a class="skip-link" href="#main">Skip to content</a><main id="main"><div class="top"><a class="back" href="/">← Home</a><span class="tag">Tools</span></div>
<header class="subhead"><h1>Useful tools.</h1><p>Free tools for job hunting, the gym and everyday life. No account needed on this website.</p></header>
<div id="finder" hidden><label for="find">Search tools</label><input id="find" type="search" placeholder="e.g. resume, gym" autocomplete="off"><p class="note" id="found" role="status"></p></div>
${groups.map(g => `<section class="group"><h2>${esc(g)}</h2><div class="stack">${tools.filter(t => t.group === g).map(card).join("")}</div></section>`).join("\n")}
<section><h2>What should I build next?</h2><div class="introcard"><h3>Tell me what you wish existed.</h3><p>I plan to add more tools here. If something at work, at the gym or while job hunting keeps annoying you, send me a DM on Instagram.</p></div></section>
<section data-signup hidden><h2>New tools by email</h2><div class="formbox"><p>Get one short email when a new tool goes live. Unsubscribe anytime.</p><form method="post" target="_blank"><label for="tools-email">Email</label><input id="tools-email" name="email_address" type="email" autocomplete="email" required maxlength="200"><button class="submit" type="submit">Tell me about new tools</button></form></div></section>
<footer><a class="ig-cta" href="https://www.instagram.com/xshawalx/">Questions? DM me on Instagram ↗</a><p>Shawal · @xshawalx</p></footer></main></body></html>
`);

let map = read("sitemap.xml").replace(/  <url>\s*<loc>[^<]*\/fitness\/semak-protein\/<\/loc>[\s\S]*?<\/url>\n/, "");
for (const t of [{ url: "/tools/" }, ...tools].filter(t => !t.url.startsWith("/prompts/"))) {
  if (!map.includes(`<loc>${SITE}${t.url}</loc>`)) map = map.replace("</urlset>", `  <url>\n    <loc>${SITE}${t.url}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>`);
}
write("sitemap.xml", map);
console.log(tools.length + " tools. Description (" + description.length + "): " + description);
