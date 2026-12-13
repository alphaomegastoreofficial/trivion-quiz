# TRIVION Security Baseline

**Developer:** Alpha Omega Store  
**Scope:** TRIVION's current static, offline-capable Progressive Web App (PWA).

> This document is a security baseline and implementation plan. It is not a certification, penetration-test report, or claim that TRIVION is immune to attacks.

## Current architecture and verified observations

The inspected application currently:
- Loads the question bank from a static JSON file.
- Stores preferences, statistics, question history, and leaderboard data in browser `localStorage`.
- Uses a service worker and Cache Storage for offline operation.
- Requests device location only through an explicit user-controlled feature.
- Does not expose an application login, payment, or server-side account system in the inspected client code.

The current client-side code is not a complete anti-cheat or anti-hacker system. Browser storage can be edited by the device owner, and client-side scores cannot be trusted as authoritative. A static PWA also cannot securely keep private API keys or server secrets.

## Security layers required before public release

### Layer 1 — Secure transport and hosting
- Serve the app only over HTTPS.
- Configure response headers at the actual hosting/CDN layer: Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options, Referrer-Policy, and a restrictive Permissions-Policy.
- Configure frame protection using CSP `frame-ancestors` (or a compatible host-level control).
- Do not assume an HTML meta tag is equivalent to all HTTP response headers.
- Confirm the production host supports the required header configuration.

### Layer 2 — Browser-side application hardening
- Treat all stored values, question-bank content, URL parameters, and external data as untrusted.
- Render untrusted strings as text; do not inject them as HTML.
- Avoid `eval`, `new Function`, inline event handlers, and unsafe dynamic script execution.
- Validate and bound all parsed JSON and user-controlled values.
- Handle unavailable storage and corrupted data without crashing.
- Do not place secrets, privileged credentials, or signing keys in client files.

### Layer 3 — Service worker and offline-cache integrity
- Cache only an explicit allowlist of same-origin application resources.
- Reject unexpected request methods, origins, paths, redirects, and unsuitable response content types.
- Version caches and remove only TRIVION-owned old caches.
- Keep service-worker updates predictable and recoverable.
- Never treat cached client data as trusted or authoritative.

### Layer 4 — Abuse resistance and fair play
- Assume local storage, client JavaScript, timers, and scores can be modified by a determined user.
- For a local/offline game, describe leaderboard results as device-local and not tamper-proof.
- If global leaderboards, accounts, rewards, or purchases are introduced, move score validation and authorization to a trusted backend.
- Apply server-side rate limits, input validation, authorization checks, replay protection, and abuse monitoring where a backend exists.

### Layer 5 — Supply-chain and dependency security
- Minimize third-party scripts and remote dependencies.
- Pin and review dependencies; enable automated dependency and secret scanning where supported.
- Do not commit API keys, tokens, passwords, signing keys, or private certificates.
- Review every external resource and update before release.

### Layer 6 — Build, repository, and release protection
- Protect the production branch with pull-request review and required status checks where the GitHub plan supports them.
- Use least-privilege GitHub permissions and Actions workflow permissions.
- Pin third-party Actions to reviewed immutable commit SHAs for production workflows.
- Keep release artifacts and signing credentials outside the public repository.
- Maintain backups and a documented rollback procedure.

### Layer 7 — Verification and response
- Run JSON/schema validation, static analysis, dependency scanning, secret scanning, and accessibility/performance checks.
- Test offline mode, update recovery, corrupted cache, malformed local storage, and supported mobile browsers.
- Conduct an independent security review and penetration test before claiming a security assurance level.
- Record findings, severity, remediation, and retest results.

## Known limitations that must remain explicit

- No software can honestly be promised to be 100% immune to every attack.
- A static PWA cannot prevent a user with control of their own device/browser from changing local data or game results.
- Client-side obfuscation or anti-debugging is not a substitute for server-side authorization.
- A client-only app cannot safely enforce a globally trusted leaderboard, competitive rewards, or purchases.
- Security headers must be configured for the real production host. GitHub Pages and Cloudflare Pages have different configuration capabilities.

## Release gate

Do not describe TRIVION as "anti-hacker", "unhackable", or penetration-tested until the relevant controls are implemented, tested, and independently reviewed. Use the accurate statement: "TRIVION applies layered security controls and is continuously tested and improved."
