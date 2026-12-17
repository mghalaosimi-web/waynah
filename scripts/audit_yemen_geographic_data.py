#!/usr/bin/env python3
"""Read-only structural audit for WAYNAH Yemen geographic source files.

Uses only Python's standard library. It never connects to a database and never
changes source files. Exit 0 means the audit ran; findings are reported as JSON.
"""
from __future__ import annotations
import argparse, json, math
from pathlib import Path

EXPECTED = {
    "yem_admin0.geojson": {"geometry": {"Polygon", "MultiPolygon"}, "code": "adm0_pcode", "parent": None},
    "yem_admin1.geojson": {"geometry": {"Polygon", "MultiPolygon"}, "code": "adm1_pcode", "parent": "adm0_pcode"},
    "yem_admin2.geojson": {"geometry": {"Polygon", "MultiPolygon"}, "code": "adm2_pcode", "parent": "adm1_pcode"},
    "yem_adminlines.geojson": {"geometry": {"LineString", "MultiLineString"}, "code": None, "parent": None},
    "yem_adminpoints.geojson": {"geometry": {"Point", "MultiPoint"}, "code": None, "parent": None},
}

def positions(coords):
    if not isinstance(coords, list) or not coords:
        raise ValueError("empty_or_non_array_coordinates")
    if isinstance(coords[0], (int, float)) and not isinstance(coords[0], bool):
        if len(coords) < 2 or not all(isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v) for v in coords):
            raise ValueError("invalid_position")
        lon, lat = coords[0], coords[1]
        if not (-180 <= lon <= 180 and -90 <= lat <= 90):
            raise ValueError("coordinate_out_of_wgs84_bounds")
        return 1
    return sum(positions(v) for v in coords)

def validate_geometry(g):
    if not isinstance(g, dict):
        raise ValueError("missing_geometry")
    typ, c = g.get("type"), g.get("coordinates")
    if typ == "GeometryCollection":
        return sum(validate_geometry(x) for x in g.get("geometries", []))
    count = positions(c)
    if typ == "Polygon":
        for ring in c:
            if len(ring) < 4: raise ValueError("polygon_ring_too_short")
            if ring[0][:2] != ring[-1][:2]: raise ValueError("polygon_ring_not_closed")
    elif typ == "MultiPolygon":
        for poly in c:
            for ring in poly:
                if len(ring) < 4: raise ValueError("polygon_ring_too_short")
                if ring[0][:2] != ring[-1][:2]: raise ValueError("polygon_ring_not_closed")
    elif typ == "LineString":
        if len(c) < 2: raise ValueError("linestring_too_short")
    elif typ == "MultiLineString":
        if any(len(line) < 2 for line in c): raise ValueError("multilinestring_part_too_short")
    elif typ == "Point":
        pass
    elif typ == "MultiPoint":
        pass
    else:
        raise ValueError("unsupported_or_missing_geometry_type:" + str(typ))
    return count

def audit_file(path, spec):
    raw = path.read_text(encoding="utf-8")
    doc = json.loads(raw)
    issues, codes, parent_codes = [], [], []
    if doc.get("type") != "FeatureCollection": issues.append("not_feature_collection")
    crs = doc.get("crs", {}).get("properties", {}).get("name")
    crs_ok = crs in ("urn:ogc:def:crs:OGC:1.3:CRS84", "urn:ogc:def:crs:EPSG::4326", "EPSG:4326")
    if not crs_ok: issues.append("crs_missing_or_unrecognized")
    features = doc.get("features")
    if not isinstance(features, list): raise ValueError("features_not_array")
    geom_types, vertex_count, malformed = {}, 0, []
    for i, feature in enumerate(features):
        try:
            if feature.get("type") != "Feature": raise ValueError("not_feature")
            props = feature.get("properties") or {}
            g = feature.get("geometry")
            gt = g.get("type") if isinstance(g, dict) else None
            geom_types[gt or "MISSING"] = geom_types.get(gt or "MISSING", 0) + 1
            if gt not in spec["geometry"]: raise ValueError("unexpected_geometry_type:" + str(gt))
            vertex_count += validate_geometry(g)
            if spec["code"]:
                code = props.get(spec["code"])
                if not isinstance(code, str) or not code.strip(): raise ValueError("missing_pcode")
                codes.append(code.strip())
                parent = spec["parent"]
                if parent:
                    pc = props.get(parent)
                    if not isinstance(pc, str) or not pc.strip(): raise ValueError("missing_parent_pcode")
                    parent_codes.append(pc.strip())
        except Exception as e:
            malformed.append({"feature_index": i, "error": str(e)})
    duplicates = sorted({x for x in codes if codes.count(x) > 1})
    if duplicates: issues.append("duplicate_pc​​odes".replace("\u200b",""))
    versions = sorted({str((f.get("properties") or {}).get("version")) for f in features})
    dates = sorted({str((f.get("properties") or {}).get("valid_on")) for f in features})
    return {
        "file": path.name, "bytes": path.stat().st_size, "feature_count": len(features),
        "crs_declared": crs, "crs_recognized_as_wgs84": crs_ok,
        "geometry_types": geom_types, "coordinate_positions": vertex_count,
        "pcode_field": spec["code"], "unique_pcode_count": len(set(codes)),
        "duplicate_pc​​odes".replace("\u200b",""): duplicates,
        "parent_pcode_field": spec["parent"], "parent_pcodes": sorted(set(parent_codes)),
        "source_version_values": versions, "valid_on_values": dates,
        "malformed_feature_count": len(malformed), "malformed_examples": malformed[:20],
        "issues": issues
    }

def audit_directory(root: Path):
    results, missing = {}, []
    for name, spec in EXPECTED.items():
        p = root / name
        if not p.exists(): missing.append(name); continue
        try: results[name] = audit_file(p, spec)
        except Exception as e: results[name] = {"file": name, "fatal_error": str(e)}
    admin1 = results.get("yem_admin1.geojson", {})
    admin2 = results.get("yem_admin2.geojson", {})
    known = set(admin1.get("unique_pcode_values", []))
    # Re-read only the small property lists to validate parent references without DB access.
    if (root / "yem_admin1.geojson").exists() and (root / "yem_admin2.geojson").exists():
        a1 = json.loads((root / "yem_admin1.geojson").read_text(encoding="utf-8"))
        a2 = json.loads((root / "yem_admin2.geojson").read_text(encoding="utf-8"))
        known = {(f.get("properties") or {}).get("adm1_pcode") for f in a1.get("features", [])}
        parents = [(f.get("properties") or {}).get("adm1_pcode") for f in a2.get("features", [])]
        missing_parents = sorted({x for x in parents if x not in known})
    else: missing_parents = []
    blocking = bool(missing or missing_parents)
    for r in results.values():
        if r.get("fatal_error") or r.get("malformed_feature_count", 0) or r.get("issues"): blocking = True
    return {"audit": "WAYNAH_READ_ONLY_GEOGRAPHIC_AUDIT", "database_access": False,
            "source_mutations": False, "missing_expected_files": missing,
            "admin2_parent_codes_missing_from_admin1": missing_parents,
            "files": results, "structural_blockers_found": blocking,
            "provenance_decision": "HOLD_IMPORT_PENDING_PRIMARY_SOURCE_SNAPSHOT_AND_LICENSE_EVIDENCE"}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--directory", type=Path, default=Path("data/raw/geographic/geojson"))
    ap.add_argument("--output", type=Path, help="Optional report path; source data remains read-only.")
    args = ap.parse_args()
    report = audit_directory(args.directory)
    rendered = json.dumps(report, ensure_ascii=False, indent=2)
    if args.output: args.output.write_text(rendered + "\n", encoding="utf-8")
    print(rendered)

if __name__ == "__main__": main()
