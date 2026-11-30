import kleur from "kleur";
import { runDoctor } from "@dsnewline/mcp/setup";
import { aiInitCommand, aiRulesCommand, mcpInitCommand, mcpServeCommand } from "./ai.js";

export async function mcpCommand(options: { http?: boolean; port?: string; host?: string }) {
  await mcpServeCommand(options);
}

export async function mcpInit(options: {
  yes?: boolean;
  client?: string;
  transport?: string;
  url?: string;
}) {
  await mcpInitCommand(options);
}

export function mcpDoctor() {
  const checks = runDoctor();
  let failed = false;
  for (const check of checks) {
    const mark = check.ok ? kleur.green("ok") : kleur.red("fail");
    if (!check.ok) failed = true;
    console.log(`${mark}  ${check.name}  ${kleur.dim(check.detail)}`);
  }
  if (failed) process.exitCode = 1;
}

export { aiInitCommand as aiInit, aiRulesCommand as aiRules };
