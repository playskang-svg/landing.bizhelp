import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { mkdir } from 'node:fs/promises';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1240, height: 900 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(resolve('concepts/bizhelp/designs.html')).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await mkdir('web/assets/concepts', { recursive: true });
  for (const name of ['interior', 'pilates', 'academy', 'cafe']) {
    await page.locator(`#${name}`).screenshot({ path: `web/assets/concepts/${name}.jpg`, type: 'jpeg', quality: 88 });
    console.log(`Rendered original design: ${name}.jpg`);
  }
} finally { await browser.close(); }
