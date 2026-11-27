export const TOOL_NAMES = [
  "list_components",
  "search_components",
  "get_component",
  "get_component_api",
  "get_examples",
  "get_install_command",
  "get_dependencies",
  "get_design_tokens",
  "get_theme",
  "search_docs",
  "validate_usage",
  "get_migration_guide",
] as const;

export type ToolName = (typeof TOOL_NAMES)[number];

export const PROMPT_NAMES = [
  "create-form",
  "create-dashboard",
  "create-auth-page",
  "create-settings-page",
  "create-chat-interface",
  "create-data-table",
  "create-admin-panel",
  "migrate-to-dsn-ui",
  "review-ui",
  "improve-accessibility",
] as const;

export const TOOL_CATALOG: Array<{ name: ToolName; title: string; description: string }> = [
  {
    name: "list_components",
    title: "List components",
    description:
      "List real DSN UI components. Filter by category, purpose, version, and availability (community or pro). Never invents components.",
  },
  {
    name: "search_components",
    title: "Search components",
    description:
      "Search the DSN UI registry by name, keyword, export, or purpose. Returns only components that exist.",
  },
  {
    name: "get_component",
    title: "Get component",
    description:
      "Get one registry record: description, category, exports, version, availability, docs, and install data.",
  },
  {
    name: "get_component_api",
    title: "Get component API",
    description:
      "Get documented props, defaults, allowed values, variants, sizes, states, animations, and TypeScript types.",
  },
  {
    name: "get_examples",
    title: "Get examples",
    description: "Get usage examples taken from DSN UI docs or from the component's real exports.",
  },
  {
    name: "get_install_command",
    title: "Get install command",
    description: "Get npm, pnpm, yarn, bun, and CLI install commands for a real component.",
  },
  {
    name: "get_dependencies",
    title: "Get dependencies",
    description: "Get package dependencies, related components, and peer dependencies for a component.",
  },
  {
    name: "get_design_tokens",
    title: "Get design tokens",
    description: "Get DSN UI CSS variables, breakpoints, spacing, radius, z-index, and motion tokens.",
  },
  {
    name: "get_theme",
    title: "Get theme",
    description: "Get one DSN UI theme preset (default, slate, zinc, stone) or list every preset.",
  },
  {
    name: "search_docs",
    title: "Search docs",
    description: "Search generated DSN UI documentation in English and Russian.",
  },
  {
    name: "validate_usage",
    title: "Validate usage",
    description:
      "Check that a component, import, prop, and allowed value exist in the registry. Rejects unknown APIs.",
  },
  {
    name: "get_migration_guide",
    title: "Get migration guide",
    description: "Return a published DSN UI migration guide. Errors when no guide exists for the requested versions.",
  },
];
