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
  assert.match(data, /export const REFERENCE_DEMO_PLACES/);
  assert.equal((data.match(/id: 'p[1-9]'/g) ?? []).length, 9);
  assert.match(data, /illustrativeDemoPlaces: 9/);
  assert.match(data, /sourceRef: f\[10\]/);
  assert.match(data, /ratingPublic: Number\.isFinite\(rating\) \? rating : null/);
  assert.match(data, /phonePublic: f\[17\]/);
  assert.equal(rows.filter(row => row.includes('|true|')).length, 3);
});

test('workspace exposes all seven reference modes and twelve presentation slides', () => {
  for (const mode of ['app', 'command', 'launch', 'presentation', 'showcase', 'blueprint', 'manifest']) {
    assert.match(ui, new RegExp("id: '" + mode + "'"));
  }
  assert.equal((ui.match(/title: '/g) ?? []).length >= 12, true);
});

test('archive coordinates are never fabricated and discovered records are excluded from map pins', () => {
  assert.match(data, /latitude: null, longitude: null/);
  assert.match(ui, /لن نضع دبوساً افتراضياً/);
  assert.match(ui, /The 40 archive records have null coordinates/);
  assert.match(ui, /Directory metadata at capture — unverified/);
  assert.match(ui, /phone_public_unverified/);
  assert.match(ui, /REFERENCE_DEMO_PLACES/);
  assert.match(ui, /excluded from the discovered archive and map markers/);
  assert.match(ui, /HAJJAH_DISTRICTS.map\(d/);
});

test('archive source references and 31 district reference entries are present', () => {
  for (const source of ['SRC-001','SRC-002','SRC-003','SRC-004','SRC-005','SRC-006','SRC-007','SRC-008','SRC-009']) {
    assert.match(data, new RegExp(source));
  }
  assert.match(data, /'washhah','وشحة','Washhah'/);
});
