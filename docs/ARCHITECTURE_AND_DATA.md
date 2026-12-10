# Architecture and Data Reference | المعمارية والبيانات

## 1. Repository topology

The repository is a pnpm/Turborepo monorepo. The architecture reference describes two executable applications and shared source packages.

```text
waynah/
├── apps/
│   ├── web/                 # Next.js App Router application
│   └── api/                 # Hono HTTP API
├── packages/
│   ├── database/            # Prisma schema and migrations
│   ├── search/              # Arabic normalization and ranking
│   ├── shared/              # Shared types, schemas, permissions
│   ├── ui/                  # UI primitives
│   ├── config/              # Shared tooling configuration
│   └── maps/                # Map helpers; source directory, not a workspace package
├── docs/
├── scripts/
├── tests/
├── docker/
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

The architecture reference identifies `packages/maps` as a source directory without an independent package manifest. Do not describe it as a separately published workspace package without verifying a future change.

## 2. Runtime boundaries

### Web application
The web application is built with Next.js App Router and React. It is responsible for the browser experience, including public discovery and authenticated or administrative surfaces where implemented.

### API application
The API application uses Hono and TypeScript. It is the HTTP boundary for domain operations. Request validation, authentication, authorization, domain rules, and safe error handling belong at server-side boundaries; a hidden UI control is not an authorization mechanism.

### Shared packages
Shared packages reduce contract drift between the web and API applications. Their exact public exports should be read from each package manifest and source entry point.

### Persistence
Prisma models the relational data layer. PostgreSQL is the relational database and PostGIS provides spatial types and operations.

## 3. Architecture overview

![WAYNAH platform architecture](diagrams/platform-architecture.svg)

The intended request path is:

```mermaid
flowchart TB
  Browser[Browser / Web Client] --> Web[Next.js Web Application]
  Web --> API[Hono API]
  API --> Validation[Request Validation]
  Validation --> Auth[Authentication and Authorization]
  Auth --> Domain[Domain Services]
  Domain --> Shared[Shared Contracts and Search]
  Domain --> ORM[Prisma Client]
  ORM --> DB[(PostgreSQL)]
  DB --> Spatial[PostGIS spatial operations]
```

This is a logical architecture view. It does not imply that every route uses every layer or that every domain feature has passed production verification.

## 4. Data model overview

The Prisma schema at `packages/database/prisma/schema.prisma` defines, among others:

| Entity | Purpose |
|---|---|
| Governorate | Administrative governorate record |
| District | District linked to a governorate; optional boundary geometry |
| Place | Local place record linked to category and district |
| PlaceLocation | Optional coordinates and PostGIS point for a place |
| Category | Hierarchical place/product/service classification |
| DataSource | Source metadata for observations |
| PlaceObservation | Observed candidate information and confidence metadata |
| DataConflict | Conflicting observations associated with a place |
| DuplicateCandidate | Candidate pair for duplicate review |
| User / Session / AccountToken | Account and authentication persistence |
| Business | Business identity and associated domain records |
| BusinessMember | User membership and business role |
| BusinessVerification | Business verification lifecycle |
| BranchClaim | Request to associate a business with a place |
| Product / ServiceItem | Catalog records |
| Inquiry / RFQ / Quote | Commercial inquiry and quotation records |
| Booking / Order / Fulfillment | Booking and order-related records |
| Review / Notification | User feedback and notification records |
| AuditLog | Persistent event and action metadata |

Consult the Prisma schema for exact fields and relations. This table is an overview, not a complete ERD.

## 5. Geographic hierarchy

The schema explicitly establishes:

```text
Governorate
  └── District
        └── Place
              └── PlaceLocation (optional)
```

Other local concepts—such as uzlah, neighborhood, village, street, and landmark—may be essential to the product's domain vocabulary. They should be added to the implemented hierarchy only when the schema, migrations, source data, and API contracts support them.

![Geographic context](diagrams/geographic-context.svg)

## 6. Spatial data and integrity

The Prisma schema declares PostgreSQL with the PostGIS extension. It defines:

- `District.boundary`: optional `geography(MultiPolygon, 4326)`.
- `PlaceLocation.geom`: optional `geography(Point, 4326)`.
- GiST indexes on the spatial fields.
- Scalar latitude and longitude values on place locations.

The architecture reference describes a geographic resolution service using PostGIS point-in-polygon evaluation with `ST_Covers`, and a nearest-place fallback using `ST_DWithin`. The service should be reviewed in source before relying on exact runtime semantics.

### Coordinate rules

- SRID 4326 represents WGS 84 geographic coordinates.
- PostGIS point construction conventionally takes longitude first, latitude second.
- Validate latitude and longitude ranges before database operations.
- Validate geometry presence and validity before treating a boundary as authoritative.
- A point-on-boundary case should have an explicit and tested policy.
- Never silently overwrite a user-supplied administrative identifier when spatial resolution disagrees; return a clear validation outcome and preserve audit context where appropriate.

## 7. Trust and provenance model

Place, business, and branch-claim statuses are separate state machines.

```mermaid
flowchart TD
  Observation[Source Observation] --> Review[Review and Data Quality Checks]
  Review -->|Accepted as place data| Place[Place Record]
  Review -->|Contradictory values| Conflict[Data Conflict]
  Review -->|Possible duplicate| Duplicate[Duplicate Candidate]
  Place --> Status{Place Verification State}
  Status --> U[UNVERIFIED]
  Status --> V[VERIFIED]
  Status --> C[CLAIMED]
  Status --> R[REPORTED]
  Status --> X[CLOSED]
  Business[Business Profile] --> BusinessReview[Business Verification]
  Business --> Claim[Branch Claim]
  Claim --> ClaimReview[Branch Claim Review]
```

![Trust lifecycle vector](diagrams/trust-lifecycle.svg)

The diagram is conceptual. Actual transition rules must be taken from service code and tests. A status enum alone does not define who can perform a transition or which evidence is required.

## 8. Search architecture

The architecture reference documents Arabic normalization and search ranking that can use:
- diacritic removal;
- Alef variant normalization;
- Teh Marbuta and Alef Maksura normalization;
- geographic stopword handling;
- PostgreSQL trigram similarity;
- PostGIS distance operations when coordinates are supplied;
- verification status as one possible ranking signal.

A search result is a candidate, not proof. The system should expose enough context for the user to distinguish similar names and understand verification state.

## 9. Security boundaries

The architecture reference describes authentication through stored sessions and role/permission checks. Security review must validate every route and state-changing operation. Particular attention is required for:
- session token generation, storage, expiry, and revocation;
- password hashing and account-token lifecycle;
- business membership and invitation authorization;
- administrative moderation permissions;
- ingestion API key handling;
- CORS and security headers;
- rate limits and safe errors;
- audit log sanitization.

Do not copy production credentials into this document. Use `.env.example` only as a template and replace development placeholders locally.

## 10. Migrations and schema changes

The architecture reference lists 17 migration directories in the repository at the time it was written. This is a source inventory, not evidence that all migrations have been applied to the production database.

Before a schema change:
1. Review the Prisma schema and current migration history.
2. Understand data impact and rollback limitations.
3. Generate and inspect the migration in a controlled development environment.
4. Run relevant tests against a disposable or approved test database.
5. Review indexes, locks, and data backfills.
6. Obtain explicit approval for production changes.
7. Verify the applied migration state after deployment.

Never infer production schema state from local files alone.
