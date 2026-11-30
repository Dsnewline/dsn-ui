"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";
import { ArrowDown } from "@dsnewline/icons";
import { Button } from "../button";
import type { MessageRole } from "./message";
import { ChatLocalSendContext } from "./chat-local-send";

export function Chat({ className, ...props }: React.ComponentProps<"section">) {
  return <section data-slot="chat" className={cn(className)} {...props} />;
}

export function ChatHeader({ className, ...props }: React.ComponentProps<"header">) {
  return <header data-slot="chat-header" className={cn(className)} {...props} />;
}

type ChatBodyProps = React.ComponentProps<"div"> & {
  autoScroll?: boolean;
  scrollToLatestLabel?: string;
};

export function ChatBody({
  autoScroll = false,
  scrollToLatestLabel = "Jump to latest message",
  className,
  children,
  ref,
  ...props
}: ChatBodyProps) {
  const viewport = React.useRef<HTMLDivElement>(null);
  const wasAtBottom = React.useRef(true);
  const [showJump, setShowJump] = React.useState(false);
  React.useImperativeHandle(ref, () => viewport.current!);

  function jumpToLatest() {
    const element = viewport.current;
    if (!element) return;
    element.scrollTop = element.scrollHeight;
    wasAtBottom.current = true;
    setShowJump(false);
  }

  React.useEffect(() => {
    const element = viewport.current;
    if (!autoScroll || !element) return;
    const followContent = () => {
      if (wasAtBottom.current) element.scrollTop = element.scrollHeight;
    };
    const updatePosition = () => {
      const atBottom = element.scrollHeight - element.clientHeight - element.scrollTop <= 24;
      wasAtBottom.current = atBottom;
      setShowJump(!atBottom);
    };
    followContent();
    const observer = new MutationObserver(followContent);
    observer.observe(element, { childList: true, subtree: true, characterData: true });
    element.addEventListener("load", followContent, true);
    element.addEventListener("scroll", updatePosition, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("load", followContent, true);
      element.removeEventListener("scroll", updatePosition);
    };
  }, [autoScroll]);

  const body = (
    <div {...props} ref={viewport} data-slot="chat-body" className={cn("dsn-scroll", className)}>
      {children}
    </div>
  );

  if (!autoScroll) return body;

  return (
    <div data-slot="chat-viewport">
      {body}
      {showJump && (
        <div data-slot="chat-jump">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={scrollToLatestLabel}
            onClick={jumpToLatest}
          >
            <ArrowDown aria-hidden="true" />
          </Button>
        </div>
      )}
    </div>
  );
}

export function ChatFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return <footer data-slot="chat-footer" className={cn(className)} {...props} />;
}

export function ChatContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="chat-content" className={cn(className)} {...props} />;
}

export function ChatEmptyState({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="chat-empty-state" className={cn(className)} {...props} />;
}

type ScrollMode = "bottom" | "anchor" | "manual";

function findUserItems(content: HTMLElement) {
  return Array.from(
    content.querySelectorAll<HTMLElement>('[data-slot="message-scroller-item"][data-role="user"]'),
  );
}

function useScrollerState() {
  const latestLocalUserId = React.useContext(ChatLocalSendContext);
  const viewport = React.useRef<HTMLDivElement>(null);
  const spacer = React.useRef<HTMLDivElement>(null);
  const mode = React.useRef<ScrollMode>("bottom");
  const anchor = React.useRef<HTMLElement | undefined>(undefined);
  const programmaticTop = React.useRef<number | undefined>(undefined);
  const nextUserAnchorRequested = React.useRef(false);
  const [showJump, setShowJump] = React.useState(false);

  const anchorNextUserMessage = React.useCallback(() => {
    nextUserAnchorRequested.current = true;
  }, []);

  const writeScroll = React.useCallback((top: number) => {
    const element = viewport.current;
    if (!element || Math.abs(element.scrollTop - top) < 1) return;
    element.scrollTop = top;
    programmaticTop.current = element.scrollTop;
  }, []);

  const jumpToLatest = React.useCallback(() => {
    mode.current = "bottom";
    anchor.current = undefined;
    nextUserAnchorRequested.current = false;
    if (spacer.current) spacer.current.style.height = "0px";
    const element = viewport.current;
    if (element) writeScroll(Math.max(0, element.scrollHeight - element.clientHeight));
    setShowJump(false);
  }, [writeScroll]);

  const connect = React.useCallback(
    (anchorOffset: number) => {
      const element = viewport.current;
      const tail = spacer.current;
      const content = element?.querySelector<HTMLElement>('[data-slot="message-scroller-content"]');
      if (!element || !content || !tail) return;

      // Track mounted IDs so hydration and history prepends do not pull the reader away.
      const knownIds = new Set(findUserItems(content).map((item) => item.dataset.messageId));
      const offset = Math.max(0, anchorOffset);

      function bottom() {
        if (!element || !content) return 0;
        const viewportStart = element.getBoundingClientRect().top + element.clientTop;
        const end = element.scrollTop + content.getBoundingClientRect().bottom - viewportStart;
        return Math.max(0, end - element.clientHeight);
      }

      function update() {
        if (!element || !content || !tail) return;
        const userItems = findUserItems(content);
        const latestUser = userItems.at(-1);
        const latestId = latestUser?.dataset.messageId;
        if (latestUser && latestId !== undefined && !knownIds.has(latestId)) {
          if (
            mode.current !== "manual" ||
            latestId === latestLocalUserId?.current ||
            nextUserAnchorRequested.current
          ) {
            anchor.current = latestUser;
            mode.current = "anchor";
          }
          nextUserAnchorRequested.current = false;
        }
        for (const item of userItems) knownIds.add(item.dataset.messageId);
        if (!anchor.current?.isConnected) {
          anchor.current = undefined;
          if (mode.current === "anchor") mode.current = "manual";
        }

        const pinned = anchor.current;
        let top = 0;
        if (pinned) {
          const start = element.getBoundingClientRect().top + element.clientTop;
          top = Math.max(
            0,
            element.scrollTop + pinned.getBoundingClientRect().top - start - offset,
          );
        }
        const padding = pinned ? Math.max(0, top - bottom()) : 0;
        const height = `${Math.ceil(padding)}px`;
        if (tail.style.height !== height) tail.style.height = height;
        if (mode.current === "anchor") writeScroll(top);
        if (mode.current === "bottom") writeScroll(bottom());
        setShowJump(bottom() - element.scrollTop > 24);
      }

      function readScroll() {
        if (!element) return;
        const expected = programmaticTop.current;
        programmaticTop.current = undefined;
        if (expected !== undefined && Math.abs(element.scrollTop - expected) < 1) return;
        const atEnd = Math.abs(bottom() - element.scrollTop) <= 24;
        mode.current = atEnd && !anchor.current ? "bottom" : "manual";
        setShowJump(bottom() - element.scrollTop > 24);
      }

      const mutations = new MutationObserver(update);
      mutations.observe(content, { childList: true, characterData: true, subtree: true });
      const resize = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(update);
      resize?.observe(content);
      resize?.observe(element);
      element.addEventListener("scroll", readScroll, { passive: true });
      element.addEventListener("load", update, true);
      update();
      return () => {
        mutations.disconnect();
        resize?.disconnect();
        element.removeEventListener("scroll", readScroll);
        element.removeEventListener("load", update, true);
      };
    },
    [latestLocalUserId, writeScroll],
  );

  return { viewport, spacer, showJump, jumpToLatest, anchorNextUserMessage, connect };
}

const MessageScrollerContext = React.createContext<ReturnType<typeof useScrollerState> | null>(
  null,
);

function useScrollerContext() {
  const context = React.useContext(MessageScrollerContext);
  if (!context) throw new Error("MessageScroller parts require a MessageScrollerProvider.");
  return context;
}

/** Call anchorNextUserMessage before appending a local send while the reader is in history. */
export function useMessageScroller() {
  const { jumpToLatest, anchorNextUserMessage } = useScrollerContext();
  return { jumpToLatest, anchorNextUserMessage };
}

export function MessageScrollerProvider({ children }: { children?: React.ReactNode }) {
  const state = useScrollerState();
  return (
    <MessageScrollerContext.Provider value={state}>{children}</MessageScrollerContext.Provider>
  );
}

export type MessageScrollerViewportProps = React.ComponentProps<"div"> & {
  /** Distance in pixels between a new user message and the top of the viewport. */
  anchorOffset?: number;
};

export function MessageScrollerViewport({
  children,
  className,
  anchorOffset = 16,
  ref,
  tabIndex = 0,
  ...props
}: MessageScrollerViewportProps) {
  const { viewport, spacer, connect } = useScrollerContext();
  React.useImperativeHandle(ref, () => viewport.current!, [viewport]);

  React.useLayoutEffect(() => connect(anchorOffset), [anchorOffset, connect]);

  return (
    <div
      {...props}
      data-slot="message-scroller-viewport"
      className={cn("dsn-scroll", className)}
      tabIndex={tabIndex}
      ref={viewport}
    >
      {children}
      <div data-slot="message-scroller-spacer" ref={spacer} aria-hidden="true" />
    </div>
  );
}

export function MessageScrollerContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-scroller-content" className={cn(className)} {...props} />;
}

export type MessageScrollerItemProps = Omit<React.ComponentProps<"div">, "id" | "role"> & {
  /** Stable message ID from the application. */
  id: string;
  role: MessageRole;
};

export function MessageScrollerItem({ id, role, className, ...props }: MessageScrollerItemProps) {
  return (
    <div
      data-slot="message-scroller-item"
      data-message-id={id}
      data-role={role}
      className={cn(className)}
      {...props}
    />
  );
}

export type MessageScrollerButtonProps = React.ComponentProps<typeof Button> & {
  alwaysVisible?: boolean;
};

export function MessageScrollerButton({
  alwaysVisible = false,
  variant = "outline",
  size = "icon",
  children,
  onClick,
  "aria-label": label = "Jump to latest message",
  ...props
}: MessageScrollerButtonProps) {
  const { showJump, jumpToLatest } = useScrollerContext();
  if (!showJump && !alwaysVisible) return null;
  return (
    <Button
      {...props}
      type="button"
      variant={variant}
      size={size}
      aria-label={label}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) jumpToLatest();
      }}
    >
      {children ?? <ArrowDown aria-hidden="true" />}
    </Button>
  );
}

export type MessageScrollerProps = React.ComponentProps<"div"> & {
  anchorOffset?: number;
  scrollToLatestLabel?: string;
  viewportProps?: Omit<MessageScrollerViewportProps, "children" | "anchorOffset">;
};

export function MessageScroller({
  className,
  children,
  anchorOffset,
  scrollToLatestLabel,
  viewportProps,
  ...props
}: MessageScrollerProps) {
  return (
    <MessageScrollerProvider>
      <div {...props} data-slot="message-scroller" className={cn(className)}>
        <MessageScrollerViewport {...viewportProps} anchorOffset={anchorOffset}>
          <MessageScrollerContent>{children}</MessageScrollerContent>
        </MessageScrollerViewport>
        <div data-slot="chat-jump">
          <MessageScrollerButton aria-label={scrollToLatestLabel} />
        </div>
      </div>
    </MessageScrollerProvider>
  );
}
