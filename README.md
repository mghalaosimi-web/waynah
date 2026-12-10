<div align="center">

# وَيْنَه؟ | WAYNAH
### دليلك الموثوق، أينما كنت في اليمن.
**Your Trusted Guide, Wherever You Are in Yemen.**

<img src="docs/images/hero_visual.png" alt="WAYNAH project visual identity" width="100%" />

**A Yemen-focused geographic discovery, local-place directory, and data-trust platform.**

[Web application](https://waynah.vercel.app) · [API health endpoint](https://waynah-api.vercel.app/health) · [Architecture](ARCHITECTURE.md) · [Documentation hub](docs/README.md) · [Security policy](SECURITY.md)

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Hono](https://img.shields.io/badge/API-Hono-E36002)](https://hono.dev/)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-4169E1?logo=postgresql)](https://www.postgresql.org/)
[![PostGIS](https://img.shields.io/badge/Spatial-PostGIS-336791)](https://postgis.net/)
[![Prisma](https://img.shields.io/badge/ORM-Prisma-2D3748?logo=prisma)](https://www.prisma.io/)
[![pnpm](https://img.shields.io/badge/Workspace-pnpm-F69220?logo=pnpm)](https://pnpm.io/)
[![Turborepo](https://img.shields.io/badge/Monorepo-Turborepo-EF4444?logo=turborepo)](https://turbo.build/)

**Designed and engineered under the M.GH.AL identity**

[Official Portfolio](https://mghalaosimi-web.vercel.app) · [GitHub](https://github.com/mghalaosimi-web) · [LinkedIn](https://www.linkedin.com/in/mohammed-alaosimi-038155443/) · [ORCID](https://orcid.org/0009-0000-6007-3170) · [Credly](https://www.credly.com/users/mohammed-ghaleb-al-aosimi) · [Instagram](https://www.instagram.com/q_v94/) · [TikTok](https://www.tiktok.com/@m.gh.al.2006)

</div>

---

## About WAYNAH | عن وَيْنَه؟

WAYNAH is an engineering project focused on making local places and geographic information in Yemen easier to discover, understand, and verify. Its central question is simple: **“وَيْنَه؟ — Where is it?”**

The answer to that question often requires more than a coordinate. A useful local-place record needs geographic context, a recognizable name, a category, an address or landmark, location coordinates when available, and a clear indication of whether its information has been verified.

WAYNAH is being developed as a connected platform that combines:

- **Geographic discovery:** finding places through names, categories, and spatial context.
- **Administrative context:** organizing places within governorates and districts, with room for finer-grained local geography as authoritative data becomes available.
- **Data provenance and trust:** distinguishing unverified observations from reviewed place records and business verification states.
- **Local business identity:** connecting businesses, members, and branch-claim workflows to place records.
- **Operational governance:** providing moderation, conflict, duplicate-candidate, notification, and audit-oriented data structures.

WAYNAH is not presented as a complete or authoritative national gazetteer. Geographic coverage, source quality, and verification status must be evaluated record by record.

**بالعربية:** وَيْنَه؟ منصة هندسية لاستكشاف الأماكن والمعلومات الجغرافية المحلية في اليمن. لا تكتفي الفكرة بعرض نقطة على الخريطة؛ بل تسعى إلى ربط المكان بسياقه الإداري، ومعلوماته الوصفية، ومصدر بياناته، وحالة التحقق منه. ولا يُعد وجود سجل في النظام دليلًا تلقائيًا على صحة بياناته أو اكتمال التغطية الجغرافية.

## Why the project matters | المشكلة التي يعالجها

Local discovery can be difficult when addresses are informal, place names have multiple spellings, geographic records are scattered across sources, and users cannot distinguish current verified information from an unreviewed submission.

WAYNAH approaches these issues as a data and systems-engineering problem:

1. **Geographic ambiguity:** local directions may depend on a village, neighborhood, landmark, or administrative area rather than a standardized street address.
2. **Inconsistent naming:** Arabic spelling variants and local aliases can make exact-match search insufficient.
3. **Uneven source quality:** records can be incomplete, stale, duplicated, or contradictory.
4. **Trust and accountability:** users and operators need to understand whether a record is unverified, verified, claimed, reported, or closed.
5. **Low-connectivity realities:** the product direction prioritizes clear information and efficient discovery; offline behavior is a future direction unless explicitly implemented and tested.

## Product principles | مبادئ المنتج

- **Local context first:** place records should be understandable within their geographic and administrative context.
- **Trust is explicit:** verification status must not be hidden or implied.
- **No invented coverage:** missing boundaries, coordinates, or source references remain missing until verified.
- **Arabic-first usability with bilingual foundations:** support Arabic names and English equivalents where available.
- **Low-bandwidth awareness:** avoid assuming every user has stable high-speed connectivity.
- **Privacy and least privilege:** collect and expose only information needed for a defined product purpose.
- **Operational honesty:** deployment status, database health, test results, and public-launch readiness are separate facts.

## Geographic model | النموذج الجغرافي

The current Prisma schema models **Governorate → District → Place**, with optional PostGIS geometry for district boundaries and place locations. Finer geographic concepts such as *uzlah, neighborhood, village, street,* and *landmark* are valuable domain concepts, but their availability and authority depend on the actual dataset and implementation. They must not be described as populated or fully modeled merely because they appear in a product vision.

<img src="docs/images/geographic_hierarchy.png" alt="Existing geographic hierarchy illustration" width="100%" />

![WAYNAH geographic hierarchy diagram](docs/diagrams/geographic-context.svg)

Spatial data uses WGS 84 / SRID 4326 in the Prisma schema:
- District boundary: `geography(MultiPolygon, 4326)`
- Place geometry: `geography(Point, 4326)`
- GiST indexes are declared for the spatial columns.

See [Spatial data and integrity](docs/ARCHITECTURE_AND_DATA.md#spatial-data-and-integrity).

## How trust is represented | كيف نمثل الثقة؟

The repository defines separate status models for places, business verification, and branch claims. These are related but not interchangeable.

| Domain | States represented in the schema |
|---|---|
| Place verification | `UNVERIFIED`, `VERIFIED`, `CLAIMED`, `REPORTED`, `CLOSED` |
| Business verification | `UNVERIFIED`, `PENDING`, `VERIFIED`, `REJECTED` |
| Branch claim | `PENDING_REVIEW`, `PENDING_DISPUTE`, `APPROVED`, `REJECTED`, `CANCELLED` |
| Duplicate candidate | `PENDING`, `MERGED`, `IGNORED` |

A place marked `VERIFIED` is a record whose information has passed the project's review process; it is not a guarantee that every attribute will remain current forever. A business verification and a branch claim have their own review lifecycle.

![Existing trust model](docs/images/trust_model.png)

![WAYNAH trust lifecycle](docs/diagrams/trust-lifecycle.svg)

## Platform architecture | المعمارية التقنية

The repository is a pnpm/Turborepo monorepo. Its documented application and shared-code areas include:

- `apps/web`: Next.js web application.
- `apps/api`: Hono API application.
- `packages/database`: Prisma schema, migrations, and database utilities.
- `packages/search`: Arabic text normalization and search/ranking logic.
- `packages/shared`: shared types, schemas, and permission-related definitions.
- `packages/ui`: shared UI primitives.
- `packages/config`: shared configuration.
- `packages/maps`: map-related source utilities; the architecture reference notes this is a source directory rather than an independent workspace package.

![Existing monorepo architecture](docs/images/monorepo_architecture.png)

![WAYNAH architecture overview](docs/diagrams/platform-architecture.svg)

For the detailed component boundaries and data model, read [Architecture and data reference](docs/ARCHITECTURE_AND_DATA.md).

## Search and discovery | البحث والاستكشاف

The architecture reference describes Arabic normalization and a hybrid search direction combining text similarity with spatial context when coordinates are available. Normalization includes common Arabic orthographic variants, such as Alef forms and Alef Maksura. PostgreSQL's `pg_trgm` and PostGIS functions are part of the documented database design.

Search quality depends on the completeness and quality of the underlying records. Search ranking is not proof of geographic accuracy; verification status and source provenance remain separate signals.

![Existing search flow](docs/images/search_flow.png)

![Animated discovery concept](docs/diagrams/discovery-flow.svg)

## Main domain areas | المجالات الرئيسية

The current schema and architecture documentation describe these domain areas:

- **Places and categories:** searchable local-place records, category hierarchy, and optional location data.
- **Administrative geography:** governorates, districts, and spatial district boundaries.
- **Observations and sources:** source records and observations that can be reviewed before becoming trusted place information.
- **Data quality:** conflict records and duplicate candidates for moderation.
- **Accounts and sessions:** users, sessions, and account-token records.
- **Businesses:** business profiles, memberships, invitations, and verification records.
- **Branch claims:** requests to associate a business with a place record.
- **Catalog and service workflows:** products, service items, inquiries, RFQs, quotes, bookings, orders, and related records present in the schema.
- **Trust and operations:** reviews, notifications, and audit logs.

The existence of a model or route does not establish that every end-to-end workflow is complete or production-ready. See the operational caveats below.

## Visual documentation | الرسومات والمواد البصرية

Existing repository assets are retained. The documentation uses them as project references and adds original vector diagrams for architecture, geographic context, trust lifecycle, and discovery flow.

- [Browse existing project images](docs/images/)
- [Browse new SVG diagrams](docs/diagrams/)
- [Documentation index](docs/README.md)

Screenshots and illustrations must be interpreted according to their provenance. A concept illustration is not a live application screenshot, and a design reference is not proof that the corresponding feature is implemented.

## Technology stack | التقنيات

The versions below are taken from the repository's architecture reference and manifests; verify them against the current lockfile before treating them as a release bill of materials.

| Layer | Technology | Role |
|---|---|---|
| Monorepo orchestration | Turborepo, pnpm workspaces | Workspace tasks and package management |
| Web | Next.js App Router, React, Tailwind CSS | Web application and UI |
| API | Hono, TypeScript | HTTP API and server-side domain routes |
| Data access | Prisma ORM | Typed database access and schema management |
| Database | PostgreSQL | Relational persistence |
| Spatial database | PostGIS | Geographic points, boundaries, and spatial operations |
| Search support | PostgreSQL `pg_trgm` | Trigram similarity support documented by the architecture |
| Map rendering | Leaflet | Interactive map presentation |

## Master plan and delivery target | الخطة الرئيسية وموعد التسليم

**Target handover: 7 May 2027.** The earlier engineering phases 0–12 are recorded as closed in the historical master status; the project is now in post-build operationalization, production recovery, real-data validation, field acceptance, and release handover. This is not a claim of current production readiness. The production database incident remains tracked in [Issue #5](https://github.com/mghalaosimi-web/waynah/issues/5).

Read the [WAYNAH Master Project Plan](docs/WAYNAH_MASTER_PROJECT_PLAN.md) for the ten program phases, M01–M12 milestones, release gates, data governance, handover contents, and A4 project-book scope. Track delivery through [Master Issue #20](https://github.com/mghalaosimi-web/waynah/issues/20).

![WAYNAH delivery roadmap to 7 May 2027](docs/diagrams/delivery-roadmap.svg)

## Current operational status | حالة التشغيل

**Important: the last operational evidence recorded in the repository's architecture and issue tracker is dated 4 November 2026, with the production database incident tracked in [Issue #5](https://github.com/mghalaosimi-web/waynah/issues/5). This is a historical repository snapshot, not a live health assertion for today.**

That incident records an API health response with HTTP 200 while Prisma reported the database as disconnected because the effective datasource URL did not pass PostgreSQL URL validation. The issue describes database-dependent API operations as potentially failing and the public-launch gate as blocked pending owner-side environment correction and safe read-only verification.

Accordingly:

- A hosting provider reporting a deployment as `READY` does not prove database connectivity.
- A successful build or test suite does not prove production readiness.
- The production database's current state must be rechecked before release decisions.
- No credentials or connection strings belong in this repository or its documentation.
- Do not claim public-launch readiness until the database, spatial reads, search, and critical user journeys pass live verification.

See [Operations and release gates](docs/OPERATIONS_AND_GOVERNANCE.md).

## Local development | التشغيل المحلي

The root manifest exposes these workspace scripts:

```bash
pnpm install
pnpm db:up
pnpm db:generate
pnpm db:migrate
pnpm dev
```

Use the repository's `.env.example` as a starting template and configure local values privately. Do not reuse example secrets in production. Confirm the required environment variables and service-specific instructions in the relevant app and package manifests before running production or migration commands.

To stop the local database container started through the root script:

```bash
pnpm db:down
```

The commands above are repository scripts, not a guarantee that every developer machine is configured identically. Review [Operations and release gates](docs/OPERATIONS_AND_GOVERNANCE.md) before deploying.

## Research and engineering dossier | الملف البحثي والهندسي

This repository's documentation is organized around fourteen review dimensions:

1. Project identity and context
2. Executive summary
3. Problem statement and background
4. Objectives, users, and scope
5. Functional and non-functional requirements
6. System architecture
7. Technology decisions
8. Data and spatial model
9. Domain workflows and trust lifecycle
10. Security, privacy, and governance
11. Installation and deployment
12. Verification, testing, and known limitations
13. Roadmap and release gates
14. References, authorship, and contribution policy

Start with the [documentation index](docs/README.md), then read the [project dossier](docs/PROJECT_DOSSIER.md).

## WAYNAH as the M.GH.AL flagship project | المشروع الرئيسي في منظومة M.GH.AL

WAYNAH is positioned as a flagship project in the M.GH.AL engineering portfolio: a Yemen-focused geographic discovery and trusted local-information platform, beginning with a Hajjah pilot and designed for evidence-led expansion across Yemen.

Its core promise is to help people answer four practical questions: **Where is it? What is it? How do I reach it? How can I contact it?** The product journey is **Search → Discovery → Trust → Access**.

The wider product vision includes a verified geographic directory, Arabic search, map and spatial discovery, place and business profiles, branch claims, community reports, moderation, favorites, reviews, notifications, and administrative governance. Marketplace, bookings, delivery, payments, and behavioral recommendations remain separately gated future capabilities; they must not be presented as live services unless the relevant integrations and acceptance tests prove that they are operational.

### The ideas and decisions behind WAYNAH

The project direction has been consolidated from the planning conversations into a maintained decision-history document. It preserves the original Yemen-wide ambition, Hajjah-first pilot, detailed geographic hierarchy, 333-district research baseline, Hajjah planning reference of 31 districts and 161 uzlah, source and anti-duplication rules, low-bandwidth 2G/3G priorities, Arabic-first RTL experience, business verification, and the broader future-service vision.

- [Project history, founder decisions and product vision](docs/PROJECT_HISTORY_AND_PRODUCT_VISION.md)
- [Fourteen-dimension research and engineering dossier](docs/PROJECT_DOSSIER.md)
- [Master delivery plan to 7 May 2027](docs/WAYNAH_MASTER_PROJECT_PLAN.md)

These are consolidated decisions and plans, not a claim that every discussed capability is already implemented. The current database schema explicitly models Governorate → District → Place; finer levels such as uzlah, village, neighborhood, and street remain subject to schema, source, and dataset validation.

### Professional identity and project provenance

WAYNAH is developed under the M.GH.AL engineering identity by **Mohammed Ghaleb Alaosimi**. The official repository, portfolio, and professional identifiers are connected through the project documentation:

- [GitHub organization](https://github.com/mghalaosimi-web)
- [LinkedIn professional profile](https://www.linkedin.com/in/mohammed-alaosimi-038155443/)
- [ORCID researcher identifier](https://orcid.org/0009-0000-6007-3170)
- [Credly credentials profile](https://www.credly.com/users/mohammed-ghaleb-al-aosimi)
- [M.GH.AL portfolio](https://mghalaosimi-web.vercel.app)
- [WAYNAH official website](https://waynah.vercel.app)

### Google entity identity and search discovery

The project includes a dedicated strategy for connecting the public identity of the developer, M.GH.AL, WAYNAH, the official website, and the source repository through consistent canonical information and Schema.org JSON-LD relationships.

![WAYNAH professional identity and search entity graph](docs/diagrams/entity-identity-graph.svg) This is an entity-clarity and SEO strategy—not a claim that Google has created a Knowledge Panel or that any first-place ranking is guaranteed.

Read [Entity identity, structured data and Google search discovery](docs/ENTITY_IDENTITY_AND_SEARCH_DISCOVERY.md) for the Person → M.GH.AL → WAYNAH → official website relationship, JSON-LD example, Search Console, sitemap, metadata, and indexing acceptance checklist.

## M.GH.AL Technology Ecosystem | منظومة M.GH.AL التقنية

**WAYNAH / وَيْنَه؟** is an independent product within the **M.GH.AL Technology Ecosystem**. WAYNAH retains its own product name and visual identity while its engineering authorship and public developer identity are attributed to **Mohammed Ghaleb Alaosimi (M.GH.AL)**.

**Part of the M.GH.AL Technology Ecosystem**  
Developed and maintained by **Mohammed Ghaleb Alaosimi**.

Official developer hub: [M.GH.AL Portfolio](https://mghalaosimi-web.vercel.app) · [GitHub](https://github.com/mghalaosimi-web)

Professional and public profiles: [LinkedIn](https://www.linkedin.com/in/mohammed-alaosimi-038155443/) · [ORCID](https://orcid.org/0009-0000-6007-3170) · [Credly](https://www.credly.com/users/mohammed-ghaleb-al-aosimi) · [Instagram](https://www.instagram.com/q_v94/) · [TikTok](https://www.tiktok.com/@m.gh.al.2006)

---

## Project ownership and attribution | الملكية والتعريف

**Project:** WAYNAH / وَيْنَه؟  
**Engineering identity:** M.GH.AL  
**Developer:** Mohammed Ghaleb Alaosimi  
**Role description:** Full-Stack Developer · Software Engineer · IT Student

- GitHub: [mghalaosimi-web](https://github.com/mghalaosimi-web)
- LinkedIn: [Mohammed Alaosimi](https://www.linkedin.com/in/mohammed-alaosimi-038155443/)
- ORCID: [0009-0000-6007-3170](https://orcid.org/0009-0000-6007-3170)
- Portfolio: [mghalaosimi-web.vercel.app](https://mghalaosimi-web.vercel.app)

These links identify the developer and related public profiles; they do not imply institutional endorsement, third-party certification, or independent validation of the project.

## Contributing and licensing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md) before proposing changes or reporting vulnerabilities. The repository currently does not declare a license in its GitHub metadata. **No open-source license is asserted by this README.** Do not assume that public visibility grants permission to reuse the code or assets.

---

<div align="center">

**WAYNAH / وَيْنَه؟ — دليلك الموثوق أينما كنت في اليمن.**

**Part of the M.GH.AL Technology Ecosystem**  
Developed and maintained by **Mohammed Ghaleb Alaosimi**

</div>
