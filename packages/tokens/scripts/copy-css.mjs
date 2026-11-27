import { copyFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(path.join(root, "dist"), { recursive: true });
copyFileSync(path.join(root, "src/tokens.css"), path.join(root, "dist/tokens.css"));
console.log("copied tokens.css -> dist/tokens.css");
