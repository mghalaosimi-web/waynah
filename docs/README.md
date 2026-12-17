# WAYNAH Documentation | فهرس توثيق وَيْنَه؟

Welcome to the engineering and research documentation for **WAYNAH / وَيْنَه؟**. This documentation is bilingual where practical and distinguishes verified repository facts, recorded operational evidence, product requirements, and future proposals.

مرحبًا بك في مركز توثيق مشروع **وَيْنَه؟**. يجمع هذا المركز وثائق المشروع البحثية والهندسية والتشغيلية، ويميّز بوضوح بين ما يثبته المستودع حاليًا، وما ورد في تقارير تشغيل سابقة، وما يزال متطلبًا أو تصورًا مستقبليًا.

## Start here

| Document | Purpose |
|---|---|
| [Project dossier](PROJECT_DOSSIER.md) | Fourteen-dimension project and research dossier |\n| [Master project plan](WAYNAH_MASTER_PROJECT_PLAN.md) | Ten delivery phases, M01–M12 milestones, 7 May 2027 handover, release gates and project-book scope |
| [Architecture and data](ARCHITECTURE_AND_DATA.md) | Monorepo, services, database entities, PostGIS, search |
| [Research and requirements](RESEARCH_AND_REQUIREMENTS.md) | Problem framing, stakeholders, scope, functional and quality requirements |
| [Operations and governance](OPERATIONS_AND_GOVERNANCE.md) | Environment setup, deployment caveats, security, release gates |
| [Roadmap and references](ROADMAP_AND_REFERENCES.md) | Phased roadmap, acceptance criteria, source and citation policy |
| [Architecture reference](../ARCHITECTURE.md) | Existing technical architecture specification |
| [Security policy](../SECURITY.md) | Existing vulnerability reporting and security guidance |

## Architecture audit and decision records

- [Evidence-led architecture audit](architecture/README.md) — current repository topology, runtime boundaries, findings, scaling guidance and audit limitations.
- [Architecture review checklist](architecture/architecture-review-checklist.md) — reusable boundary, security, data and release checks.
- [ADR-001: Modular monolith](architecture/adr/ADR-001-modular-monolith.md)
- [ADR-002: Authentication continuity](architecture/adr/ADR-002-authentication-continuity.md)
- [ADR-003: Directional package boundaries](architecture/adr/ADR-003-package-boundaries.md)
- [ADR-004: Maps source boundary](architecture/adr/ADR-004-maps-source-boundary.md)

## Visual library

- [Existing image assets](images/)
- [New vector diagrams](diagrams/), including the [master delivery timeline](diagrams/delivery-roadmap.svg)

The existing image library has been retained. Illustrations may represent architecture or product concepts; they must not be treated as evidence that an unverified feature is live.

## Documentation rules

1. **Evidence before claims:** describe only behavior supported by source code, configuration, tests, or dated operational records.
2. **Status labels:** distinguish implemented, configured, tested, deployed, operationally verified, planned, and unknown.
3. **No invented metrics:** do not invent user counts, place counts, coverage percentages, accuracy scores, uptime, or performance benchmarks.
4. **No fabricated citations:** cite authoritative geographic datasets, standards, and technical references only after checking the exact source, version, and usage terms.
5. **Privacy by design:** never commit production secrets, personal contact details, private location records, or sensitive business data.
6. **Bilingual consistency:** keep Arabic and English descriptions aligned; do not allow one language to promise more than the other.
7. **Change control:** documentation-only changes must not silently alter application code, database schema, migrations, infrastructure, or production configuration.

## Status vocabulary

- **Implemented:** the corresponding code or schema is present.
- **Configured:** a configuration exists; runtime behavior may still need verification.
- **Tested:** a named test or check passed in a specified revision and environment.
- **Deployed:** a hosting platform has deployed an artifact.
- **Operationally verified:** the live user journey and its dependencies passed a dated test.
- **Planned:** an approved product direction not yet delivered.
- **Unknown / unverified:** evidence is insufficient to make a reliable claim.

## Maintainer

**M.GH.AL — Mohammed Ghaleb Alaosimi**  
[GitHub](https://github.com/mghalaosimi-web) · [LinkedIn](https://www.linkedin.com/in/mohammed-alaosimi-038155443/) · [ORCID](https://orcid.org/0009-0000-6007-3170) · [Portfolio](https://mghalaosimi-web.vercel.app)

## Identity and search visibility

- [Project history and product vision](PROJECT_HISTORY_AND_PRODUCT_VISION.md) — consolidated project conversations, founder decisions, geographic strategy, product scope, and future roadmap.
- [Entity identity and Google search discovery](ENTITY_IDENTITY_AND_SEARCH_DISCOVERY.md) — professional identity links, Schema.org entity relationships, JSON-LD, SEO, and Search Console strategy.


## Visual identity graph

- [WAYNAH professional identity and Google search entity graph](diagrams/entity-identity-graph.svg) — proposed Person → M.GH.AL → WAYNAH → website/repository relationships and discovery signals.
