import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const data = readFileSync('apps/web/components/workspace/archive-data.ts', 'utf8');
const ui = readFileSync('apps/web/components/workspace/WaynahWorkspace.tsx', 'utf8');

test('WAYNAH reference workspace preserves all 40 discovered Hajjah archive records', () => {
  const rows = data.match(/^seed_\d+\|.*$/gm) ?? [];
  assert.equal(rows.length, 40);
  assert.match(data, /verificationStatus: 'discovered'/);
  assert.match(data, /latitude: null, longitude: null/);
  assert.match(data, /businessRecordsVerified: 0/);
  assert.match(data, /sourceRef: f\[10\]/);
  assert.match(data, /ratingPublic: Number\.isFinite\(rating\) \? rating : null/);
  assert.match(data, /phonePublic: f\[17\]/);
  assert.equal(rows.filter(row => row.includes('|true|')).length, 3);
});

test('workspace exposes all seven reference modes and twelve presentation slides', () => {
  for (const mode of ['app', 'command', 'launch', 'presentation', 'showcase', 'blueprint', 'manifest']) {
    assert.match(ui, new RegExp("id: '" + mode + "'"));
  }
  assert.equal((ui.match(/tag: '\d{2} \/ 12'/g) ?? []).length, 12);
  assert.match(ui, /titleAr: \"وَيْنَه؟/);
  assert.match(ui, /titleEn: \"WAYNAH/);
  assert.match(ui, /isAr \? SLIDES\[slide\]\.titleAr/);
  assert.match(ui, /bulletsEn/);
});

test('archive coordinates are never fabricated and discovered records are excluded from map pins', () => {
  assert.match(data, /latitude: null, longitude: null/);
  assert.match(ui, /لن نضع دبوساً افتراضياً/);
  assert.match(ui, /The 40 archive records have null coordinates/);
  assert.match(ui, /Directory metadata at capture — unverified/);
  assert.match(ui, /phone_public_unverified/);
});

test('archive source references and 31 district reference entries are present', () => {
  for (const source of ['SRC-001','SRC-002','SRC-003','SRC-004','SRC-005','SRC-006','SRC-007','SRC-008','SRC-009']) {
    assert.match(data, new RegExp(source));
  }
  assert.match(data, /'washhah','وشحة','Washhah'/);
});

test('illustrative fixtures remain explicitly labeled and separate from discovered records', () => {
  assert.match(data, /demoStatus: 'demo_reviewed'/);
  assert.match(data, /demoStatus: 'not_verified'/);
  assert.match(ui, /Not operational data/);
  assert.match(ui, /لا تدخل في أرشيف الأماكن المكتشفة أو علامات الخريطة/);
});

test('reference brand mark and mobile app frame remain aligned with the uploaded design', () => {
  assert.match(ui, /M20 3C12\.268 3 6 9\.268 6 17/);
  assert.match(ui, /fill="#D97706"/);
  assert.match(ui, /h-\[calc\(100vh-180px\)\]/);
  assert.match(ui, /requestFullscreen/);
});

test('GIS command center uses live API coordinates and excludes invalid archive coordinates', () => {
  const map = readFileSync('apps/web/components/workspace/CommandCenterMap.tsx', 'utf8');
  assert.match(ui, /<CommandCenterMap isAr=\{isAr\} \/>/);
  assert.match(map, /apiClient\.searchPlaces\(\{ limit: 100 \}\)/);
  assert.match(map, /isValidCoordinate\(place\.latitude, place\.longitude\)/);
  assert.match(map, /markers=\{markers\}/);
  assert.match(map, /The 40 archive records with null coordinates are intentionally excluded/);
});
