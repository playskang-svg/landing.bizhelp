(() => {
  'use strict';
  const root = document.querySelector('.card-lab');
  if (!root) return;

  const fields = {
    name: document.querySelector('#edit-card-name'),
    role: document.querySelector('#edit-card-role'),
    front: document.querySelector('#edit-card-front'),
    back: document.querySelector('#edit-card-back'),
    phone: document.querySelector('#edit-card-phone')
  };
  const targets = {
    name: ['#card-front-name', '#card-back-name'],
    role: ['#card-front-role'],
    front: ['#card-front-line'],
    back: ['#card-back-line'],
    phone: ['#card-back-phone']
  };
  const status = document.querySelector('#card-status');
  const sampleUrl = 'https://landing.bizhelp.kr/#digital-card';
  const sampleMessage = '비즈헬프 디지털 명함 예시를 확인해 보세요: ' + sampleUrl;
  const sms = document.querySelector('#card-sms-share');
  const isiOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  sms.href = 'sms:' + (isiOS ? '&' : '?') + 'body=' + encodeURIComponent(sampleMessage);

  function update() {
    for (const [field, selectors] of Object.entries(targets)) {
      const value = fields[field].value.trim();
      for (const selector of selectors) {
        document.querySelector(selector).textContent = value || ' ';
      }
    }
    status.textContent = '';
  }
  Object.values(fields).forEach(input => input.addEventListener('input', update));
  update();

  document.querySelectorAll('[data-side]').forEach(button => {
    button.addEventListener('click', () => {
      const side = button.dataset.side;
      for (const face of document.querySelectorAll('[data-face]')) {
        face.hidden = face.dataset.face !== side;
      }
      for (const choice of document.querySelectorAll('[data-side]')) {
        choice.setAttribute('aria-pressed', String(choice.dataset.side === side));
      }
      status.textContent = (side === 'front' ? '앞면' : '뒷면') + '을 보고 있어요.';
    });
  });

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(sampleUrl);
      status.textContent = '예시 링크를 복사했어요.';
    } catch {
      status.textContent = '복사가 제한됐어요. 주소를 직접 복사해 주세요: ' + sampleUrl;
    }
  }
  document.querySelector('#card-copy-link').addEventListener('click', copyLink);
  document.querySelector('#card-native-share').addEventListener('click', async () => {
    if (!navigator.share) {
      await copyLink();
      status.textContent = '공유 메뉴를 지원하지 않아 예시 링크를 복사했어요.';
      return;
    }
    try {
      await navigator.share({ title: '비즈헬프 디지털 명함 예시', text: '앞뒤를 바꿔 보는 디지털 명함 예시', url: sampleUrl });
      status.textContent = '공유 메뉴에서 전송을 완료해 주세요.';
    } catch (error) {
      if (error && error.name !== 'AbortError') status.textContent = '공유를 완료하지 못했어요. 링크 복사를 이용해 주세요.';
    }
  });
  sms.addEventListener('click', () => {
    status.textContent = '문자 앱에서 상대방을 선택하고 전송을 완료해 주세요.';
  });
})();
