# TRIVION Android Release Signing

**Project:** TRIVION  
**Developer:** Alpha Omega Store  
**Application ID:** `com.alphaomegastore.trivion`

## Current build status

The GitHub Actions workflow currently builds and verifies an **unsigned** Android App Bundle (AAB). A successful unsigned build proves that the web assets can be packaged and that Gradle can produce an AAB; it does not make the artifact eligible for Google Play upload.

Do not rename an unsigned artifact as signed, upload it as a production release, or claim that Play App Signing is configured.

## Required release signing decisions

Before enabling a signed release workflow:

1. Confirm the final application ID and never change it after publishing.
2. Decide whether Google Play App Signing will be used (recommended for Play distribution).
3. Create and securely back up the upload keystore outside the repository.
4. Record the keystore alias and passwords in a trusted password manager.
5. Store the keystore and credentials as protected GitHub Actions secrets; never commit them, paste them into source files, or print them in logs.
6. Restrict who can run the signed release workflow and access its environment.
7. Verify the signing certificate fingerprint and document the recovery/rotation procedure.

## Suggested GitHub Actions secret names

Only add these after the keystore has been created and safely backed up:

- `ANDROID_KEYSTORE_BASE64` — Base64-encoded upload keystore file.
- `ANDROID_KEYSTORE_PASSWORD` — keystore password.
- `ANDROID_KEY_ALIAS` — upload key alias.
- `ANDROID_KEY_PASSWORD` — key password.

These are names only, not configured secrets. Never put secret values in this document, workflow YAML, repository variables, issue comments, or chat messages.

## Signed-build workflow requirements

A future signed workflow should:

- Run only on a deliberate manual release trigger or protected release tag/environment.
- Use least-privilege GitHub Actions permissions.
- Decode the keystore into a temporary runner path with restrictive file permissions.
- Pass signing values to Gradle through environment variables or a temporary untracked properties file.
- Avoid shell tracing and never echo secret values.
- Fail closed when any required secret is missing.
- Build the release AAB and verify its signature with Android build tools.
- Record the AAB SHA-256 checksum.
- Upload only the signed AAB and non-sensitive build metadata.
- Clean up temporary keystore files even if the build fails.

Do not add a signing implementation until the upload key and the intended Play App Signing setup have been confirmed. Do not generate a replacement key casually: losing the upload key can complicate release access and recovery.

## Release verification checklist

- [ ] Final application ID confirmed.
- [ ] Play App Signing decision recorded.
- [ ] Upload keystore securely backed up.
- [ ] Keystore fingerprint recorded and verified.
- [ ] GitHub secrets configured by an authorized repository administrator.
- [ ] Signed release workflow reviewed.
- [ ] Signed AAB signature verified.
- [ ] AAB installed/tested through an appropriate internal testing track.
- [ ] Privacy policy, Data safety, content rating, target audience, and store listing reviewed.
- [ ] Real-device testing completed.
- [ ] Release approval recorded before production rollout.

## Current limitation

The current unsigned CI artifact is a packaging milestone only. It is not a signed Play Store release and does not prove Play Console policy compliance or approval.
