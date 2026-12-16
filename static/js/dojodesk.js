/* DojoDesk page behaviour (Phase 22.2, 2026-12-16): phone drawer, calm (ND) mode switch,
   dojo switcher auto-submit. CSRF headers are added to fetch() by /static/kotodama-csrf.js. */
(function () {
  'use strict';

  var drawer = document.querySelector('[data-dd-drawer]');
  var opener = document.querySelector('[data-dd-drawer-open]');

  function setDrawer(open) {
    if (!drawer || !opener) { return; }
    drawer.classList.toggle('is-open', open);
    opener.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      var first = drawer.querySelector('a, button');
      if (first) { first.focus(); }
    } else {
      opener.focus();
    }
  }

  if (opener) { opener.addEventListener('click', function () { setDrawer(true); }); }
  document.querySelectorAll('[data-dd-drawer-close]').forEach(function (el) {
    el.addEventListener('click', function () { setDrawer(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) { setDrawer(false); }
  });

  document.querySelectorAll('[data-dd-nd-toggle]').forEach(function (button) {
    button.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-mode') === 'nd' ? 'standard' : 'nd';
      fetch('/api/me/accessibility-mode', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: next })
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data.ok) { location.reload(); } else { window.alert(window.DD_I18N.ndError); }
        })
        .catch(function () { window.alert(window.DD_I18N.ndError); });
    });
  });

  document.querySelectorAll('[data-dd-autosubmit]').forEach(function (select) {
    select.addEventListener('change', function () { select.form.submit(); });
  });
}());
