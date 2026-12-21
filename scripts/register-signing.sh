#!/usr/bin/env bash
# Operator-only command. Run in a trusted shell, never in Actions.
set -euo pipefail
set +x
[[ -z ${GITHUB_ACTIONS:-} && $# == 2 ]] || { echo 'Usage: bash scripts/register-signing.sh EXISTING_KEYSTORE ORIGINAL_INSTALLED.apk' >&2; exit 1; }
repo=akashi12345687-stack/UNKNOWNWORLD
environment=android-update
ks=$1
test -s "$ks"
test -s "$2"
# Use the trusted installed APK as an independent source of the expected pin.
info=$(python3 scripts/apk-identity.py "$2")
echo "$info"
pin=${info##*=}
[[ $pin =~ ^[a-f0-9]{64}$ ]] || exit 1
gh api "repos/$repo/environments/$environment" --jq '.deployment_branch_policy.custom_branch_policies' | grep -qx true
policies=$(gh api "repos/$repo/environments/$environment/deployment-branch-policies" --jq '.total_count, (.branch_policies[] | .name)')
[[ $policies == $'1\npreview' ]] || { echo 'Restrict the environment to the preview branch only.' >&2; exit 1; }
# Do not rotate a configured environment silently.
names=$(gh secret list -R "$repo" --env "$environment" --json name --jq '.[].name')
if grep -q '^UW_' <<<"$names"; then echo 'Existing signing settings detected. Review manually.' >&2; exit 1; fi
read -rp 'Existing signing alias: ' alias
read -rsp 'Keystore password: ' UW_STORE_PASSWORD; echo
read -rsp 'Key password (empty = same): ' keypass; echo
: "${keypass:=$UW_STORE_PASSWORD}"
export UW_STORE_PASSWORD
actual=$(keytool -exportcert -keystore "$ks" -storepass:env UW_STORE_PASSWORD -alias "$alias" | sha256sum | cut -d' ' -f1)
[[ $pin == "$actual" ]] || { echo 'Certificate mismatch. No secrets uploaded.' >&2; exit 1; }
export -n UW_STORE_PASSWORD
register() { gh secret set "$1" -R "$repo" --env "$environment"; }
printf %s "$pin" | register UW_SIGNER_SHA256
printf %s "$alias" | register UW_KEY_ALIAS
printf %s "$UW_STORE_PASSWORD" | register UW_STORE_PASSWORD
printf %s "$keypass" | register UW_KEY_PASSWORD
base64 -w0 "$ks" | register UW_KEYSTORE_B64
echo 'Registered matching signing material in android-update.'
