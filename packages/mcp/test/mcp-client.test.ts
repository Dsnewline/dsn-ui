import { describe, expect, it } from "vitest";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { PROMPT_NAMES, TOOL_NAMES } from "../src/catalog.js";
import { resolveAccess } from "../src/auth.js";
import { createMcpServer } from "../src/server.js";

describe("MCP server", () => {
  it("lists every tool and prompt and returns Button through the protocol", async () => {
    const server = createMcpServer(resolveAccess(undefined, () => false));
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
    await server.connect(serverTransport);
    const client = new Client({ name: "dsn-ui-test", version: "0.0.0" });
    await client.connect(clientTransport);

    const tools = await client.listTools();
    expect(tools.tools.map((tool) => tool.name).sort()).toEqual([...TOOL_NAMES].sort());

    const prompts = await client.listPrompts();
    expect(prompts.prompts.map((prompt) => prompt.name).sort()).toEqual([...PROMPT_NAMES].sort());

    const resources = await client.listResources();
    expect(resources.resources.some((resource) => resource.uri === "dsn://registry")).toBe(true);
    expect(resources.resources.some((resource) => resource.uri === "dsn://tokens")).toBe(true);

    const result = await client.callTool({ name: "get_component", arguments: { name: "button" } });
    const structured = result.structuredContent as { component?: { name?: string } };
    expect(structured.component?.name).toBe("button");

    const missing = await client.callTool({ name: "get_component", arguments: { name: "NotAComponent" } });
    expect(JSON.stringify(missing)).toContain("not_found");

    await client.close();
    await server.close();
  });
});
