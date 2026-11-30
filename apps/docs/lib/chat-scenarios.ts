import type { ChatMessage, ChatMessagePart, ChatStreamChunk, ChatTransport } from "@dsnewline/ui";
import type { Locale } from "./i18n";

export const chatScenarios = [
  { id: "default", en: "Default Chat", ru: "Обычный чат", prompt: ["Add a dark mode toggle to settings.", "Добавь переключатель тёмной темы в настройки."] },
  { id: "streaming", en: "Streaming Chat", ru: "Потоковый чат", prompt: ["Write a short guide to a practical code review.", "Напиши краткое руководство по ревью кода."] },
  { id: "coding", en: "Coding Agent", ru: "Агент разработки", prompt: ["Add a dark mode toggle to settings.", "Добавь переключатель тёмной темы в настройки."] },
  { id: "tools", en: "Chat with Tools", ru: "Чат с инструментами", prompt: ["Check the latest build output.", "Проверь вывод последней сборки."] },
  { id: "attachments", en: "Chat with Attachments", ru: "Чат с вложениями", prompt: ["Summarize my attachment.", "Кратко опиши моё вложение."] },
  { id: "sources", en: "Chat with Sources", ru: "Чат с источниками", prompt: ["Find references for image optimization.", "Найди материалы об оптимизации изображений."] },
  { id: "subagents", en: "Chat with Subagents", ru: "Чат с дочерними агентами", prompt: ["Review the settings page and its tests.", "Проверь страницу настроек и её тесты."] },
  { id: "confirmation", en: "Chat with Confirmation", ru: "Чат с подтверждением", prompt: ["Prepare a settings change for review.", "Подготовь изменение настроек к проверке."] },
  { id: "custom", en: "Custom Composer", ru: "Своё поле ввода", prompt: ["Send a note from the custom composer.", "Отправь сообщение из своего поля ввода."] },
  { id: "empty", en: "Empty Conversation", ru: "Пустой диалог", prompt: ["Help me choose a starting point.", "Помоги выбрать, с чего начать."] },
  { id: "error", en: "Error & Retry", ru: "Ошибка и повтор", prompt: ["Simulate a temporary network error.", "Покажи временную ошибку сети."] },
  { id: "mobile", en: "Mobile Chat", ru: "Мобильный чат", prompt: ["Give me a quick summary for my phone.", "Дай краткую сводку для телефона."] },
] as const;

export type ChatScenario = (typeof chatScenarios)[number];

export const modeToggle = `\`\`\`tsx
"use client";

import { Button } from "@dsnewline/ui";
import { useTheme } from "next-themes";

export function ModeToggle() {
  const { setTheme } = useTheme();
  return <Button onClick={() => setTheme("dark")}>Dark</Button>;
}
\`\`\``;

export function defaultChatTranscript(locale: Locale): ChatMessage[] {
  const ru = locale === "ru";
  return [
    {
      id: "theme-audit",
      role: "user",
      content: ru ? "Проверь, как сейчас подключена тема в настройках." : "Check how the settings page gets its theme.",
    },
    {
      id: "theme-audit-response",
      role: "assistant",
      content: ru
        ? "Настройки уже используют общий провайдер темы. Предпочтение хранится в браузере."
        : "Settings already use the shared theme provider. The browser remembers the preference.",
    },
    {
      id: "theme-snippet",
      role: "user",
      content: ru ? "Покажи минимальный пример переключателя." : "Show a minimal example of the toggle.",
    },
    {
      id: "theme-snippet-response",
      role: "assistant",
      content: (ru ? "Этот переключатель вызывает существующий провайдер.\n\n" : "This control calls the existing theme provider.\n\n") + modeToggle,
      data: [
        { type: "reasoning", title: ru ? "Проверка провайдера" : "Theme provider check", text: ru ? "Нашёл ThemeProvider и проверил, как настройки получают выбранную тему." : "Located ThemeProvider and reviewed how the settings page reads the selected mode.", status: "complete", duration: "280 ms" },
        { type: "terminal", command: "rg -n ThemeProvider app", output: "app/layout.tsx:8:import { ThemeProvider } from './providers';\napp/layout.tsx:27:        <ThemeProvider>{children}</ThemeProvider>", status: "success", exitCode: 0, duration: "32ms" },
        { type: "suggestions", items: [chatScenarios[0].prompt[ru ? 1 : 0]] },
      ],
    },
  ];
}

export function createScenarioTransport(
  scenario: ChatScenario,
  locale: Locale,
): ChatTransport {
  let failureShown = false;
  let codingRuns = 0;
  const ru = locale === "ru";
  const t = (en: string, ruText: string) => ru ? ruText : en;

  return async function* ({ messages, signal, modelId, webSearch, deepResearch }) {
    function data(part: ChatMessagePart, key?: string): ChatStreamChunk {
      return { type: "data", key, data: part };
    }

    const request = [...messages].reverse().find((message) => message.role === "user");
    if (!request) return;
    await new Promise((resolve) => setTimeout(resolve, 240));
    if (signal.aborted) return;
    if (scenario.id === "error" && !failureShown) {
      failureShown = true;
      throw new Error(t("The demo connection dropped. Retry the same request.", "Соединение прервалось. Повторите запрос."));
    }

    const coding = scenario.id === "coding" || scenario.id === "default";
    if (coding || scenario.id === "subagents") {
      yield data({
        type: "plan",
        title: t("Settings review plan", "План проверки настроек"),
        steps: [
          { title: t("Find the theme provider", "Найти провайдер темы"), status: "complete" },
          { title: t("Review settings controls", "Проверить переключатели"), status: "running" },
        ],
      }, "plan");
      yield data({
        type: "subagent",
        name: t("Settings reviewer", "Проверка настроек"),
        text: t("The appearance settings already use the shared theme provider.", "Настройки оформления уже используют общий провайдер темы."),
        status: "running",
      }, "settings-review");
      if (scenario.id === "subagents") {
        yield data({
          type: "subagent",
          name: t("Test reviewer", "Проверка тестов"),
          text: t("The tests cover theme switching and the saved preference.", "Тесты проверяют переключение темы и сохранение выбранного режима."),
          status: "running",
        }, "test-review");
      }
    }
    if (scenario.id === "tools" || coding || webSearch || deepResearch) {
      yield data({
        type: "tool",
        name: webSearch || deepResearch ? "searchDocumentation" : "inspectBuild",
        toolType: webSearch || deepResearch ? "web-search" : "file",
        status: "running",
        input: { query: request.content || "attachments" },
      }, "tool");
    }

    const attached = request.attachments?.map(({ name }) => name).join(", ");
    let answer: string;
    switch (scenario.id) {
      case "default":
      case "coding": {
        const useProvider = (codingRuns++ + (modelId === "reasoning" ? 1 : 0)) % 2 !== 0;
        answer = useProvider
          ? t("**Reused the theme provider.** The toggle calls setTheme and preserves the selected preference.", "**Использовал провайдер темы.** Переключатель вызывает setTheme и сохраняет выбранный режим.")
          : t("**Added a theme toggle.** Light and Dark are available in Appearance.", "**Добавил переключатель темы.** Светлый и тёмный режимы доступны в настройках оформления.");
        answer += "\n\n" + modeToggle;
        break;
      }
      case "streaming":
        answer = t(
          "### A practical code review\n\n1. Run the tests and read the change description.\n2. Look at the primary execution path and failure cases.\n3. Leave comments that describe a particular risk and how to reproduce it.\n4. Check whether the change needs documentation or a migration.",
          "### Практическое ревью кода\n\n1. Запустите тесты и прочитайте описание изменений.\n2. Проверьте основной сценарий и обработку ошибок.\n3. В комментариях опишите конкретную проблему и как её воспроизвести.\n4. Проверьте, нужны ли изменения документации или миграция.",
        );
        break;
      case "tools":
        answer = t("**Build verified.** All 24 tests passed in the sample build.", "**Сборка проверена.** Все 24 теста учебной сборки прошли.");
        break;
      case "attachments":
        answer = attached
          ? t(`**Attachments received:** ${attached}. The demo transport displays file metadata; your backend can read the file data.`, `**Вложения получены:** ${attached}. Демо показывает метаданные файлов. Ваш сервер может прочитать их содержимое.`)
          : t("Attach a file or paste an image into the composer to include it with the request.", "Прикрепите файл или вставьте изображение в поле ввода.");
        break;
      case "sources":
        answer = t("Start with the Next.js Image reference. It explains sizing, remote origins, and responsive loading.", "Начните со справки Next.js по Image. В ней описаны размеры, удалённые источники и адаптивная загрузка.");
        break;
      case "subagents":
        answer = t("Both reviewers finished. The theme controls use the shared provider, and the existing test suite covers the saved preference.", "Оба агента закончили проверку. Переключатели используют общий провайдер, а тесты проверяют сохранение выбранного режима.");
        break;
      case "confirmation":
        answer = t("The proposed settings change is ready for review.", "Предложенное изменение настроек готово к проверке.");
        break;
      case "error":
        answer = t("**Connection restored.** The previous request has been replayed.", "**Соединение восстановлено.** Предыдущий запрос выполнен повторно.");
        break;
      case "custom":
        answer = t(`**Note received:** ${request.content}`, `**Сообщение получено:** ${request.content}`);
        break;
      case "mobile":
        answer = t("**Quick recap**\n\n- Agree on one outcome.\n- Choose the next action.\n- Set a time to check in.", "**Краткая сводка**\n\n- Согласуйте один результат.\n- Выберите следующее действие.\n- Назначьте время проверки.");
        break;
      case "empty":
        answer = t("Tell me what you want to accomplish. We can turn it into a goal, a first step, and a way to check progress.", "Расскажите, чего вы хотите добиться. Сформулируем цель, первый шаг и способ проверить прогресс.");
    }

    for (const chunk of answer.match(/\S+\s*/g) ?? []) {
      if (signal.aborted) return;
      yield chunk;
      await new Promise((resolve) => setTimeout(resolve, scenario.id === "streaming" ? 55 : 18));
    }
    if (signal.aborted) return;

    if (coding || scenario.id === "subagents") {
      yield data({
        type: "plan",
        title: t("Settings review plan", "План проверки настроек"),
        steps: [
          { title: t("Find the theme provider", "Найти провайдер темы"), status: "complete" },
          { title: t("Review settings controls", "Проверить переключатели"), status: "complete" },
        ],
      }, "plan");
      yield data({
        type: "subagent",
        name: t("Settings reviewer", "Проверка настроек"),
        text: t("Settings review complete.", "Проверка настроек завершена."),
        status: "complete",
      }, "settings-review");
      if (scenario.id === "subagents") {
        yield data({
          type: "subagent",
          name: t("Test reviewer", "Проверка тестов"),
          text: t("The saved preference is covered.", "Сохранение предпочтений покрыто тестами."),
          status: "complete",
        }, "test-review");
      }
    }
    if (scenario.id === "tools" || coding || webSearch || deepResearch) {
      yield data({
        type: "tool",
        name: webSearch || deepResearch ? "searchDocumentation" : "inspectBuild",
        toolType: webSearch || deepResearch ? "web-search" : "file",
        status: "success",
        input: { query: request.content || "attachments" },
        output: webSearch || deepResearch ? { results: 2 } : { passingTests: 24, failingTests: 0 },
      }, "tool");
    }
    if (scenario.id === "tools") {
      yield data({ type: "terminal", command: "pnpm test", output: "✓ 24 passed", status: "success", exitCode: 0 });
      yield data({ type: "test-results", title: t("Build tests", "Тесты сборки"), tests: [{ name: "Theme persists", status: "passed" }] });
    }
    if (scenario.id === "sources" || webSearch || deepResearch) {
      const items = [
        { title: "Next.js Image", href: "https://nextjs.org/docs/app/api-reference/components/image", description: t("Image component API", "API компонента Image") },
        { title: "Next.js Images guide", href: "https://nextjs.org/docs/app/getting-started/images", description: t("Examples for local and remote files", "Примеры локальных и удалённых файлов") },
      ];
      yield data({ type: "sources", title: t("Sources", "Источники"), items });
    }
    if (scenario.id === "confirmation" || coding) {
      yield data({
        type: "confirmation",
        id: `save-${request.id}`,
        title: t("Save this recommendation?", "Сохранить рекомендацию?"),
        description: t("Apply the proposed change to the demo settings.", "Применить предложенное изменение в демо-настройках."),
      });
    }
  };
}
