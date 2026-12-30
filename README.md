# xshawalx.github.io

Personal website for Shawal (@xshawalx). Static HTML, CSS and plain JavaScript on GitHub Pages. No framework.

## Pages and where they live

| Route | Source |
|---|---|
| `/` | `index.html` (links are edited directly in this file) |
| `/agents/` | `agents/index.html`. Each agent has its own folder; `agents/start.js` opens ChatGPT or Claude with the instructions filled in |
| `/fitness/` | `fitness/index.html`, the list of fitness tools |
| `/fitness/first-gym-visit/` | First Gym Visit Planner; answers stay in the visitor's browser |
| `/fitness/check-protein/` | Protein Check, data in `data.js` |
| `/tools/`, `/tools/first-gym-visit/`, `/fitness/semak-protein/` | Redirects for old links |
| `/prompts/` (AI Prompt Library) | Separate repo: `xshawalx/prompts` |
| `/ugc/` | Retired Dec 2026. `ugc/` only redirects old links to the homepage |

`prompts/index.html` in this repo is only a fallback. Edit the library in its own repo.

## Design

Dark and minimal. One stylesheet for every page, AI Prompts included: `assets/css/site.css`. Links are grouped lists, not separate boxes. One main button style.

- Background `#101011`, card `#19191b`, border `#303033`
- Text `#f5f4f1`, muted `#a9a9ad`, accent `#e8c99e`
- System fonts, 590px page width, phone first

## Share buttons

Add `<section data-share="Short text"></section>` to any page that loads `assets/js/share.js`.

## Contact

Instagram only. No email address or contact form on the site.

## Analytics

`assets/js/analytics.js` stays off until a GA4 measurement ID is added. `assets/js/signup.js` (email card) stays off until a Kit form number is added. Both are also loaded by the Prompt Library.

## Legacy files

Not used by the current home, Fitness or Protein Check pages: `links.js`, root `app.js`, `styles.css`, `styles-v2.css`, `styles-v3.css` and `preview-v2/` (old prototype, which still loads `styles-v3.css`). Check references before removing any of them.

## Rules

- Keep existing URLs working.
- Never commit secrets, private sheet IDs or visitor data.
