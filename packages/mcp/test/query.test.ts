import { describe, expect, it } from "vitest";
import { createEnvProAuthorizer, resolveAccess } from "../src/auth.js";
import { loadRegistry } from "../src/load-registry.js";
import { componentsFor, getComponent, validateUsage } from "../src/query.js";
import type { ComponentRegistry } from "../src/registry-types.js";
import { callTool } from "../src/tools.js";

const registry = loadRegistry();
const community = resolveAccess(undefined, () => false);

describe("registry tools", () => {
  it("searches real components and rejects unknown ones", () => {
    const found = callTool("search_components", { query: "phone" }, { registry, access: community });
    expect(found).toMatchObject({ ok: true });
    const names = (found as { results: Array<{ name: string }> }).results.map((item) => item.name);
    expect(names).toContain("phone-input");

    const missing = callTool("get_component", { name: "DataTable" }, { registry, access: community });
    expect(missing).toMatchObject({
      ok: false,
      error: { code: "not_found" },
    });
  });

  it("filters by category and rejects unknown props and variant values", () => {
    const forms = callTool(
      "list_components",
      { category: "forms", purpose: "input" },
      { registry, access: community },
    );
    expect(forms).toMatchObject({ ok: true });
    const names = (forms as { components: Array<{ name: string }> }).components.map((item) => item.name);
    expect(names).toContain("input");
    expect(names).not.toContain("dialog");

    const invalid = validateUsage(registry, community, {
      code: `import { Button, Sparkle } from "@dsnewline/ui";
export function Example() {
  return <Button variant="primary" sparkle />;
}`,
    });
    expect(invalid.ok).toBe(false);
    if (!invalid.ok) {
      expect(invalid.error.unknownExports).toContain("Sparkle");
      expect(invalid.error.invalidValues?.some((item) => item.value === "primary")).toBe(true);
      expect(invalid.error.unknownProps?.some((item) => item.includes("sparkle"))).toBe(true);
    }
  });

  it("returns tokens, themes, and the published migration guide", () => {
    const tokens = callTool("get_design_tokens", {}, { registry, access: community });
    expect(tokens).toMatchObject({ ok: true });
    expect(JSON.stringify(tokens)).toContain("--background");

    const theme = callTool("get_theme", { id: "slate" }, { registry, access: community });
    expect(theme).toMatchObject({ ok: true, theme: { id: "slate" } });

    const missingTheme = callTool("get_theme", { id: "neon" }, { registry, access: community });
    expect(missingTheme).toMatchObject({ ok: false, error: { code: "not_found" } });

    const guide = callTool("get_migration_guide", { to: "0.1.0" }, { registry, access: community });
    expect(guide).toMatchObject({ ok: true });

    const future = callTool("get_migration_guide", { from: "9.0.0", to: "9.1.0" }, { registry, access: community });
    expect(future).toMatchObject({ ok: false, error: { code: "not_found" } });
  });

  it("hides Pro components unless the token matches", () => {
    const proRegistry = {
      ...registry,
      components: [
        ...registry.components,
        {
          ...registry.components[0]!,
          name: "secret-kit",
          title: "Secret Kit",
          availability: "pro",
          exports: ["SecretKit"],
        },
      ],
    } as ComponentRegistry;

    expect(componentsFor(proRegistry, community).some((item) => item.name === "secret-kit")).toBe(false);
    expect(getComponent(proRegistry, community, { name: "secret-kit" })).toMatchObject({
      ok: false,
      error: { code: "pro_required" },
    });

    const allowed = resolveAccess("Bearer pro-token", createEnvProAuthorizer({ DSN_MCP_PRO_TOKENS: "pro-token" }));
    expect(getComponent(proRegistry, allowed, { name: "secret-kit" })).toMatchObject({
      ok: true,
      component: { name: "secret-kit" },
    });
    const denied = resolveAccess("Bearer wrong", createEnvProAuthorizer({ DSN_MCP_PRO_TOKENS: "pro-token" }));
    expect(denied.pro).toBe(false);
  });
});
