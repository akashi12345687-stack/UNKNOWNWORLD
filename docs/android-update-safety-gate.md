# Android update safety gate — 2026-12-21

Base: e2a19b8d0d750c41f463137c4c5637768d196a14 (v0.56).
Stage: quality assurance / migration baseline. Next: programming after approval of signing strategy.

## Observed
- android.yml is manual dispatch, generates Android project on a fresh runner, builds assembleDebug; no persistent signing configuration is visible.
- Capacitor appId is com.akashi.unknownworld, webDir is www.
- game.js uses localStorage key unknown-world-v01 and legacy exploration key suffix .explore31. Backup code includes found35.
- Baseline workflow 50778510244 succeeded; artifact 17428425740. This is not proof of update compatibility.

## Release gate (not yet executed)
1. On installed v0.56, create non-sensitive test progress and export backup outside app storage. Verify file is readable and contains expected progress; never commit it.
2. Compare signing certificate SHA-256 of installed baseline APK and candidate using apksigner verify --print-certs. Confirm same appId and non-decreasing versionCode. If certificate differs, STOP; do not uninstall or clear data.
3. Obtain user approval for persistent signing strategy. Keep keystore and passwords outside repository; no secret values in logs or artifacts. If baseline signing key is unavailable, plan a one-time backup/restore migration with explicit approval.
4. Install candidate over baseline without uninstalling. Check progress, exploration, journal, settings, companions and inventory against recorded values. Restart and repeat.
5. In airplane mode after force stop, launch, walk, interact, play bundled music, save, restart and restore a test backup. Check Android file export/import actually works, not merely browser download behavior.
6. Test malformed backup and storage failure: original progress must remain intact. Record device, Android version, APK hash, certificate fingerprint, commit and pass/fail; never publish personal save data.
7. Only after all gates pass, request merge and distribution approval.

No code, art, audio, signing configuration or existing files changed in this QA step. No real-device tests executed. Reference art not inspected in this step.
