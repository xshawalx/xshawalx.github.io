# xshawalx.github.io

Personal website for Shawal (@xshawalx). Static HTML, CSS and plain JavaScript on GitHub Pages. No framework. Only the tools list has a small build script.

## Pages and where they live

| Route | Source |
|---|---|
| `/` | `index.html` (links are edited directly in this file) |
| `/tools/` | Built from `tools/tools.json` with `node scripts/build-tools.mjs` |
| `/fitness/` and `/agents/` | Redirect to `/tools/` |
| `/tools/check-protein/` (Protein Check) | `tools/check-protein/`, data in `data.js`. `/fitness/semak-protein/` redirects here |
| `/tools/first-gym-visit/` (First Gym Visit Planner) | `tools/first-gym-visit/`; answers stay in the visitor's browser |
| `/prompts/` (AI Prompt Library) | Separate repo: `xshawalx/prompts` |
| `/ugc/` | Retired Dec 2026. `ugc/` only redirects old links to the homepage |

`prompts/index.html` in this repo is only a fallback. Edit the library in its own repo.

## Design

Dark and minimal. Shared styles: `assets/css/personal-v2.css`.

- Background `#101011`, card `#19191b`, border `#303033`
- Text `#f5f4f1`, muted `#a9a9ad`, accent `#e8c99e`
- System fonts, 590px page width, phone first

## Analytics

`assets/js/analytics.js` stays off until a GA4 measurement ID is added. `assets/js/signup.js` (email card) stays off until a Kit form number is added. Both are also loaded by the Prompt Library.

## Legacy files

Not used by the current home, Fitness or Protein Check pages: `links.js`, root `app.js`, `styles.css`, `styles-v2.css`, `styles-v3.css` and `preview-v2/` (old prototype, which still loads `styles-v3.css`). Check references before removing any of them.

## Rules

- Keep existing URLs working.
- Never commit secrets, private sheet IDs or visitor data.
