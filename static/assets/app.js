// Project-Cache UI script (no dependencies). Everything here is optional:
// pages stay fully readable with JavaScript off.
(function () {
  var doc = document.documentElement;
  var manifest = document.querySelector('link[rel="manifest"]');
  var base = manifest ? manifest.getAttribute('href').replace('manifest.webmanifest', '') : './';

  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  // ---- Service Worker + online/offline note ----
  var status = document.querySelector('.offline-status');
  function show(key) {
    if (!status) return;
    status.textContent = status.dataset[key] || '';
    status.dataset.state = key;
  }
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register(base + 'sw.js').then(function () {
      return navigator.serviceWorker.ready;
    }).then(function () {
      if (navigator.onLine) show('ready');
    }).catch(function (err) { console.warn('Service Worker failed:', err); });
  }
  window.addEventListener('online', function () { show('ready'); });
  window.addEventListener('offline', function () { show('offline'); });
  if (!navigator.onLine) show('offline');

  // ---- Text size (0..4, default 1) ----
  var SIZES = ['100%', '112%', '125%', '140%', '160%'];
  var sizeOut = document.querySelector('.size-value');
  function setSize(n) {
    n = Math.max(0, Math.min(SIZES.length - 1, n));
    doc.dataset.size = n;
    if (sizeOut) sizeOut.textContent = SIZES[n];
    save('pc-size', n);
  }
  document.querySelectorAll('[data-size-step]').forEach(function (b) {
    b.addEventListener('click', function () { setSize(Number(doc.dataset.size || 1) + Number(b.dataset.sizeStep)); });
  });
  if (sizeOut) sizeOut.textContent = SIZES[Number(doc.dataset.size || 1)] || SIZES[1];

  // ---- Colour theme ----
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  function setTheme(name) {
    doc.dataset.theme = name;
    document.querySelectorAll('[data-set-theme]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.setTheme === name));
    });
    if (themeMeta) themeMeta.setAttribute('content', getComputedStyle(document.body).backgroundColor);
    save('pc-theme', name);
  }
  document.querySelectorAll('[data-set-theme]').forEach(function (b) {
    b.addEventListener('click', function () { setTheme(b.dataset.setTheme); });
  });
  setTheme(doc.dataset.theme || 'auto');

  // ---- Menus: close on outside tap, Escape, or choosing a link ----
  var menus = document.querySelectorAll('details.menu');
  menus.forEach(function (m) {
    m.addEventListener('toggle', function () {
      if (m.open) menus.forEach(function (o) { if (o !== m) o.open = false; });
    });
  });
  document.addEventListener('click', function (e) {
    menus.forEach(function (m) { if (m.open && !m.contains(e.target)) m.open = false; });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    menus.forEach(function (m) {
      if (m.open) { m.open = false; m.querySelector('summary').focus(); }
    });
  });

  // ---- Topic search on the contents page ----
  var search = document.querySelector('.search');
  if (search) {
    search.hidden = false;
    var input = search.querySelector('input');
    var items = document.querySelectorAll('.article-list li');
    var empty = document.querySelector('.no-results');
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (li) {
        var hit = !q || q.split(/\s+/).every(function (w) { return li.dataset.search.indexOf(w) !== -1; });
        li.hidden = !hit;
        if (hit) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    });
  }

  // ---- Print button ----
  document.querySelectorAll('.print-btn').forEach(function (b) {
    if (!window.print) return;
    b.hidden = false;
    b.addEventListener('click', function () { window.print(); });
  });

  // ---- Back-to-top button ----
  var top = document.querySelector('.to-top');
  if (top) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        top.classList.toggle('show', window.scrollY > window.innerHeight * 1.5);
        ticking = false;
      });
    }, { passive: true });
  }
})();
