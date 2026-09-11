import { cp, mkdir, readFile, readdir } from 'node:fs/promises';
// Only public website files are shipped. Internal reference documents stay local.
await mkdir('dist', { recursive: true });
await cp('web', 'dist', { recursive: true });
const html = await readFile('dist/index.html', 'utf8');
for (const match of html.matchAll(/(?:src|href)="(\.\/[^"#]+)"/g)) {
  await readFile(new URL('../dist/' + match[1], import.meta.url));
}
console.log(`Build complete: dist/ (${(await readdir('dist')).length} entries). Local references verified.`);
