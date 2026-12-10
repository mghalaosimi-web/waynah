# Operations, Security and Governance | التشغيل والأمن والحوكمة

## 1. Operational truth

A deployed web or API artifact is not equivalent to a healthy application. Readiness must be evaluated across:
- hosting deployment;
- application process;
- database connection;
- schema and migration compatibility;
- spatial extension and query health;
- authentication and authorization;
- search and category endpoints;
- complete browser-to-API user journeys.

The repository's architecture reference and [Issue #5](https://github.com/mghalaosimi-web/waynah/issues/5) record a production database connectivity problem in the 4 November 2026 operational snapshot. The issue states that the health endpoint returned HTTP 200 while the database connection was false because Prisma rejected the effective datasource URL as not beginning with `postgresql://` or `postgres://`.

This is historical evidence. Recheck the current environment and live endpoints before making any statement about today's production state. Do not disclose or request secrets in GitHub issues, logs, or chat.

## 2. Environment setup

The root `package.json` exposes these scripts:

| Script | Repository-defined purpose |
|---|---|
| `pnpm dev` | Run workspace development tasks through Turbo |
| `pnpm build` | Run workspace build tasks |
| `pnpm lint` | Run workspace lint tasks; check package scripts because the architecture reference reported placeholder lint commands |
| `pnpm typecheck` | Run workspace typecheck tasks |
| `pnpm db:up` | Start the local Docker Compose database definition |
| `pnpm db:down` | Stop the local Docker Compose database definition |
| `pnpm db:generate` | Run workspace Prisma generation tasks |
| `pnpm db:migrate` | Run the database package's development migration script |
| `pnpm db:deploy` | Run the database package's deploy migration script |
| `pnpm bootstrap:admin` | Run the API package's admin bootstrap script |

### Local workflow

```bash
pnpm install
cp .env.example .env
# Edit .env locally. Never commit private values.
pnpm db:up
pnpm db:generate
pnpm db:migrate
pnpm dev
```

The commands are taken from the root manifest and environment template. Confirm service-specific environment variables in the app and package manifests. Do not run migration commands against production without explicit owner approval and a reviewed deployment plan.

## 3. Environment variable hygiene

- Treat `DATABASE_URL`, `DIRECT_URL`, ingestion credentials, OAuth secrets, and signing keys as confidential.
- Do not print environment values in CI logs or issue comments.
- Use separate credentials and resources for development, preview, and production.
- Rotate any secret that has been exposed.
- Do not use example development values in production.
- Do not commit a filled `.env` file.

## 4. Health and readiness semantics

A useful health model should distinguish:
- **Liveness:** the process can respond.
- **Readiness:** required dependencies are reachable and the service can perform its intended work.
- **Degraded state:** the process is alive but one or more dependencies are unavailable.
- **Dependency diagnostics:** safe, non-secret information about database and downstream service availability.

A health response that reports a successful process while its database is disconnected must not be interpreted as full service readiness. Health endpoints must never return connection strings, credentials, or sensitive infrastructure details.

## 5. Production release gates

A release should not be marked ready until the following checks pass in the target environment:

| Gate | Evidence required |
|---|---|
| Web deployment | Correct revision and expected routes served |
| API deployment | Correct revision, safe health/readiness response |
| Database connectivity | Authenticated, read-only query succeeds |
| Migration compatibility | Applied migration state is known and compatible |
| PostGIS | Extension available and representative spatial query succeeds |
| Search | Search and category endpoints return expected bounded results |
| Authentication | Login/session lifecycle works with secure cookie/token handling |
| Authorization | Unauthorized and cross-business access attempts are rejected |
| Trust workflows | Place, business, and branch-claim states behave as specified |
| Audit | Sensitive actions are recorded without secrets |
| Browser journeys | Critical public and authenticated journeys pass |
| Observability | Failures are visible without leaking personal or secret data |

## 6. Security governance

- Enforce server-side authorization for every protected operation.
- Validate request bodies, query parameters, identifiers, and geographic coordinates.
- Restrict CORS to explicit allowed origins.
- Use secure cookie settings and appropriate CSRF protections where cookie authentication is used.
- Rate-limit sensitive and abuse-prone endpoints.
- Sanitize logs and audit metadata.
- Keep administrative operations attributable.
- Apply dependency updates through review and automated checks.
- Define a vulnerability response process in `SECURITY.md`.

## 7. Privacy and location-data governance

Location data can expose sensitive information about individuals, homes, workplaces, or movement. The product should:
- avoid collecting continuous personal location history unless a necessary and justified feature requires it;
- request location permission only at the point of need;
- explain how location is used;
- avoid exposing private user coordinates in public place records;
- define retention and deletion rules;
- moderate reports that contain personal data or defamatory claims;
- separate business-public contact information from private account details.

## 8. Data quality governance

Every record should have an understandable quality state. Do not treat the presence of coordinates as proof of accuracy. For imported data, preserve source and import context. For corrections, preserve a review history where required. For potential duplicates, use human review where automated similarity cannot reliably establish identity.

## 9. Incident response outline

1. Confirm the affected environment and scope.
2. Capture timestamps, request identifiers, and non-sensitive error details.
3. Determine whether the failure is in the web tier, API tier, database, spatial extension, or external provider.
4. Protect production data; avoid speculative destructive fixes.
5. Apply the smallest approved remediation.
6. Run read-only health and critical journey checks.
7. Record the cause, evidence, remediation, and remaining risks.
8. Update this document and the issue tracker with dated facts.

## 10. Ownership and change control

Documentation changes must not silently modify application behavior, production secrets, deployment settings, database schema, migrations, or production data. Any operational change requires a separate review and explicit approval from the project owner.
