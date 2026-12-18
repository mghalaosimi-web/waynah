import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { filterValidMarkers, isValidCoordinate } from '../apps/web/lib/maps/map-types.ts';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

test('WGS84 validator accepts valid coordinate extremes and normal points', () => {
  assert.equal(isValidCoordinate(0, 0), true);
  assert.equal(isValidCoordinate(15.695, 43.5975), true);
  assert.equal(isValidCoordinate(90, 180), true);
  assert.equal(isValidCoordinate(-90, -180), true);
});

test('WGS84 validator rejects missing, non-finite, coerced, and out-of-range coordinates', () => {
  assert.equal(isValidCoordinate(null, 43), false);
  assert.equal(isValidCoordinate(15, undefined), false);
  assert.equal(isValidCoordinate(Number.NaN, 43), false);
  assert.equal(isValidCoordinate(15, Number.POSITIVE_INFINITY), false);
  assert.equal(isValidCoordinate(91, 0), false);
  assert.equal(isValidCoordinate(0, -181), false);
  assert.equal(isValidCoordinate('15.695', 43.5975), false);
});

test('marker filtering preserves valid records and discards invalid or partial positions', () => {
  const markers = [
    { id: 'valid', latitude: 15.695, longitude: 43.5975, nameAr: 'صالح' },
    { id: 'null-lat', latitude: null, longitude: 43.5, nameAr: 'بلا خط عرض' },
    { id: 'nan-lng', latitude: 15, longitude: Number.NaN, nameAr: 'إحداثي غير صالح' },
    { id: 'outside', latitude: 95, longitude: 190, nameAr: 'خارج النطاق' },
  ];
  assert.deepEqual(filterValidMarkers(markers).map((marker) => marker.id), ['valid']);
});

test('pilot viewport center is not treated as current user location or as a route origin', () => {
  const shell = read('../apps/web/lib/maps/map-shell.tsx');
  assert.match(shell, /useState<GeoPoint \| null>\(null\)/);
  assert.match(shell, /if \(!userLocation\) return;/);
  assert.match(shell, /setUserLocation\(coords\)/);
  assert.doesNotMatch(shell, /L\.polyline\(/);
});

test('missing verification state is displayed as unspecified, not auto-approved', () => {
  const page = read('../apps/web/app/(public)/map/page.tsx');
  const preview = read('../apps/web/components/maps/PlacePreview.tsx');
  const statusBadge = read('../apps/web/components/domain/StatusBadge.tsx');
  assert.match(page, /verificationStatus \|\| 'UNSPECIFIED'/);
  assert.match(preview, /verificationStatus \|\| 'UNSPECIFIED'/);
  assert.match(statusBadge, /حالة التوثيق غير محددة/);
  assert.doesNotMatch(page, /verificationStatus \|\| 'AUTO_APPROVED'/);
});

test('map UI handles latest-request wins, search errors, and external tile failures', () => {
  const page = read('../apps/web/app/(public)/map/page.tsx');
  const shell = read('../apps/web/lib/maps/map-shell.tsx');
  assert.match(page, /latestSearchId/);
  assert.match(page, /catch \(cause\)/);
  assert.match(page, /finally/);
  assert.match(shell, /tileerror/);
  assert.match(shell, /إعادة المحاولة/);
});

test('Leaflet CSS is served from the installed dependency, not an external stylesheet host', () => {
  const styles = read('../apps/web/styles/globals.css');
  assert.match(styles, /@import "leaflet\/dist\/leaflet\.css"/);
  assert.doesNotMatch(styles, /unpkg\.com\/leaflet/);
});
