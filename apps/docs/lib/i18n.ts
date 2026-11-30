export const locales = ["en", "ru"] as const;

export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Flag ISO + labels for the language switcher */
export const localeMeta: Record<
  Locale,
  { flag: string; label: string; native: string; short: string }
> = {
  en: { flag: "GB", label: "English", native: "English", short: "EN" },
  ru: { flag: "RU", label: "Russian", native: "Русский", short: "RU" },
};

export function pickLocalized(
  map: { en: string; ru?: string } & Partial<Record<Locale, string>>,
  locale: Locale,
): string {
  return map[locale] ?? map.en;
}

type Dictionary = {
  nav: {
    docs: string;
    components: string;
    playground: string;
    search: string;
    templates: string;
    themes: string;
    pricing: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    installLabel: string;
  };
  showcase: {
    title: string;
    subtitle: string;
  };
  features: {
    title: string;
    items: Array<{ title: string; description: string }>;
  };
  pricing: {
    title: string;
    subtitle: string;
    community: { name: string; price: string; description: string; features: string[] };
    pro: { name: string; price: string; description: string; features: string[]; cta: string };
  };
  footer: {
    product: string;
    resources: string;
    company: string;
    rights: string;
  };
  docs: {
    onThisPage: string;
    previous: string;
    next: string;
    preview: string;
    code: string;
    copy: string;
    copied: string;
    install: string;
  };
};

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    nav: {
      docs: "Docs",
      components: "Components",
      playground: "Playground",
      search: "Search…",
      templates: "Templates",
      themes: "Themes",
      pricing: "Pricing",
    },
    hero: {
      eyebrow: "DSN UI · Design system",
      title: "Interfaces that feel finished.",
      subtitle:
        "Accessible React components, design tokens, and themes — one package for products that need to look sharp and ship fast.",
      ctaPrimary: "Get started",
      ctaSecondary: "Browse components",
      installLabel: "Install",
    },
    showcase: {
      title: "Built for real product UI",
      subtitle: "Forms, data, feedback, and navigation — the same tokens everywhere.",
    },
    features: {
      title: "Why DSN UI",
      items: [
        {
          title: "Accessible by default",
          description: "Radix primitives, keyboard navigation, and WAI-ARIA patterns built in.",
        },
        {
          title: "Design tokens first",
          description: "Semantic CSS variables for color, type, space, radius, motion, and themes.",
        },
        {
          title: "Ship your way",
          description: "Use the npm package or pull source into your repo with the dsn-ui CLI.",
        },
        {
          title: "Production tooling",
          description: "Strict TypeScript, Storybook, Vitest, and docs that stay in sync.",
        },
      ],
    },
    pricing: {
      title: "Simple pricing",
      subtitle: "Start free. Upgrade later for kits, templates, and premium blocks.",
      community: {
        name: "Community",
        price: "Free",
        description: "Core components under MIT for personal and commercial use.",
        features: [
          "All Community components",
          "Design tokens & themes",
          "CLI + registry",
          "Docs & Storybook",
        ],
      },
      pro: {
        name: "Pro",
        price: "Coming soon",
        description: "Advanced kits and templates in a private repository.",
        features: [
          "Dashboard / Chat / Auth kits",
          "Premium templates",
          "Extended animations",
          "Figma Design Kit",
        ],
        cta: "Join waitlist",
      },
    },
    footer: {
      product: "Product",
      resources: "Resources",
      company: "Company",
      rights: "All rights reserved.",
    },
    docs: {
      onThisPage: "On this page",
      previous: "Previous",
      next: "Next",
      preview: "Preview",
      code: "Code",
      copy: "Copy",
      copied: "Copied",
      install: "Installation",
    },
  },
  ru: {
    nav: {
      docs: "Документация",
      components: "Компоненты",
      search: "Поиск…",
      templates: "Шаблоны",
      themes: "Темы",
      pricing: "Цены",
      playground: "Песочница",
    },
    hero: {
      eyebrow: "DSN UI · Дизайн-система",
      title: "Интерфейсы, которые выглядят готовыми.",
      subtitle:
        "Доступные React-компоненты, токены и темы — один пакет для продуктов, которые должны выглядеть уверенно и быстро выходить в прод.",
      ctaPrimary: "Начать",
      ctaSecondary: "Компоненты",
      installLabel: "Установка",
    },
    showcase: {
      title: "Для настоящего product UI",
      subtitle: "Формы, данные, фидбек и навигация — одни и те же токены везде.",
    },
    features: {
      title: "Почему DSN UI",
      items: [
        {
          title: "Доступность по умолчанию",
          description: "Примитивы Radix, клавиатурная навигация и паттерны WAI-ARIA.",
        },
        {
          title: "Сначала токены",
          description: "Семантические CSS-переменные для цвета, типографики, отступов и движения.",
        },
        {
          title: "Как удобно вам",
          description: "Устанавливайте через npm или добавляйте код в проект через CLI.",
        },
        {
          title: "Production tooling",
          description: "Strict TypeScript, Storybook, Vitest и документация в синхроне.",
        },
      ],
    },
    pricing: {
      title: "Простые тарифы",
      subtitle: "Начните бесплатно. Pro — когда понадобятся киты и шаблоны.",
      community: {
        name: "Community",
        price: "Бесплатно",
        description: "Базовые компоненты под MIT для личного и коммерческого использования.",
        features: [
          "Все Community-компоненты",
          "Токены и темы",
          "CLI + registry",
          "Docs и Storybook",
        ],
      },
      pro: {
        name: "Pro",
        price: "Скоро",
        description: "Продвинутые наборы и шаблоны в приватном репозитории.",
        features: [
          "Dashboard / Chat / Auth kits",
          "Premium-шаблоны",
          "Расширенные анимации",
          "Figma Design Kit",
        ],
        cta: "В лист ожидания",
      },
    },
    footer: {
      product: "Продукт",
      resources: "Ресурсы",
      company: "Компания",
      rights: "Все права защищены.",
    },
    docs: {
      onThisPage: "На этой странице",
      previous: "Назад",
      next: "Далее",
      preview: "Превью",
      code: "Код",
      copy: "Скопировать",
      copied: "Скопировано",
      install: "Установка",
    },
  },
};

export function getDictionary(locale: Locale) {
  return dictionaries[locale] ?? dictionaries.en;
}
