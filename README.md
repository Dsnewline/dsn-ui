# DSN UI

**Build better interfaces.**

Beautiful components. Powerful design system. Built for developers.

[Website](https://ui.dsnewline.ru) · [GitHub](https://github.com/Dsnewline/dsn-ui)

DSN UI is a React component library and design system by **DSNewLine** — built for SaaS products, CRMs, admin panels, messengers, and corporate apps.

## Features

- Accessible components on Radix UI primitives
- Semantic design tokens (light & dark)
- Strict TypeScript
- npm package + copyable source via CLI
- Docs site (EN / RU), Storybook, Playground

## Monorepo

```text
apps/
  docs/          Documentation site (localhost:3000)
  playground/    Standalone playground (localhost:3001)
  storybook/     Storybook (localhost:6006)
packages/
  ui/            @dsnewline/ui
  tokens/        Design tokens
  themes/        Theme presets + ThemeProvider
  utils/         cn() and helpers
  hooks/         Shared hooks
  icons/         Icon helpers (Lucide)
  registry/      CLI source-copy registry
  cli/           dsn-ui CLI
  mcp/           @dsnewline/mcp — AI registry and MCP server
```

## Local development\n\n> On first install with pnpm 10+, if builds fail due to missing esbuild binaries, run:\n> pnpm approve-builds (select esbuild) or ode node_modules/esbuild/install.js for each esbuild copy.\n

Requirements: Node.js 20+, pnpm 10+.

```bash
pnpm install
pnpm build
pnpm dev
```

Useful commands:

```bash
pnpm --filter @dsnewline/docs dev      # docs on :3000
pnpm storybook                        # Storybook on :6006
pnpm lint
pnpm typecheck
pnpm test
```

## Install (consumers)

```bash
npm install @dsnewline/ui
```

```tsx
import { Button } from "@dsnewline/ui";

export default function App() {
  return <Button>Get started</Button>;
}
```

### CLI

```bash
npx dsn-ui@latest init
npx dsn-ui@latest add button
npx dsn-ui@latest mcp
npx dsn-ui@latest ai init
```

> npm publish is disabled until explicitly approved.

## License

MIT © DSNewLine
