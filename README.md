# UNKNOWN WORLD

[開発ポータル](https://akashi12345687-stack.github.io/UNKNOWNWORLD/) · [試遊版](https://akashi12345687-stack.github.io/UNKNOWNWORLD/play/) · [Actions](https://github.com/akashi12345687-stack/UNKNOWNWORLD/actions/workflows/android.yml?query=branch%3Apreview)

[初期設定・署名・配信手順](docs/operations.md) · [Codex の自動化調査](docs/codex.md) · [更新履歴](releases.json)

探索画面で白枠のマスをタップすると、通れる最短経路を歩きます。移動中は停止ボタンまたは Android の戻る操作で中断できます。方向ボタンと矢印キーも使用できます。発見・会話・施設への入場は移動後に選択してください。

## Android デバッグ版

Node.js 20 以上、JDK 21、Android SDK 35、Build Tools 34.0.0 を使用します。
作業コピーには www、scripts、package.json、package-lock.json、capacitor.config.json を含めます。
既存アプリを更新する場合は同じ署名鍵を使用してください。新しい環境が生成するデバッグ鍵では署名が異なることがあります。

```bash
npm ci --no-audit
npm run android:init  # android/ がない初回のみ
npm run android:sync
cd android
bash gradlew assembleDebug
```

npm スクリプトは Android プロジェクトの生成・同期後に package.json の 0.57.0 から versionName 0.57 と versionCode 57 を設定します。出力は android/app/build/outputs/apk/debug/app-debug.apk です。画像と音楽は www/assets から再圧縮せず同梱します。

## 操作テスト

Python の Playwright と /usr/bin/chromium がある環境で、リポジトリ直下から
`python3 tests/explore.py` を実行します。テストには独立したブラウザの保存領域を使います。
Android の戻るイベントは模擬入力です。実機でのシステムバーやジェスチャー操作は別途確認してください。
