# Yemen Geographic Source and Integrity Audit — 18 December 2026

## Executive finding

**The checked-in boundary files are not cleared for production import.** The repository contains a source specification identifying UN OCHA Yemen COD-AB / HDX, stating a January 2026 release, and claiming CC BY-IGO. However, the inspected GeoJSON metadata does not prove that the checked-in files are that specific release or that the stated license applies to these exact files.

The data README is empty. The inspected GeoJSON headers for admin1 and admin2 declare CRS84 and include feature properties such as valid_on = 2019-11-22 and version = v01. This is materially older metadata than the January 2026 release stated in the import specification. The repository evidence does not establish whether these files are an older source snapshot or a repackaged derivative.

## Evidence observed

| Evidence | Observed value | What it proves |
|---|---|---|
| Import specification | OCHA Yemen COD-AB / HDX, January 2026, CC BY-IGO | Intended source documented; not proof of provenance for the checked-in files |
| Admin1 GeoJSON header | CRS84 | Coordinate reference metadata is declared; CRS84 uses longitude/latitude order |
| Admin2 GeoJSON header | CRS84 | Same declared CRS for the inspected file |
| Admin1/Admin2 feature metadata | valid_on 2019-11-22, version v01 | The inspected metadata indicates a 2019 validity date and v01 label |
| Data README | Empty | No file-level provenance, download date, license notice, or checksum record there |
| Raw directory | GeoJSON, ZIP, XLSX | Multiple artifacts exist; mutual version equivalence is unproven |

## Import gate

Do not run a production import until all of the following are recorded:
1. Exact publisher download page and dataset identifier for each file.
2. Download timestamp, release/version, and immutable SHA-256 checksum for each artifact.
3. Official license terms applying to that exact release and use in WAYNAH.
4. CRS confirmation and axis-order transformation rules.
5. Administrative-level coverage and authoritative P-code mapping.
6. Geometry validity and topology checks using a real geometry engine, including self-intersections, overlaps, gaps, and parent containment.
7. A dry-run report reviewed against canonical database state, followed by explicit operator approval for any write.

## Safe validation

Run: node scripts/audit-yemen-geographic-data.mjs

The script reads only the five GeoJSON files under data/raw/geographic/geojson. It reports feature counts, CRS metadata, coordinate counts and bounds, geometry types, polygon ring closure, duplicate P-codes, and parent-code membership. It never connects to PostgreSQL and never writes data.

A zero-issue report is only a structural preflight. It does not prove licensing, source authenticity, topology, or readiness for import.

## Importer safety

The boundary importer now defaults to dry-run-only. The transactional upsert requires the explicit --apply argument. This is a safety interlock, not authorization to import the currently unproven files.

## Unresolved research work

- Verify the exact OCHA/HDX release and license for each checked-in artifact.
- Compare GeoJSON, ZIP, and XLSX by P-codes, geometry hashes, and release metadata.
- Run topology and containment checks with a vetted geospatial library.
- Confirm the full Yemen administrative hierarchy, including subdistrict/uzlah coverage, against the selected authoritative release.
- Record a signed-off provenance manifest before any database import.
