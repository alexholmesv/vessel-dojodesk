/* Date pickers: the original app's flatpickr set-up (base.html), ported 2026-12-16.
   Loaded after flatpickr and its monthSelect plugin; does nothing if the CDN failed. */
(function () {
  'use strict';
  if (typeof window.flatpickr !== 'function') { return; }
  // Page language -> flatpickr language file loaded by base.html (Catalan is "cat" there).
  var l10nKey = { es: 'es', ca: 'cat' }[document.documentElement.lang];
  if (l10nKey && window.flatpickr.l10ns && window.flatpickr.l10ns[l10nKey]) {
    window.flatpickr.localize(window.flatpickr.l10ns[l10nKey]);
  }
  document.querySelectorAll('input[type="date"]').forEach(function (el) {
    window.flatpickr(el, { dateFormat: 'Y-m-d', allowInput: true, disableMobile: true });
  });
  document.querySelectorAll('input[type="datetime-local"]').forEach(function (el) {
    window.flatpickr(el, { enableTime: true, dateFormat: 'Y-m-dTH:i', time_24hr: true, allowInput: true, disableMobile: true });
  });
  if (typeof window.monthSelectPlugin === 'function') {
    document.querySelectorAll('input[type="month"]').forEach(function (el) {
      window.flatpickr(el, { plugins: [new window.monthSelectPlugin({ dateFormat: 'Y-m', altFormat: 'F Y' })], allowInput: true, disableMobile: true });
    });
  }
}());
