#!/usr/bin/env python3
"""Validate the unverified Hajjah district candidate corpus against its raw source snapshot.

This validator is intentionally read-only. It does not call external providers,
write to a database, or promote candidate records into WAYNAH geography.
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any


def validate_corpus(corpus_path: Path, source_path: Path) -> list[str]:
    corpus = json.loads(corpus_path.read_text(encoding="utf-8"))
    source = json.loads(source_path.read_text(encoding="utf-8"))
    errors: list[str] = []

    if corpus.get("benchmark_role") != "candidate_only":
        errors.append("corpus_must_remain_candidate_only")
    if corpus.get("acceptance_status") != "not_approved_for_scoring":
        errors.append("corpus_must_not_be_approved_for_scoring")
    if corpus.get("coordinate_scoring_allowed") is not False:
        errors.append("coordinate_scoring_must_remain_disabled")
    if corpus.get("data_import_allowed") is not False:
        errors.append("data_import_must_remain_disabled")

    source_features = {
        feature.get("properties", {}).get("adm2_pcode"): feature.get("properties", {})
        for feature in source.get("features", [])
        if feature.get("properties", {}).get("adm1_pcode") == "YE17"
    }
    cases = corpus.get("cases")
    if not isinstance(cases, list):
        return errors + ["cases_must_be_an_array"]
    if corpus.get("case_count") != len(cases):
        errors.append("case_count_does_not_match_array")
    if len(cases) != 31 or len(source_features) != 31:
        errors.append("expected_31_hajjah_district_candidates")

    seen: set[str] = set()
    for case in cases:
        case_id = case.get("case_id")
        if not isinstance(case_id, str) or not case_id:
            errors.append("case_missing_stable_id")
            continue
        if case_id in seen:
            errors.append(f"duplicate_case_id:{case_id}")
        seen.add(case_id)

        source_row = source_features.get(case_id)
        if source_row is None:
            errors.append(f"case_not_found_in_source_snapshot:{case_id}")
            continue
        if case.get("query_ar") != source_row.get("adm2_name1"):
            errors.append(f"arabic_name_mismatch:{case_id}")
        if case.get("query_en") != source_row.get("adm2_name"):
            errors.append(f"english_name_mismatch:{case_id}")

        hierarchy = case.get("expected_hierarchy_source_snapshot", {})
        if hierarchy.get("governorate_pcode") != "YE17":
            errors.append(f"invalid_governorate_parent:{case_id}")
        if hierarchy.get("district_pcode") != case_id:
            errors.append(f"district_pcode_mismatch:{case_id}")

        if case.get("review_status") != "needs_independent_review":
            errors.append(f"review_status_must_remain_pending:{case_id}")
        if case.get("verification_state") != "unverified":
            errors.append(f"verification_state_must_remain_unverified:{case_id}")
        if case.get("coordinates_included") is not False:
            errors.append(f"coordinates_must_not_be_included:{case_id}")
        if any(key in case for key in ("coordinates", "latitude", "longitude", "lat", "lon", "lng")):
            errors.append(f"coordinate_field_forbidden:{case_id}")

    if seen != set(source_features):
        errors.append("corpus_does_not_cover_exact_source_hajjah_district_set")
    return errors


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--corpus",
        type=Path,
        default=Path("data/benchmarks/geospatial/hajjah-district-candidates.json"),
    )
    parser.add_argument(
        "--source",
        type=Path,
        default=Path("data/raw/geographic/geojson/yem_admin2.geojson"),
    )
    args = parser.parse_args()
    errors = validate_corpus(args.corpus, args.source)
    report: dict[str, Any] = {
        "audit": "WAYNAH_HAJJAH_CANDIDATE_CORPUS_VALIDATION",
        "database_access": False,
        "network_access": False,
        "source_mutations": False,
        "candidate_only": True,
        "errors": errors,
        "valid": not errors,
    }
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
