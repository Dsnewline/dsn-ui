"use client";

import { useState } from "react";
import { Button, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@dsnewline/ui";
import { ChatDemo } from "@/components/chat-demo";
import { CodeBlock } from "@/components/code-block";
import { ComponentPreview } from "@/components/component-preview";
import { InstallTabs } from "@/components/install-tabs";
import { chatScenarios, type ChatScenario } from "@/lib/chat-scenarios";
import type { Locale } from "@/lib/i18n";

const sampleCode = `"use client";

import {
  Button, Chat, ChatComposer, ChatEmptyState, ChatFooter, ChatHeader, ChatMessageView,
  ChatProvider, MessageScroller, MessageScrollerItem,
  useChatContext, type ChatTransport,
} from "@dsnewline/ui";

const transport: ChatTransport = async function* ({ messages, signal }) {
  const prompt = messages[messages.length - 1]?.content;
  for (const delta of ["You asked: ", prompt ?? ""]) {
    if (signal.aborted) return;
    yield { type: "text-delta", delta };
  }
};

function Transcript() {
  const { messages, status, error, send, stop, retry } = useChatContext();

  return (
    <Chat style={{ height: "34rem" }}>
      <ChatHeader>Assistant</ChatHeader>
      <MessageScroller viewportProps={{ "aria-label": "Conversation history" }}>
        {messages.length === 0 && <ChatEmptyState>Start a conversation</ChatEmptyState>}
        {messages.map((message) => (
          <MessageScrollerItem key={message.id} id={message.id} role={message.role}>
            <ChatMessageView message={message} />
          </MessageScrollerItem>
        ))}
      </MessageScroller>
      <ChatFooter>
        {error && <Button type="button" onClick={() => void retry()}>Retry</Button>}
        <ChatComposer status={status} errorMessage={error?.message} onSubmit={send} onStop={stop} />
      </ChatFooter>
    </Chat>
  );
}

export default function Example() {
  return <ChatProvider transport={transport}><Transcript /></ChatProvider>;
}`;

const streamSample = `import type { ChatTransport } from "@dsnewline/ui";

const transport: ChatTransport = async function* ({ messages, signal }) {
  const input = messages[messages.length - 1]?.content;
  if (signal.aborted) return;
  yield {
    type: "data", key: "search",
    data: { type: "tool", name: "searchDocs", toolType: "web-search", status: "running", input },
  };
  // Replace this value with the result from your backend.
  const result = { matches: 2 };
  if (signal.aborted) return;
  yield {
    type: "data", key: "search",
    data: { type: "tool", name: "searchDocs", toolType: "web-search", status: "success", output: result },
  };
  yield { type: "text-delta", delta: \`Found \${result.matches} matches.\` };
};`;

const sdkRoute = `import { streamText } from "ai";

export async function POST(request: Request) {
  const { messages } = await request.json();
  const model = process.env.AI_GATEWAY_MODEL;
  if (!model) return new Response("Model is not configured", { status: 503 });

  const result = streamText({ model, messages, abortSignal: request.signal });
  return result.toTextStreamResponse();
}`;

const sdkClient = `import { createAiSdkChatTransport } from "@dsnewline/ui";

export const transport = createAiSdkChatTransport(async ({ messages, signal }) => {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal,
    body: JSON.stringify({
      messages: messages
        .filter(({ role }) => role !== "tool")
        .map(({ role, content }) => ({ role, content })),
    }),
  });
  if (!response.ok || !response.body) throw new Error("Chat request failed");
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();

  return {
    textStream: (async function* () {
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) return;
          yield value;
        }
      } finally {
        await reader.cancel();
        reader.releaseLock();
      }
    })(),
  };
});`;

const typeSample = `import type {
  ChatComposerSubmitPayload,
  ChatMessage,
  ChatMessagePart,
  ChatStreamChunk,
  ChatTransport,
  ChatTransportRequest,
} from "@dsnewline/ui";`;

const api = [
  ["ChatProvider.transport", "ChatTransport", "—", "Streams text and typed parts with an abort signal.", "Передаёт текст и структурированные части с сигналом отмены."],
  ["ChatProvider.messages", "readonly ChatMessage[]", "—", "Controlled transcript.", "Управляемая история диалога."],
  ["ChatProvider.defaultMessages", "readonly ChatMessage[]", "[]", "Initial uncontrolled transcript.", "Начальная история диалога."],
  ["ChatProvider.onMessagesChange", "(messages: ChatMessage[]) => void", "—", "Receives user messages and each streaming update.", "Получает сообщения пользователя и очередное обновление ответа."],
  ["useChatContext()", "{ messages, status, error, send, stop, retry, edit }", "—", "Reads provider state and runs conversation actions.", "Читает состояние провайдера и выполняет действия диалога."],
  ["MessageScroller.anchorOffset", "number", "16", "Distance from an anchored user message to the top of the viewport.", "Отступ нового сообщения пользователя от верхнего края ленты."],
  ["MessageScroller.scrollToLatestLabel", "string", "Jump to latest message", "Accessible label for the jump button.", "Доступное имя кнопки перехода к последнему сообщению."],
  ["MessageScroller.viewportProps", "MessageScrollerViewportProps", "—", "Attributes for the actual scrolling element.", "Атрибуты фактического прокручиваемого элемента."],
  ["MessageScrollerItem.id / role", "string / MessageRole", "—", "Stable message ID and role used for anchoring.", "Стабильный идентификатор и роль сообщения для привязки прокрутки."],
  ["ChatComposer.webSearch / deepResearch", "boolean", "false", "Controlled modes included in the submit and transport payloads.", "Управляемые режимы передаются при отправке и в транспорт."],
  ["ChatComposer.defaultWebSearch / defaultDeepResearch", "boolean", "false", "Initial values for uncontrolled modes.", "Начальные значения неуправляемых режимов."],
  ["ChatComposer.onWebSearchChange / onDeepResearchChange", "(enabled: boolean) => void", "—", "Changes requested by the mode toggles.", "Изменения, запрошенные переключателями режимов."],
  ["ChatComposer.webSearchLabel / deepResearchLabel", "string", "Web search / Deep research", "Labels for the two mode toggles.", "Подписи двух переключателей."],
  ["ChatComposer.errorMessage", "ReactNode", "—", "Custom error text associated with the composer.", "Собственное сообщение об ошибке, связанное с полем ввода."],
  ["ChatComposer.attachOnPaste", "boolean", "true", "Uses the same file restrictions as the picker and drop target.", "Применяет к вставке те же ограничения, что выбор и перетаскивание файлов."],
  ["ChatComposer.onSubmit", "(payload: ChatComposerSubmitPayload) => void", "—", "Receives text, attachments, model ID, and both mode flags.", "Получает текст, вложения, идентификатор модели и два флага режимов."],
  ["ChatPart.part", "ChatMessagePart", "—", "Renders a typed transcript entry.", "Отображает структурированную запись в истории."],
  ["ChatPart.renderTool", "(tool: ChatToolPart) => ReactNode", "—", "Overrides rendering for tool calls.", "Заменяет отображение вызовов инструментов."],
  ["ChatPart.onSuggestion / onDecision / onRestore", "callbacks", "—", "Connects suggestions, approvals, and restores to app state.", "Связывает подсказки, подтверждения и восстановления с состоянием приложения."],
  ["ChatMessageView.message", "ChatMessage", "—", "Renders message content, attachments, and structured parts.", "Отображает текст сообщения, вложения и структурированные части."],
  ["ChatMessageView.renderMessage", "(message: ChatMessage) => ReactNode", "—", "Overrides the message content inside the shared message container.", "Заменяет содержимое сообщения внутри общего контейнера."],
  ["ChatMessageView.children", "ReactNode", "—", "Adds message actions or other custom content.", "Добавляет действия или другое содержимое сообщения."],
];

export function ChatDocs({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [scenario, setScenario] = useState<ChatScenario>(chatScenarios[0]);
  const [replay, setReplay] = useState(0);
  return (
    <div className="prose-dsn">
      <h1>Chat</h1>
      <p>{ru
        ? "Соберите чат с потоковыми ответами, прокруткой истории, вложениями и вызовами инструментов. ChatProvider хранит состояние и вызывает транспорт вашего приложения."
        : "Build a chat with streaming responses, a scrollable transcript, attachments, and tool calls. ChatProvider manages the conversation and calls your app’s transport."}</p>

      <h2 id="preview">{ru ? "Интерактивное превью" : "Interactive preview"}</h2>
      <p>{ru
        ? "Выберите сценарий, нажмите на подсказку и отправьте запрос. Ответы и вызовы инструментов моделируются в браузере."
        : "Pick a scenario, select the suggested prompt, and send it. The browser simulates responses and tool calls."}</p>
      <ComponentPreview locale={locale} code={sampleCode} preview={
        <div className="not-prose grid w-full min-w-0 gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Select
              value={scenario.id}
              onValueChange={(id) => {
                const selected = chatScenarios.find((entry) => entry.id === id);
                if (selected) setScenario(selected);
              }}
            >
              <SelectTrigger aria-label={ru ? "Сценарий" : "Scenario"} className="min-w-0 w-full max-w-[18rem]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {chatScenarios.map((entry) => (
                  <SelectItem key={entry.id} value={entry.id}>{entry[locale]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button type="button" size="sm" variant="outline" onClick={() => setReplay((previous) => previous + 1)}>
              {ru ? "Новый диалог" : "New conversation"}
            </Button>
          </div>
          <ChatDemo key={`${scenario.id}-${replay}`} locale={locale} scenario={scenario} />
        </div>
      } />

      <h2 id="installation">{ru ? "Установка" : "Installation"}</h2>
      <InstallTabs locale={locale} />
      <p>{ru
        ? "Подключите стили DSN UI и оберните приложение в ThemeProvider из @dsnewline/themes."
        : "Load the DSN UI stylesheet and wrap the app in ThemeProvider from @dsnewline/themes."}</p>
      <CodeBlock code={'import "@dsnewline/ui/styles.css";\nimport { ThemeProvider } from "@dsnewline/themes";'} language="tsx" />

      <h2 id="usage">{ru ? "Использование" : "Usage"}</h2>
      <p>{ru
        ? "Передайте ChatProvider транспорт, затем разместите MessageScroller и ChatComposer внутри Chat. У каждого сообщения должен быть стабильный ID, чтобы лента правильно привязывалась к последнему запросу."
        : "Give ChatProvider a transport, then place MessageScroller and ChatComposer inside Chat. Keep message IDs stable so the scroller can anchor to the latest request."}</p>
      <CodeBlock code={sampleCode} language="tsx" />

      <h2 id="transport">{ru ? "Потоковый транспорт" : "Streaming transport"}</h2>
      <p>{ru
        ? "Транспорт получает messages, modelId, webSearch, deepResearch и AbortSignal. Возвращайте текст или события data. Повтор события с тем же key обновляет существующую часть ответа."
        : "The transport receives messages, modelId, webSearch, deepResearch, and an AbortSignal. Yield text or data events. A data event with an existing key updates that part of the response."}</p>
      <CodeBlock code={streamSample} language="tsx" />
      <p>{ru
        ? "Для Vercel AI SDK используйте createAiSdkChatTransport с вашей функцией, возвращающей textStream. Для остальных форматов реализуйте ChatTransport напрямую."
        : "For Vercel AI SDK, use createAiSdkChatTransport with a function that returns textStream. For other formats, implement ChatTransport directly."}</p>

      <h2 id="composition">{ru ? "Композиция" : "Composition"}</h2>
      <ul>
        <li>{ru ? "ChatHeader, MessageScroller и ChatFooter задают структуру. ChatBody поддерживает простые ленты на существующем API." : "ChatHeader, MessageScroller, and ChatFooter form the layout. ChatBody also supports simple transcripts through its existing API."}</li>
        <li>{ru ? "MessageScrollerProvider, Viewport, Content, Item и Button позволяют разместить кнопку прокрутки в другом месте." : "MessageScrollerProvider, Viewport, Content, Item, and Button let you place the scroll control elsewhere."}</li>
        <li>{ru ? "ChatComposer принимает props PromptInput. В качестве поля ввода можно использовать собственную форму и вызвать send и stop из useChatContext." : "ChatComposer accepts PromptInput props. A custom form can call send and stop from useChatContext directly."}</li>
        <li>{ru ? "Проверяйте разрешения на сервере. Confirmation сообщает о решении пользователя, а выполнение операции контролирует приложение." : "Enforce permissions on the server. Confirmation reports the user’s decision and your app controls whether the operation runs."}</li>
      </ul>

      <h2 id="api">API</h2>
      <div className="dsn-scroll not-prose overflow-x-auto">
        <table className="w-full text-start text-sm">
          <thead>
            <tr>
              <th className="p-2 text-start">{ru ? "Свойство" : "Property"}</th>
              <th className="p-2 text-start">{ru ? "Тип" : "Type"}</th>
              <th className="p-2 text-start">{ru ? "По умолчанию" : "Default"}</th>
              <th className="p-2 text-start">{ru ? "Описание" : "Description"}</th>
            </tr>
          </thead>
          <tbody>
            {api.map(([name, type, initial, en, ruText]) => (
              <tr key={name} className="border-t border-border align-top">
                <td className="p-2 font-mono text-xs">{name}</td>
                <td className="p-2 font-mono text-xs">{type}</td>
                <td className="p-2 text-xs">{initial}</td>
                <td className="p-2">{ru ? ruText : en}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="events">{ru ? "События и действия" : "Events and actions"}</h2>
      <ul>
        <li>{ru ? "send(payload) добавляет запрос и запускает поток. onMessagesChange получает начало запроса и каждое обновление истории." : "send(payload) adds the request and starts the stream. onMessagesChange receives the initial request and every transcript update."}</li>
        <li>{ru ? "stop() передаёт сигнал отмены транспорту и сохраняет полученную часть ответа." : "stop() aborts the transport and keeps the answer received so far."}</li>
        <li>{ru ? "retry(messageId?) повторно запускает последнюю генерацию или генерацию для указанного сообщения." : "retry(messageId?) restarts the latest generation or the generation associated with a specific message."}</li>
        <li>{ru ? "edit(userMessageId, text) заменяет запрос и генерирует ответ с этой точки истории." : "edit(userMessageId, text) replaces a request and regenerates from that point in the transcript."}</li>
      </ul>

      <h2 id="types">{ru ? "Типы данных" : "Types"}</h2>
      <CodeBlock code={typeSample} language="tsx" />
      <p>{ru
        ? "ChatMessage хранит роль, текст, вложения и data. ChatMessagePart описывает сквозной формат для инструментов, терминала, источников, планов, агентов и других элементов ленты."
        : "ChatMessage stores the role, text, attachments, and data. ChatMessagePart is the common format for tools, terminal output, sources, plans, subagents, and other transcript entries."}</p>

      <h2 id="ai-sdk">{ru ? "Интеграция с AI SDK" : "AI SDK integration"}</h2>
      <p>{ru
        ? "В этом примере сервер передаёт обычный текстовый поток. Задайте AI_GATEWAY_MODEL и настройте учётные данные AI Gateway на сервере."
        : "This example streams plain text from the server. Set AI_GATEWAY_MODEL and configure your AI Gateway credentials on the server."}{" "}
        <a href="https://ai-sdk.dev/docs/reference/ai-sdk-core/stream-text">AI SDK streamText</a>
      </p>
      <CodeBlock code={sdkRoute} language="tsx" filename="app/api/chat/route.ts" />
      <CodeBlock code={sdkClient} language="tsx" filename="lib/chat-transport.ts" />
    </div>
  );
}
