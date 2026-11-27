/* Hove Actually prototype: small behaviours, each guarded so every page can load this file. */
(function () {
  'use strict';

  function isValid(el) {
    var v = el.value.trim();
    if (el.required && v === '') return false;
    if (el.type === 'email' && v !== '' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return false;
    if (el.type === 'email' && el.required && v === '') return false;
    return true;
  }

  function wireForm(form, onDone) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll('.input[required], .textarea[required]').forEach(function (el) {
        var valid = isValid(el);
        el.setAttribute('aria-invalid', valid ? 'false' : 'true');
        if (!valid && ok) { el.focus(); }
        ok = ok && valid;
      });
      if (!ok) return;
      var btn = form.querySelector('button[type=submit]');
      if (btn) btn.disabled = true;
      setTimeout(onDone, 600);
    });
    form.querySelectorAll('.input, .textarea').forEach(function (el) {
      el.addEventListener('input', function () { if (isValid(el)) el.setAttribute('aria-invalid', 'false'); });
    });
  }

  var valuation = document.getElementById('valuation-form');
  if (valuation) wireForm(valuation, function () { valuation.classList.add('form-done'); });

  var contact = document.getElementById('contact-form');
  if (contact) wireForm(contact, function () { window.location.href = 'thank-you.html'; });

  /* Neighbourhood carousel */
  var track = document.getElementById('areas-track');
  var prev = document.getElementById('areas-prev');
  var next = document.getElementById('areas-next');
  if (track && prev && next) {
    var step = function () { var c = track.querySelector('.area-card'); return c ? c.getBoundingClientRect().width + 16 : 300; };
    var update = function () {
      prev.disabled = track.scrollLeft <= 4;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    };
    prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
    next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* Filters (homes for sale, latest news) */
  var area = document.querySelector('[data-filterable]');
  if (area) {
    var items = Array.prototype.slice.call(area.querySelectorAll('[data-item]'));
    var controls = Array.prototype.slice.call(document.querySelectorAll('[data-filter-key]'));
    var count = document.getElementById('results-count');
    var empty = document.getElementById('results-empty');
    var noun = area.getAttribute('data-noun') || 'results';
    var state = {};
    var apply = function () {
      var shown = 0;
      items.forEach(function (item) {
        var ok = Object.keys(state).every(function (key) {
          var want = state[key];
          if (want === 'all') return true;
          if (key === 'beds') return Number(item.getAttribute('data-beds')) >= Number(want);
          return item.getAttribute('data-' + key) === want;
        });
        item.hidden = !ok;
        if (ok) shown++;
      });
      if (count) count.textContent = shown + (shown === 1 ? ' ' + noun.replace(/s$/, '') : ' ' + noun);
      if (empty) empty.hidden = shown !== 0;
    };
    controls.forEach(function (ctl) {
      var key = ctl.getAttribute('data-filter-key');
      state[key] = 'all';
      if (ctl.tagName === 'SELECT') {
        ctl.addEventListener('change', function () { state[key] = ctl.value; apply(); });
      } else {
        ctl.querySelectorAll('button').forEach(function (btn) {
          btn.addEventListener('click', function () {
            ctl.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
            state[key] = btn.getAttribute('data-value');
            apply();
          });
        });
      }
    });
    apply();
  }
})();
