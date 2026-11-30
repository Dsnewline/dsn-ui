import { defineConfig } from "tsup";
<<<<<<< HEAD
import { readFileSync, writeFileSync } from "node:fs";
=======
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  treeshake: true,
  external: [
    "react",
    "react-dom",
    "react/jsx-runtime",
    "motion",
    "motion/react",
    /^@radix-ui\//,
    "sonner",
    "class-variance-authority",
    "libphonenumber-js",
    /^libphonenumber-js\//,
    "@dsnewline/utils",
    "@dsnewline/hooks",
    "@dsnewline/icons",
    "@dsnewline/tokens",
    "@dsnewline/flags",
  ],
  esbuildOptions(options) {
    options.jsx = "automatic";
  },
  async onSuccess() {
    const file = "dist/index.js";
    const source = readFileSync(file, "utf8");
<<<<<<< HEAD
    if (!source.startsWith('"use client"')) {
      writeFileSync(file, `"use client";\n${source}`);
    }
=======
    if (!source.startsWith('"use client"') && !source.startsWith("'use client'")) {
      writeFileSync(file, `"use client";\n${source}`);
    }

    mkdirSync("dist", { recursive: true });
    copyFileSync("src/styles.css", "dist/styles.css");
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  },
});
