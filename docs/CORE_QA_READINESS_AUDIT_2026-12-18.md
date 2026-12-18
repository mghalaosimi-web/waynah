# WAYNAH Core QA & Readiness Audit — 2026-12-18

**Scope:** independent read-only review of the current `main` branch, CI, Vercel deployment metadata/logs, API authentication/authorization, rate limiting, Prisma schema/migrations, and geographic-data provenance.

**Repository:** `mghalaosimi-web/waynah`  
**Audited main HEAD:** `fc5a79a87f50c3961b6d1d1263c53ca5d181331b`  
**Audit date:** 2026-12-18  
**Decision:** **NOT READY TO DECLARE PRODUCTION-VERIFIED.** CI is green, but production database health and deployment-to-HEAD alignment remain unproven.

## Executive findings

1. **P0 — Production database health remains unverified.** Issue [#5](https://github.com/mghalaosimi-web/waynah/issues/5) was closed on 2026-12-17, but its body records a production Prisma datasource URL validation failure and requires an owner-side correction plus a successful live database health check. The API production deployment is READY, but deployment readiness does not prove database connectivity. Runtime error aggregation returning no errors is not a substitute for a successful `/health` probe or a read-only database-backed request.
2. **P1 — Production deployments lag current `main`.** At audit time, the web production deployment was READY at commit `9aeefa533c17c8ea1ebdb8bf3bda09ab4b7fd65f`; the API production deployment was READY at `b28b3c69832f9393dba0450501c386e7682e9c69`. Current `main` is `fc5a79a87f50c3961b6d1d1263c53ca5d181331b`. Do not infer the latest repository state is serving production.
3. **P1 — A Vercel preview build currently fails on a separate feature branch.** Deployment `dpl_2w3QHXj8WRPpSDF24GJRon945x8n` for branch `feat/waynah-reference-workspace-ui`, commit `f2049d997ee9e635a71840ab02008402ba3bf11c`, failed prerendering `/` with `ReferenceError: Menu is not defined` in `components/workspace/WaynahWorkspace.tsx:190`. This deployment is not the production deployment and the commit is not the audited main HEAD; it is still a release-candidate blocker for that branch.
4. **P1 — Geographic source approval remains on HOLD.** The existing [raw-data audit](GEOGRAPHIC_RAW_DATA_AUDIT_2026-12-18.md) documents a mismatch between observed 2019 vintage metadata and the import specification's asserted January 2026 release/licence. It also records that full geometry topology checks have not been run. No geographic import or VERIFIED promotion is justified by the repository evidence.
5. **P2 — Rate limiting is process-local.** `apps/api/src/middleware/rate-limit.middleware.ts` stores counters in a module-local `Map` and trusts the request's `x-forwarded-for` header as its key. In a horizontally scaled/serverless deployment, counters are not shared across instances and client-supplied forwarding headers must be handled only behind a trusted proxy boundary. This is hardening work; replacing the store safely requires an approved shared backend and deployment configuration.
6. **P2 — Lint is not a meaningful quality gate yet.** The root CI runs geographic audit, contract tests, TypeScript, API/search tests, and build. Package `lint` scripts currently echo success placeholders; CI does not execute an actual lint ruleset. Do not describe lint as passed.
7. **P2 — Session token transport needs an explicit threat-model decision.** The auth router sets an HttpOnly session cookie and also returns the session token in JSON for registration/login/Google flows. This may support bearer clients, but any browser client that stores or logs the returned token can bypass the protection intended by HttpOnly. Document the intended client contract and avoid persistent browser storage for the token.

## Evidence

### Git and CI

- Current main HEAD: `fc5a79a87f50c3961b6d1d1263c53ca5d181331b`.
- Latest inspected GitHub Actions run: [CI run 50204149294](https://github.com/mghalaosimi-web/waynah/actions/runs/50204149294), push on `main`, exact head SHA `fc5a79a87f50c3961b6d1d1263c53ca5d181331b`, conclusion **success**.
- All job steps were successful: raw geographic validation and Python unittest; frozen pnpm install; web UX route-contract tests; workspace TypeScript check; API tests; search tests; workspace production build.
- The workflow does not publish per-step test counts in the job summary available to this audit; no numeric test total is asserted here.
- This worker did not clone or execute the repository locally. Therefore no local test, typecheck, or build is claimed. The cited GitHub Actions run is the execution evidence.

### Vercel production and preview state

- Web project `waynah`: production deployment `dpl_59kDUnD3AXjvcL8vF66oYAMvTSTF`, READY, branch `main`, commit `9aeefa533c17c8ea1ebdb8bf3bda09ab4b7fd65f`.
- API project `waynah-api`: production deployment `dpl_ABcuprV1eka1YzNmBxFq9r78oWca`, READY, branch `main`, commit `b28b3c69832f9393dba0450501c386e7682e9c69`.
- Both project settings report SSO protection enabled for non-custom deployment URLs. Preview browser checks may require an authorized session.
- Runtime error aggregation for the last 24 hours returned no error clusters for either project. This is not proof that database queries succeed or that no user-facing failures occurred.
- The separate failed preview's build log explicitly reports the missing `Menu` symbol at the root page prerender. Its failure must not be attributed to current `main` without checking the corresponding source revision.

### API security and auth

- Authentication middleware accepts Bearer, `X-API-Key`, or the `waynah_session` cookie; invalid credentials become `INVALID_CREDENTIALS` and protected middleware returns 401.
- Authorization middleware checks explicit permissions and wildcard permissions. Role checks treat `SUPER_ADMIN` as satisfying every requested role; this is a powerful policy and must remain restricted to trusted server-side role assignment.
- Rate limiting is an in-memory `Map` with a periodic cleanup interval. It is not a distributed quota.
- Login/register/Google endpoints set an HttpOnly, SameSite=Lax cookie, Secure in production, and also include the raw token in JSON response data. Confirm this is intentional and ensure browser clients do not persist or expose it.
- No auth secrets, environment values, or credential values were read or exposed.

### Database and migrations

- Prisma datasource is PostgreSQL with `DATABASE_URL`, `DIRECT_URL`, and PostGIS extension configuration.
- Current tree contains **17 migration directories** (including the baseline and extension initialization).
- No migration was applied, no schema was pushed, no database was connected, and no production data was changed.
- Existing migration scripts expose `prisma migrate dev` and `prisma migrate deploy`; use the approved migration workflow only. This audit did not run either command.

### Geographic data integrity

- The current geographic contract requires finite WGS84 coordinates and preserves longitude/latitude axis order.
- The existing raw-data audit places the tracked boundary inputs on HOLD because per-file provenance does not substantiate the specified 2026 snapshot/licence and complete geometry topology review is outstanding.
- The current CI executes the read-only geographic audit script and its unit tests. That does not establish authoritative source licensing, exhaustive topology correctness, or permission to import.
- Do not import the held files or mark records VERIFIED until the source manifest, license, checksums, hierarchy reconciliation, and full geometry validation are reviewed.

## Prioritized task register

| Priority | Required action | Owner / evidence to close |
|---|---|---|
| P0 | Reconfirm production `DATABASE_URL` and `DIRECT_URL` through the approved secret source; run a live `/health` probe and one safe read-only DB-backed API request. | Project owner; record timestamp, status code, `database.connected=true`, and response shape. Never paste credentials into GitHub/chat. |
| P1 | Align web and API production deployments with a reviewed, green current-main commit. | Release owner; record exact deployed SHA and successful smoke tests. Do not deploy automatically from this audit. |
| P1 | Fix missing `Menu` import/reference on `feat/waynah-reference-workspace-ui` and rerun its Vercel preview build. | UI workstream owner; require READY preview and root-page smoke test. |
| P1 | Keep geographic import blocked until provenance and geometry evidence are complete. | GIS/data owner; publisher resource ID, exact license, retrieval date, SHA-256 manifest, and topology report. |
| P2 | Move rate limiting to a shared store or document accepted per-instance limitations; validate proxy trust and spoofed forwarding headers. | API/security owner; tests across multiple instances and untrusted header cases. |
| P2 | Replace placeholder lint scripts with real ESLint/format checks and add them to CI. | Engineering owner; reproducible CI lint step. |
| P2 | Decide whether browser clients need bearer tokens in response JSON; document cookie-only vs bearer-client contract and test leakage-safe behavior. | Auth/security owner; threat-model decision and regression tests. |

## Release gate

A production-ready declaration requires all of the following:

- Production API database health is positively verified with a live, read-only check.
- Web and API production deployments are aligned to the approved main commit.
- The candidate web deployment passes root-page and critical-route smoke tests.
- The separate preview compile error is fixed before that feature branch is considered releasable.
- Geographic data remains unimported until the provenance HOLD is resolved.
- CI remains green; actual linting is added before claiming lint coverage.

## Actions taken by this audit

- Read-only inspection of GitHub main, workflow configuration, recent commits, open PR metadata, the latest CI run, Vercel project/deployment metadata, preview build logs, and runtime error aggregates.
- Created this audit report on a dedicated branch and PR only.
- No application code, tests, migrations, secrets, environment variables, database records, DNS, Vercel settings, or production deployments were modified.


## Follow-up status observed after opening this audit PR

- Audit PR [#54](https://github.com/mghalaosimi-web/waynah/pull/54) is open as Draft and contains this report only.
- GitHub Actions CI for the PR was queued at the time of the follow-up check; no PR CI conclusion is claimed yet.
- Vercel's `waynah` and `waynah-api` checks on the audit PR reported **deployment rate limited — retry in 24 hours**. These are platform quota failures, not application build/test results. No deployment was attempted manually.
- The main-branch CI success cited above remains the latest completed verification for the audited main SHA.


## Live follow-up verification — 2026-12-18 02:28 UTC

This section supersedes only the corresponding unresolved observations above; the original audit snapshot is retained for traceability.

### Production API database health

- A live read-only fetch of `https://waynah-api.vercel.app/health` returned `success: true`, `data.status: "ok"`, and `data.database.connected: true`.
- The response also returned a PostGIS version string (`3.5.7`) and PostgreSQL major version `17`, demonstrating that this health handler completed its database/PostGIS metadata check at **2026-12-18T02:28:54.513Z**.
- This closes the earlier P0 health-evidence gap for the sampled instant. It does not prove sustained availability, validate every database query path, or replace monitoring.

### Current production deployment alignment

- The latest inspected `main` CI run remains run [50204149294](https://github.com/mghalaosimi-web/waynah/actions/runs/50204149294), head `fc5a79a87f50c3961b6d1d1263c53ca5d181331b`, conclusion **success**; all 12 substantive workflow steps completed successfully.
- Current production web deployment is READY: [deployment](https://vercel.com/mghalaosimi-webs-projects/waynah/59kDUnD3AXjvcL8vF66oYAMvTSTF), SHA `9aeefa533c17c8ea1ebdb8bf3bda09ab4b7fd65f`.
- Current production API deployment is READY: [deployment](https://vercel.com/mghalaosimi-webs-projects/waynah-api/ABcuprV1eka1YzNmBxFq9r78oWca), SHA `b28b3c69832f9393dba0450501c386e7682e9c69`.
- Both deployed SHAs are ancestors of the CI-verified main SHA, but neither equals it. Production is therefore serving older commits than the inspected main head. No deployment was triggered.
- Vercel runtime error aggregation for the last 24 hours returned no error clusters for either project. This is a bounded observation, not proof of zero user-visible failures.

### Audit PR state

- PR [#54](https://github.com/mghalaosimi-web/waynah/pull/54) remains open and Draft; the GitHub issue endpoint reported two comments, but no submitted reviews or inline review threads were present at this check.
- No PR CI conclusion was asserted from the previous queued observation; the current main CI evidence above is separate from PR validation.

### Remaining release blockers and owner decisions

1. **P1 — Production deployment alignment:** release owner must review the current main diff and deploy deliberately; this audit does not authorize release.
2. **P1 — Separate preview compile failure:** the previously observed `Menu is not defined` failure belongs to `feat/waynah-reference-workspace-ui`; its current branch/preview state still needs a fresh branch-specific check before release.
3. **P1 — Geographic provenance HOLD:** unchanged. No import, geometry promotion, or VERIFIED transition is approved.
4. **P2 — Distributed rate limiting and proxy trust:** current middleware still uses a process-local Map and reads forwarding headers directly. A safe shared store and trusted-proxy contract are not configured in this workstream; changing enforcement without those deployment decisions could break clients or create false trust.
5. **P2 — Real lint gate:** package lint scripts remain echo placeholders. Introducing ESLint safely requires selecting compatible versions/configuration and updating the lockfile plus CI; no package installation or lockfile mutation was possible in this GitHub-only editing pass.
6. **P2 — Auth token response contract:** raw session tokens are returned in JSON as well as HttpOnly cookies. No change was made because the supported bearer-client contract and browser storage behavior require an explicit owner/security decision.

### Work performed in this follow-up

- Rechecked the production health endpoint live and received a positive database/PostGIS health payload.
- Rechecked Vercel production deployment records and runtime error aggregates for both projects.
- Rechecked the exact main CI run and all substantive job-step conclusions.
- Rechecked PR #54 review submissions and inline threads.
- Inspected current API rate-limiter and package lint scripts. No code changes were made because the safe remediation requires a shared-store/proxy decision or dependency/lockfile work that could not be validated in this environment.
- No production settings, secrets, database rows, migrations, deployments, or geographic verification states were modified.


### Fresh preview and Vercel quota evidence — 2026-12-18 02:30 UTC

- Re-fetched the preview deployment `dpl_2w3QHXj8WRPpSDF24GJRon945x8n`: state remains **ERROR**, branch `feat/waynah-reference-workspace-ui`, commit `f2049d997ee9e635a71840ab02008402ba3bf11c`.
- Its latest build log confirms `ReferenceError: Menu is not defined` at `components/workspace/WaynahWorkspace.tsx:190:115`; Next.js compiled and completed TypeScript, then failed while prerendering `/`. This remains a branch-specific build blocker and was not changed here to avoid overlap with the UI/PWA workstream.
- The Vercel bot added a further PR comment at **2026-12-18T02:29:28Z** reporting the same account-level `api-deployments-free-per-day` quota limit (more than 100 deployments). This is a platform quota failure, not an application build failure. No manual deployment retry was attempted.


## Release QA refresh — 2026-12-18 16:15 UTC

This refresh rechecked the repository and deployment evidence after the prior 02:30 UTC snapshot. It does not authorize a release.

### Repository and pull requests
- Latest commit search on `main`: `fc5a79a87f50c3961b6d1d1263c53ca5d181331b` (2026-12-18T01:47:56Z). No newer repository commit was returned by the descending commit search.
- Open PR inventory includes #52 (GIS), #53 (PWA), and #54 (this audit), plus other older Draft feature PRs. PR #54 remains open, Draft, mergeable, based on `main`, head branch `audit/core-qa-readiness-2026-12-18`, head SHA `c6a3f8b19631c789c58a0f025724821a587e1120`.
- PR #54 changes only `docs/CORE_QA_READINESS_AUDIT_2026-12-18.md`; no runtime or other workstream files were touched.

### CI — fresh confirmation
- Main CI run [50204149294](https://github.com/mghalaosimi-web/waynah/actions/runs/50204149294), run #155, for `fc5a79a87f50c3961b6d1d1263c53ca5d181331b`: **completed / success**.
- PR #54 CI run [50209823757](https://github.com/mghalaosimi-web/waynah/actions/runs/50209823757), run #166, for this PR head: **completed / success**.
- Both runs report success for all substantive steps: geographic audit + Python tests, frozen dependency install, web UX route-contract tests, TypeScript workspace check, API tests, search tests, and workspace production build.
- These are hosted CI results. No local clone/build/test was run in this audit session.

### Live production API health
- Fresh read-only fetch of [https://waynah-api.vercel.app/health](https://waynah-api.vercel.app/health) returned `success=true`, `data.status=ok`, `data.database.connected=true`, PostGIS `3.5.7`, PostgreSQL major `17`.
- Timestamp in the API response: `2026-12-18T16:15:15.853Z`.
- This verifies the health handler's database/PostGIS probe at that instant only. A separate read-only domain API request was not performed; no broader database-path or sustained-availability claim is made.

### Current Vercel production deployments
- Latest production deployment listed for web project `waynah`: READY, deployment [59kDUnD3AXjvcL8vF66oYAMvTSTF](https://vercel.com/mghalaosimi-webs-projects/waynah/59kDUnD3AXjvcL8vF66oYAMvTSTF), Git SHA `9aeefa533c17c8ea1ebdb8bf3bda09ab4b7fd65f`.
- Latest production deployment listed for API project `waynah-api`: READY, deployment [ABcuprV1eka1YzNmBxFq9r78oWca](https://vercel.com/mghalaosimi-webs-projects/waynah-api/ABcuprV1eka1YzNmBxFq9r78oWca), Git SHA `b28b3c69832f9393dba0450501c386e7682e9c69`.
- Neither deployed SHA equals current `main` `fc5a79a87f50c3961b6d1d1263c53ca5d181331b`. Deployment alignment remains a release-owner decision; no deployment or configuration change was made.
- The API deployment listing now shows a newer READY record than the earlier snapshot, but this does not remove the SHA mismatch.

### Separate preview compile failure
- Re-read deployment `dpl_2w3QHXj8WRPpSDF24GJRon945x8n`: still `ERROR`, branch `feat/waynah-reference-workspace-ui`, commit `f2049d997ee9e635a71840ab02008402ba3bf11c`.
- Fresh build events show Next.js prerender failing on `/` because `Menu` is not defined in `components/workspace/WaynahWorkspace.tsx` around line 190. The build exits with `@waynah/web#build` failure.
- This is outside PR #54's documentation-only scope and overlaps the separate workspace UI stream. No edit was made here.

### Remaining release gates
1. Release owner review and deliberate alignment of both production projects with an approved, CI-green main SHA.
2. UI/workspace owner fixes the `Menu` reference on the separate feature branch and obtains a successful preview/build.
3. Keep geographic provenance HOLD unchanged until source licensing and geometry validation are complete.
4. Keep rate-limit shared-store/proxy-trust and auth-token transport decisions with the API/security owner.
5. Replace placeholder lint scripts only through a separately scoped dependency/configuration change; this PR does not claim lint passed.
6. Preserve the current no-merge/no-deploy/no-production-data-change boundary.

### Actions in this refresh
- Rechecked latest commit history, all currently open PR search results, PR #54 head and changed paths.
- Rechecked main and PR #54 workflow runs and all job steps.
- Performed a fresh production health read and read-only Vercel deployment metadata checks.
- Rechecked the failing preview deployment and its build log events.
- Updated this audit document only. No code, tests, schema, migrations, secrets, environment values, database records, hosting settings, or deployments were changed.


### Post-commit verification queue — 2026-12-18 16:16 UTC
- The documentation refresh commit is `78162bc846d55456ffe39f53e31f07fcb53bc4ed`.
- GitHub Actions PR CI run [50335861104](https://github.com/mghalaosimi-web/waynah/actions/runs/50335861104), run #169, is **queued** for that exact commit; no conclusion is claimed yet.
- Vercel created preview records for both linked projects against the same documentation-only commit: web `dpl_Cxa1kymw1TVQGermA3iCKtFi31c5` and API `dpl_5b3WaHcbWH8FCpjGKVr2GtbaLqzq`. Both were **QUEUED** at the last metadata read. This is not a READY result and does not supersede the production SHA mismatch.
- Because the current preview records are queued rather than reporting the previous quota error, the earlier quota failure is retained as historical evidence only; the current state must be checked again before treating preview validation as complete.
