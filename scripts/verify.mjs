import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
// Pass PLAYWRIGHT_MODULE when using an existing local Playwright installation.
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.TEST_URL || 'http://127.0.0.1:4173';
await mkdir('qa', { recursive: true });
const browserArgs = process.env.HOST_RESOLVER_RULES ? [`--host-resolver-rules=${process.env.HOST_RESOLVER_RULES}`] : [];
const browser = await chromium.launch({ headless: true, args: browserArgs });
const report = [];
try {
  const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'], viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator('h1').count(), 1);
  assert(await page.evaluate(() => [...document.images].filter(i => i.getClientRects().length).every(i => i.complete && i.naturalWidth > 0)));
  assert((await page.title()).startsWith('비즈헬프'));
  assert.equal(await page.locator('#work a').count(), 0);
  assert(await page.locator('.developer-note').isVisible());
  for (const name of ['pilates', 'academy', 'cafe', 'interior']) {
    await page.locator(`#tab-${name}`).click();
    assert.equal(await page.locator('.concept-gallery [role="tabpanel"]:visible').count(), 1);
    await page.locator(`#sample-${name} img`).evaluate(img => img.decode());
    assert.equal(await page.locator(`#tab-${name}`).getAttribute('aria-selected'), 'true');
    assert(await page.locator(`#sample-${name}`).isVisible());
  }
  await page.locator('#sample-prev').click();
  assert(await page.locator('#sample-cafe').isVisible());
  await page.locator('#sample-next').click();
  assert(await page.locator('#sample-interior').isVisible());
  await page.locator('#tab-interior').focus();
  await page.keyboard.press('ArrowRight');
  assert(await page.locator('#sample-pilates').isVisible());
  await page.keyboard.press('Home');
  assert(await page.locator('#sample-interior').isVisible());
  report.push('PASS: Bizhelp brand, four gallery tabs/images, previous/next wrap, keyboard navigation, no case links, developer phone notice');
  await page.evaluate(() => scrollTo(0, 0));
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `overflow at ${width}`);
    if ([1440, 390].includes(width)) {
      await page.screenshot({ path: `qa/desktop-${width}.png`, fullPage: true, animations: 'disabled' });
      await page.screenshot({ path: `qa/first-screen-${width}.png`, animations: 'disabled' });
    }
    report.push(`PASS: ${width}px layout, no horizontal overflow`);
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.getByRole('button', { name: '이 구성으로 문의' }).nth(1).click();
  assert.equal(await page.locator('#plan').inputValue(), 'DELUXE');
  await page.getByLabel('상담·예약 접수', { exact: true }).check();
  await page.getByLabel('전화·문자 연결', { exact: true }).check();
  await page.locator('#notes').fill('필라테스 & 예약 <상담>\n공백과 한글 확인');
  const message = await page.locator('#message').inputValue();
  const href = await page.locator('#sms-link').getAttribute('href');
  assert(href.startsWith('sms:01055160301?body='));
  assert.equal(decodeURIComponent(href.split('body=')[1]), message);
  assert(message.includes('DELUXE') && message.includes('상담·예약 접수') && message.includes('<상담>'));
  await page.locator('#copy-message').click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), message);
  report.push('PASS: package selection, checkboxes, Korean/newline encoding, Android/default SMS URI, clipboard');
  await page.getByRole('button', { name: '초기화', exact: true }).click();
  await page.waitForFunction(() => document.querySelector('#message').value.includes('관심 패키지: 상담 후 결정'));
  assert.equal(await page.locator('input:checked').count(), 0);
  assert.equal(await page.locator('#notes').inputValue(), '');
  await page.locator('summary').first().click();
  assert(await page.locator('details').first().getAttribute('open') !== null);
  report.push('PASS: reset restores all fields; FAQ opens');
  await page.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true }); document.execCommand = () => false; });
  await page.locator('#copy-message').click();
  assert((await page.locator('#form-status').textContent()).includes('내용을 선택했어요'));
  report.push('PASS: clipboard failure provides manual selection fallback');
  const ios = await browser.newContext({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1', viewport: { width: 390, height: 844 }, isMobile: true });
  const mobile = await ios.newPage();
  await mobile.goto(base, { waitUntil: 'networkidle' });
  await mobile.locator('#tab-cafe').click();
  await mobile.locator('#sample-cafe img').evaluate(img => img.decode());
  assert(await mobile.locator('#sample-cafe').isVisible());
  await mobile.locator('#work').screenshot({ path: 'qa/mobile-gallery.png' });
  assert((await mobile.locator('#sms-link').getAttribute('href')).startsWith('sms:01055160301&body='));
  await mobile.locator('.mobile-contact a').last().click();
  await mobile.getByLabel('서비스·브랜드 소개', { exact: true }).check();
  assert((await mobile.locator('#message').inputValue()).includes('서비스·브랜드 소개'));
  await mobile.locator('.message-card').screenshot({ path: 'qa/mobile-inquiry.png' });
  report.push('PASS: iPhone SMS URI, mobile sticky CTA, mobile selection and preview');
  const noJs = await browser.newContext({ javaScriptEnabled: false });
  const noJsPage = await noJs.newPage();
  await noJsPage.goto(base);
  assert(await noJsPage.locator('noscript a').isVisible());
  report.push('PASS: no-JavaScript SMS fallback');
  assert.deepEqual(errors, []);
  report.push('PASS: no console errors or failed resources');
  report.push('LIMIT: SMS composer URI verified; no real message sent; physical iOS/Android SMS handoff not tested.');
  await writeFile('qa/verification.txt', report.join('\n') + '\n');
  console.log(report.join('\n'));
} finally { await browser.close(); }
