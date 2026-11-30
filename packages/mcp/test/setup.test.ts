import { describe, expect, it } from "vitest";
import { mergeServerConfig, stdioServerEntry, upsertMarkedBlock } from "../src/setup.js";
import { RULES_END, RULES_START } from "../src/instructions.js";

describe("agent setup", () => {
  it("adds an MCP server without replacing an existing dsn-ui entry", () => {
    const entry = stdioServerEntry();
    const created = mergeServerConfig(undefined, "cursor", entry);
    expect(created.changed).toBe(true);
    expect(created.next).toMatchObject({ mcpServers: { "dsn-ui": entry } });

    const preserved = mergeServerConfig(
      { mcpServers: { "dsn-ui": { command: "local" }, other: { command: "keep" } } },
      "cursor",
      entry,
    );
    expect(preserved.changed).toBe(false);
    expect(preserved.next).toMatchObject({
      mcpServers: { "dsn-ui": { command: "local" }, other: { command: "keep" } },
    });
  });

  it("appends rules once", () => {
    const block = `${RULES_START}\nrules\n${RULES_END}\n`;
    const first = upsertMarkedBlock("# Notes\n", block);
    expect(first.changed).toBe(true);
    expect(first.next).toContain("rules");
    const second = upsertMarkedBlock(first.next, block);
    expect(second.changed).toBe(false);
    expect(second.next).toBe(first.next);
  });
});
