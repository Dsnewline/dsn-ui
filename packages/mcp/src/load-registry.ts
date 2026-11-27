import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { ComponentRegistry } from "./registry-types.js";

const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));

function readGenerated(): ComponentRegistry {
  const candidates = [
    path.resolve(here, "../generated/registry.json"),
    path.resolve(here, "../../generated/registry.json"),
  ];
  for (const candidate of candidates) {
    try {
      const raw = readFileSync(candidate, "utf8");
      return JSON.parse(raw) as ComponentRegistry;
    } catch {
      // try the next location (src during tests, dist after build)
    }
  }
  throw new Error("DSN UI registry JSON was not generated. Run pnpm --filter @dsnewline/mcp generate.");
}

let cached: ComponentRegistry | undefined;

export function loadRegistry(): ComponentRegistry {
  if (!cached) cached = readGenerated();
  return cached;
}

export function resetRegistryCache(): void {
  cached = undefined;
}

export function sdkPackageVersion(): string | undefined {
  try {
    const entry = require.resolve("@modelcontextprotocol/sdk/server/mcp.js");
    let dir = path.dirname(entry);
    for (let i = 0; i < 6; i += 1) {
      const pkgPath = path.join(dir, "package.json");
      if (existsSync(pkgPath)) {
        const json = JSON.parse(readFileSync(pkgPath, "utf8")) as { name?: string; version?: string };
        if (json.name === "@modelcontextprotocol/sdk" && json.version) return json.version;
      }
      const parent = path.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
    return undefined;
  } catch {
    return undefined;
  }
}
