#!/usr/bin/env bash
set -euo pipefail
set +x
if [[ -z ${UW_KEYSTORE_B64:-} && -z ${UW_SIGNER_SHA256:-} && -z ${UW_STORE_PASSWORD:-} && -z ${UW_KEY_PASSWORD:-} && -z ${UW_KEY_ALIAS:-} ]]; then
  echo '::warning::No fixed signing key. Update APK withheld.'
  echo '固定署名未登録のため更新用 APK は配布しません。' >> "$GITHUB_STEP_SUMMARY"
  exit 0
fi
test -n "${UW_KEYSTORE_B64:?Incomplete signing configuration}"
bash scripts/sign-update.sh
echo '固定署名 SHA-256、アプリ ID、versionCode の照合に合格しました。' >> "$GITHUB_STEP_SUMMARY"
