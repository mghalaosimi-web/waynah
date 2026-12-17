# WAYNAH Architecture Audit

**Audit date:** 18 December 2026  
**Scope:** repository-visible architecture and manifests on the audit branch base.  
**Evidence boundary:** this is a source/configuration review. It is not a live production, deployment, dependency-graph, or database audit.

## Executive summary

WAYNAH is currently organized as a pnpm/Turborepo monorepo with two executable applications and shared TypeScript packages. The web app is Next.js; the HTTP API is Hono; persistence is accessed through the Prisma workspace package; PostgreSQL/PostGIS is the intended persistence and spatial engine. The API composition root currently mounts the domain routers in one Hono application.

The repository also contains Supabase client dependencies in both web and API manifests. The available source evidence does not justify removing Supabase or declaring an authentication migration complete. Preserve the existing OAuth PKCE path until a replacement has been implemented, tested end-to-end, and migrated deliberately.

## Verified repository topology

```text
apps/
  web/             Next.js browser application
  api/             Hono HTTP application / composition root
packages/
  database/        Prisma client, schema and migrations
  search/          Arabic normalization and search logic
  shared/          Shared types, schemas and permissions
  ui/              Shared React UI primitives
  config/          Shared TypeScript/tooling configuration
  maps/            Source directory; not a workspace package unless it has a manifest
```

The workspace glob is `apps/*` and `packages/*`. The root manifest and package manifests confirm workspace names for web, API, database, search, shared, UI and config. The maps directory is described in the architecture references as source-only and must not be counted as a separately published package without a `package.json`.

## Runtime and dependency direction

```mermaid
flowchart TB
  Browser[Browser] --> Web[apps/web · Next.js]
  Web -->|HTTP API| API[apps/api · Hono]
  API --> Auth[Authentication and RBAC middleware]
  API --> Routes[Domain routers]
  Routes --> Domain[Domain services]
  Domain --> Search[packages/search]
  Domain --> Shared[packages/shared]
  Domain --> DBPkg[packages/database]
  DBPkg --> Prisma[Prisma Client]
  Prisma --> PG[(PostgreSQL)]
  PG --> GIS[PostGIS]
  Web --> UI[packages/ui]
  Web --> Shared
  Web -. OAuth PKCE client .-> Supabase[Supabase Auth integration]
  API -. Supabase SDK dependency .-> Supabase
```

The diagram represents declared dependencies and the API composition shown in `apps/api/src/server.ts`; it does not assert that every route traverses every box. Supabase edges are deliberately marked as integration/dependency boundaries, not as proof that Supabase is the only identity authority.

## Domain boundaries observed

| Area | Current boundary evidence | Architectural note |
|---|---|---|
| HTTP composition | `apps/api/src/server.ts` creates Hono, installs middleware, mounts versioned routers | Keep this as a composition root; avoid moving business rules into it |
| Discovery/search | Search and discovery routers; `@waynah/search` package | Keep normalization/ranking independent of HTTP and persistence |
| Geography | Dedicated geography router and geography domain services | Keep coordinate validation and spatial resolution server-side |
| Business and transactions | Separate business, transaction and fulfillment routers | Keep authorization and ownership checks in each use-case boundary |
| Trust and moderation | Trust, review, observation and admin routers | Treat state transitions as explicit use cases with audit coverage |
| Persistence | `@waynah/database` Prisma package | Do not let browser code access database internals |
| Shared contracts | `@waynah/shared` | Share stable schemas/types; avoid putting domain orchestration here |
| Maps | Leaflet dependencies in web; maps source directory | Rendering is a client concern; trusted geographic decisions remain server-side |

## Findings and recommendations

### F1 — API composition is centralized (low immediate risk)

The API composition root imports and mounts many routers, which is appropriate for a modular monolith at the current scale. Keep it declarative. As router count grows, split route registration into a small registry module only when it improves discoverability; do not introduce microservices solely to reduce file size.

### F2 — lint commands are placeholders (high verification risk)

The web, API, search, shared, database and UI manifests expose lint scripts that currently echo an “lint ok” message. Therefore a green Turbo lint task is not evidence of static lint analysis. Replace placeholders with real ESLint/oxlint configuration in a separately scoped change, with a baseline and CI gate. Do not silently claim lint coverage until then.

### F3 — operational truth is not derivable from source (release risk)

The repository itself distinguishes build/test evidence from live DB and production readiness. A source audit cannot confirm production database connectivity, OAuth callbacks, Vercel deployment state, or protected user journeys. Keep these as independent release gates.

### F4 — authentication has multiple declared integration surfaces (security-sensitive)

Supabase SDK is declared in web and API manifests, while the architecture describes persisted sessions and RBAC. This audit does not infer the complete token exchange or authority model from dependencies alone. Document the exact flow from route/middleware code in a dedicated security review. Retain Supabase OAuth PKCE until a replacement is proven end-to-end.

### F5 — package boundaries should stay directional (maintainability)

Recommended dependency direction:
- `shared` contains contracts and validation primitives, not database or HTTP implementations.
- `search` contains deterministic normalization/ranking logic and does not depend on API routes.
- `database` owns Prisma generation and persistence utilities.
- `api` composes auth, routes, domain services and persistence.
- `web` consumes API contracts and UI primitives; it must not import Prisma.
- `maps` remains source-only until a stable package API and independent tests justify promotion.

These are guardrails to validate in CI, not claims that a complete automated dependency-boundary checker currently exists.

## Scaling strategy

1. **Now:** retain the modular monolith, clear route/service/repository boundaries, typed contracts, and integration tests.
2. **When load evidence exists:** profile slow endpoints and spatial queries; add indexes only with measured query plans and migration review.
3. **When asynchronous workload exists:** introduce a queue behind an explicit interface, with idempotency, retries, dead-letter handling and auditability.
4. **When independent scaling is demonstrated:** consider extracting a bounded context only if its data ownership and operational boundaries are clear.
5. **Always:** avoid speculative microservices, duplicated sources of truth, and synchronous fan-out across unrelated domains.

## Verification performed for this audit

- Read the root README and documentation index.
- Read the root package manifest, pnpm workspace glob, Turbo task graph, and the web/API/database/search/shared/UI package manifests.
- Read the API composition root and existing architecture/data references.
- Reviewed open PR inventory before creating this documentation-only branch.
- No local install, test command, production request, browser test, database query, dependency graph command, or deployment was run in this audit environment.

## Explicit limitations

- No claim is made that circular dependencies were exhaustively detected; that requires a repository checkout and dependency-graph tooling.
- No claim is made that every API endpoint follows the same internal layering.
- Production environment values and database contents were not accessed.
- No schema, migration, secret, auth configuration, production data, or application runtime code was changed.

## Decision records

- [ADR-001: Preserve the modular monolith](adr/ADR-001-modular-monolith.md)
- [ADR-002: Retain Supabase OAuth PKCE until replacement is complete](adr/ADR-002-authentication-continuity.md)
- [ADR-003: Keep shared package boundaries directional](adr/ADR-003-package-boundaries.md)
- [ADR-004: Treat maps as source-only until package extraction is justified](adr/ADR-004-maps-source-boundary.md)
