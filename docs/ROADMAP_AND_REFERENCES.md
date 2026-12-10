# Roadmap, Acceptance Criteria and References | خارطة الطريق والمراجع

> **Master delivery target:** **7 May 2027**. The detailed ten-phase program, M01–M12 schedule, current stage, acceptance gates, and handover package are maintained in [WAYNAH Master Project Plan](WAYNAH_MASTER_PROJECT_PLAN.md).  
> **Current stage:** post-build operationalization and production recovery. The historical Phase 0–12 engineering closure does not mean production is currently verified; [Issue #5](https://github.com/mghalaosimi-web/waynah/issues/5) remains the tracked P0 database-connectivity blocker in the reviewed repository state.

## 1. Roadmap principles

The roadmap is ordered by dependency and risk, not by marketing appeal. Production reliability and data integrity take precedence over adding more visible features. A roadmap item is a proposal until it is implemented, tested, and accepted.

## Phase 0 — Restore and prove operational foundations

**Goal:** establish a trustworthy baseline for the production service.

Work:
- Recheck production API health and database connectivity using owner-controlled credentials.
- Confirm that `DATABASE_URL` and `DIRECT_URL` are valid without exposing their values.
- Verify the intended pooled/direct connection mode against the approved operational setup.
- Confirm migration application state through a safe, authorized database inspection.
- Verify PostGIS extension availability and a read-only spatial query.
- Confirm that readiness accurately reports dependency degradation.

Acceptance:
- Database connectivity is true in the live environment.
- A safe database-backed read endpoint succeeds.
- Spatial extension and representative query pass.
- Search and category endpoints pass.
- Health/readiness state cannot report full readiness while required dependencies are unavailable.
- Evidence is recorded with date, environment, and revision.

## Phase 1 — Geographic source governance

**Goal:** establish a traceable and lawful geographic data foundation.

Work:
- Identify authoritative or appropriately documented administrative datasets.
- Record publisher, version, date, geographic scope, license, and attribution.
- Validate geometry types, SRID, validity, topology, and identifier uniqueness.
- Preserve source identifiers and import lineage.
- Create test fixtures for known boundary and point cases.

Acceptance:
- Every imported dataset has source and license metadata.
- Geometry validation reports are reproducible.
- No unsupported coverage claim is published.
- Boundary and point-in-polygon tests pass on controlled fixtures.

## Phase 2 — Discovery quality

**Goal:** make search results useful, bounded, and explainable.

Work:
- Build a versioned Arabic query evaluation set.
- Test spelling normalization and alias handling.
- Evaluate trigram and spatial ranking behavior.
- Ensure result pagination and query bounds.
- Show verification state and geographic context in results.
- Add useful list-first alternatives to map interactions.

Acceptance:
- Search tests cover positive, negative, ambiguous, and cross-district cases.
- No unsupported precision or accuracy claims are made.
- Ranking behavior is documented and reproducible.
- Critical search journeys pass against a healthy database.

## Phase 3 — Trust and moderation

**Goal:** make uncertain data reviewable and accountable.

Work:
- Specify state-transition rules for place verification, business verification, and branch claims.
- Verify authorization for each transition.
- Define duplicate-candidate review and conflict resolution.
- Add safe explanations for rejection and correction decisions.
- Verify audit logging and sanitization.

Acceptance:
- State transitions are covered by tests.
- Unauthorized transitions are rejected.
- Sensitive secrets are absent from logs and audit metadata.
- Moderation history is reconstructable.

## Phase 4 — Business and local-service workflows

**Goal:** validate business identity and service-related flows as complete user journeys.

Work:
- Test business registration and membership.
- Test branch claim submission, review, and rejection/approval paths.
- Validate catalog, inquiry, RFQ, quote, booking, order, and fulfillment flows where these are exposed.
- Define ownership, cancellation, and notification rules.

Acceptance:
- Each exposed workflow has a documented state model.
- Permission checks cover cross-business access.
- Data consistency and failure handling are tested.
- No workflow is advertised as complete without end-to-end evidence.

## Phase 5 — Low-bandwidth and accessibility improvements

**Goal:** improve usability in constrained networks and diverse devices.

Work:
- Prefer concise list-first results and progressive detail loading.
- Optimize image sizes and responsive delivery.
- Measure actual page weight and performance under a documented profile.
- Audit keyboard navigation, contrast, labels, focus, and RTL layouts.
- Evaluate offline caching only after data licensing and synchronization strategy are clear.

Acceptance:
- Performance reports specify device, network profile, dataset, and revision.
- Accessibility issues have tracked remediation.
- Offline functionality is only claimed after explicit offline tests.

## Phase 6 — Future expansion research

Potential directions:
- Progressive Web App and offline map support.
- Native mobile clients.
- AI-assisted natural-language place discovery.
- Additional local commerce and service integrations.
- Merchant subscription and payment workflows.

These are exploratory directions, not commitments or current capabilities. Each requires product validation, architecture review, privacy/security assessment, cost analysis, and a separate implementation plan.

## 2. Candidate quality metrics

The following are proposed metrics, not measured project results:

| Area | Candidate metric | Measurement requirement |
|---|---|---|
| Search | Precision@k, Recall@k, MRR | Versioned labeled query set |
| Data quality | Duplicate review rate, conflict resolution time | Defined observation and review events |
| Geography | Boundary validation pass rate | Authoritative test geometries and point fixtures |
| Reliability | API availability and dependency readiness | Monitoring with clear service-level definitions |
| Performance | p50/p95 latency and page weight | Reproducible device/network profile |
| Accessibility | WCAG audit findings | Documented audit scope and test method |
| Freshness | Age of last verification by record class | Explicit freshness policy and timestamps |

Do not publish numerical targets or results without a measurement plan and evidence.

## 3. Reference policy

Use primary sources wherever possible. Every reference should identify the exact document, publisher, version/date, and access or license terms.

### Technical references

- [PostgreSQL Documentation](https://www.postgresql.org/docs/) — relational database behavior and SQL reference.
- [PostGIS Documentation](https://postgis.net/documentation/) — spatial data types, indexes, and spatial functions.
- [Prisma Documentation](https://www.prisma.io/docs) — schema, client, and migration behavior.
- [Next.js Documentation](https://nextjs.org/docs) — web framework behavior.
- [Hono Documentation](https://hono.dev/docs/) — API framework reference.
- [Leaflet Documentation](https://leafletjs.com/reference.html) — map rendering and interaction API.
- [pnpm Documentation](https://pnpm.io/motivation) — workspace and package manager behavior.
- [Turborepo Documentation](https://turbo.build/repo/docs) — monorepo task orchestration.

### Geographic data references

Potential publishers and source catalogs to investigate include:
- [UN OCHA](https://www.unocha.org/) and its humanitarian data products.
- [Humanitarian Data Exchange (HDX)](https://data.humdata.org/).
- [UN Geospatial](https://www.un.org/geospatial/).
- [OpenStreetMap](https://www.openstreetmap.org/) and the [ODbL license](https://www.openstreetmap.org/copyright).

These links are discovery starting points, not confirmation that a specific Yemen dataset has been selected, imported, validated, or approved for every intended use. Record the exact dataset and license before use.

### Standards and governance references

- [WGS 84 — EPSG:4326](https://epsg.org/crs_4326/WGS-84.html) — coordinate reference system reference.
- [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/) — application security verification guidance.
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) — implementation-oriented security guidance.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — web accessibility standard.

## 4. Citation and research integrity

A future academic paper or formal research publication should add:
- a defined research method;
- documented dataset selection and sampling;
- reproducible experiments;
- evaluation metrics and results;
- limitations and ethical considerations;
- peer-reviewed literature relevant to geographic information retrieval, volunteered geographic information, data provenance, Arabic information retrieval, and spatial data quality.

This dossier is not a substitute for those elements. Do not cite a source merely because it appears in this list; verify that it supports the specific statement being made.
