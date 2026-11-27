import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { TOOL_NAMES } from "./catalog.js";
import {
  DSN_UI_RULES,
  renderClaudeMarkdown,
  renderCopilotInstructions,
  renderCursorRule,
  renderSkillMarkdown,
  upsertMarkedBlock,
} from "./instructions.js";
import { loadRegistry } from "./load-registry.js";
import { sdkPackageVersion } from "./load-registry.js";
import { parseUiExports } from "./parse-exports.js";

export type McpClientId = "cursor" | "claude" | "vscode";
export type McpTransportChoice = "stdio" | "http";

export type McpServerEntry = {
  command?: string;
  args?: string[];
  url?: string;
  type?: string;
};

export const PLANNED_MCP_URL = "https://mcp.ui.dsnewline.ru/mcp";

export function stdioServerEntry(): McpServerEntry {
  return {
    command: "npx",
    args: ["-y", "dsn-ui@latest", "mcp"],
  };
}

export function httpServerEntry(url = PLANNED_MCP_URL): McpServerEntry {
  return { url };
}

export function cursorMcpConfig(entry: McpServerEntry): Record<string, unknown> {
  return { mcpServers: { "dsn-ui": entry } };
}

export function claudeMcpConfig(entry: McpServerEntry): Record<string, unknown> {
  return { mcpServers: { "dsn-ui": entry } };
}

export function vscodeMcpConfig(entry: McpServerEntry): Record<string, unknown> {
  const server = entry.url ? { url: entry.url } : { type: "stdio", command: entry.command, args: entry.args };
  return { servers: { "dsn-ui": server } };
}

export function configForClient(client: McpClientId, entry: McpServerEntry): Record<string, unknown> {
  if (client === "cursor") return cursorMcpConfig(entry);
  if (client === "claude") return claudeMcpConfig(entry);
  return vscodeMcpConfig(entry);
}

export function configPathFor(client: McpClientId): string {
  if (client === "cursor") return path.join(".cursor", "mcp.json");
  if (client === "claude") return ".mcp.json";
  return path.join(".vscode", "mcp.json");
}

export function mergeServerConfig(
  existing: Record<string, unknown> | undefined,
  client: McpClientId,
  entry: McpServerEntry,
): { next: Record<string, unknown>; changed: boolean; reason?: string } {
  const fresh = configForClient(client, entry);
  if (!existing || Object.keys(existing).length === 0) return { next: fresh, changed: true };
  const bucket = client === "vscode" ? "servers" : "mcpServers";
  const currentBucket = existing[bucket];
  const servers =
    currentBucket && typeof currentBucket === "object" ? { ...(currentBucket as Record<string, unknown>) } : {};
  if (Object.prototype.hasOwnProperty.call(servers, "dsn-ui")) {
    return {
      next: existing,
      changed: false,
      reason: `Left existing ${bucket}.dsn-ui unchanged.`,
    };
  }
  servers["dsn-ui"] = client === "vscode" ? (fresh.servers as { "dsn-ui": unknown })["dsn-ui"] : entry;
  return { next: { ...existing, [bucket]: servers }, changed: true };
}

export type AgentFilePlan = {
  path: string;
  kind: "json" | "markdown" | "skill";
  contents: string;
};

export function agentInstructionFiles(): AgentFilePlan[] {
  const skill = renderSkillMarkdown();
  return [
    { path: path.join(".cursor", "rules", "dsn-ui.mdc"), kind: "markdown", contents: renderCursorRule() },
    { path: path.join(".cursor", "skills", "dsn-ui", "SKILL.md"), kind: "skill", contents: skill },
    { path: path.join(".claude", "skills", "dsn-ui", "SKILL.md"), kind: "skill", contents: skill },
    { path: "CLAUDE.md", kind: "markdown", contents: renderClaudeMarkdown() },
    { path: path.join(".github", "copilot-instructions.md"), kind: "markdown", contents: renderCopilotInstructions() },
    { path: "AGENTS.md", kind: "markdown", contents: renderClaudeMarkdown() },
  ];
}

export function rulesText(): string {
  return DSN_UI_RULES;
}

export { upsertMarkedBlock };

export type DoctorCheck = {
  name: string;
  ok: boolean;
  detail: string;
};

export function findRepoRoot(start = process.cwd()): string | undefined {
  let current = path.resolve(start);
  for (let i = 0; i < 8; i += 1) {
    if (existsSync(path.join(current, "packages", "ui", "src", "index.ts"))) return current;
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  return undefined;
}

export function runDoctor(cwd = process.cwd()): DoctorCheck[] {
  const checks: DoctorCheck[] = [];
  const major = Number(process.versions.node.split(".")[0] ?? 0);
  checks.push({
    name: "node",
    ok: major >= 20,
    detail: `Node ${process.versions.node}`,
  });

  const sdk = sdkPackageVersion();
  checks.push({
    name: "mcp-sdk",
    ok: Boolean(sdk),
    detail: sdk ? `@modelcontextprotocol/sdk ${sdk}` : "SDK package is not installed",
  });

  try {
    const registry = loadRegistry();
    const names = new Set<string>();
    let duplicate = false;
    for (const component of registry.components) {
      if (names.has(component.name)) duplicate = true;
      names.add(component.name);
    }
    checks.push({
      name: "registry",
      ok: registry.components.length > 0 && !duplicate && registry.components.some((item) => item.name === "button"),
      detail: `${registry.components.length} components, version ${registry.version}`,
    });
    checks.push({
      name: "tokens",
      ok: registry.tokens.cssVariables.length > 0,
      detail: `${registry.tokens.cssVariables.length} CSS variables`,
    });
    checks.push({
      name: "themes",
      ok: registry.themes.some((theme) => theme.id === "default"),
      detail: registry.themes.map((theme) => theme.id).join(", "),
    });
    checks.push({
      name: "tools",
      ok: TOOL_NAMES.length === 12,
      detail: TOOL_NAMES.join(", "),
    });
    const pro = registry.components.filter((item) => item.availability === "pro");
    checks.push({
      name: "public-components",
      ok: pro.length === 0 || process.env.DSN_MCP_PRO_TOKENS !== undefined,
      detail:
        pro.length === 0
          ? "Public registry contains Community components only"
          : `${pro.length} Pro components are hidden unless a token is configured`,
    });

    const root = findRepoRoot(cwd);
    if (root) {
      const source = readFileSync(path.join(root, "packages", "ui", "src", "index.ts"), "utf8");
      const groups = parseUiExports(source);
      const missing = groups.filter((group) => !names.has(group.slug));
      checks.push({
        name: "exports",
        ok: missing.length === 0,
        detail: missing.length === 0 ? "Registry matches @dsnewline/ui exports" : `Missing ${missing.map((item) => item.slug).join(", ")}`,
      });
    }
  } catch (error) {
    checks.push({
      name: "registry",
      ok: false,
      detail: error instanceof Error ? error.message : "Registry failed to load",
    });
  }

  return checks;
}
