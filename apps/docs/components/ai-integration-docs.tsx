import { PROMPT_NAMES, TOOL_CATALOG } from "@dsnewline/mcp/catalog";
import type { Locale } from "@/lib/i18n";
import { CodeBlock } from "@/components/code-block";

const CURSOR_STDIO = `{
  "mcpServers": {
    "dsn-ui": {
      "command": "npx",
      "args": ["-y", "dsn-ui@latest", "mcp"]
    }
  }
}`;

const CLAUDE_STDIO = `{
  "mcpServers": {
    "dsn-ui": {
      "command": "npx",
      "args": ["-y", "dsn-ui@latest", "mcp"]
    }
  }
}`;

const VSCODE_STDIO = `{
  "servers": {
    "dsn-ui": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "dsn-ui@latest", "mcp"]
    }
  }
}`;

const REMOTE = `{
  "mcpServers": {
    "dsn-ui": {
      "url": "https://mcp.ui.dsnewline.ru/mcp"
    }
  }
}`;

const RULES = `Use existing DSN UI components.
Import them from "@dsnewline/ui".
Use DSN UI design tokens. Do not invent a parallel palette.
Do not duplicate an existing component.
Do not invent props. Check the registry or MCP before writing JSX.
Keep the UI responsive, accessible, and theme-aware.`;

function text(locale: Locale, en: string, ru: string) {
  return locale === "ru" ? ru : en;
}

const TOOL_RU: Record<string, string> = {
  list_components: "Список компонентов. Фильтры: категория, назначение, версия, доступность.",
  search_components: "Поиск только по реальным компонентам, экспортам и ключевым словам.",
  get_component: "Карточка компонента: описание, экспорты, версия, ссылки на документацию.",
  get_component_api: "Props, значения по умолчанию, допустимые значения, варианты, размеры и состояния.",
  get_examples: "Примеры использования из документации DSN UI.",
  get_install_command: "Команды npm, pnpm, yarn, bun и CLI.",
  get_dependencies: "Зависимости компонента и peer-зависимости пакета.",
  get_design_tokens: "Дизайн-токены: CSS-переменные, отступы, радиус, motion, z-index.",
  get_theme: "Пресет темы или полный список: default, slate, zinc, stone.",
  search_docs: "Поиск по русской и английской документации.",
  validate_usage: "Проверка импортов, props и допустимых значений. Неизвестные API отклоняются.",
  get_migration_guide: "Опубликованный гид миграции. Если гида нет, инструмент вернёт ошибку.",
};

export function AiIntegrationDocs({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  return (
    <div className="prose-dsn">
      <h1>{ru ? "AI-агенты" : "AI agents"}</h1>
      <p>
        {text(
          locale,
          "DSN UI ships a Model Context Protocol server and a generated component registry so coding agents use the real public API. The registry is built from @dsnewline/ui exports, component docs, and design tokens. It is not a second hand-written catalog.",
          "DSN UI отдаёт сервер Model Context Protocol и реестр компонентов, собранный из экспортов @dsnewline/ui, документации и дизайн-токенов. Агент работает с публичным API, а не с выдуманным списком компонентов.",
        )}
      </p>
      <p>
        {text(
          locale,
          "Import components from @dsnewline/ui. Load @dsnewline/ui/styles.css or @dsnewline/tokens/tokens.css. Wrap the app with ThemeProvider from @dsnewline/themes.",
          "Импортируйте компоненты из @dsnewline/ui. Подключите @dsnewline/ui/styles.css или @dsnewline/tokens/tokens.css. Оберните приложение в ThemeProvider из @dsnewline/themes.",
        )}
      </p>

      <h2 id="mcp">{ru ? "Подключение MCP" : "Connect MCP"}</h2>
      <p>
        {text(
          locale,
          "The local server speaks STDIO. The remote server speaks Streamable HTTP on /mcp and is prepared for https://mcp.ui.dsnewline.ru/mcp. Run the HTTP transport yourself until that host is deployed.",
          "Локальный сервер говорит по STDIO. Удалённый транспорт — Streamable HTTP на /mcp; для него подготовлен адрес https://mcp.ui.dsnewline.ru/mcp. Пока хост не развёрнут, HTTP-сервер можно запустить у себя.",
        )}
      </p>
      <CodeBlock
        language="bash"
        code={`npx dsn-ui@latest mcp
npx dsn-ui@latest mcp init
npx dsn-ui@latest mcp doctor
npx dsn-ui@latest mcp --http --port 3333`}
      />
      <p>
        {text(
          locale,
          "mcp init asks before it writes a client config. An existing dsn-ui entry is left untouched.",
          "mcp init спрашивает подтверждение перед записью конфига. Уже существующая запись dsn-ui не перезаписывается.",
        )}
      </p>

      <h2 id="cursor">Cursor</h2>
      <p>
        {text(
          locale,
          "Project config: .cursor/mcp.json. You can also add the server in Cursor Settings → MCP.",
          "Конфиг проекта: .cursor/mcp.json. Сервер также добавляется в Cursor Settings → MCP.",
        )}
      </p>
      <CodeBlock language="json" filename=".cursor/mcp.json" code={CURSOR_STDIO} />

      <h2 id="claude">Claude Code</h2>
      <p>
        {text(
          locale,
          "Project config: .mcp.json in the repository root.",
          "Конфиг проекта: .mcp.json в корне репозитория.",
        )}
      </p>
      <CodeBlock language="json" filename=".mcp.json" code={CLAUDE_STDIO} />

      <h2 id="vscode">VS Code</h2>
      <p>
        {text(
          locale,
          "Workspace config: .vscode/mcp.json. VS Code uses a servers map and a stdio type.",
          "Конфиг рабочей области: .vscode/mcp.json. VS Code использует объект servers и type stdio.",
        )}
      </p>
      <CodeBlock language="json" filename=".vscode/mcp.json" code={VSCODE_STDIO} />

      <h2 id="remote">{ru ? "Удалённый сервер" : "Remote server"}</h2>
      <p>
        {text(
          locale,
          "Self-host with dsn-ui mcp --http. The public host below is the deployment target for mcp.ui.dsnewline.ru.",
          "Свой сервер: dsn-ui mcp --http. Адрес ниже — цель размещения на mcp.ui.dsnewline.ru.",
        )}
      </p>
      <CodeBlock language="json" code={REMOTE} />
      <p>
        {text(
          locale,
          "A future Pro token is sent as Authorization: Bearer <token>. The public server returns Community components only and does not include private source.",
          "Будущий токен Pro передаётся как Authorization: Bearer <token>. Публичный сервер отдаёт только Community и не раскрывает приватный исходный код.",
        )}
      </p>

      <h2 id="tools">{ru ? "Инструменты MCP" : "MCP tools"}</h2>
      <ul>
        {TOOL_CATALOG.map((tool) => (
          <li key={tool.name}>
            <code>{tool.name}</code> — {ru ? (TOOL_RU[tool.name] ?? tool.description) : tool.description}
          </li>
        ))}
      </ul>
      <p>
        {text(
          locale,
          "Filters on list and search: category, purpose, version, and availability. Unknown components and props come back as structured errors.",
          "У list и search есть фильтры: категория, назначение, версия и доступность. Неизвестные компоненты и props возвращаются структурированной ошибкой.",
        )}
      </p>

      <h2 id="prompts">{ru ? "Запросы к агенту" : "Example requests"}</h2>
      <p>
        {text(
          locale,
          "MCP also exposes task prompts: " + PROMPT_NAMES.join(", ") + ".",
          "MCP также содержит шаблоны задач: " + PROMPT_NAMES.join(", ") + ".",
        )}
      </p>
      <CodeBlock
        code={
          ru
            ? `Собери страницу настроек только из компонентов DSN UI.
Сначала вызови get_component_api для Card, Input, Switch и Button.
Импортируй их из "@dsnewline/ui".
Не добавляй props, которых нет в ответе.`
            : `Build a settings page using only DSN UI components.
Call get_component_api for Card, Input, Switch, and Button first.
Import them from "@dsnewline/ui".
Do not add props that are missing from the response.`
        }
      />
      <CodeBlock
        code={
          ru
            ? `Проверь этот экран через validate_usage.
Замени самодельные кнопки и поля на компоненты из реестра.
Цвета возьми из токенов DSN UI.`
            : `Review this screen with validate_usage.
Replace handmade buttons and inputs with registry components.
Take colors from DSN UI tokens.`
        }
      />

      <h2 id="llms">llms.txt</h2>
      <p>
        {text(
          locale,
          "Generated docs for agents that cannot call MCP:",
          "Сгенерированная документация для агентов без MCP:",
        )}
      </p>
      <ul>
        <li>
          <a href="/llms.txt">/llms.txt</a>
        </li>
        <li>
          <a href="/llms-full.txt">/llms-full.txt</a>
        </li>
        <li>
          <a href="/ru/llms.txt">/ru/llms.txt</a>
        </li>
        <li>
          <a href="/ru/llms-full.txt">/ru/llms-full.txt</a>
        </li>
        <li>
          <a href="/registry.json">/registry.json</a>
        </li>
        <li>
          <a href="/registry/components/button.json">/registry/components/button.json</a>
        </li>
        <li>
          <a href="/AGENTS.md">/AGENTS.md</a>
        </li>
      </ul>

      <h2 id="skills">{ru ? "Skills и правила" : "Skills and rules"}</h2>
      <p>
        {text(
          locale,
          "dsn-ui ai init writes Cursor rules, a Cursor skill, a Claude skill, CLAUDE.md, Copilot instructions, and an AGENTS.md block. It asks first and will not replace a block that is already present.",
          "dsn-ui ai init записывает правила Cursor, skill для Cursor и Claude, блок в CLAUDE.md, инструкции Copilot и блок в AGENTS.md. Команда сначала спрашивает подтверждение и не заменяет уже существующий блок.",
        )}
      </p>
      <CodeBlock language="bash" code={`npx dsn-ui@latest ai init\nnpx dsn-ui@latest ai rules`} />
      <CodeBlock code={RULES} />

      <h2 id="troubleshooting">{ru ? "Частые ошибки" : "Troubleshooting"}</h2>
      <ul>
        <li>
          {text(
            locale,
            "STDIO breaks if the server prints logs to stdout. dsn-ui mcp keeps protocol traffic on stdout and logs on stderr.",
            "STDIO ломается, если сервер пишет логи в stdout. dsn-ui mcp оставляет протокол в stdout, а сообщения — в stderr.",
          )}
        </li>
        <li>
          {text(
            locale,
            "Node.js 20 or newer is required. Check with dsn-ui mcp doctor.",
            "Нужен Node.js 20 или новее. Проверка: dsn-ui mcp doctor.",
          )}
        </li>
        <li>
          {text(
            locale,
            "Button has no variant=\"primary\". Documented variants are default, secondary, outline, ghost, destructive, and link.",
            "У Button нет variant=\"primary\". Допустимые варианты: default, secondary, outline, ghost, destructive и link.",
          )}
        </li>
        <li>
          {text(
            locale,
            "Import from @dsnewline/ui when using the package. The CLI copy path components/ui is a different install mode.",
            "Для пакетной установки импорт идёт из @dsnewline/ui. Путь components/ui относится к режиму копирования через CLI.",
          )}
        </li>
        <li>
          {text(
            locale,
            "Themes stay light or dark only after the token stylesheet and ThemeProvider are installed.",
            "Светлая и тёмная темы работают после подключения токенов и ThemeProvider.",
          )}
        </li>
        <li>
          {text(
            locale,
            "A Pro request without a token returns pro_required and does not list private components.",
            "Запрос Pro без токена возвращает pro_required и не перечисляет закрытые компоненты.",
          )}
        </li>
      </ul>
    </div>
  );
}
