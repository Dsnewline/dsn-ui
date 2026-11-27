import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    setup: "src/setup.ts",
    catalog: "src/catalog.ts",
    stdio: "src/stdio.ts",
    http: "src/http.ts",
  },
  format: ["esm"],
  clean: true,
  dts: true,
  splitting: false,
  banner: {
    js: "#!/usr/bin/env node",
  },
});
