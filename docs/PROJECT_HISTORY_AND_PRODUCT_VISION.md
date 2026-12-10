# WAYNAH — Project History, Decisions & Product Vision
# تاريخ المشروع والقرارات والرؤية المستقبلية

**Project:** WAYNAH / وَيْنَه؟  
**Parent identity:** M.GH.AL  
**Project founder and lead engineer:** Mohammed Ghaleb Alaosimi  
**Primary repository:** https://github.com/mghalaosimi-web/waynah  
**Delivery target:** 7 May 2027

> This document consolidates decisions and product directions discussed across project-planning conversations. It is a decision-history summary, not a verbatim transcript of private chats. Implementation status is determined by the current repository, not by the fact that an idea was discussed.

## 1. The original idea

WAYNAH began as a Yemen-focused, unified geographic discovery and local-services platform under the M.GH.AL ecosystem. The name asks the everyday question **«وَيْنَه؟» — “Where is it?”**

The intended answer is more useful than a map pin. A person should be able to discover:
- What a place is and what it is called locally.
- Where it sits in its administrative and geographic context.
- What services, businesses, public facilities, and landmarks are associated with it.
- How to reach or contact the relevant provider when such details are available.
- Whether the information is sourced, current, reviewed, disputed, or still awaiting verification.

The core product contract is discovery and informed access: **Where is it? What is it? How do I reach it? How can I contact it?** Fulfillment, payment, delivery, and dispute resolution are separate product capabilities and must not be silently treated as part of the core discovery promise.

## 2. Founder-approved direction and project position

WAYNAH is the flagship geographic-discovery initiative within the M.GH.AL project ecosystem. It is intended to be presented as a major engineering and research project in the developer's public portfolio.

“Flagship” describes project priority and positioning within the M.GH.AL portfolio. It is not a claim of market leadership, national adoption, official government status, or search-engine ranking.

The project is designed to grow from a carefully governed regional pilot into a broader Yemen-wide platform. The first pilot is Hajjah Governorate. National expansion is conditional on reliable geographic data, operational capacity, and explicit coverage reporting.

## 3. Consolidated conversation history and decisions

The following timeline summarizes the major directions established during project discussions. Dates refer to the planning conversations and are included to preserve decision context.

### 29–30 September 2026 — Project definition and national ambition

The initial concept was defined as a unified Yemeni platform for discovering places, services, and their providers, distinct from the M.GH.AL ERP/business-systems line.

The first launch area was set as Hajjah, with later expansion to Yemen's governorates. The intended address model was described in much greater detail than a simple governorate/district list:

**Governorate → District → Uzlah / subdistrict → City or village → Neighborhood / local area → Street or road → Landmark / building → Place, business, service, or residential address.**

The envisioned geographic and local-information coverage included villages, markets, mosques, roads, shops, grocery stores, electronics shops, points of sale, hotels, and service providers. These are target data domains, not a statement that all such records are already loaded or verified.

The product was expected to support maps and WGS 84 coordinates, a usable Arabic interface, contact options such as phone and WhatsApp where provided, and operation under constrained 2G/3G connectivity.

### 1 October 2026 — Product identity and trust-centered design

The project was framed as a digital layer for discovering local places and understanding the reliability of their information.

The guiding product sequence was expressed as:

**Search → Discovery → Trust → Access**

The product should be Arabic-first and RTL-native, with English support and correct LTR behavior where appropriate. Trust should be visible rather than implied. Place, business, and branch must remain distinct entities.

A no-green visual direction was later established for the current WAYNAH interface system:
- White: #FFFFFF
- Primary navy/blue: #1E3A8A
- Accent orange: #D97706
- Light surface: #F8FAFC
- Main text: #172033
- Secondary text: #64748B
- Border: #E2E8F0

### 5 October 2026 — Yemen geographic baseline and source integrity

The project discussions established the need for a dense, updateable Yemen geographic dataset, not a short or superficial list.

A national administrative baseline of **333 districts** was requested, with P-codes and source references where available. Hajjah's pilot planning reference was **31 districts and 161 uzlah**. These numbers are research baselines to reconcile against dated authoritative sources before import or public completeness claims.

The project must preserve unresolved administrative conflicts—such as the discussed Yafa/Labaus naming or boundary discrepancy—as open data-quality issues rather than choosing a value without evidence.

The user explicitly required:
- No invented geographic records.
- No fabricated coordinates, roads, villages, businesses, or phone numbers.
- No silent duplication.
- Source links and provenance for each imported dataset.
- Confidence/verification states and a record of unresolved conflicts.
- A detailed, updateable dataset that can be corrected as better evidence becomes available.

### 7–8 October 2026 — Controlled scope and technical recovery lessons

The project scope was clarified around a discovery-first core. Ideas for marketplace, fulfillment, payment, delivery, and booking must remain separate roadmap decisions unless explicitly approved.

The architecture and data model should distinguish:
- Place ≠ Business ≠ Branch.
- Service ≠ Product.
- Inquiry ≠ Request ≠ Booking ≠ Order.
- Fulfillment ≠ Delivery.

Behavioral personalization must not be introduced without a defined privacy framework. Education-related discovery may link to institutions and external resources without assuming that WAYNAH hosts educational content itself.

The project also recorded an authentication integration incident involving Supabase OAuth/PKCE and an incorrect browser-exposed secret key configuration. The enduring security decision is that browser clients must never receive service-role or secret API keys. Public anonymous keys and server-side secrets must be separated, and authentication must be verified through a real interactive flow rather than inferred from a successful build.

### 25 November 2026 — Broader future platform vision

The broader long-term vision was revisited: WAYNAH should mature into a real, integrated product with a clear identity and practical local services—not remain only a static directory or a visual demonstration.

The discussed future capabilities included:
- Local digital marketplace.
- Service and product discovery.
- Requests and order-related workflows.
- Delivery and fulfillment.
- Booking and reservation journeys.
- Recommendations and analytics.
- Ratings and reviews.
- Community contributions and issue reports.
- Verified business profiles and branch management.
- Notifications, administration, moderation, and operational analytics.

The key implementation rule remains: **demo or simulated data must be visibly distinguished from real integrations and real transactions.** A mock checkout, sample delivery status, or prototype booking is not a live payment, dispatch, or reservation integration.

## 4. Product capability map: core, current evidence, and future direction

The table below separates the product vision from implementation claims. A domain model, route, or interface alone does not prove an end-to-end production workflow.

| Capability | Product role | Documentation status |
|---|---|---|
| Geographic place discovery | Core | Current repository includes place and geography models and discovery routes; production journey still requires revalidation |
| Arabic search and name variants | Core | Search package and API search logic exist; quality must be measured on a curated fixture set |
| Maps and spatial context | Core | PostGIS spatial fields and map-related code exist; live spatial journey requires validation |
| Place source and verification | Core | Observation, source, conflict, review, and verification concepts exist |
| Business profiles and branches | Core ecosystem | Business, team, branch-claim and verification code exists; full production workflow requires acceptance testing |
| Favorites and user requests | Supporting | Data/service concepts exist; end-to-end behavior requires current verification |
| Community contributions and reports | Supporting | API route and observation pipeline exist; moderation and abuse controls require acceptance |
| Ratings and reviews | Supporting | Schema/domain concepts exist; publication and moderation behavior require validation |
| Product/service catalog | Expansion | Product and service models/routes exist; commercial readiness and business-specific workflows require validation |
| Notifications | Supporting | Notification domain and dispatch code exist; provider delivery and production behavior require validation |
| Admin and analytics | Governance | Admin, audit, moderation, and analytics code exists; role boundaries and operational journeys require acceptance |
| Marketplace | Future / gated | Broader marketplace workflows require a separate approved product scope |
| Booking and reservations | Future / gated | Must define provider availability, confirmation, cancellation, and dispute responsibilities before launch |
| Delivery and fulfillment | Future / gated | Requires real provider/dispatch operations; interface simulation is not delivery service |
| Payment and refunds | Future / gated | Requires payment provider, reconciliation, refunds, legal/compliance, and security design |
| Recommendations and personalization | Research / gated | Must define explainability, data minimization, consent, and privacy controls before behavioral personalization |
| Offline operation | Product objective / staged | Low-bandwidth resilience is a priority; full offline synchronization must not be claimed until implemented and tested |

## 5. Geographic data strategy

### 5.1 Pilot and expansion

- Initial pilot: Hajjah Governorate.
- Planning baseline: 31 districts and 161 uzlah, subject to source reconciliation and date-stamped validation.
- National research baseline: 333 districts, with P-codes and provenance where available.
- Long-term direction: expansion across Yemen's 22 governorates, gated by source quality and actual coverage.

### 5.2 Target geographic hierarchy

The long-term domain hierarchy is:

**Country → Governorate → District → Uzlah / Subdistrict → City / Village → Neighborhood / Locality → Street / Road → Landmark / Building → Place / Business / Branch / Service.**

The current Prisma schema explicitly models Governorate → District → Place, with spatial data for district boundaries and place locations. The finer levels are a target domain model and data-research requirement; do not describe them as fully implemented or populated unless the schema, import pipeline, and accepted dataset demonstrate that.

### 5.3 Data-source and quality rules

Every dataset must record:
- Publisher or responsible source.
- Dataset name and version/date.
- Geographic coverage and administrative level.
- License, terms, and attribution requirements.
- Stable source identifiers/P-codes where available.
- Import timestamp and transformation history.
- Geometry reference system and validation outcome.
- Confidence, review state, and unresolved conflicts.

Community observations are useful evidence, but they are not automatically verified facts. Preserve source records and review history. Do not merge duplicate candidates automatically when identity is ambiguous.

## 6. Low-connectivity and inclusive access

The project has consistently prioritized usability in constrained Yemeni connectivity environments, including 2G/3G and unstable mobile networks.

Design and engineering objectives:
- List-first discovery, with maps as an enhancement rather than the only way to navigate.
- Small initial payloads and deliberate image loading.
- Useful content when map tiles or external services are unavailable.
- Responsive mobile layouts and accessible controls.
- Arabic-first RTL, with correct English LTR support.
- Clear offline/online state if offline capabilities are introduced.
- No promise of full offline operation until synchronization, conflict handling, and stale-data behavior are implemented and tested.

## 7. Business model and commercial expansion boundaries

The local-business ecosystem may eventually support business profiles, branches, products, services, availability, inquiries, bookings, marketplace listings, and delivery integrations.

Different business types must not be forced into one workflow. Wholesale, retail, groceries, construction supplies, phones/electronics, hospitality, and service providers can have different catalogs, operating rules, availability, and fulfillment requirements.

Any monetization, subscription, commission, advertising, or paid placement model requires a separate decision, transparent rules, and protection against misleading ranking or verification claims. No revenue model is asserted by this document.

## 8. Visual and experience direction

WAYNAH should look like a serious geographic-information product, not a generic social network or gaming interface.

Visual rules:
- Current palette: white, navy/blue, orange, slate, and restrained borders; no green.
- Arabic-first typography and RTL layout, with bilingual LTR support.
- Map and location motifs used with restraint and clear meaning.
- High-quality real project screenshots only when captured from a named revision/environment.
- Original SVG diagrams for architecture, geographic hierarchy, data trust, discovery journeys, and roadmap.
- Animated SVG or motion graphics may explain a workflow in the digital documentation; the printed project book must provide static, legible frames.
- Concept art, prototype screens, seeded data, and production screenshots must be labeled distinctly.

## 9. Professional and institutional attribution

WAYNAH is developed under the M.GH.AL identity by **Mohammed Ghaleb Alaosimi**. Public links are included to establish a consistent, verifiable professional identity and project provenance:

- Developer GitHub organization: https://github.com/mghalaosimi-web
- WAYNAH repository: https://github.com/mghalaosimi-web/waynah
- LinkedIn: https://www.linkedin.com/in/mohammed-alaosimi-038155443/
- ORCID: https://orcid.org/0009-0000-6007-3170
- Credly: https://www.credly.com/users/mohammed-ghaleb-al-aosimi
- Professional portfolio: https://mghalaosimi-web.vercel.app
- Public web application: https://waynah.vercel.app

These links support identity disambiguation and attribution. They do not imply endorsement by LinkedIn, ORCID, Credly, Google, a government authority, or a third-party institution.

## 10. Delivery and scope control

The agreed target handover is **7 May 2027**. The detailed program, M01–M12 milestones, acceptance gates, risks, and final handover package are defined in [WAYNAH Master Project Plan](WAYNAH_MASTER_PROJECT_PLAN.md) and tracked in [GitHub Issue #20](https://github.com/mghalaosimi-web/waynah/issues/20).

Future ideas do not automatically become committed features. They must pass an explicit scope decision, architecture review, data/privacy assessment, implementation, testing, and owner acceptance. Historical closed phases remain closed unless the owner approves a separately scoped reopening.

## 11. Non-negotiable integrity rules

1. Never fabricate places, coordinates, sources, reviews, users, businesses, or adoption metrics.
2. Never represent a demo or mock transaction as a live integration.
3. Never confuse a successful build with production readiness.
4. Never confuse a model or route with an accepted end-to-end feature.
5. Never expose secrets in browser code, repository files, screenshots, or logs.
6. Never claim all Yemen is covered while coverage is incomplete.
7. Preserve conflicting source evidence until a defensible resolution is approved.
8. Keep user location, business identity, place identity, and branch identity separate.
9. Treat behavioral personalization and sensitive location history as privacy-sensitive design areas.
10. Keep project history and status dated; append evidence rather than rewriting historical records.

## 12. References

- [Master project plan](WAYNAH_MASTER_PROJECT_PLAN.md)
- [Fourteen-dimension project dossier](PROJECT_DOSSIER.md)
- [Research and requirements](RESEARCH_AND_REQUIREMENTS.md)
- [Architecture and data](ARCHITECTURE_AND_DATA.md)
- [Operations and governance](OPERATIONS_AND_GOVERNANCE.md)
- [Roadmap and references](ROADMAP_AND_REFERENCES.md)
- [Entity identity, structured data, and search discovery](ENTITY_IDENTITY_AND_SEARCH_DISCOVERY.md)
- [Documentation index](README.md)
