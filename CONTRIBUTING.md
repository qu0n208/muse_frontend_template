# Contributing

## Issue運用

改善事項はIssueで管理します。Issueは「何ができたら閉じるか」が言える単位で
起票し、大きな改善は親IssueとサブIssueに分割します。

- 起票はIssueフォーム（バグ報告 / 改善提案 / 作業タスク）を使います
- 脆弱性の報告は公開Issueに書かず、[SECURITY.md](SECURITY.md) の手順を使います
- DependabotアラートはIssue化しません。計画的な作業（メジャーバージョン移行など）
  だけIssueにします
- ラベルは軸ごとに1つだけ付けます
  - 種別: `type: bug` / `type: enhancement` / `type: chore` / `type: docs` /
    `type: security`
  - 優先度: `priority: P0`（即対応）/ `priority: P1`（次にやる）/
    `priority: P2`（いずれ）
  - 状態: `status: needs-triage` / `status: ready` / `status: blocked` /
    `status: needs-decision`
  - 領域: `area: app` / `area: devcontainer` / `area: ci` / `area: deps` /
    `area: docs`
  - 起源: `source: review`（レビュー指摘由来）。将来 `source: report`
    （情報レポート由来）/ `source: daily-review`（日次レビュー由来）等を
    追加する。起源が通常の手動起票の場合は付けなくてよい
- 進捗はGitHub Projectsボードで Backlog → Ready → In progress → In review →
  Done の順に管理します
- マイルストーンは日付ではなくリリース単位（例: `v1.0`）で切ります
- 週1回のトリアージで新規Issueに種別・優先度・状態を付け、やる・保留・
  見送るを決めます

## ブランチ運用

```
main ← develop ← feature/xxx
```

- `main`: リリース可能な状態を保つ本番ブランチ。直接コミット・直接プッシュは禁止
- `develop`: 開発の統合ブランチ。`feature/xxx` からのPRで取り込む。直接プッシュは禁止
- `feature/xxx`: 個別の実装用ブランチ。`develop` から切り、完了したら `develop` へPRを出す
  - Issueに対応する場合は `feature/<Issue番号>-<内容>` とします
    （例: `feature/3-issue-management`）
  - Issueがない場合は `xxx` に実装内容が分かる短い名前を使います
    （例: `feature/login-form`）
  - 修正系は `fix/xxx`、依存関係更新は Dependabot が自動で作成する
- `develop` から `main` への反映は、リリース時に `develop` → `main` のPRで行う
- 緊急修正（hotfix）は `main` から `fix/xxx` を切り、`main` と `develop` の両方へ反映する

`main` と `develop` はブランチ保護（ルールセット）で、PR必須・CI/CodeQLの
ステータスチェック必須・force push禁止・削除禁止に設定します。

## 開発の流れ

1. Issueを確認し、`develop` から `feature/<Issue番号>-<内容>` を切る
2. 実装し、ローカルで `npm test`、`npm run lint`、`npm run build` を通す
3. `develop` 向けにPRを出す（PRテンプレートの項目を埋め、本文に
   `Closes #<Issue番号>` と書いてIssueと連携する）
4. CI（audit / Lint / ビルド / 依存関係レビュー）と CodeQL が通ったらマージする
5. マージ後は `feature/xxx` ブランチを削除する

## リリース手順

バージョニングは SemVer（`vX.Y.Z`）を使います。`v1.0.0` 未満では、
機能追加・破壊的変更でマイナー（Y）、修正・保守でパッチ（Z）を上げます。

1. リリースするバージョンを決め、対応するマイルストーンのIssueが
   すべて完了していることを確認する
2. `develop` から `feature/release-vX.Y.Z` を切り、`package.json` と
   `package-lock.json` の `version` を `X.Y.Z` に更新して `develop` へPRを出す
3. `develop` → `main` のリリースPRを出す（タイトル例: `release: vX.Y.Z`）。
   本文には含まれる主な変更と、対応するマイルストーンへのリンクを書く
4. 必須チェック（`build` / `analyze` / `dependency-review`）が通ったら、
   マージコミットでマージする（squashしない。`develop` との履歴を保つため）
5. `main` のマージコミットにタグ `vX.Y.Z` を付け、GitHub Releaseを作成する
   - Release notesは自動生成を使い、カテゴリ分けは `.github/release.yml` の
     ラベル設定に従う。冒頭にハイライトを手書きで追記する
   - `CHANGELOG.md` は置かない（GitHub Releaseを正とする）
6. `main` へのpushでCIとCodeQLが成功していることを確認し、
   マイルストーンを閉じる

緊急修正（hotfix）はパッチバージョンを上げ、`main` から切った `fix/xxx` を
`main` へPRし、同じ変更を `develop` へも反映してからタグを付けます。

## コミットメッセージ

Conventional Commits 形式を使います。

```
<type>(<scope>): <summary>
```

- type: `feat` / `fix` / `docs` / `refactor` / `test` / `chore` / `security` / `deps`
- 例: `feat(auth): add login form`, `fix(app): remove missing asset reference`

## セキュリティ

- 秘密情報（トークン、鍵、`.env`）をコミットしないでください。`.gitignore` で除外済みですが、追加前に確認してください
- 脆弱性の報告は [SECURITY.md](SECURITY.md) の手順に従ってください（公開Issueに書かないでください）
- 依存関係の追加・更新はロックファイル（`package-lock.json`）も一緒にコミットしてください
