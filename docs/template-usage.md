# テンプレートからリポジトリを作成する手順

このテンプレートから新しいリポジトリを生成し、初期整備を終えるまでの手順です。
テンプレート生成ではファイルはコピーされますが、リポジトリ設定（ルールセット、
Actions権限、セキュリティ設定など）は引き継がれません。生成後に本手順で
再適用してください。

## 1. リポジトリを生成する

1. GitHubで **Use this template → Create a new repository** を選びます
2. リポジトリ名と公開範囲（Public / Private）を決めます
   - Privateの場合、プランによってはルールセットによる必須チェックの強制や
     Secret scanning / CodeQL が使えないことがあります。必須チェックを
     強制したい場合は、公開範囲とプランを先に確認してください
3. **Include all branches** にチェックして作成します
   （`main` と `develop` の両方を引き継ぐため）

## 2. リポジトリ設定を再適用する

生成直後に、以下を設定します。設定が揃う前にPRを作成すると、必須チェックが
失敗したり、強制されないままマージできてしまったりします。

### ブランチとルールセット

- Settings → General → Default branch を `develop` にします
- Settings → Rules → Rulesets で、`main` と `develop` の両方に
  ルールセットを作成します
  - Require a pull request before merging（承認数は運用に合わせて設定）
  - Require status checks to pass: `build` / `analyze` /
    `dependency-review` / `e2e`
  - Block force pushes
  - Restrict deletions
- Settings → General → Pull Requests で
  **Automatically delete head branches** を有効化します

### Actions権限

- Settings → Actions → General → Actions permissions は
  **Allow actions created by GitHub** にします
  （このテンプレートのワークフローはGitHub作成のアクションのみで構成しています）
- Workflow permissions は **Read and write permissions** にします
  （各ワークフローが `permissions:` でトークンを最小権限に絞ります）
- **Allow GitHub Actions to create and approve pull requests** は
  オフのままにします

### セキュリティ設定

Settings → Advanced Security で、以下を有効化します。

- **Dependency graph**
- **Dependabot alerts**
- **Dependabot security updates**
- **Secret scanning**
- **Push protection**

> **注意:** Dependency graph が有効化されていないと、
> `dependency-review` チェックが `Forbidden` で失敗します。
> コードや依存関係の問題ではなく設定の問題です。失敗した場合はまず
> Dependency graph の有効状態を確認し、有効化後にジョブを Re-run
> してください。

CodeQLはリポジトリ内のワークフロー（`.github/workflows/codeql.yml`）で
実行されるため、Advanced Security側で新規にセットアップしないでください
（Default setupとAdvanced setupが競合します）。

Dependabotのバージョン更新は `.github/dependabot.yml` で設定済みです。
生成直後に更新PRが作成されることがありますが、初期整備PRとは分けて
扱ってください。

## 3. 生成後の初期整備

featureブランチで以下を置き換え、`develop` 向けPRで反映します。

- `README.md`: タイトルと説明を新しいプロジェクト用に書き換え、
  テンプレートとしての使い方・伝播方針の節を削除します。
  コピー元バージョンを記録します（例: `based on muse_frontend_template vX.Y.Z`）
- `package.json`: `name` を新しいプロジェクト名に、`version` を
  初期バージョン（例: `0.1.0`）に変更します
- `.github/CODEOWNERS`: 所有者を新しいプロジェクトの体制に合わせます
- `LICENSE`: ライセンスと著作権者が新しいプロジェクトに合っているか
  確認します
- Issueフォームの例示など、テンプレート固有の記述が残っていないか
  確認します
- 秘密情報・接続先・固有情報はリポジトリに入れず、環境変数等で
  扱います

ローカルにクローンしたら、pre-pushの秘密情報スキャンを有効化します。

```bash
git config core.hooksPath .githooks
```

## 4. 確認チェックリスト

- [ ] `main` / `develop` の両ブランチがあり、デフォルトブランチが `develop`
- [ ] ルールセットが両ブランチに適用され、必須チェック4件
      （`build` / `analyze` / `dependency-review` / `e2e`）が設定されている
- [ ] Actions権限が「GitHub作成のみ」、Workflow permissions が
      Read and write、PR作成・承認許可がオフ
- [ ] Dependency graph / Dependabot alerts / Dependabot security updates /
      Secret scanning / Push protection が有効
- [ ] headブランチ自動削除が有効
- [ ] 初期整備PRで必須チェックがすべて成功する
      （`dependency-review` が `Forbidden` の場合は Dependency graph を確認）
- [ ] README・`package.json`・CODEOWNERS・LICENSEが新しいプロジェクト用に
      なっており、`based on` の記録がある
- [ ] ローカルでdevcontainerが起動し、開発サーバーが動く
