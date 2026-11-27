import type { ComponentRegistry, LocaleText } from "../src/registry-types.js";
import { renderAgentsMarkdown } from "../src/instructions.js";

const HOME = "https://ui.dsnewline.ru";

function line(items: string[]): string {
  return items.filter(Boolean).join("\n");
}

export function renderLlms(registry: ComponentRegistry, locale: "en" | "ru"): string {
  const title = locale === "ru" ? "DSN UI" : "DSN UI";
  const summary =
    locale === "ru"
      ? "Самостоятельная React-библиотека и дизайн-система DSNewLine. Импортируйте компоненты из @dsnewline/ui и используйте дизайн-токены."
      : "A React component library and design system by DSNewLine. Import components from @dsnewline/ui and use the design tokens.";
  const docs = registry.docs
    .filter((entry) => entry.kind === "guide")
    .map((entry) => `- [${entry.title[locale]}](${entry.url[locale]}): ${entry.text[locale].slice(0, 160)}`)
    .join("\n");
  const components = registry.components
    .map((component) => `- [${component.title}](${component.docs[locale]}): ${component.description[locale]}`)
    .join("\n");
  return line([
    `# ${title}`,
    "",
    `> ${summary}`,
    "",
    locale === "ru"
      ? "Не придумывайте компоненты и props. Проверяйте реестр или MCP."
      : "Do not invent components or props. Check the registry or MCP.",
    "",
    locale === "ru" ? "## Документация" : "## Docs",
    "",
    docs,
    "",
    locale === "ru" ? "## Компоненты" : "## Components",
    "",
    components,
    "",
    locale === "ru" ? "## Дополнительно" : "## Optional",
    "",
    `- [${locale === "ru" ? "Полная документация" : "Full documentation"}](${HOME}${locale === "ru" ? "/ru" : ""}/llms-full.txt)`,
    `- [registry.json](${HOME}/registry.json)`,
    "",
  ]);
}

export function renderLlmsFull(registry: ComponentRegistry, locale: "en" | "ru"): string {
  const intro = renderLlms(registry, locale);
  const blocks = registry.components.map((component) => {
    const props = component.props
      .map((prop) => {
        const allowed = prop.allowedValues?.length ? ` [${prop.allowedValues.join(", ")}]` : "";
        const fallback = prop.default ? ` = ${prop.default}` : "";
        return `- \`${prop.name}\`: ${prop.type}${fallback}${allowed} — ${prop.description[locale]}`;
      })
      .join("\n");
    const example = component.examples[0]?.code ?? "";
    return line([
      `## ${component.title}`,
      "",
      component.description[locale],
      "",
      `- ${locale === "ru" ? "Категория" : "Category"}: ${component.category}`,
      `- ${locale === "ru" ? "Доступность" : "Availability"}: ${component.availability}`,
      `- ${locale === "ru" ? "Версия" : "Version"}: ${component.version}`,
      `- ${locale === "ru" ? "Экспорты" : "Exports"}: ${component.exports.join(", ")}`,
      `- ${locale === "ru" ? "Зависимости" : "Dependencies"}: ${component.dependencies.join(", ") || "—"}`,
      "",
      "```tsx",
      example.trim(),
      "```",
      "",
      props,
      "",
    ]);
  });
  const tokens = registry.tokens.cssVariables
    .slice(0, 40)
    .map((token) => `- \`${token.name}\`: ${token.light ?? ""}`)
    .join("\n");
  return line([
    intro.trim(),
    "",
    locale === "ru" ? "# Правила импорта" : "# Import rules",
    "",
    "```tsx",
    'import { Button } from "@dsnewline/ui";',
    "```",
    "",
    "```css",
    '@import "@dsnewline/ui/styles.css";',
    "```",
    "",
    locale === "ru" ? "# Дизайн-токены" : "# Design tokens",
    "",
    tokens,
    "",
    blocks.join("\n"),
  ]);
}

export function renderPublicAgents(registry: ComponentRegistry): string {
  const list = registry.components
    .map((component) => `- \`${component.name}\` — ${component.description.en} Exports: ${component.exports.join(", ")}.`)
    .join("\n");
  const tokenNames = registry.tokens.cssVariables
    .filter((token) =>
      ["--background", "--foreground", "--primary", "--border", "--ring", "--radius"].includes(token.name),
    )
    .map((token) => `\`${token.name}\``)
    .join(", ");
  return `${renderAgentsMarkdown({ repo: false }).trim()}

## Components

${list}

## Tokens

Import \`@dsnewline/ui/styles.css\`. Core variables include ${tokenNames}.

## Package peers

${Object.entries(registry.peerDependencies)
  .map(([name, version]) => `- \`${name}\`: ${version}`)
  .join("\n")}
`;
}

export function renderRepoAgents(registry: ComponentRegistry): string {
  return `${renderAgentsMarkdown({ repo: true }).trim()}

## Public component slugs

${registry.components.map((component) => `- ${component.name}`).join("\n")}
`;
}

export function localeText(en: string, ru: string): LocaleText {
  return { en, ru };
}
