# TRIVION Security Baseline

**Developer:** Alpha Omega Store  
**Architecture target:** Hybrid Online + Offline with a centralized backend  
**Android packaging direction:** Capacitor  
**Status:** Security foundation and architecture documented; backend and production hosting are not yet deployed.

> This document describes controls, current observations, and release requirements. It is not a security certification, penetration-test report, or promise that TRIVION is immune to attacks.

## Current implementation observations

The inspected client currently:
- Loads its question bank from a static JSON file.
- Uses browser storage for preferences, statistics, question history, and leaderboard data.
- Uses a service worker and Cache Storage for offline operation.
- Requests device location only through an explicit user-controlled feature.
- Does not yet expose a production backend, server-side account system, or authoritative global leaderboard in the inspected client.

The existing local statistics and leaderboard are legacy client-side behavior. They can be modified on the device and must not be treated as authoritative. The target architecture moves official scores, accounts, achievements, synchronized progress, and global rankings to a trusted backend.

## Implemented in the security foundation branch

- A versioned service worker with an explicit same-origin application-shell allowlist.
- Cache validation for successful status, redirect state, response type, final origin/scope, and expected content type.
- Cache deletion limited to TRIVION-owned cache names.
- A documented Hybrid Online + Offline trust model in docs/SECURITY_ARCHITECTURE.md.
- A static security baseline script and GitHub Actions workflow.
- GitHub Actions dependencies in the new security workflow are pinned to immutable commit SHAs.

These controls are a foundation, not proof that every attack path has been eliminated. CI results must be reviewed after the workflow runs.

## Seven required security layers

### Layer 1 — Hosting and network
- HTTPS only.
- Configure CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, and frame protection at the actual hosting/CDN layer.
- Add WAF, rate limiting, and suitable DDoS protections.
- Restrict backend CORS to approved origins; CORS is not authentication.
- Verify headers on the production domain. Do not assume a meta tag replaces HTTP response headers.

### Layer 2 — Application hardening
- Treat question content, browser storage, URLs, and API responses as untrusted.
- Render untrusted strings as text and validate bounded input.
- Avoid eval, new Function, unsafe HTML injection, and inline event handlers.
- Handle corrupt data and storage failures safely.
- Keep location access opt-in and purpose-limited.
- Never put private keys, privileged credentials, or signing secrets in client files.

### Layer 3 — Service worker and offline cache
- Cache only the explicit same-origin application-shell allowlist.
- Reject invalid status codes, unexpected origins, redirects, opaque responses, and unsuitable content types before caching.
- Version caches and delete only TRIVION-owned old caches.
- Do not cache private authenticated API responses in the public app-shell cache.
- Treat cached questions as offline content, never as authority for official scores.

### Layer 4 — Game integrity
- Validate question IDs, category, difficulty, answer keys, and bank versions.
- Calculate or verify official ranked results on the server.
- Use server-issued session identifiers and replay protection.
- Mark offline results provisional until accepted by the backend.
- Do not grant official rewards from client-only claims.

### Layer 5 — Backend
- Use established authentication and short-lived sessions.
- Enforce authorization and ownership checks on every protected endpoint.
- Validate schemas and request sizes.
- Add rate limiting, abuse monitoring, audit logging, and replay protection.
- Store secrets in the provider's secret manager.
- Define backups, retention, account recovery, and deletion policies.

### Layer 6 — GitHub and supply chain
- Protect production branches and use pull requests.
- Require automated checks before merge.
- Use least-privilege workflow permissions.
- Pin third-party Actions to reviewed immutable commit SHAs.
- Enable secret scanning, dependency scanning/review, and vulnerability alerts where available.
- Keep Android signing keys and release credentials outside the repository.

### Layer 7 — Verification and response
- Run syntax, schema, static security, dependency, and secret checks.
- Test online/offline transitions, stale and corrupt cache, malformed data, and failed synchronization.
- Test authentication, authorization, rate limits, replay attempts, and score manipulation.
- Record findings, severity, remediation, and retest results.
- Arrange independent security review before making public security claims.

## Local storage and offline policy

Local storage is not automatically unsafe for every purpose. It is unsuitable as the trusted source for important or competitive data because the device owner can modify it.

Allowed device-side uses:
- Non-sensitive preferences such as language, sound, and accessibility.
- Cached application assets and approved offline question data.
- Temporary, clearly provisional offline session data awaiting server review.

Not authoritative on the device:
- Account identity and authorization.
- Official scores and global leaderboard positions.
- Rewards, purchases, and achievement grants.
- Synchronized player progress.

The current local statistics and leaderboard implementation must be migrated before official accounts and global rankings are launched. Legacy local results must not be silently promoted to verified server rankings.

Offline casual play remains supported. Ranked play that requires strong integrity should use server-authorized online sessions. Offline results remain provisional and can be rejected if they cannot be validated.

## Production decisions still required

Before backend deployment, select and document:
- Production hosting/CDN and domain.
- Backend runtime/platform.
- Database and backup strategy.
- Authentication provider and account recovery policy.
- API contract and data retention policy.
- Offline-session acceptance and anti-replay policy.
- Capacitor Android build, signing, and release pipeline.

Do not create production credentials or hard-code placeholder secrets before the provider is selected.

## Release gate

Do not release official accounts, rewards, or global rankings until server-side authentication, authorization, score verification, and synchronization tests pass. Verify the required response headers on the real production host. Test backup, rollback, privacy, and incident-response procedures.

Do not describe TRIVION as "anti-hacker", "unhackable", or penetration-tested until the relevant controls have been implemented, tested, and independently reviewed.

**Accurate security statement:** "TRIVION applies layered security controls and is continuously tested and improved."
