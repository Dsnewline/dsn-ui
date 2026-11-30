"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";
import { renderSafeMarkdown } from "../textarea-compositions";
import type { AiStatus } from "./disclosure";
import { AiTrace, AiTraceRow, useTraceDuration, type AiTraceSize, type AiTraceStatus, type AiTraceVariant } from "./trace";

export type ReasoningStatus = AiStatus;

export type ReasoningProps = Omit<React.ComponentProps<"div">, "title"> & {
  id?: string;
  title: React.ReactNode;
  summary?: React.ReactNode;
  status?: ReasoningStatus;
  duration?: React.ReactNode;
  startedAt?: number | Date;
  completedAt?: number | Date;
  streaming?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  collapsible?: boolean;
  disabled?: boolean;
  autoCollapseOnComplete?: boolean;
  size?: AiTraceSize;
  variant?: AiTraceVariant;
};

type ReasoningContextValue = {
  status?: ReasoningStatus;
  traceStatus: AiTraceStatus;
  streaming: boolean;
  duration?: React.ReactNode;
  startedAt?: number | Date;
  completedAt?: number | Date;
};

const ReasoningContext = React.createContext<ReasoningContextValue | null>(null);

function mapReasoningStatus(status?: ReasoningStatus): AiTraceStatus {
  if (status === "running") return "running";
  if (status === "complete") return "complete";
  if (status === "error") return "error";
  return "idle";
}

function useControllable(open: boolean | undefined, defaultOpen: boolean, onOpenChange?: (open: boolean) => void) {
  const [inner, setInner] = React.useState(defaultOpen);
  const isOpen = open ?? inner;
  const setOpen = React.useCallback(
    (next: boolean) => {
      onOpenChange?.(next);
      if (open === undefined) setInner(next);
    },
    [onOpenChange, open],
  );
  return [isOpen, setOpen] as const;
}

function SummaryMarkdown({ source }: { source: string }) {
  return (
    <div
      data-slot="reasoning-markdown"
      dangerouslySetInnerHTML={{ __html: renderSafeMarkdown(source) }}
    />
  );
}

function resolveBody(summary?: React.ReactNode, children?: React.ReactNode) {
  const composed = React.Children.toArray(children).some(
    (child) => React.isValidElement(child) && (child.type === ReasoningContent || child.type === ReasoningHeader),
  );
  if (composed) return children;
  if (summary == null && children == null) return null;
  return (
    <ReasoningContent summary={summary}>
      {summary == null ? children : null}
    </ReasoningContent>
  );
}

export const Reasoning = React.forwardRef<HTMLDivElement, ReasoningProps>(function Reasoning(
  {
    id,
    title,
    summary,
    status = "complete",
    duration,
    startedAt,
    completedAt,
    streaming = false,
    open,
    defaultOpen = false,
    onOpenChange,
    collapsible = true,
    disabled = false,
    autoCollapseOnComplete = true,
    size = "md",
    variant = "default",
    className,
    children,
    ...props
  },
  ref,
) {
  const traceStatus = mapReasoningStatus(status);
  const busy = streaming || status === "running";
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const wasBusy = React.useRef(busy);
  const previousStatus = React.useRef(status);
  const durationLabel = useTraceDuration({
    duration,
    startedAt,
    completedAt,
    running: busy,
  });
  const body = resolveBody(summary, children);

  React.useEffect(() => {
    const completed = status === "complete" && (
      previousStatus.current === "running" || (wasBusy.current && !busy)
    );
    previousStatus.current = status;
    wasBusy.current = busy;
    if (autoCollapseOnComplete && completed) setOpen(false);
  }, [autoCollapseOnComplete, busy, setOpen, status]);

  const context = React.useMemo<ReasoningContextValue>(
    () => ({
      status,
      traceStatus,
      streaming,
      duration,
      startedAt,
      completedAt,
    }),
    [completedAt, duration, startedAt, status, streaming, traceStatus],
  );

  return (
    <ReasoningContext.Provider value={context}>
      <div ref={ref} id={id} data-slot="reasoning" className={cn(className)} {...props}>
        <AiTrace size={size} variant={variant}>
          <AiTraceRow
            title={title}
            meta={durationLabel != null ? <ReasoningTimer>{durationLabel}</ReasoningTimer> : null}
            status={traceStatus}
            streaming={streaming}
            open={isOpen}
            onOpenChange={setOpen}
            collapsible={collapsible}
            disabled={disabled}
          >
            {body}
          </AiTraceRow>
        </AiTrace>
      </div>
    </ReasoningContext.Provider>
  );
});

export function ReasoningHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="reasoning-header" className={cn(className)} {...props} />;
}

export function ReasoningContent({
  summary,
  className,
  children,
}: {
  summary?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}) {
  const markdown = typeof summary === "string" ? summary : null;

  return (
    <div data-slot="reasoning-content" className={cn(className)}>
      {markdown != null ? <SummaryMarkdown source={markdown} /> : summary != null ? summary : null}
      {children}
    </div>
  );
}

export function ReasoningTimer({
  duration,
  startedAt,
  completedAt,
  status,
  streaming,
  className,
  children,
}: {
  duration?: React.ReactNode;
  startedAt?: number | Date;
  completedAt?: number | Date;
  status?: ReasoningStatus;
  streaming?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const context = React.useContext(ReasoningContext);
  const resolvedStatus = status ?? context?.status;
  const resolvedStreaming = streaming ?? context?.streaming ?? false;
  const busy = resolvedStreaming || resolvedStatus === "running";
  const label = useTraceDuration({
    duration: duration ?? context?.duration,
    startedAt: startedAt ?? context?.startedAt,
    completedAt: completedAt ?? context?.completedAt,
    running: busy,
  });

  const value = children ?? label;
  if (value == null || value === false) return null;

  return (
    <span data-slot="reasoning-timer" className={cn(className)}>
      {value}
    </span>
  );
}
