(() => {
  'use strict';
  // Single destination for every generated message. No transmission or storage API.
  const phone = '01055160301';
  const form = document.querySelector('#inquiry-form');
  const preview = document.querySelector('#message');
  const smsLink = document.querySelector('#sms-link');
  const status = document.querySelector('#form-status');
  const plan = document.querySelector('#plan');
  const isiOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function updateMessage() {
    const data = new FormData(form);
    const selected = (key) => data.getAll(key).join(', ') || '상담 후 결정';
    const notes = String(data.get('notes') || '').trim();
    const message = [
      '[비즈헬프 제작 문의]',
      '',
      `필요한 페이지: ${selected('pageType')}`,
      `필요한 기능: ${selected('feature')}`,
      `관심 패키지: ${data.get('plan')}`,
      `희망 일정: ${data.get('schedule')}`,
      ...(notes ? ['', `업종·요청사항: ${notes}`] : []),
      '',
      '가능한 제작 범위와 최종 비용, 일정을 안내 부탁드립니다.'
    ].join('\n');
    preview.value = message;
    smsLink.href = `sms:${phone}${isiOS ? '&' : '?'}body=${encodeURIComponent(message)}`;
    status.textContent = '';
  }

  form.addEventListener('input', updateMessage);
  form.addEventListener('change', updateMessage);
  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('reset', () => {
    // The reset event runs before the browser restores input values.
    setTimeout(() => { updateMessage(); status.textContent = '선택한 내용을 초기화했어요.'; }, 0);
  });
  document.querySelectorAll('[data-plan]').forEach(button => {
    button.addEventListener('click', () => {
      plan.value = button.dataset.plan;
      if (button.dataset.plan === 'DIGITAL_CARD') {
        form.querySelector('input[name="pageType"][value="디지털 명함"]').checked = true;
        form.querySelector('input[name="feature"][value="QR·SNS·문자 공유"]').checked = true;
      }
      updateMessage();
      document.querySelector('#inquiry').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      plan.focus({ preventScroll: true });
    });
  });

  document.querySelector('#copy-message').addEventListener('click', async () => {
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(preview.value);
      status.textContent = '복사했어요. 010-5516-0301로 붙여넣어 보내주세요.';
    } catch {
      preview.focus();
      preview.select();
      preview.setSelectionRange(0, preview.value.length);
      let copied = false;
      try { copied = document.execCommand('copy'); } catch { /* Manual selection remains available. */ }
      status.textContent = copied ? '복사했어요. 문자 앱에 붙여넣어 주세요.' : '내용을 선택했어요. 복사한 뒤 문자 앱에 붙여넣어 주세요.';
    }
  });
  smsLink.addEventListener('click', () => {
    status.textContent = '문자 앱에서 직접 전송해 주세요. 앱이 열리지 않으면 내용을 복사해 주세요.';
  });
  updateMessage();
})();
