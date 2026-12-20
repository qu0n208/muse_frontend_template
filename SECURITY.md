# Security Policy（セキュリティポリシー）

> English summary: Only the latest release is supported; older versions
> receive no backports, and fixes ship in the next release. Please report
> vulnerabilities privately via GitHub Private Vulnerability Reporting
> (Security tab → Report a vulnerability), never in a public issue. This
> policy covers this template repository itself; projects generated from
> it need their own policy and settings, and fixes here do not propagate
> to them automatically.

本書は日本語を正とします。

## 対象範囲

本ポリシーは、このテンプレートリポジトリ本体を対象とします。

テンプレートから生成したプロジェクトは別リポジトリであり、本ポリシーの
対象外です。生成先では、各自のセキュリティポリシーを定め、必須チェック、
Dependabot、Private Vulnerability Reporting などのリポジトリ設定を
適用してください（[README の「リポジトリ設定（手動確認）」](README.md)
を参照）。テンプレート側の修正は生成先へ自動的には伝播しません。

## サポート対象バージョン

- サポート対象は**最新リリースのみ**です。
- 旧バージョンへのバックポートは行いません。セキュリティ修正は
  次のリリースで提供します。
- `develop` ブランチは開発版であり、サポート・保証の対象外です。

## 脆弱性の報告方法

脆弱性は公開 Issue に書かず、GitHub の Private Vulnerability
Reporting で報告してください（Security タブ → Report a vulnerability）。

報告には、可能な範囲で次の情報を含めてください。

- 再現手順（対象バージョン・環境を含む）
- 影響範囲（何が起きるか、どの条件で起きるか）
- 既知の回避策があればその内容

受領後は数日以内を目安に受領連絡を行い、対応方針（修正リリースの
見通し等）をお知らせします。修正が公開されるまでは、詳細の公開を
控えていただくようお願いします。

## 秘密情報の混入を発見した場合

API キー等の秘密情報がこのリポジトリに混入しているのを見つけた場合も、
公開せず Private Vulnerability Reporting で報告してください。報告や
公開の場に検出値そのものを書かないでください。対応では、値の失効・
ローテーションを最優先します。

## セキュリティ対策の概要

このリポジトリでは、次の対策を組み合わせています。詳細は
[README](README.md) を参照してください。

- 秘密情報スキャン（secretlint）をローカル pre-push と CI 必須チェックの
  二段構えで実行し、スキャナ不在・異常時も止める fail-closed 運用。
  検出値はマスクされ、報告に出しません。
- CodeQL と依存関係レビュー（dependency-review）を PR の必須チェック化。
- Dependabot による npm・Docker・GitHub Actions の更新確認。
- 新規依存は公開後7日ルール（クールダウン）と `ignore-scripts` で
  サプライチェーンリスクを抑えます。
- GitHub Actions はコミット SHA で固定し、トークン権限を最小化。
- 開発コンテナーはワークスペースのみをマウントする least privilege 構成。

生成先プロジェクトでも、依存関係・開発コンテナーのベースイメージ・
GitHub Actions のピン留めを最新に保ち、README の本番用ヘッダー一覧を
適用してください。
