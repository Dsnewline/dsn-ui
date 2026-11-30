import * as React from "react";
import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  ChatProvider,
  createAiSdkChatTransport,
  useChatContext,
  type ChatMessage,
  type ChatStreamChunk,
  type ChatTransport,
  type ChatTransportRequest,
} from "./chat-provider";

describe("ChatProvider", () => {
  it("streams deltas and keyed parts into controlled history", async () => {
    const requests: ChatTransportRequest[] = [];
    async function* transport(request: ChatTransportRequest): AsyncIterable<ChatStreamChunk> {
      requests.push(request);
      yield "hello";
      yield {
        type: "data",
        key: "action",
        data: { type: "tool", name: "search", status: "running" },
      };
      yield { type: "text-delta", delta: " world" };
      yield {
        type: "data",
        key: "action",
        data: { type: "tool", name: "search", status: "success" },
      };
    }
    function Wrapper({ children }: React.PropsWithChildren) {
      const [messages, setMessages] = React.useState<ChatMessage[]>([]);
      return (
        <ChatProvider transport={transport} messages={messages} onMessagesChange={setMessages}>
          {children}
        </ChatProvider>
      );
    }
    const { result } = renderHook(useChatContext, { wrapper: Wrapper });
    await act(() =>
      result.current.send({ text: "Search", attachments: [], modelId: "model", webSearch: true }),
    );
    expect(requests[0]).toMatchObject({
      messages: [{ role: "user", content: "Search" }],
      modelId: "model",
      webSearch: true,
    });
    expect(result.current.messages[1]).toMatchObject({
      role: "assistant",
      content: "hello world",
      data: [{ type: "tool", name: "search", status: "success" }],
    });
    expect(result.current.status).toBe("ready");
  });

  it("stops an in-flight transport and ignores its late output after another send", async () => {
    let unblock = () => {};
    const pending = new Promise<void>((resolve) => {
      unblock = resolve;
    });
    const requests: ChatTransportRequest[] = [];
    async function* transport(request: ChatTransportRequest) {
      requests.push(request);
      if (requests.length === 1) {
        yield "partial";
        await pending;
        yield "late";
      } else {
        yield "second response";
      }
    }
    const { result } = renderHook(useChatContext, {
      wrapper: ({ children }) => <ChatProvider transport={transport}>{children}</ChatProvider>,
    });
    let first: Promise<void> | undefined;
    act(() => {
      first = result.current.send({ text: "first", attachments: [] });
    });
    await waitFor(() => expect(result.current.status).toBe("streaming"));
    act(() => result.current.stop());
    expect(requests[0]?.signal.aborted).toBe(true);
    await act(() => result.current.send({ text: "second", attachments: [] }));
    await act(async () => {
      unblock();
      await first;
    });
    expect(result.current.messages.map((message) => message.content)).toEqual([
      "first",
      "partial",
      "second",
      "second response",
    ]);
    expect(result.current.status).toBe("ready");
  });

  it("offers an editable retry after transport failure without duplicating the prompt", async () => {
    const transport = vi
      .fn<ChatTransport>()
      .mockRejectedValueOnce(new Error("Connection lost"))
      .mockImplementation(
        createAiSdkChatTransport(({ messages }) => ({
          textStream: (async function* () {
            yield messages.at(-1)?.content ?? "";
          })(),
        })),
      );
    const { result } = renderHook(useChatContext, {
      wrapper: ({ children }) => <ChatProvider transport={transport}>{children}</ChatProvider>,
    });
    await act(() => result.current.send({ text: "original", attachments: [], deepResearch: true }));
    expect(result.current.status).toBe("error");
    expect(result.current.error?.message).toBe("Connection lost");
    await act(() => result.current.retry());
    expect(result.current.error).toBeUndefined();
    expect(result.current.messages.map((message) => message.content)).toEqual([
      "original",
      "original",
    ]);
    const userId = result.current.messages[0]?.id ?? "";
    await act(() => result.current.edit(userId, "edited"));
    expect(transport.mock.calls[2]?.[0]).toMatchObject({
      deepResearch: true,
      messages: [{ id: userId, content: "edited" }],
    });
    expect(result.current.messages.map((message) => message.content)).toEqual(["edited", "edited"]);
  });
});
