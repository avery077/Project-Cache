# Project-Cache · 生存知識庫

Offline-first survival knowledge website in Traditional Chinese and English, written to apply anywhere in the world.
離線優先的生存知識網站，繁體中文及英文雙語，內容全球通用。

- v1: plain text, readable on a phone, works fully offline after the first visit (PWA + Service Worker)
- Zero dependencies: only needs Node.js 18+ (no `npm install`)

## Reviewing content · 審閱內容

Medical and safety content is still unreviewed. If you are a qualified professional, please see [REVIEW.md](REVIEW.md) and [CONTRIBUTING.md](CONTRIBUTING.md).
醫療及安全內容尚未經專業審閱。如你是合資格專業人士，請參閱 [REVIEW.md](REVIEW.md) 及 [CONTRIBUTING.md](CONTRIBUTING.md)。

## Quick start

```sh
npm run build   # content/ → dist/
npm run serve   # http://localhost:8080
npm run dev     # build + serve
```

## Structure

```
content/
  zh/01-first-aid.md     中文文章
  en/01-first-aid.md     English article (same slug = linked translations)
static/                  CSS, JS, icon, manifest (copied as-is into dist/)
scripts/
  build.mjs              builds HTML pages, content.json and sw.js
  markdown.mjs           tiny Markdown converter
  sw.template.js         Service Worker (precache everything, cache-first)
  serve.mjs              local test server
site.config.json         per-language UI text (site name, labels, disclaimer)
dist/                    build output (git-ignored) — deploy this folder
```

## Writing an article

Each article is a Markdown file with front matter:

```md
---
title: 急救
slug: first-aid          # same slug in zh/ and en/ links the two versions
order: 1                 # position in the contents list
summary: One-line description
status: outline          # remove when the article is finished
sources:
  - Where the information comes from (and its licence)
---

## Section heading       ← each ## becomes its own <section> (a future "page")
- bullet points, **bold**, [links](https://…)
> Warning box
```

The build warns if an article exists in only one language.

## Content licensing rules

- Base content on **public domain** sources (US Army FM 21-76, FEMA / Ready.gov, US CDC) or original writing.
- Non-public-domain sources (WHO, IFRC / Red Cross, national agencies) are **reference only**: rewrite in your own words, never copy.
- Keep content universal: no country-specific hotlines, agencies or warning systems. Say "your local emergency number (e.g. 112, 911, 999)" and "your local weather service".
- List sources in each article's `sources` front matter.
- Licence for the site's own text: not decided yet (CC BY-SA 4.0 or CC BY 4.0 suggested).

## Offline / PWA

`build.mjs` lists every file in `dist/` inside `sw.js` and stamps a version hash,
so after any content change the next visit downloads the new version automatically.
Service Workers need `https://` or `localhost`; to test offline on a phone, deploy
`dist/` to an https host (e.g. GitHub Pages, Netlify, Cloudflare Pages).

## Future UI

Pages are plain semantic HTML with `data-slug` / `data-section` hooks, and
`dist/content.json` holds all article metadata and headings, so a polished UI
or a book-style page-flip view can be layered on without changing the content.
