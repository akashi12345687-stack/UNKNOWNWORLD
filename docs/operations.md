# UNKNOWNWORLD 開発と配信の運用

## 一度だけ行う設定

[Pages 設定](https://github.com/akashi12345687-stack/UNKNOWNWORLD/settings/pages) で Build and deployment の Source を GitHub Actions にする。Actions と github-pages 環境で preview からの配信を許可する。main の反映やトークンの登録は不要。配信先は公開される。

[preview の実行一覧](https://github.com/akashi12345687-stack/UNKNOWNWORLD/actions/workflows/android.yml?query=branch%3Apreview) から最新実行を開く。Pages を後から有効化した場合は Re-run all jobs を1回選ぶ。Run workflow を使う場合はブランチを必ず preview にする。publish の警告は未配信を意味する。緑色の判定だけで公開成功と判断せず、deployment の URL と表示版を確認する。

- ポータル https://akashi12345687-stack.github.io/UNKNOWNWORLD/
- 試遊 https://akashi12345687-stack.github.io/UNKNOWNWORLD/play/
- ブラウザ内の保存はオリジンごと。別の GitHub Pages プロジェクトも同じホストなら保存領域を共有する。実名や秘密を記録しない。Web 版と Android 版は自動同期されない。移行前にバックアップを取り、移行先で読み込む。

## 変更の流れ

1. 最新の preview を起点に作業する。main は変更しない。バージョンを上げるときだけ package.json の version を 0.N.0 にし、releases.json の先頭に 0.N の履歴を加え、npm run version:sync を実行する。過去の履歴の版は書き換えない。
2. Linux x86_64、Node.js 20 以上、Python 3.12、curl、unzip、tar、flock、システムまたは Temurin の Java 信頼ストアを使う。クラウドでは bash scripts/setup-android.sh を実行し、各シェルで source /workspace/.unknownworld/env.sh を実行する。他の環境では UW_ROOT に専用の絶対パスを指定する。既存の SDK 同意記録は UW_LICENSE_DIR で参照できる。規約を確認して承諾済みの場合のみ UW_ACCEPT_ANDROID_LICENSES=1 を使う。ログは UW_ROOT の logs、終了結果は status に残る。
3. npm ci --no-audit、python3 -m pip install playwright==1.55.0、python3 -m playwright install chromium、npm test、npm run apk の順で検証する。Web 生成だけなら npm run web。dist/ をローカルで配信して確認する場合は python3 -m http.server 4173 --bind 127.0.0.1 --directory dist を使う。
4. 承認された preview への push でテスト、APK 検証、Pages 配信が順次動く。docs、README、AGENTS だけの変更は自動実行の対象外。配信対象は dist/ の HTML、CSS、JS、検証済み素材だけ。実データ、鍵、ログ、環境ファイルは含めない。
5. ポータルは配信版の実行と APK のリンクを持つ。失敗した新しい実行は Actions 一覧で確認する。APK は GitHub にログインして7日以内に取得する。期限切れ時は最新 preview で再実行する。復旧には既知の良好な変更を新しいコミットとして preview に反映する。古いコミットの再実行は公開されない。

## 署名鍵とセーブ

- GitHub の標準ランナーで毎回生成される検証用デバッグ署名は一時的。既存の端末にそのまま上書きしない。インストールに失敗しても先にアンインストールしない。削除すると端末内の記録が消える場合がある。
- 過去の初回検証版と環境改善後の版では証明書が異なる。端末に入っている版の元 APK と更新候補を apksigner verify --print-certs で照合する。署名証明書の SHA-256 とアプリ ID が一致すること、versionCode が下がらないことが必要。更新用ビルドでは既存鍵がない場合に新しい鍵で代替しない。
- 既存鍵はリポジトリの外で管理し、所有者が暗号化したバックアップを別媒体に保管する。パスワードは別の保管庫で管理する。鍵をチャット、Git、Pages、Actions のログや成果物に送らない。この構成では既存鍵を CI に渡さない。永続署名を自動化するときは別途承認を取り、承認制の専用環境と秘匿ストレージを使い、証明書が違えば停止する。
- バックアップ JSON や日誌は個人情報を含む可能性がある。CI の入力は合成データに限る。実機更新は事前の書き出しと復元テストを行う。

## 利用量

公開リポジトリの GitHub 標準 Linux ランナーを使い、並列実行を1本に制限する。準備・テスト・ビルドは20分、配信は5分で停止する。新しい実行で古い実行を中止する。定期実行、再帰的な push、自動再試行は行わない。APK は7日、配信用アーカイブは1日で失効する。月間の総実行回数を保証する仕組みではないため、Actions の請求・利用量を確認し、有料の追加枠を有効にしない。非公開化時はこのジョブを起動しない。
