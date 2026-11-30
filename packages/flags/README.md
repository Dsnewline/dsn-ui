# @dsnewline/flags

Local SVG country flags for DSN UI, derived from [flag-icons](https://github.com/lipis/flag-icons) (MIT).

## Usage

```tsx
import { Flag, FlagsProvider } from "@dsnewline/flags";
// or from @dsnewline/ui

export function App() {
  return (
    <FlagsProvider assetBase="/flags">
      <Flag country="RU" />
      <Flag country="US" size={24} />
      <Flag country="GB" variant="square" />
    </FlagsProvider>
  );
}
```

Serve the packaged SVGs from your app (example for Next.js):

```bash
cp -R node_modules/@dsnewline/flags/assets public/flags
```

## Sync upstream

```bash
pnpm --filter @dsnewline/flags sync
```
