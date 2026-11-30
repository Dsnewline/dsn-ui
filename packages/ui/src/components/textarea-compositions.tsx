"use client";

import * as React from "react";
import {
  Bold,
  Italic,
  Underline,
  Copy,
  Paperclip,
  Send,
  Square,
  Smile,
} from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Button } from "./button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./dialog";
import { Textarea, type TextareaProps, copyTextareaValue } from "./textarea";

function setNativeValue(el: HTMLTextAreaElement, next: string, selection?: number | [number, number]) {
  const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
  setter?.call(el, next);
  el.dispatchEvent(new Event("input", { bubbles: true }));
  if (typeof selection === "number") el.setSelectionRange(selection, selection);
  else if (selection) el.setSelectionRange(selection[0], selection[1]);
  el.focus();
}

function wrapSelection(el: HTMLTextAreaElement, before: string, after = before) {
  const start = el.selectionStart;
  const end = el.selectionEnd;
  const value = el.value;
  const selected = value.slice(start, end) || "text";
  const next = value.slice(0, start) + before + selected + after + value.slice(end);
  const cursor = start + before.length + selected.length + after.length;
  return { next, cursor };
}

function prefixLines(el: HTMLTextAreaElement, prefix: string) {
  const start = el.selectionStart;
  const end = el.selectionEnd;
  const value = el.value;
  const lineStart = value.lastIndexOf("\n", Math.max(0, start - 1)) + 1;
  const lineEnd = value.indexOf("\n", end);
  const blockEnd = lineEnd === -1 ? value.length : lineEnd;
  const block = value.slice(lineStart, blockEnd);
  const nextBlock = block
    .split(/\r\n|\r|\n/)
    .map((line) => (line.startsWith(prefix) ? line : `${prefix}${line}`))
    .join("\n");
  const next = value.slice(0, lineStart) + nextBlock + value.slice(blockEnd);
  return { next, cursor: lineStart + nextBlock.length };
}

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Minimal safe markdown → HTML (no raw HTML / script passthrough). */
export function renderSafeMarkdown(source: string) {
  let text = escapeHtml(source);
  text = text.replace(/^### (.+)$/gm, "<h3>$1</h3>");
  text = text.replace(/^## (.+)$/gm, "<h2>$1</h2>");
  text = text.replace(/^# (.+)$/gm, "<h1>$1</h1>");
  text = text.replace(/^> (.+)$/gm, "<blockquote>$1</blockquote>");
  text = text.replace(/^---$/gm, "<hr />");
  text = text.replace(/~~(.+?)~~/g, "<del>$1</del>");
  text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/\*(.+?)\*/g, "<em>$1</em>");
  text = text.replace(/__(.+?)__/g, "<u>$1</u>");
  text = text.replace(/`{3}([\s\S]*?)`{3}/g, "<pre class='dsn-scroll'><code>$1</code></pre>");
  text = text.replace(/`([^`]+)`/g, "<code>$1</code>");
  text = text.replace(/!\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g, '<img alt="$1" src="$2" />');
  text = text.replace(/\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" rel="noreferrer noopener">$1</a>');
  text = text.replace(/^\s*[-*] \[ \] (.+)$/gm, '<li data-check="false">$1</li>');
  text = text.replace(/^\s*[-*] \[x\] (.+)$/gim, '<li data-check="true">$1</li>');
  text = text.replace(/^\s*[-*] (.+)$/gm, "<li>$1</li>");
  text = text.replace(/^\s*\d+\. (.+)$/gm, "<li data-ordered>$1</li>");
  text = text.replace(/(<li>.*<\/li>)/gs, "<ul>$1</ul>");
  text = text.replace(/\|\|(.+?)\|\|/g, '<span data-spoiler="$1">•••</span>');
  text = text.replace(/\n{2,}/g, "</p><p>");
  return `<p>${text}</p>`;
}

export type ExpandableTextareaProps = TextareaProps & {
  dialogTitle?: React.ReactNode;
};

export const ExpandableTextarea = React.forwardRef<HTMLTextAreaElement, ExpandableTextareaProps>(
  function ExpandableTextarea(
    {
      dialogTitle,
      locale,
      onExpand,
      value,
      defaultValue,
      onChange,
      onValueChange,
      ...props
    },
    ref,
  ) {
    const [open, setOpen] = React.useState(false);
    const [draft, setDraft] = React.useState(String(value ?? defaultValue ?? ""));
    const innerRef = React.useRef<HTMLTextAreaElement | null>(null);
    const dialogRef = React.useRef<HTMLTextAreaElement | null>(null);
    const snapshot = React.useRef<{
      start: number;
      end: number;
      scrollTop: number;
    } | null>(null);

    React.useEffect(() => {
      if (value !== undefined) setDraft(String(value ?? ""));
    }, [value]);

    const setRefs = React.useCallback(
      (node: HTMLTextAreaElement | null) => {
        innerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );

    const syncValue = (next: string, event?: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (value === undefined) setDraft(next);
      onValueChange?.(next);
      if (event) onChange?.(event);
    };

    const openExpand = () => {
      const el = innerRef.current;
      if (el) {
        snapshot.current = {
          start: el.selectionStart,
          end: el.selectionEnd,
          scrollTop: el.scrollTop,
        };
      }
      setOpen(true);
      onExpand?.();
      requestAnimationFrame(() => {
        const dialog = dialogRef.current;
        const snap = snapshot.current;
        if (!dialog || !snap) return;
        dialog.focus();
        dialog.setSelectionRange(snap.start, snap.end);
        dialog.scrollTop = snap.scrollTop;
      });
    };

    const closeExpand = () => {
      setOpen(false);
      requestAnimationFrame(() => {
        const el = innerRef.current;
        const snap = snapshot.current;
        if (!el) return;
        el.focus();
        if (snap) {
          el.setSelectionRange(snap.start, snap.end);
          el.scrollTop = snap.scrollTop;
        }
      });
    };

    return (
      <>
        <Textarea
          ref={setRefs}
          {...props}
          locale={locale}
          expandable
          onExpand={openExpand}
          value={value !== undefined ? value : draft}
          onChange={(e) => syncValue(e.target.value, e)}
          onValueChange={(next) => syncValue(next)}
        />
        <Dialog open={open} onOpenChange={(next) => (next ? openExpand() : closeExpand())}>
          <DialogContent size="xl" className="dsn-textarea-expand-dialog">
            <DialogHeader>
              <DialogTitle>
                {dialogTitle ?? (locale?.startsWith("ru") ? "Редактирование" : "Edit")}
              </DialogTitle>
            </DialogHeader>
            <Textarea
              ref={dialogRef}
              autoResize
              minRows={12}
              maxRows={28}
              value={value !== undefined ? value : draft}
              onChange={(e) => syncValue(e.target.value, e)}
              onValueChange={(next) => syncValue(next)}
              className="min-h-[50vh]"
              status={props.status}
              error={props.error}
              errorMessage={props.errorMessage}
              required={props.required}
              maxLength={props.maxLength}
              showCharacterCount={props.showCharacterCount}
            />
          </DialogContent>
        </Dialog>
      </>
    );
  },
);
ExpandableTextarea.displayName = "ExpandableTextarea";

export type MarkdownTextareaProps = TextareaProps & {
  mode?: "write" | "preview" | "split";
  onModeChange?: (mode: "write" | "preview" | "split") => void;
};

export const MarkdownTextarea = React.forwardRef<HTMLTextAreaElement, MarkdownTextareaProps>(
  function MarkdownTextarea(
    {
      mode: modeProp,
      onModeChange,
      toolbar,
      locale,
      value,
      defaultValue,
      onChange,
      onValueChange,
      onKeyDown,
      ...props
    },
    ref,
  ) {
    const [mode, setMode] = React.useState<"write" | "preview" | "split">(modeProp ?? "write");
    const [draft, setDraft] = React.useState(String(value ?? defaultValue ?? ""));
    const history = React.useRef<string[]>([String(value ?? defaultValue ?? "")]);
    const historyIndex = React.useRef(0);
    const localRef = React.useRef<HTMLTextAreaElement | null>(null);
    const current = value !== undefined ? String(value ?? "") : draft;

    React.useEffect(() => {
      if (modeProp) setMode(modeProp);
    }, [modeProp]);

    React.useEffect(() => {
      if (value !== undefined) setDraft(String(value ?? ""));
    }, [value]);

    const setRefs = React.useCallback(
      (node: HTMLTextAreaElement | null) => {
        localRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );

    const pushHistory = (next: string) => {
      const stack = history.current.slice(0, historyIndex.current + 1);
      if (stack[stack.length - 1] === next) return;
      stack.push(next);
      history.current = stack.slice(-100);
      historyIndex.current = history.current.length - 1;
    };

    const applyValue = (next: string, cursor?: number) => {
      const el = localRef.current;
      if (el) setNativeValue(el, next, cursor);
      if (value === undefined) setDraft(next);
      onValueChange?.(next);
      pushHistory(next);
    };

    const applyWrap = (before: string, after?: string) => {
      const el = localRef.current;
      if (!el) return;
      const { next, cursor } = wrapSelection(el, before, after);
      applyValue(next, cursor);
    };

    const applyPrefix = (prefix: string) => {
      const el = localRef.current;
      if (!el) return;
      const { next, cursor } = prefixLines(el, prefix);
      applyValue(next, cursor);
    };

    const undo = () => {
      if (historyIndex.current <= 0) return;
      historyIndex.current -= 1;
      const next = history.current[historyIndex.current] ?? "";
      const el = localRef.current;
      if (el) setNativeValue(el, next);
      if (value === undefined) setDraft(next);
      onValueChange?.(next);
    };

    const redo = () => {
      if (historyIndex.current >= history.current.length - 1) return;
      historyIndex.current += 1;
      const next = history.current[historyIndex.current] ?? "";
      const el = localRef.current;
      if (el) setNativeValue(el, next);
      if (value === undefined) setDraft(next);
      onValueChange?.(next);
    };

    const mdToolbar = (
      <div className="dsn-textarea-md-toolbar">
        <Button type="button" size="icon-sm" variant="ghost" aria-label="Bold" onClick={() => applyWrap("**")}>
          <Bold />
        </Button>
        <Button type="button" size="icon-sm" variant="ghost" aria-label="Italic" onClick={() => applyWrap("*")}>
          <Italic />
        </Button>
        <Button type="button" size="icon-sm" variant="ghost" aria-label="Underline" onClick={() => applyWrap("__")}>
          <Underline />
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => applyWrap("~~")}>
          S
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => applyPrefix("# ")}>
          H
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => applyPrefix("> ")}>
          “
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => applyWrap("`")}>
          Code
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => applyWrap("```\n", "\n```")}>
          Block
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => applyWrap("[", "](https://)")}>
          Link
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => applyWrap("![", "](https://)")}>
          Img
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => applyPrefix("- ")}>
          •
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => applyPrefix("1. ")}>
          1.
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => applyPrefix("- [ ] ")}>
          ☐
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => applyWrap("||")}>
          ||
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => applyValue(`${current}\n\n---\n\n`)}>
          —
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={undo}>
          Undo
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={redo}>
          Redo
        </Button>
        <div className="dsn-textarea-md-modes">
          {(["write", "preview", "split"] as const).map((item) => (
            <Button
              key={item}
              type="button"
              size="sm"
              variant={mode === item ? "secondary" : "ghost"}
              onClick={() => {
                setMode(item);
                onModeChange?.(item);
              }}
            >
              {item}
            </Button>
          ))}
        </div>
        {toolbar}
      </div>
    );

    const preview = (
      <div
        className="dsn-textarea-md-preview dsn-scroll prose-dsn"
        dangerouslySetInnerHTML={{ __html: renderSafeMarkdown(current) }}
      />
    );

    if (mode === "preview") {
      return (
        <div className="dsn-textarea-markdown">
          {mdToolbar}
          {preview}
        </div>
      );
    }

    return (
      <div className={cn("dsn-textarea-markdown", mode === "split" && "is-split")}>
        <Textarea
          ref={setRefs}
          {...props}
          locale={locale}
          autoResize
          toolbar={mdToolbar}
          value={value !== undefined ? value : draft}
          onChange={(e) => {
            if (value === undefined) setDraft(e.target.value);
            onChange?.(e);
            pushHistory(e.target.value);
          }}
          onValueChange={(next) => {
            if (value === undefined) setDraft(next);
            onValueChange?.(next);
          }}
          onKeyDown={(e) => {
            onKeyDown?.(e);
            if (e.defaultPrevented) return;
            const mod = e.metaKey || e.ctrlKey;
            if (!mod) return;
            if (e.key.toLowerCase() === "b") {
              e.preventDefault();
              applyWrap("**");
            } else if (e.key.toLowerCase() === "i") {
              e.preventDefault();
              applyWrap("*");
            } else if (e.key.toLowerCase() === "u") {
              e.preventDefault();
              applyWrap("__");
            } else if (e.key.toLowerCase() === "z" && !e.shiftKey) {
              e.preventDefault();
              undo();
            } else if (e.key.toLowerCase() === "y" || (e.key.toLowerCase() === "z" && e.shiftKey)) {
              e.preventDefault();
              redo();
            }
          }}
        />
        {mode === "split" ? preview : null}
      </div>
    );
  },
);
MarkdownTextarea.displayName = "MarkdownTextarea";

export type CodeTextareaProps = TextareaProps & {
  tabSize?: number;
  showLineNumbers?: boolean;
  language?: string;
  onLanguageChange?: (language: string) => void;
  indentOnTab?: boolean;
  autoIndent?: boolean;
};

export const CodeTextarea = React.forwardRef<HTMLTextAreaElement, CodeTextareaProps>(
  function CodeTextarea(
    {
      tabSize = 2,
      showLineNumbers = true,
      language = "text",
      indentOnTab = true,
      autoIndent = true,
      className,
      onKeyDown,
      value,
      defaultValue,
      onChange,
      onValueChange,
      ...props
    },
    ref,
  ) {
    const localRef = React.useRef<HTMLTextAreaElement | null>(null);
    const [draft, setDraft] = React.useState(String(value ?? defaultValue ?? ""));
    const current = value !== undefined ? String(value ?? "") : draft;
    const lines = Math.max(1, current.split(/\r\n|\r|\n/).length);

    React.useEffect(() => {
      if (value !== undefined) setDraft(String(value ?? ""));
    }, [value]);

    const setRefs = React.useCallback(
      (node: HTMLTextAreaElement | null) => {
        localRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );

    return (
      <div className={cn("dsn-textarea-code", "dsn-scroll", className)} data-language={language}>
        <div className="dsn-textarea-code-chrome">
          <span className="dsn-textarea-code-lang">{language}</span>
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            aria-label="Copy"
            onClick={() => copyTextareaValue(current)}
          >
            <Copy />
          </Button>
        </div>
        <div className="dsn-textarea-code-body">
          {showLineNumbers ? (
            <pre className="dsn-textarea-code-gutter" aria-hidden>
              {Array.from({ length: lines }, (_, i) => i + 1).join("\n")}
            </pre>
          ) : null}
          <Textarea
            ref={setRefs}
            {...props}
            variant="filled"
            resize="vertical"
            spellCheck={false}
            className="dsn-textarea-code-input"
            style={{ tabSize }}
            value={value !== undefined ? value : draft}
            onChange={(e) => {
              if (value === undefined) setDraft(e.target.value);
              onChange?.(e);
            }}
            onValueChange={(next) => {
              if (value === undefined) setDraft(next);
              onValueChange?.(next);
            }}
            onKeyDown={(e) => {
              onKeyDown?.(e);
              if (e.defaultPrevented) return;
              const el = e.currentTarget;
              const pad = " ".repeat(tabSize);
              if (indentOnTab && e.key === "Tab") {
                e.preventDefault();
                const start = el.selectionStart;
                const end = el.selectionEnd;
                if (e.shiftKey) {
                  const before = el.value.slice(0, start);
                  const lineStart = before.lastIndexOf("\n") + 1;
                  const line = el.value.slice(lineStart, end);
                  const nextLine = line.replace(new RegExp(`^ {1,${tabSize}}`), "");
                  const next = el.value.slice(0, lineStart) + nextLine + el.value.slice(end);
                  setNativeValue(el, next, [
                    Math.max(lineStart, start - (line.length - nextLine.length)),
                    Math.max(lineStart, end - (line.length - nextLine.length)),
                  ]);
                } else {
                  const next = el.value.slice(0, start) + pad + el.value.slice(end);
                  setNativeValue(el, next, start + pad.length);
                }
              }
              if (autoIndent && e.key === "Enter") {
                e.preventDefault();
                const start = el.selectionStart;
                const before = el.value.slice(0, start);
                const lineStart = before.lastIndexOf("\n") + 1;
                const line = before.slice(lineStart);
                const indent = line.match(/^\s*/)?.[0] ?? "";
                const extra = /[{[(]\s*$/.test(line) ? pad : "";
                const insertion = `\n${indent}${extra}`;
                const next = el.value.slice(0, start) + insertion + el.value.slice(el.selectionEnd);
                setNativeValue(el, next, start + insertion.length);
              }
              if (e.key === "Escape") {
                el.blur();
              }
            }}
          />
        </div>
      </div>
    );
  },
);
CodeTextarea.displayName = "CodeTextarea";

export type MessageComposerProps = TextareaProps & {
  onAttach?: (files: FileList) => void;
  onEmojiClick?: () => void;
  submitMode?: "enter" | "mod+enter";
  sending?: boolean;
  submitLabel?: React.ReactNode;
  extraActions?: React.ReactNode;
};

export const MessageComposer = React.forwardRef<HTMLTextAreaElement, MessageComposerProps>(
  function MessageComposer(
    {
      onAttach,
      onEmojiClick,
      submitMode = "enter",
      sending = false,
      submitLabel,
      extraActions,
      onSubmit,
      locale,
      value,
      defaultValue,
      onChange,
      onValueChange,
      onKeyDown,
      footer,
      ...props
    },
    ref,
  ) {
    const [internal, setInternal] = React.useState(String(defaultValue ?? ""));
    const current = value !== undefined ? String(value ?? "") : internal;
    const composing = React.useRef(false);
    const fileRef = React.useRef<HTMLInputElement>(null);
    const empty = current.trim().length === 0;

    const submit = () => {
      if (empty || composing.current || sending) return;
      onSubmit?.(current);
    };

    return (
      <Textarea
        ref={ref}
        {...props}
        locale={locale}
        autoResize
        minRows={1}
        maxRows={8}
        resize="none"
        value={value !== undefined ? value : internal}
        onChange={(e) => {
          if (value === undefined) setInternal(e.target.value);
          onChange?.(e);
        }}
        onValueChange={onValueChange}
        onCompositionStart={(e) => {
          composing.current = true;
          props.onCompositionStart?.(e);
        }}
        onCompositionEnd={(e) => {
          composing.current = false;
          props.onCompositionEnd?.(e);
        }}
        onPaste={(e) => {
          props.onPaste?.(e);
          const files = e.clipboardData?.files;
          if (files && files.length > 0) onAttach?.(files);
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented || composing.current) return;
          if (submitMode === "enter" && e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
          if (submitMode === "mod+enter" && e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            submit();
          }
        }}
        footer={
          footer ?? (
            <div className="dsn-textarea-composer-footer">
              <div className="dsn-textarea-composer-tools">
                <input
                  ref={fileRef}
                  type="file"
                  hidden
                  multiple
                  onChange={(e) => {
                    if (e.target.files) onAttach?.(e.target.files);
                    e.currentTarget.value = "";
                  }}
                />
                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  aria-label="Attach"
                  onClick={() => fileRef.current?.click()}
                >
                  <Paperclip />
                </Button>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  aria-label="Emoji"
                  onClick={onEmojiClick}
                >
                  <Smile />
                </Button>
                {extraActions}
              </div>
              <Button type="button" size="sm" disabled={empty || sending} loading={sending} onClick={submit}>
                {submitLabel ?? (locale?.startsWith("ru") ? "Отправить" : "Send")}
                <Send />
              </Button>
            </div>
          )
        }
      />
    );
  },
);
MessageComposer.displayName = "MessageComposer";

export type PromptTextareaProps = TextareaProps & {
  onStop?: () => void;
  processing?: boolean;
  modelSlot?: React.ReactNode;
  toolsSlot?: React.ReactNode;
  tokenCount?: number | string;
  getTokenCount?: (value: string) => number | string | Promise<number | string>;
  onAttach?: (files: FileList) => void;
};

export const PromptTextarea = React.forwardRef<HTMLTextAreaElement, PromptTextareaProps>(
  function PromptTextarea(
    {
      onStop,
      processing = false,
      modelSlot,
      toolsSlot,
      tokenCount,
      getTokenCount,
      onAttach,
      onSubmit,
      locale,
      value,
      defaultValue,
      onChange,
      onValueChange,
      header,
      footer,
      ...props
    },
    ref,
  ) {
    const [internal, setInternal] = React.useState(String(defaultValue ?? ""));
    const current = value !== undefined ? String(value ?? "") : internal;
    const [tokens, setTokens] = React.useState<number | string | undefined>(tokenCount);
    const fileRef = React.useRef<HTMLInputElement>(null);
    const empty = current.trim().length === 0;

    React.useEffect(() => {
      setTokens(tokenCount);
    }, [tokenCount]);

    React.useEffect(() => {
      let cancelled = false;
      (async () => {
        if (!getTokenCount) return;
        const next = await getTokenCount(current);
        if (!cancelled) setTokens(next);
      })();
      return () => {
        cancelled = true;
      };
    }, [current, getTokenCount]);

    return (
      <Textarea
        ref={ref}
        {...props}
        locale={locale}
        autoResize
        minRows={2}
        maxRows={12}
        resize="none"
        value={value !== undefined ? value : internal}
        onChange={(e) => {
          if (value === undefined) setInternal(e.target.value);
          onChange?.(e);
        }}
        onValueChange={onValueChange}
        showCharacterCount={!getTokenCount && tokenCount == null}
        header={
          header ?? (
            <div className="dsn-textarea-prompt-header">
              {modelSlot}
              {toolsSlot}
              {tokens != null ? <span className="dsn-textarea-prompt-tokens">{tokens} tokens</span> : null}
            </div>
          )
        }
        footer={
          footer ?? (
            <div className="dsn-textarea-composer-footer">
              <div className="dsn-textarea-composer-tools">
                <input
                  ref={fileRef}
                  type="file"
                  hidden
                  multiple
                  onChange={(e) => {
                    if (e.target.files) onAttach?.(e.target.files);
                    e.currentTarget.value = "";
                  }}
                />
                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  aria-label="Attach"
                  onClick={() => fileRef.current?.click()}
                >
                  <Paperclip />
                </Button>
                {processing ? (
                  <Button type="button" size="sm" variant="secondary" onClick={onStop}>
                    <Square />
                    {locale?.startsWith("ru") ? "Стоп" : "Stop"}
                  </Button>
                ) : null}
              </div>
              <Button
                type="button"
                size="sm"
                disabled={empty || processing}
                loading={processing}
                onClick={() => onSubmit?.(current)}
              >
                {locale?.startsWith("ru") ? "Отправить" : "Send"}
                <Send />
              </Button>
            </div>
          )
        }
      />
    );
  },
);
PromptTextarea.displayName = "PromptTextarea";
