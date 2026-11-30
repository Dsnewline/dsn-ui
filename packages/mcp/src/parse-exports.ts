export type ExportSymbol = {
  name: string;
  kind: "value" | "type";
};

export type ExportGroup = {
  slug: string;
<<<<<<< HEAD
  moduleSpecifiers: string[];
=======
  moduleSpecifier: string;
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  symbols: ExportSymbol[];
};

const EXPORT_BLOCK =
<<<<<<< HEAD
  /export\s*(type\s+)?\{([\s\S]*?)\}\s*from\s*["']([^"']+)["']/g;

export function slugFromSpecifier(specifier: string): string {
  if (specifier === "@dsnewline/flags") return "flag";
  if (/^\.\/components\/ai\/(chat-(composer|part|provider)|transcript)$/.test(specifier)) return "chat";
=======
  /export\s*\{([\s\S]*?)\}\s*from\s*["']([^"']+)["']/g;

export function slugFromSpecifier(specifier: string): string {
  if (specifier === "@dsnewline/flags") return "flag";
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  const base = specifier.split("/").pop() ?? specifier;
  return base.replace(/\.(tsx|ts)$/, "");
}

export function parseUiExports(source: string): ExportGroup[] {
  const groups = new Map<string, ExportGroup>();

  for (const match of source.matchAll(EXPORT_BLOCK)) {
<<<<<<< HEAD
    const typeOnly = Boolean(match[1]);
    const body = match[2] ?? "";
    const specifier = match[3] ?? "";
    const slug = slugFromSpecifier(specifier);
    const group = groups.get(slug) ?? {
      slug,
      moduleSpecifiers: [],
      symbols: [],
    };
    if (!group.moduleSpecifiers.includes(specifier)) group.moduleSpecifiers.push(specifier);
=======
    const body = match[1] ?? "";
    const specifier = match[2] ?? "";
    const slug = slugFromSpecifier(specifier);
    const group = groups.get(slug) ?? {
      slug,
      moduleSpecifier: specifier,
      symbols: [],
    };
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f

    for (const rawPart of body.split(",")) {
      const part = rawPart.replace(/\s+/g, " ").trim();
      if (!part) continue;
<<<<<<< HEAD
      const inlineType = part.startsWith("type ");
      const isType = typeOnly || inlineType;
      const withoutType = inlineType ? part.slice(5).trim() : part;
      const name = withoutType.split(/\s+as\s+/i).at(-1)?.trim();
=======
      const isType = part.startsWith("type ");
      const withoutType = isType ? part.slice(5).trim() : part;
      const name = withoutType.split(/\s+as\s+/i)[0]?.trim();
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
      if (!name) continue;
      if (!group.symbols.some((symbol) => symbol.name === name && symbol.kind === (isType ? "type" : "value"))) {
        group.symbols.push({ name, kind: isType ? "type" : "value" });
      }
    }

    groups.set(slug, group);
  }

  return [...groups.values()];
}

export function pascalFromSlug(slug: string): string {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}
