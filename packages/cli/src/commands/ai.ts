import fs from "fs-extra";
import path from "node:path";
import prompts from "prompts";
import kleur from "kleur";
import {
  agentInstructionFiles,
  configPathFor,
  httpServerEntry,
  mergeServerConfig,
  rulesText,
  stdioServerEntry,
  upsertMarkedBlock,
  type McpClientId,
  type McpTransportChoice,
} from "@dsnewline/mcp/setup";

const CLIENTS: McpClientId[] = ["cursor", "claude", "vscode"];

function selectedClients(value: string): McpClientId[] {
  if (value === "all") return CLIENTS;
  if (CLIENTS.includes(value as McpClientId)) return [value as McpClientId];
  throw new Error(`Unknown client "${value}". Use cursor, claude, vscode, or all.`);
}

async function confirm(message: string, yes: boolean): Promise<boolean> {
  if (yes) return true;
  if (!process.stdin.isTTY) {
    console.log(kleur.yellow(`${message}\nRe-run with --yes to apply these changes.`));
    return false;
  }
  const response = await prompts({ type: "confirm", name: "ok", message, initial: false });
  return Boolean(response.ok);
}

export async function mcpInitCommand(options: {
  yes?: boolean;
  client?: string;
  transport?: string;
  url?: string;
}) {
  const clients = selectedClients(options.client ?? "all");
  const transport = (options.transport ?? "stdio") as McpTransportChoice;
  if (transport !== "stdio" && transport !== "http") {
    throw new Error('Transport must be "stdio" or "http".');
  }
  const entry = transport === "http" ? httpServerEntry(options.url) : stdioServerEntry();
  const cwd = process.cwd();
  const plan: Array<{ file: string; next: string; reason?: string }> = [];

  for (const client of clients) {
    const relative = configPathFor(client);
    const file = path.join(cwd, relative);
    const existing = (await fs.pathExists(file))
      ? ((await fs.readJson(file)) as Record<string, unknown>)
      : undefined;
    const merged = mergeServerConfig(existing, client, entry);
    if (!merged.changed) {
      console.log(kleur.dim(`${relative}: ${merged.reason ?? "unchanged"}`));
      continue;
    }
    plan.push({ file, next: `${JSON.stringify(merged.next, null, 2)}\n` });
    console.log(`${kleur.green("write")} ${relative}`);
  }

  if (plan.length === 0) {
    console.log("No MCP config changes.");
    return;
  }
  const ok = await confirm(`Update ${plan.length} MCP config file(s)?`, Boolean(options.yes));
  if (!ok) return;
  for (const item of plan) {
    await fs.ensureDir(path.dirname(item.file));
    await fs.writeFile(item.file, item.next);
  }
  console.log(kleur.green("MCP client config updated."));
}

export async function mcpServeCommand(options: { http?: boolean; port?: string; host?: string }) {
  if (options.http) {
    const { startHttpServer } = await import("@dsnewline/mcp");
    const port = Number(options.port ?? 3333);
    if (!Number.isFinite(port)) throw new Error("Port must be a number.");
    await startHttpServer({ port, host: options.host ?? "127.0.0.1" });
    return;
  }
  const { startStdioServer } = await import("@dsnewline/mcp");
  await startStdioServer();
}

export async function aiInitCommand(options: { yes?: boolean }) {
  const cwd = process.cwd();
  const plan: Array<{ file: string; next: string }> = [];

  for (const item of agentInstructionFiles()) {
    const file = path.join(cwd, item.path);
    const exists = await fs.pathExists(file);
    if (!exists) {
      plan.push({ file, next: item.contents.endsWith("\n") ? item.contents : `${item.contents}\n` });
      console.log(`${kleur.green("create")} ${item.path}`);
      continue;
    }
    if (item.kind === "skill" || item.path.endsWith(".mdc")) {
      console.log(kleur.dim(`${item.path}: left existing file unchanged`));
      continue;
    }
    const current = await fs.readFile(file, "utf8");
    const updated = upsertMarkedBlock(current, item.contents);
    if (!updated.changed) {
      console.log(kleur.dim(`${item.path}: rules block already present`));
      continue;
    }
    plan.push({ file, next: updated.next });
    console.log(`${kleur.green("append")} ${item.path}`);
  }

  if (plan.length === 0) {
    console.log("No AI instruction changes.");
    return;
  }
  const ok = await confirm(`Write ${plan.length} AI instruction file(s)?`, Boolean(options.yes));
  if (!ok) return;
  for (const item of plan) {
    await fs.ensureDir(path.dirname(item.file));
    await fs.writeFile(item.file, item.next);
  }
  console.log(kleur.green("AI instructions updated."));
}

export function aiRulesCommand() {
  console.log(rulesText());
}
