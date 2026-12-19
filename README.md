# Project-Cache · Survival Knowledge Cache

**English** · [繁體中文](README.zh-Hant.md)

An offline-first website of practical survival and emergency knowledge, in **English** and **Traditional Chinese**, written to apply anywhere in the world.

Open the site once and it keeps working with no internet connection, which is when this kind of information is most needed.

> [!WARNING]
> **Not medical or professional advice. Not a substitute for emergency services.**
> In an emergency, call your local emergency number first (for example 112, 911 or 999).
> All articles are **drafts that have not yet been reviewed** by medical, rescue or safety professionals. They may contain mistakes. Where they differ from official guidance in your country, follow the official guidance. See [Disclaimer](#disclaimer).

## What's inside

14 articles, each in both languages:

| # | Topic | # | Topic |
|---|---|---|---|
| 1 | First aid | 8 | Storms and floods |
| 2 | Water: storage, filtering and disinfection | 9 | Fire and evacuation |
| 3 | Emergency kit and home supplies | 10 | Communications and distress signals |
| 4 | Power and water outages | 11 | Extreme heat |
| 5 | Fire and shelter | 12 | If you are lost |
| 6 | Hygiene and infectious disease | 13 | Finding direction without GPS |
| 7 | Food storage and cooking without power | 14 | Psychological first aid |

The content is **global**: no country-specific hotlines, agencies or warning systems. Articles refer to "your local emergency number" and "your local weather service" instead.

## Features

- **Works offline.** A Service Worker saves every page on the first visit (PWA). It can be added to a phone's home screen.
- **Bilingual.** Each article exists in English and Traditional Chinese, linked to each other.
- **Plain and light.** v1 is plain text, readable on any phone, with no tracking and no external requests.
- **Zero dependencies.** Building needs only Node.js 18 or newer. No `npm install`.

Planned: a more polished interface, and later a book-style page-flip view.

## Quick start

```sh
git clone <this repository>
cd Project-Cache
npm run build   # content/ → dist/
npm run serve   # http://localhost:8080
npm run dev     # build + serve
```

To use it offline on a phone, deploy the `dist/` folder to any static host with **https** (for example GitHub Pages, Netlify or Cloudflare Pages), open it once, then optionally "Add to Home Screen". Service Workers only run on `https://` or `localhost`.

After any content change, the next visit downloads the new version automatically.

## Project structure

```
content/
  en/01-first-aid.md     English article
  zh/01-first-aid.md     Chinese article (same slug = linked translations)
static/                  CSS, JS, icon, manifest (copied as-is into dist/)
scripts/
  build.mjs              builds HTML pages, content.json and sw.js
  markdown.mjs           tiny Markdown converter
  sw.template.js         Service Worker (precache everything, cache-first)
  serve.mjs              local test server
site.config.json         per-language UI text (site name, labels, disclaimer)
REVIEW.md                checklist for professional reviewers
dist/                    build output (git-ignored); deploy this folder
```

### Writing an article

Each article is a Markdown file with front matter:

```md
---
title: First Aid
slug: first-aid          # same slug in zh/ and en/ links the two versions
order: 1                 # position in the contents list
summary: One-line description
status: draft            # shows a "not yet reviewed" note
sources:
  - Where the information comes from (and its licence)
---

## Section heading       ← each ## becomes its own <section>
- bullet points, **bold**, [links](https://…)
> Warning box
```

The build warns if an article exists in only one language. Each `##` section and `dist/content.json` give hooks for a future UI without changing the content.

## Help wanted: reviewers

The most valuable help is a check by people with real training: doctors, nurses, paramedics, pharmacists, first-aid instructors, public health, food safety and fire safety professionals, and search-and-rescue volunteers.

- **[REVIEW.md](REVIEW.md)** lists, item by item, what needs checking in each article, with the highest-risk items (P1) first.
- **[CONTRIBUTING.md](CONTRIBUTING.md)** explains how to report a result. You don't need to know Git: opening an issue with the *Content review* form is enough.
- Found a mistake? Open an issue with the *Content error* form. Mark it urgent if it could cause serious harm.

## Sources

Articles are based on **public domain** works and original writing, including:

- US Army FM 21-76 *Survival Manual* (1992) and FM 3-25.26 *Map Reading and Land Navigation*
- US CDC, FEMA / Ready.gov, US Fire Administration, USDA, US National Weather Service, US National Park Service, SAMHSA

Materials from WHO, IFRC / Red Cross and similar bodies are used **for reference only**: their ideas are checked against, but their text is never copied. Each article lists its sources in its front matter and at the end of the page.

## Licence

This repository uses two licences:

| What | Licence | File |
|---|---|---|
| Written content (`content/`) and documentation | [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (CC BY-SA 4.0) | [LICENSE-CONTENT](LICENSE-CONTENT) |
| Code (`scripts/`, `static/`, config) | [MIT](https://opensource.org/license/mit) | [LICENSE](LICENSE) |

In short, you may copy, translate, print, adapt and share the content, including commercially, as long as you **credit Project-Cache**, link to the licence, say if you changed it, and share your adapted version under the same licence. The public-domain source works remain public domain.

## Disclaimer

The information here is general and educational only. It is not medical, legal or professional advice and does not replace training, professional care or instructions from emergency services and local authorities. Situations differ, and guidelines change over time. The content is provided "as is", without warranty of any kind, and the authors and contributors accept no liability for any loss or injury arising from its use. Use your judgement, and get trained in first aid where you can.
