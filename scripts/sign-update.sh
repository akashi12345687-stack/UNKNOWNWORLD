#!/usr/bin/env bash
# Re-sign only the checked build. No Gradle or npm subprocess receives the signing secrets.
set -euo pipefail
set +x
umask 077
UW_SIGNER_SHA256=$(cat scripts/release-cert.sha256)
: "${UW_STORE_PASSWORD:?Missing store password}"
: "${UW_KEY_PASSWORD:?Missing key password}"
: "${UW_KEY_ALIAS:?Missing key alias}"
: "${UW_VERSION_CODE:?Missing versionCode}"
[[ "$UW_SIGNER_SHA256" =~ ^[a-f0-9]{64}$ ]] || exit 1
[[ "$UW_VERSION_CODE" =~ ^[1-9][0-9]{1,9}$ ]] && (( UW_VERSION_CODE >= 10000 && UW_VERSION_CODE <= 2100000000 )) || exit 1
tmp=$(mktemp -d "${RUNNER_TEMP:-/tmp}/uw-sign.XXXXXXXX")
trap 'rm -f -- "$tmp/key" "$tmp/signed.apk" "$tmp/signed.apk.idsig"; rmdir "$tmp"' EXIT
if [[ -n ${UW_KEYSTORE_B64:-} ]]; then
  printf '%s' "$UW_KEYSTORE_B64" | base64 --decode > "$tmp/key"
  unset UW_KEYSTORE_B64
  UW_KEYSTORE="$tmp/key"
elif [[ ${GITHUB_ACTIONS:-false} == true ]]; then
  echo 'Missing protected keystore' >&2
  exit 1
fi
test -s "${UW_KEYSTORE:?Missing existing keystore}"
actual=$(keytool -exportcert -keystore "$UW_KEYSTORE" -storepass:env UW_STORE_PASSWORD -alias "$UW_KEY_ALIAS" | sha256sum | cut -d' ' -f1)
[[ "$actual" == "$UW_SIGNER_SHA256" ]] || { echo 'Key rejected: unexpected certificate' >&2; exit 1; }
input=${1:-android/app/build/outputs/apk/release/app-release-unsigned.apk}
apksigner sign --ks "$UW_KEYSTORE" --ks-key-alias "$UW_KEY_ALIAS" \
  --ks-pass env:UW_STORE_PASSWORD --key-pass env:UW_KEY_PASSWORD \
  --v4-signing-enabled false --out "$tmp/signed.apk" "$input"
unset UW_STORE_PASSWORD UW_KEY_PASSWORD
version=$(python3 -c 'import json; print(json.load(open("package.json"))["version"].removesuffix(".0"))')
python3 scripts/apk-identity.py "$tmp/signed.apk" --pin "$UW_SIGNER_SHA256" --version "$version" --code "$UW_VERSION_CODE"
python3 scripts/verify-release-assets.py "$tmp/signed.apk"
result="UNKNOWNWORLD-$version-$UW_VERSION_CODE.apk"
mkdir -p out/updates
install -m 600 "$tmp/signed.apk" "out/updates/$result"
(cd out/updates && sha256sum "$result" > "$result.sha256")
if [[ -n ${GITHUB_OUTPUT:-} ]]; then echo "file=$result" >> "$GITHUB_OUTPUT"; fi
