# Contributing to DSN UI

Thanks for your interest in contributing.

## Development setup

1. Fork and clone the repository
2. Install dependencies with `pnpm install`
3. Build packages with `pnpm build`
4. Start docs with `pnpm --filter @dsnewline/docs dev`

## Guidelines

- Use TypeScript strict mode
- Keep components accessible (keyboard + ARIA)
- Support light and dark themes via tokens
- Add Storybook stories and Vitest coverage for new components
- Do not mark unfinished components as ready
- Do not commit secrets, `node_modules`, or IDE-only files

## Pull requests

1. Create a focused branch
2. Run `pnpm lint`, `pnpm typecheck`, and `pnpm test`
3. Open a PR with a clear summary and test plan
4. Prefer small PRs over large mixed changes

## Releases

Versioning is managed with [Changesets](https://github.com/changesets/changesets).

```bash
pnpm changeset
```

Do not publish packages without maintainer approval.
