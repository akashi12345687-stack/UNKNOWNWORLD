#!/usr/bin/env bash
# Read only the installed base APK. Never access the app's private files.
set -euo pipefail
umask 077
dir=$(mktemp -d)
trap 'rm -f -- "$dir/base.apk"; rmdir "$dir"' EXIT
base=$(adb shell pm path com.akashi.unknownworld | tr -d '\r' | sed -n 's/^package:\(.*\/base.apk\)$/\1/p')
[[ "$base" == /* && "$base" != *$'\n'* ]] || { echo 'Connect one authorized Android device with UNKNOWNWORLD installed.' >&2; exit 1; }
adb pull "$base" "$dir/base.apk" >/dev/null
python3 scripts/apk-identity.py "$dir/base.apk"
if [[ $# -eq 1 ]]; then
  python3 scripts/apk-identity.py "$1" --installed "$dir/base.apk"
fi
