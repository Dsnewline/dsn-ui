import { pickLocalized, type Locale } from "./i18n";
import {
  type DocVersionMeta,
  getDocAvailabilityBadge,
  isDocAvailableInVersion,
  type DocAvailabilityBadge,
  type SelectableDocsVersion,
  DSN_UI_VERSION,
} from "./version";

export type DocNavItem = DocVersionMeta & {
  slug: string;
  title: { en: string; ru: string };
  sections?: DocNavItem[];
  /** Show Soon badge; item is not navigable */
  soon?: boolean;
};

export type DocNavCategory = DocVersionMeta & {
  id: string;
  title: { en: string; ru: string };
  defaultOpen?: boolean;
  items: DocNavItem[];
};

export type VersionedDocNavItem = DocNavItem & {
  badge?: DocAvailabilityBadge | null;
};

export type VersionedDocNavCategory = Omit<DocNavCategory, "items"> & {
  items: VersionedDocNavItem[];
  badge?: DocAvailabilityBadge | null;
};

/**
 * Release facts:
 * - 0.1.0 (CHANGELOG): Button, Input, Checkbox, Switch, Badge, Card, Avatar,
 *   Dialog, Dropdown Menu, Tabs, Tooltip, Separator, Skeleton, Toast, Label,
 *   tokens, ThemeProvider, docs, CLI.
 * - 0.1.1: remaining Community components, AI Elements, Label/Textarea/Input OTP expansions.
 */
export const docsCategories: DocNavCategory[] = [
  {
    id: "getting-started",
    title: { en: "Getting started", ru: "Начало работы" },
    since: "0.1.0",
    defaultOpen: true,
    items: [
      { slug: "introduction", title: { en: "Introduction", ru: "Введение" }, since: "0.1.0" },
      { slug: "installation", title: { en: "Installation", ru: "Установка" }, since: "0.1.0" },
      { slug: "quick-start", title: { en: "Quick Start", ru: "Быстрый старт" }, since: "0.1.0" },
      { slug: "cli", title: { en: "CLI", ru: "CLI" }, since: "0.1.0" },
      { slug: "accessibility", title: { en: "Accessibility", ru: "Доступность" }, since: "0.1.0" },
      { slug: "changelog", title: { en: "Changelog", ru: "Changelog" }, since: "0.1.0", updatedIn: "0.1.1" },
    ],
  },
  {
    id: "components",
    title: { en: "Components", ru: "Компоненты" },
    since: "0.1.0",
    defaultOpen: true,
    items: [
      { slug: "components/button", title: { en: "Button", ru: "Button" }, since: "0.1.0" },
      { slug: "components/input", title: { en: "Input", ru: "Input" }, since: "0.1.0", updatedIn: "0.1.1" },
      { slug: "components/label", title: { en: "Label", ru: "Подпись поля" }, since: "0.1.0", updatedIn: "0.1.1" },
      { slug: "components/textarea", title: { en: "Textarea", ru: "Textarea" }, since: "0.1.1" },
      { slug: "components/checkbox", title: { en: "Checkbox", ru: "Checkbox" }, since: "0.1.0" },
      { slug: "components/radio-group", title: { en: "Radio Group", ru: "Radio Group" }, since: "0.1.1" },
      { slug: "components/switch", title: { en: "Switch", ru: "Switch" }, since: "0.1.0" },
      { slug: "components/slider", title: { en: "Slider", ru: "Slider" }, since: "0.1.1" },
      { slug: "components/select", title: { en: "Select", ru: "Select" }, since: "0.1.1" },
      { slug: "components/combobox", title: { en: "Combobox", ru: "Combobox" }, since: "0.1.1" },
      { slug: "components/multi-select", title: { en: "MultiSelect", ru: "MultiSelect" }, since: "0.1.1" },
      { slug: "components/input-otp", title: { en: "Input OTP", ru: "Input OTP" }, since: "0.1.1" },
      { slug: "components/form", title: { en: "Form", ru: "Form" }, since: "0.1.1" },
      { slug: "components/badge", title: { en: "Badge", ru: "Badge" }, since: "0.1.0" },
      { slug: "components/card", title: { en: "Card", ru: "Card" }, since: "0.1.0" },
      { slug: "components/avatar", title: { en: "Avatar", ru: "Avatar" }, since: "0.1.0" },
      { slug: "components/tabs", title: { en: "Tabs", ru: "Tabs" }, since: "0.1.0" },
      { slug: "components/dialog", title: { en: "Dialog", ru: "Dialog" }, since: "0.1.0" },
      {
        slug: "components/dropdown-menu",
        title: { en: "Dropdown Menu", ru: "Dropdown Menu" },
        since: "0.1.0",
      },
      { slug: "components/tooltip", title: { en: "Tooltip", ru: "Tooltip" }, since: "0.1.0" },
      { slug: "components/calendar", title: { en: "Calendar", ru: "Calendar" }, since: "0.1.1" },
      { slug: "components/date-picker", title: { en: "Date Picker", ru: "Date Picker" }, since: "0.1.1" },
      { slug: "components/time-picker", title: { en: "Time Picker", ru: "Time Picker" }, since: "0.1.1" },
      { slug: "components/toggle", title: { en: "Toggle", ru: "Toggle" }, since: "0.1.1" },
      { slug: "components/toggle-group", title: { en: "Toggle Group", ru: "Toggle Group" }, since: "0.1.1" },
      { slug: "components/carousel", title: { en: "Carousel", ru: "Carousel" }, since: "0.1.1" },
      { slug: "components/image", title: { en: "Image", ru: "Image" }, since: "0.1.1" },
      { slug: "components/separator", title: { en: "Separator", ru: "Separator" }, since: "0.1.0" },
      { slug: "components/skeleton", title: { en: "Skeleton", ru: "Skeleton" }, since: "0.1.0" },
      { slug: "components/toast", title: { en: "Toast", ru: "Toast" }, since: "0.1.0" },
      { slug: "components/flag", title: { en: "Flag", ru: "Flag" }, since: "0.1.1" },
      { slug: "icons", title: { en: "Icons", ru: "Icons" }, since: "0.1.1" },
      {
        slug: "components/country-select",
        title: { en: "Country Select", ru: "Country Select" },
        since: "0.1.1",
      },
      {
        slug: "components/phone-input",
        title: { en: "Phone Input", ru: "Phone Input" },
        since: "0.1.1",
      },
      { slug: "components/table", title: { en: "Table", ru: "Table" }, since: "0.1.1" },
      {
        slug: "components/data-table",
        title: { en: "Data Table", ru: "Data Table" },
        since: "0.1.1",
      },
      {
        slug: "components/data-grid",
        title: { en: "Data Grid", ru: "Data Grid" },
        since: "0.1.1",
      },
    ],
  },
  {
    id: "ai-elements",
    title: { en: "AI Elements", ru: "AI Elements" },
    since: "0.1.1",
    defaultOpen: true,
    items: [
      { slug: "ai-elements", title: { en: "Introduction", ru: "Введение" }, since: "0.1.1" },
      {
        slug: "ai-elements/chain-of-thought",
        title: { en: "Chain of Thought", ru: "Chain of Thought" },
        since: "0.1.1",
      },
      { slug: "ai-elements/chat", title: { en: "Chat", ru: "Chat" }, since: "0.1.1" },
      { slug: "ai-elements/checkpoint", title: { en: "Checkpoint", ru: "Checkpoint" }, since: "0.1.1" },
      {
        slug: "ai-elements/confirmation",
        title: { en: "Confirmation", ru: "Confirmation" },
        since: "0.1.1",
      },
      { slug: "ai-elements/context", title: { en: "Context", ru: "Context" }, since: "0.1.1" },
      { slug: "ai-elements/file-tree", title: { en: "File Tree", ru: "File Tree" }, since: "0.1.1" },
      {
        slug: "ai-elements/inline-citation",
        title: { en: "Inline Citation", ru: "Inline Citation" },
        since: "0.1.1",
      },
      { slug: "ai-elements/message", title: { en: "Message", ru: "Message" }, since: "0.1.1" },
      {
        slug: "ai-elements/model-selector",
        title: { en: "Model Selector", ru: "Model Selector" },
        since: "0.1.1",
      },
      { slug: "ai-elements/plan", title: { en: "Plan", ru: "Plan" }, since: "0.1.1" },
      {
        slug: "ai-elements/prompt-input",
        title: { en: "Prompt Input", ru: "Prompt Input" },
        since: "0.1.1",
      },
      { slug: "ai-elements/queue", title: { en: "Queue", ru: "Queue" }, since: "0.1.1" },
      { slug: "ai-elements/reasoning", title: { en: "Reasoning", ru: "Reasoning" }, since: "0.1.1" },
      { slug: "ai-elements/sources", title: { en: "Sources", ru: "Sources" }, since: "0.1.1" },
      {
        slug: "ai-elements/stack-trace",
        title: { en: "Stack Trace", ru: "Stack Trace" },
        since: "0.1.1",
      },
      { slug: "ai-elements/subagent", title: { en: "Subagent", ru: "Subagent" }, since: "0.1.1" },
      { slug: "ai-elements/suggestion", title: { en: "Suggestion", ru: "Suggestion" }, since: "0.1.1" },
      { slug: "ai-elements/task", title: { en: "Task", ru: "Task" }, since: "0.1.1" },
      { slug: "ai-elements/terminal", title: { en: "Terminal", ru: "Terminal" }, since: "0.1.1" },
      {
        slug: "ai-elements/test-results",
        title: { en: "Test Results", ru: "Test Results" },
        since: "0.1.1",
      },
      { slug: "ai-elements/tool", title: { en: "Tool", ru: "Tool" }, since: "0.1.1" },
    ],
  },
  {
    id: "tokens",
    title: { en: "Design tokens", ru: "Дизайн-токены" },
    since: "0.1.0",
    items: [
      { slug: "design-tokens", title: { en: "Tokens", ru: "Токены" }, since: "0.1.0" },
      { slug: "typography", title: { en: "Typography", ru: "Типографика" }, since: "0.1.0", soon: true },
    ],
  },
  {
    id: "themes",
    title: { en: "Themes", ru: "Темы" },
    since: "0.1.0",
    items: [
      { slug: "theming", title: { en: "Theming", ru: "Темизация" }, since: "0.1.0" },
      { slug: "dark-mode", title: { en: "Dark Mode", ru: "Тёмная тема" }, since: "0.1.0" },
    ],
  },
  {
    id: "integrations",
    title: { en: "Integrations", ru: "Интеграции" },
    since: "0.1.0",
    items: [
      { slug: "integrations", title: { en: "Overview", ru: "Обзор" }, since: "0.1.0" },
      { slug: "integrations/nextjs", title: { en: "Next.js", ru: "Next.js" }, since: "0.1.0" },
      { slug: "integrations/ai", title: { en: "AI agents", ru: "AI-агенты" }, since: "0.1.1" },
    ],
  },
  {
    id: "migrations",
    title: { en: "Migrations", ru: "Миграции" },
    since: "0.1.0",
    items: [{ slug: "migrations", title: { en: "Overview", ru: "Обзор" }, since: "0.1.0", soon: true }],
  },
  {
    id: "pro",
    title: { en: "DSN UI Pro", ru: "DSN UI Pro" },
    since: "0.1.0",
    items: [{ slug: "pro", title: { en: "Overview", ru: "Обзор" }, since: "0.1.0", soon: true }],
  },
];

export function getDocsCategoriesForVersion(
  version: string = DSN_UI_VERSION,
): VersionedDocNavCategory[] {
  return docsCategories
    .filter((category) => isDocAvailableInVersion(category, version))
    .map((category) => {
      const items = category.items
        .filter((item) => isDocAvailableInVersion(item, version))
        .map((item) => ({
          ...item,
          badge: getDocAvailabilityBadge(item, version),
        }));
      return {
        ...category,
        items,
        badge: getDocAvailabilityBadge(category, version),
      };
    })
    .filter((category) => category.items.length > 0);
}

export const docsNavigation: DocNavItem[] = docsCategories.flatMap((category) =>
  category.items.map((item) => ({ ...item })),
);

export function flattenDocs(items: DocNavItem[] = docsNavigation): DocNavItem[] {
  return items.flatMap((item) => [item, ...(item.sections ? flattenDocs(item.sections) : [])]);
}

/** Navigable docs only (exclude Soon), optionally scoped to a docs version. */
export function flattenNavigableDocs(version: string = DSN_UI_VERSION) {
  return getDocsCategoriesForVersion(version)
    .flatMap((category) => category.items)
    .filter((item) => !item.soon);
}

export function isDocSlugAvailable(slug: string, version: string = DSN_UI_VERSION) {
  return flattenNavigableDocs(version).some((item) => item.slug === slug);
}

export function getFallbackDocsHref(locale: Locale, version: SelectableDocsVersion) {
  const first = flattenNavigableDocs(version)[0];
  const slug = first?.slug ?? "introduction";
  const base = `/${locale}/docs/${slug}`;
  if (version === DSN_UI_VERSION) return base;
  return `${base}?v=${version}`;
}

export function getDocTitle(slug: string, locale: Locale) {
  const item = flattenDocs().find((entry) => entry.slug === slug);
  return item ? pickLocalized(item.title, locale) : slug;
}

export function getAdjacentDocs(slug: string, version: string = DSN_UI_VERSION) {
  const flat = flattenNavigableDocs(version);
  const index = flat.findIndex((item) => item.slug === slug);
  return {
    prev: index > 0 ? flat[index - 1] : undefined,
    next: index >= 0 && index < flat.length - 1 ? flat[index + 1] : undefined,
  };
}

export function findCategoryForSlug(slug: string, version: string = DSN_UI_VERSION) {
  const categories = getDocsCategoriesForVersion(version);
  return (
    categories.find((category) => category.items.some((item) => item.slug === slug)) ??
    categories.find((category) =>
      category.items.some(
        (item) => slug.startsWith(`${item.slug}/`) || item.slug.startsWith(`${slug}/`),
      ),
    ) ??
    categories.find((category) =>
      category.items.some((item) => item.slug.split("/")[0] === slug.split("/")[0]),
    )
  );
}
