import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
// Only public website files are shipped. Internal reference documents stay local.
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('web', 'dist', { recursive: true });
// GA4 (landing.bizhelp.kr, psaksg GA account 비즈헬프): inject once into every shipped HTML page.
const GA_ID = 'G-P9F2W2HF7Y';
const GA_TAG = '<script async src="https://www.googletagmanager.com/gtag/js?id=' + GA_ID + '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag(\'js\',new Date());gtag(\'config\',\'' + GA_ID + '\');</script>';
for (const entry of await readdir('dist', { recursive: true })) {
  if (!entry.endsWith('.html')) continue;
  const file = 'dist/' + entry.split('\\').join('/');
  const page = await readFile(file, 'utf8');
  if (page.includes(GA_ID)) continue;
  const injected = page.replace(/<head([^>]*)>/i, (m) => m + GA_TAG);
  if (injected !== page) await writeFile(file, injected);
}
const html = await readFile('dist/index.html', 'utf8');
for (const match of html.matchAll(/(?:src|href)="(\.\/[^"#]+)"/g)) {
  await readFile(new URL('../dist/' + match[1], import.meta.url));
}
const revision = process.env.GITHUB_SHA || execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
if (!/^[0-9a-f]{40}$/.test(revision)) throw new Error('Invalid deployment commit');
await writeFile('dist/deployment.json', JSON.stringify({ revision }) + '\n');
console.log(`Build complete: dist/ (${(await readdir('dist')).length} entries). Local references verified.`);
