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
function layout({ lang, title, body, depth, altHref, description = '' }) {
  const L = site.languages[lang];
  const up = depth ? '../'.repeat(depth) : './';
  const other = LANGS.find((l) => l !== lang);
  const switcher = other && altHref
    ? `<a class="lang-switch" href="${altHref}" hreflang="${site.languages[other].htmlLang}" lang="${site.languages[other].htmlLang}">${escapeHtml(site.languages[other].switchLabel)}</a>`
    : '';
  return `<!doctype html>
<html lang="${L.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
<meta name="theme-color" content="#2f4f3a">
<link rel="manifest" href="${up}manifest.webmanifest">
<link rel="icon" href="${up}icons/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${up}assets/style.css">
</head>
<body>
<header class="site-header">
  <a class="site-title" href="${up}${lang}/index.html">${escapeHtml(L.siteName)}</a>
  <nav>${switcher}</nav>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <p>${L.disclaimer}</p>
  <p class="offline-status" data-online="${escapeHtml(L.online)}" data-offline="${escapeHtml(L.offline)}" data-ready="${escapeHtml(L.offlineReady)}"></p>
</footer>
<script src="${up}assets/app.js" defer></script>
</body>
</html>
`;
}

function articleBody(a, L) {
  const toc = a.headings.filter((h) => h.level === 2);
  const tocHtml = toc.length
    ? `<nav class="toc" aria-label="${escapeHtml(L.tocLabel)}"><h2>${escapeHtml(L.tocLabel)}</h2><ol>${toc
        .map((h) => `<li><a href="#${h.id}">${escapeHtml(h.text)}</a></li>`)
        .join('')}</ol></nav>`
    : '';
  const sources = Array.isArray(a.sources) && a.sources.length
    ? `<section class="sources"><h2>${escapeHtml(L.sourcesLabel)}</h2><ul>${a.sources
        .map((s) => `<li>${markdownInlineSafe(s)}</li>`)
        .join('')}</ul></section>`
    : '';
  const notes = { outline: L.outlineNote, draft: L.draftNote };
  const status = notes[a.status] ? `<p class="status-note">${escapeHtml(notes[a.status])}</p>` : '';
  // data-page / data-section hooks are there for a future page-flip ("book") view.
  return `<article class="article" data-slug="${a.slug}">
<h1>${escapeHtml(a.title || a.slug)}</h1>
${a.summary ? `<p class="summary">${escapeHtml(a.summary)}</p>` : ''}
${status}
${tocHtml}
${a.html}
${sources}
<p class="back"><a href="index.html">← ${escapeHtml(L.backLabel)}</a></p>
</article>`;
}

function markdownInlineSafe(s) {
  return markdownToHtml(String(s)).html.replace(/^<p>|<\/p>\s*$/g, '');
}

function indexBody(lang) {
  const L = site.languages[lang];
  const items = articles[lang]
    .map((a) => `<li><a href="${a.slug}.html"><span class="num">${a.order}</span> ${escapeHtml(a.title || a.slug)}</a>${a.summary ? `<p>${escapeHtml(a.summary)}</p>` : ''}</li>`)
    .join('\n');
  return `<h1>${escapeHtml(L.siteName)}</h1>
<p class="intro">${escapeHtml(L.intro)}</p>
<ol class="article-list">
${items}
</ol>`;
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
  for (const a of articles[lang]) {
    write(`${lang}/${a.slug}.html`, layout({
      lang,
      title: `${a.title} · ${L.siteName}`,
      body: articleBody(a, L),
      depth: 1,
      altHref: altOf(a.slug, lang),
      description: a.summary || '',
    }));
  }
}

// Root: language chooser.
const chooser = LANGS.map((l) => `<li><a href="${l}/index.html" lang="${site.languages[l].htmlLang}">${escapeHtml(site.languages[l].siteName)}</a></li>`).join('');
write('index.html', `<!doctype html>
<html lang="${site.languages[LANGS[0]].htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(LANGS.map((l) => site.languages[l].siteName).join(' · '))}</title>
<meta name="theme-color" content="#2f4f3a">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/style.css">
</head>
<body>
<main id="main" class="chooser">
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
