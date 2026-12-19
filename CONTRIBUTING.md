# Contributing

## ブランチ運用

```
main ← develop ← feature/xxx
```

- `main`: リリース可能な状態を保つ本番ブランチ。直接コミット・直接プッシュは禁止
- `develop`: 開発の統合ブランチ。`feature/xxx` からのPRで取り込む。直接プッシュは禁止
- `feature/xxx`: 個別の実装用ブランチ。`develop` から切り、完了したら `develop` へPRを出す
  - `xxx` は実装内容が分かる短い名前（例: `feature/login-form`, `feature/fix-header-layout`）
  - 修正系は `fix/xxx`、依存関係更新は Dependabot が自動で作成する
- `develop` から `main` への反映は、リリース時に `develop` → `main` のPRで行う
- 緊急修正（hotfix）は `main` から `fix/xxx` を切り、`main` と `develop` の両方へ反映する

`main` と `develop` はブランチ保護（ルールセット）で、PR必須・CI/CodeQLの
ステータスチェック必須・force push禁止・削除禁止に設定します。

## 開発の流れ

1. `develop` から `feature/xxx` を切る
2. 実装し、ローカルで `npm run lint` と `npm run build` を通す
3. `develop` 向けにPRを出す（PRテンプレートの項目を埋める）
4. CI（audit / Lint / ビルド / 依存関係レビュー）と CodeQL が通ったらマージする
5. マージ後は `feature/xxx` ブランチを削除する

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
