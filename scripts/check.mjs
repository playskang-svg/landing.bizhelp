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
const config = JSON.parse(await readFile('firebase.json', 'utf8'));
const project = JSON.parse(await readFile('.firebaserc', 'utf8'));
assert.equal(project.projects.default, 'landing-bizhelp');
assert.equal(config.hosting.site, 'landing-bizhelp');
assert.equal(config.hosting.public, 'dist');
assert.deepEqual(config.hosting.rewrites, [{ source: '**', destination: '/index.html' }]);
console.log('PASS: JavaScript syntax, page metadata, Firebase project/site, and dist-only deployment');
