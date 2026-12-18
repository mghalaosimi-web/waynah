import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const read = (path) => readFile(resolve(root, path), 'utf8');

test('original WAYNAH PWA manifest is valid and scoped to its bundle', async () => {
  const manifest = JSON.parse(await read('apps/web/public/waynah-original/manifest.webmanifest'));
  assert.equal(manifest.start_url, '/waynah-original/index.html');
  assert.equal(manifest.scope, '/waynah-original/');
  assert.ok(manifest.start_url.startsWith(manifest.scope));
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.lang, 'ar');
  assert.equal(manifest.dir, 'rtl');

  for (const size of ['192x192', '512x512']) {
    const icon = manifest.icons.find((entry) => entry.sizes === size);
    assert.ok(icon, `missing ${size} icon`);
    assert.match(icon.src, /^\/waynah-original\//);
    assert.equal(icon.type, 'image/png');
  }
});

test('Next.js homepage embeds the original bundle and advertises its manifest', async () => {
  const [page, layout] = await Promise.all([
    read('apps/web/app/page.tsx'),
    read('apps/web/app/layout.tsx'),
  ]);
  assert.match(page, /src="\/waynah-original\/index\.html"/);
  assert.match(page, /title="وَيْنَه؟ — WAYNAH"/);
  assert.match(layout, /manifest:\s*'\/waynah-original\/manifest\.webmanifest'/);
  assert.match(layout, /\/waynah-original\/icon-192\.png/);
});

test('service worker is isolated and never substitutes HTML for failed assets or APIs', async () => {
  const sw = await read('apps/web/public/waynah-original/sw.js');
  assert.match(sw, /url\.origin !== self\.location\.origin/);
  assert.match(sw, /url\.pathname\.startsWith\('\/api\/'\)/);
  assert.match(sw, /url\.pathname\.startsWith\('\/_next\/'\)/);
  assert.match(sw, /url\.pathname\.startsWith\(scopeUrl\.pathname\)/);
  assert.match(sw, /if \(request\.method !== 'GET'\) return/);
  assert.match(sw, /return cached \|\| Response\.error\(\)/);
  assert.doesNotMatch(sw, /fetch\(event\.request\)[\s\S]{0,180}catch[\s\S]{0,100}index\.html/);
});
