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

The Android project is generated during CI and is ignored by Git. The generated
project and merged release manifest were subsequently inspected from the CI
artifact for run 52881518342 (source commit
`da8291b5be0aa8fe4c4debd5988b07fb2f49f7cf`). The evidence below applies to
that exact build, not automatically to later source changes.

Verified from the generated release manifest:

- Application ID: `com.alphaomegastore.trivion`.
- Version code/name: `1` / `1.0`.
- Minimum SDK: 24.
- Target SDK: 36.
- The manifest declares `INTERNET` plus the AndroidX signature-protected
  dynamic receiver permission; no location, camera, microphone, contacts, or
  storage permission appears in the merged manifest.
- `android:allowBackup` is currently `true`.
- No fixed `screenOrientation` is declared, so the activity is not locked to
  portrait by this manifest.
- The AAB passed the Gradle bundle build, but `jarsigner -verify` reports that
  the AAB is unsigned.

The current backup setting needs an explicit product/privacy decision. App
storage includes local preferences, statistics, leaderboard, and question
history. Decide whether Android backup/restore of this local data is intended
before release; do not silently change it because disabling backup can also
remove expected user-data restoration behavior.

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
- Verify the Android runtime permission prompt and denial/revocation behavior
  on physical devices. The merged manifest currently contains no location
  permission, so the web geolocation feature may not function as expected in
  the packaged Android app until its native permission path is deliberately
  designed and tested.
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

Artifact checks completed:
- The CI artifact contains the generated 192 px and 512 px PNG icon files and
  the packaged question bank.
- The generated merged manifest was inspected; see Section 1 for its
  permissions, SDK levels, backup setting, and orientation behavior.
- The unsigned AAB was extracted and its unsigned state independently confirmed
  with `jarsigner -verify`.

Remaining checks:
- Visually inspect launcher icons and splash screen on physical devices.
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

- The CI workflow builds a release AAB but the inspected artifact is unsigned.
- Inspected artifact: workflow run `52881518342`, artifact
  `trivion-android-release-unsigned-da8291b5be0aa8fe4c4debd5988b07fb2f49f7cf`.
- Extracted AAB SHA-256:
  `7aabfc1b91e5a1489d7cc16fd466ffeeee930320f5aaa8fe5f197e9e360d2013`.
- Generated manifest currently enables Android backup (`allowBackup=true`);
  this is a release decision, not a verified privacy defect.
- The signing procedure is documented separately in
  [ANDROID_RELEASE_SIGNING.md](./ANDROID_RELEASE_SIGNING.md).
- No signing secrets or keystore are configured by this audit.
- No Play Console upload, internal testing, or physical-device certification
  was performed.
- No production deployment or branch merge was performed.

## 6. Required evidence before release

1. Decide and document whether Android backup/restore of local game data is
   intended; update `allowBackup` only after that decision.
2. Confirm app ID, app label, launcher icons, splash screen, and orientation on
   physical devices.
3. Test install, update, offline launch, and uninstall/reinstall on supported
   Android versions and at least one physical device.
4. Decide whether the optional location feature is shipped in Android. If yes,
   implement and test a supported native permission flow; if no, clearly disable
   or explain the unavailable feature in the Android experience.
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
