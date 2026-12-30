# WAYNAH Web UX Acceptance Matrix

**Scope:** public discovery, map, favorites, authentication, and administration.
**Baseline:** `main` at `fac2b62b96f1e6d6b1780721954a1d4d66a2a9cd` (18 Dec 2026).
**Status:** source-level route contract checks are automated; real-browser visual and interaction acceptance remains pending.

## Automated checks

Run from the repository root:

```sh
node --test tests/web-ux-contract.test.mjs
```

The checks protect route entry points, Arabic RTL document defaults, official navy/amber tokens, API-backed public directory states, map coordinate validation and low-bandwidth fallback, favorite mutation/error behavior, login feedback, and admin map/data error boundaries.

These are source-contract integration guards. They are **not** Playwright tests and do not prove that a browser rendered or interacted with the routes.

## Manual/browser acceptance matrix

| Area | 375px | 1440px | RTL Arabic | LTR English | Light | Dark | Keyboard / screen reader | Offline / low bandwidth |
|---|---|---|---|---|---|---|---|---|
| Public home and places | Pending | Pending | Pending | Pending | Pending | Pending | Pending | Pending |
| Map and list fallback | Pending | Pending | Pending | Pending | Pending | Pending | Pending | Pending |
| Business public profile | Pending | Pending | Pending | Pending | Pending | Pending | Pending | Pending |
| Favorites | Pending | Pending | Pending | Pending | Pending | Pending | Pending | Pending |
| Login / auth callback | Pending | Pending | Pending | Pending | Pending | Pending | Pending | Pending |
| Admin dashboard / review / categories / analytics | Pending | Pending | Pending | Pending | Pending | Pending | Pending | Pending |

## Known source-level risks to verify in a browser

- ~~The favorites page still contains legacy emerald/green utility classes, inconsistent with the current navy/amber product identity.~~ Resolved on 2026-12-30: aligned to official navy (`#0F2958` / `#1E3A8A`) and amber (`#D97706`) tokens.
- ~~Admin dashboard surfaces also contain legacy emerald styling.~~ Resolved on 2026-12-30: header banner and primary CTA aligned to navy/amber; unified `apps/web/app/admin/layout.tsx` added and legacy `apps/web/src/app/` removed.
- The map's low-bandwidth preference uses browser storage; verify graceful behavior when storage is unavailable or blocked.
- Authenticated routes require a valid session and role; do not use production credentials in automated browser runs.
- Browser checks must distinguish an unavailable API from an empty successful response and must never treat demo content as verified directory data.
- Production `https://waynah-api.vercel.app` currently returns HTTP 402 (`DEPLOYMENT_DISABLED` on Vercel); owner must restore/unpause the Vercel deployment or redeploy to a free-tier host before live production API verification can complete.

## Acceptance rules

1. Test at 375px and 1440px; check horizontal overflow and usable touch targets.
2. Test Arabic RTL and English LTR; text direction must not be inferred solely from the user's locale.
3. Test light and dark themes, keyboard-only navigation, visible focus, labels, and live error/status announcements.
4. Simulate API timeout, HTTP failure, empty results, offline mode, and slow network.
5. Verify that invalid/missing coordinates never produce map markers.
6. Record browser, viewport, route, test account role (if any), and evidence for every result. No check is marked passed without execution evidence.
