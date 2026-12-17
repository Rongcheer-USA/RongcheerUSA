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
  var groups = document.querySelectorAll('.nav-group');
  var setAll = function (g, open) { g.classList.toggle('is-open', open); g.querySelector('button').setAttribute('aria-expanded', String(open)); };
  groups.forEach(function (g) {
    g.querySelector('button').addEventListener('click', function () {
      var willOpen = !g.classList.contains('is-open');
      groups.forEach(function (o) { setAll(o, false); });
      setAll(g, willOpen);
    });
  });
  document.addEventListener('click', function (e) { groups.forEach(function (g) { if (!g.contains(e.target)) setAll(g, false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') groups.forEach(function (g) { setAll(g, false); }); });
})();
