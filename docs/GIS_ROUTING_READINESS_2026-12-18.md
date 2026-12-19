# WAYNAH GIS and Routing Readiness Review — 2026-12-18

## Scope and evidence

This review is based on the current `main` revision `fac2b62b96f1e6d6b1780721954a1d4d66a2a9cd`, the repository architecture references, the web package manifest, and the previously recorded map/GIS pull requests. It is an engineering readiness review, not a claim that live map tiles, GPS, routing, or offline behavior were browser-tested in this run.

Verified repository facts:
- The web application uses Next.js App Router, React, and Leaflet 1.9.4.
- `packages/maps` is documented as a shared source directory for Leaflet marker and clustering helpers; it is not an independently versioned workspace package.
- Spatial persistence is modeled with PostGIS geography in SRID 4326: district multipolygons and optional place points, with GiST indexes.
- The documented spatial-resolution service uses `ST_Covers` for point-in-polygon resolution and `ST_DWithin` for a bounded nearest-place fallback.
- Earlier map work recorded Esri street/satellite layers, user location, map radius controls, null-safe markers, and a Hajjah pilot fallback. Those changes are repository history, not proof that each behavior currently passes live browser acceptance.
- The public map and places features must continue to distinguish verified data from discovered/unverified candidates.

## GIS correctness requirements

### Coordinate contract
- Treat all browser/API coordinates as WGS 84 longitude/latitude (EPSG:4326).
- Leaflet coordinate arrays are latitude then longitude; GeoJSON coordinate arrays and PostGIS `ST_MakePoint` are longitude then latitude. Convert explicitly at boundaries.
- Reject non-finite values and out-of-range coordinates: latitude [-90, 90], longitude [-180, 180].
- Do not coerce missing, partial, or invalid values to (0,0). A missing location remains absent and must not create a marker.
- Preserve the distinction between a pilot map center (viewport only) and an actual place coordinate.
- Test point-on-boundary behavior, polygon holes, multipolygons, invalid geometry, and district mismatch outcomes against controlled fixtures.

### Marker lifecycle and clustering
- Marker identity must be stable (place ID), not array index.
- Cluster only records with valid coordinates; retain status and identity through cluster expansion.
- Never make a cluster count or marker style imply verification.
- Keep discovered/unverified markers visually distinct from verified places, and provide a text/list alternative for keyboard and low-bandwidth users.
- Handle empty, partial, duplicate, and stale API responses without rendering fabricated coordinates.

### Geolocation
- Request browser geolocation only after an explicit user action.
- Handle permission denied, unavailable position, timeout, unsupported browser, and stale cached location distinctly.
- Do not silently substitute the pilot center as the user's current position.
- Avoid persisting precise user location unless a documented product need and consent flow exist.

### Network and 3G resilience
- Load the list and essential place details independently of map tiles.
- Debounce and bound viewport/search requests; cancel obsolete requests when the map moves.
- Keep attribution and provider errors visible; expose retry without infinite loops.
- Avoid prefetching large tile regions. Cache only according to the selected provider's policy.
- Do not claim offline maps while the active tile provider does not authorize offline tile storage/downloads.
- Provide a graceful tile-failure state while preserving list discovery.

## Tile provider policy

OpenStreetMap data is available under ODbL with attribution obligations; this does not mean the public OSM tile servers are an unrestricted free production CDN. The OSMF tile policy requires visible attribution, valid identification, caching that respects policy, and prohibits bulk prefetch/offline downloading from `tile.openstreetmap.org`. WAYNAH must not implement offline area downloads against those public servers. For reliable production use, select a provider with an explicit service agreement or self-host a tile stack and define operations, capacity, updates, and attribution.

Esri basemaps must remain subject to the specific service's current terms, attribution, authentication and usage limits. Do not assume that a publicly viewable URL grants unlimited commercial or offline rights. Keep tile source configuration replaceable rather than hard-coding a provider throughout components.

## Routing engine evaluation

| Candidate | Software license | Strengths | Operational caveats | WAYNAH assessment |
|---|---|---|---|---|
| Valhalla | MIT | Flexible costing, multimodal routing, route narratives, isochrones, matrix and map matching capabilities; tiled graph design is useful for regional extracts | Requires maintained OSM extracts, graph builds, memory/CPU capacity, updates and monitoring; public demo endpoints are not a production SLA | Best first candidate for a self-hosted Yemen pilot if road coverage and local driving/walking profiles are validated |
| GraphHopper | Apache-2.0 | Java engine/server, routing, turn instructions, snap-to-road and isochrones; mature ecosystem | Some advanced features and hosted services have separate commercial terms; self-hosting and graph update operations still required | Strong alternative where Java operations and its feature set fit the team |
| OSRM | BSD-2-Clause (core project) | Fast OSM routing, route/table/match services, efficient for conventional road routing | Less flexible costing than Valhalla; profiles and extracts must be built; public demo server is not production capacity | Suitable benchmark and simple road-routing candidate, subject to local profile needs |

Licenses above describe the software projects only. OpenStreetMap-derived data remains subject to ODbL attribution and share-alike obligations where applicable. Recheck each upstream repository's LICENSE and all data/provider terms before adoption. No engine is selected or integrated by this review.

## Recommended integration boundary

1. Keep the current Leaflet renderer and the existing API/domain model as the product boundary.
2. Introduce a provider-neutral routing adapter only when a validated road graph and operational owner exist. Its contract should accept validated origin/destination coordinates and a declared profile, and return geometry, distance, duration, instructions, provider/version, and data timestamp.
3. Make route results explicitly unavailable when coverage is missing or the provider fails. Never fall back to straight-line distance as if it were a road route.
4. Label any Haversine calculation as an approximate straight-line distance, not an ETA or navigable route.
5. Include a provenance envelope for road data: source, extract date, license, region coverage, import version, and graph build.
6. Do not create a Road/Street schema or import raw boundaries in this phase. That requires a separately approved data model, authoritative source and license review, and migration plan.

## Acceptance tests required before declaring GIS complete

The following tests are required and are not claimed as executed by this documentation-only review:
- Coordinate conversion tests: Leaflet [lat,lng] versus GeoJSON/PostGIS [lng,lat].
- Invalid/null/out-of-range coordinate tests and no-marker behavior.
- Stable marker identity and cluster membership with mixed verification states.
- Geolocation permission-denied, timeout, unavailable, and success cases.
- Radius filtering at boundary distances, with documented inclusive/exclusive semantics.
- Spatial service tests for inside/outside/on-boundary points, polygon holes, multipolygons, and conflicting district IDs.
- Tile loading, HTTP error, offline, slow response, retry, and attribution visibility tests.
- Routing adapter tests for success, no coverage, invalid geometry, provider timeout, malformed response, and no fabricated ETA.
- Responsive visual acceptance at 375px and 1440px, RTL and LTR, with map/list parity.

## Outstanding blockers

- The repository architecture and prior PR notes do not provide evidence of a currently validated Yemen road graph or a production routing provider.
- No offline tile licensing/hosting decision is documented here.
- Live tile provider terms, credentials, quotas and operational reliability must be verified by the project owner before production use.
- Browser-level GIS acceptance and the listed automated GIS tests remain outstanding. This review deliberately does not claim them as passed.

## Sources

- OpenStreetMap Foundation Tile Usage Policy: https://operations.osmfoundation.org/policies/tiles/
- OpenStreetMap Foundation Licence FAQ: https://osmfoundation.org/wiki/Licence_and_Legal_FAQ
- Valhalla documentation and MIT license: https://valhalla.github.io/valhalla/
- Valhalla source repository: https://github.com/valhalla/valhalla
- GraphHopper source repository and Apache-2.0 license: https://github.com/graphhopper/graphhopper
- GraphHopper license: https://github.com/graphhopper/graphhopper/blob/master/LICENSE.txt
- OSRM project: https://project-osrm.org/

---
**Review status:** documentation and architecture assessment only. No production data, database schema, migrations, secrets, tile services, or routing services were changed.
