# WAYNAH Master Project Plan & Delivery Charter
# الخطة الرئيسية لمشروع وَيْنَه؟ وميثاق التسليم

> **Project:** WAYNAH / وَيْنَه؟  
> **Owner / Engineering identity:** M.GH.AL — Mohammed Ghaleb Alaosimi  
> **Delivery target:** **7 May 2027**  
> **Planning baseline:** 10 December 2026  
> **Geographic pilot:** Hajjah Governorate, Yemen  
> **Plan status:** Active — post-build operationalization and release-readiness  
> **Document type:** Master plan; status claims require dated evidence.

![WAYNAH master delivery timeline](diagrams/delivery-roadmap.svg)

---

## 1. Executive commitment | الالتزام التنفيذي

WAYNAH is being advanced from a substantial, previously built software foundation into a dependable, evidence-backed product that can be reviewed, field-validated, and handed over by **7 May 2027**.

The target date is a delivery commitment for the planned project handover, not a claim that production is already healthy or that every nationwide dataset is complete. The final release decision remains conditional on passing the technical, data, security, operational, and user-acceptance gates in this document.

**Product promise:** “Your Trusted Guide, Wherever You Are in Yemen.”  
**الوعد بالعربية:** «دليلك الموثوق أينما كنت في اليمن.»

The first geographic pilot is Hajjah. Expansion beyond the pilot must be based on verified source data, explicit coverage boundaries, and repeatable import and review processes. The platform must never imply national coverage where evidence does not support it.

## 2. Where the project stands | أين وصلنا؟

### 2.1 Completed historical engineering program

The existing project records describe the following as completed or formally locked:

- Eight domain-logic studies, LOGIC-001 through LOGIC-008, recorded as locked on 1 October 2026.
- The 13 engineering phases, Phase 0 through Phase 12, have a later master status summary recording them as closed on 7 October 2026.
- A historical verification snapshot recorded 596/596 tests, 0 TypeScript errors, 6/6 workspace builds, 27/27 web pages, and 17/17 migration directories.

These are **historical, revision-specific records**. They are retained as project history and must not be repeated as current CI results, current production health, or proof that every feature works end to end today. Before a release, the relevant checks must be rerun on the exact release candidate and their outputs recorded.

### 2.2 Current official position

**Current stage: Post-build operationalization → production recovery → real-data validation → field acceptance → release and handover.**

The primary production blocker remains the open [Issue #5 — production database connectivity and Prisma datasource URL validation](https://github.com/mghalaosimi-web/waynah/issues/5). Its recorded evidence showed that the API process returned HTTP 200 while the database was disconnected. The issue was still open in the repository snapshot reviewed on 10 December 2026.

Consequences:
- A successful deployment is not a successful release.
- HTTP 200 alone is not proof of readiness.
- Production database connectivity and a safe database-backed read must be re-proven.
- The production migration state must be verified through an approved, read-only procedure before any migration action.
- No secrets may be pasted into chat, issues, commits, or logs.
- No destructive database operation is authorized by this plan.

### 2.3 Status labels used in this plan

| Label | Meaning |
|---|---|
| DONE — historical | Previously reported complete; must be revalidated where release-critical |
| OPEN — blocker | A known unresolved item that prevents the relevant acceptance gate |
| IN PROGRESS | Work currently being executed with evidence |
| PLANNED | Scheduled work not yet demonstrated |
| VERIFIED | Passed against a named revision, environment, and date |
| ACCEPTED | Owner-approved acceptance after evidence review |

## 3. Program structure | الهيكل العام

The master program has ten delivery phases. The earlier Phase 0–12 engineering program is preserved as a completed historical build sequence; it is not silently restarted or renumbered.

| Program phase | Workstream | Intended outcome | Current planning state |
|---|---|---|---|
| P1 | Foundation and production recovery | Healthy, observable web/API/database baseline | OPEN — Issue #5 |
| P2 | Core geographic discovery | Reliable place, category, district, and search journeys | Revalidation required |
| P3 | Business and provider ecosystem | Business identity, memberships, branch claims, services | Revalidation required |
| P4 | Verification and trust | Traceable review, moderation, conflict, and duplicate workflows | Revalidation required |
| P5 | Maps and location | Correct spatial resolution, boundaries, and location UX | Revalidation required |
| P6 | Administration and governance | Safe administration, RBAC, audit, and operational controls | Revalidation required |
| P7 | Performance and reliability | Measured performance, failure handling, backup and recovery | Planned |
| P8 | Hajjah pilot expansion | Verified pilot data and field feedback across agreed coverage | Planned |
| P9 | Additional governorates | Controlled expansion with repeatable data governance | Conditional / after pilot |
| P10 | Nationwide readiness | Scalable governance and transparent coverage reporting | Long-term; not a promise of complete coverage by handover |

P8–P10 are governed by evidence and capacity. The 7 May 2027 handover does not automatically mean that every governorate has been populated or independently verified.

## 4. Delivery schedule and milestones | الجدول الزمني

The dates below are target checkpoints leading to the final handover. If a prerequisite fails, the affected milestone remains OPEN; its status must not be cosmetically changed to complete.

| Milestone | Target date | Deliverable | Acceptance evidence |
|---|---:|---|---|
| M01 — Plan and evidence baseline | 17 Dec 2026 | Approved master plan, issue register, release evidence template | Links to current branch, issues, owners, dated evidence |
| M02 — Production recovery | 31 Dec 2026 | Database connectivity and readiness restored | Health/readiness distinguishes liveness from readiness; safe DB read passes; Issue #5 resolved with evidence |
| M03 — Data-source governance | 15 Jan 2027 | Source register, license and provenance policy | Exact publisher, dataset version/date, scope, license, attribution and import lineage |
| M04 — Geographic data pipeline | 31 Jan 2027 | Reproducible import and validation procedure for approved pilot data | Geometry/SRID/validity checks, stable identifiers, duplicate review and import report |
| M05 — Search and discovery acceptance | 15 Feb 2027 | Arabic search and core discovery release gate | Versioned query fixtures, negative/ambiguous cases, bounded results, browser/API evidence |
| M06 — Trust and moderation acceptance | 28 Feb 2027 | Review, verification, conflict and duplicate workflow gate | State-transition tests, authorization negatives, audit evidence and sanitized logs |
| M07 — Business and user journeys | 15 Mar 2027 | Business/branch/provider workflows and critical journeys | Journeys A–J coverage matrix; supported journeys pass in the target environment |
| M08 — Maps and spatial acceptance | 31 Mar 2027 | Spatial discovery and geographic context gate | PostGIS read tests, known fixtures, boundary edge cases, coordinate-order validation |
| M09 — UX, Arabic and low-bandwidth review | 10 Apr 2027 | Responsive and accessible user experience review | RTL/LTR checks, narrow mobile viewport checks, list-first fallback, image/performance budget |
| M10 — Security and operational resilience | 20 Apr 2027 | Security review, monitoring, backup and recovery evidence | AuthZ tests, secret/log review, rate-limit review, backup restore exercise, incident runbook |
| M11 — Field validation and release candidate | 30 Apr 2027 | Pilot field report and frozen release candidate | Dated field observations, issue triage, regression suite, release notes, known-limitations list |
| M12 — Final delivery and handover | **7 May 2027** | Accepted WAYNAH release package and project book | Owner acceptance, tagged revision, deployment evidence, documentation, operations handover |

## 5. Final delivery package | حزمة التسليم النهائي

The handover is expected to contain:

1. **Release identity:** exact Git commit, release tag, build artifact identifiers, and environment/revision mapping.
2. **Web and API:** deployment records, domain/HTTPS checks, endpoint inventory, health/readiness behavior, and rollback instructions.
3. **Database:** approved PostgreSQL/PostGIS architecture, schema and migration inventory, verified applied-migration state, backup and restore procedure. No credentials in the package.
4. **Geographic data:** source register, licenses, import lineage, validation reports, known coverage gaps, and data freshness policy.
5. **Product acceptance:** critical user journey matrix, supported/unsupported workflow list, mobile/RTL review, and field-validation report.
6. **Security and privacy:** access-control review, secret-handling checklist, audit/log policy, location privacy rules, incident response and vulnerability reporting.
7. **Operations:** monitoring signals, service ownership, backup schedule, recovery steps, deployment and rollback runbooks.
8. **Research and engineering documentation:** bilingual project dossier, architecture and data model, API reference, ADR register, diagrams, visual library, roadmap, and source references.
9. **Visual project book:** a polished A4, print-ready, self-contained HTML book with a cover, contents, diagrams, verified screenshots/illustrations, project history, architecture, research, delivery plan, and final acceptance record. The book must label conceptual mockups separately from real product screenshots.
10. **Owner handover:** known risks, open issues, deferred work, maintenance guidance, and explicit acceptance status.

## 6. Required evidence gates | بوابات القبول

### Gate A — Production service
- Web and API serve the intended release revision.
- API liveness and readiness are distinct.
- Database connectivity is confirmed using an owner-controlled secret source.
- A safe database-backed read succeeds.
- PostGIS extension and representative read-only spatial query succeed.
- No secret values appear in logs, screenshots, issues, or documentation.

### Gate B — Data integrity
- Each imported source has publisher, dataset title, version/date, scope, license, attribution, and import timestamp.
- Coordinate reference system and geometry validity are checked.
- Duplicate and conflict candidates remain reviewable.
- Unverified records are visibly distinguished.
- Missing data is not fabricated and coverage is not overstated.

### Gate C — Product journeys
- Discovery and search are tested with Arabic spelling variants and ambiguous queries.
- Place and business verification states are shown accurately.
- Authentication, ownership, and admin permissions are tested at server boundaries.
- Critical user journeys are tested end to end.
- Unsupported or incomplete workflows are explicitly disclosed.

### Gate D — Security, resilience and usability
- Authentication and authorization tests pass.
- Input validation, rate limiting, CORS, cookie, and audit behavior are reviewed.
- Logs are sanitized.
- Backup restoration is demonstrated, not merely configured.
- RTL/LTR, keyboard accessibility, mobile layout, and list-first alternatives are checked.
- Low-bandwidth performance is measured on a stated environment; no unmeasured speed claim is allowed.

### Gate E — Final release
- Release candidate is frozen and tagged.
- Build, typecheck, test, and security checks are rerun on that exact revision.
- Known limitations and open issues are published.
- Deployment and rollback are documented.
- Project owner reviews the evidence and explicitly accepts the handover.

## 7. Geographic data strategy | استراتيجية البيانات الجغرافية

The current schema's explicit administrative relation is Governorate → District → Place, with optional spatial boundary/location fields. More granular concepts such as uzlah, neighborhood, village, road, and landmark must be added to the implementation only when a defensible data model and authoritative or clearly attributed source are available.

The initial pilot is Hajjah Governorate. The known planning reference of 31 districts and 161 uzlah is a target for data research and validation, not a statement that the repository currently contains all records or that all boundaries have been validated.

Data governance rules:
- Prefer authoritative or appropriately licensed sources.
- Record source lineage and licensing before import.
- Do not scrape or republish data in violation of terms.
- Preserve original names and aliases; normalize only for search.
- Use WGS 84 / EPSG:4326 consistently where required by the schema.
- Validate polygons, points, topology, and administrative relationships.
- Keep field observations separate from verified facts until reviewed.
- Publish coverage maps with explicit completeness and verification labels.

## 8. Research, quality and academic integrity

The research dossier is an engineering/product dossier, not a peer-reviewed paper. Any future academic paper must define its research question, method, sampling, datasets, evaluation metrics, ethics, limitations, and verified scholarly references. Do not invent accuracy, user adoption, coverage, or performance numbers.

Candidate measures to establish during the program include:
- Search success and zero-result rates on a documented query set.
- Precision/recall or ranking measures only when relevance judgments are defined.
- Duplicate review yield and resolution time.
- Verification queue age and correction rate.
- Spatial assignment correctness on controlled ground-truth fixtures.
- API latency and error rate under a documented test environment.
- Mobile payload size and measured low-bandwidth performance.
- Backup recovery point and recovery time demonstrated in a restore exercise.

No target value should be published until the baseline and measurement method are agreed.

## 9. Governance and change control

- This plan authorizes documentation and planning work only; it does not authorize production changes, database writes, migrations, secret edits, deployment changes, or merges to the default branch.
- Production operations require explicit owner approval and a reviewed runbook.
- Database inspection must be read-only unless a separately approved change is in place.
- Every status update must include date, revision, environment, evidence link, and reviewer.
- No destructive operation is allowed as a shortcut to recovery.
- No release is declared complete based solely on a green build or hosting status.
- The project owner retains final acceptance and release authority.

## 10. Current blockers and decision register

| ID | Item | State at planning baseline | Next action |
|---|---|---|---|
| WYN-BLK-001 | Production database URL validation / connectivity (Issue #5) | OPEN; P0 | Owner verifies secret values in Vercel; safe redeploy and read-only validation |
| WYN-BLK-002 | Applied production migration state | UNVERIFIED | Confirm only after database connectivity is restored |
| WYN-BLK-003 | Current live web/API journey health | UNVERIFIED | Run dated production smoke tests |
| WYN-DATA-001 | Approved Yemen/Hajjah source catalog and licenses | IN PROGRESS / evidence required | Complete source register before imports |
| WYN-DATA-002 | Completeness and accuracy of pilot administrative data | UNVERIFIED | Generate reproducible coverage and geometry report |
| WYN-QA-001 | Current CI results on release candidate | NOT RUN in this plan revision | Re-run exact checks before release |
| WYN-OPS-001 | Backup restore and recovery exercise | PLANNED | Document and perform approved restore exercise |
| WYN-UX-001 | Final low-bandwidth and field usability evidence | PLANNED | Measure on stated devices/network conditions |

## 11. Project book structure | هيكل الكتاب النهائي

The A4 HTML project book is planned as a single print-ready artifact with these major sections:

1. Cover and project identity.
2. Executive summary and delivery commitment.
3. Project origin, problem statement and Yemen context.
4. Research method, assumptions, evidence boundaries and limitations.
5. Stakeholders, personas and journeys A–J.
6. Product scope, capabilities and exclusions.
7. System architecture and service boundaries.
8. Data model, geography and PostGIS.
9. Search, Arabic normalization and discovery.
10. Verification, trust, moderation and audit.
11. Security, privacy and governance.
12. UX, visual identity, responsive and low-bandwidth principles.
13. API and integration reference.
14. Geographic data sources and provenance.
15. Testing, quality and operational evidence.
16. Roadmap, milestones and delivery schedule.
17. Risk register and unresolved decisions.
18. Deployment, backup, recovery and support runbooks.
19. Release notes, acceptance checklist and handover record.
20. References, glossary and appendices.

All imagery must be traceable: existing repository assets are preserved; new diagrams are authored as SVG where appropriate; screenshots must come from a real, identified application revision; conceptual illustrations must be labeled as concepts. Motion graphics may be included in the digital edition, while the print stylesheet must render a static, legible frame.

## 12. Weekly governance cadence

- Update the milestone board once per week.
- Review open P0/P1 issues before feature work.
- Record decisions in the ADR/decision register.
- Reconcile documentation with source code and test evidence.
- Recalculate schedule impact when a critical gate slips.
- Publish a short weekly status: completed evidence, open blockers, next milestone, and owner action required.

## 13. Final acceptance statement

The target handover date is **7 May 2027**. Delivery means that the agreed release candidate, evidence package, documentation, operational runbooks, and project book are complete and reviewed. It does not mean every planned nationwide expansion item is complete.

The final state must be reported using one of these explicit outcomes:
- **ACCEPTED — RELEASE READY:** all mandatory gates passed and owner acceptance recorded.
- **ACCEPTED WITH LIMITATIONS:** safe release with clearly documented, non-blocking limitations and owner approval.
- **NOT ACCEPTED — BLOCKED:** one or more mandatory gates remain open.

No one may mark WAYNAH accepted by changing a status label without the underlying evidence.

---

## 14. Maintainer and project references

**Project:** WAYNAH / وَيْنَه؟  
**Engineering identity:** M.GH.AL  
**Developer:** Mohammed Ghaleb Alaosimi

- GitHub: https://github.com/mghalaosimi-web
- Repository: https://github.com/mghalaosimi-web/waynah
- Web application: https://waynah.vercel.app
- API health endpoint: https://waynah-api.vercel.app/health
- LinkedIn: https://www.linkedin.com/in/mohammed-alaosimi-038155443/
- ORCID: https://orcid.org/0009-0000-6007-3170
- Portfolio: https://mghalaosimi-web.vercel.app

**Document maintenance:** Update this charter only with dated evidence. Preserve prior decisions and historical reports; append new findings rather than rewriting history.
