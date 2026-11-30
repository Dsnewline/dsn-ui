import { copyFileSync, mkdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = resolve(root, "packages/ui/src/styles.css");
const dest = resolve(root, "packages/ui/dist/styles.css");

function sleep(ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    /* spin — sync wait for OneDrive unlock */
  }
}

function readWithRetry(path, attempts = 12) {
  let last;
  for (let i = 0; i < attempts; i += 1) {
    try {
      return readFileSync(path);
    } catch (err) {
      last = err;
      if (err && (err.code === "EBUSY" || err.code === "EPERM" || err.code === "EACCES")) {
        sleep(80 * (i + 1));
        continue;
      }
      throw err;
    }
  }
  throw last;
}

mkdirSync(dirname(dest), { recursive: true });

try {
  copyFileSync(src, dest);
} catch {
  // OneDrive / Windows often locks the source during sync — copy via buffer instead.
  const buf = readWithRetry(src);
  writeFileSync(dest, buf);
}

console.log("copied ui styles ->", dest);
