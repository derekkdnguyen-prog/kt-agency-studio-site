(function () {
  'use strict';

  // ---- Image slots: a missing file leaves an empty frame that names the file ----
  document.querySelectorAll('.frame img').forEach(function (img) {
    function empty() {
      var f = img.closest('.frame');
      if (f) f.classList.add('empty');
      img.remove();
    }
    if (img.complete && img.naturalWidth === 0) empty();
    else img.addEventListener('error', empty);
  });

  // ---- Language: English is in the HTML, Vietnamese in data-vi ----
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-vi]'));
  nodes.forEach(function (n) { n.setAttribute('data-en', n.textContent); });
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('[data-lang]'));

  function setLang(lang) {
    nodes.forEach(function (n) { n.textContent = n.getAttribute('data-' + lang); });
    document.documentElement.lang = lang;
    langBtns.forEach(function (b) { b.classList.toggle('on', b.dataset.lang === lang); });
    document.title = lang === 'vi'
      ? 'KT Agency + KT Studio | Chụp và đăng bởi cùng một đội'
      : 'KT Agency + KT Studio | Photographed and posted by one team';
    try { localStorage.setItem('kt-lang', lang); } catch (e) { /* storage blocked */ }
  }
  langBtns.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });
  var saved = null;
  try { saved = localStorage.getItem('kt-lang'); } catch (e) { /* storage blocked */ }
  if (saved === 'vi') setLang('vi');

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
