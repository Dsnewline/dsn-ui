import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const distAssets = join(root, "dist", "assets");

for (const ratio of ["4x3", "1x1"]) {
  const from = join(root, "assets", ratio);
  const to = join(distAssets, ratio);
  if (!existsSync(from)) continue;
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

console.log("Copied flag assets into dist/assets");
