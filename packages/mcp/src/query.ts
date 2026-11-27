import type {
  Access,
  ComponentRecord,
  ComponentRegistry,
  LocaleText,
  MigrationGuide,
  ThemeRecord,
} from "./registry-types.js";

export type ToolFailure = {
  ok: false;
  error: {
    code: "not_found" | "invalid_usage" | "pro_required" | "invalid_argument";
    message: string;
    suggestions?: string[];
    unknownProps?: string[];
    unknownExports?: string[];
    invalidValues?: Array<{ prop: string; value: string; allowed: string[] }>;
  };
};

export type ToolSuccess<T> = { ok: true } & T;

const NATIVE_PROPS = new Set([
  "className",
  "id",
  "style",
  "children",
  "ref",
  "key",
  "role",
  "tabIndex",
  "title",
  "name",
  "disabled",
  "hidden",
  "autoFocus",
  "onClick",
  "onChange",
  "onBlur",
  "onFocus",
  "onKeyDown",
  "onSubmit",
  "type",
  "placeholder",
  "value",
  "defaultValue",
  "required",
  "readOnly",
  "form",
  "htmlFor",
  "href",
  "target",
  "rel",
  "alt",
  "src",
  "width",
  "height",
  "open",
  "dir",
  "lang",
  "slot",
]);

export function componentsFor(registry: ComponentRegistry, access: Access): ComponentRecord[] {
  return registry.components.filter(
    (component) => component.availability === "community" || access.pro,
  );
}

export function toPublicRegistry(registry: ComponentRegistry, access: Access): ComponentRegistry {
  const components = componentsFor(registry, access);
  const names = new Set(components.map((component) => component.name));
  return {
    ...registry,
    components,
    docs: registry.docs.filter((entry) => entry.kind !== "component" || names.has(entry.id.replace(/^component:/, ""))),
  };
}

function textOf(value: LocaleText): string {
  return `${value.en} ${value.ru}`;
}

function tokenize(value: string): string[] {
  return value
    .toLowerCase()
    .split(/[^a-z0-9а-яё]+/i)
    .filter((token) => token.length > 1);
}

function scoreComponent(component: ComponentRecord, query: string): number {
  const tokens = tokenize(query);
  if (tokens.length === 0) return 0;
  const name = component.name.toLowerCase();
  const title = component.title.toLowerCase();
  const keywords = component.keywords.map((keyword) => keyword.toLowerCase());
  const exports = component.exports.map((item) => item.toLowerCase());
  const description = textOf(component.description).toLowerCase();
  let score = 0;
  for (const token of tokens) {
    if (name === token) score += 8;
    else if (name.includes(token)) score += 5;
    if (title.includes(token)) score += 3;
    if (keywords.some((keyword) => keyword.includes(token))) score += 2;
    if (exports.some((item) => item.toLowerCase().includes(token))) score += 2;
    if (component.category.includes(token)) score += 2;
    if (description.includes(token)) score += 1;
  }
  return score;
}

function summary(component: ComponentRecord) {
  return {
    name: component.name,
    title: component.title,
    description: component.description,
    category: component.category,
    keywords: component.keywords,
    exports: component.exports,
    availability: component.availability,
    version: component.version,
    docs: component.docs,
  };
}

function suggestionsFor(components: ComponentRecord[], query: string): string[] {
  return components
    .map((component) => ({ name: component.name, score: scoreComponent(component, query) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.name);
}

function hiddenPro(registry: ComponentRegistry, access: Access, name: string): boolean {
  const found = registry.components.find((component) => component.name === name);
  return Boolean(found && found.availability === "pro" && !access.pro);
}

export function listComponents(
  registry: ComponentRegistry,
  access: Access,
  args: {
    category?: string;
    purpose?: string;
    version?: string;
    availability?: "community" | "pro";
  },
): ToolSuccess<{ components: ReturnType<typeof summary>[]; categories: string[] }> | ToolFailure {
  if (args.availability === "pro" && !access.pro) {
    return {
      ok: false,
      error: {
        code: "pro_required",
        message:
          "Pro components require a DSN UI Pro token. The public registry only includes Community components.",
      },
    };
  }

  let items = componentsFor(registry, access);
  if (args.availability) {
    items = items.filter((component) => component.availability === args.availability);
  }
  if (args.category) {
    const category = args.category.toLowerCase();
    items = items.filter((component) => component.category.toLowerCase() === category);
  }
  if (args.version) {
    items = items.filter((component) => component.version === args.version);
  }
  if (args.purpose) {
    items = items.filter((component) => scoreComponent(component, args.purpose ?? "") > 0);
  }

  items = [...items].sort((a, b) => a.name.localeCompare(b.name));
  const categories = [...new Set(componentsFor(registry, access).map((component) => component.category))].sort();

  return { ok: true, components: items.map(summary), categories };
}

export function searchComponents(
  registry: ComponentRegistry,
  access: Access,
  args: { query: string; category?: string; version?: string; limit?: number },
): ToolSuccess<{ results: Array<ReturnType<typeof summary> & { score: number }> }> | ToolFailure {
  const limit = args.limit ?? 20;
  let items = componentsFor(registry, access);
  if (args.category) {
    const category = args.category.toLowerCase();
    items = items.filter((component) => component.category.toLowerCase() === category);
  }
  if (args.version) {
    items = items.filter((component) => component.version === args.version);
  }
  const results = items
    .map((component) => ({ component, score: scoreComponent(component, args.query) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.component.name.localeCompare(b.component.name))
    .slice(0, limit)
    .map((item) => ({ ...summary(item.component), score: item.score }));

  return { ok: true, results };
}

function requireComponent(
  registry: ComponentRegistry,
  access: Access,
  name: string,
): ComponentRecord | ToolFailure {
  const key = name.trim().toLowerCase();
  if (hiddenPro(registry, access, key)) {
    return {
      ok: false,
      error: {
        code: "pro_required",
        message: "This component is not available in the public registry.",
      },
    };
  }
  const component = componentsFor(registry, access).find((item) => item.name === key);
  if (!component) {
    return {
      ok: false,
      error: {
        code: "not_found",
        message: `Component "${name}" is not in the DSN UI registry.`,
        suggestions: suggestionsFor(componentsFor(registry, access), name),
      },
    };
  }
  return component;
}

export function getComponent(
  registry: ComponentRegistry,
  access: Access,
  args: { name: string },
): ToolSuccess<{ component: ComponentRecord }> | ToolFailure {
  const component = requireComponent(registry, access, args.name);
  if ("ok" in component) return component;
  return { ok: true, component };
}

export function getComponentApi(
  registry: ComponentRegistry,
  access: Access,
  args: { name: string },
):
  | ToolSuccess<{
      name: string;
      exports: string[];
      types: string[];
      props: ComponentRecord["props"];
      variants: ComponentRecord["variants"];
      sizes: string[];
      states: ComponentRecord["states"];
      animations: LocaleText[];
      accessibility: LocaleText[];
      acceptsNativeProps: boolean;
    }>
  | ToolFailure {
  const component = requireComponent(registry, access, args.name);
  if ("ok" in component) return component;
  return {
    ok: true,
    name: component.name,
    exports: component.exports,
    types: component.types,
    props: component.props,
    variants: component.variants,
    sizes: component.sizes,
    states: component.states,
    animations: component.animations,
    accessibility: component.accessibility,
    acceptsNativeProps: component.acceptsNativeProps,
  };
}

export function getExamples(
  registry: ComponentRegistry,
  access: Access,
  args: { name: string },
): ToolSuccess<{ name: string; examples: ComponentRecord["examples"] }> | ToolFailure {
  const component = requireComponent(registry, access, args.name);
  if ("ok" in component) return component;
  return { ok: true, name: component.name, examples: component.examples };
}

export function getInstallCommand(
  registry: ComponentRegistry,
  access: Access,
  args: { name: string },
): ToolSuccess<{ name: string; version: string; importFrom: string; styles: string; commands: ComponentRecord["install"] }> | ToolFailure {
  const component = requireComponent(registry, access, args.name);
  if ("ok" in component) return component;
  return {
    ok: true,
    name: component.name,
    version: component.version,
    importFrom: registry.importFrom,
    styles: component.styles,
    commands: component.install,
  };
}

export function getDependencies(
  registry: ComponentRegistry,
  access: Access,
  args: { name: string },
):
  | ToolSuccess<{
      name: string;
      dependencies: string[];
      registryDependencies: string[];
      peerDependencies: Record<string, string>;
    }>
  | ToolFailure {
  const component = requireComponent(registry, access, args.name);
  if ("ok" in component) return component;
  return {
    ok: true,
    name: component.name,
    dependencies: component.dependencies,
    registryDependencies: component.registryDependencies,
    peerDependencies: registry.peerDependencies,
  };
}

export function getDesignTokens(
  registry: ComponentRegistry,
): ToolSuccess<{ tokens: ComponentRegistry["tokens"] }> {
  return { ok: true, tokens: registry.tokens };
}

export function getTheme(
  registry: ComponentRegistry,
  args: { id?: string },
): ToolSuccess<{ themes: ThemeRecord[] } | { theme: ThemeRecord }> | ToolFailure {
  if (!args.id) return { ok: true, themes: registry.themes };
  const theme = registry.themes.find((item) => item.id === args.id);
  if (!theme) {
    return {
      ok: false,
      error: {
        code: "not_found",
        message: `Theme "${args.id}" is not in the DSN UI theme presets.`,
        suggestions: registry.themes.map((item) => item.id),
      },
    };
  }
  return { ok: true, theme };
}

export function searchDocs(
  registry: ComponentRegistry,
  access: Access,
  args: { query: string; locale?: "en" | "ru"; limit?: number },
): ToolSuccess<{ results: Array<{ id: string; kind: string; title: LocaleText; url: LocaleText; snippet: LocaleText }> }> {
  const publicRegistry = toPublicRegistry(registry, access);
  const tokens = tokenize(args.query);
  const limit = args.limit ?? 10;
  const results = publicRegistry.docs
    .map((entry) => {
      const haystack = args.locale
        ? `${entry.title[args.locale]} ${entry.text[args.locale]}`
        : `${textOf(entry.title)} ${textOf(entry.text)}`;
      const lower = haystack.toLowerCase();
      const score = tokens.reduce((sum, token) => sum + (lower.includes(token) ? 1 : 0), 0);
      return { entry, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry }) => ({
      id: entry.id,
      kind: entry.kind,
      title: entry.title,
      url: entry.url,
      snippet: {
        en: entry.text.en.slice(0, 280),
        ru: entry.text.ru.slice(0, 280),
      },
    }));

  return { ok: true, results };
}

function documentedPropNames(component: ComponentRecord): Set<string> {
  const names = new Set<string>();
  for (const prop of component.props) {
    for (const part of prop.name.split(/[/|,]/)) {
      const cleaned = part.trim();
      if (!cleaned) continue;
      names.add(cleaned);
      const leaf = cleaned.split(".").pop();
      if (leaf) names.add(leaf.replace(/\(.*\)/, "").trim());
    }
  }
  return names;
}

function propAllowed(component: ComponentRecord, prop: string): boolean {
  if (prop.startsWith("aria-") || prop.startsWith("data-")) return true;
  const documented = documentedPropNames(component);
  if (documented.has(prop)) return true;
  if (component.acceptsNativeProps && NATIVE_PROPS.has(prop)) return true;
  return false;
}

function allowedValuesFor(component: ComponentRecord, prop: string): string[] | undefined {
  const match = component.props.find((item) => {
    const leaves = item.name.split(/[/|,.]/).map((part) => part.trim().replace(/\(.*\)/, ""));
    return leaves.includes(prop) || item.name === prop;
  });
  return match?.allowedValues;
}

function extractImportedNames(code: string): { values: string[]; invalidDefault: boolean } {
  const values: string[] = [];
  let invalidDefault = false;
  for (const match of code.matchAll(/import\s+([^;]+?)\s+from\s+["']@dsnewline\/ui["']/g)) {
    const clause = match[1]?.trim() ?? "";
    if (clause.startsWith("*")) continue;
    if (/^[A-Za-z0-9_]+$/.test(clause)) {
      invalidDefault = true;
      continue;
    }
    const named = /\{([^}]+)\}/.exec(clause);
    if (!named?.[1]) continue;
    for (const part of named[1].split(",")) {
      const piece = part.trim();
      if (!piece || piece.startsWith("type ")) {
        const typeName = piece.replace(/^type\s+/, "").split(/\s+as\s+/)[0]?.trim();
        if (typeName) values.push(typeName);
        continue;
      }
      const name = piece.split(/\s+as\s+/)[0]?.trim();
      if (name) values.push(name);
    }
  }
  return { values, invalidDefault };
}

function extractJsxAttrs(code: string, componentName: string): Array<{ name: string; value?: string }> {
  const attrs: Array<{ name: string; value?: string }> = [];
  const pattern = new RegExp(`<${componentName}\\b([^>]*?)\\/?>`, "g");
  for (const match of code.matchAll(pattern)) {
    const body = match[1] ?? "";
    for (const attr of body.matchAll(/([A-Za-z_][\w-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|\{[^}]*\}))?/g)) {
      const name = attr[1];
      if (!name || name === "className") {
        attrs.push({ name: name ?? "className", value: attr[2] ?? attr[3] });
        continue;
      }
      attrs.push({ name, value: attr[2] ?? attr[3] });
    }
  }
  return attrs;
}

export function validateUsage(
  registry: ComponentRegistry,
  access: Access,
  args: { name?: string; props?: string[]; code?: string },
):
  | ToolSuccess<{ name?: string; valid: true; checkedProps: string[]; checkedExports: string[] }>
  | ToolFailure {
  if (args.props?.length && !args.name) {
    return {
      ok: false,
      error: {
        code: "invalid_argument",
        message: "Pass the component name when validating props.",
      },
    };
  }

  const visible = componentsFor(registry, access);
  const exportNames = new Set(visible.flatMap((component) => [...component.exports, ...component.types]));
  const unknownExports: string[] = [];
  const unknownProps: string[] = [];
  const invalidValues: Array<{ prop: string; value: string; allowed: string[] }> = [];
  let component: ComponentRecord | undefined;

  if (args.name) {
    const resolved = requireComponent(registry, access, args.name);
    if ("ok" in resolved) return resolved;
    component = resolved;
  }

  const imported = args.code ? extractImportedNames(args.code) : { values: [], invalidDefault: false };
  if (imported.invalidDefault) {
    unknownExports.push("default");
  }
  for (const item of imported.values) {
    if (!exportNames.has(item)) unknownExports.push(item);
  }

  const explicitProps = new Set(args.props ?? []);
  const targets = new Map<string, ComponentRecord>();
  if (component) targets.set(component.name, component);
  if (args.code) {
    for (const item of imported.values) {
      const owner = visible.find((entry) => entry.exports.includes(item) || entry.types.includes(item));
      if (owner) targets.set(owner.name, owner);
    }
  }

  const checkedProps: string[] = [];
  for (const target of targets.values()) {
    const props = new Set<string>();
    if (component && target.name === component.name) {
      for (const prop of explicitProps) props.add(prop);
    }
    if (args.code) {
      for (const exportName of target.exports) {
        for (const attr of extractJsxAttrs(args.code, exportName)) {
          props.add(attr.name);
          const allowed = allowedValuesFor(target, attr.name);
          if (attr.value && allowed && allowed.length > 0 && !allowed.includes(attr.value)) {
            invalidValues.push({ prop: attr.name, value: attr.value, allowed });
          }
        }
      }
    }
    for (const prop of props) {
      checkedProps.push(prop);
      if (!propAllowed(target, prop)) unknownProps.push(`${target.name}.${prop}`);
    }
  }

  if (unknownExports.length || unknownProps.length || invalidValues.length) {
    return {
      ok: false,
      error: {
        code: "invalid_usage",
        message: "Usage does not match the DSN UI registry.",
        unknownExports: unknownExports.length ? unknownExports : undefined,
        unknownProps: unknownProps.length ? unknownProps : undefined,
        invalidValues: invalidValues.length ? invalidValues : undefined,
      },
    };
  }

  return {
    ok: true,
    name: component?.name,
    valid: true,
    checkedProps,
    checkedExports: imported.values,
  };
}

export function getMigrationGuide(
  registry: ComponentRegistry,
  args: { from?: string; to?: string },
): ToolSuccess<{ guides: MigrationGuide[] }> | ToolFailure {
  let guides = registry.migrations;
  if (args.to) guides = guides.filter((guide) => guide.to === args.to || guide.id === args.to);
  if (args.from && guides.length === 0) {
    return {
      ok: false,
      error: {
        code: "not_found",
        message: `No published migration guide from ${args.from}${args.to ? ` to ${args.to}` : ""}.`,
      },
    };
  }
  if (guides.length === 0) {
    return {
      ok: false,
      error: {
        code: "not_found",
        message: "No published migration guide matches that request.",
      },
    };
  }
  return { ok: true, guides };
}
