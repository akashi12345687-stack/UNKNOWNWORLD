#!/usr/bin/env bash
set -euo pipefail
node scripts/release.cjs
if [[ ! -d android ]]; then npm run android:init; fi
npm run android:sync
(cd android && bash gradlew --no-daemon assembleRelease "$@")
apk=android/app/build/outputs/apk/release/app-release-unsigned.apk
version=$(node -p "require('./package.json').version.slice(0,-2)")
aapt dump badging "$apk" > android/app/build/badging.txt
grep -F "package: name='com.akashi.unknownworld' versionCode='${UW_VERSION_CODE:-10000}' versionName='$version'" android/app/build/badging.txt
python3 scripts/verify-release-assets.py "$apk"
