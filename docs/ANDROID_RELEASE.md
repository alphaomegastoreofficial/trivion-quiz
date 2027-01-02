# TRIVION Android Release Pipeline

## Current approach

TRIVION is a static bilingual web/PWA game packaged as an Android application with Capacitor. The Android build workflow creates a clean `www/` web bundle from the approved app files, generates exact-size launcher/PWA PNG icons from the existing original TRIVION artwork `assets/icons/IMG_9462.png`, generates the Capacitor Android project, and builds a release Android App Bundle.

- Capacitor packages are pinned to 8.6.0.
- Node.js 22 and Java 21 are used by CI.
- Capacitor 8.6.0 targets Android API 36. Google Play's current requirement for new apps is API 36 or higher, so API 36 exceeds that minimum.
- Minimum Android SDK is 26 (Android 8.0).
- Web assets are copied to `www/` using a strict allowlist. The generated Android project is not copied into the WebView assets.
- The PWA icons are resized from the existing original TRIVION artwork. No replacement logo is drawn.

## Application ID — provisional

Current development ID: `com.alphaomegastore.trivion`.

This is a provisional package identifier for build testing. The final application ID must be confirmed by the project owner before creating the Play Console listing or publishing. Treat the application ID as permanent once the Play listing is created.

## Build workflow

Workflow: `.github/workflows/android-aab.yml`

1. Install the exact npm dependency versions.
2. Generate or refresh `package-lock.json`.
3. Generate PWA/Android icons from the existing original logo artwork.
4. Prepare the `www/` app bundle and verify required files.
5. Generate the native Android project with `npx cap add android`.
6. Synchronize with `npx cap sync android`.
7. Build with `./gradlew bundleRelease`.
8. Verify that the AAB is non-empty and calculate its SHA-256.
9. Upload the AAB and generated Android project as a GitHub Actions artifact.

The build artifact is retained for 14 days. It is a build/test artifact, not a declaration that the app has passed device testing or Play review.

## Signing requirements

The first CI pipeline builds an **unsigned release AAB** unless a protected signing configuration is deliberately added. An unsigned AAB cannot be uploaded to Google Play as a release. Before Play submission:

- Create and securely back up an upload keystore.
- Store the keystore and passwords only in protected GitHub Actions secrets or another approved secret manager.
- Add a signing step that loads the keystore at build time and never writes it to Git or build artifacts.
- Verify the signed AAB certificate fingerprint and keep a secure backup of the upload key.
- Enable Play App Signing in Play Console.

Do not share the keystore, passwords, recovery codes, or private signing material in chat or commit them to the repository.

## Remaining release gates

- Confirm the final application ID.
- Confirm and configure release signing.
- Complete and pass the 8,800-question validation.
- Implement and test the production backend and server-authoritative score model.
- Complete PWA and Android functionality/security tests.
- Perform physical-device testing.
- Complete privacy policy and Play Console declarations.
- Run internal/closed testing before production rollout.
