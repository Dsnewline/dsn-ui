import { readFileSync, writeFileSync, existsSync } from "node:fs";

for (const file of ["packages/ui/dist/index.js", "packages/themes/dist/provider.js", "packages/hooks/dist/index.js"]) {
  if (!existsSync(file)) continue;
  const source = readFileSync(file, "utf8");
  if (!source.startsWith('"use client"') && !source.startsWith("'use client'")) {
    writeFileSync(file, `"use client";\n${source}`);
    console.log("added use client:", file);
  } else {
    console.log("already present:", file);
  }
}
