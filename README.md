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
