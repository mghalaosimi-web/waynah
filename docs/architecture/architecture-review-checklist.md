# Architecture Review Checklist

Use this checklist for future changes that cross application or domain boundaries.

## Workspace and dependencies
- [ ] Change respects pnpm workspace membership and package export maps.
- [ ] No app imports another app's private source.
- [ ] Shared contracts do not depend on API, database, or browser implementations.
- [ ] Search remains transport- and persistence-independent.
- [ ] No new circular dependency is introduced; graph scan evidence is attached when boundary changes are broad.
- [ ] Dependency additions have runtime, license, maintenance, and bundle impact documented.

## API and domain
- [ ] Route performs transport concerns only: parse, authenticate/authorize, invoke use case, map response.
- [ ] Business rules live in domain services/use cases.
- [ ] Persistence access is server-side and bounded.
- [ ] Errors are stable, sanitized, and observable without leaking secrets.
- [ ] State-changing use cases are idempotent where retries are possible and emit required audit events.
- [ ] API contract changes have schema and integration tests.

## Authentication and security
- [ ] OAuth PKCE callback/state/verifier behavior remains intact.
- [ ] Authentication and authorization are tested separately.
- [ ] Every privileged route checks server-side permissions.
- [ ] No token, credential, personal data, or production environment value enters logs or docs.

## Data and operations
- [ ] No schema/migration is added without separate impact review and authorization.
- [ ] Spatial operations validate coordinate order, SRID, geometry validity, and boundary cases.
- [ ] Data provenance and verification states remain distinct.
- [ ] Build/test/deploy/live operational verification are reported separately.

## Release evidence
- [ ] Exact commit SHA and CI run are recorded.
- [ ] Real lint is distinguished from placeholder scripts.
- [ ] Browser/device and API integration evidence is recorded where relevant.
- [ ] Rollback and known limitations are stated.
