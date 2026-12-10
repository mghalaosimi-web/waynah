# Research Context and Requirements | الخلفية البحثية والمتطلبات

## 1. Research framing

WAYNAH investigates a practical systems problem: how can a digital service organize and expose local-place information in a setting where addresses may be informal, administrative geography can be unevenly digitized, place names have Arabic spelling variants, and records may have different levels of reliability?

This is a product-engineering research framing, not a claim that a completed scientific study has proven a particular outcome. The project should collect evidence through documented data sources, user research, test fixtures, and measured operational behavior.

### Core question

How can a location-discovery platform combine administrative context, place descriptions, spatial relationships, provenance, and explicit verification states to help users find local places while making uncertainty visible?

### Supporting questions

1. Which geographic identifiers and boundaries can be sourced from authoritative or otherwise documented datasets?
2. How should the system represent incomplete or conflicting place information?
3. Which Arabic normalization rules improve search recall without merging distinct names incorrectly?
4. How should spatial proximity interact with textual similarity and verification state?
5. What minimum information should a user see before relying on a place record?
6. How can the service remain usable under constrained connectivity?

## 2. Problem decomposition

| Problem | Failure mode | System response to evaluate |
|---|---|---|
| Informal addressing | A coordinate alone is not a useful direction | Administrative and landmark context |
| Name variation | Exact string matching misses valid records | Arabic normalization and aliases |
| Data fragmentation | Multiple sources disagree | Source records, observations, conflict review |
| Duplicate records | Same place appears more than once | Duplicate candidate detection and moderation |
| Stale information | A business moves or closes | Verification lifecycle and reporting |
| Unclear ownership | Business cannot safely manage a listing | Business identity and branch-claim review |
| Weak accountability | Moderation decisions cannot be reconstructed | Audit trail and reviewer metadata |
| Poor connectivity | Map-first experience is expensive or slow | List-first and compact discovery design |

## 3. Stakeholder needs

### Public users
- Search using Arabic names and common spelling variants.
- Understand where a result sits geographically.
- See whether a record is unverified or reviewed.
- Access useful details without being forced to interact with a map.

### Business representatives
- Create or manage a business identity through controlled access.
- Request association with an existing place record.
- Understand claim status and review outcomes.
- Avoid unauthorized changes to a listing.

### Reviewers and administrators
- Inspect source observations and conflicting values.
- Resolve or reject claims with a recorded reason.
- Identify possible duplicates without automatically merging uncertain records.
- Review actions through an audit trail.

### Platform maintainers
- Track database and service health independently.
- Reproduce test results.
- Apply schema changes through controlled migrations.
- Keep production credentials out of source control.

## 4. Functional requirements

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| FR-01 | Search place records by supported text query | P0 | API and UI integration test |
| FR-02 | Return category and administrative context with a place | P0 | Contract test |
| FR-03 | Expose place verification state | P0 | API/UI status test |
| FR-04 | Resolve coordinates against district boundary when available | P0 | PostGIS integration test |
| FR-05 | Retain source observations separately from curated place fields | P1 | Persistence test |
| FR-06 | Record conflicting observations for review | P1 | Conflict lifecycle test |
| FR-07 | Represent potential duplicates for moderator review | P1 | Candidate workflow test |
| FR-08 | Enforce business membership roles | P1 | Positive and negative authorization tests |
| FR-09 | Review branch claims through explicit states | P1 | State transition test |
| FR-10 | Record sensitive administrative events | P1 | Audit and sanitization test |
| FR-11 | Normalize Arabic query text | P1 | Unicode and locale test suite |
| FR-12 | Paginate discovery results | P1 | Bounds and pagination tests |

Priority labels express product importance, not a statement that a requirement is currently complete.

## 5. Non-functional requirements

- **Security:** least privilege, validated inputs, safe error responses, secret hygiene.
- **Data integrity:** relational constraints, explicit status transitions, spatial validation.
- **Performance:** bounded queries, appropriate indexes, measured response times.
- **Accessibility:** keyboard-operable controls, text status labels, map alternatives.
- **Localization:** Arabic-first labels and correct RTL behavior; English support where meaningful.
- **Resilience:** useful failure states when API or database dependencies are unavailable.
- **Maintainability:** documented workspace boundaries, repeatable migrations, automated checks.
- **Connectivity:** compact result views and efficient media loading; offline support must be separately implemented and tested.

## 6. Data provenance policy

Every imported or submitted record should retain as much of the following as the source and lawful use permit:

- source name or source organization;
- source type and stable source identifier;
- date observed or imported;
- geographic scope and coordinate reference system;
- license or terms of use;
- transformation or normalization steps;
- reviewer decision and review date;
- confidence or quality metadata, with a documented interpretation.

A confidence score must never be presented as a probability of correctness unless it has been calibrated and validated for that interpretation.

## 7. Arabic search evaluation

The architecture reference describes common normalization steps such as diacritic removal, Alef normalization, Teh Marbuta normalization, and Alef Maksura normalization. These rules should be tested against a curated evaluation set containing:

- valid spelling variants;
- names that differ by one character but refer to different places;
- local aliases and transliterations;
- short queries;
- mixed Arabic/Latin strings;
- administrative terms and common stopwords;
- ambiguous names in different districts.

Candidate metrics include recall@k, precision@k, mean reciprocal rank, and zero-result rate. No metric value is claimed in this document; values require a versioned dataset and reproducible evaluation.

## 8. Geographic data acceptance

Before importing a boundary or place dataset:
1. Identify the publisher and exact dataset version.
2. Confirm license and permitted use.
3. Confirm coordinate reference system and axis order.
4. Validate geometry type, validity, and spatial extent.
5. Detect duplicate identifiers and duplicate geometries.
6. Preserve source identifiers and import metadata.
7. Run representative point-in-polygon checks.
8. Record exceptions and manual corrections.
9. Publish coverage only for the geographic units actually represented.

Do not assume that a planned pilot region, a seed file, or a schema hierarchy constitutes verified national coverage.

## 9. Research ethics and privacy

Location data can reveal sensitive patterns. The project should avoid collecting precise personal location history unless there is a clearly defined purpose, explicit user understanding, appropriate controls, and a retention policy. Business contact information should be public only where the business or a lawful source has authorized publication. User-submitted reports must be moderated to reduce harassment, impersonation, and malicious edits.

## 10. Open research questions

- Which Yemeni administrative datasets are authoritative and legally reusable?
- How should the system represent areas whose boundaries are disputed, missing, or differently defined by sources?
- Which local-language aliases should be stored as alternate names?
- What review process is practical for remote and low-connectivity communities?
- What is the minimum freshness policy for phone numbers, opening hours, and business status?
- How should offline map data be packaged without violating map-data licenses?

These questions require source research and user validation; this document does not assume their answers.
