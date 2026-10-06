import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { setTimeout } from 'node:timers/promises';

const origin = process.env.SITE_ORIGIN || 'https://landing.bizhelp.kr';
assert(['https://landing.bizhelp.kr', 'https://landing-bizhelp.web.app'].includes(origin), 'Unexpected deployment target');
const revision = JSON.parse(await readFile('dist/deployment.json', 'utf8')).revision;
assert.match(revision, /^[0-9a-f]{40}$/);
async function files(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) result.push(...await files(path));
    else if (entry.isFile()) result.push(path);
  }
  return result;
}
const paths = await files('dist');
for (let attempt = 1; attempt <= 6; attempt++) {
  try {
    for (const path of paths) {
      const relative = path.slice('dist/'.length);
      // Cloudflare serves HTML at clean URLs (foo.html -> /foo, dir/index.html -> /dir/) and redirects the file URLs.
      let pathname = `/${relative}`;
      if (relative === 'index.html') pathname = '/';
      else if (relative.endsWith('/index.html')) pathname = `/${relative.slice(0, -'index.html'.length)}`;
      else if (relative.endsWith('.html')) pathname = `/${relative.slice(0, -'.html'.length)}`;
      const url = new URL(pathname, origin);
      url.searchParams.set('deploy', revision);
      const actual = execFileSync('curl', ['--fail', '--silent', '--show-error', '--max-time', '20', url.href], { maxBuffer: 10 * 1024 * 1024 });
      const expected = await readFile(path);
      if (relative === 'robots.txt') {
        // Cloudflare may prepend its managed robots policy to our original file.
        assert(actual.toString().endsWith(expected.toString()), 'robots.txt must retain the site directives');
      } else {
        assert(actual.equals(expected), `Deployed content differs: ${relative}`);
      }
    }
    console.log(`PASS: ${paths.length} live files match commit ${revision} at ${origin}`);
    break;
  } catch (error) {
    if (attempt === 6) throw error;
    console.log(`Live verification attempt ${attempt} failed; retrying in 10 seconds.`);
    await setTimeout(10_000);
  }
}
