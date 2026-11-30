import { defineConfig } from "tsup";
import { readFileSync, writeFileSync } from "node:fs";

export default defineConfig({
  entry: {
    index: "src/presets.ts",
    provider: "src/theme-provider.tsx",
  },
  format: ["esm"],
  dts: true,
  clean: true,
  external: ["react", "react-dom", "next-themes", "react/jsx-runtime"],
  async onSuccess() {
    const file = "dist/provider.js";
    const source = readFileSync(file, "utf8");
    if (!source.startsWith('"use client"')) {
      writeFileSync(file, `"use client";\n${source}`);
    }
  },
});
