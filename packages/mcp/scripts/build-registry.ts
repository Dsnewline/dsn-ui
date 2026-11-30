import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { bundleImport } from "./bundle.js";
import { pascalFromSlug, parseUiExports, type ExportGroup } from "../src/parse-exports.js";
import type {
  ComponentRecord,
  ComponentRegistry,
  DocEntry,
  LocaleText,
  MigrationGuide,
  PropSpec,
  StateSpec,
  TokenCatalog,
  VariantSpec,
} from "../src/registry-types.js";

type MetaProp = {
  name: string;
  type: string;
  default?: string;
  description: string | { en: string; ru: string };
};

type ComponentMeta = {
  name: string;
  description: LocaleText;
  install: string;
  importCode: string;
  props: MetaProp[];
};

type DocBullet = { code?: string; text: LocaleText };
type DocSection = {
  id: string;
  title: LocaleText;
  description?: LocaleText;
  items?: DocBullet[];
};
type DocExtras = {
  sections: DocSection[];
  motion?: LocaleText[];
  a11y?: LocaleText[];
};

type CliRegistry = {
  items: Array<{
    name: string;
    description?: string;
    categories?: string[];
    dependencies?: string[];
    registryDependencies?: string[];
  }>;
};

const CATEGORY_FALLBACK: Record<string, string> = {
  image: "data-display",
  carousel: "data-display",
  select: "forms",
  "multi-select": "forms",
  "country-select": "forms",
  "phone-input": "forms",
  label: "forms",
  popover: "overlay",
  "context-menu": "overlay",
  "card-scroll": "data-display",
  "aspect-ratio": "data-display",
  flag: "data-display",
  motion: "utilities",
<<<<<<< HEAD
  message: "ai",
  chat: "ai",
  "prompt-input": "ai",
  "chain-of-thought": "ai",
  reasoning: "ai",
  tool: "ai",
  sources: "ai",
  "inline-citation": "ai",
  suggestion: "ai",
  checkpoint: "ai",
  confirmation: "ai",
  context: "ai",
  "file-tree": "ai",
  "model-selector": "ai",
  plan: "ai",
  queue: "ai",
  "stack-trace": "ai",
  subagent: "ai",
  task: "ai",
  terminal: "ai",
  "test-results": "ai",
=======
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
};

const PACKAGE_INSTALL = {
  npm: "npm install @dsnewline/ui",
  pnpm: "pnpm add @dsnewline/ui",
  yarn: "yarn add @dsnewline/ui",
  bun: "bun add @dsnewline/ui",
};

const STYLES = `@import "@dsnewline/ui/styles.css";`;

function locale(en: string, ru = en): LocaleText {
  return { en, ru };
}

function asLocale(value: string | LocaleText | undefined, fallback: string): LocaleText {
  if (!value) return locale(fallback);
  if (typeof value === "string") return locale(value);
  return { en: value.en, ru: value.ru || value.en };
}

function titleFromSlug(slug: string): string {
  return pascalFromSlug(slug).replace(/([a-z0-9])([A-Z])/g, "$1 $2");
}

function quotedValues(type: string): string[] {
  return [...type.matchAll(/"([^"]+)"|'([^']+)'/g)]
    .map((match) => match[1] || match[2] || "")
    .filter(Boolean);
}

function unique(values: string[]): string[] {
  return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

function keywordsFrom(parts: string[]): string[] {
  const stop = new Set(["the", "and", "with", "for", "from", "that", "this", "component", "компонент", "для"]);
  const tokens = parts
    .join(" ")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .split(/[^a-z0-9а-яё+-]+/i)
    .filter((token) => token.length > 2 && !stop.has(token));
  return unique(tokens);
}

function resolveModule(repo: string, specifier: string, fromFile: string): string | undefined {
  if (specifier === "@dsnewline/flags") return path.join(repo, "packages", "flags", "src", "index.ts");
  if (!specifier.startsWith(".")) return undefined;
  const base = path.resolve(path.dirname(fromFile), specifier);
  const candidates = [
    `${base}.tsx`,
    `${base}.ts`,
    path.join(base, "index.tsx"),
    path.join(base, "index.ts"),
  ];
  return candidates.find((candidate) => existsSync(candidate));
}

<<<<<<< HEAD
function sourceFilesFor(repo: string, group: ExportGroup, uiIndex: string): string[] {
  const files = group.moduleSpecifiers.flatMap((specifier) => {
    const resolved = resolveModule(repo, specifier, uiIndex);
    return resolved ? [resolved] : [];
  });
=======
function sourceFilesFor(repo: string, group: ExportGroup, resolved?: string): string[] {
  const files = resolved ? [resolved] : [];
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  if (group.slug === "flag") {
    const flag = path.join(repo, "packages", "flags", "src", "components", "flag.tsx");
    if (existsSync(flag)) files.push(flag);
  }
  return files;
}

function readSources(files: string[]): string {
  return files.map((file) => readFileSync(file, "utf8")).join("\n");
}

function parseSource(file: string): ts.SourceFile {
  const text = readFileSync(file, "utf8");
  return ts.createSourceFile(
    file,
    text,
    ts.ScriptTarget.Latest,
    true,
    file.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
}

function leadingComment(node: ts.Node): string | undefined {
  const text = node.getSourceFile().getFullText();
  const head = text.slice(node.getFullStart(), node.getStart());
  const match = /\/\*\*([\s\S]*?)\*\//.exec(head);
  if (!match?.[1]) return undefined;
  const cleaned = match[1].replace(/\s*\*\s*/g, " ").replace(/\s+/g, " ").trim();
  return cleaned || undefined;
}

function collectLiteralProps(node: ts.TypeNode, props: PropSpec[]) {
  if (ts.isIntersectionTypeNode(node) || ts.isUnionTypeNode(node)) {
    for (const part of node.types) collectLiteralProps(part, props);
    return;
  }
  if (ts.isParenthesizedTypeNode(node)) {
    collectLiteralProps(node.type, props);
    return;
  }
  if (!ts.isTypeLiteralNode(node)) return;
  for (const member of node.members) {
    if (!ts.isPropertySignature(member) || !member.name) continue;
    const name = member.name.getText().replace(/["']/g, "");
    if (!/^[A-Za-z_]/.test(name) || props.some((prop) => prop.name === name)) continue;
    const type = member.type?.getText() ?? "unknown";
    const comment = leadingComment(member);
    const allowed = quotedValues(type);
    props.push({
      name,
      type,
      description: locale(comment || name),
      ...(allowed.length ? { allowedValues: allowed } : {}),
    });
  }
}

function extractLiteralProps(files: string[]): PropSpec[] {
  const props: PropSpec[] = [];
  for (const file of files) {
    const source = parseSource(file);
    const visit = (node: ts.Node) => {
      if (ts.isTypeAliasDeclaration(node) && node.name.text.endsWith("Props")) {
        collectLiteralProps(node.type, props);
      }
      if (ts.isInterfaceDeclaration(node) && node.name.text.endsWith("Props")) {
        for (const member of node.members) {
          if (!ts.isPropertySignature(member) || !member.name) continue;
          const name = member.name.getText().replace(/["']/g, "");
          if (!/^[A-Za-z_]/.test(name) || props.some((prop) => prop.name === name)) continue;
          const type = member.type?.getText() ?? "unknown";
          const allowed = quotedValues(type);
          const comment = leadingComment(member);
          props.push({
            name,
            type,
            description: locale(comment || name),
            ...(allowed.length ? { allowedValues: allowed } : {}),
          });
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
  }
  return props;
}

function extractDefaults(files: string[]): Map<string, string> {
  const defaults = new Map<string, string>();
  const visit = (node: ts.Node) => {
    if (ts.isParameter(node) && ts.isObjectBindingPattern(node.name)) {
      for (const element of node.name.elements) {
        if (!ts.isIdentifier(element.name) || !element.initializer) continue;
        if (!defaults.has(element.name.text)) defaults.set(element.name.text, element.initializer.getText());
      }
    }
    ts.forEachChild(node, visit);
  };
  for (const file of files) visit(parseSource(file));
  return defaults;
}

function extractUnions(files: string[]): Map<string, string[]> {
  const unions = new Map<string, string[]>();
  const visit = (node: ts.Node) => {
    if (ts.isTypeAliasDeclaration(node) && ts.isUnionTypeNode(node.type)) {
      const values = node.type.types.flatMap((part) =>
        ts.isLiteralTypeNode(part) && ts.isStringLiteral(part.literal) ? [part.literal.text] : [],
      );
      if (values.length) unions.set(node.name.text, values);
    }
    ts.forEachChild(node, visit);
  };
  for (const file of files) visit(parseSource(file));
  return unions;
}

function extractCva(files: string[]): Map<string, string[]> {
  const variants = new Map<string, string[]>();
  const visit = (node: ts.Node) => {
    if (
      ts.isCallExpression(node) &&
      ts.isIdentifier(node.expression) &&
      node.expression.text === "cva" &&
      node.arguments[1] &&
      ts.isObjectLiteralExpression(node.arguments[1])
    ) {
      const variantsProp = node.arguments[1].properties.find(
        (property) => ts.isPropertyAssignment(property) && property.name.getText() === "variants",
      );
      if (variantsProp && ts.isPropertyAssignment(variantsProp) && ts.isObjectLiteralExpression(variantsProp.initializer)) {
        for (const group of variantsProp.initializer.properties) {
          if (!ts.isPropertyAssignment(group) || !ts.isObjectLiteralExpression(group.initializer)) continue;
          const name = group.name.getText().replace(/["']/g, "");
          const values = group.initializer.properties.flatMap((property) => {
            if (!ts.isPropertyAssignment(property)) return [];
            return [property.name.getText().replace(/["']/g, "")];
          });
          variants.set(name, values);
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  for (const file of files) visit(parseSource(file));
  return variants;
}

function describeFallback(title: string, source: string, slug: string): LocaleText {
  if (slug === "motion") {
    return locale(
      "Motion helpers exported from @dsnewline/ui: MotionProvider, transitions, and variants.",
      "Хелперы анимации из @dsnewline/ui: MotionProvider, переходы и варианты.",
    );
  }
  const radix = /@radix-ui\/react-([a-z0-9-]+)/.exec(source);
  if (radix?.[1]) {
    return locale(
      `${title} is a DSN UI component built on @radix-ui/react-${radix[1]}.`,
      `${title} — компонент DSN UI на базе @radix-ui/react-${radix[1]}.`,
    );
  }
  return locale(`${title} is exported from @dsnewline/ui.`, `${title} экспортируется из @dsnewline/ui.`);
}

function externalDependencies(source: string, extra: string[] = []): string[] {
  const found = [...source.matchAll(/from\s+["']([^"']+)["']/g)].map((match) => match[1] ?? "");
  const packages = found.filter(
    (specifier) =>
      specifier &&
      !specifier.startsWith(".") &&
      specifier !== "react" &&
      specifier !== "react-dom" &&
      specifier !== "@dsnewline/ui",
  );
  return unique([...packages, ...extra]);
}

function relatedSlugs(source: string, self: string): string[] {
  const specs = [...source.matchAll(/from\s+["'](\.\/[^"']+)["']/g)].map((match) => match[1] ?? "");
  return unique(
    specs
      .map((specifier) => specifier.split("/").pop()?.replace(/\.(tsx|ts)$/, "") ?? "")
      .filter((slug) => slug && slug !== self && slug !== "index"),
  );
}

function exampleFor(componentName: string, meta?: ComponentMeta, required: string[] = []): string {
  if (meta?.importCode) return meta.importCode.trim();
  const attrs = required
    .filter((name) => /options|items/.test(name))
    .map((name) => `${name}={[]}`)
    .join(" ");
  return `import { ${componentName} } from "@dsnewline/ui";

export function Example() {
  return <${componentName}${attrs ? ` ${attrs}` : ""} />;
}`;
}

function primaryExport(group: ExportGroup, title: string): string {
  const compact = title.replace(/\s+/g, "");
  return group.symbols.find((symbol) => symbol.kind === "value" && symbol.name === compact)?.name
    ?? group.symbols.find((symbol) => symbol.kind === "value" && /^[A-Z]/.test(symbol.name))?.name
    ?? group.symbols.find((symbol) => symbol.kind === "value")?.name
    ?? compact;
}

function variantNameFromAlias(alias: string): string {
  const split = alias.match(/^[A-Z][a-z0-9]*([A-Z].*)$/);
  const tail = (split?.[1] ?? alias).replace(/Value$/, "");
  const withoutVariant = tail.endsWith("Variant") ? tail.slice(0, -"Variant".length) : tail;
  if (!withoutVariant) return "variant";
  return withoutVariant.charAt(0).toLowerCase() + withoutVariant.slice(1);
}

function variantsFrom(unions: Map<string, string[]>, cva: Map<string, string[]>, extras: DocExtras | undefined, blob: string): {
  variants: VariantSpec[];
  sizes: string[];
} {
  const variantMap = new Map<string, Set<string>>();
  const sizes = new Set<string>();
  const allow = (value: string) => blob.includes(`"${value}"`) || blob.includes(`'${value}'`);
  const add = (name: string, values: string[]) => {
    const set = variantMap.get(name) ?? new Set<string>();
    for (const value of values) if (allow(value)) set.add(value);
    if (set.size) variantMap.set(name, set);
  };

  for (const [name, values] of cva) {
    if (name === "size") for (const value of values) if (allow(value)) sizes.add(value);
    else add(name, values);
  }

  for (const [name, values] of unions) {
    if (name.endsWith("Size")) {
      for (const value of values) if (allow(value)) sizes.add(value);
    } else if (/Variant|Animation|Orientation|Status|Shape|Layout|Arrows|Side/.test(name)) {
      add(variantNameFromAlias(name), values);
    }
  }

  for (const section of extras?.sections ?? []) {
    const codes = (section.items ?? []).map((item) => item.code).filter((code): code is string => Boolean(code));
    if (section.id === "sizes") {
      for (const code of codes) if (allow(code)) sizes.add(code);
      for (const value of quotedValues(section.description?.en ?? "")) if (allow(value)) sizes.add(value);
    }
    if (section.id === "variants" || section.id === "appearance") add(section.id === "appearance" ? "appearance" : "variant", codes);
  }

  return {
    variants: [...variantMap.entries()]
      .map(([name, values]) => ({ name, values: [...values] }))
      .sort((a, b) => a.name.localeCompare(b.name)),
    sizes: [...sizes],
  };
}

function foldPropOptions(props: PropSpec[], variants: VariantSpec[], sizes: string[]) {
  const map = new Map(variants.map((item) => [item.name, new Set(item.values)]));
  const sizeSet = new Set(sizes);
  for (const prop of props) {
    if (!prop.allowedValues?.length) continue;
    const leaf = prop.name.split(/[/|.]/).map((part) => part.trim()).pop() ?? prop.name;
    if (leaf === "size") {
      for (const value of prop.allowedValues) sizeSet.add(value);
    } else if (leaf === "variant" || leaf === "appearance") {
      const set = map.get(leaf) ?? new Set<string>();
      for (const value of prop.allowedValues) set.add(value);
      map.set(leaf, set);
    }
  }
  return {
    variants: [...map.entries()]
      .map(([name, values]) => ({ name, values: [...values] }))
      .sort((a, b) => a.name.localeCompare(b.name)),
    sizes: [...sizeSet],
  };
}

function statesFrom(props: PropSpec[], extras: DocExtras | undefined): StateSpec[] {
  const states: StateSpec[] = [];
  const section = extras?.sections.find((item) => item.id === "states");
  for (const item of section?.items ?? []) {
    if (!item.code) continue;
    states.push({ name: item.code, description: item.text });
  }
  if (section?.description && states.length === 0) {
    states.push({ name: section.id, description: section.description });
  }
  for (const name of ["disabled", "loading", "locked", "open", "checked"]) {
    if (props.some((prop) => prop.name === name || prop.name.includes(name)) && !states.some((state) => state.name === name)) {
      const prop = props.find((item) => item.name === name || item.name.endsWith(`.${name}`));
      states.push({ name, description: prop?.description });
    }
  }
  return states;
}

function animationsFrom(source: string, extras: DocExtras | undefined): LocaleText[] {
  const items = [...(extras?.motion ?? [])];
  if (source.includes("animate-spin") && !items.some((item) => item.en.includes("animate-spin"))) {
    items.push(locale("The implementation uses animate-spin.", "В реализации используется animate-spin."));
  }
  if ((source.includes('from "motion') || source.includes("from 'motion")) && items.length === 0) {
    items.push(locale("The component uses the motion package.", "Компонент использует пакет motion."));
  }
  return items;
}

function accessibilityFrom(source: string, extras: DocExtras | undefined): LocaleText[] {
  const items = [...(extras?.a11y ?? [])];
  if (source.includes("@radix-ui/") && !items.some((item) => /radix/i.test(item.en))) {
    items.push(
      locale(
        "Built on a Radix primitive, which provides keyboard and focus behavior.",
        "Собран на примитиве Radix, который даёт поведение клавиатуры и фокуса.",
      ),
    );
  }
  if (items.length === 0) {
    const aria = unique([...source.matchAll(/\baria-[a-z0-9-]+/g)].map((match) => match[0] ?? ""));
    if (aria.length) {
      items.push(locale(`Markup includes ${aria.join(", ")}.`, `Разметка содержит ${aria.join(", ")}.`));
    }
  }
  return items;
}

function metaProps(meta: ComponentMeta | undefined, defaults: Map<string, string>): PropSpec[] {
  if (!meta) return [];
  return meta.props.map((prop) => {
    const allowed = quotedValues(prop.type);
    const leaf = prop.name.split(/[/|.]/).map((part) => part.trim()).find((part) => defaults.has(part));
    const fallback = prop.default ?? (leaf ? defaults.get(leaf) : undefined);
    return {
      name: prop.name,
      type: prop.type,
      ...(fallback ? { default: fallback } : {}),
      description: asLocale(prop.description, prop.name),
      ...(allowed.length ? { allowedValues: allowed } : {}),
    };
  });
}

function mergeProps(documented: PropSpec[], extracted: PropSpec[], defaults: Map<string, string>): PropSpec[] {
  const names = new Set(documented.flatMap((prop) => prop.name.split(/[/|.]/).map((part) => part.trim())));
  const extras = extracted
    .filter((prop) => !names.has(prop.name))
    .map((prop) => ({
      ...prop,
      ...(defaults.has(prop.name) && !prop.default ? { default: defaults.get(prop.name) } : {}),
    }));
  return [...documented, ...extras];
}

function parseCssVariables(css: string): TokenCatalog["cssVariables"] {
  const block = (selector: string) => {
    const match = new RegExp(`${selector}\\s*\\{([^}]*)\\}`, "m").exec(css);
    const body = match?.[1] ?? "";
    const vars = new Map<string, string>();
    for (const item of body.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
      vars.set(item[1] ?? "", (item[2] ?? "").trim());
    }
    return vars;
  };
  const light = block(":root");
  const dark = block("\\.dark");
  return [...light.entries()].map(([name, value]) => ({
    name,
    light: value,
    ...(dark.has(name) ? { dark: dark.get(name) } : {}),
  }));
}

function guideSnippets(source: string): Map<string, string[]> {
  const map = new Map<string, string[]>();
  for (const part of source.split(/if \(slug ===/).slice(1)) {
    const slug = /"([^"]+)"/.exec(part)?.[1];
    if (!slug) continue;
    const strings = [...part.slice(0, 5000).matchAll(/(?:en|ru)="([^"]{24,240})"/g)].map((match) => match[1] ?? "");
    map.set(slug, strings.slice(0, 6));
  }
  return map;
}

function migrationFrom(source: string): MigrationGuide[] {
  const index = source.indexOf('slug === "migrations"');
  if (index < 0) return [];
  const slice = source.slice(index, index + 2000);
  const en = [...slice.matchAll(/en="([^"]+)"/g)].map((match) => match[1] ?? "").at(-1);
  const ru = [...slice.matchAll(/ru="([^"]+)"/g)].map((match) => match[1] ?? "").at(-1);
  if (!en) return [];
  return [
    {
      id: "0.1.0",
      to: "0.1.0",
      title: locale("0.1.0"),
      summary: locale(en, ru || en),
    },
  ];
}

export async function buildRegistry(repo: string): Promise<ComponentRegistry> {
  const uiIndex = path.join(repo, "packages", "ui", "src", "index.ts");
<<<<<<< HEAD
  const docsRoot = path.join(repo, "apps", "docs");
  const groups = parseUiExports(readFileSync(uiIndex, "utf8"));
  const metaModule = await bundleImport<{ componentMeta: Record<string, ComponentMeta> }>(
    path.join(docsRoot, "lib", "component-meta.ts"),
  );
  const extrasModule = await bundleImport<{ componentDocExtras: Record<string, DocExtras> }>(
    path.join(docsRoot, "lib", "component-doc-extras.ts"),
    docsRoot,
  );
  const docsModule = await bundleImport<{
    docsCategories: Array<{ id: string; title: LocaleText; items: Array<{ slug: string; title: LocaleText }> }>;
  }>(path.join(docsRoot, "lib", "docs.ts"));
=======
  const metaRoot = path.join(repo, "packages", "mcp", "meta");
  const docsRoot = path.join(repo, "apps", "docs");
  const groups = parseUiExports(readFileSync(uiIndex, "utf8"));
  const metaModule = await bundleImport<{ componentMeta: Record<string, ComponentMeta> }>(
    path.join(metaRoot, "component-meta.ts"),
  );
  const extrasModule = await bundleImport<{ componentDocExtras: Record<string, DocExtras> }>(
    path.join(metaRoot, "component-doc-extras.ts"),
    metaRoot,
  );
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  const tokenModule = await bundleImport<{
    breakpoints: Record<string, string>;
    radius: Record<string, string>;
    spacing: Record<string, string>;
    zIndex: Record<string, number>;
    motion: { duration: Record<string, string>; easing: Record<string, string> };
  }>(path.join(repo, "packages", "tokens", "src", "index.ts"));
  const themeModule = await bundleImport<{
    themes: ComponentRegistry["themes"];
  }>(path.join(repo, "packages", "themes", "src", "presets.ts"));
  const uiPackage = JSON.parse(readFileSync(path.join(repo, "packages", "ui", "package.json"), "utf8")) as {
    version: string;
    peerDependencies?: Record<string, string>;
  };
  const cliRegistry = JSON.parse(readFileSync(path.join(repo, "registry", "registry.json"), "utf8")) as CliRegistry;
  const cliByName = new Map(cliRegistry.items.map((item) => [item.name, item]));
<<<<<<< HEAD
  const docsSource = readFileSync(path.join(docsRoot, "content", "docs-content.tsx"), "utf8");
  const snippets = guideSnippets(docsSource);
  const navSlugs = new Set(
    docsModule.docsCategories.flatMap((category) => category.items.map((item) => item.slug)),
  );

  const components: ComponentRecord[] = groups.map((group) => {
    const files = sourceFilesFor(repo, group, uiIndex);
=======
  const docsContentPath = path.join(docsRoot, "content", "docs-content.tsx");
  const docsSource = existsSync(docsContentPath) ? readFileSync(docsContentPath, "utf8") : "";
  const snippets = docsSource ? guideSnippets(docsSource) : new Map<string, string[]>();
  const navSlugs = new Set(
    Object.keys(metaModule.componentMeta).map((slug) => `components/${slug}`),
  );

  const components: ComponentRecord[] = groups.map((group) => {
    const resolved = resolveModule(repo, group.moduleSpecifier, uiIndex);
    const files = sourceFilesFor(repo, group, resolved);
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
    const source = readSources(files);
    const meta = metaModule.componentMeta[group.slug];
    const extras = extrasModule.componentDocExtras[group.slug];
    const cli = cliByName.get(group.slug);
    const title = meta?.name ?? titleFromSlug(group.slug);
    const defaults = extractDefaults(files);
    const extracted = extractLiteralProps(files);
    const props = mergeProps(metaProps(meta, defaults), extracted, defaults);
    const blob = `${source}\n${meta?.props.map((prop) => prop.type).join("\n") ?? ""}`;
    const shaped = variantsFrom(extractUnions(files), extractCva(files), extras, blob);
    const { variants, sizes } = foldPropOptions(props, shaped.variants, shaped.sizes);
    const availability = /@dsn-availability\s+pro/.test(source) ? "pro" : "community";
<<<<<<< HEAD
    const aiDocPath = `ai-elements/${group.slug}`;
    const componentDocPath = `components/${group.slug}`;
    const docPath = navSlugs.has(aiDocPath) ? aiDocPath
      : Boolean(meta) || navSlugs.has(componentDocPath) ? componentDocPath : undefined;
    const docs = {
      en: docPath
        ? `https://ui.dsnewline.ru/en/docs/${docPath}`
        : `https://ui.dsnewline.ru/registry/components/${group.slug}.json`,
      ru: docPath
        ? `https://ui.dsnewline.ru/ru/docs/${docPath}`
=======
    const hasDocPage = Boolean(meta) || navSlugs.has(`components/${group.slug}`);
    const docs = {
      en: hasDocPage
        ? `https://ui.dsnewline.ru/en/docs/components/${group.slug}`
        : `https://ui.dsnewline.ru/registry/components/${group.slug}.json`,
      ru: hasDocPage
        ? `https://ui.dsnewline.ru/ru/docs/components/${group.slug}`
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
        : `https://ui.dsnewline.ru/registry/components/${group.slug}.json`,
    };
    const primary = primaryExport(group, title);
    const required = extracted.filter((prop) => !prop.type.includes("?") && !defaults.has(prop.name)).map((prop) => prop.name);
    const description = meta?.description ?? describeFallback(title, source, group.slug);
    const cliCommand =
      meta?.install.includes("dsn-ui") && meta.install.includes("add")
        ? meta.install
        : cli
          ? `npx dsn-ui@latest add ${group.slug}`
          : null;

    return {
      name: group.slug,
      title,
      description,
      category: cli?.categories?.[0] ?? CATEGORY_FALLBACK[group.slug] ?? "general",
      keywords: keywordsFrom([
        group.slug,
        title,
        description.en,
        description.ru,
        cli?.categories?.join(" ") ?? "",
        ...group.symbols.map((symbol) => symbol.name),
      ]),
      exports: group.symbols.filter((symbol) => symbol.kind === "value").map((symbol) => symbol.name),
      types: group.symbols.filter((symbol) => symbol.kind === "type").map((symbol) => symbol.name),
      props,
      variants,
      sizes,
      states: statesFrom(props, extras),
      animations: animationsFrom(source, extras),
      dependencies: externalDependencies(source, cli?.dependencies ?? []),
      registryDependencies: unique([...(cli?.registryDependencies ?? []), ...relatedSlugs(source, group.slug)]),
      install: { ...PACKAGE_INSTALL, cli: cliCommand },
      styles: STYLES,
      examples: [
        {
          title: locale("Usage", "Использование"),
          code: exampleFor(primary, meta, required),
        },
      ],
      accessibility: accessibilityFrom(source, extras),
      acceptsNativeProps: /\.\.\.props|ComponentProps|HTMLAttributes|HTMLMotionProps/.test(source),
      version: uiPackage.version,
      availability,
      docs,
    };
  });

  components.sort((a, b) => a.name.localeCompare(b.name));

  const publicComponents = components.filter((component) => component.availability === "community");
  const css = readFileSync(path.join(repo, "packages", "tokens", "src", "tokens.css"), "utf8");
  const tokens: TokenCatalog = {
    cssVariables: parseCssVariables(css),
    breakpoints: tokenModule.breakpoints,
    radius: tokenModule.radius,
    spacing: tokenModule.spacing,
    zIndex: tokenModule.zIndex,
    motion: tokenModule.motion,
    importCss: ["@dsnewline/ui/styles.css", "@dsnewline/tokens/tokens.css"],
  };

<<<<<<< HEAD
  const docs: DocEntry[] = [
    ...docsModule.docsCategories.flatMap((category) =>
      category.items.map((item) => ({
        id: item.slug,
        kind: "guide" as const,
        title: item.title,
        text: locale(
          snippets.get(item.slug)?.[0] || item.title.en,
          snippets.get(item.slug)?.[1] || item.title.ru,
        ),
        url: {
          en: `https://ui.dsnewline.ru/en/docs/${item.slug}`,
          ru: `https://ui.dsnewline.ru/ru/docs/${item.slug}`,
        },
      })),
    ),
=======
  const guideSlugs = [
    { slug: "introduction", title: locale("Introduction", "Введение") },
    { slug: "installation", title: locale("Installation", "Установка") },
    { slug: "quick-start", title: locale("Quick Start", "Быстрый старт") },
    { slug: "cli", title: locale("CLI", "CLI") },
    { slug: "accessibility", title: locale("Accessibility", "Доступность") },
    { slug: "changelog", title: locale("Changelog", "Changelog") },
    { slug: "theming", title: locale("Theming", "Темизация") },
    { slug: "dark-mode", title: locale("Dark Mode", "Тёмная тема") },
    { slug: "design-tokens", title: locale("Design tokens", "Дизайн-токены") },
    { slug: "integrations/nextjs", title: locale("Next.js", "Next.js") },
    { slug: "integrations/ai", title: locale("AI agents", "AI-агенты") },
  ];

  const docs: DocEntry[] = [
    ...guideSlugs.map((item) => ({
      id: item.slug,
      kind: "guide" as const,
      title: item.title,
      text: locale(
        snippets.get(item.slug)?.[0] || item.title.en,
        snippets.get(item.slug)?.[1] || item.title.ru,
      ),
      url: {
        en: `https://ui.dsnewline.ru/en/docs/${item.slug}`,
        ru: `https://ui.dsnewline.ru/ru/docs/${item.slug}`,
      },
    })),
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
    ...publicComponents.map((component) => ({
      id: `component:${component.name}`,
      kind: "component" as const,
      title: locale(component.title),
      text: locale(
        `${component.description.en} ${component.props.map((prop) => prop.name).join(" ")}`,
        `${component.description.ru} ${component.props.map((prop) => prop.name).join(" ")}`,
      ),
      url: component.docs,
    })),
  ];

  return {
    name: "dsn-ui",
    version: uiPackage.version,
    homepage: "https://ui.dsnewline.ru",
    mcp: {
      stdioCommand: "npx dsn-ui@latest mcp",
      httpPath: "/mcp",
      plannedHost: "https://mcp.ui.dsnewline.ru/mcp",
    },
    packageName: "@dsnewline/ui",
    importFrom: "@dsnewline/ui",
    peerDependencies: uiPackage.peerDependencies ?? {},
    components: publicComponents,
    tokens,
    themes: themeModule.themes,
    docs,
    migrations: migrationFrom(docsSource),
  };
}
