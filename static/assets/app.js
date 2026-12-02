// Registers the Service Worker and shows a small online/offline note.
(function () {
  var base = document.querySelector('link[rel="manifest"]').getAttribute('href').replace('manifest.webmanifest', '');
  var status = document.querySelector('.offline-status');
  function show(key) { if (status) status.textContent = status.dataset[key] || ''; }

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
})();
