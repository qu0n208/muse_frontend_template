# frontend-app-template

React + TypeScript + Vite の基礎的なフロントエンドアプリケーションの土台です。

## セットアップ

```bash
npm install
npm run dev
```

## スクリプト

- `npm run dev` — 開発サーバー起動
- `npm run build` — 型チェック＋本番ビルド
- `npm run lint` — Lint（oxlint）
- `npm run preview` — ビルド結果のプレビュー

## ディレクトリ構成

```
src/
  components/  再利用可能なUIコンポーネント
  pages/       画面単位のコンポーネント
  hooks/       カスタムフック
  lib/         ユーティリティ・APIクライアント等
  assets/      画像等の静的アセット
  styles/      共通スタイル
  App.tsx      ルートコンポーネント
  main.tsx     エントリーポイント
```

## 開発コンテナー

VS Code の Dev Containers 拡張で「Reopen in Container」を選ぶと、`.devcontainer/` の定義でコンテナーが起動します。

- マウントされるのはこの作業ディレクトリのみで、ホスト側の他のディレクトリには影響しません
- コンテナー内は非rootユーザー（node）で作業します
- 依存関係（node_modules）はコンテナー側でインストールされます
- 開発サーバーのポート5173が転送されます
