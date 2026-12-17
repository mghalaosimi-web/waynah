# ADR-003: Keep shared package boundaries directional

- **Status:** Accepted
- **Date:** 2026-12-18

## Decision

Maintain the following dependency direction:

```text
config ───────────────> tooling consumers
shared ───────────────> web, API, domain packages
search ───────────────> API/domain use cases
database ────────────> API/domain persistence adapters
ui ──────────────────> web
API ─────────────────> shared, search, database
web ─────────────────> shared, ui (and HTTP APIs at runtime)
```

Shared contracts must not import app implementations, Prisma, browser globals, or Hono. Search logic should remain deterministic and independent of transport. Database access must remain server-side. UI primitives must not import API routes or database code.

## Enforcement

Enforce these rules incrementally with package export maps, TypeScript project references where useful, and a dependency-boundary CI check after the current repository graph has been measured. Do not add a checker that reports guessed or unverified paths.

## Consequences

The dependency direction is explicit and reviewable. A complete circular-dependency result remains outstanding until an automated graph scan is run against a full checkout.
