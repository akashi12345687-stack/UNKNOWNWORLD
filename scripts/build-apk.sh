#!/usr/bin/env bash
set -euo pipefail
node scripts/release.cjs
if [[ ! -d android ]]; then npm run android:init; fi
npm run android:sync
(cd android && bash gradlew --no-daemon assembleDebug "$@")
apk=android/app/build/outputs/apk/debug/app-debug.apk
apksigner verify "$apk" > /dev/null
version=$(node -p "require('./package.json').version.slice(0,-2)")
aapt dump badging "$apk" > android/app/build/badging.txt
grep -F "package: name='com.akashi.unknownworld' versionCode='${version#0.}' versionName='$version'" android/app/build/badging.txt
python3 - "$apk" <<'PY'
import sys, zipfile
from pathlib import Path
with zipfile.ZipFile(sys.argv[1]) as z:
    for p in Path("dist/play").rglob("*"):
        if p.is_file():
            assert z.read("assets/public/"+str(p.relative_to("dist/play")))==p.read_bytes(), p
    assert not any(n.endswith((".keystore",".jks",".pem",".env")) for n in z.namelist())
PY
mkdir -p out
cp "$apk" "out/UNKNOWNWORLD-$version-debug.apk"
(cd out && sha256sum "UNKNOWNWORLD-$version-debug.apk" > "UNKNOWNWORLD-$version-debug.apk.sha256")
