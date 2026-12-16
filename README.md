# AI Cloud Workspace

特定のAIモデルに依存せず、複数のモデルを利用できるクラウド実行型Webアプリケーションです。

## Requirements

- Node.js 24
- pnpm 10

## Development

```bash
corepack enable
pnpm install
pnpm dev
```

開発サーバーは <http://localhost:3000> で起動します。

## Quality checks

```bash
pnpm check
pnpm build
pnpm run build:vinext
```

- `pnpm typecheck`: TypeScriptの型検査
- `pnpm lint`: Oxlintによる静的解析
- `pnpm format`: Oxfmtによる自動整形
- `pnpm format:check`: Oxfmtによる整形確認

## Cloudflare Workers

Workersランタイムで開発する場合は `pnpm run dev:vinext` を実行します。開発サーバーは <http://localhost:3001> で起動します。

本番ビルドをローカルのWorkersランタイムで確認するには、次のコマンドを実行します。

```bash
pnpm run build:vinext
pnpm run start:vinext
```

初回のデプロイでは、対象のCloudflareアカウントにログインします。複数のアカウントにアクセスできる場合は、`CLOUDFLARE_ACCOUNT_ID` にデプロイ先のアカウントIDを指定します。

```bash
pnpm exec cf auth login
pnpm run deploy:vinext
```

デプロイコマンドはアプリをビルドし、`cloudflare.config.ts` で定義した `ai-cloud-workspace` Workerを公開します。アカウントの `workers.dev` サブドメインは **Workers & Pages → Your subdomain** で確認できます。公開後は `https://ai-cloud-workspace.<サブドメイン>.workers.dev` でトップページを確認します。 [workers.devの設定](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/#configure-workersdev)

Workers BuildsでGitHubから自動デプロイする場合は、Workerの **Settings → Build** でリポジトリを接続し、次の値を指定します。 [vinextのWorkers Builds設定](https://vinext.dev/docs/deploying/cloudflare#deploy-with-workers-builds)

| 設定                                          | 値                                            |
| --------------------------------------------- | --------------------------------------------- |
| Production branch                             | `main`                                        |
| Root directory                                | `/`                                           |
| Build command                                 | 空欄                                          |
| Deploy command                                | `pnpm run deploy:vinext`                      |
| Preview command（プレビューを有効にする場合） | `pnpm exec vinext-cloudflare previews deploy` |

## Status

Initial application setup.
