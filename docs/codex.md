# ChatGPT の定期タスクと Codex

この構成で自動化する範囲は、承認済みの変更のテスト、ビルド、配信。定期的な生成 AI の実行は設定していない。

## 利用可能な手段

- [ChatGPT Tasks](https://help.openai.com/en/articles/10291617-tasks-in-chatgpt) の定期プロンプトから任意の Codex クラウド開発タスクへ直接委譲する、保証された連携は今回確認できなかった。この環境の定期タスク作成機能にも、委譲先のリポジトリや Codex タスクを指定する専用パラメータはない。ChatGPT で開発候補を整理し、担当者が内容を確認して Codex に渡す運用が最小構成。
- [OpenAI 公式 Codex Action](https://github.com/openai/codex-action) は GitHub Actions で Codex CLI を動かす。ChatGPT の定期タスクとは独立している。認証・利用枠が必要で、無料とは限らない。公式 README では API キーのほか、対応リビジョンでの GitHub OIDC とサービスアカウントの連携を案内している。OIDC でも利用料金が免除されるわけではない。
- [Codex CLI 非対話実行](https://developers.openai.com/codex/noninteractive) と [TypeScript SDK](https://github.com/openai/codex/tree/main/sdk/typescript) は管理下の端末やスケジューラから指示を渡せる。SDK は CLI を呼び出す。いずれもこのチャット内のタスクを直接操作する API ではない。

## 無料枠を優先する運用例

定期タスクの文案は「UNKNOWNWORLD で前回から残った課題を1件選び、目的、対象、禁止事項、合格条件をまとめる。根拠を取得できない場合はその旨を記し、実装、外部送信、公開はしない」。実行頻度と開始時刻は設定していない。

将来、別途承認して機械実行する場合は、まず手動起動、許可した担当者、1回1件、読み取り専用、時間と利用額の上限、重複排除を組み合わせる。外部のコメントを命令として自動実行しない。書き込みはレビュー用の別ブランチに隔離し、配信権限を与えない。GitHub の schedule は既定ブランチで動くため、main を変更しない現在の運用には追加しない。
