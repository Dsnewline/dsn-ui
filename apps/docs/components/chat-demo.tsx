"use client";

import { useCallback, useMemo, useState, type FormEvent } from "react";
import {
  Button,
  Chat,
  ChatComposer,
  ChatEmptyState,
  ChatFooter,
  ChatHeader,
  ChatMessageView,
  ChatPart,
  ChatProvider,
  Confirmation,
  Context,
  Input,
  MessageContent,
  MessageScroller,
  MessageScrollerItem,
  Queue,
  Suggestions,
  Terminal,
  queueItemFromSubmit,
  useChatContext,
  type AiModelOption,
  type ChatMessage,
  type PromptAttachment,
  type QueueItemData,
} from "@dsnewline/ui";
import { chatScenarios, createScenarioTransport, defaultChatTranscript, type ChatScenario } from "@/lib/chat-scenarios";
import type { Locale } from "@/lib/i18n";

const models: AiModelOption[] = [
  { id: "fast", name: "DSN Fast", provider: "DSN" },
  { id: "reasoning", name: "DSN Reasoning", provider: "DSN", capabilities: ["reasoning"] },
];

type DemoQueueItem = QueueItemData & { webSearch?: boolean; deepResearch?: boolean };

function MessageAttachment({ attachment }: { attachment: PromptAttachment }) {
  const { name, mimeType, file, url } = attachment;
  const assignPreview = useCallback((image: HTMLImageElement | null) => {
    if (!image || !file || url) return;
    const preview = URL.createObjectURL(file);
    image.src = preview;
    return () => URL.revokeObjectURL(preview);
  }, [file, url]);

  if (!mimeType.startsWith("image/") || !(url || file)) return <span>{name}</span>;
  return <img ref={assignPreview} src={url} alt={name} className="max-h-32 max-w-full rounded-md object-contain" />;
}

function CustomComposer({
  locale,
  draft,
  setDraft,
}: {
  locale: Locale;
  draft: string;
  setDraft: (value: string) => void;
}) {
  const ru = locale === "ru";
  const { send, stop, status } = useChatContext();
  const active = status === "submitted" || status === "streaming";
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = draft.trim();
    if (active || !text) return;
    void send({ text, attachments: [] });
    setDraft("");
  };

  return (
    <form className="flex min-w-0 items-center gap-2" onSubmit={submit}>
      <Input
        aria-label={ru ? "Черновик сообщения" : "Message draft"}
        placeholder={ru ? "Напишите заметку…" : "Write a note…"}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
      />
      {active ? (
        <Button type="button" size="sm" onClick={stop}>{ru ? "Остановить" : "Stop"}</Button>
      ) : (
        <Button type="submit" size="sm" disabled={!draft.trim()}>{ru ? "Отправить" : "Send"}</Button>
      )}
    </form>
  );
}

function DemoMessage({
  currentMessage,
  locale,
  busy,
  onFill,
  olderVersions,
  onRegenerate,
}: {
  currentMessage: ChatMessage;
  locale: Locale;
  busy: boolean;
  onFill: (value: string) => void;
  olderVersions: ChatMessage[];
  onRegenerate: () => void;
}) {
  const ru = locale === "ru";
  const { edit } = useChatContext();
  const [draft, setDraft] = useState<string>();
  const [copyStatus, setCopyStatus] = useState("");
  const [decision, setDecision] = useState<"approved" | "rejected">();
  const [feedback, setFeedback] = useState<"up" | "down">();
  const [version, setVersion] = useState<number>();
  const messages = [...olderVersions, currentMessage];
  const versionIndex = Math.min(version ?? (messages.length - 1), messages.length - 1);
  const message = messages[versionIndex] ?? currentMessage;
  const isUser = message.role === "user";

  return (
    <MessageScrollerItem id={currentMessage.id} role={message.role}>
      <ChatMessageView message={message} onSuggestion={onFill} renderMessage={() => (
        <>
        {message.data?.map((part, index) => part.type === "confirmation" ? (
          <Confirmation
            key={part.id}
            title={part.title}
            description={part.description}
            state={decision ?? "pending"}
            approveLabel={ru ? "Сохранить" : "Save"}
            rejectLabel={ru ? "Отклонить" : "Reject"}
            result={decision === "approved" ? (ru ? "Сохранено" : "Saved") : (ru ? "Отклонено" : "Rejected")}
            onApprove={() => setDecision("approved")}
            onReject={() => setDecision("rejected")}
          />
        ) : part.type === "terminal" && message.id === "theme-snippet-response" ? (
          <Terminal key={`${part.type}-${index}`} {...part} defaultOpen />
        ) : part.type !== "suggestions" ? (
          <ChatPart key={`${part.type}-${index}`} part={part} onSuggestion={onFill} />
        ) : null)}
        {draft !== undefined ? (
          <form className="flex flex-wrap items-center gap-2" onSubmit={(event) => {
            event.preventDefault();
            if (!draft.trim() || busy) return;
            void edit(message.id, draft);
            setDraft(undefined);
          }}>
            <Input
              aria-label={ru ? "Текст сообщения" : "Message text"}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
            <Button size="sm" type="submit" disabled={busy || !draft.trim()}>{ru ? "Сохранить" : "Save edit"}</Button>
            <Button size="sm" type="button" variant="ghost" onClick={() => setDraft(undefined)}>{ru ? "Отмена" : "Cancel"}</Button>
          </form>
        ) : (
          <MessageContent markdown={isUser ? undefined : message.content}>
            {isUser ? <span className="whitespace-pre-wrap">{message.content}</span> : null}
            {!!message.attachments?.length && (
              <ul className="mt-2 flex flex-wrap gap-2 text-xs">
                {message.attachments.map((attachment) => (
                  <li key={attachment.id} className="max-w-full break-words">
                    <MessageAttachment attachment={attachment} />
                  </li>
                ))}
              </ul>
            )}
          </MessageContent>
        )}
        {message.data?.map((part, index) => part.type === "suggestions" ? (
          <ChatPart key={`${part.type}-${index}`} part={part} onSuggestion={onFill} />
        ) : null)}
        </>
      )} />
      {isUser && draft === undefined && (
        <div className="flex justify-end">
          <Button type="button" variant="ghost" size="sm" disabled={busy} onClick={() => setDraft(message.content)}>{ru ? "Редактировать" : "Edit"}</Button>
        </div>
      )}
      {message.role === "assistant" && !busy && !!message.content && (
        <div className="flex flex-wrap gap-1">
          <Button type="button" size="sm" variant="ghost" onClick={async () => {
            try {
              await navigator.clipboard.writeText(message.content);
              setCopyStatus(ru ? "Скопировано" : "Copied");
            } catch {
              setCopyStatus(ru ? "Не удалось скопировать" : "Could not copy");
            }
          }}>{ru ? "Копировать" : "Copy"}</Button>
          <Button type="button" size="sm" variant="ghost" onClick={onRegenerate}>{ru ? "Повторить" : "Regenerate"}</Button>
          <Button type="button" size="sm" variant="ghost" aria-pressed={feedback === "up"} onClick={() => setFeedback(feedback === "up" ? undefined : "up")}>{ru ? "Полезно" : "Helpful"}</Button>
          <Button type="button" size="sm" variant="ghost" aria-pressed={feedback === "down"} onClick={() => setFeedback(feedback === "down" ? undefined : "down")}>{ru ? "Не помогло" : "Unhelpful"}</Button>
          {messages.length > 1 && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              aria-label={ru ? "Переключить версию ответа" : "Switch response version"}
              onClick={() => setVersion((versionIndex + 1) % messages.length)}
            >
              {versionIndex + 1}/{messages.length}
            </Button>
          )}
          <span role="status" className="sr-only">{copyStatus}</span>
        </div>
      )}
    </MessageScrollerItem>
  );
}

function DemoThread({ scenario, locale }: { scenario: ChatScenario; locale: Locale }) {
  const ru = locale === "ru";
  const { messages, error, status, send, stop, retry } = useChatContext();
  const [draft, setDraft] = useState("");
  const [modelId, setModelId] = useState("fast");
  const [attachments, setAttachments] = useState<PromptAttachment[]>([]);
  const [queue, setQueue] = useState<DemoQueueItem[]>([]);
  const [versions, setVersions] = useState<Record<string, ChatMessage[]>>({});
  const [webSearch, setWebSearch] = useState(false);
  const [deepResearch, setDeepResearch] = useState(false);
  const busy = status === "submitted" || status === "streaming";
  const pending = queue.find((item) => item.status === "pending");
  const prompt = scenario.prompt[ru ? 1 : 0];

  function renderMessages() {
    let requestId: string | undefined;
    return messages.map((message) => {
      if (message.role === "user") requestId = message.id;
      const responseAnchor = message.role === "assistant" ? requestId : undefined;
      return <DemoMessage
        key={message.id}
        currentMessage={message}
        locale={locale}
        busy={busy}
        onFill={setDraft}
        olderVersions={responseAnchor ? versions[responseAnchor] ?? [] : []}
        onRegenerate={() => {
          if (responseAnchor) setVersions((previous) => ({
            ...previous,
            [responseAnchor]: [...(previous[responseAnchor] ?? []), message],
          }));
          void retry(message.id);
        }}
      />;
    });
  }

  return (
    <Chat className={`not-prose mx-auto h-[34rem] w-full ${scenario.id === "mobile" ? "max-w-[23rem]" : ""}`}>
      <ChatHeader className="flex items-center justify-between gap-2">
        <span>{scenario[locale]}</span>
        <Context
          label={ru ? "Контекст" : "Context"}
          used={Math.min(32000, Math.ceil(messages.reduce((sum, message) => sum + message.content.length, 0) / 4))}
          max={32000}
        />
      </ChatHeader>
      <MessageScroller
        scrollToLatestLabel={ru ? "К последнему сообщению" : "Jump to latest message"}
        viewportProps={{ "aria-label": ru ? "История сообщений" : "Conversation history" }}
      >
        {!messages.length ? (
          <ChatEmptyState>
            <h3 className="text-base font-medium">{ru ? "Новый диалог" : "New conversation"}</h3>
            <Suggestions label={ru ? "Примеры запросов" : "Example prompts"} items={[{ id: scenario.id, label: prompt }]} onFill={setDraft} />
          </ChatEmptyState>
        ) : (
          renderMessages()
        )}
        {status === "submitted" ? (
          <p role="status" className="text-sm text-muted-foreground">{ru ? "Подготовка ответа…" : "Preparing response…"}</p>
        ) : null}
      </MessageScroller>
      <ChatFooter>
        {error && (
          <Button type="button" variant="outline" size="sm" onClick={() => void retry()}>
            {ru ? "Повторить запрос" : "Retry request"}
          </Button>
        )}
        {scenario.id === "coding" && queue.length > 0 && (
          <Queue items={queue} onItemsChange={setQueue} showAdd={false} maxHeight={96} title={ru ? "Очередь запросов" : "Prompt queue"} />
        )}
        {scenario.id === "coding" && (busy || pending) ? (
          <div className="flex flex-wrap gap-2">
            {busy && (
              <Button type="button" variant="outline" size="sm" disabled={!draft.trim() && !attachments.length} onClick={() => {
                const item = queueItemFromSubmit({ text: draft.trim(), attachments, modelId });
                setQueue((current) => [...current, { ...item, webSearch, deepResearch }]);
                setDraft("");
                setAttachments([]);
              }}>{ru ? "В очередь" : "Queue prompt"}</Button>
            )}
            {pending && (
              <Button type="button" variant="outline" size="sm" disabled={busy} onClick={() => {
                setQueue((current) => current.filter(({ id }) => id !== pending.id));
                void send({
                  text: pending.content,
                  modelId: pending.modelId,
                  attachments: pending.attachments ?? [],
                  webSearch: pending.webSearch,
                  deepResearch: pending.deepResearch,
                });
              }}>{ru ? "Следующий запрос" : "Run next prompt"}</Button>
            )}
          </div>
        ) : null}
        {scenario.id === "custom" ? (
          <CustomComposer locale={locale} draft={draft} setDraft={setDraft} />
        ) : (
          <ChatComposer
            value={draft}
            onValueChange={setDraft}
            attachments={attachments}
            onAttachmentsChange={setAttachments}
            models={models}
            modelId={modelId}
            onModelChange={setModelId}
            webSearch={webSearch}
            onWebSearchChange={setWebSearch}
            deepResearch={deepResearch}
            onDeepResearchChange={setDeepResearch}
            status={status}
            errorMessage={error?.message}
            placeholder={ru ? "Попросите агента…" : "Ask the agent…"}
            submitLabel={ru ? "Отправить" : "Send"}
            stopLabel={ru ? "Остановить" : "Stop"}
            attachLabel={ru ? "Прикрепить файл" : "Attach"}
            webSearchLabel={ru ? "Поиск в интернете" : "Web search"}
            deepResearchLabel={ru ? "Глубокое исследование" : "Deep research"}
            onSubmit={send}
            onStop={stop}
          />
        )}
      </ChatFooter>
    </Chat>
  );
}

export function ChatDemo({
  locale,
  scenario = chatScenarios[0],
}: {
  locale: Locale;
  scenario?: ChatScenario;
}) {
  const transport = useMemo(() => createScenarioTransport(scenario, locale), [scenario, locale]);
  return (
    <ChatProvider transport={transport} defaultMessages={scenario.id === "default" ? defaultChatTranscript(locale) : undefined}>
      <DemoThread scenario={scenario} locale={locale} />
    </ChatProvider>
  );
}
