# テンプレートからリポジトリを作成する手順

このテンプレートから新しいリポジトリを生成し、初期整備を終えるまでの手順です。
テンプレート生成ではファイルはコピーされますが、リポジトリ設定（ルールセット、
Actions権限、セキュリティ設定など）は引き継がれません。生成後に本手順で
再適用してください。

本手順は、文書だけで生成から初期整備まで完了できることを実証して
初めて確認完了とします。実証が済んでいない場合は未実証として扱い、
実施時に手順と実態が食い違った箇所を本書へ反映してください。
チェック項目は、その時点で実際に判定できる時点に置いています。

## 手順の前提と完了条件

| 項目 | 内容 |
|---|---|
| 開始状態 | テンプレートリポジトリと生成先の名前・公開範囲を決め、生成前である |
| 前提 | GitHub公式資料でテンプレート生成とブランチ履歴の仕様を確認済みである。生成先の設定は引き継がれない |
| 実行場所 | 生成と設定はGitHub、初期整備は生成先をクローンしたWSL／ホストとdevcontainerで実行する |
| 手順 | 本書1〜4節の順に、生成、main作成、設定再適用、初期整備、確認チェックリストを実施する |
| 期待結果 | mainとdevelopが共通祖先を持ち、初期整備PRの必須チェックが成功し、ブラウザで画面が表示できる |
| 停止条件 | 生成直後にmainとdevelopが同一コミットでない、必須チェックが設定できない、または公式仕様と画面表示が食い違う場合は初期整備へ進まない |
| 失敗時の戻し方 | 生成直後で利用者がいない場合は生成先を削除して再生成する。初期整備後は変更前のコミットへ戻す。確認用リポジトリの削除は手作業である |

## 1. リポジトリを生成する

1. GitHubで **Use this template → Create a new repository** を選びます
2. リポジトリ名と公開範囲（Public / Private）を決めます
   - Privateの場合、プランによってはルールセットによる必須チェックの強制や
     Secret scanning / CodeQL が使えないことがあります。必須チェックに
     含まれる `dependency-review` も、Privateではプランによっては
     利用できず、必須チェックが永久に成功しない構成になり得ます。
     利用できない場合は、必須チェックから外すかどうかを判断してください。
     必須チェックを強制したい場合は、公開範囲とプランを先に確認してください
3. **Include all branches にはチェックせず**に作成します
   （デフォルトブランチの `develop` のみが生成されます）
4. 生成直後に、`develop` 先端から `main` ブランチを作成します

> **注意:** Include all branches にチェックすると、生成されたブランチ同士は
> 無関係な履歴になり、ブランチ間でプルリクエストを作成したりマージしたり
> できません。`main` は生成後に `develop` 先端から作成することで、
> 両ブランチが共通祖先を持ち、通常のリリースPR（`develop` → `main`）を
> 作成できる形になります。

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

### ラベル

ラベルはテンプレート生成では引き継がれません。Issueフォーム、CONTRIBUTINGの
ラベル軸、Release notesのカテゴリ（`.github/release.yml`）が前提とする
次のラベルを、Issues → Labels → New label で手作業により作成します。
色は軸ごとに揃えます。説明は空欄で構いません。

| 軸 | ラベル | 色 |
|---|---|---|
| 種別 | `type: bug` / `type: enhancement` / `type: chore` / `type: docs` / `type: security` | `7927c7` |
| 優先度 | `priority: P0` / `priority: P1` / `priority: P2` | `82f641` |
| 状態 | `status: needs-triage` / `status: ready` / `status: blocked` / `status: needs-decision` | `d93f0b` |
| 領域 | `area: app` / `area: devcontainer` / `area: ci` / `area: deps` / `area: docs` | `93f4d9` |
| 起源 | `source: review` | `ba81e4` |

`dependencies` ラベル（色 `0366d6`）はRelease notesのカテゴリとDependabotが
使います。生成先に既にあればそのまま使い、なければ作成します。
ラベル名は大文字小文字を含めて上表どおりにしてください。Issueフォームの
自動付与とRelease notesのカテゴリ分けは、名前の完全一致で判定されます。

### 定期・警告ワークフローの想定状態

- 週次 Security Scan（`.github/workflows/security-scan.yml`）は定期実行
  されます。既知の検出が残っている間は、設計どおり失敗し得ます。
  生成時点の検出件数と内容を生成先側にベースラインとして記録し、
  以後の失敗がベースラインと一致する場合は想定内、件数の増加や
  新規の検出がある場合は新規の問題として扱ってください。
  検出を見えなくする例外で失敗を消すのではなく、ベースラインとの
  差分で新規を捉える運用にしてください
- エージェント／IDE設定の警告ワークフロー
  （`.github/workflows/agent-config-warning.yml`）は警告のみで、
  必須チェックではありません。警告が出た場合は、対象パスが意図した
  ものかを確認してください

## 3. 生成後の初期整備

featureブランチで以下を置き換え、`develop` 向けPRで反映します。

- `README.md`: タイトルと説明を新しいプロジェクト用に書き換え、
  テンプレートとしての使い方・伝播方針の節を削除します。
  コピー元バージョンを記録します（例: `based on muse_frontend_template vX.Y.Z`）
- `package.json`: `name` を新しいプロジェクト名に、`version` を
  初期バージョン（例: `0.1.0`）に変更します。あわせて
  `package-lock.json` も同期します（`npm install --package-lock-only`
  等で、ロックファイル冒頭の `name` / `version` も合わせます）
- `docs/template-usage.md`: 本手順書は生成先では削除します。
  削除する場合は、同じPRで運用文書チェック
  （`scripts/check-operational-docs.mjs` と
  `src/security/operational-docs.test.ts`）の対象からも外します。
  本手順書に置かれた環境境界表もあわせてチェック対象外になります
  （生成先で境界表を維持する場合は、生成先の文書へ移したうえで
  チェック対象に残します）。残す場合は、その判断と理由を記録します
- `AGENTS.md` / `CONTRIBUTING.md` / `SECURITY.md`: リリース手順や
  必須チェックなどテンプレート固有の記述を、生成先の運用に合わせて
  確認します
- `.github/CODEOWNERS`: 所有者を新しいプロジェクトの体制に合わせます
- `LICENSE`: ライセンスと著作権者が新しいプロジェクトに合っているか
  確認します
- Issueフォームの例示など、テンプレート固有の記述が残っていないか
  確認します
- `.devcontainer/devcontainer.json` の `name` / `workspaceFolder` /
  `workspaceMount` と `.devcontainer/Dockerfile` の `WORKDIR` に残る
  テンプレート名を、新しいプロジェクト名に置き換えます
  （VS Codeのウィンドウがどのプロジェクトか判別できるようにするため）
- `index.html` の `<title>` と `src/components/layout.tsx` の表示名を
  新しいプロジェクト名に置き換えます
- 秘密情報・接続先・固有情報はリポジトリに入れず、環境変数等で
  扱います

ローカルにクローンしたら、pre-pushの秘密情報スキャンを有効化します。

```bash
git config core.hooksPath .githooks
```

### ローカル実行の前提

- devcontainerの起動には、Composeとdevcontainerを実行できる
  Dockerエンジンが必要です。WSL内にインストールしたDockerでも、
  Docker DesktopのWSL2統合でも構いません。特定製品を前提にせず、
  製品を選ぶ場合はライセンスと商用利用条件を確認してください
  （Docker Desktopのインストールは必須ではありません）
- VS CodeとDev Containers拡張が必要です。クローンはWSL側のホーム配下など、
  コンテナーへマウントする場所に置いてください
- pre-pushフックはpushを実行する側で動くため、pushする側（ホストやWSL）に
  Node.js（`.nvmrc` のバージョン）が必要です。SSH鍵はdevcontainerへ
  マウントしないため、commit / pushはWSL側のターミナルから行います

実行場所と接続先は次の境界で確認します。同じ固定ポートを複数用途へ
割り当てません。

| 場所 | 動くもの | 接続先 | データ保存先 | 認証情報 |
|---|---|---|---|---|
| Windowsブラウザ | 画面表示 | 開発サーバー `127.0.0.1:5173`、プレビュー `127.0.0.1:4173` | ブラウザ内の表示状態のみ | リポジトリへ保存しない |
| WSL／ホスト | Dockerエンジン、クローン、commit／push、pre-pushフック | GitHub、devcontainer | WSL／ホスト側の作業ディレクトリ | SSH鍵はWSL／ホスト側に置き、devcontainerへマウントしない |
| VS Code（devcontainer接続） | devcontainerへの接続とポート転送 | devcontainer内の開発サーバー `5173` | 作業ディレクトリをマウントして共有 | Dockerソケット、SSH鍵、クラウド認証情報をマウントしない |
| devcontainer | 編集、テスト、開発サーバー | コンテナー内の開発サーバー | マウントされた作業ディレクトリのみ | 秘密情報を置かない |
| GitHub | リポジトリ、Issue、PR、CI、ルールセット | 生成先リポジトリ | Git履歴とリポジトリ設定 | GitHub側の認証とシークレット管理を使う |

- devcontainerは開発サーバーのポート5173を転送します。生成先でCompose等の
  別サーバーを追加する場合は、ホスト側の公開ポートを5173と分けてください
  （同じ番号を使うとVS Codeの転送と競合し、サーバーが起動していても
  ブラウザから開けない状態になります）

## 4. 確認チェックリスト

- [ ] `main` / `develop` の両ブランチがあり、デフォルトブランチが `develop`
- [ ] 生成直後の `main` と `develop` が同一コミットを指し、ツリーが一致して、
      compareでahead／behindがともに0である
      （差分がないため、この時点ではプルリクエストを作成できない）
- [ ] `develop` に最初の差分が入った後、`develop` → `main` の
      プルリクエストが作成可能である
- [ ] ルールセットが両ブランチに適用され、必須チェック4件
      （`build` / `analyze` / `dependency-review` / `e2e`）が設定されている
- [ ] Actions権限が「GitHub作成のみ」、Workflow permissions が
      Read and write、PR作成・承認許可がオフ
- [ ] Dependency graph / Dependabot alerts / Dependabot security updates /
      Secret scanning / Push protection が有効
- [ ] headブランチ自動削除が有効
- [ ] ラベル（種別・優先度・状態・領域・起源と `dependencies`）を作成済みで、
      Issueフォームから起票すると種別と `status: needs-triage` が付く
- [ ] 初期整備PRで必須チェックがすべて成功する
      （`dependency-review` が `Forbidden` の場合は Dependency graph を確認）
- [ ] README・`package.json`・CODEOWNERS・LICENSEが新しいプロジェクト用に
      なっており、`based on` の記録がある
- [ ] `package-lock.json` が `package.json` と同期している
- [ ] `docs/template-usage.md` を削除し、同じPRで運用文書チェックの対象からも
      外した（環境境界表も対象外。残す場合は判断と理由を記録）
- [ ] `AGENTS.md` / `CONTRIBUTING.md` / `SECURITY.md` のテンプレート
      固有記述を生成先の運用に合わせて確認した
- [ ] 週次 Security Scan の生成時点の検出をベースラインとして記録し、
      警告ワークフローが警告のみであることを確認した
- [ ] Privateの場合は `dependency-review` の利用可否を確認し、
      使えない場合は必須チェックから外すかどうかを判断した
- [ ] devcontainerの `name` / `workspaceFolder` / `workspaceMount`、
      Dockerfileの `WORKDIR`、`index.html` のtitle、レイアウト表示名が
      新しいプロジェクト名になっている
- [ ] ローカルでdevcontainerが起動し、開発サーバーが動き、
      ブラウザで実際に画面が表示できる
