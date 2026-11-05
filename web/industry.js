/* 업종 랜딩 공용 동작: 스크롤 등장, 숫자 카운트, 전·후 슬라이더, CTA 이벤트 */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 스크롤 등장 */
  var targets = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window) || reduce) {
    targets.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        e.target.querySelectorAll('[data-stagger]').forEach(function (child, i) {
          child.style.animationDelay = (i * 80) + 'ms';
        });
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* 숫자 카운트 */
  function countUp(el) {
    var end = parseFloat(el.dataset.count);
    if (isNaN(end) || reduce) { el.textContent = el.dataset.count; return; }
    var start = performance.now(), dur = 1100;
    (function tick(now) {
      var p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toString();
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { co.observe(el); });
  } else {
    counters.forEach(countUp);
  }

  /* 전·후 슬라이더 */
  document.querySelectorAll('[data-ba]').forEach(function (wrap) {
    var range = wrap.querySelector('.ba-range');
    if (!range) return;
    var apply = function () { wrap.style.setProperty('--pos', range.value + '%'); };
    range.addEventListener('input', apply);
    apply();
  });

  /* CTA 클릭을 GA4로 (gtag는 빌드 때 주입됨) */
  document.addEventListener('click', function (event) {
    var link = event.target.closest('[data-cta]');
    if (!link || typeof window.gtag !== 'function') return;
    window.gtag('event', 'generate_lead', {
      cta: link.dataset.cta,
      industry: document.body.dataset.industry || 'unknown',
      link_url: link.href || ''
    });
  });
})();
