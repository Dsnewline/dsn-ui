import { z } from "zod";
import { TOOL_CATALOG, type ToolName } from "./catalog.js";
import {
  getComponent,
  getComponentApi,
  getDependencies,
  getDesignTokens,
  getExamples,
  getInstallCommand,
  getMigrationGuide,
  getTheme,
  listComponents,
  searchComponents,
  searchDocs,
  validateUsage,
} from "./query.js";
import type { Access, ComponentRegistry } from "./registry-types.js";

const availability = z.enum(["community", "pro"]);

export const toolSchemas = {
  list_components: z.object({
    category: z.string().optional().describe("Category such as forms, overlay, navigation"),
    purpose: z.string().optional().describe("Intent keywords such as dialog, status, phone"),
    version: z.string().optional().describe("Exact component version, for example 0.1.0"),
    availability: availability.optional().describe("community or pro"),
  }),
  search_components: z.object({
    query: z.string().min(1),
    category: z.string().optional(),
    version: z.string().optional(),
    limit: z.number().int().positive().max(50).optional(),
  }),
  get_component: z.object({ name: z.string().min(1) }),
  get_component_api: z.object({ name: z.string().min(1) }),
  get_examples: z.object({ name: z.string().min(1) }),
  get_install_command: z.object({ name: z.string().min(1) }),
  get_dependencies: z.object({ name: z.string().min(1) }),
  get_design_tokens: z.object({}),
  get_theme: z.object({
    id: z.string().optional().describe("Theme id. Omit to list all presets."),
  }),
  search_docs: z.object({
    query: z.string().min(1),
    locale: z.enum(["en", "ru"]).optional(),
    limit: z.number().int().positive().max(20).optional(),
  }),
  validate_usage: z.object({
    name: z.string().optional().describe("Component slug, for example button"),
    props: z.array(z.string()).optional(),
    code: z.string().optional().describe("TSX snippet that imports from @dsnewline/ui"),
  }),
  get_migration_guide: z.object({
    from: z.string().optional(),
    to: z.string().optional(),
  }),
} satisfies Record<ToolName, z.ZodTypeAny>;

export type ToolContext = {
  registry: ComponentRegistry;
  access: Access;
};

export function callTool(name: string, raw: unknown, ctx: ToolContext): unknown {
  if (!(name in toolSchemas)) {
    return {
      ok: false,
      error: { code: "not_found", message: `Unknown tool "${name}".` },
    };
  }
  const schema = toolSchemas[name as ToolName];
  const parsed = schema.safeParse(raw ?? {});
  if (!parsed.success) {
    return {
      ok: false,
      error: {
        code: "invalid_argument",
        message: parsed.error.issues.map((issue) => issue.message).join("; "),
      },
    };
  }
  const data = parsed.data;
  switch (name as ToolName) {
    case "list_components":
      return listComponents(ctx.registry, ctx.access, data as z.infer<typeof toolSchemas.list_components>);
    case "search_components":
      return searchComponents(ctx.registry, ctx.access, data as z.infer<typeof toolSchemas.search_components>);
    case "get_component":
      return getComponent(ctx.registry, ctx.access, data as z.infer<typeof toolSchemas.get_component>);
    case "get_component_api":
      return getComponentApi(ctx.registry, ctx.access, data as z.infer<typeof toolSchemas.get_component_api>);
    case "get_examples":
      return getExamples(ctx.registry, ctx.access, data as z.infer<typeof toolSchemas.get_examples>);
    case "get_install_command":
      return getInstallCommand(ctx.registry, ctx.access, data as z.infer<typeof toolSchemas.get_install_command>);
    case "get_dependencies":
      return getDependencies(ctx.registry, ctx.access, data as z.infer<typeof toolSchemas.get_dependencies>);
    case "get_design_tokens":
      return getDesignTokens(ctx.registry);
    case "get_theme":
      return getTheme(ctx.registry, data as z.infer<typeof toolSchemas.get_theme>);
    case "search_docs":
      return searchDocs(ctx.registry, ctx.access, data as z.infer<typeof toolSchemas.search_docs>);
    case "validate_usage":
      return validateUsage(ctx.registry, ctx.access, data as z.infer<typeof toolSchemas.validate_usage>);
    case "get_migration_guide":
      return getMigrationGuide(ctx.registry, data as z.infer<typeof toolSchemas.get_migration_guide>);
    default:
      return { ok: false, error: { code: "not_found", message: `Unknown tool "${name}".` } };
  }
}

export function toolDescription(name: ToolName): string {
  return TOOL_CATALOG.find((tool) => tool.name === name)?.description ?? name;
}
