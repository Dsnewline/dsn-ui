"use client";

import * as React from "react";
import { Check, Copy } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Button } from "../button";
import { AnsiText, stripAnsi } from "../../lib/ansi";

export type CodeBlockSize = "sm" | "md";
export type CodeBlockVariant = "default" | "destructive";

export type CodeBlockProps = React.ComponentProps<"div"> & {
  size?: CodeBlockSize;
  variant?: CodeBlockVariant;
  copyable?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  value?: string;
};

const CodeBlockContext = React.createContext<{ value: string }>({ value: "" });

export function CodeBlock({
  className,
  size = "md",
  variant = "default",
  copyable = false,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  value,
  children,
  ...props
}: CodeBlockProps) {
  const text = value ?? (typeof children === "string" ? children : "");
  return (
    <CodeBlockContext.Provider value={{ value: text }}>
      <div
        data-slot="code-block"
        data-size={size}
        data-variant={variant}
        className={cn(className)}
        {...props}
      >
        {copyable && text ? (
          <CodeBlockActions>
            <CodeBlockCopyButton label={copyLabel} copiedLabel={copiedLabel} value={text} />
          </CodeBlockActions>
        ) : null}
        {children}
      </div>
    </CodeBlockContext.Provider>
  );
}

export function CodeBlockHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="code-block-header" className={cn(className)} {...props} />;
}

export function CodeBlockActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="code-block-actions" className={cn(className)} {...props} />;
}

export function CodeBlockCopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "value"> & {
  value?: string;
  label?: string;
  copiedLabel?: string;
}) {
  const ctx = React.useContext(CodeBlockContext);
  const text = value ?? ctx.value;
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      className={cn(className)}
      aria-label={copied ? copiedLabel : label}
      onClick={() => {
        void navigator.clipboard?.writeText(stripAnsi(text)).then(
          () => setCopied(true),
          () => setCopied(false),
        );
      }}
      {...props}
    >
      {copied ? <Check /> : <Copy />}
    </Button>
  );
}

export function CodeBlockContent({
  className,
  children,
  wrap = false,
  ansi = true,
  maxHeight,
  autoScroll = false,
  streaming = false,
  style,
  onScroll,
  ...props
}: React.ComponentProps<"pre"> & {
  wrap?: boolean;
  ansi?: boolean;
  maxHeight?: number | string;
  autoScroll?: boolean;
  streaming?: boolean;
}) {
  const ref = React.useRef<HTMLPreElement>(null);
  const followOutput = React.useRef(true);
  const text = typeof children === "string" ? children : null;

  React.useEffect(() => {
    if (!autoScroll || !followOutput.current || !ref.current) return;
    ref.current.scrollTop = ref.current.scrollHeight;
  }, [autoScroll, children, streaming]);

  return (
    <pre
      ref={ref}
      data-slot="code-block-content"
      data-wrap={wrap ? "true" : undefined}
      data-streaming={streaming ? "true" : undefined}
      className={cn("dsn-scroll", className)}
      tabIndex={0}
      onScroll={(event) => {
        const viewport = event.currentTarget;
        followOutput.current =
          viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight <= 2;
        onScroll?.(event);
      }}
      style={{
        maxHeight: maxHeight == null ? undefined : typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight,
        ...style,
      }}
      {...props}
    >
      <code data-slot="code-block-code">
        {text != null && ansi ? <AnsiText text={text} /> : children}
        {streaming ? <span data-slot="code-block-cursor" aria-hidden /> : null}
      </code>
    </pre>
  );
}
