# ADR-001: Preserve the modular monolith

- **Status:** Accepted
- **Date:** 2026-12-18

## Context

WAYNAH has two deployable applications (Next.js web and Hono API) and shared workspace packages. The API composition root mounts multiple domain routers into one Hono application. No measured workload or independent operational requirement has been provided that justifies splitting domains into separately deployed services.

## Decision

Retain a modular monolith for the API. Keep domain routers, use cases/services, persistence access and shared contracts separated. The composition root should register modules but should not become the home for business rules.

## Consequences

- Lower operational and deployment complexity while the product and data model evolve.
- Domain boundaries remain explicit and independently testable.
- A future extraction requires measured scaling or ownership evidence, an explicit data boundary, and a migration plan.
- This decision does not prevent the web and API from remaining separate deployables.
