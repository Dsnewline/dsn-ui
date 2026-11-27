import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { resolveAccess } from "./auth.js";
import { PROMPT_NAMES, TOOL_CATALOG } from "./catalog.js";
import { loadRegistry } from "./load-registry.js";
import { buildPrompt } from "./prompts.js";
import { toPublicRegistry } from "./query.js";
import type { Access, ComponentRegistry } from "./registry-types.js";
import { callTool, toolSchemas } from "./tools.js";

const SERVER_NAME = "dsn-ui";

function jsonResult(value: unknown) {
  const ok = Boolean(value && typeof value === "object" && "ok" in value && (value as { ok: boolean }).ok);
  return {
    content: [{ type: "text" as const, text: JSON.stringify(value, null, 2) }],
    structuredContent: value as Record<string, unknown>,
    isError: !ok,
  };
}

function resourceText(uri: { href: string }, body: unknown, mimeType = "application/json") {
  return {
    contents: [
      {
        uri: uri.href,
        mimeType,
        text: typeof body === "string" ? body : JSON.stringify(body, null, 2),
      },
    ],
  };
}

export function createMcpServer(access: Access, registry: ComponentRegistry = loadRegistry()): McpServer {
  const visible = toPublicRegistry(registry, access);
  const server = new McpServer(
    { name: SERVER_NAME, version: visible.version },
    {
      instructions:
        "DSN UI MCP exposes the Community component registry, design tokens, themes, docs, and prompts. Import components from @dsnewline/ui. Do not invent components or props. Pro components require a bearer token and are omitted from the public registry.",
    },
  );

  for (const tool of TOOL_CATALOG) {
    const schema = toolSchemas[tool.name];
    server.registerTool(
      tool.name,
      {
        title: tool.title,
        description: tool.description,
        inputSchema: schema,
      },
      async (args: Record<string, unknown>) => jsonResult(callTool(tool.name, args, { registry, access })),
    );
  }

  server.registerResource(
    "registry",
    "dsn://registry",
    { description: "Public DSN UI component registry", mimeType: "application/json" },
    async (uri) => resourceText(uri, visible),
  );

  server.registerResource(
    "tokens",
    "dsn://tokens",
    { description: "DSN UI design tokens", mimeType: "application/json" },
    async (uri) => resourceText(uri, visible.tokens),
  );

  server.registerResource(
    "themes",
    "dsn://themes",
    { description: "DSN UI theme presets", mimeType: "application/json" },
    async (uri) => resourceText(uri, visible.themes),
  );

  server.registerResource(
    "docs",
    "dsn://docs",
    { description: "Searchable DSN UI documentation index", mimeType: "application/json" },
    async (uri) => resourceText(uri, visible.docs),
  );

  server.registerResource(
    "component",
    new ResourceTemplate("dsn://registry/components/{name}", {
      list: async () => ({
        resources: visible.components.map((component) => ({
          uri: `dsn://registry/components/${component.name}`,
          name: component.name,
          description: component.description.en,
          mimeType: "application/json",
        })),
      }),
    }),
    { description: "One DSN UI component record", mimeType: "application/json" },
    async (uri, variables) => {
      const name = String(variables.name ?? "");
      const component = visible.components.find((item) => item.name === name);
      if (!component) {
        return resourceText(uri, {
          ok: false,
          error: { code: "not_found", message: `Component "${name}" is not in the public registry.` },
        });
      }
      return resourceText(uri, component);
    },
  );

  server.registerResource(
    "component-api",
    new ResourceTemplate("dsn://components/{name}/api", { list: undefined }),
    { description: "Documented API for one component", mimeType: "application/json" },
    async (uri, variables) => {
      const result = callTool("get_component_api", { name: String(variables.name ?? "") }, { registry, access });
      return resourceText(uri, result);
    },
  );

  server.registerResource(
    "component-examples",
    new ResourceTemplate("dsn://components/{name}/examples", { list: undefined }),
    { description: "Usage examples for one component", mimeType: "application/json" },
    async (uri, variables) => {
      const result = callTool("get_examples", { name: String(variables.name ?? "") }, { registry, access });
      return resourceText(uri, result);
    },
  );

  const promptArgs = {
    locale: z.enum(["en", "ru"]).optional(),
    details: z.string().optional(),
  };

  for (const name of PROMPT_NAMES) {
    const sample = buildPrompt(visible, name, {});
    server.registerPrompt(
      name,
      {
        title: name,
        description: sample?.description ?? name,
        argsSchema: promptArgs,
      },
      async (args) => {
        const built = buildPrompt(visible, name, args);
        return { messages: built?.messages ?? [] };
      },
    );
  }

  return server;
}

export async function startStdioServer(): Promise<void> {
  const access = resolveAccess(process.env.DSN_MCP_AUTHORIZATION);
  const server = createMcpServer(access);
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
