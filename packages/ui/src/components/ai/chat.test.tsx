import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChatBody, MessageScroller, MessageScrollerItem, useMessageScroller } from "./chat";
import { ChatProvider, useChatContext } from "./chat-provider";
import { Checkpoint } from "./checkpoint";
import { Context } from "./context";
import { FileTree, FileTreeFile, FileTreeFolder } from "./file-tree";
import { Message, MessageContent } from "./message";

function RequestAnchor() {
  const { anchorNextUserMessage } = useMessageScroller();
  return (
    <button type="button" onClick={anchorNextUserMessage}>
      Prepare local send
    </button>
  );
}

describe("chat composition", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("pauses follow mode while reading and jumps back to the latest message", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <ChatBody ref={ref} autoScroll>
        Transcript
      </ChatBody>,
    );
    const viewport = ref.current!;
    Object.defineProperties(viewport, {
      scrollHeight: { value: 400 },
      clientHeight: { value: 100 },
    });
    expect(viewport).toHaveClass("dsn-scroll");
    fireEvent.scroll(viewport);
    fireEvent.click(screen.getByRole("button", { name: "Jump to latest message" }));
    expect(viewport.scrollTop).toBe(400);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("anchors the new user message through streaming and respects manual scrolling", async () => {
    let resize: (() => void) | undefined;
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: () => void) {
          resize = callback;
        }
        observe() {}
        disconnect() {}
      },
    );
    const viewportRef = createRef<HTMLDivElement>();
    let contentHeight = 400;
    let userTop = 280;
    const messages = (submitted: boolean, text = "", remote = false, nextLocal = false) => (
      <MessageScroller viewportProps={{ ref: viewportRef, "aria-label": "Transcript" }}>
        <MessageScrollerItem id="historical" role="user">
          Earlier prompt
        </MessageScrollerItem>
        {submitted && (
          <MessageScrollerItem
            id="new"
            role="user"
            ref={(element) => {
              if (element)
                element.getBoundingClientRect = () =>
                  new DOMRect(0, userTop - viewportRef.current!.scrollTop, 100, 24);
            }}
          >
            New prompt
          </MessageScrollerItem>
        )}
        <MessageScrollerItem id="answer" role="assistant">
          {text}
        </MessageScrollerItem>
        {remote && (
          <MessageScrollerItem id="remote" role="user">
            Remote prompt
          </MessageScrollerItem>
        )}
        {nextLocal && (
          <MessageScrollerItem
            id="next-local"
            role="user"
            ref={(element) => {
              if (element)
                element.getBoundingClientRect = () =>
                  new DOMRect(0, 460 - viewportRef.current!.scrollTop, 100, 24);
            }}
          >
            Next local prompt
          </MessageScrollerItem>
        )}
        <RequestAnchor />
      </MessageScroller>
    );
    const { rerender } = render(messages(false));
    const viewport = viewportRef.current!;
    const content = viewport.querySelector<HTMLElement>('[data-slot="message-scroller-content"]')!;
    const spacer = viewport.querySelector<HTMLElement>('[data-slot="message-scroller-spacer"]')!;
    viewport.getBoundingClientRect = () => new DOMRect(0, 0, 100, 200);
    content.getBoundingClientRect = () => new DOMRect(0, -viewport.scrollTop, 100, contentHeight);
    Object.defineProperties(viewport, {
      clientHeight: { value: 200 },
      scrollHeight: { get: () => contentHeight + (parseInt(spacer.style.height) || 0) },
    });

    rerender(messages(true));
    await waitFor(() => expect(viewport.scrollTop).toBe(264));
    expect(spacer.style.height).toBe("64px");

    contentHeight = 540;
    rerender(messages(true, "Streaming response that grows the content."));
    await waitFor(() => expect(spacer.style.height).toBe("0px"));
    expect(viewport.scrollTop).toBe(264);

    // A disclosure before the anchor changes layout without adding a message.
    contentHeight = 560;
    userTop = 300;
    expect(resize).toBeTypeOf("function");
    act(() => resize?.());
    expect(viewport.scrollTop).toBe(284);

    viewport.scrollTop = 100;
    fireEvent.scroll(viewport);
    contentHeight = 580;
    userTop = 320;
    rerender(messages(true, "Response continued while reading history."));
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Jump to latest message" })).toBeVisible(),
    );
    expect(viewport.scrollTop).toBe(100);

    await act(async () =>
      rerender(messages(true, "Response continued while reading history.", true)),
    );
    expect(viewport.scrollTop).toBe(100);

    fireEvent.click(screen.getByRole("button", { name: "Prepare local send" }));
    rerender(messages(true, "Response continued while reading history.", true, true));
    await waitFor(() => expect(viewport.scrollTop).toBe(444));

    contentHeight = 700;
    await act(async () => rerender(messages(true, "Additional streamed content.", true, true)));
    fireEvent.click(screen.getByRole("button", { name: "Jump to latest message" }));
    expect(viewport.scrollTop).toBe(500);
  });

  it("renders Markdown structures and escapes raw markup in a tool message", () => {
    const markdown = [
      "**Build result**",
      "<script>raw text</script>",
      "| Task | Time |",
      "| --- | --- |",
      "| Images | 42s |",
      "```",
      "pnpm build",
      "```",
    ].join("\n");
    const { container } = render(
      <Message role="tool">
        <MessageContent markdown={markdown} />
      </Message>,
    );
    expect(container.querySelector('[data-role="tool"]')).toBeInTheDocument();
    expect(
      within(screen.getByRole("table")).getByRole("cell", { name: "42s" }),
    ).toBeInTheDocument();
    expect(screen.getByText("pnpm build").closest("pre")).toHaveClass("dsn-scroll");
    expect(screen.getByText("<script>raw text</script>")).toBeInTheDocument();
    expect(container.querySelector("script")).not.toBeInTheDocument();
  });

  it("automatically anchors a ChatProvider send from outside the scroller", async () => {
    const viewportRef = createRef<HTMLDivElement>();
    function Conversation() {
      const { messages, send } = useChatContext();
      return (
        <>
          <MessageScroller viewportProps={{ ref: viewportRef }}>
            {messages.map((message) => (
              <MessageScrollerItem
                id={message.id}
                role={message.role}
                key={message.id}
                ref={(element) => {
                  if (element)
                    element.getBoundingClientRect = () =>
                      new DOMRect(0, 280 - viewportRef.current!.scrollTop, 100, 24);
                }}
              >
                {message.content}
              </MessageScrollerItem>
            ))}
          </MessageScroller>
          <button
            type="button"
            onClick={() => void send({ text: "Local prompt", attachments: [] })}
          >
            Send from footer
          </button>
        </>
      );
    }
    render(
      <ChatProvider
        transport={async function* () {
          yield "Response";
        }}
        defaultMessages={[{ id: "history", role: "assistant", content: "Previous conversation" }]}
      >
        <Conversation />
      </ChatProvider>,
    );
    const viewport = viewportRef.current!;
    const content = viewport.querySelector<HTMLElement>('[data-slot="message-scroller-content"]')!;
    viewport.getBoundingClientRect = () => new DOMRect(0, 0, 100, 200);
    content.getBoundingClientRect = () => new DOMRect(0, -viewport.scrollTop, 100, 400);
    Object.defineProperty(viewport, "clientHeight", { value: 200 });
    viewport.scrollTop = 100;
    fireEvent.scroll(viewport);
    expect(screen.getByRole("button", { name: "Jump to latest message" })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Send from footer" }));
    await waitFor(() => expect(viewport.scrollTop).toBe(264));
  });

  it("requires explicit checkpoint confirmation", () => {
    const restore = vi.fn();
    render(
      <Checkpoint
        label="Saved"
        actionLabel="Restore"
        onRestore={restore}
        confirmation={{
          title: "Restore checkpoint?",
          description: "Restore saved files.",
          cancelLabel: "Cancel",
        }}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Restore" }));
    const dialog = screen.getByRole("dialog", { name: "Restore checkpoint?" });
    expect(restore).not.toHaveBeenCalled();
    fireEvent.click(within(dialog).getByRole("button", { name: "Restore" }));
    expect(restore).toHaveBeenCalledOnce();
  });

  it("provides a valid context meter when usage exceeds the limit", () => {
    render(<Context label="Token usage" used={120} max={100} />);
    expect(
      screen.getByRole("progressbar", {
        name: "Token usage",
        value: { min: 0, max: 100, now: 100 },
      }),
    ).toBeInTheDocument();
  });

  it("opens folders and selects files using tree keyboard navigation", () => {
    const select = vi.fn();
    render(
      <FileTree>
        <FileTreeFolder name="src" defaultOpen={false}>
          <FileTreeFile name="app.ts" onSelect={select} />
        </FileTreeFolder>
      </FileTree>,
    );
    const folder = screen.getByRole("treeitem", { name: "src" });
    fireEvent.keyDown(folder, { key: "ArrowRight" });
    expect(folder).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(folder, { key: "ArrowRight" });
    const file = screen.getByRole("treeitem", { name: "app.ts" });
    expect(file).toHaveFocus();
    fireEvent.keyDown(file, { key: "Enter" });
    expect(select).toHaveBeenCalledOnce();
  });

  it("searches collapsed descendants and restores the user's expansion state", () => {
    render(
      <FileTree searchLabel="Search files">
        <FileTreeFolder name="src" defaultOpen={false}>
          <FileTreeFile name="app.ts" />
        </FileTreeFolder>
        <FileTreeFile name="README.md" />
      </FileTree>,
    );
    const search = screen.getByRole("searchbox", { name: "Search files" });
    const folder = screen.getByRole("treeitem", { name: "src" });
    fireEvent.change(search, { target: { value: "APP" } });
    expect(screen.getByRole("treeitem", { name: "app.ts" })).toBeVisible();
    expect(screen.queryByRole("treeitem", { name: "README.md" })).not.toBeInTheDocument();
    fireEvent.change(search, { target: { value: "unmatched" } });
    expect(screen.getByRole("status")).toHaveTextContent("No matching files");
    fireEvent.change(search, { target: { value: "" } });
    expect(folder).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("treeitem", { name: "README.md" })).toBeVisible();
  });

  it("describes Git state and dispatches file actions through the context menu", () => {
    const rename = vi.fn();
    render(
      <FileTree>
        <FileTreeFile
          name="app.ts"
          gitStatus={{ code: "M", label: "Modified" }}
          actions={[{ id: "rename", label: "Rename", onSelect: rename }]}
        />
      </FileTree>,
    );
    const file = screen.getByRole("treeitem", { name: "app.ts", description: "Modified" });
    fireEvent.contextMenu(file);
    fireEvent.click(screen.getByRole("menuitem", { name: "Rename" }));
    expect(rename).toHaveBeenCalledOnce();
  });
});
