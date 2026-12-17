#!/usr/bin/env node
/** Read-only audit of the checked-in Yemen administrative GeoJSON files. */
import fs from 'node:fs';
import path from 'node:path';
const directory = path.join(process.cwd(), 'data/raw/geographic/geojson');
const files = [
  { name: 'yem_admin0.geojson', code: 'adm0_pcode' },
  { name: 'yem_admin1.geojson', code: 'adm1_pcode' },
  { name: 'yem_admin2.geojson', code: 'adm2_pcode' },
  { name: 'yem_adminlines.geojson' },
  { name: 'yem_adminpoints.geojson' },
];
const issues = [];
const summaries = {};
const codeSets = {};
function issue(file, message) { issues.push({ file, message }); }
function inspectCoordinates(value, file, featureIndex, stats) {
  if (!Array.isArray(value)) { issue(file, 'feature ' + featureIndex + ': coordinates are not an array'); return; }
  if (value.length >= 2 && typeof value[0] === 'number' && typeof value[1] === 'number') {
    const longitude = value[0], latitude = value[1];
    stats.positions += 1;
    if (!Number.isFinite(longitude) || !Number.isFinite(latitude)) issue(file, 'feature ' + featureIndex + ': non-finite coordinate');
    else if (longitude < -180 || longitude > 180 || latitude < -90 || latitude > 90) issue(file, 'feature ' + featureIndex + ': coordinate outside WGS84 bounds');
    return;
  }
  for (const child of value) inspectCoordinates(child, file, featureIndex, stats);
}
function inspectRing(ring, file, featureIndex) {
  if (!Array.isArray(ring) || ring.length < 4) { issue(file, 'feature ' + featureIndex + ': polygon ring has fewer than four positions'); return; }
  const first = ring[0], last = ring[ring.length - 1];
  if (!Array.isArray(first) || !Array.isArray(last) || first[0] !== last[0] || first[1] !== last[1]) issue(file, 'feature ' + featureIndex + ': polygon ring is not closed');
}
function inspectPolygon(type, coordinates, file, index) {
  if (type === 'Polygon') for (const ring of coordinates || []) inspectRing(ring, file, index);
  if (type === 'MultiPolygon') for (const polygon of coordinates || []) for (const ring of polygon || []) inspectRing(ring, file, index);
}
for (const entry of files) {
  const fullPath = path.join(directory, entry.name);
  if (!fs.existsSync(fullPath)) { issue(entry.name, 'file is missing'); continue; }
  let collection;
  try { collection = JSON.parse(fs.readFileSync(fullPath, 'utf8')); }
  catch { issue(entry.name, 'invalid JSON'); continue; }
  if (collection?.type !== 'FeatureCollection' || !Array.isArray(collection.features)) { issue(entry.name, 'expected a GeoJSON FeatureCollection'); continue; }
  const crs = collection.crs?.properties?.name || null;
  if (!crs) issue(entry.name, 'CRS metadata is missing; do not assume EPSG:4326');
  const stats = { positions: 0, geometryTypes: {}, codes: 0 };
  const seen = new Set();
  const metadata = { versions: new Set(), validOn: new Set(), languages: new Set() };
  collection.features.forEach((feature, index) => {
    const properties = feature?.properties || {};
    if (entry.code) {
      const code = properties[entry.code];
      if (typeof code !== 'string' || !code.trim()) issue(entry.name, 'feature ' + index + ': missing ' + entry.code);
      else { stats.codes += 1; if (seen.has(code)) issue(entry.name, 'duplicate ' + entry.code + ': ' + code); seen.add(code); }
    }
    if (properties.version != null) metadata.versions.add(String(properties.version));
    if (properties.valid_on != null) metadata.validOn.add(String(properties.valid_on));
    if (properties.lang != null) metadata.languages.add(String(properties.lang));
    if (properties.lang1 != null) metadata.languages.add(String(properties.lang1));
    const geometry = feature?.geometry;
    if (!geometry || typeof geometry.type !== 'string') { issue(entry.name, 'feature ' + index + ': missing geometry'); return; }
    stats.geometryTypes[geometry.type] = (stats.geometryTypes[geometry.type] || 0) + 1;
    inspectCoordinates(geometry.coordinates, entry.name, index, stats);
    inspectPolygon(geometry.type, geometry.coordinates, entry.name, index);
  });
  summaries[entry.name] = { featureCount: collection.features.length, crs, coordinatePositions: stats.positions, geometryTypes: stats.geometryTypes, pcodeField: entry.code || null, pcodeCount: stats.codes, metadata: { versions: [...metadata.versions], validOn: [...metadata.validOn], languages: [...metadata.languages] } };
  if (entry.code) codeSets[entry.code] = seen;
}
const admin0 = codeSets.adm0_pcode || new Set();
const admin1 = codeSets.adm1_pcode || new Set();
for (const [file, parentField, parents] of [['yem_admin1.geojson', 'adm0_pcode', admin0], ['yem_admin2.geojson', 'adm1_pcode', admin1]]) {
  const fullPath = path.join(directory, file);
  if (!fs.existsSync(fullPath)) continue;
  let collection; try { collection = JSON.parse(fs.readFileSync(fullPath, 'utf8')); } catch { continue; }
  collection.features.forEach((feature, index) => { const parent = feature?.properties?.[parentField]; if (typeof parent !== 'string' || !parents.has(parent)) issue(file, 'feature ' + index + ': parent code ' + parentField + ' is missing from adjacent administrative level'); });
}
const report = { mode: 'READ_ONLY', databaseConnected: false, databaseWrites: 0, sourceAttributionVerified: false, licenseVerified: false, summaries, issueCount: issues.length, issues, limitations: ['Checks GeoJSON structure, coordinate bounds, polygon ring closure, duplicate P-codes, and parent-code membership only.', 'Does not prove publisher, release date, license, geometry self-intersection, polygon topology, boundary coverage, or administrative correctness.', 'A clean result is not approval to import or promote records to VERIFIED.'] };
process.stdout.write(JSON.stringify(report, null, 2) + '\n');
if (issues.length > 0) process.exitCode = 1;
