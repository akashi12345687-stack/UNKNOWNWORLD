# UNKNOWN WORLD 固定署名版の運用

初回導入前に既存アプリを削除しない。新しい署名の APK は旧ビルド5に上書きできない。署名、素材、起動設定を検証した初回 APK を確保してから、端末の移行を判断する。以降は同じ鍵と増加する versionCode で更新する。

公開証明書の指紋は scripts/release-cert.sha256 に固定する。パスワード付き PKCS#12 原本と照合済みの控えはリポジトリ外に置く。控えを別の信頼済みストレージに保管し、パスワードは別のパスワード管理先に保管する。GitHub Secrets をバックアップの代わりにしない。

GitHub の android-update Environment で許可ブランチを studio/v058-fixed-signing に限定する。信頼できる管理者の端末で以下を実行する。シェルのトレースを解除して実行し、キーやパスワードをログに出さない。

```bash
set +x
repo=akashi12345687-stack/UNKNOWNWORLD
base64 -w0 "$UW_LOCAL_KEYSTORE" | gh secret set UW_KEYSTORE_B64 -R "$repo" --env android-update
gh secret set UW_STORE_PASSWORD -R "$repo" --env android-update < "$UW_LOCAL_PASSWORD_FILE"
```

この版のワークフローを studio/v058-fixed-signing に置く。成功時にのみ署名済み APK と SHA-256 を実行成果物へ保存する。Pages への配信は含まない。ローカル初回版の versionCode は 10000、検証用の次版は 10001、CI は 11000 + run_number。同じ実行の再試行は同じ番号を使う。配布後は番号を下げない。ワークフローを作り直す場合は既配布の最大値を先に照合する。

ローカルでは SDK 環境を読み込み npm ci、npm run apk を実行する。初回取得時は Google Maven に接続できる環境を使う。初回ビルドを成功させた後にオフラインビルドを試す。署名はビルド後に scripts/sign-update.sh で行う。CI と同じ証明書、起動先、素材を検査する。

ノベル版の「記録のコピー・読込」と旧RPG版のソースは従来どおり保持する。

Secrets の登録と環境のブランチ制限の確認後、リポジトリの Actions 変数 UW_ENABLE_SIGNING を true にする。それまでは未署名ビルドの検証のみを実行する。未署名 APK のアップロードと署名は行わない。既定ブランチにこのワークフローがない場合は、専用ブランチへの次の push で起動する。

## ビルドと署名の分離

ビルドジョブは署名環境や Secrets を参照しない。未署名 APK は実行単位で1日保持される Actions 成果物となる。公開リポジトリではこの中間 APK も公開範囲に入るため、配布には署名済み成果物を選ぶ。

署名ジョブは同じ実行の成果物 ID を指定し、ビルド出力の SHA-256 が一致した場合にだけ進む。対象コミットから検証用のファイルを取得し、ランナーに導入済みの Android Build Tools 35.0.0 を使用する。署名ジョブで npm や Gradle は実行しない。SHA-256 は転送時の同一性を検査する。ビルド自体を信頼できるように、専用ブランチの書き込み権限とワークフロー変更のレビューも管理する。

固定署名の有効化前に、専用ブランチへの書き込みを信頼する担当者に限定する。使用できる場合は android-update の必須レビューを設定し、対象コミットを承認する。

署名を有効にする前でも、専用ブランチへの push で作成された実行の Build unsigned release ステップとジョブの概要から実ビルドを確認できる。
