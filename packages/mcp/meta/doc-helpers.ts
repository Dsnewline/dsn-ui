export type Locale = "en" | "ru";

export type Localized = { en: string; ru: string };

export type PropRow = {
  name: string;
  type: string;
  default?: string;
  description: string | Localized;
};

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

export function pickLocalized(map: Localized, locale: Locale): string {
  return map[locale] ?? map.en;
}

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

export function d(en: string, ru: string): Localized {
  return { en, ru };
}
