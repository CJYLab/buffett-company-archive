(function () {
  'use strict';

  // 详情页：键盘左右翻页
  var pager = document.querySelector('.pager');
  if (pager) {
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
      var links = Array.prototype.slice.call(pager.querySelectorAll('a'));
      if (!links.length) return;
      if (e.key === 'ArrowLeft' && links.length === 2) location.href = links[0].href;
      if (e.key === 'ArrowRight') location.href = links[links.length - 1].href;
    });
    return;
  }

  var cards = Array.prototype.slice.call(document.querySelectorAll('.company-card'));
  if (!cards.length) return;

  var search = document.getElementById('company-search');
  var typeEl = document.getElementById('filter-type');
  var statusEl = document.getElementById('filter-status');
  var decadeEl = document.getElementById('filter-decade');
  var acquirerEl = document.getElementById('filter-acquirer');
  var deepOnly = document.getElementById('filter-deep');
  var count = document.getElementById('result-count');
  var empty = document.getElementById('empty');
  var bar = document.getElementById('progress-bar');

  function attr(card, name) {
    return card.getAttribute('data-' + name) || '';
  }

  function apply() {
    var q = search.value.trim().toLowerCase();
    var t = typeEl.value;
    var s = statusEl.value;
    var d = decadeEl.value;
    var a = acquirerEl.value;
    var deep = deepOnly.checked;
    var shown = 0;

    cards.forEach(function (card) {
      var ok = true;
      if (q && attr(card, 'search').indexOf(q) === -1) ok = false;
      if (ok && t && attr(card, 'type') !== t) ok = false;
      if (ok && s && attr(card, 'status') !== s) ok = false;
      if (ok && a && attr(card, 'acquirer').indexOf(a) === -1) ok = false;
      if (ok && d && Math.floor(Number(attr(card, 'year')) / 10) * 10 !== Number(d)) ok = false;
      if (ok && deep && attr(card, 'depth') !== 'deep') ok = false;
      card.classList.toggle('is-hidden', !ok);
      if (ok) shown++;
    });

    if (count) count.textContent = shown;
    if (empty) empty.classList.toggle('is-visible', shown === 0);
  }

  [search, typeEl, statusEl, decadeEl, acquirerEl, deepOnly].forEach(function (el) {
    if (!el) return;
    el.addEventListener('input', apply);
    el.addEventListener('change', apply);
  });

  if (search) {
    search.addEventListener('focus', function () {
      var barEl = document.getElementById('search');
      if (barEl) barEl.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
  }

  if (bar) {
    var onScroll = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? (window.pageYOffset / h) * 100 : 0;
      bar.style.width = Math.min(100, Math.max(0, p)) + '%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  apply();
})();
