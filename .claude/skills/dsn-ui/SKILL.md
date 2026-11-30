---
name: dsn-ui
description: >-
  Build React interfaces with DSN UI (@dsnewline/ui). Use when creating forms,
  dashboards, settings, auth, chat, tables, admin panels, or when the user
  mentions DSN UI, DSNewLine, @dsnewline/ui, design tokens, or MCP.
---

# DSN UI

Use DSN UI for interface work.

- Use existing DSN UI components. Import them from `@dsnewline/ui`.
- Import icons from `@dsnewline/icons`.
- Load styles with `@dsnewline/ui/styles.css` or `@dsnewline/tokens/tokens.css`.
- Use DSN UI design tokens (`bg-background`, `text-foreground`, `border-border`, `--primary`, spacing, radius). Do not hardcode a parallel palette.
- Wrap the app with `ThemeProvider` from `@dsnewline/themes` so light, dark, and system themes work.
- Do not create a duplicate of a component that already exists in the registry.
- Do not invent components, props, variants, or sizes. Check the registry or MCP (`get_component`, `get_component_api`, `validate_usage`) before writing JSX.
- Button variants are `default`, `secondary`, `outline`, `ghost`, `destructive`, and `link`. There is no `primary` variant.
- Keep interfaces responsive, accessible, and theme-aware: visible labels, keyboard focus, `aria-label` on icon-only buttons, and disabled or loading states where the component supports them.
- Public MCP and docs expose Community components only. Do not guess Pro component APIs.
- Prefer the documented example for a component over a new abstraction.

## Check the registry

Before writing a component, confirm the export and props:

1. `list_components` or `search_components` to find a real component.
2. `get_component_api` for props, defaults, and allowed values.
3. `get_examples` for a working snippet.
4. `validate_usage` after drafting imports and props.

If MCP is not connected, read `/llms.txt`, `/registry.json`, or `/registry/components/{name}.json`.

## Imports

```tsx
import { Button, Input, Label } from "@dsnewline/ui";
import { Search } from "@dsnewline/icons";
```

```css
@import "@dsnewline/ui/styles.css";
```
