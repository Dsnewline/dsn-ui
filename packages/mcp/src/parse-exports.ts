export type ExportSymbol = {
  name: string;
  kind: "value" | "type";
};

export type ExportGroup = {
  slug: string;
  moduleSpecifier: string;
  symbols: ExportSymbol[];
};

const EXPORT_BLOCK =
  /export\s*\{([\s\S]*?)\}\s*from\s*["']([^"']+)["']/g;

export function slugFromSpecifier(specifier: string): string {
  if (specifier === "@dsnewline/flags") return "flag";
  const base = specifier.split("/").pop() ?? specifier;
  return base.replace(/\.(tsx|ts)$/, "");
}

export function parseUiExports(source: string): ExportGroup[] {
  const groups = new Map<string, ExportGroup>();

  for (const match of source.matchAll(EXPORT_BLOCK)) {
    const body = match[1] ?? "";
    const specifier = match[2] ?? "";
    const slug = slugFromSpecifier(specifier);
    const group = groups.get(slug) ?? {
      slug,
      moduleSpecifier: specifier,
      symbols: [],
    };

    for (const rawPart of body.split(",")) {
      const part = rawPart.replace(/\s+/g, " ").trim();
      if (!part) continue;
      const isType = part.startsWith("type ");
      const withoutType = isType ? part.slice(5).trim() : part;
      const name = withoutType.split(/\s+as\s+/i)[0]?.trim();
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
