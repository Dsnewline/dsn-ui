# DSN UI

**Build better interfaces.**

Beautiful components. Powerful design system. Built for developers.

[Website](https://ui.dsnewline.ru) · [GitHub](https://github.com/Dsnewline/dsn-ui)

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

Requirements: Node.js 20+, pnpm 10+.

```bash
pnpm install
pnpm build:packages
```

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm changeset
```

## Install (consumers)

```bash
pnpm add @dsnewline/ui @dsnewline/themes
```

```tsx
import { Button } from "@dsnewline/ui";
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

### CLI

```bash
npx dsn-ui@latest init
npx dsn-ui@latest add button
npx dsn-ui@latest mcp
```

## Versioning

This repo uses [Changesets](https://github.com/changesets/changesets). Do not publish to npm without an explicit maintainer confirmation.

## License

MIT © DSNewLine
