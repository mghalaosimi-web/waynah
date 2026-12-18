# Map integration notes

## Current implementation

- The web map uses Leaflet (already declared in `apps/web/package.json`) and Esri World Street Map / World Imagery tile services.
- Tile attribution is supplied to Leaflet for both Esri layers.
- `MapShell` filters place markers through strict finite WGS84 coordinate validation. Missing, partial, non-finite, and out-of-range coordinates are not rendered.
- Browser geolocation is opt-in. Denial, timeout, unsupported browsers, and invalid browser coordinates leave the current viewport unchanged; the Hajjah pilot viewport is not represented as the user's location.
- The existing low-bandwidth preference suppresses remote tile requests. The public map page also provides list-only discovery in that mode.
- Radius circles are drawn only around a successfully acquired browser location. The radius selection continues to drive the existing spatial search callback.
- Optional route polylines can now be passed to `MapShell` using `MapRouteData`. The shared `filterValidRouteCoordinates` helper rejects null, missing, non-finite, and out-of-range WGS84 vertices; a line is rendered only when at least two valid points remain. Previous route overlays are removed before replacement. No route is generated from place records.

## Contract boundaries and deferred wiring

The current public map page has a search contract for place results and optional coordinates. The geography API exposes administrative geography/boundary operations, but there is no route-planning response contract in the inspected application surface. Therefore route overlays are an explicit presentation input only; no route API, routing provider, ETA, or directions are fabricated.

The inspected admin routes provide geography and verification operations, but no admin map DTO with a documented geometry payload was identified in this pass. Admin map wiring is intentionally deferred rather than coupling the UI to Prisma records or inventing an endpoint.

## Data integrity

No schema or migration was changed. PostgreSQL/PostGIS remains the source of spatial persistence. No coordinates were added, inferred, or promoted to verified. Discovered/unverified records remain subject to the existing trust lifecycle.

## Verification record

Source inspection covered the public map page, `MapShell`, map controls and preview, command-center map, admin district-boundary map, `DistrictDetailData`, geography/search routes and services, geography tests, Prisma schema, and migration inventory. The repository includes a Node built-in `node:test` contract suite at `tests/map-gis-contract.test.mjs`, invoked by the CI workflow before TypeScript checks. It covers valid/invalid marker coordinates, route-vertex filtering, supplied-route-only rendering, overlay cleanup, low-bandwidth tile suppression, radius callback propagation, and verification-state safeguards. The web package itself has no separate test script; the API package provides Vitest tests. A full workspace install/build/typecheck could not be run in this remote GitHub-only editing environment. Run the following from a clean checkout before merge:

```sh
pnpm --filter @waynah/api test -- geo-c-search-filter.test.ts geography-foundation.test.ts geography-boundary-spatial.test.ts geography-spatial-integrity.test.ts
pnpm --filter @waynah/api typecheck
pnpm --filter @waynah/web typecheck
pnpm --filter @waynah/web build
```

No production deployment or database migration was performed.
