import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const read = (path) => readFileSync(join(root, path), 'utf8');
const requiredRoutes = [
  'apps/web/app/(public)/page.tsx',
  'apps/web/app/(public)/places/page.tsx',
  'apps/web/app/(public)/map/page.tsx',
  'apps/web/app/(client)/favorites/page.tsx',
  'apps/web/app/(auth)/login/page.tsx',
  'apps/web/app/admin/page.tsx',
  'apps/web/app/admin/categories/page.tsx',
  'apps/web/app/admin/analytics/page.tsx',
  'apps/web/app/admin/places/page.tsx',
];

test('core public, client, auth and admin route entry points exist', () => {
  for (const route of requiredRoutes) {
    assert.ok(existsSync(join(root, route)), `Missing route entry point: ${route}`);
  }
});

test('root document declares Arabic RTL and the official navy/amber palette', () => {
  const layout = read('apps/web/app/layout.tsx');
  const styles = read('apps/web/styles/globals.css');
  assert.match(layout, /lang="ar"/);
  assert.match(layout, /dir="rtl"/);
  assert.match(styles, /#0F2958/i);
  assert.match(styles, /#D97706/i);
  assert.match(styles, /#F8FAFC/i);
});

test('public directory uses the live API and exposes loading, error and empty states', () => {
  const page = read('apps/web/app/(public)/places/page.tsx');
  assert.match(page, /apiClient\.searchPlaces/);
  assert.match(page, /<Skeleton/);
  assert.match(page, /<ErrorState/);
  assert.match(page, /<EmptyState/);
  assert.match(page, /aria-live="polite"/);
});

test('map route validates coordinates and supports low-bandwidth and list fallback', () => {
  const page = read('apps/web/app/(public)/map/page.tsx');
  assert.match(page, /MapShell/);
  assert.match(page, /isValidCoordinate/);
  assert.match(page, /waynah_low_bandwidth/);
  assert.match(page, /mobileView/);
  assert.match(page, /<ErrorState/);
});

test('favorites route reports failures and only removes after API success', () => {
  const page = read('apps/web/app/(client)/favorites/page.tsx');
  assert.match(page, /apiClient\.getFavorites/);
  assert.match(page, /apiClient\.removeFavorite/);
  assert.match(page, /<ErrorState/);
  assert.match(page, /setFavorites\(\(prev\) => prev\.filter/);
  assert.match(page, /actionError/);
});

test('login route keeps an accessible form submission and visible error feedback', () => {
  const page = read('apps/web/app/(auth)/login/page.tsx');
  assert.match(page, /handleSubmit/);
  assert.match(page, /errorMessage/);
  assert.match(page, /type="email"|type=\"email\"/);
  assert.match(page, /type="password"|type=\"password\"/);
});

test('admin dashboard keeps API error handling and filters invalid map coordinates', () => {
  const page = read('apps/web/app/admin/page.tsx');
  assert.match(page, /apiClient\.getAdminVerificationStats/);
  assert.match(page, /isValidCoordinate/);
  assert.match(page, /mapError/);
  assert.match(page, /unmappedCount/);
});

test('route-tree duplication is removed and unified admin layout exists', () => {
  assert.equal(existsSync(join(root, 'apps/web/src/app')), false);
  assert.equal(existsSync(join(root, 'apps/web/app/(admin)')), false);
  assert.ok(existsSync(join(root, 'apps/web/app/admin/layout.tsx')));
});

test('UI Button preserves direct flex children and Footer uses light logo tone', () => {
  const button = read('packages/ui/src/primitives/Button.tsx');
  const footer = read('apps/web/components/layout/Footer.tsx');
  assert.doesNotMatch(button, /<span>\{children\}<\/span>/);
  assert.match(footer, /tone="light"/);
});

