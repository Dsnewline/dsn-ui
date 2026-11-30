import type { Locale } from "@/lib/i18n";
import { pickLocalized } from "@/lib/i18n";
import type { PropRow } from "@/lib/component-meta";

export type Localized = { en: string; ru: string };

export type DocBullet = {
  code?: string;
  text: Localized;
};

export type DocSectionMeta = {
  id: string;
  title: Localized;
  description?: Localized;
  items?: DocBullet[];
};

export type ComponentDocExtras = {
  sections: DocSectionMeta[];
  motion?: Localized[];
  a11y: Localized[];
};

export function L({ map, locale }: { map: Localized; locale: Locale }) {
  return pickLocalized(map, locale);
}

export function expandNativeProps(extra: PropRow[] = []): PropRow[] {
  return [
    ...extra,
    {
      name: "className",
      type: "string",
      description: { en: "Extra classes", ru: "Доп. классы" },
    },
    {
      name: "...props",
      type: "HTMLAttributes",
      description: { en: "Native element props", ru: "Нативные пропсы" },
    },
  ];
}

export function d(
  en: string,
  ru: string,
): Localized {
  return { en, ru };
}
