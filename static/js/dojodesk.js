/* DojoDesk page behaviour: the original app's base.html script (flash auto-dismiss, desktop pill
   bubble, mobile drawer, language dropdown), ported 2026-12-16, plus Kotodama's ND mode switch and
   dojo switcher. CSRF headers are added to fetch() by /static/kotodama-csrf.js. */
(function () {
  'use strict';

  // Auto-dismiss flash messages after 4 s
  document.querySelectorAll('.flash').forEach(function (el) {
    setTimeout(function () {
      el.style.transition = 'opacity .4s, max-height .4s, margin .4s, padding .4s';
      el.style.opacity = '0';
      el.style.maxHeight = '0';
      el.style.marginBottom = '0';
      el.style.paddingTop = '0';
      el.style.paddingBottom = '0';
      el.style.overflow = 'hidden';
    }, 4000);
  });

  // Desktop pill bubble
  (function () {
    var track = document.getElementById('pillTrack');
    var bubble = document.getElementById('pillBubble');
    if (!track || !bubble) { return; }
    var active = track.querySelector('.pill-active');
    function moveBubbleTo(el, instant) {
      if (!el) { bubble.style.opacity = '0'; return; }
      bubble.style.transition = instant ? 'none'
        : 'left .22s cubic-bezier(.4,0,.2,1),width .22s cubic-bezier(.4,0,.2,1),opacity .15s';
      bubble.style.opacity = '1';
      bubble.style.left = el.offsetLeft + 'px';
      bubble.style.width = el.offsetWidth + 'px';
    }
    if (active) {
      moveBubbleTo(active, true);
      requestAnimationFrame(function () { bubble.style.transition = ''; });
    } else {
      bubble.style.opacity = '0';
    }
    track.querySelectorAll('.pill-link').forEach(function (link) {
      link.addEventListener('mouseenter', function () { moveBubbleTo(link, false); });
      link.addEventListener('mouseleave', function () { moveBubbleTo(active || null, false); });
    });
  })();

  // Mobile drawer
  var mobileDrawer = document.getElementById('mobileDrawer');
  var drawerBackdrop = document.getElementById('drawerBackdrop');
  var navToggle = document.getElementById('navToggle');
  function openDrawer() {
    if (!mobileDrawer) { return; }
    mobileDrawer.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (navToggle) { navToggle.setAttribute('aria-expanded', 'true'); }
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    if (!mobileDrawer) { return; }
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (navToggle) { navToggle.setAttribute('aria-expanded', 'false'); }
    document.body.style.overflow = '';
  }
  if (navToggle) {
    navToggle.addEventListener('click', function () {
      if (mobileDrawer.classList.contains('open')) { closeDrawer(); } else { openDrawer(); }
    });
  }
  if (drawerBackdrop) { drawerBackdrop.addEventListener('click', closeDrawer); }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('open')) { closeDrawer(); }
  });

  // Language dropdown
  var langDropdown = document.getElementById('langDropdown');
  var langTrigger = document.getElementById('langTrigger');
  var langPanel = document.getElementById('langPanel');
  if (langTrigger && langPanel) {
    langTrigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = langDropdown.classList.toggle('open');
      langTrigger.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', function (e) {
      if (!langDropdown.contains(e.target)) {
        langDropdown.classList.remove('open');
        langTrigger.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && langDropdown.classList.contains('open')) {
        langDropdown.classList.remove('open');
        langTrigger.setAttribute('aria-expanded', 'false');
        langTrigger.focus();
      }
    });
  }

  // ND mode switch (Kotodama): saves the choice on the account, then reloads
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

  // Dojo switcher (Kotodama): submit on change
  document.querySelectorAll('[data-dd-autosubmit]').forEach(function (select) {
    select.addEventListener('change', function () { select.form.submit(); });
  });
}());
