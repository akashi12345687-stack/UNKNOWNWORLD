# UNKNOWN WORLD

[開発ポータル](https://akashi12345687-stack.github.io/UNKNOWNWORLD/) · [試遊版](https://akashi12345687-stack.github.io/UNKNOWNWORLD/play/) · [Actions](https://github.com/akashi12345687-stack/UNKNOWNWORLD/actions/workflows/android.yml?query=branch%3Apreview)

[初期設定・署名・配信手順](docs/operations.md) · [Codex の自動化調査](docs/codex.md) · [更新履歴](releases.json)

探索画面で白枠のマスをタップすると、通れる最短経路を歩きます。移動中は停止ボタンまたは Android の戻る操作で中断できます。方向ボタンと矢印キーも使用できます。発見・会話・施設への入場は移動後に選択してください。

## Android の更新

[署名の照合と GitHub Environment への既存鍵の登録手順](docs/android-signing.md)

Node.js 20 以上、JDK 21、Android SDK 35、Build Tools 34.0.0 で npm ci と npm run apk を実行する。生成された中間 APK は検証用。更新用の配布対象は固定証明書、アプリ ID、版の検査に合格した out/updates/ 以下のファイルだけ。競合した場合はアンインストールしない。

## 操作テスト

Python の Playwright と /usr/bin/chromium がある環境で、リポジトリ直下から
`python3 tests/explore.py` を実行します。テストには独立したブラウザの保存領域を使います。
Android の戻るイベントは模擬入力です。実機でのシステムバーやジェスチャー操作は別途確認してください。
