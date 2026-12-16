/* DojoDesk dashboard: the original app's dashboard.html card script (collapsible cards remembered
   per browser, animated finance bars and belt donut), ported 2026-12-16. Headers are keyboard
   operable (Enter/Space). RSVP, reactions and comments return with events (22.5) and news (22.4). */
(function () {
  'use strict';

  function toggleCard(id) {
    var card = document.getElementById(id);
    if (!card) { return; }
    var collapsed = card.classList.toggle('collapsed');
    var header = card.querySelector('[data-dd-collapse]');
    if (header) { header.setAttribute('aria-expanded', collapsed ? 'false' : 'true'); }
    try { localStorage.setItem('dash-' + id, collapsed ? '1' : '0'); } catch (e) { /* private mode */ }
  }

  document.querySelectorAll('[data-dd-collapse]').forEach(function (header) {
    var id = header.getAttribute('data-dd-collapse');
    header.addEventListener('click', function () { toggleCard(id); });
    header.addEventListener('keydown', function (e) {
      if (e.target === header && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggleCard(id); }
    });
    try {
      if (localStorage.getItem('dash-' + id) === '1') {
        document.getElementById(id).classList.add('collapsed');
        header.setAttribute('aria-expanded', 'false');
      }
    } catch (e) { /* private mode */ }
  });

  // Buttons inside a header must not fold the card
  document.querySelectorAll('[data-dd-stop]').forEach(function (el) {
    el.addEventListener('click', function (e) { e.stopPropagation(); });
  });

  // Finance bars
  requestAnimationFrame(function () {
    document.querySelectorAll('.dash-fin-bar').forEach(function (bar) {
      setTimeout(function () { bar.style.width = bar.dataset.w + '%'; }, 120);
    });
  });

  // Belt donut arcs
  requestAnimationFrame(function () {
    document.querySelectorAll('.belt-donut-arc').forEach(function (arc) {
      var pct = parseFloat(arc.dataset.pct);
      setTimeout(function () { arc.style.strokeDasharray = pct + ' ' + (100 - pct); }, 200);
    });
  });
}());
