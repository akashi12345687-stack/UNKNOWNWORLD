#!/usr/bin/env bash
# Test the verification gate without giving the test suite access to a fixed private key.
set -euo pipefail
apk=android/app/build/outputs/apk/debug/app-debug.apk
version=$(node -p "require('./package.json').version.slice(0,-2)")
check=(python3 scripts/apk-identity.py "$apk")
info=$("${check[@]}")
pin=${info##*=}
"${check[@]}" --pin "$pin" --code "${UW_VERSION_CODE:-58}" --version "$version"
if "${check[@]}" --pin "$(printf '%064d' 0)" >/dev/null 2>&1; then exit 1; fi
if "${check[@]}" --installed "$apk" >/dev/null 2>&1; then exit 1; fi
if "${check[@]}" --code 57 >/dev/null 2>&1; then exit 1; fi
echo 'Correct metadata accepted. Wrong certificate, equal version and wrong code refused.'
