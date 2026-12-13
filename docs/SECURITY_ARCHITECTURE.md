# TRIVION Hybrid Online + Offline Security Architecture

**Product:** TRIVION — The Ultimate Quiz Experience  
**Developer:** Alpha Omega Store  
**Android packaging direction:** Capacitor  
**Architecture:** Hybrid Online + Offline with a centralized backend  
**Status:** Architecture approved; backend implementation and hosting selection are pending.

## 1. Non-negotiable principles

1. Preserve existing game features and accessibility options unless a documented change is approved.
2. Keep offline gameplay available for supported cached content.
3. Treat every value originating from the device as untrusted.
4. The backend is the authority for accounts, verified results, achievements, and global leaderboards.
5. Never embed private API keys, signing secrets, database credentials, or privileged tokens in the web bundle or APK.
6. Do not describe the application as unhackable or fully attack-proof.
7. Keep Alpha Omega Store attribution in the product and release metadata.

## 2. Trust boundaries

### Device-side responsibilities

The PWA/Capacitor client may:
- Render the interface and question content.
- Run a local quiz session when offline.
- Calculate a provisional score for immediate feedback.
- Cache the app shell and an approved offline question-bank snapshot.
- Store non-sensitive preferences such as language, sound, and accessibility settings.
- Queue a limited offline session record for later submission, subject to integrity checks.

The device must not be trusted to:
- Declare an official score or global ranking.
- Grant achievements, rewards, purchases, or account privileges.
- Authorize access to another player's data.
- Hold backend secrets or signing keys.
- Decide whether a submitted offline session is valid.

### Backend responsibilities

The backend must become the source of truth for:
- Account identity and session management.
- Authorization and ownership checks.
- Official score calculation/verification and leaderboard publication.
- Achievements and synchronized player progress.
- Rate limits, abuse detection, replay protection, and audit records.
- Versioned question-bank distribution and administrative publishing.

## 3. Online and offline behavior

| Capability | Online | Offline |
| --- | --- | --- |
| Open the installed app | Yes | Yes, if app shell is cached |
| Play cached questions | Yes | Yes |
| Local timer and provisional score | Yes | Yes |
| Account login and server verification | Yes | Unavailable |
| Submit a completed session | Directly | Queue for later submission |
| Official leaderboard | Fresh server data | Last available snapshot, clearly marked |
| Official score / rewards | After server validation | Not granted offline |

Offline submissions are unverified until the server accepts them. The server must not blindly trust a client-supplied score, timer, answer sequence, timestamp, or device-generated claim. The backend design must define session identifiers, question/version references, replay controls, rate limits, and an explicit policy for rejecting suspicious or unverifiable offline sessions.

A client-only offline session cannot be made fully cheat-proof. If a competition requires strong integrity, ranked play should require an online server-authorized session. Casual offline play remains available.

## 4. Seven security layers

### Layer 1 — Hosting and network
- HTTPS only.
- Production WAF/CDN protections and rate limiting.
- DDoS protections appropriate to the selected host.
- Configure response headers at the host: CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, and frame-ancestors.
- Restrict backend CORS to approved application origins; CORS is not authentication.
- Keep staging and production environments separate.

### Layer 2 — Application
- Treat question data, stored values, URLs, and API responses as untrusted.
- Use safe text rendering and strict input validation.
- Avoid eval, new Function, unsafe HTML injection, and inline event handlers.
- Handle malformed data and storage failures without crashing.
- Keep permissions, including location, opt-in and purpose-limited.

### Layer 3 — Service worker and cache
- Cache only the explicit same-origin app-shell allowlist.
- Reject unexpected origins, redirects, opaque responses, status codes, and content types before caching.
- Version caches and delete only TRIVION-owned caches.
- Cache is for availability, never authority.
- Never cache authenticated API responses or private player data in the public app-shell cache.

### Layer 4 — Game integrity
- Validate question IDs, category, difficulty, answer keys, and question-bank versions.
- Calculate official ranked results on the server.
- Use server-issued session identifiers and replay protection.
- Mark offline results provisional until validated.
- Do not award official rewards from client-only claims.

### Layer 5 — Backend
- Use established authentication and short-lived sessions.
- Enforce authorization on every protected endpoint.
- Validate schemas and bound request sizes.
- Add rate limiting, abuse monitoring, audit logging, and replay protection.
- Store secrets in the hosting provider's secret manager, never in Git.
- Define retention, deletion, backup, and recovery policies.

### Layer 6 — GitHub and supply chain
- Use pull requests and protected production branches.
- Require automated checks before merge.
- Use least-privilege workflow permissions.
- Pin third-party GitHub Actions to reviewed immutable commit SHAs.
- Enable secret scanning, dependency review/scanning, and vulnerability alerts where available.
- Review and minimize third-party dependencies.
- Keep Android signing keys and release credentials outside the repository.

### Layer 7 — Verification and response
- Run syntax, schema, static security, dependency, and secret checks.
- Test offline/online transitions, stale cache, corrupted cache, malformed data, and failed synchronization.
- Test authentication, authorization, rate limits, replay attempts, and score manipulation.
- Track findings, severity, fixes, and retest evidence.
- Perform an independent security review before public security claims.

## 5. Data migration policy

The current client contains local preferences, statistics, question history, and leaderboard storage. This is legacy behavior and is not the final trust model.

Migration requirements:
- Keep local storage only for non-sensitive preferences and temporary offline queue data where appropriate.
- Move official account, score, progress, achievements, and leaderboard records to the backend.
- Do not silently promote legacy local leaderboard entries to official server rankings.
- Decide whether old local statistics are imported as unverified personal history or reset with clear user communication.
- Provide migration and failure handling before enabling accounts or global rankings.

## 6. Production decisions still required

The following must be selected and documented before backend deployment:
- Hosting/CDN provider and production domain.
- Backend runtime/platform.
- Database and backup strategy.
- Authentication provider and account recovery policy.
- API contract and data retention policy.
- Offline-session acceptance policy.
- Capacitor Android build/signing and release pipeline.

Do not create production credentials or hard-code placeholder secrets. Use environment-specific secret storage after the provider is selected.

## 7. Release gates

A production release is blocked until:
- The backend is deployed over HTTPS.
- Authentication and authorization tests pass.
- Official score and leaderboard validation are server-side.
- Offline synchronization and rejection cases are tested.
- Required response headers are verified on the actual production host.
- Secret/dependency scans and application security tests pass.
- Backup, rollback, privacy, and incident-response procedures are documented.

**Accurate security statement:** “TRIVION applies layered security controls and is continuously tested and improved.”
