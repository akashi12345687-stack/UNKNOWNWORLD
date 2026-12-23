#!/usr/bin/env bash
set -euo pipefail

apk=$1
expected=$2
[[ "$expected" =~ ^[a-f0-9]{64}$ ]]
test -f "$apk" && test ! -L "$apk"
printf '%s  %s\n' "$expected" "$apk" | sha256sum --strict --check
