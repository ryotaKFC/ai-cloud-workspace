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
```

- `pnpm typecheck`: TypeScriptの型検査
- `pnpm lint`: Oxlintによる静的解析
- `pnpm format`: Oxfmtによる自動整形
- `pnpm format:check`: Oxfmtによる整形確認

## Status

Initial application setup.
