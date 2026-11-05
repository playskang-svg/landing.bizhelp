// 업종 랜딩 CTA 클릭을 GA4 이벤트로 남긴다 (GA 태그는 빌드 때 주입됨).
document.addEventListener('click', (event) => {
  const link = event.target.closest('[data-cta]');
  if (!link || typeof window.gtag !== 'function') return;
  window.gtag('event', 'generate_lead', {
    cta: link.dataset.cta,
    industry: document.body.dataset.industry || 'unknown',
    link_url: link.href,
  });
});
