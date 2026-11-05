import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { mkdir } from 'node:fs/promises';
const pw = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { chromium } = pw.default ?? pw;
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1000, height: 1200 }, deviceScaleFactor: 2 });
  await page.goto(pathToFileURL(resolve('concepts/bizhelp/mockups.html')).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await mkdir('web/assets/industry', { recursive: true });
  for (const [id, file] of [['mock-interior', 'mock-interior.png'], ['mock-repair', 'mock-repair.png']]) {
    await page.locator(`#${id}`).screenshot({ path: `/tmp/claude-0/${file}` });
    console.log(`Rendered sample screen: ${file}`);
  }
} finally { await browser.close(); }
