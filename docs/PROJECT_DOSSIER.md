# WAYNAH / وَيْنَه؟ — Project Research & Engineering Dossier

**Document class:** Product and engineering research dossier  
**Project:** WAYNAH / وَيْنَه؟  
**Tagline:** Your Trusted Guide, Wherever You Are in Yemen.  
**Arabic tagline:** دليلك الموثوق أينما كنت في اليمن.  
**Engineering identity:** M.GH.AL  
**Developer:** Mohammed Ghaleb Alaosimi  
**Evidence baseline:** Repository source and architecture documentation available during this documentation revision. Historical production evidence is explicitly dated where cited.

> This is an engineering dossier, not a peer-reviewed research paper, independent audit, geographic authority publication, or certification. It documents the project and its evidence boundaries.

## Executive overview

WAYNAH is a Yemen-focused geographic discovery and local information platform. Its product question—“وَيْنَه؟” (“Where is it?”)—captures a practical challenge: finding a local place often requires more than a street address or a map coordinate. Users need recognizable place names, administrative context, category information, directions, and a way to understand whether the information has been reviewed.

The repository implements a monorepo with a Next.js web application, a Hono API application, shared packages, Prisma data access, PostgreSQL, and PostGIS-oriented spatial fields. The data model includes administrative areas, places, categories, observations, data conflicts, duplicate candidates, business identities, branch claims, service and commerce-related records, notifications, reviews, and audit logs.

The project should be understood as an evolving platform. The presence of a database model, route, interface, or deployment does not by itself prove that a complete end-to-end workflow is operational. In particular, the repository records a production database connectivity incident that blocked the public-launch gate at the time of the recorded investigation.

## Dimension 01 — Identity and project definition

**Name:** WAYNAH / وَيْنَه؟  
**Meaning:** A colloquial Arabic question meaning “Where is it?”  
**Product category:** Geographic discovery, local-place directory, spatial data management, and trust-oriented local information.  
**Geographic focus:** Yemen.  
**Primary experience:** discover a place and understand its geographic context and information status.  
**Engineering identity:** M.GH.AL.

The product name is intentionally short and question-led. It reflects a user need rather than a technical feature. The visual identity should reinforce clarity, orientation, confidence, and local relevance. It should not imply government ownership, official national authority, or universal geographic coverage.

## Dimension 02 — Problem statement and background

Local information can be difficult to discover when addresses are informal, administrative boundaries are not consistently available, names have spelling variants, and information is distributed among people, business listings, community sources, and digital records.

A local place may be described by:
- a governorate and district;
- a village, neighborhood, market, road, or recognizable landmark;
- a local Arabic name or alternate spelling;
- a category or business activity;
- coordinates, if they are available and reliable;
- an information source and a review state.

These attributes can be incomplete or contradictory. A location pin may be misplaced; a business may move; a phone number may become outdated; two records may refer to the same place; or two places may share similar names. A discovery platform therefore needs data quality and governance processes, not merely a map renderer.

WAYNAH addresses this as a structured information problem. The platform's trust-related schema provides separate records for observations, conflicts, duplicate candidates, place verification, business verification, and branch claims. The intended value is to make uncertainty visible and reviewable rather than conceal it behind a polished interface.

## Dimension 03 — Objectives and intended outcomes

### Product objectives

1. Make local places easier to discover through names, categories, and geographic context.
2. Organize place records within a consistent administrative hierarchy.
3. Preserve provenance and distinguish raw observations from reviewed place information.
4. Give businesses a structured identity and a reviewable process for claiming a branch.
5. Support moderation of conflicting and potentially duplicate information.
6. Make the platform understandable in Arabic and extensible for bilingual records.
7. Establish a maintainable technical foundation for future local services.

### Engineering objectives

- Maintain clear workspace boundaries between web, API, shared code, and persistence.
- Use relational constraints and indexes to protect core data relationships.
- Use PostGIS for geographic boundary and point operations where spatial data is available.
- Normalize Arabic text before similarity-oriented discovery.
- Enforce authentication and role/permission checks on protected operations.
- Preserve operational auditability for sensitive administrative actions.
- Keep deployment readiness separate from application and database readiness.

### Outcome measurement

No user adoption, coverage, accuracy, latency, or uptime target is asserted in this dossier. Such measures require a defined metric, a reproducible measurement method, a time window, and trustworthy source data. The roadmap document defines candidate measures without inventing current values.

## Dimension 04 — Stakeholders and users

| Stakeholder | Need | Product consideration |
|---|---|---|
| Resident or visitor | Find a place and understand how it is described | Clear search, context, and status |
| Local business owner | Represent a business and request association with a branch | Business profile, membership, verification, claim review |
| Data reviewer / moderator | Assess uncertain, conflicting, or duplicate records | Review queues, provenance, audit trail |
| Platform administrator | Govern access and operational quality | Role permissions, security events, system health |
| Data contributor / ingestion process | Submit observations from identifiable sources | Source records, confidence metadata, validation |
| Developer / maintainer | Evolve the system safely | Tests, migration discipline, architecture documentation |

These are stakeholder categories inferred from the product model and domain schema. They are not claims about a measured user base.

## Dimension 05 — Scope and boundaries

### In-scope domain capabilities represented in the repository

- Administrative governorates and districts.
- Place records and categories.
- Optional geographic boundary and point fields.
- Data sources and place observations.
- Data conflicts and duplicate candidates.
- User accounts, sessions, and account tokens.
- Business profiles, memberships, invitations, and verification.
- Branch claim lifecycle.
- Product and service catalog records.
- Inquiry, RFQ, quote, booking, order, and fulfillment-related records.
- Reviews, notifications, and audit logs.

### Explicit boundaries

- WAYNAH is not described as an official government registry.
- The project does not claim that all Yemeni administrative boundaries or settlements have been imported.
- A schema field does not prove that the field is populated or validated.
- A planned mobile application, offline map cache, semantic AI assistant, or payment integration is not represented as a completed capability merely because it appears in a roadmap.
- The platform must not label unverified places as verified.
- The documentation does not authorize changes to production infrastructure or data.

## Dimension 06 — Functional requirements

The following are product-level requirements. Their implementation state must be checked against the relevant route, service, test, and deployment before each release.

| ID | Requirement | Acceptance evidence |
|---|---|---|
| FR-01 | A user can discover place records by a supported query | API and browser test with known fixtures |
| FR-02 | A place can be associated with a category and district | Schema validation and safe create/read test |
| FR-03 | A place can expose its verification state | API contract and UI state test |
| FR-04 | Geographic resolution can validate a point against a district boundary when geometry exists | PostGIS integration test using known test polygons |
| FR-05 | Observations can retain source-related information | Persistence test and provenance review |
| FR-06 | Conflicting observations can be represented for review | Conflict workflow test |
| FR-07 | Potential duplicate records can be represented | Duplicate-candidate test and moderation policy |
| FR-08 | A business can have members with defined roles | Authorization tests for each role |
| FR-09 | A branch claim can move through a controlled review lifecycle | State-transition and permission tests |
| FR-10 | Sensitive administrative actions can be audited | Audit record test with secret-field sanitization |
| FR-11 | Search can account for Arabic spelling normalization | Unit tests for normalization edge cases |
| FR-12 | Protected operations reject unauthorized callers | Negative authorization tests |

## Dimension 07 — Non-functional requirements

### Reliability
- A health endpoint must distinguish process availability from dependency readiness.
- Database-dependent features must fail safely and observably when the database is unavailable.
- Critical read and write paths require explicit error handling and operational checks.

### Performance
- Spatial queries should use suitable indexes and bounded result sets.
- Search should be paginated and should avoid unbounded scans.
- Performance claims require reproducible measurements under a stated dataset and environment.

### Accessibility and usability
- Arabic RTL layout must be considered in navigation, forms, map controls, and status labels.
- Status must be communicated with text and not color alone.
- Map interactions should have a list-based alternative wherever practical.
- Mobile layouts should remain usable at narrow viewport widths.

### Localization
- Store Arabic names as first-class data.
- English names may be optional where no reliable translation exists.
- Preserve local spelling and aliases as data rather than silently rewriting a place's official display name.

### Maintainability
- Shared contracts should be reused across applications.
- Database migrations must be reviewed and applied through the project's approved workflow.
- Documentation must describe the deployed revision and evidence date.

### Low-bandwidth resilience
The product should prioritize concise result summaries, efficient image delivery, and list-first discovery. Offline tile caching and full offline operation remain future work unless separately implemented and tested.

## Dimension 08 — System architecture

The repository uses a pnpm/Turborepo monorepo with separate web and API applications and shared packages. The architecture reference describes Next.js App Router for the web, Hono for the API, Prisma for data access, PostgreSQL/PostGIS for persistence and spatial queries, and Leaflet for map rendering.

See:
- [Architecture and data](ARCHITECTURE_AND_DATA.md)
- [Architecture SVG](diagrams/platform-architecture.svg)
- [Existing architecture illustration](images/monorepo_architecture.png)

The architecture should be evaluated through dependency boundaries and data ownership:
1. The web application presents public discovery and protected user/business/admin experiences.
2. The API layer handles HTTP routing, request validation, authentication/authorization, and domain operations.
3. Shared packages carry reusable types, schemas, UI primitives, search logic, and configuration.
4. The database package owns Prisma schema and migration assets.
5. PostgreSQL persists relational domain data; PostGIS supports geographic fields and spatial operations.

## Dimension 09 — Data and spatial model

The current Prisma schema explicitly defines Governorate, District, Place, PlaceLocation, Category, DataSource, PlaceObservation, DataConflict, User, Session, AccountToken, Business, BusinessMember, BusinessVerification, BranchClaim, and additional commerce, review, notification, and audit entities.

Spatial representation:
- District boundaries use an optional `geography(MultiPolygon, 4326)`.
- Place geometry uses an optional `geography(Point, 4326)`.
- The schema declares GiST indexes for spatial fields.
- Latitude and longitude are also represented as scalar fields on place location records.

A WGS 84 coordinate pair must be handled consistently as longitude/latitude when constructing PostGIS points. Spatial validation must account for absent boundaries, invalid geometries, boundary edge behavior, and the distinction between administrative assignment and nearest-place lookup.

The current schema's explicit administrative relation is Governorate → District → Place. More detailed concepts such as uzlah, neighborhood, and village require separate confirmation in schema and source data before being documented as implemented hierarchy levels.

## Dimension 10 — Search and discovery model

The architecture reference describes:
- removal of Arabic diacritics;
- normalization of Alef variants;
- normalization of Teh Marbuta and Alef Maksura;
- handling of geographic terms;
- trigram similarity through PostgreSQL `pg_trgm`;
- spatial distance operations when coordinates are supplied;
- ranking signals that can include text similarity, distance, and verification state.

Search design must avoid conflating textual similarity with truth. A highly similar name can still refer to the wrong place. A nearby result can still be stale. The user experience should present geographic context and verification status so users can judge the result.

## Dimension 11 — Security, privacy, and governance

Security controls must be verified at the route and service boundaries, not inferred from UI hiding alone.

Key governance requirements:
- Apply least privilege to administrative and business operations.
- Validate all externally supplied identifiers, coordinates, and state transitions.
- Keep passwords, session tokens, API keys, and secret environment values out of logs and documentation.
- Sanitize audit metadata and avoid storing credentials or bearer tokens.
- Restrict CORS to known origins.
- Use secure cookie attributes where cookies are used.
- Apply rate limits to exposed routes based on risk and usage.
- Establish a vulnerability reporting path in the security policy.
- Define retention and deletion behavior for personal data and user-generated content.
- Keep source provenance and review decisions auditable.

The schema includes role-related fields and persistent audit structures. Their presence alone does not certify every route's authorization correctness. See [SECURITY.md](../SECURITY.md) and [Operations and governance](OPERATIONS_AND_GOVERNANCE.md).

## Dimension 12 — Verification, testing, and known limitations

The architecture document records a historical isolated verification run for a prior revision: frozen installation passed; TypeScript tasks passed; API tests recorded 609 tests across 49 files; search tests recorded 19 tests across 3 files; and the workspace build completed with 28 Next.js pages. These are historical, revision-specific results, not current CI results and not proof of production readiness.

The same architecture reference records that lint scripts were placeholders rather than meaningful lint checks. The production database incident in Issue #5 is a separate release blocker in the recorded operational snapshot.

Known evidence limitations:
- The current production database status must be rechecked.
- Current migration application state cannot be inferred from the number of migration directories.
- Search and spatial functionality must be verified against a reachable database and representative fixtures.
- Screenshots and static illustrations do not prove a live workflow.
- No national coverage or data accuracy percentage is claimed.

## Dimension 13 — Roadmap and release gates

The roadmap is organized into evidence-driven phases:
1. Restore and verify production dependencies.
2. Establish trusted geographic data ingestion and provenance.
3. Validate discovery and spatial integrity end to end.
4. Harden moderation, business verification, and audit operations.
5. Improve Arabic-first and low-bandwidth user experience.
6. Evaluate future offline, mobile, and AI-assisted capabilities only after their prerequisites are met.

Each phase has acceptance criteria in [Roadmap and references](ROADMAP_AND_REFERENCES.md). A release must not be declared ready because a hosting platform has built or deployed an artifact. Critical journeys must pass in the target environment.

## Dimension 14 — Authorship, references, and contribution

**Developer:** Mohammed Ghaleb Alaosimi  
**Engineering identity:** M.GH.AL  
**Role description:** Full-Stack Developer · Software Engineer · IT Student

Public profile links:
- [GitHub](https://github.com/mghalaosimi-web)
- [LinkedIn](https://www.linkedin.com/in/mohammed-alaosimi-038155443/)
- [ORCID](https://orcid.org/0009-0000-6007-3170)
- [Portfolio](https://mghalaosimi-web.vercel.app)

Reference policy:
- Technical implementation claims should cite the relevant repository file, commit, test, or deployment evidence.
- Geographic datasets must be attributed to their publisher, version, date, and license.
- Standards should be linked to their official specification.
- Research literature should be cited with stable bibliographic metadata and a DOI or canonical publisher page where available.
- Do not invent citations, dataset coverage, or institutional endorsement.

Contribution instructions are maintained in [CONTRIBUTING.md](../CONTRIBUTING.md). The repository currently has no declared license in GitHub metadata; this dossier does not grant reuse rights.

---

## Document maintenance

Update this dossier when the data model, architecture, operational status, or project scope materially changes. Every operational claim must include an evidence date. If evidence is unavailable, mark the status as unverified rather than filling the gap with an assumption.


## Project history and entity visibility

The full founder decision history and future product vision are maintained in [Project History and Product Vision](PROJECT_HISTORY_AND_PRODUCT_VISION.md). The public identity and search-engine entity strategy is maintained in [Entity Identity and Search Discovery](ENTITY_IDENTITY_AND_SEARCH_DISCOVERY.md). These references preserve the distinction between implemented capabilities, historical discussions, and gated future scope.
