import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildRegistry } from "./build-registry.js";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

async function writeJson(file: string, value: unknown) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

async function replaceComponentDir(dir: string, files: Map<string, unknown>) {
  await mkdir(dir, { recursive: true });
  const existing = await readdir(dir).catch(() => []);
  for (const file of existing) {
    if (file.endsWith(".json") && !files.has(file)) await rm(path.join(dir, file));
  }
  for (const [file, value] of files) {
    await writeJson(path.join(dir, file), value);
  }
}

const registry = await buildRegistry(repo);
const componentFiles = new Map(registry.components.map((component) => [`${component.name}.json`, component]));

await writeJson(path.join(repo, "packages/mcp/generated/registry.json"), registry);
await replaceComponentDir(path.join(repo, "packages/mcp/generated/components"), componentFiles);

console.error(`Generated DSN UI registry for ${registry.components.length} components.`);
