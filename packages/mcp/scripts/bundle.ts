import { build, type Plugin } from "esbuild";
import { existsSync, statSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

function resolveWithExtension(base: string): string {
  const candidates = [`${base}.ts`, `${base}.tsx`, path.join(base, "index.ts"), path.join(base, "index.tsx"), base];
  for (const candidate of candidates) {
    if (!existsSync(candidate)) continue;
    if (statSync(candidate).isFile()) return candidate;
  }
  return base;
}

export function aliasPlugin(docsRoot: string): Plugin {
  return {
    name: "dsn-docs-alias",
    setup(build) {
      build.onResolve({ filter: /^@\// }, (args) => ({
        path: resolveWithExtension(path.join(docsRoot, args.path.slice(2))),
      }));
    },
  };
}

export async function bundleImport<T>(entry: string, docsRoot?: string): Promise<T> {
  const outfile = path.join(tmpdir(), `dsn-mcp-${randomUUID()}.mjs`);
  await mkdir(path.dirname(outfile), { recursive: true });
  await build({
    entryPoints: [entry],
    bundle: true,
    format: "esm",
    platform: "node",
    outfile,
    logLevel: "silent",
    plugins: docsRoot ? [aliasPlugin(docsRoot)] : [],
  });
  const imported = (await import(`${pathToFileURL(outfile).href}?t=${Date.now()}`)) as T;
  await writeFile(outfile, "");
  return imported;
}
