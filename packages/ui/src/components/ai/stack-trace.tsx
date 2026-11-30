"use client";

import * as React from "react";
import { Copy } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Button } from "../button";
import { AiTrace, AiTraceRow, type AiTraceSize, type AiTraceVariant } from "./trace";

export type StackTraceSize = AiTraceSize;
export type StackTraceVariant = AiTraceVariant;

export type StackTraceFrameData = {
  name: string;
  file: string;
  line: number;
  column?: number;
  active?: boolean;
  system?: boolean;
  internal?: boolean;
  source?: string;
  open?: boolean;
  defaultOpen?: boolean;
};

function formatLocation(file: string, line: number, column?: number) {
  return column != null ? `${file}:${line}:${column}` : `${file}:${line}`;
}

function errorHeading(title?: React.ReactNode, message?: React.ReactNode) {
  if (title == null && message == null) return null;
  if (title != null && message != null) {
    return (
      <>
        <span data-slot="stack-trace-error-name">{title}</span>
        {": "}
        <span data-slot="stack-trace-error-message">{message}</span>
      </>
    );
  }
  return title ?? message;
}

function parseSourceLine(text: string, index: number, fallbackLine: number) {
  const match = text.match(/^\s*(\d+)\s*\|\s*(.*)$/);
  if (match) {
    return { lineNo: Number(match[1]), content: match[2] };
  }
  return { lineNo: fallbackLine + index, content: text };
}

export function StackTraceCode({
  source,
  line,
  className,
}: {
  source: string;
  line?: number;
  className?: string;
}) {
  const rows = source.split("\n");
  const startLine = line != null ? Math.max(1, line - Math.floor(rows.length / 2)) : 1;

  return (
    <pre data-slot="ai-trace-code" className={cn("dsn-scroll", className)}>
      {rows.map((text, index) => {
        const { lineNo, content } = parseSourceLine(text, index, startLine);
        const active = line != null && lineNo === line;
        return (
          <span
            key={`${lineNo}-${index}`}
            data-slot="stack-frame-line"
            data-active={active ? "true" : "false"}
          >
            {content}
            {"\n"}
          </span>
        );
      })}
    </pre>
  );
}

function buildTraceText(
  title?: React.ReactNode,
  message?: React.ReactNode,
  file?: string,
  line?: number,
  column?: number,
  frames?: StackTraceFrameData[],
) {
  const head = [title, message].filter((part) => part != null && part !== "").join(": ");
  const lines = [head];
  if (file != null && line != null) {
    lines.push(formatLocation(file, line, column));
  }
  frames?.forEach((frame) => {
    lines.push(`  at ${frame.name} (${formatLocation(frame.file, frame.line, frame.column)})`);
  });
  return lines.filter(Boolean).join("\n");
}

function framesFromChildren(children: React.ReactNode): StackTraceFrameData[] {
  const out: StackTraceFrameData[] = [];
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child) || child.type !== StackTraceFrame) return;
    out.push(child.props as StackTraceFrameProps);
  });
  return out;
}

type StackTraceFrameProps = StackTraceFrameData & { className?: string };

function FrameRow({
  name,
  file,
  line,
  column,
  active,
  source,
  open,
  defaultOpen,
  className,
}: StackTraceFrameProps) {
  const location = formatLocation(file, line, column);
  const hasSource = source != null && source !== "";
  return (
    <AiTraceRow
      className={cn(className)}
      title={name}
      meta={location}
      status="idle"
      open={open}
      defaultOpen={defaultOpen ?? (active && hasSource)}
      collapsible={hasSource}
    >
      {hasSource ? <StackTraceCode source={source} line={line} /> : null}
    </AiTraceRow>
  );
}

type FrameGroup =
  | { kind: "single"; frame: StackTraceFrameData }
  | { kind: "system"; frames: StackTraceFrameData[] };

function isSystemFrame(frame: StackTraceFrameData) {
  return frame.system ?? frame.internal ?? false;
}

function groupFrames(frames: StackTraceFrameData[]): FrameGroup[] {
  const groups: FrameGroup[] = [];
  let index = 0;
  while (index < frames.length) {
    if (isSystemFrame(frames[index]!)) {
      const batch: StackTraceFrameData[] = [];
      while (index < frames.length && isSystemFrame(frames[index]!)) {
        batch.push(frames[index]!);
        index += 1;
      }
      groups.push({ kind: "system", frames: batch });
    } else {
      groups.push({ kind: "single", frame: frames[index]! });
      index += 1;
    }
  }
  return groups;
}

function FrameList({
  frames,
  systemLabel,
}: {
  frames: StackTraceFrameData[];
  systemLabel?: (count: number) => React.ReactNode;
}) {
  return (
    <div data-slot="stack-trace-frames">
      {groupFrames(frames).map((group, groupIndex) => {
        if (group.kind === "system") {
          return (
            <AiTraceRow
              key={`system-${groupIndex}`}
              title={systemLabel ? systemLabel(group.frames.length) : `${group.frames.length} system frames`}
              status="idle"
              defaultOpen={false}
            >
              {group.frames.map((frame, frameIndex) => (
                <FrameRow key={`${frame.name}-${frame.line}-${frameIndex}`} {...frame} />
              ))}
            </AiTraceRow>
          );
        }
        return <FrameRow key={`${group.frame.name}-${group.frame.line}-${groupIndex}`} {...group.frame} />;
      })}
    </div>
  );
}

export type StackTraceProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode;
  message?: React.ReactNode;
  file?: string;
  line?: number;
  column?: number;
  stack?: StackTraceFrameData[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  size?: StackTraceSize;
  variant?: StackTraceVariant;
  className?: string;
  children?: React.ReactNode;
  onCopy?: () => void;
  systemLabel?: (count: number) => React.ReactNode;
};

export function StackTrace({
  title,
  message,
  file,
  line,
  column,
  stack,
  open,
  defaultOpen = true,
  onOpenChange,
  size = "md",
  variant = "default",
  className,
  children,
  onCopy,
  systemLabel,
  ...props
}: StackTraceProps) {
  const frames = stack ?? framesFromChildren(children);
  const heading = errorHeading(title, message) ?? title;
  const hasFrames = frames.length > 0;
  const location = file != null && line != null ? formatLocation(file, line, column) : undefined;
  const traceText = buildTraceText(title, message, file, line, column, frames);

  const handleCopy = React.useCallback(() => {
    onCopy?.();
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(traceText);
    }
  }, [onCopy, traceText]);

  return (
    <div data-slot="stack-trace" data-size={size} data-variant={variant} className={cn(className)} {...props}>
      <AiTrace size={size} variant={variant} className="stack-trace-root">
        <AiTraceRow
          title={heading ?? "Error"}
          meta={location}
          status="error"
          open={open}
          defaultOpen={defaultOpen}
          onOpenChange={onOpenChange}
          collapsible={hasFrames}
          actions={
            <Button
              type="button"
              variant="ghost"
              size="sm"
              data-slot="stack-trace-copy"
              aria-label="Copy"
              onClick={handleCopy}
            >
              <Copy />
            </Button>
          }
        >
          {hasFrames ? <FrameList frames={frames} systemLabel={systemLabel} /> : null}
        </AiTraceRow>
      </AiTrace>
    </div>
  );
}

export function StackTraceFrame({
  name,
  file,
  line,
  column,
  active,
  system,
  internal,
  source,
  open,
  defaultOpen,
  className,
}: StackTraceFrameProps) {
  if (system ?? internal) return null;
  return (
    <FrameRow
      name={name}
      file={file}
      line={line}
      column={column}
      active={active}
      source={source}
      open={open}
      defaultOpen={defaultOpen}
      className={className}
    />
  );
}