#!/usr/bin/env node
// Project-Cache build script. Zero dependencies: needs only Node 18+.
// Reads content/<lang>/*.md, writes a static, offline-capable site into dist/.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, cpSync, existsSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { markdownToHtml, parseFrontMatter, escapeHtml } from './markdown.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = join(ROOT, 'content');
const STATIC = join(ROOT, 'static');
const DIST = join(ROOT, 'dist');

const site = JSON.parse(readFileSync(join(ROOT, 'site.config.json'), 'utf8'));
const LANGS = Object.keys(site.languages);

// ---------- load content ----------
function loadArticles(lang) {
  const dir = join(CONTENT, lang);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const raw = readFileSync(join(dir, file), 'utf8');
      const { data, body } = parseFrontMatter(raw);
      const slug = data.slug || file.replace(/\.md$/, '');
      const { html, headings } = markdownToHtml(body);
      return { lang, slug, file, ...data, order: Number(data.order ?? 999), html, headings };
    })
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

const articles = Object.fromEntries(LANGS.map((l) => [l, loadArticles(l)]));

// Warn when a slug exists in one language but not the other.
const allSlugs = new Set(LANGS.flatMap((l) => articles[l].map((a) => a.slug)));
for (const slug of allSlugs) {
  for (const l of LANGS) {
    if (!articles[l].some((a) => a.slug === slug)) console.warn(`⚠  ${slug}: missing ${l} version`);
  }
}

// ---------- templates ----------
const esc = escapeHtml;
const t = (L, key, n) => esc(String(L[key] ?? key).replace('{n}', n));

// Rough reading time: ~200 English words or ~400 CJK characters a minute.
function readMinutes(a) {
  const text = a.html.replace(/<[^>]+>/g, ' ');
  const cjk = (text.match(/[\u3400-\u9fff\uf900-\ufaff]/g) || []).length;
  const words = (text.replace(/[\u3400-\u9fff\uf900-\ufaff]/g, ' ').match(/[A-Za-z0-9]+/g) || []).length;
  return Math.max(1, Math.round(cjk / 400 + words / 200));
}

// Runs before first paint so saved text size / colour theme never flash.
const PREFS_SCRIPT = `<script>try{var d=document.documentElement,s=localStorage;d.dataset.theme=s.getItem('pc-theme')||'auto';d.dataset.size=s.getItem('pc-size')||'1'}catch(e){}</script>`;

function head({ L, title, description, up }) {
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#2f4f3a">
<link rel="manifest" href="${up}manifest.webmanifest">
<link rel="icon" href="${up}icons/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}icons/icon.svg">
<link rel="stylesheet" href="${up}assets/style.css">
${PREFS_SCRIPT}`;
}

function topicsMenu(lang, current) {
  const L = site.languages[lang];
  const items = articles[lang]
    .map((a) => `<li><a href="${a.slug}.html"${a.slug === current ? ' aria-current="page"' : ''}><span class="num">${a.order}</span>${esc(a.title || a.slug)}</a></li>`)
    .join('');
  return `<details class="menu topics-menu">
  <summary aria-label="${esc(L.topicsLabel)}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg><span class="label">${esc(L.topicsLabel)}</span></summary>
  <div class="menu-panel"><ol class="topics-list">${items}</ol></div>
</details>`;
}

function settingsMenu(L) {
  const themes = ['auto', 'light', 'dark', 'black']
    .map((k) => `<button type="button" data-set-theme="${k}">${esc(L['theme' + k[0].toUpperCase() + k.slice(1)])}</button>`)
    .join('');
  return `<details class="menu settings-menu">
  <summary aria-label="${esc(L.settingsLabel)}"><span aria-hidden="true" class="aa">Aa</span></summary>
  <div class="menu-panel">
    <p class="menu-heading">${esc(L.textSizeLabel)}</p>
    <div class="size-row"><button type="button" data-size-step="-1" aria-label="${esc(L.smallerLabel)}">A−</button><output class="size-value">100%</output><button type="button" data-size-step="1" aria-label="${esc(L.largerLabel)}">A+</button></div>
    <p class="menu-heading">${esc(L.themeLabel)}</p>
    <div class="theme-row">${themes}</div>
  </div>
</details>`;
}

function layout({ lang, title, body, depth, altHref, description = '', current = null }) {
  const L = site.languages[lang];
  const up = depth ? '../'.repeat(depth) : './';
  const other = LANGS.find((l) => l !== lang);
  const switcher = other && altHref
    ? `<a class="lang-switch" href="${altHref}" hreflang="${site.languages[other].htmlLang}" lang="${site.languages[other].htmlLang}">${esc(site.languages[other].switchLabel)}</a>`
    : '';
  return `<!doctype html>
<html lang="${L.htmlLang}" data-theme="auto" data-size="1">
<head>
${head({ L, title, description, up })}
</head>
<body>
<a class="skip" href="#main">${esc(L.skipLabel)}</a>
<header class="site-header">
  <div class="bar">
    <a class="site-title" href="${up}${lang}/index.html"><img src="${up}icons/icon.svg" alt="" width="28" height="28">${esc(L.siteName)}</a>
    <nav class="tools">
      ${topicsMenu(lang, current)}
      ${settingsMenu(L)}
      ${switcher}
    </nav>
  </div>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="site-footer">
  <p class="disclaimer">${L.disclaimer}</p>
  <p class="offline-status" role="status" data-online="${esc(L.online)}" data-offline="${esc(L.offline)}" data-ready="${esc(L.offlineReady)}"></p>
</footer>
<a class="to-top" href="#main" aria-label="${esc(L.topLabel)}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg></a>
<script src="${up}assets/app.js" defer></script>
</body>
</html>
`;
}

function articleBody(a, L, prev, next) {
  const toc = a.headings.filter((h) => h.level === 2);
  const tocHtml = toc.length
    ? `<details class="toc" open><summary>${esc(L.tocLabel)}</summary><ol>${toc
        .map((h) => `<li><a href="#${h.id}">${esc(h.text)}</a></li>`)
        .join('')}</ol></details>`
    : '';
  const sources = Array.isArray(a.sources) && a.sources.length
    ? `<section class="sources"><h2>${esc(L.sourcesLabel)}</h2><ul>${a.sources
        .map((s) => `<li>${markdownInlineSafe(s)}</li>`)
        .join('')}</ul></section>`
    : '';
  const notes = { outline: L.outlineNote, draft: L.draftNote };
  const status = notes[a.status] ? `<p class="status-note">${esc(notes[a.status])}</p>` : '';
  const pager = `<nav class="pager">${prev ? `<a class="prev" href="${prev.slug}.html" rel="prev"><small>← ${esc(L.prevLabel)}</small>${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="next" href="${next.slug}.html" rel="next"><small>${esc(L.nextLabel)} →</small>${esc(next.title)}</a>` : '<span></span>'}</nav>`;
  // data-page / data-section hooks are there for a future page-flip ("book") view.
  return `<article class="article" data-slug="${a.slug}">
<header class="article-head">
<p class="kicker"><span class="num">${a.order}</span> · ${t(L, 'readTime', readMinutes(a))}</p>
<h1>${esc(a.title || a.slug)}</h1>
${a.summary ? `<p class="summary">${esc(a.summary)}</p>` : ''}
${status}
</header>
${tocHtml}
<div class="article-body">
${a.html}
</div>
${sources}
<p class="article-actions"><button type="button" class="print-btn" hidden>${esc(L.printLabel)}</button> <a href="index.html">← ${esc(L.backLabel)}</a></p>
${pager}
</article>`;
}

function markdownInlineSafe(s) {
  return markdownToHtml(String(s)).html.replace(/^<p>|<\/p>\s*$/g, '');
}

function indexBody(lang) {
  const L = site.languages[lang];
  const urgent = (site.urgent || [])
    .map((slug) => articles[lang].find((a) => a.slug === slug))
    .filter(Boolean)
    .map((a) => `<li><a href="${a.slug}.html">${esc(a.title)}</a></li>`)
    .join('');
  const items = articles[lang]
    .map((a) => {
      const keywords = [a.title, a.summary, ...a.headings.map((h) => h.text)].filter(Boolean).join(' ');
      return `<li data-search="${esc(keywords.toLowerCase())}"><a href="${a.slug}.html"><span class="num">${a.order}</span><span class="card-text"><strong>${esc(a.title || a.slug)}</strong>${a.summary ? `<span class="card-summary">${esc(a.summary)}</span>` : ''}</span></a></li>`;
    })
    .join('\n');
  return `<section class="hero">
<h1>${esc(L.siteName)}</h1>
<p class="intro">${esc(L.intro)}</p>
</section>
${urgent ? `<section class="urgent" aria-labelledby="urgent-h"><h2 id="urgent-h">${esc(L.urgentLabel)}</h2><ul>${urgent}</ul></section>` : ''}
<section class="all-topics" aria-labelledby="topics-h">
<h2 id="topics-h">${esc(L.allTopicsLabel)}</h2>
<p class="search" hidden><label for="q" class="visually-hidden">${esc(L.searchLabel)}</label><input id="q" type="search" placeholder="${esc(L.searchPlaceholder)}" autocomplete="off"></p>
<ol class="article-list">
${items}
</ol>
<p class="no-results" hidden>${esc(L.noResults)}</p>
</section>`;
}

// ---------- write ----------
rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });
cpSync(STATIC, DIST, { recursive: true });

const write = (rel, content) => {
  const p = join(DIST, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, content);
};

const altOf = (slug, lang) => {
  const other = LANGS.find((l) => l !== lang);
  if (!other) return null;
  return articles[other].some((a) => a.slug === slug) ? `../${other}/${slug}.html` : `../${other}/index.html`;
};

for (const lang of LANGS) {
  const L = site.languages[lang];
  write(`${lang}/index.html`, layout({ lang, title: L.siteName, body: indexBody(lang), depth: 1, altHref: altOf('__index__', lang), description: L.intro }));
  articles[lang].forEach((a, i, list) => {
    write(`${lang}/${a.slug}.html`, layout({
      lang,
      title: `${a.title} · ${L.siteName}`,
      body: articleBody(a, L, list[i - 1], list[i + 1]),
      current: a.slug,
      depth: 1,
      altHref: altOf(a.slug, lang),
      description: a.summary || '',
    }));
  });
}

// Root: language chooser.
const chooser = LANGS.map((l) => `<li><a href="${l}/index.html" lang="${site.languages[l].htmlLang}">${escapeHtml(site.languages[l].siteName)}</a></li>`).join('');
write('index.html', `<!doctype html>
<html lang="${site.languages[LANGS[0]].htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(LANGS.map((l) => site.languages[l].siteName).join(' · '))}</title>
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#2f4f3a">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/style.css">
${PREFS_SCRIPT}
</head>
<body>
<main id="main" class="chooser">
<img src="icons/icon.svg" alt="" width="96" height="96">
<h1>${escapeHtml(LANGS.map((l) => site.languages[l].siteName).join(' / '))}</h1>
<ul class="lang-list">${chooser}</ul>
</main>
<script src="assets/app.js" defer></script>
</body>
</html>
`);

// Structured content for future UIs (e.g. the book-flip view).
write('content.json', JSON.stringify(Object.fromEntries(LANGS.map((l) => [l, articles[l].map(({ html, headings, file, ...meta }) => ({ ...meta, headings, url: `${l}/${meta.slug}.html` }))])), null, 2));

// ---------- service worker: precache everything in dist ----------
function listFiles(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? listFiles(p) : [p];
  });
}
const files = listFiles(DIST).map((p) => relative(DIST, p).split('\\').join('/')).filter((f) => f !== 'sw.js').sort();
const hash = createHash('sha256');
for (const f of files) hash.update(f).update(readFileSync(join(DIST, f)));
const version = hash.digest('hex').slice(0, 12);

const swTemplate = readFileSync(join(ROOT, 'scripts', 'sw.template.js'), 'utf8');
write('sw.js', swTemplate
  .replace('__VERSION__', version)
  .replace('__PRECACHE__', JSON.stringify(['./', ...files], null, 2)));

console.log(`✓ Built ${LANGS.map((l) => `${articles[l].length} ${l}`).join(', ')} articles → dist/ (cache ${version}, ${files.length + 1} files)`);
