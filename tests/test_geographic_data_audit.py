import json, tempfile, unittest
from pathlib import Path
from scripts.audit_yemen_geographic_data import audit_directory, validate_geometry

class GeographicAuditTests(unittest.TestCase):
    def test_rejects_unclosed_polygon_ring(self):
        with self.assertRaisesRegex(ValueError, "not_closed"):
            validate_geometry({"type":"Polygon","coordinates":[[[0,0],[1,0],[1,1],[0,1]]]})

    def test_rejects_out_of_range_coordinate(self):
        with self.assertRaisesRegex(ValueError, "out_of_wgs84"):
            validate_geometry({"type":"Point","coordinates":[181,0]})

    def test_audit_is_read_only_and_detects_parent_gap(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            def fc(features):
                return {"type":"FeatureCollection","crs":{"properties":{"name":"EPSG:4326"}},"features":features}
            (root/"yem_admin1.geojson").write_text(json.dumps(fc([{"type":"Feature","properties":{"adm1_pcode":"YE01","version":"v1","valid_on":"2020-01-01"},"geometry":{"type":"Polygon","coordinates":[[[0,0],[1,0],[1,1],[0,1],[0,0]]]}}])))
            (root/"yem_admin2.geojson").write_text(json.dumps(fc([{"type":"Feature","properties":{"adm2_pcode":"YE0101","adm1_pcode":"YE99","version":"v1","valid_on":"2020-01-01"},"geometry":{"type":"Polygon","coordinates":[[[0,0],[1,0],[1,1],[0,1],[0,0]]]}}])))
            report = audit_directory(root)
            self.assertEqual(report["admin2_parent_codes_missing_from_admin1"], ["YE99"])
            self.assertFalse(report["database_access"])
            self.assertTrue(report["structural_blockers_found"])

if __name__ == "__main__": unittest.main()
