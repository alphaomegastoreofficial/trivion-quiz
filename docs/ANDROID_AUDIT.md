# TRIVION Android Audit

Status: source-level review of the `feature/trivion-playstore-release` branch.
This document records what is verifiable from tracked source. It is not a device
test, a full Android manifest review, or a Play Console compliance assessment.

## 1. Capacitor configuration

Verified in `capacitor.config.json`:

- Application ID: `com.alphaomegastore.trivion`.
- Display name: `TRIVION`.
- Web asset directory: `www`.
- Android URL scheme: `https`.
- Splash screen auto-hide is enabled.

The Android project is generated during CI and is ignored by Git. Therefore the
final merged Android manifest, Gradle-resolved SDK values, and generated plugin
permissions must be inspected from the actual CI artifact before release. They
cannot be confirmed from the tracked source alone.

## 2. Permissions and location behavior

The tracked Capacitor configuration does not declare a custom permission list.
The web app includes an optional location feature:

- Location access starts only after the player presses the location button.
- The page displays latitude, longitude, estimated accuracy, and update time.
- It uses `navigator.geolocation.watchPosition` with high-accuracy mode.
- The watch is stopped when the player presses the stop button or the page is
  hidden/unloaded.
- The location is not written to the app's local statistics or leaderboard by
  the reviewed code, and no location upload endpoint is present in this app code.

Release checks still required:
- Inspect the generated Android manifest and confirm only necessary permissions
  are present.
- Verify the Android runtime permission prompt and denial/revocation behavior
  on physical devices.
- Decide whether continuous high-accuracy location watching is justified. It is
  not required for core quiz gameplay and can increase battery use.
- Ensure the Play Store Data safety form accurately reflects actual behavior and
  all included SDKs.

Do not add location permissions to the Android manifest unless the location
feature is retained and its runtime behavior has been tested.

## 3. Web asset packaging and offline behavior

Verified in `scripts/prepare-capacitor-web.mjs`:

- The script generates 192 px and 512 px PNG icons from the checked-in
  `assets/icons/IMG_9462.png` source.
- It recreates the generated `www` directory and copies the app shell, source,
  question data, and assets.
- It checks the presence of the required HTML, manifest, service worker,
  JavaScript, CSS, question-bank, and icon files.

Verified in `service-worker.js`:

- The cache uses an explicit same-origin application-shell allowlist.
- Responses are rejected from cache when status, redirect, origin/scope, or MIME
  checks fail.
- Old TRIVION cache versions are removed on activation.
- Question data is fetched network-first with cached offline fallback.

Remaining checks:
- Confirm the generated icon files are present and visually correct in the
  actual AAB.
- Test first launch with network, then airplane mode, app relaunch, and upgrade
  from an older installed version.
- Verify that a failed first-time precache produces a recoverable user
  experience rather than leaving an unusable offline installation.
- Verify external font loading failure does not impair layout or readability.

## 4. Gameplay source review relevant to Android

The reviewed app code includes:
- 11 configured categories and runtime creation of any category buttons missing
  from the initial HTML.
- Bilingual question rendering.
- Standard, no-time-limit, and flexible timer modes.
- Absolute-deadline timer calculation to reduce background-tab timer extension.
- Answer locking, timeout handling, explanation display, and guarded progression.
- Local statistics and leaderboard storage with basic type/range filtering.

Source review is not proof of correct behavior on Android WebView. Test timer
suspension/resume, rapid answer taps, background/foreground transitions, back
navigation, rotation policy, and low-memory process recreation on real devices.

## 5. Release status and blockers

- The CI workflow builds a release AAB but the current artifact is unsigned.
- The signing procedure is documented separately in
  [ANDROID_RELEASE_SIGNING.md](./ANDROID_RELEASE_SIGNING.md).
- No signing secrets or keystore are configured by this audit.
- No Play Console upload, internal testing, or physical-device certification
  was performed.
- No production deployment or branch merge was performed.

## 6. Required evidence before release

1. Inspect the generated `AndroidManifest.xml` and resolved target/min SDK
   values from the exact release artifact.
2. Confirm app ID, app label, launcher icons, splash screen, and orientation.
3. Test install, update, offline launch, and uninstall/reinstall on supported
   Android versions and at least one physical device.
4. Test optional location permission grant, denial, revocation, and stop.
5. Test gameplay timing, scoring, answer progression, persistence, and recovery
   after process interruption.
6. Produce a signed AAB through a protected release workflow and verify its
   signature and checksum.
7. Complete Play Console policy, privacy, content-rating, and Data safety
   declarations based on the final shipped behavior.

## Audit conclusion

The tracked Capacitor configuration and web packaging pipeline provide a
reasonable build foundation, but the Android audit remains **partially
verified**. Generated manifest inspection, signed artifact verification,
physical-device testing, and Play Console checks are release blockers. No claim
of Android or Play Store readiness should be made until those checks have
evidence.
