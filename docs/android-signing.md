# UNKNOWNWORLD の上書き更新

## 端末の確認

1. アプリを削除したり、ストレージを消去したりしない。起動できる場合は設定から JSON を書き出し、端末の外にも保管する。復元確認に実セーブを送付する必要はない。
2. インストール済みの版の元 APK があれば Android SDK の apksigner と aapt を PATH に追加し、リポジトリ直下で `python3 scripts/apk-identity.py 元の.apk` を実行する。調べる対象は競合でインストールできなかった新しいファイルとは異なる。
3. 元の APK がなければ、信頼する PC で Android SDK Platform Tools と Build Tools を用意する。端末で USB デバッグを一時的に有効にして USB で接続し、PC の認証を許可する。Bash で `bash scripts/check-device.sh` を実行する。これはインストール済みの base.apk だけを一時コピーし、署名を表示する。終わったら USB デバッグを無効にする。Windows の場合は PowerShell で次の手順でもよい。

```powershell
$path = (adb shell pm path com.akashi.unknownworld | Where-Object { $_ -match '/base\.apk$' }) -replace '^package:', ''
adb pull $path ./installed-base.apk
apksigner verify --print-certs ./installed-base.apk
aapt dump badging ./installed-base.apk | Select-String '^package:'
```

共有してよい情報は証明書 SHA-256 と versionCode。秘密鍵、秘密のパスワード、実際のセーブは共有しない。アプリ ID は com.akashi.unknownworld のまま。

## 初回の鍵登録

端末に一致する既存の秘密鍵を持っていることが前提。証明書や APK から秘密鍵を復元することはできない。古い Actions ランナーだけに存在した一時鍵で、バックアップもない場合は上書きできない。インストール済みアプリを保持し、先にセーブを保護する。

1. GitHub の Settings → Environments → android-update を作成または選択する。Deployment branches and tags を Selected branches and tags にして、許可するブランチは preview のみとする。タグは許可しない。レビュー担当者と preview の書き込み制限を設定し、外部からのコードを鍵のある環境で実行しない。公開リポジトリでは環境変数のログ出力やワークフローの変更もレビューする。
2. 鍵にアクセスできる信頼済み Linux 環境で、環境の Secrets を管理できる GitHub CLI セッションを使う。新しいトークンをチャットに貼らない。元の APK と鍵をリポジトリ外に置き、`bash scripts/register-signing.sh /安全な場所/既存.keystore /安全な場所/installed-base.apk` を実行する。エイリアスとパスワードは対話入力。証明書不一致、既存設定、ブランチ制約の不備があれば停止する。登録途中に中断した場合は管理者が環境の登録状態を点検する。
3. 登録対象は UW_KEYSTORE_B64、UW_KEY_ALIAS、UW_STORE_PASSWORD、UW_KEY_PASSWORD、UW_SIGNER_SHA256 の5件。GitHub CLI が暗号化して送信する。Base64 自体は暗号化ではない。鍵はチャット、Git、Pages、ログ、成果物に置かない。このスクリプトは既存の独立した鍵ファイル1本を想定する。汎用キーストアやリリース鍵をデバッグ用に流用しない。
4. Actions → UNKNOWNWORLD preview → Run workflow から preview を選ぶ。初回の実行に限らず鍵の公開証明書と署名後の証明書を登録済み SHA-256 と比較する。未登録なら Web 版のみを配信し、部分登録や不一致はビルド失敗とする。過去の debug 成果物は更新に使用しない。
5. APK を展開し、`bash scripts/check-device.sh 更新用.apk` で署名・アプリ ID・版を照合してから、バックアップを確認して通常の更新を行う。端末で競合が出たら削除せず停止する。

## 版管理と保護

端末で使う versionCode は過去の 1、57 を超える必要がある。ローカル検証の既定は 58。Actions は既存 workflow の run_number に 1000 を加算する。同じ実行の再試行は同じ番号になる。新しい版は新規実行で発行する。workflow を作り直す場合は既配布の最大値を確認してからオフセットを調整する。versionName は package.json から取得する。

ローカル検証では npm run apk の中間生成物を配布しない。必要なときは信頼済みの環境で既存の UW_KEYSTORE、UW_KEY_ALIAS、UW_STORE_PASSWORD、UW_KEY_PASSWORD、UW_SIGNER_SHA256、UW_VERSION_CODE を設定し、ビルドと同じ版番号で bash scripts/sign-update.sh を実行する。CI は鍵を署名ステップにのみ渡し、明示した検証済みファイルとその SHA-256 だけを公開する。
