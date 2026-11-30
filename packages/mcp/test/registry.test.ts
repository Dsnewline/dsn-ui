import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { parseUiExports } from "../src/parse-exports.js";
import { loadRegistry } from "../src/load-registry.js";
import { buildRegistry } from "../scripts/build-registry.js";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

describe("component registry", () => {
  it("matches the public TypeScript exports", () => {
    const source = readFileSync(path.join(repo, "packages/ui/src/index.ts"), "utf8");
    const groups = parseUiExports(source);
    const registry = loadRegistry();
    expect(registry.components.map((component) => component.name).sort()).toEqual(
      groups.map((group) => group.slug).sort(),
    );
    for (const group of groups) {
      const component = registry.components.find((item) => item.name === group.slug);
      expect(component?.exports).toEqual(group.symbols.filter((symbol) => symbol.kind === "value").map((symbol) => symbol.name));
      expect(component?.types).toEqual(group.symbols.filter((symbol) => symbol.kind === "type").map((symbol) => symbol.name));
    }
  });

  it("keeps Button variants that exist in the component source", () => {
    const button = loadRegistry().components.find((component) => component.name === "button");
    const source = readFileSync(path.join(repo, "packages/ui/src/components/button.tsx"), "utf8");
    const variants = button?.variants.find((item) => item.name === "variant")?.values ?? [];
    expect(variants).toEqual(["default", "secondary", "outline", "ghost", "destructive", "link"]);
    for (const value of variants) {
      expect(source.includes(`"${value}"`) || new RegExp(`\\b${value}\\s*:`).test(source)).toBe(true);
    }
    expect(button?.availability).toBe("community");
  });

<<<<<<< HEAD
  it("groups the chat API and records public aliases", () => {
    const registry = loadRegistry();
    const chat = registry.components.find((item) => item.name === "chat");
    expect(chat?.exports).toEqual(expect.arrayContaining([
      "Chat", "ChatComposer", "ChatMessageView", "ChatProvider", "ChatPart", "MessageScroller", "useMessageScroller",
    ]));
    expect(chat?.types).toEqual(expect.arrayContaining(["ChatMessagePart", "ChatTransport", "MessageScrollerProps"]));
    expect(chat?.docs.ru).toMatch(/\/ru\/docs\/ai-elements\/chat$/);
    const message = registry.components.find((item) => item.name === "message");
    expect(message?.exports).toContain("Bubble");
  });

=======
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  it("matches a fresh build of the sources", async () => {
    const fresh = await buildRegistry(repo);
    const disk = JSON.parse(readFileSync(path.join(repo, "packages/mcp/generated/registry.json"), "utf8"));
    expect(disk).toEqual(fresh);
  }, 20000);
});
