import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Registry, RegistryItem } from "@dsnewline/registry";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function loadLocalRegistry(): Promise<Registry> {
  const candidates = [
    path.resolve(process.cwd(), "registry/registry.json"),
    path.resolve(__dirname, "../../../registry/registry.json"),
    path.resolve(__dirname, "../../../../registry/registry.json"),
  ];

  for (const candidate of candidates) {
    try {
      const raw = await readFile(candidate, "utf8");
      return JSON.parse(raw) as Registry;
    } catch {
      // try next
    }
  }

  throw new Error(
    "Could not find registry/registry.json. Run this command from the dsn-ui monorepo or set up a local registry.",
  );
}

export async function getItem(name: string): Promise<RegistryItem> {
  const registry = await loadLocalRegistry();
  const item = registry.items.find((entry) => entry.name === name);
  if (!item) {
    throw new Error(`Component "${name}" was not found in the registry.`);
  }
  return item;
}
