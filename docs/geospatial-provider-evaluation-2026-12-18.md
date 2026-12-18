# WAYNAH Geospatial Provider Evaluation — 18 December 2026

## Executive decision

**No provider switch is approved by this document.** Keep the current Leaflet map and existing WAYNAH API/PostGIS boundaries. Evaluate MapLibre GL JS as an isolated renderer prototype, Photon as a server-side geocoding candidate, and Valhalla as a separately hosted routing candidate. Do not expose any provider directly to the browser or treat provider coverage as verified WAYNAH geography.

This is a source-based technical assessment and reproducible test plan. It is **not** a completed runtime benchmark: no controlled Android device measurements, Hajjah geocoder test corpus run, or route-quality field validation were performed for this report.

## Candidate comparison

| Candidate | Intended role | Upstream license | Useful documented capability | WAYNAH decision |
|---|---|---|---|---|
| MapLibre GL JS | Optional web map renderer | BSD-3-Clause | WebGL vector-tile rendering; TypeScript library; MapLibre Style Specification | Prototype beside Leaflet; measure bundle, startup, memory, low-end Android, RTL and keyboard access before any decision |
| Photon | Search/geocoding adapter | Apache-2.0 | OSM-based geocoder; multilingual search, typo tolerance, location bias, bounding-box filters, reverse geocoding | Test Arabic/Yemeni aliases and Hajjah coverage; use behind a WAYNAH-owned server adapter |
| Valhalla | Routing engine | MIT | OSM-based routing; driving, walking, bicycle and multimodal costing; route directions and other network analyses | Keep isolated; no user-facing route or ETA until the Hajjah road graph and route safety are validated |

### Important data and hosting distinction

The software license is not the data license. OSM-derived extracts and tiles carry separate attribution and ODbL obligations. Record the exact extract URL, retrieval timestamp, upstream replication/source timestamp where available, geographic extent, checksum, license notice and import revision for every benchmark dataset.

Public demonstration servers are not a production service commitment. Photon describes its public demo as suitable for very occasional searches and recommends self-hosting for heavier use. Valhalla's public demo documents fair-use expectations and asks published apps to identify themselves. Do not make WAYNAH production availability depend on either public demo.

## Hajjah benchmark corpus requirements

Create a versioned, provenance-tracked corpus before scoring providers. Each test case must include:

- Stable internal case ID and expected hierarchy: governorate, district, uzlah where known.
- Arabic canonical name, documented Arabic spelling variants, optional transliteration and English alias.
- Expected entity type and known coordinates only when sourced and independently checked.
- Source name, source URL or record identifier, retrieval date, source license and confidence/verification state.
- Expected match set and explicit false-positive exclusions.
- Separate cases for ambiguous names, duplicate names, transliteration collisions and incomplete records.

Never infer coordinates from a name. Exclude unsourced points from coordinate accuracy scoring. Keep discovered/unverified records out of verified ground truth.


## Candidate corpus snapshot — 18 December 2026

A 31-row Hajjah district-name candidate corpus is now stored at `data/benchmarks/geospatial/hajjah-district-candidates.json`. It was extracted without editing the raw source from `data/raw/geographic/geojson/yem_admin2.geojson`, restricted to governorate P-code `YE17`. Each row retains the district P-code, Arabic/English source names, parent governorate P-code, source `valid_on` and version, and an explicit unverified/review-needed state.

**This is not the gold-standard corpus and is not approved for provider accuracy scoring or data import.** The repository snapshot does not yet contain the upstream source URL or license evidence, and the names have not received independent review. No coordinates are included: source administrative centroids are not independently checked routing ground truth. The candidate file is intended to make provenance gaps visible and provide a bounded review queue before any Photon relevance experiment.

Next gate: establish the upstream source URL/license and independently review all 31 Arabic/English names and hierarchy relationships. Only then may a separate approved scoring corpus be produced. Valhalla routing and coordinate-error scoring remain blocked until independently checked coordinates and road-access evidence exist.

## Reproducible test protocol

### 1. Leaflet versus MapLibre

Use the same map viewport, source data, style complexity, marker count, network profile and device. Test at minimum:

- First-load transferred bytes and JavaScript parse/compile time.
- Time to first useful map interaction and time to stable render.
- Peak memory and long-task behavior.
- Pan/zoom responsiveness on a documented low-end Android device.
- 3G throttling and cold-cache versus warm-cache runs.
- RTL labels/overlays, keyboard navigation, focus visibility and screen-reader names.
- Behavior when vector tiles, style JSON or provider assets fail.

Record device model, Android/browser versions, build revision, viewport, network profile, run count, median and p95. Do not compare measurements from different devices or cache states.

### 2. Photon geocoding

For every corpus case, record request parameters, response timestamp, HTTP status, latency, candidate IDs, returned names, language/name tags, hierarchy, coordinates, ranking and selected result. Score:

- Top-1 and top-5 canonical-name match.
- Arabic spelling-variant recall.
- Transliteration and English-alias recall.
- Correct governorate/district/uzlah assignment.
- Duplicate and false-positive rate.
- Coordinate error only against independently sourced ground truth.
- No-result rate and latency median/p95.

Do not promote Photon output directly to VERIFIED. It is a discovery signal requiring WAYNAH provenance and review.

### 3. Valhalla routing

Only use endpoints whose start/end coordinates are sourced and whose route area has been checked. Test driving and walking separately, recording:

- Route success/failure and snapped start/end displacement.
- Distance and duration, but do not label duration as a guaranteed ETA.
- Road access and turn restrictions where mapped.
- Disconnected graph behavior and route fallback.
- Unmapped segments, private/restricted roads, seasonal/ferry links and suspicious detours.
- Repeatability against a pinned graph extract and Valhalla build.

A successful response does not prove the route is safe, current or passable in the field. Any route with questionable road access must be withheld or clearly marked unavailable.

## Acceptance gates

A candidate can advance only when:

1. The benchmark corpus has provenance and independent review.
2. Results include repeatable median/p95 metrics and raw machine-readable outputs.
3. The candidate materially improves a documented user outcome without unacceptable low-bandwidth, accessibility or maintenance regressions.
4. WAYNAH-owned adapters isolate upstream schemas and secrets.
5. Provider failure falls back to current search/list/map behavior.
6. OSM attribution, ODbL notices and exact data revisions are retained.
7. Product owner approval is recorded before any production provider switch, new paid service, deployment or infrastructure change.

## Current evidence status

| Work item | Status |
|---|---|
| Upstream capability and license review | Source-reviewed in this document |
| Hajjah gold-standard corpus | Not yet assembled/independently validated |
| Leaflet/MapLibre device benchmark | Not run |
| Photon Arabic/Yemeni relevance benchmark | Not run |
| Valhalla Hajjah route-quality benchmark | Not run |
| Provider integration or production switch | Not approved |

## Upstream references

- MapLibre GL JS project and documentation: https://maplibre.org/projects/gl-js/ and https://maplibre.org/maplibre-gl-js/docs/
- MapLibre GL JS license: https://github.com/maplibre/maplibre-gl-js/blob/main/LICENSE.txt
- Photon project, features and Apache-2.0 license: https://github.com/komoot/photon
- Valhalla documentation and MIT license: https://valhalla.github.io/valhalla/ and https://github.com/valhalla/valhalla
- Valhalla OSM data-source and attribution notes: https://valhalla.github.io/valhalla/mjolnir/data_sources/
- Valhalla public demo expectations: https://valhalla.github.io/valhalla/start/introduction/
