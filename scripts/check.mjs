import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

for (const directory of ['scripts', 'web']) {
  for (const name of await readdir(directory)) {
    if (/\.(m?js)$/.test(name)) execFileSync(process.execPath, ['--check', `${directory}/${name}`]);
  }
}
const html = await readFile('web/index.html', 'utf8');
assert.equal((html.match(/<h1\b/g) || []).length, 1, 'Exactly one H1 required');
assert.match(html, /<title>비즈헬프[^<]+<\/title>/);
assert.match(html, /name="description" content="[^"]+"/);
assert.match(html, /name="viewport"/);
assert.match(html, /rel="canonical" href="https:\/\/landing\.bizhelp\.kr\/"/);
const config = JSON.parse(await readFile('wrangler.jsonc', 'utf8'));
assert.equal(config.name, 'adbles-landing-studio');
assert.equal(config.assets.directory, './dist');
assert(config.routes.some(route => route.pattern === 'landing.bizhelp.kr' && route.custom_domain === true));
console.log('PASS: JavaScript syntax, page metadata, Cloudflare Worker route, and dist-only deployment');
