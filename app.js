(function () {
  'use strict';

  // ---- Image slots: show the photo when the file exists, otherwise the coloured block with the file name ----
  document.querySelectorAll('.ph img, .logo-slot img').forEach(function (img) {
    var box = img.parentElement;
    function ok() { box.classList.add('has'); }
    function missing() { box.classList.add('empty'); img.remove(); }
    if (img.complete) { if (img.naturalWidth > 0) ok(); else missing(); }
    else { img.addEventListener('load', ok); img.addEventListener('error', missing); }
  });

  // ---- Language switch: English lives in the HTML, Vietnamese in data-vi ----
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-vi]'));
  nodes.forEach(function (n) { n.setAttribute('data-en', n.textContent); });
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('[data-lang]'));

  function setLang(lang) {
    nodes.forEach(function (n) { n.textContent = n.getAttribute('data-' + lang); });
    document.documentElement.lang = lang;
    langBtns.forEach(function (b) { b.classList.toggle('on', b.dataset.lang === lang); });
    document.title = lang === 'vi'
      ? 'KT Agency + KT Studio | Marketing và nhiếp ảnh, chung một đội'
      : 'KT Agency + KT Studio | Marketing and photography, one team';
    try { localStorage.setItem('kt-lang', lang); } catch (e) { /* storage blocked */ }
  }
  langBtns.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });
  var saved = null;
  try { saved = localStorage.getItem('kt-lang'); } catch (e) { /* storage blocked */ }
  if (saved === 'vi') setLang('vi');

  // ---- Tabs: [data-tabs="x"] buttons switch [data-panels="x"] panes ----
  document.querySelectorAll('[data-tabs]').forEach(function (bar) {
    var panes = document.querySelector('[data-panels="' + bar.dataset.tabs + '"]');
    bar.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-tab]');
      if (!btn) return;
      bar.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === btn); });
      panes.querySelectorAll('[data-pane]').forEach(function (p) {
        p.classList.toggle('on', p.dataset.pane === btn.dataset.tab);
      });
    });
  });

  // ---- Service filter ----
  var filter = document.querySelector('[data-filter]');
  if (filter) {
    filter.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-f]');
      if (!btn) return;
      filter.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === btn); });
      document.querySelectorAll('.tool').forEach(function (t) {
        t.hidden = btn.dataset.f !== 'all' && t.dataset.k !== btn.dataset.f;
      });
    });
  }

  // ---- Hero list: one line lit at a time ----
  var items = document.querySelectorAll('.hero-list li');
  if (items.length) {
    var i = 0;
    items[0].classList.add('on');
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(function () {
        items[i].classList.remove('on');
        i = (i + 1) % items.length;
        items[i].classList.add('on');
      }, 1800);
    }
  }

  // ---- Contact details come from site-config.js ----
  var cfg = window.KT_SITE || {};
  var target = cfg.bookingUrl || (cfg.email ? 'mailto:' + cfg.email : '');
  if (target) {
    document.querySelectorAll('[data-book]').forEach(function (a) {
      a.href = target;
      if (cfg.bookingUrl) { a.target = '_blank'; a.rel = 'noopener'; }
    });
  }
  var list = document.getElementById('contact-list');
  function add(text, href) {
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.textContent = text; a.href = href;
    li.appendChild(a); list.appendChild(li);
  }
  if (cfg.email) add(cfg.email, 'mailto:' + cfg.email);
  if (cfg.phone) add(cfg.phone, 'tel:' + cfg.phone.replace(/[^+\d]/g, ''));
  if (cfg.instagram) add('@' + cfg.instagram, 'https://www.instagram.com/' + cfg.instagram + '/');
  if (!target && !cfg.phone && !cfg.instagram) {
    document.getElementById('setup-note').hidden = false;
  }
})();
