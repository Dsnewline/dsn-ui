import { Command } from "commander";
import { initCommand } from "./commands/init.js";
import { addCommand } from "./commands/add.js";
import { listCommand } from "./commands/list.js";
import { updateCommand } from "./commands/update.js";
import { diffCommand } from "./commands/diff.js";
import { infoCommand } from "./commands/info.js";
import { aiInit, aiRules, mcpCommand, mcpDoctor, mcpInit } from "./commands/mcp.js";

const program = new Command();

program
  .name("dsn-ui")
  .description("Add DSN UI components to your project")
  .version("0.1.0");

program
  .command("init")
  .description("Initialize DSN UI in your project")
  .option("-y, --yes", "Skip confirmation prompts", false)
  .action(initCommand);

program
  .command("add [components...]")
  .description("Add components to your project")
  .option("-o, --overwrite", "Overwrite existing files", false)
  .action(addCommand);

program.command("list").description("List available registry components").action(listCommand);

program
  .command("update [components...]")
  .description("Update installed components from the registry")
  .action(updateCommand);

program
  .command("diff [component]")
  .description("Show diff between local and registry component")
  .action(diffCommand);

program
  .command("info [component]")
  .description("Show information about a registry component")
  .action(infoCommand);

const mcp = program.command("mcp").description("Start the DSN UI MCP server");
mcp
  .option("--http", "Serve Streamable HTTP instead of stdio")
  .option("-p, --port <port>", "HTTP port", "3333")
  .option("--host <host>", "HTTP host", "127.0.0.1")
  .action(mcpCommand);
mcp
  .command("init")
  .description("Add DSN UI MCP to a client config without overwriting existing servers")
  .option("-y, --yes", "Skip confirmation", false)
  .option("--client <client>", "cursor, claude, vscode, or all", "all")
  .option("--transport <transport>", "stdio or http", "stdio")
  .option("--url <url>", "Streamable HTTP endpoint")
  .action(mcpInit);
mcp.command("doctor").description("Check the registry, SDK, and public component list").action(mcpDoctor);

const ai = program.command("ai").description("Configure AI agent instructions for DSN UI");
ai
  .command("init")
  .description("Write agent rules and skills without overwriting existing settings")
  .option("-y, --yes", "Skip confirmation", false)
  .action(aiInit);
ai.command("rules").description("Print the DSN UI agent rules").action(aiRules);

program.parse();
