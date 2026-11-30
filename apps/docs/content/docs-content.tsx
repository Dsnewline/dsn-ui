import type { Locale } from "@/lib/i18n";
import type { TocItem } from "@/components/toc";
import { InstallTabs } from "@/components/install-tabs";
import { CodeBlock } from "@/components/code-block";
import { componentMeta } from "@/lib/component-meta";
import { getComponentToc } from "@/lib/component-doc-extras";
import { ComponentDocPage } from "@/components/component-doc-page";
import { AiIntegrationDocs } from "@/components/ai-integration-docs";
import { AiElementsDocs } from "@/components/ai-elements-docs";
import { aiElementsMeta } from "@/lib/ai-elements-meta";

export type DocPage = {
  title: string;
  description: string;
  toc: TocItem[];
  content: React.ReactNode;
};

function EnRu({ locale, en, ru }: { locale: Locale; en: React.ReactNode; ru: React.ReactNode }) {
  return <>{locale === "ru" ? ru : en}</>;
}

export function getDocPage(slug: string, locale: Locale): DocPage | null {
  if (slug === "introduction") {
    const ru = locale === "ru";
    return {
      title: ru ? "Введение" : "Introduction",
      description: ru
        ? "DSN UI — React-библиотека и дизайн-система DSNewLine."
        : "DSN UI is the React component library and design system by DSNewLine.",
      toc: [
        { id: "what", title: ru ? "Что это" : "What it is" },
        { id: "audience", title: ru ? "Для кого" : "Who it is for" },
        { id: "packages", title: ru ? "Пакеты" : "Packages" },
        { id: "principles", title: ru ? "Принципы" : "Principles" },
        { id: "next", title: ru ? "Дальше" : "Next steps" },
      ],
      content: (
        <div className="prose-dsn">
          <h1>{ru ? "Введение" : "Introduction"}</h1>
          <p>
            <EnRu
              locale={locale}
              en="DSN UI (DSNewLine UI) is a production-oriented React component library for SaaS, CRM, admin panels, messengers, and internal tools. It ships as npm packages and as copyable source through the dsn-ui CLI."
              ru="DSN UI (DSNewLine UI) — production-ориентированная библиотека React-компонентов для SaaS, CRM, админок, мессенджеров и внутренних сервисов. Распространяется как npm-пакеты и как исходники через CLI dsn-ui."
            />
          </p>
          <h2 id="what">{ru ? "Что это" : "What it is"}</h2>
          <ul>
            <li>
              <EnRu
                locale={locale}
                en="Accessible components on Radix primitives"
                ru="Доступные компоненты на примитивах Radix"
              />
            </li>
            <li>
              <EnRu
                locale={locale}
                en="Semantic design tokens for light / dark / system themes"
                ru="Семантические дизайн-токены для light / dark / system"
              />
            </li>
            <li>
              <EnRu
                locale={locale}
                en="Strict TypeScript, Storybook, Vitest, and docs"
                ru="Strict TypeScript, Storybook, Vitest и документация"
              />
            </li>
          </ul>
          <h2 id="audience">{ru ? "Для кого" : "Who it is for"}</h2>
          <p>
            <EnRu
              locale={locale}
              en="Product engineers and design-system teams that need a ready UI kit without reinventing forms, overlays, tables, and feedback patterns."
              ru="Для продуктовых инженеров и команд дизайн-систем, которым нужен готовый UI-kit без изобретения форм, оверлеев, таблиц и фидбека с нуля."
            />
          </p>
          <h2 id="packages">{ru ? "Пакеты" : "Packages"}</h2>
          <CodeBlock
            language="bash"
            code={`@dsnewline/ui       # components
@dsnewline/tokens   # CSS variables
@dsnewline/themes   # ThemeProvider
@dsnewline/icons    # lucide re-exports
@dsnewline/flags    # country flags`}
          />
          <h2 id="principles">{ru ? "Принципы" : "Principles"}</h2>
          <ul>
            <li>Neutral monochrome identity</li>
            <li>Accessible by default</li>
            <li>Token-driven theming</li>
            <li>Strict TypeScript</li>
            <li>
              <EnRu
                locale={locale}
                en="Unfinished work is marked Soon and is not linked"
                ru="Неготовое помечено «Скоро» и не кликается"
              />
            </li>
          </ul>
          <h2 id="next">{ru ? "Дальше" : "Next steps"}</h2>
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              <EnRu locale={locale} en="Install the package" ru="Установите пакет" />
            </li>
            <li>
              <EnRu locale={locale} en="Follow Quick Start" ru="Пройдите Быстрый старт" />
            </li>
            <li>
              <EnRu locale={locale} en="Open a component page" ru="Откройте страницу компонента" />
            </li>
          </ol>
        </div>
      ),
    };
  }

  if (slug === "installation") {
    const ru = locale === "ru";
    return {
      title: ru ? "Установка" : "Installation",
      description: ru
        ? "Установка через npm / pnpm / yarn / bun и подключение стилей."
        : "Install with npm / pnpm / yarn / bun and load styles.",
      toc: [
        { id: "requirements", title: ru ? "Требования" : "Requirements" },
        { id: "package", title: ru ? "Пакет" : "Package" },
        { id: "styles", title: ru ? "Стили" : "Styles" },
        { id: "theme", title: ru ? "Тема" : "Theme" },
        { id: "cli", title: "CLI" },
      ],
      content: (
        <div className="prose-dsn">
          <h1>{ru ? "Установка" : "Installation"}</h1>
          <h2 id="requirements">{ru ? "Требования" : "Requirements"}</h2>
          <ul>
            <li>React 19+</li>
            <li>Node 20+</li>
            <li>
              <EnRu
                locale={locale}
                en="A CSS pipeline that can import package CSS (Next, Vite, etc.)"
                ru="CSS-пайплайн с поддержкой import CSS из пакетов (Next, Vite и т.д.)"
              />
            </li>
          </ul>
          <h2 id="package">{ru ? "Пакет" : "Package"}</h2>
          <InstallTabs locale={locale} />
          <CodeBlock
            code={`import { Button } from "@dsnewline/ui";

export default function App() {
  return <Button>Get started</Button>;
}`}
          />
          <h2 id="styles">{ru ? "Стили" : "Styles"}</h2>
          <CodeBlock
            language="css"
            code={`@import "@dsnewline/ui/styles.css";
/* or tokens only */
@import "@dsnewline/tokens/tokens.css";`}
          />
          <h2 id="theme">{ru ? "Тема" : "Theme"}</h2>
          <CodeBlock
            code={`import { ThemeProvider } from "@dsnewline/themes";

export function Root({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}`}
          />
          <h2 id="cli">CLI</h2>
          <p>
            <EnRu
              locale={locale}
              en="Prefer source-in-repo? Use the CLI instead of (or alongside) the package."
              ru="Нужны исходники в репозитории? Используйте CLI вместо пакета или вместе с ним."
            />
          </p>
          <CodeBlock
            language="bash"
            code={`npx dsn-ui@latest init
npx dsn-ui@latest add button dialog`}
          />
        </div>
      ),
    };
  }

  if (slug === "quick-start") {
    const ru = locale === "ru";
    return {
      title: ru ? "Быстрый старт" : "Quick Start",
      description: ru
        ? "От установки до первого экрана за несколько шагов."
        : "From install to the first screen in a few steps.",
      toc: [
        { id: "install", title: ru ? "Установка" : "Install" },
        { id: "styles", title: ru ? "Стили" : "Styles" },
        { id: "provider", title: "ThemeProvider" },
        { id: "first", title: ru ? "Первый компонент" : "First component" },
      ],
      content: (
        <div className="prose-dsn">
          <h1>{ru ? "Быстрый старт" : "Quick Start"}</h1>
          <h2 id="install">{ru ? "1. Установка" : "1. Install"}</h2>
          <CodeBlock language="bash" code={`pnpm add @dsnewline/ui @dsnewline/themes`} />
          <h2 id="styles">{ru ? "2. Стили" : "2. Styles"}</h2>
          <CodeBlock
            language="css"
            code={`@import "@dsnewline/ui/styles.css";`}
          />
          <h2 id="provider">3. ThemeProvider</h2>
          <CodeBlock
            code={`import { ThemeProvider } from "@dsnewline/themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}`}
          />
          <h2 id="first">{ru ? "4. Первый компонент" : "4. First component"}</h2>
          <CodeBlock
            code={`import { Button } from "@dsnewline/ui";
import { Plus } from "@dsnewline/icons";

export function Example() {
  return <Button before={<Plus />}>Create</Button>;
}`}
          />
          <p>
            <EnRu
              locale={locale}
              en="Next: open any component page in the sidebar for API tables and live previews."
              ru="Дальше: откройте любую страницу компонента в сайдбаре — там API и живые превью."
            />
          </p>
        </div>
      ),
    };
  }

  if (slug === "theming") {
    const ru = locale === "ru";
    return {
      title: ru ? "Темы" : "Theming",
      description: ru
        ? "Переопределяйте семантические токены без изменения исходников компонентов."
        : "Override semantic tokens without changing component source.",
      toc: [
        { id: "provider", title: "ThemeProvider" },
        { id: "tokens", title: ru ? "Токены" : "Tokens" },
        { id: "override", title: ru ? "Переопределение" : "Overrides" },
      ],
      content: (
        <div className="prose-dsn">
          <h1>{ru ? "Темы" : "Theming"}</h1>
          <p>
            <EnRu
              locale={locale}
              en="Wrap the app with ThemeProvider from @dsnewline/themes for light, dark, and system themes."
              ru="Оберните приложение в ThemeProvider из @dsnewline/themes для light, dark и system."
            />
          </p>
          <h2 id="provider">ThemeProvider</h2>
          <CodeBlock
            code={`import { ThemeProvider } from "@dsnewline/themes";

export function Root({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}`}
          />
          <h2 id="tokens">{ru ? "Токены" : "Tokens"}</h2>
          <p>
            <EnRu
              locale={locale}
              en="Components consume --primary, --background, --border, --ring and other semantic variables."
              ru="Компоненты читают --primary, --background, --border, --ring и другие семантические переменные."
            />
          </p>
          <h2 id="override">{ru ? "Переопределение" : "Overrides"}</h2>
          <CodeBlock
            language="css"
            code={`:root {
  --primary: oklch(0.25 0.02 250);
  --radius-md: 0.5rem;
}

.dark {
  --primary: oklch(0.92 0.01 250);
}`}
          />
        </div>
      ),
    };
  }

  if (slug === "dark-mode") {
    return {
      title: locale === "ru" ? "Тёмная тема" : "Dark Mode",
      description:
        locale === "ru"
          ? "Класс .dark переключает семантические токены."
          : "Toggle the .dark class to switch semantic tokens.",
      toc: [{ id: "setup", title: "Setup" }],
      content: (
        <div className="prose-dsn">
          <h1>{locale === "ru" ? "Тёмная тема" : "Dark Mode"}</h1>
          <h2 id="setup">Setup</h2>
          <CodeBlock
            code={`import { ThemeProvider } from "@dsnewline/themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}`}
          />
        </div>
      ),
    };
  }

  if (slug === "typography") {
    return {
      title: locale === "ru" ? "Типографика" : "Typography",
      description: "Geist Sans / Geist Mono with compact product-oriented scale.",
      toc: [{ id: "scale", title: "Scale" }],
      content: (
        <div className="prose-dsn">
          <h1>{locale === "ru" ? "Типографика" : "Typography"}</h1>
          <h2 id="scale">Scale</h2>
          <ul>
            <li>xs · 12px</li>
            <li>sm · 13px</li>
            <li>base · 14px</li>
            <li>lg · 16px</li>
            <li>xl · 18px</li>
            <li>2xl–4xl for display</li>
          </ul>
        </div>
      ),
    };
  }

  if (slug === "design-tokens") {
    const ru = locale === "ru";
    return {
      title: ru ? "Дизайн-токены" : "Design Tokens",
      description: ru
        ? "Цвета, типографика, отступы, радиусы, тени, motion и z-index."
        : "Colors, typography, spacing, radius, shadows, motion, and z-index.",
      toc: [
        { id: "colors", title: ru ? "Цвета" : "Colors" },
        { id: "space", title: ru ? "Отступы и радиусы" : "Space & radius" },
        { id: "motion", title: "Motion" },
        { id: "usage", title: ru ? "Использование" : "Usage" },
      ],
      content: (
        <div className="prose-dsn">
          <h1>{ru ? "Дизайн-токены" : "Design Tokens"}</h1>
          <p>
            <EnRu
              locale={locale}
              en="DSN UI is token-driven. Components read semantic CSS variables — swap the theme without rewriting JSX."
              ru="DSN UI построен на токенах. Компоненты читают семантические CSS-переменные — тему можно менять без правок JSX."
            />
          </p>
          <h2 id="colors">{ru ? "Цвета" : "Colors"}</h2>
          <CodeBlock
            language="css"
            code={`--background --foreground
--card --card-foreground
--popover --popover-foreground
--primary --primary-foreground
--secondary --secondary-foreground
--muted --muted-foreground
--accent --accent-foreground
--destructive --success --warning --info
--border --input --ring`}
          />
          <h2 id="space">{ru ? "Отступы и радиусы" : "Space & radius"}</h2>
          <CodeBlock
            language="css"
            code={`--radius-sm --radius-md --radius-lg
--shadow-xs --shadow-sm --shadow-md --shadow-lg
/* Tailwind maps: bg-background, text-foreground, border-border */`}
          />
          <h2 id="motion">Motion</h2>
          <p>
            <EnRu
              locale={locale}
              en="Durations collapse to 0ms when prefers-reduced-motion is requested."
              ru="Длительности схлопываются до 0ms при prefers-reduced-motion."
            />
          </p>
          <h2 id="usage">{ru ? "Использование" : "Usage"}</h2>
          <CodeBlock
            language="css"
            code={`@import "@dsnewline/ui/styles.css";
/* or tokens only */
@import "@dsnewline/tokens/tokens.css";`}
          />
        </div>
      ),
    };
  }

  if (slug === "accessibility") {
    const ru = locale === "ru";
    return {
      title: ru ? "Доступность" : "Accessibility",
      description: ru
        ? "WAI-ARIA, клавиатура, фокус и reduced motion."
        : "WAI-ARIA, keyboard, focus rings, and reduced motion.",
      toc: [
        { id: "baseline", title: ru ? "База" : "Baseline" },
        { id: "keyboard", title: ru ? "Клавиатура" : "Keyboard" },
        { id: "focus", title: ru ? "Фокус" : "Focus" },
        { id: "motion", title: ru ? "Движение" : "Motion" },
      ],
      content: (
        <div className="prose-dsn">
          <h1>{ru ? "Доступность" : "Accessibility"}</h1>
          <p>
            <EnRu
              locale={locale}
              en="DSN UI builds interactive surfaces on Radix primitives and keeps focus, labels, and keyboard paths first-class."
              ru="DSN UI строит интерактив на примитивах Radix и держит фокус, лейблы и клавиатурные сценарии на первом месте."
            />
          </p>
          <h2 id="baseline">{ru ? "База" : "Baseline"}</h2>
          <ul>
            <li>Dialog, Dropdown, Tabs, Tooltip, Select — Radix</li>
            <li>
              <EnRu
                locale={locale}
                en="Visible labels; aria-label on icon-only controls"
                ru="Видимые лейблы; aria-label на icon-only контролах"
              />
            </li>
            <li>
              <EnRu
                locale={locale}
                en="Disabled and loading states where the API supports them"
                ru="Disabled и loading там, где это есть в API"
              />
            </li>
          </ul>
          <h2 id="keyboard">{ru ? "Клавиатура" : "Keyboard"}</h2>
          <ul>
            <li>Tab / Shift+Tab — focus order</li>
            <li>Enter / Space — activate</li>
            <li>Escape — close overlays</li>
            <li>Arrow keys — menus, tabs, select lists</li>
          </ul>
          <h2 id="focus">{ru ? "Фокус" : "Focus"}</h2>
          <p>
            <EnRu
              locale={locale}
              en="Focus rings use the --ring token. Do not remove outline without a visible replacement."
              ru="Кольцо фокуса — токен --ring. Не убирайте outline без видимой замены."
            />
          </p>
          <h2 id="motion">{ru ? "Движение" : "Motion"}</h2>
          <p>
            <EnRu
              locale={locale}
              en="Tokens and motion presets respect prefers-reduced-motion."
              ru="Токены и motion-пресеты учитывают prefers-reduced-motion."
            />
          </p>
        </div>
      ),
    };
  }

  if (slug === "cli") {
    const ru = locale === "ru";
    return {
      title: "CLI",
      description: ru
        ? "Инициализация проекта и копирование компонентов в репозиторий."
        : "Initialize a project and copy components into your repo.",
      toc: [
        { id: "install", title: ru ? "Запуск" : "Run" },
        { id: "init", title: "init" },
        { id: "add", title: "add" },
        { id: "list", title: "list / info" },
        { id: "update", title: "update / diff" },
      ],
      content: (
        <div className="prose-dsn">
          <h1>CLI</h1>
          <p>
            <EnRu
              locale={locale}
              en="dsn-ui copies component source into your app (shadcn-style) so you own the code. Use it with or instead of the npm package."
              ru="dsn-ui копирует исходники компонентов в приложение (как shadcn) — код остаётся у вас. Можно вместе с npm-пакетом или вместо него."
            />
          </p>
          <h2 id="install">{ru ? "Запуск" : "Run"}</h2>
          <CodeBlock language="bash" code={`npx dsn-ui@latest --help`} />
          <h2 id="init">init</h2>
          <p>
            <EnRu
              locale={locale}
              en="Creates config, aliases, and base styles for the registry."
              ru="Создаёт конфиг, алиасы и базовые стили под реестр."
            />
          </p>
          <CodeBlock language="bash" code={`npx dsn-ui@latest init`} />
          <h2 id="add">add</h2>
          <CodeBlock
            language="bash"
            code={`npx dsn-ui@latest add button
npx dsn-ui@latest add dialog dropdown-menu toast`}
          />
          <h2 id="list">list / info</h2>
          <CodeBlock
            language="bash"
            code={`npx dsn-ui@latest list
npx dsn-ui@latest info button`}
          />
          <h2 id="update">update / diff</h2>
          <CodeBlock
            language="bash"
            code={`npx dsn-ui@latest update button
npx dsn-ui@latest diff button`}
          />
        </div>
      ),
    };
  }

  if (slug === "blocks") {
    return {
      title: locale === "ru" ? "Блоки" : "Blocks",
      description:
        locale === "ru"
          ? "Готовые интерфейсные блоки появятся после ядра компонентов."
          : "Ready-made interface blocks will ship after the component core.",
      toc: [{ id: "roadmap", title: "Roadmap" }],
      content: (
        <div className="prose-dsn">
          <h1>{locale === "ru" ? "Блоки" : "Blocks"}</h1>
          <h2 id="roadmap">Roadmap</h2>
          <p>
            <EnRu
              locale={locale}
              en="Community blocks are planned after v0.1. Pro kits (Dashboard, Chat, Auth, Marketing) will live in a private repository."
              ru="Community-блоки появятся после v0.1. Pro-наборы (Dashboard, Chat, Auth, Marketing) будут в приватном репозитории."
            />
          </p>
        </div>
      ),
    };
  }

  if (slug === "changelog") {
    const ru = locale === "ru";
    return {
      title: "Changelog",
      description: ru ? "История релизов DSN UI." : "Release notes for DSN UI.",
      toc: [
        { id: "v011", title: "0.1.1" },
        { id: "v010", title: "0.1.0" },
        { id: "unreleased", title: ru ? "В работе" : "In progress" },
      ],
      content: (
        <div className="prose-dsn">
          <h1>Changelog</h1>
          <h2 id="v011">0.1.1</h2>
          <ul>
            <li>
              <EnRu
                locale={locale}
                en="Label: sizes, weight, variants, status, required/optional (en/ru), composition slots"
                ru="Label (подпись поля): размеры, weight, variants, status, required/optional (en/ru), слоты"
              />
            </li>
            <li>
              <EnRu
                locale={locale}
                en="Field system: Field, FieldLabel, FieldControl, messages, fieldset/legend, floating labels"
                ru="Система Field: Field, FieldLabel, FieldControl, сообщения, fieldset/legend, floating"
              />
            </li>
            <li>
              <EnRu
                locale={locale}
                en="Mobile inputs use 16px font-size to prevent iOS focus zoom"
                ru="На мобильных у инпутов font-size 16px — без автозума iOS"
              />
            </li>
          </ul>
          <h2 id="v010">0.1.0</h2>
          <ul>
            <li>Monorepo: Turborepo + pnpm</li>
            <li>
              <EnRu
                locale={locale}
                en="Design tokens + ThemeProvider (light / dark / system)"
                ru="Дизайн-токены + ThemeProvider (light / dark / system)"
              />
            </li>
            <li>
              <EnRu
                locale={locale}
                en="Community core in @dsnewline/ui (forms, overlays, feedback, tables)"
                ru="Community-ядро в @dsnewline/ui (формы, оверлеи, фидбек, таблицы)"
              />
            </li>
            <li>
              <EnRu
                locale={locale}
                en="Docs site EN/RU, Storybook, Vitest"
                ru="Документация EN/RU, Storybook, Vitest"
              />
            </li>
            <li>CLI + local registry</li>
          </ul>
          <h2 id="unreleased">{ru ? "В работе" : "In progress"}</h2>
          <ul>
            <li>DataGrid: editing, Excel-like UX, server models</li>
            <li>Typography / Migrations / Pro kits (Soon)</li>
          </ul>
        </div>
      ),
    };
  }

  if (slug === "icons") {
    return {
      title: locale === "ru" ? "Иконки" : "Icons",
      description:
        locale === "ru"
          ? "DSN UI использует Lucide через пакет @dsnewline/icons."
          : "DSN UI uses Lucide via the @dsnewline/icons package.",
      toc: [{ id: "usage", title: locale === "ru" ? "Использование" : "Usage" }],
      content: (
        <div className="prose-dsn">
          <h1>{locale === "ru" ? "Иконки" : "Icons"}</h1>
          <p>
            <EnRu
              locale={locale}
              en="Import icons from @dsnewline/icons. Components keep icon sizing consistent via CSS."
              ru="Импортируйте иконки из @dsnewline/icons. Компоненты выравнивают размер иконок через CSS."
            />
          </p>
          <h2 id="usage">{locale === "ru" ? "Использование" : "Usage"}</h2>
          <CodeBlock
            code={`import { Search, Github } from "@dsnewline/icons";
import { Button } from "@dsnewline/ui";

export function Example() {
  return <Button><Search /> Search</Button>;
}`}
          />
        </div>
      ),
    };
  }

  if (slug === "integrations" || slug === "integrations/nextjs") {
    const ru = locale === "ru";
    return {
      title: "Next.js",
      description: ru
        ? "Подключение DSN UI к Next.js App Router: пакеты, стили, тема, RSC."
        : "Wire DSN UI into the Next.js App Router: packages, styles, theme, RSC.",
      toc: [
        { id: "install", title: ru ? "Установка" : "Install" },
        { id: "styles", title: ru ? "Стили" : "Styles" },
        { id: "theme", title: ru ? "ThemeProvider" : "ThemeProvider" },
        { id: "layout", title: ru ? "Layout" : "Layout" },
        { id: "rsc", title: "RSC / client" },
        { id: "cli", title: "CLI" },
      ],
      content: (
        <div className="prose-dsn">
          <h1>Next.js</h1>
          <p>
            <EnRu
              locale={locale}
              en="DSN UI works with the App Router. Install the packages, import CSS once, wrap the tree with ThemeProvider, then use components in Server or Client Components as needed."
              ru="DSN UI работает с App Router. Установите пакеты, один раз подключите CSS, оберните дерево в ThemeProvider и используйте компоненты в Server или Client Components."
            />
          </p>
          <h2 id="install">{ru ? "Установка" : "Install"}</h2>
          <InstallTabs locale={locale} />
          <CodeBlock
            language="bash"
            code={`pnpm add @dsnewline/ui @dsnewline/themes @dsnewline/icons`}
          />
          <h2 id="styles">{ru ? "Стили" : "Styles"}</h2>
          <p>
            <EnRu
              locale={locale}
              en="Import once in app/globals.css (or your global stylesheet)."
              ru="Импортируйте один раз в app/globals.css (или глобальный stylesheet)."
            />
          </p>
          <CodeBlock
            language="css"
            code={`@import "@dsnewline/ui/styles.css";
/* or tokens only */
@import "@dsnewline/tokens/tokens.css";`}
          />
          <h2 id="theme">ThemeProvider</h2>
          <CodeBlock
            code={`"use client";

import { ThemeProvider } from "@dsnewline/themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}`}
          />
          <h2 id="layout">Layout</h2>
          <CodeBlock
            code={`import { Providers } from "./providers";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}`}
          />
          <h2 id="rsc">RSC / client</h2>
          <ul>
            <li>
              <EnRu
                locale={locale}
                en="Most presentational components can render in Server Components."
                ru="Большинство презентационных компонентов можно рендерить в Server Components."
              />
            </li>
            <li>
              <EnRu
                locale={locale}
                en="Interactive surfaces (Dialog, Dropdown, Tabs controlled state, Toast) need a Client Component boundary."
                ru="Интерактив (Dialog, Dropdown, controlled Tabs, Toast) требует Client Component."
              />
            </li>
            <li>
              <EnRu
                locale={locale}
                en={'Add "use client" at the top of files that use hooks or event handlers.'}
                ru={'Добавляйте "use client" в файлы с хуками и обработчиками событий.'}
              />
            </li>
          </ul>
          <CodeBlock
            code={`import { Button } from "@dsnewline/ui";

export default function Page() {
  return <Button>Get started</Button>;
}`}
          />
          <h2 id="cli">CLI</h2>
          <p>
            <EnRu
              locale={locale}
              en="Prefer source in the repo? Initialize and add components with the CLI."
              ru="Нужны исходники в репозитории? Инициализируйте проект и добавляйте компоненты через CLI."
            />
          </p>
          <CodeBlock
            language="bash"
            code={`npx dsn-ui@latest init
npx dsn-ui@latest add button dialog toast`}
          />
        </div>
      ),
    };
  }

  if (slug === "integrations/ai") {
    const ru = locale === "ru";
    return {
      title: ru ? "AI-агенты" : "AI agents",
      description: ru
        ? "MCP, реестр компонентов и правила для Cursor, Claude Code и VS Code."
        : "MCP, the component registry, and rules for Cursor, Claude Code, and VS Code.",
      toc: [
        { id: "mcp", title: ru ? "Подключение MCP" : "Connect MCP" },
        { id: "cursor", title: "Cursor" },
        { id: "claude", title: "Claude Code" },
        { id: "vscode", title: "VS Code" },
        { id: "remote", title: ru ? "Удалённый сервер" : "Remote server" },
        { id: "tools", title: ru ? "Инструменты MCP" : "MCP tools" },
        { id: "prompts", title: ru ? "Запросы к агенту" : "Example requests" },
        { id: "llms", title: "llms.txt" },
        { id: "skills", title: ru ? "Skills и правила" : "Skills and rules" },
        { id: "troubleshooting", title: ru ? "Частые ошибки" : "Troubleshooting" },
      ],
      content: <AiIntegrationDocs locale={locale} />,
    };
  }

  if (slug === "migrations") {
    const ru = locale === "ru";
    return {
      title: ru ? "Миграции" : "Migrations",
      description: ru
        ? "Гайды по обновлению между версиями DSN UI."
        : "Guides for upgrading between DSN UI versions.",
      toc: [
        { id: "status", title: ru ? "Статус" : "Status" },
        { id: "v010", title: "0.1.0" },
      ],
      content: (
        <div className="prose-dsn">
          <h1>{ru ? "Миграции" : "Migrations"}</h1>
          <h2 id="status">{ru ? "Статус" : "Status"}</h2>
          <p>
            <EnRu
              locale={locale}
              en="Detailed upgrade guides for future majors are marked Soon in the sidebar. For 0.1.x stay on the current docs."
              ru="Подробные гайды апгрейда для будущих major помечены «Скоро» в сайдбаре. Для 0.1.x достаточно текущей документации."
            />
          </p>
          <h2 id="v010">0.1.0</h2>
          <p>
            <EnRu
              locale={locale}
              en="Initial release. No migration path required — install @dsnewline/ui and import styles."
              ru="Первый релиз. Миграция не нужна — установите @dsnewline/ui и подключите стили."
            />
          </p>
          <CodeBlock
            language="bash"
            code={`npm install @dsnewline/ui
# CSS
@import "@dsnewline/ui/styles.css";`}
          />
        </div>
      ),
    };
  }

  if (slug === "pro") {
    return {
      title: "DSN UI Pro",
      description:
        locale === "ru"
          ? "Продвинутые наборы и шаблоны в отдельном приватном репозитории."
          : "Advanced kits and templates in a separate private repository.",
      toc: [{ id: "scope", title: locale === "ru" ? "Состав" : "Scope" }],
      content: (
        <div className="prose-dsn">
          <h1>DSN UI Pro</h1>
          <h2 id="scope">{locale === "ru" ? "Состав" : "Scope"}</h2>
          <ul>
            <li>Dashboard Kit</li>
            <li>Chat Kit</li>
            <li>Auth Kit</li>
            <li>Marketing Kit</li>
            <li>Figma Design Kit</li>
          </ul>
          <p>
            <EnRu
              locale={locale}
              en="Pro sources will live in Dsnewline/dsn-ui-pro. Payments and licensing are not implemented in v0.1.0."
              ru="Исходники Pro будут в Dsnewline/dsn-ui-pro. Платежи и лицензирование в v0.1.0 не реализованы."
            />
          </p>
        </div>
      ),
    };
  }

  if (slug === "ai-elements" || slug.startsWith("ai-elements/")) {
    const meta = aiElementsMeta(slug);
    if (!meta) return null;
    const ru = locale === "ru";
    return {
      title: meta.title,
      description: ru ? meta.ru : meta.en,
      toc:
        slug === "ai-elements"
          ? [{ id: "components", title: ru ? "Компоненты" : "Components" }]
          : slug === "ai-elements/reasoning"
            ? [
                { id: "preview", title: ru ? "Чат" : "Chat" },
                { id: "usage", title: ru ? "Использование" : "Usage" },
                { id: "streaming", title: "Streaming" },
                { id: "collapsed", title: ru ? "Свёрнуто" : "Collapsed" },
                { id: "markdown", title: "Markdown" },
                { id: "controlled", title: "Controlled" },
                { id: "compact", title: "Compact" },
                { id: "playground", title: "Playground" },
                { id: "reference", title: "API" },
              ]
          : slug === "ai-elements/sources"
            ? [
                { id: "preview", title: ru ? "Чат" : "Chat" },
                { id: "citations", title: ru ? "Сноски" : "Citations" },
                { id: "group", title: ru ? "Группа" : "Group" },
                { id: "overflow", title: ru ? "Ещё" : "Overflow" },
                { id: "popover", title: ru ? "Превью" : "Preview" },
                { id: "compact", title: "Compact" },
                { id: "playground", title: "Playground" },
                { id: "reference", title: "API" },
              ]
          : slug === "ai-elements/stack-trace"
            ? [
                { id: "preview", title: ru ? "Чат" : "Chat" },
                { id: "nested", title: ru ? "Кадры" : "Frames" },
                { id: "active", title: ru ? "Строка" : "Active line" },
                { id: "system", title: ru ? "Системные" : "System" },
                { id: "copy", title: "Copy" },
                { id: "compact", title: "Compact" },
                { id: "playground", title: "Playground" },
                { id: "reference", title: "API" },
              ]
          : slug === "ai-elements/subagent"
            ? [
                { id: "preview", title: ru ? "Чат" : "Chat" },
                { id: "usage", title: ru ? "Использование" : "Usage" },
                { id: "single", title: ru ? "Один агент" : "Single" },
                { id: "parallel", title: "Parallel" },
                { id: "streaming", title: "Streaming" },
                { id: "retry", title: "Retry" },
                { id: "cancel", title: "Cancel" },
                { id: "nested", title: "Nested" },
                { id: "playground", title: "Playground" },
                { id: "reference", title: "API" },
              ]
          : slug === "ai-elements/test-results"
            ? [
                { id: "preview", title: ru ? "Чат" : "Chat" },
                { id: "usage", title: ru ? "Использование" : "Usage" },
                { id: "passed", title: ru ? "Успех" : "Passed" },
                { id: "failed", title: ru ? "Ошибка" : "Failed" },
                { id: "groups", title: ru ? "Группы" : "Groups" },
                { id: "running", title: "Running" },
                { id: "skipped", title: ru ? "Пропуск" : "Skipped" },
                { id: "compact", title: "Compact" },
                { id: "reference", title: "API" },
              ]
            : slug === "ai-elements/tool"
            ? [
                { id: "preview", title: ru ? "Чат" : "Chat" },
                { id: "usage", title: ru ? "Использование" : "Usage" },
                { id: "terminal", title: "Terminal" },
                { id: "web-search", title: "Web search" },
                { id: "file", title: "File" },
                { id: "api", title: "API" },
                { id: "database", title: "Database" },
                { id: "code", title: "Code" },
                { id: "image", title: "Image" },
                { id: "mcp", title: "MCP" },
                { id: "browser", title: "Browser" },
                { id: "custom", title: "Custom" },
                { id: "multiple", title: "Multiple" },
                { id: "parallel", title: "Parallel" },
                { id: "approval", title: "Approval" },
                { id: "streaming", title: "Streaming" },
                { id: "statuses", title: ru ? "Статусы" : "Statuses" },
                { id: "playground", title: "Playground" },
                { id: "reference", title: "API" },
              ]
            : slug === "ai-elements/chain-of-thought"
            ? [
                { id: "preview", title: ru ? "Чат" : "Chat" },
                { id: "usage", title: ru ? "Использование" : "Usage" },
                { id: "collapsed", title: "Collapsed" },
                { id: "expanded", title: "Expanded" },
                { id: "streaming", title: "Streaming" },
                { id: "running", title: "Running" },
                { id: "sources", title: "Sources" },
                { id: "images", title: "Images" },
                { id: "code", title: "Code" },
                { id: "tool-results", title: "Tool results" },
                { id: "nested", title: "Nested" },
                { id: "error", title: "Error" },
                { id: "retry", title: "Retry" },
                { id: "controlled", title: "Controlled" },
                { id: "multiple", title: "Multiple" },
                { id: "compact", title: "Compact" },
              ]
            : slug === "ai-elements/terminal"
            ? [
                { id: "preview", title: ru ? "Чат" : "Chat" },
                { id: "usage", title: ru ? "Использование" : "Usage" },
                { id: "success", title: ru ? "Успех" : "Success" },
                { id: "error", title: ru ? "Ошибка / exit code" : "Error / exit code" },
                { id: "running", title: ru ? "Выполнение" : "Running" },
                { id: "statuses", title: ru ? "Статусы" : "Statuses" },
                { id: "ansi", title: "ANSI" },
                { id: "reference", title: "API" },
              ]
            : slug === "ai-elements/suggestion"
            ? [
                { id: "empty-state", title: ru ? "Пустой чат" : "Empty state" },
                { id: "after-answer", title: ru ? "После ответа" : "After answer" },
                { id: "fill-send", title: "Fill / Send" },
                { id: "loading", title: ru ? "Загрузка" : "Loading" },
                { id: "composition", title: ru ? "Композиция" : "Composition" },
                { id: "playground", title: "Playground" },
                { id: "reference", title: "API" },
              ]
            : slug === "ai-elements/plan"
            ? [
                { id: "preview", title: ru ? "Чат" : "Chat" },
                { id: "usage", title: ru ? "Использование" : "Usage" },
                { id: "statuses", title: ru ? "Статусы" : "Statuses" },
                { id: "nested", title: ru ? "Вложенность" : "Nested" },
                { id: "confirm", title: ru ? "Подтверждение" : "Confirm" },
                { id: "editable", title: ru ? "Редактирование" : "Editable" },
                { id: "compact", title: "Compact" },
                { id: "card", title: "Card" },
                { id: "playground", title: "Playground" },
                { id: "reference", title: "API" },
              ]
            : slug === "ai-elements/prompt-input"
            ? [
                { id: "preview", title: ru ? "Композер" : "Composer" },
                { id: "playground", title: "Playground" },
                { id: "model-slot", title: "Model slot" },
                { id: "composition", title: ru ? "Композиция" : "Composition" },
                { id: "api", title: "API" },
                { id: "types", title: "Types" },
              ]
            : slug === "ai-elements/queue"
            ? [
                { id: "preview", title: ru ? "Чат" : "Chat" },
                { id: "live", title: "Live" },
                { id: "uncontrolled", title: "Uncontrolled" },
                { id: "api", title: "API" },
                { id: "exports", title: "Exports" },
              ]
            : slug === "ai-elements/model-selector"
            ? [
                { id: "preview", title: ru ? "Чат" : "Chat" },
                { id: "dropdown", title: "Dropdown" },
                { id: "popover", title: "Popover" },
                { id: "dialog", title: "Dialog" },
                { id: "favorites", title: ru ? "Избранное" : "Favorites" },
                { id: "controlled", title: "Controlled" },
                { id: "custom-meta", title: "Custom meta" },
                { id: "playground", title: "Playground" },
                { id: "reference", title: "API" },
                { id: "contract", title: ru ? "Контракт" : "Contract" },
              ]
            : [
                { id: "preview", title: ru ? "Превью" : "Preview" },
                { id: "usage", title: ru ? "Использование" : "Usage" },
              ],
      content: <AiElementsDocs slug={slug} locale={locale} />,
    };
  }

  if (slug.startsWith("components/")) {
    return getComponentDoc(slug.replace("components/", ""), locale);
  }

  return null;
}

function getComponentDoc(name: string, locale: Locale): DocPage | null {
  const meta = componentMeta[name];
  if (!meta && !name) return null;

  const title = meta?.name ?? name;
  const description =
    (locale === "ru" ? meta?.description.ru : meta?.description.en) ??
    (locale === "ru" ? `Документация компонента ${title}.` : `${title} component documentation.`);

  return {
    title,
    description,
    toc: getComponentToc(name, locale),
    content: <ComponentDocPage name={name} locale={locale} />,
  };
}
