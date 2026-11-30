# DSN UI

**Build better interfaces.**

Beautiful components. Powerful design system. Built for developers.

[Website](https://ui.dsnewline.ru) · [GitHub](https://github.com/Dsnewline/dsn-ui)

<<<<<<< HEAD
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
=======
DSN UI is a React component library and design system by **DSNewLine** — MIT-licensed Community packages for SaaS, CRM, admin panels, and internal tools.

## Packages

| Package | Description |
| --- | --- |
| `@dsnewline/ui` | React components |
| `@dsnewline/tokens` | Design tokens (CSS variables) |
| `@dsnewline/themes` | ThemeProvider (light / dark / system) |
| `@dsnewline/icons` | Lucide re-exports |
| `@dsnewline/flags` | Country flag SVGs + Flag component |
| `@dsnewline/hooks` | Shared React hooks |
| `@dsnewline/utils` | `cn()` and helpers |
| `@dsnewline/registry` | Component registry metadata |
| `@dsnewline/mcp` | MCP server + component registry |
| `dsn-ui` | CLI (`npx dsn-ui`) |

## Repository layout

```text
packages/
  ui/ tokens/ themes/ icons/ flags/ hooks/ utils/
  registry/ cli/ mcp/
  eslint-config/ typescript-config/
registry/        Copyable component sources for the CLI
```

Docs: [ui.dsnewline.ru](https://ui.dsnewline.ru).

## Local development
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f

Requirements: Node.js 20+, pnpm 10+.

```bash
pnpm install
<<<<<<< HEAD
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
=======
pnpm build:packages
```

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm changeset
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
```

## Install (consumers)

```bash
<<<<<<< HEAD
npm install @dsnewline/ui
=======
pnpm add @dsnewline/ui @dsnewline/themes
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
```

```tsx
import { Button } from "@dsnewline/ui";
<<<<<<< HEAD

export default function App() {
  return <Button>Get started</Button>;
}
```

=======
import { ThemeProvider } from "@dsnewline/themes";

export function App() {
  return (
    <ThemeProvider>
      <Button>Get started</Button>
    </ThemeProvider>
  );
}
```

```css
@import "@dsnewline/ui/styles.css";
```

>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
### CLI

```bash
npx dsn-ui@latest init
npx dsn-ui@latest add button
npx dsn-ui@latest mcp
<<<<<<< HEAD
npx dsn-ui@latest ai init
```

> npm publish is disabled until explicitly approved.
=======
```

## Versioning

This repo uses [Changesets](https://github.com/changesets/changesets). Do not publish to npm without an explicit maintainer confirmation.
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f

## License

MIT © DSNewLine
