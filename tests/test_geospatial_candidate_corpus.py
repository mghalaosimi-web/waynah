import json
import tempfile
import unittest
from pathlib import Path

from scripts.validate_hajjah_candidate_corpus import validate_corpus


ROOT = Path(__file__).resolve().parents[1]
CORPUS = ROOT / "data/benchmarks/geospatial/hajjah-district-candidates.json"
SOURCE = ROOT / "data/raw/geographic/geojson/yem_admin2.geojson"


class HajjahCandidateCorpusTests(unittest.TestCase):
    def test_candidate_corpus_matches_source_and_remains_unverified(self):
        self.assertEqual(validate_corpus(CORPUS, SOURCE), [])

    def test_candidate_corpus_rejects_coordinate_or_verified_promotion(self):
        corpus = json.loads(CORPUS.read_text(encoding="utf-8"))
        corpus["cases"][0]["verification_state"] = "verified"
        corpus["cases"][0]["latitude"] = 15.0

        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "candidate.json"
            path.write_text(json.dumps(corpus, ensure_ascii=False), encoding="utf-8")
            errors = validate_corpus(path, SOURCE)

        self.assertIn(f"verification_state_must_remain_unverified:{corpus['cases'][0]['case_id']}", errors)
        self.assertIn(f"coordinate_field_forbidden:{corpus['cases'][0]['case_id']}", errors)


if __name__ == "__main__":
    unittest.main()
