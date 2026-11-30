"use client";

import * as React from "react";
import { Terminal as TerminalIcon } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { CodeBlock, CodeBlockContent } from "./code-block";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
  type TraceLineStatus,
} from "./trace";

export type TerminalStatus = "running" | "success" | "error" | "cancelled";

export type TerminalProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Shell command label, e.g. `pnpm lint`. */
  command?: string;
  /** Streamed or final stdout/stderr text (ANSI supported). */
  output?: string;
  status?: TerminalStatus;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  streaming?: boolean;
  autoScroll?: boolean;
  maxHeight?: number | string;
  copyable?: boolean;
  exitCode?: number;
  duration?: React.ReactNode;
  title?: React.ReactNode;
  /** @deprecated Prefer `command` + `output`. Kept for older docs. */
  children?: React.ReactNode;
};

function resolveStatus(status: TerminalStatus | undefined, exitCode: number | undefined): TerminalStatus {
  if (status) return status;
  if (exitCode == null) return "success";
  return exitCode === 0 ? "success" : "error";
}

function defaultTitle(command: string | undefined, status: TerminalStatus, exitCode?: number) {
  const cmd = command?.trim() || "command";
  if (status === "running") return `Running ${cmd}`;
  if (status === "cancelled") return `Cancelled ${cmd}`;
  if (status === "error") {
    const code = exitCode == null ? 1 : exitCode;
    return `${cmd} exited with code ${code}`;
  }
  return `Ran ${cmd}`;
}

function toTraceStatus(status: TerminalStatus): TraceLineStatus | undefined {
  if (status === "running") return "running";
  if (status === "error") return "error";
  if (status === "cancelled") return "cancelled";
  return undefined;
}

export const Terminal = React.forwardRef<HTMLDivElement, TerminalProps>(function Terminal(
  {
    command,
    output,
    status: statusProp,
    open,
    defaultOpen,
    onOpenChange,
    streaming = false,
    autoScroll = true,
    maxHeight = 256,
    copyable = true,
    exitCode,
    duration,
    title,
    className,
    children,
    ...props
  },
  ref,
) {
  const status = resolveStatus(statusProp, exitCode);
  const busy = streaming || status === "running";
  const text = output ?? (typeof children === "string" ? children : "");
  const hasOutput = text.length > 0;

  // `undefined` means "follow running output"; boolean is user/controlled intent.
  const [uncontrolled, setUncontrolled] = React.useState<boolean | undefined>(defaultOpen);

  const setOpen = React.useCallback(
    (next: boolean) => {
      onOpenChange?.(next);
      if (open === undefined) setUncontrolled(next);
    },
    [onOpenChange, open],
  );

  const resolvedOpen = open ?? uncontrolled ?? (busy && hasOutput);

  // Legacy card shell (title + TerminalLine children) without command API.
  if (!command && children && output == null && React.Children.count(children) > 0 && typeof children !== "string") {
    return (
      <div ref={ref} data-slot="terminal" data-legacy="true" className={cn(className)} {...props}>
        {title != null ? <div data-slot="terminal-header">{title}</div> : null}
        <div data-slot="terminal-body" className="dsn-scroll" style={{ maxHeight }} tabIndex={0}>
          {children}
        </div>
      </div>
    );
  }

  const heading = title ?? defaultTitle(command, status, exitCode);
  const lineStatus = toTraceStatus(status);

  return (
    <div
      ref={ref}
      data-slot="terminal"
      data-status={status}
      data-streaming={busy ? "true" : undefined}
      className={cn(className)}
      {...props}
    >
      <TraceCollapsible open={resolvedOpen} onOpenChange={setOpen} defaultOpen={defaultOpen}>
        <div data-slot="terminal-row">
          <TraceCollapsibleTrigger>
            <TraceLine status={lineStatus}>
              <TraceIcon>
                <TerminalIcon />
              </TraceIcon>
              <TraceTitle>{heading}</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          {duration != null ? <span data-slot="terminal-duration">{duration}</span> : null}
        </div>
        <TraceCollapsibleContent>
          {hasOutput || busy ? (
            <CodeBlock size="sm" copyable={copyable} value={text}>
              <CodeBlockContent wrap ansi autoScroll={autoScroll} streaming={busy} maxHeight={maxHeight}>
                {text}
              </CodeBlockContent>
            </CodeBlock>
          ) : null}
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </div>
  );
});

/** @deprecated Use `Terminal` with `command` / `output`. */
export function TerminalLine({
  tone = "output",
  children,
}: {
  tone?: "input" | "output" | "error";
  children?: React.ReactNode;
}) {
  return (
    <p data-slot="terminal-line" data-tone={tone}>
      {children}
    </p>
  );
}

export function TerminalGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <Trace data-slot="terminal-group" className={cn(className)} {...props} />;
}
