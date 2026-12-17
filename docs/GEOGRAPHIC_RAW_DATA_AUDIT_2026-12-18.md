# WAYNAH Yemen Geographic Raw-Data Integrity Audit

**Audit basis:** repository `main` at `50e0c0c790ab97dd72ec18ba0d1e7984daf27238` (2026-12-18).  
**Decision:** **HOLD — do not import or mark any record VERIFIED.**

## Scope and evidence

The raw folder contains five GeoJSON files plus a ZIP archive and an XLSX workbook. The five GeoJSON files are named `yem_admin0`, `yem_admin1`, `yem_admin2`, `yem_adminlines`, and `yem_adminpoints`. Their tracked sizes are respectively 1,591,976; 2,806,681; 5,903,546; 8,399,014; and 330,917 bytes. The ZIP is 4,980,305 bytes and XLSX is 145,713 bytes.

All five inspected GeoJSON headers declare `urn:ogc:def:crs:OGC:1.3:CRS84`. This is a WGS84 geographic CRS with longitude/latitude axis order; it is not literally an EPSG:4326 declaration, although coordinates are numerically compatible with the platform's WGS84 longitude/latitude contract. Any conversion must preserve X=longitude, Y=latitude and explicitly document the CRS interpretation rather than blindly relabeling coordinates.

The visible feature properties include `version: v01` and `valid_on: 2019-11-22` in samples from the admin boundary, line, and point layers. The repository import specification, however, asserts a January 2026 COD-AB release and CC BY-IGO licensing. The raw layer metadata observed does not substantiate that release claim: its vintage fields point to 2019. The documents also refer to a different claimed dataset snapshot (January 2026), while the files do not carry an attached source manifest, source download URL, checksum record, license text, or retrieval timestamp. Therefore neither publisher identity nor 2026 version nor CC BY-IGO permission can be conclusively bound to these exact binary files from repository evidence alone.

## Per-file preliminary disposition

| File | Declared CRS | Sampled geometry / fields | Provenance and disposition |
|---|---|---|---|
| `yem_admin0.geojson` | OGC CRS84 | MultiPolygon; `adm0_pcode`, names, `version`, `valid_on` | HOLD: exact source snapshot/license not proven |
| `yem_admin1.geojson` | OGC CRS84 | Polygon; `adm1_pcode`, `adm0_pcode`, Arabic/English names | HOLD: same provenance conflict; parent relation must be exhaustively checked |
| `yem_admin2.geojson` | OGC CRS84 | Polygon; `adm2_pcode`, `adm1_pcode`, Arabic/English names | HOLD: same provenance conflict; hierarchy must be exhaustively checked |
| `yem_adminlines.geojson` | OGC CRS84 | LineString; `adm_level`, `left_pcod`, `right_pcod` | HOLD: ancillary layer; null/missing side codes and boundary semantics require review |
| `yem_adminpoints.geojson` | OGC CRS84 | Point; `admin_level`, `adm*_pcode`, `x_coord`, `y_coord` | HOLD: representative points are not administrative polygons; verify hierarchy and point-on-feature consistency |

The archive and workbook are also HOLD. Their internal contents and metadata have not been independently inspected in this audit; no assumption is made that they are identical to the GeoJSON layers.

## Findings and limits

1. The existing import specification's January 2026 / CC BY-IGO claims are not corroborated by per-file provenance in the tracked raw directory. The observed `v01` and `2019-11-22` fields are a material vintage mismatch.
2. The source specification describes ADM3/subdistricts, but the tracked GeoJSON inventory has ADM0–ADM2 plus lines and points; there is no identifiable ADM3 polygon layer in this directory. This does not establish that the Yemen subdistrict layer is absent from the original publisher, only that it is absent from this tracked GeoJSON set.
3. The data contract says polygon boundaries are deferred, while the raw directory already contains polygon files. Their presence does not make them approved for production ingestion.
4. A source-level audit of validity, ring self-intersection, polygon overlap/gaps, shared-edge topology, and cross-layer containment requires a full geometry engine (for example, GEOS/Shapely or GDAL/OGR) and the complete source payloads. The repository-only inspection did not execute those checks; they are not claimed as passed.
5. No feature counts, duplicate-code totals, parent-orphan totals, topology pass rate, or per-feature validity totals are asserted here. Run the supplied script in a checkout to generate the machine-readable structural report. It uses Python's standard library, performs no database access, and does not alter source files.

## Reproducible check

```bash
python3 scripts/audit_yemen_geographic_data.py \
  --directory data/raw/geographic/geojson \
  --output /tmp/waynah-geographic-audit.json
python3 -m unittest tests/test_geographic_data_audit.py
```

The script checks JSON parsing, FeatureCollection structure, recognized WGS84 CRS declaration, expected geometry types, finite coordinate pairs and global WGS84 ranges, polygon ring closure/minimum ring length, required P-code presence, duplicate P-codes, metadata vintage values, and ADM2-to-ADM1 parent-code references. It is deliberately read-only with respect to the dataset and database. It does not replace a GEOS topology audit.

## Required evidence before unblocking

- Obtain the exact publisher download page/API record and dataset resource identifier for each file.
- Preserve original download URLs, retrieval timestamp, release/version, publisher-provided license and attribution terms, and SHA-256 checksums in a committed provenance manifest.
- Inspect ZIP and XLSX metadata and compare their contents/checksums with the GeoJSON files.
- Run the script and archive its JSON output; then run GDAL/OGR or GEOS validity, overlap, gap, shared-boundary, containment, and cross-level reconciliation checks on the full files.
- Confirm authoritative P-code cardinalities and hierarchy against the same release snapshot, including whether ADM3/subdistricts are expected.
- Only after review should a separately approved import plan be proposed. This audit does not authorize database writes, schema changes, import execution, or VERIFIED status.

## Safety

No database connection, import, migration, production deployment, source-file edit, or verification-status mutation was performed.

