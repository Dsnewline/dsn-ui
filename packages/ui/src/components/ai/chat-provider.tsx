"use client";

import * as React from "react";
import type { MessageRole } from "./message";
import type { PromptAttachment, PromptInputStatus, PromptSubmitPayload } from "./prompt-input";
import type { ChatMessagePart } from "./transcript";
import { ChatLocalSendContext } from "./chat-local-send";

type ChatRequestOptions = {
  modelId?: string;
  webSearch?: boolean;
  deepResearch?: boolean;
};

export type ChatMessage = {
  id: string;
  role: MessageRole;
  content: string;
  attachments?: PromptAttachment[];
  data?: ChatMessagePart[];
} & ChatRequestOptions;

export type ChatTransportRequest = {
  messages: readonly ChatMessage[];
  signal: AbortSignal;
} & ChatRequestOptions;

export type ChatStreamChunk =
  | string
  | { type: "text-delta"; delta: string }
  | { type: "data"; data: ChatMessagePart; key?: string };

export type ChatTransport = (
  request: ChatTransportRequest,
) => AsyncIterable<ChatStreamChunk> | Promise<AsyncIterable<ChatStreamChunk>>;

export type ChatProviderProps = {
  transport: ChatTransport;
  messages?: readonly ChatMessage[];
  defaultMessages?: readonly ChatMessage[];
  onMessagesChange?: (messages: ChatMessage[]) => void;
  children: React.ReactNode;
};

export type ChatContextValue = {
  messages: readonly ChatMessage[];
  status: PromptInputStatus;
  error?: Error;
  send: (payload: PromptSubmitPayload & ChatRequestOptions) => Promise<void>;
  stop: () => void;
  retry: (messageId?: string) => Promise<void>;
  edit: (userMessageId: string, text: string) => Promise<void>;
};

const ChatContext = React.createContext<ChatContextValue | null>(null);

export function useChatContext() {
  const context = React.useContext(ChatContext);
  if (!context) throw new Error("useChatContext must be used within a ChatProvider");
  return context;
}

export function ChatProvider({
  transport,
  messages: controlledMessages,
  defaultMessages = [],
  onMessagesChange,
  children,
}: ChatProviderProps) {
  const [internalMessages, setInternalMessages] = React.useState(defaultMessages);
  const messages = controlledMessages ?? internalMessages;
  const [status, setStatus] = React.useState<PromptInputStatus>("ready");
  const [error, setError] = React.useState<Error>();
  const latestMessages = React.useRef(messages);
  const latestLocalUserId = React.useRef<string | null>(null);
  const activeRequest = React.useRef<AbortController | null>(null);
  const idPrefix = React.useId();
  const nextId = React.useRef(0);

  React.useLayoutEffect(() => {
    if (controlledMessages !== undefined) latestMessages.current = controlledMessages;
  }, [controlledMessages]);

  React.useEffect(
    () => () => {
      activeRequest.current?.abort();
      activeRequest.current = null;
    },
    [],
  );

  function publish(next: ChatMessage[]) {
    latestMessages.current = next;
    if (controlledMessages === undefined) setInternalMessages(next);
    onMessagesChange?.(next);
  }

  function generateId(history: readonly ChatMessage[]) {
    let id: string;
    do {
      id = `${idPrefix}-${nextId.current++}`;
    } while (history.some((message) => message.id === id));
    return id;
  }

  async function generate(
    history: readonly ChatMessage[],
    { modelId, webSearch, deepResearch }: ChatRequestOptions,
  ) {
    if (activeRequest.current) return;
    const controller = new AbortController();
    activeRequest.current = controller;
    const assistantId = generateId(history);
    const partIndexes = new Map<string, number>();
    let started = false;
    setError(undefined);
    setStatus("submitted");
    try {
      publish([...history]);
      if (activeRequest.current !== controller) return;
      const stream = await transport({
        messages: history,
        modelId,
        webSearch,
        deepResearch,
        signal: controller.signal,
      });
      if (activeRequest.current !== controller) return;
      for await (const chunk of stream) {
        if (activeRequest.current !== controller) return;
        const updateMessage = (message: ChatMessage): ChatMessage => {
          if (typeof chunk === "string") return { ...message, content: message.content + chunk };
          if (chunk.type === "text-delta")
            return { ...message, content: message.content + chunk.delta };
          const data = [...(message.data ?? [])];
          const index = chunk.key ? partIndexes.get(chunk.key) : undefined;
          if (index !== undefined && index < data.length) data[index] = chunk.data;
          else {
            if (chunk.key) partIndexes.set(chunk.key, data.length);
            data.push(chunk.data);
          }
          return { ...message, data };
        };
        if (!started) {
          started = true;
          setStatus("streaming");
          publish([
            ...latestMessages.current,
            updateMessage({ id: assistantId, role: "assistant", content: "", modelId }),
          ]);
        } else if (latestMessages.current.some(({ id }) => id === assistantId)) {
          publish(
            latestMessages.current.map((message) =>
              message.id === assistantId ? updateMessage(message) : message,
            ),
          );
        }
      }
      if (activeRequest.current === controller) setStatus("ready");
    } catch (failure) {
      if (activeRequest.current === controller) {
        setError(failure instanceof Error ? failure : new Error(String(failure)));
        setStatus("error");
      }
    } finally {
      if (activeRequest.current === controller) activeRequest.current = null;
    }
  }

  function send({
    text,
    attachments,
    modelId,
    webSearch,
    deepResearch,
  }: PromptSubmitPayload & ChatRequestOptions) {
    const history = latestMessages.current;
    if (activeRequest.current || (!text.trim() && !attachments.length)) return Promise.resolve();
    const message: ChatMessage = {
      id: generateId(history),
      role: "user",
      content: text,
      attachments,
      modelId,
      webSearch,
      deepResearch,
    };
    latestLocalUserId.current = message.id;
    return generate([...history, message], message);
  }

  function stop() {
    const controller = activeRequest.current;
    if (!controller) return;
    activeRequest.current = null;
    controller.abort();
    setStatus("ready");
  }

  function retry(messageId?: string) {
    const history = latestMessages.current;
    const boundary =
      messageId === undefined
        ? history.length - 1
        : history.findIndex((message) => message.id === messageId);
    let userIndex = boundary;
    while (userIndex >= 0 && history[userIndex]?.role !== "user") userIndex -= 1;
    const user = history[userIndex];
    return user ? generate(history.slice(0, userIndex + 1), user) : Promise.resolve();
  }

  function edit(id: string, text: string) {
    const history = latestMessages.current;
    const index = history.findIndex((message) => message.id === id && message.role === "user");
    const message = history[index];
    if (!message || (!text.trim() && !message.attachments?.length)) return Promise.resolve();
    return generate([...history.slice(0, index), { ...message, content: text }], message);
  }

  return (
    <ChatContext.Provider value={{ messages, status, error, send, stop, retry, edit }}>
      <ChatLocalSendContext.Provider value={latestLocalUserId}>
        {children}
      </ChatLocalSendContext.Provider>
    </ChatContext.Provider>
  );
}

export function createAiSdkChatTransport(
  streamText: (
    request: ChatTransportRequest,
  ) => { textStream: AsyncIterable<string> } | Promise<{ textStream: AsyncIterable<string> }>,
): ChatTransport {
  return async (request) => (await streamText(request)).textStream;
}
