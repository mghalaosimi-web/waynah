# WAYNAH Flutter & Maps Readiness Audit

**Audit date:** 2026-12-18  
**Repository baseline:** `main` at `b3f95debf120e18a519439552a1d7f0148ef5335`  
**Scope:** Flutter application discovery, native shell/WebView, Android configuration, map packages/providers, and cross-platform risks.  
**Result:** No Flutter application or native Android/iOS project is present in the audited repository tree. No mobile project was created.

## 1. Repository evidence

A recursive Git tree query of the complete repository returned 773 entries and was not truncated.

| Requested artifact | Finding |
|---|---|
| `pubspec.yaml` / Flutter package | Not present |
| `waynah_flutter_project/` | Not present |
| Android `AndroidManifest.xml` | Not present |
| iOS `Runner/` / Xcode project | Not present |
| `assets/web/waynah_app.html` | Not present |
| WebView package/configuration | No Flutter/Dart dependency manifest or native WebView host found |
| `packages/maps` | Directory exists in the tree, but only placeholder `.gitkeep` entries; no Dart/TypeScript implementation files or package manifest |
| Actual map implementation | `apps/web/lib/maps/map-shell.tsx`, consumed by the Next.js map route |
| Web map UI | `apps/web/app/(public)/map/page.tsx` |

The repository root is a pnpm/Turborepo monorepo. Root `package.json` declares pnpm 12.8.1 and Turborepo scripts. `apps/web/package.json` declares Leaflet 1.9.4 and its TypeScript types; it does not declare `flutter_map`, Flutter, Dart, or a WebView package.

## 2. Existing web map provider and behavior

Inspection of `apps/web/lib/maps/map-shell.tsx` shows:

- Leaflet is dynamically imported in a client-side effect.
- Raster tiles currently come from CARTO Voyager:
  `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png`
- Attribution is added for OpenStreetMap and CARTO.
- Leaflet marker assets are loaded from unpkg.
- Selected markers use amber `#d97706`, while ordinary markers currently use emerald `#059669`.
- GeoJSON boundaries also use emerald styling.
- Geolocation uses the browser Geolocation API with high accuracy and a 10-second timeout.
- Map initialization falls back to a fixed center at Riyadh (24.7136, 46.6753) when no valid center is supplied.

The public map page also has a text/list-oriented low-bandwidth toggle that disables the map UI. This is a useful product pattern to preserve in any future mobile client.

### Map-specific risks to address

1. **Incorrect geographic fallback:** Riyadh is outside WAYNAH's Yemen scope. A missing center should not silently place a Yemen user in Saudi Arabia. Prefer an explicit caller-provided center or a documented Yemen-level fallback backed by product requirements; never manufacture a place coordinate.
2. **Null safety:** `map-types.ts` correctly rejects null/undefined and out-of-range coordinates. Keep this contract in any mobile DTO; omit markers with missing coordinates rather than substituting defaults.
3. **Visual identity drift:** ordinary markers and boundary polygons use emerald green, which conflicts with the documented navy/amber identity. A future web-map change should use navy/amber semantic tokens and preserve accessible contrast.
4. **Tile-service policy and availability:** “free to display” does not mean unlimited or guaranteed. CARTO's current plan, attribution, caching, request-volume and production-use terms must be checked before relying on it for a mobile release. Do not assume public OSM tile servers are a free production tile CDN.
5. **Network resilience:** raster tiles and unpkg-hosted marker assets add external network dependencies. A mobile client needs a list-first mode, visible tile failure state, bounded retries, and no endless loading indicator on weak connections.
6. **Provider coupling:** the current Leaflet tile URL and marker implementation are embedded in the web map shell. Keep a provider boundary/configuration layer when extending the platform; do not introduce a second map provider without a clear product need.
7. **WebView lifecycle (future):** no WebView host exists to audit. If one is introduced, test Android back navigation, safe-area/insets, orientation/resume, offline state, JavaScript bridge allow-list, external-link handling, geolocation permission flow, and cleanup of map instances/listeners.
8. **Trust semantics:** marker visibility must not imply verification. Continue passing the real `verificationStatus` and provenance through the UI, and never upgrade `UNVERIFIED`/discovered records in the client.

## 3. Compatibility observations

The current web map uses Leaflet, not `flutter_map`. Both ecosystems can consume raster XYZ tiles, but a Flutter implementation should not be added until a real Flutter app, supported Flutter/Dart version, target platforms, and API DTO contract exist.

The current web API route searches places and only maps records with non-null latitude and longitude into markers. This is the correct high-level behavior to preserve. The map contract in `apps/web/lib/maps/map-types.ts` uses numeric latitude/longitude and validates geographic bounds.

The web map route initializes URL coordinate parameters with Riyadh defaults when absent, while the map shell itself also has a Riyadh fallback. This is a cross-platform correctness concern for a Yemen-focused product and should be resolved in the web workstream before mobile parity is claimed.

## 4. Recommended implementation sequence when a mobile app is authorized

1. Establish the mobile application as a first-class workspace/project only after deciding Flutter version, supported Android/iOS targets, package ownership, build pipeline, and release strategy.
2. Define a shared, versioned place-search DTO contract: nullable coordinates, explicit verification state, category, administrative context, and provenance. Add contract tests against the API.
3. Choose the mobile map engine after a proof-of-concept: evaluate `flutter_map` for a pure-Flutter raster/vector experience against the current Leaflet web experience. Do not assume direct WebView reuse is preferable.
4. Select a tile provider based on documented production terms, attribution, regional coverage, offline/cache permissions, and cost. Esri should only be used after confirming the applicable service terms and required authentication; do not embed paid/private API keys in source.
5. Implement navy/amber styling, Arabic RTL and English LTR, system/manual dark mode, and a list-first low-bandwidth mode before adding advanced map features.
6. Implement strict nullable-coordinate handling and status badges. Unknown or discovered records remain unverified; no synthetic coordinate or automatic verification.
7. Add tests for coordinate bounds/nulls, DTO parsing, RTL/LTR, theme switching, offline/tile failure, lifecycle, and verification labels.
8. Validate on real Android devices and at least one iOS simulator/device before claiming parity or release readiness.

## 5. Validation performed and limitations

- Completed: recursive repository tree inventory; inspection of root and web package manifests; inspection of the public web map route, Leaflet map shell, map domain types, and architecture reference.
- Not run: `flutter pub get`, `flutter analyze`, `flutter test`, Android/iOS builds. These commands cannot be run because the repository contains no Flutter project or `pubspec.yaml`.
- Not run: native WebView, AndroidManifest, or iOS lifecycle tests; no native project exists.
- Not changed: web pages, admin pages, database schema/migrations, existing map implementation, API behavior, or deployment configuration.
- No Flutter project, package, coordinates, API keys, or verification data were invented or added.

## 6. Exit criteria for a future mobile implementation

A mobile implementation is ready for a separate engineering task when the repository contains a real Flutter app and native platform scaffolding, its API contract is tested, the tile provider's production usage is approved, and Android/iOS builds plus device-level offline/lifecycle/RTL tests are recorded.
