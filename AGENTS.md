# AKASHI APP STUDIO / UNKNOWNWORLD

- 作業前に GitHub の最新 HEAD、ローカルのブランチと未コミット差分を確認し、既存の作業を保全する。main には直接反映しない。LIFE LEVEL は参照・変更の対象外。
- コミット、プッシュ、公開、公開範囲の変更、課金、鍵・トークンの作成は対象と内容について事前承認を得る。CI の配信条件を無断で解除しない。秘密情報・署名鍵を保存、出力、配布しない。
- 画像41点・音楽5曲を再圧縮しない。オフライン動作、アプリID、既存署名鍵、保存キー unknown-world-v01、旧セーブの読み込み・復元を維持する。実ユーザーの保存領域でテストしない。
- バージョンは package.json の 0.N.0 を基準とし、リリース時は releases.json の先頭に履歴を追加し npm run version:sync を実行する。履歴のみを理由にゲームの版を上げない。
- Linux では bash scripts/setup-android.sh の成功後、シェルごとに source "${UW_ROOT:-/workspace/.unknownworld}/env.sh" を実行する。既存鍵の場所を確認する。ライセンス同意の代行や証明書検証の無効化は禁止。
- npm ci --no-audit、npm test、npm run apk で検証する。生成物は dist/ と out/ に限定し、リポジトリ全体を配信しない。変更ファイル、検証範囲、未検証事項、署名の用途を日本語で報告する。
- CI は信頼された preview ブランチを対象とし、定期実行、自己更新ループ、無制限のリトライを追加しない。外部入力をそのままコマンドや Codex の指示にしない。
- 更新用 APK は docs/android-signing.md に従う。Gradle の中間 APK を更新用として渡さない。固定証明書の SHA-256、アプリ ID、versionCode の全確認を必須とし、不一致時は停止する。端末のアプリやデータを削除しない。
