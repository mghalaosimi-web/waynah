# ADR-002: Retain Supabase OAuth PKCE until a complete replacement exists

- **Status:** Accepted
- **Date:** 2026-12-18

## Context

The web and API manifests both declare the Supabase SDK. Existing project context identifies Supabase OAuth PKCE as an active sign-in path. The architecture also documents application-managed sessions and RBAC. The presence of both patterns requires a deliberate, evidence-led authority and token-flow review.

## Decision

Do not remove Supabase configuration, SDK usage, callback handling, or PKCE-related code as part of architectural cleanup. Any replacement must first document and implement authorization initiation, callback validation, PKCE verifier handling, identity mapping, session issuance/refresh/revocation, account linking, error recovery, and RBAC integration.

## Acceptance gate for a future migration

- Automated tests cover callback success, state mismatch, missing/expired verifier, provider denial, replay, and session lifecycle.
- Browser E2E verifies the real provider redirect and callback using a controlled test identity.
- Rollback and account continuity are documented.
- Production configuration changes are separately reviewed and explicitly authorized.

## Consequences

The current integration remains intact. This ADR does not claim that the entire authentication design has been exhaustively audited or that all flows are operationally verified.
