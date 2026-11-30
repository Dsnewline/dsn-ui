import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildRegistry } from "./build-registry.js";
<<<<<<< HEAD
import {
  renderClaudeMarkdown,
  renderCopilotInstructions,
  renderCursorRule,
  renderSkillMarkdown,
} from "../src/instructions.js";
import { renderLlms, renderLlmsFull, renderPublicAgents, renderRepoAgents } from "./render-docs.js";
=======
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

async function writeJson(file: string, value: unknown) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

<<<<<<< HEAD
async function writeText(file: string, value: string) {
  await mkdir(path.dirname(file), { recursive: true });
  const text = value.endsWith("\n") ? value : `${value}\n`;
  await writeFile(file, text, "utf8");
}

=======
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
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
<<<<<<< HEAD
await writeJson(path.join(repo, "apps/docs/public/registry.json"), registry);
await replaceComponentDir(path.join(repo, "apps/docs/public/registry/components"), componentFiles);
await writeText(path.join(repo, "apps/docs/public/llms.txt"), renderLlms(registry, "en"));
await writeText(path.join(repo, "apps/docs/public/llms-full.txt"), renderLlmsFull(registry, "en"));
await writeText(path.join(repo, "apps/docs/public/ru/llms.txt"), renderLlms(registry, "ru"));
await writeText(path.join(repo, "apps/docs/public/ru/llms-full.txt"), renderLlmsFull(registry, "ru"));
await writeText(path.join(repo, "apps/docs/public/AGENTS.md"), renderPublicAgents(registry));
await writeText(path.join(repo, "AGENTS.md"), renderRepoAgents(registry));
await writeText(path.join(repo, "CLAUDE.md"), renderClaudeMarkdown());
await writeText(path.join(repo, ".github/copilot-instructions.md"), renderCopilotInstructions());
await writeText(path.join(repo, ".cursor/rules/dsn-ui.mdc"), renderCursorRule());
const skill = renderSkillMarkdown();
await writeText(path.join(repo, ".cursor/skills/dsn-ui/SKILL.md"), skill);
await writeText(path.join(repo, ".claude/skills/dsn-ui/SKILL.md"), skill);
=======
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f

console.error(`Generated DSN UI registry for ${registry.components.length} components.`);
