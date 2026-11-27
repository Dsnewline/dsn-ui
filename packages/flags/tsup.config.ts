import { defineConfig } from "tsup";
import { readFileSync, writeFileSync } from "node:fs";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom", "react/jsx-runtime"],
  esbuildOptions(options) {
    options.jsx = "automatic";
  },
  async onSuccess() {
    const file = "dist/index.js";
    const source = readFileSync(file, "utf8");
    if (!source.startsWith('"use client"')) {
      writeFileSync(file, `"use client";\n${source}`);
    }
  },
});
