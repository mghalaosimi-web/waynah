# ADR-004: Keep maps as a source directory until package extraction is justified

- **Status:** Accepted
- **Date:** 2026-12-18

## Context

The architecture references identify `packages/maps` as a shared source directory without an independent `package.json`, while Leaflet is declared by the web application.

## Decision

Treat maps as an internal source boundary, not as a published pnpm workspace package. Browser rendering and map lifecycle belong in the web client. Geographic authority, coordinate validation, data provenance, and spatial resolution belong on the server and in the database layer.

Promote maps to a workspace package only when it has a stable public API, clear runtime peer dependencies, isolated tests, and at least two real consumers that benefit from independent versioning/build boundaries.

## Consequences

This avoids overstating the workspace topology and avoids premature package extraction. It does not prescribe a map provider or imply that routing, offline tiles, or map data coverage are complete.
