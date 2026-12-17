(function () {
  // Test-environment banner: shown only on Cloudflare Pages preview hosts (*.pages.dev), never on www.rongcheerusa.com
  try {
    if (/(^|\.)pages\.dev$/.test(location.hostname) && !sessionStorage.getItem('p2-banner-closed')) {
      var b = document.createElement('div');
      b.className = 'staging-banner';
      b.setAttribute('role', 'status');
      b.innerHTML = '<span>[Phase 2 Staging / Test Environment - phase2test]</span><button type="button" aria-label="Dismiss test environment banner">&times;</button>';
      b.querySelector('button').addEventListener('click', function () {
        b.remove();
        try { sessionStorage.setItem('p2-banner-closed', '1'); } catch (e) {}
      });
      document.body.insertBefore(b, document.body.firstChild);
    }
  } catch (e) {}
  var g = document.querySelector('.nav-group');
  if (g) {
    var btn = g.querySelector('button');
    var set = function (open) { g.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', function () { set(!g.classList.contains('is-open')); });
    document.addEventListener('click', function (e) { if (!g.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  }
})();
