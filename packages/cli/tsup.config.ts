import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  clean: true,
  external: [/^@dsnewline\/mcp($|\/)/],
  banner: {
    js: "#!/usr/bin/env node",
  },
});
