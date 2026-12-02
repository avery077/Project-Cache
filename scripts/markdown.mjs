// A deliberately small Markdown converter (no dependencies).
// Supports: front matter, # headings, paragraphs, - / 1. lists (nested by 2 spaces),
// > blockquotes, --- rules, **bold**, *italic*, `code`, [links](url).
// If content ever needs more (tables, images), swap this file for a library like marked.

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Front matter: simple "key: value" lines and "key:" followed by "  - item" lists.
export function parseFrontMatter(raw) {
  const text = raw.replace(/^﻿/, '').replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { data: {}, body: text };
  const data = {};
  let listKey = null;
  for (const line of m[1].split('\n')) {
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && listKey) {
      data[listKey].push(unquote(item[1]));
      continue;
    }
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    if (kv[2] === '') {
      listKey = kv[1];
      data[listKey] = [];
    } else {
      listKey = null;
      data[kv[1]] = unquote(kv[2]);
    }
  }
  return { data, body: text.slice(m[0].length) };
}

function unquote(v) {
  const t = v.trim();
  return /^(['"]).*\1$/.test(t) ? t.slice(1, -1) : t;
}

export function inline(s) {
  let out = escapeHtml(s);
  const codes = [];
  out = out.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, href) => {
    const safe = /^(https?:|mailto:|tel:|\.|\/|#|[\w-]+\.html)/.test(href) ? href : '#';
    const ext = /^https?:/.test(safe) ? ' rel="noopener"' : '';
    return `<a href="${safe}"${ext}>${t}</a>`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  out = out.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
  return out;
}

function slugify(text, used) {
  let base = text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '') || 'section';
  let id = base;
  let n = 2;
  while (used.has(id)) id = `${base}-${n++}`;
  used.add(id);
  return id;
}

export function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  const headings = [];
  const usedIds = new Set();
  let para = [];
  let quote = [];
  let listStack = []; // [{type, indent}]
  let sectionOpen = false;

  const flushPara = () => {
    if (para.length) out.push(`<p>${inline(para.join(' '))}</p>`);
    para = [];
  };
  const flushQuote = () => {
    if (quote.length) out.push(`<blockquote>${markdownToHtml(quote.join('\n')).html}</blockquote>`);
    quote = [];
  };
  const closeLists = (toIndent = -1) => {
    while (listStack.length && listStack[listStack.length - 1].indent > toIndent) {
      out.push(`</li></${listStack.pop().type}>`);
    }
  };
  const flushAll = () => {
    flushPara();
    flushQuote();
    closeLists();
  };

  for (const line of lines) {
    if (/^>\s?/.test(line)) {
      flushPara();
      closeLists();
      quote.push(line.replace(/^>\s?/, ''));
      continue;
    } else if (quote.length) {
      flushQuote();
    }

    const h = line.match(/^(#{1,4})\s+(.*?)\s*#*$/);
    if (h) {
      flushAll();
      const level = h[1].length;
      const text = h[2];
      const id = slugify(text, usedIds);
      headings.push({ level, text, id });
      // Each h2 starts a <section>: natural "page" boundaries for a future book view.
      if (level === 2) {
        if (sectionOpen) out.push('</section>');
        out.push(`<section class="page-section" data-section="${id}">`);
        sectionOpen = true;
      }
      out.push(`<h${level} id="${id}">${inline(text)}</h${level}>`);
      continue;
    }

    if (/^\s*(---|\*\*\*)\s*$/.test(line)) {
      flushAll();
      out.push('<hr>');
      continue;
    }

    const li = line.match(/^(\s*)([-*]|\d+[.)])\s+(.*)$/);
    if (li) {
      flushPara();
      const indent = li[1].replace(/\t/g, '  ').length;
      const type = /\d/.test(li[2]) ? 'ol' : 'ul';
      const top = listStack[listStack.length - 1];
      if (!top || indent > top.indent) {
        out.push(`<${type}><li>${inline(li[3])}`);
        listStack.push({ type, indent });
      } else {
        closeLists(indent);
        const cur = listStack[listStack.length - 1];
        if (cur && cur.indent === indent && cur.type === type) {
          out.push(`</li><li>${inline(li[3])}`);
        } else {
          if (cur && cur.indent === indent) out.push(`</li></${listStack.pop().type}>`);
          out.push(`<${type}><li>${inline(li[3])}`);
          listStack.push({ type, indent });
        }
      }
      continue;
    }

    if (line.trim() === '') {
      flushPara();
      continue;
    }

    // Continuation line of a list item
    if (listStack.length && /^\s+\S/.test(line)) {
      out[out.length - 1] += ' ' + inline(line.trim());
      continue;
    }
    closeLists();
    para.push(line.trim());
  }
  flushAll();
  if (sectionOpen) out.push('</section>');
  return { html: out.join('\n'), headings };
}
