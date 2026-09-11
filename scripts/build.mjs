import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
// Only public website files are shipped. Internal reference documents stay local.
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('web', 'dist', { recursive: true });
const html = await readFile('dist/index.html', 'utf8');
for (const match of html.matchAll(/(?:src|href)="(\.\/[^"#]+)"/g)) {
  await readFile(new URL('../dist/' + match[1], import.meta.url));
}
const revision = process.env.GITHUB_SHA || execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
if (!/^[0-9a-f]{40}$/.test(revision)) throw new Error('Invalid deployment commit');
await writeFile('dist/deployment.json', JSON.stringify({ revision }) + '\n');
console.log(`Build complete: dist/ (${(await readdir('dist')).length} entries). Local references verified.`);
