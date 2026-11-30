"use client";

import * as React from "react";
import { ChevronRight, CircleAlert, LoaderCircle } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { m, useReducedMotion } from "../../motion";
import { dsnTransition } from "../../motion/presets";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./collapsible";

/* -------------------------------------------------------------------------- */
/* shadcn-style Trace primitives (used by Terminal)                           */
/* -------------------------------------------------------------------------- */

export type TraceLineStatus = "running" | "error" | "pending" | "success" | "cancelled";

export function Trace({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="trace" className={cn(className)} {...props} />;
}

export function TraceLine({
  className,
  status,
  ...props
}: React.ComponentProps<"span"> & { status?: TraceLineStatus }) {
  return (
    <span data-slot="trace-line" data-status={status || undefined} className={cn(className)} {...props} />
  );
}

export function TraceIcon({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="trace-icon" className={cn(className)} aria-hidden {...props} />;
}

export function TraceTitle({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="trace-title" className={cn(className)} {...props} />;
}

export function TraceDescription({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="trace-description" className={cn(className)} {...props} />;
}

export type TraceCollapsibleProps = React.ComponentProps<typeof Collapsible>;

export function TraceCollapsible({ className, ...props }: TraceCollapsibleProps) {
  return <Collapsible data-slot="trace-collapsible" className={cn(className)} {...props} />;
}

export function TraceCollapsibleTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CollapsibleTrigger>) {
  return (
    <CollapsibleTrigger data-slot="trace-collapsible-trigger" className={cn(className)} {...props}>
      {children}
      <span data-slot="trace-chevron" aria-hidden>
        <ChevronRight />
      </span>
    </CollapsibleTrigger>
  );
}

export function TraceCollapsibleContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CollapsibleContent>) {
  const reduceMotion = useReducedMotion();
  return (
    <CollapsibleContent data-slot="trace-collapsible-content" className={cn(className)} {...props}>
      <m.div
        initial={reduceMotion ? false : { opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : dsnTransition.fast}
      >
        {children}
      </m.div>
    </CollapsibleContent>
  );
}

/* -------------------------------------------------------------------------- */
/* Higher-level AiTrace row (timeline-style)                                  */
/* -------------------------------------------------------------------------- */

export type AiTraceStatus = "idle" | "running" | "complete" | "error" | "cancelled";
export type AiTraceSize = "sm" | "md" | "lg";
export type AiTraceVariant = "default" | "minimal" | "card";

const move = { duration: 0.24, ease: [0.2, 0, 0, 1] } as const;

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

export type AiTraceProps = React.ComponentProps<"div"> & {
  size?: AiTraceSize;
  variant?: AiTraceVariant;
};

export function AiTrace({ size = "md", variant = "default", className, ...props }: AiTraceProps) {
  return <div data-slot="ai-trace" data-size={size} data-variant={variant} className={cn(className)} {...props} />;
}

export type AiTraceRowProps = {
  title: React.ReactNode;
  meta?: React.ReactNode;
  icon?: React.ReactNode;
  status?: AiTraceStatus;
  streaming?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  collapsible?: boolean;
  disabled?: boolean;
  actions?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
};

export function AiTraceRow({
  title,
  meta,
  icon,
  status = "idle",
  streaming = false,
  open,
  defaultOpen = false,
  onOpenChange,
  collapsible = true,
  disabled = false,
  actions,
  className,
  children,
}: AiTraceRowProps) {
  const reactId = React.useId();
  const contentId = `${reactId}-content`;
  const labelId = `${reactId}-label`;
  const hasBody = children != null && children !== false;
  const canToggle = collapsible && hasBody && !disabled;
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const shown = canToggle ? isOpen : false;
  const reduceMotion = useReducedMotion();
  const busy = streaming || status === "running";
  const StatusIcon = busy ? LoaderCircle : status === "error" ? CircleAlert : null;

  return (
    <div
      data-slot="ai-trace-row"
      data-status={status}
      data-state={shown ? "open" : "closed"}
      data-streaming={busy ? "true" : "false"}
      className={cn(className)}
    >
      <div data-slot="ai-trace-header">
        {icon ??
          (StatusIcon ? (
            <span data-slot="ai-trace-icon" aria-hidden>
              <StatusIcon />
            </span>
          ) : null)}
        {canToggle ? (
          <button
            type="button"
            data-slot="ai-trace-trigger"
            aria-expanded={shown}
            aria-controls={contentId}
            disabled={disabled}
            onClick={() => setOpen(!isOpen)}
          >
            <span data-slot="ai-trace-label" id={labelId}>
              <span data-slot="ai-trace-title">{title}</span>
              {meta != null ? <span data-slot="ai-trace-meta">{meta}</span> : null}
              <span data-slot="ai-trace-chevron" data-state={shown ? "open" : "closed"} aria-hidden>
                <ChevronRight />
              </span>
            </span>
          </button>
        ) : (
          <div data-slot="ai-trace-trigger" data-static="true">
            <span data-slot="ai-trace-label" id={labelId}>
              <span data-slot="ai-trace-title">{title}</span>
              {meta != null ? <span data-slot="ai-trace-meta">{meta}</span> : null}
            </span>
          </div>
        )}
        {actions}
      </div>
      {canToggle ? (
        <m.div
          id={contentId}
          role="region"
          aria-labelledby={labelId}
          data-slot="ai-trace-panel"
          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
          animate={{ height: shown ? "auto" : 0, opacity: shown ? 1 : 0 }}
          transition={reduceMotion ? { duration: 0 } : move}
          style={{ overflow: "hidden" }}
        >
          <div data-slot="ai-trace-nested" inert={shown ? undefined : true}>
            {children}
          </div>
        </m.div>
      ) : null}
    </div>
  );
}

function toEpoch(value?: number | Date) {
  if (value == null) return undefined;
  return value instanceof Date ? value.getTime() : value;
}

function formatElapsed(ms: number) {
  const safe = Math.max(0, ms);
  if (safe < 1000) return `${Math.round(safe)}ms`;
  return `${(safe / 1000).toFixed(1)}s`;
}

export function useTraceDuration({
  duration,
  startedAt,
  completedAt,
  running,
}: {
  duration?: React.ReactNode;
  startedAt?: number | Date;
  completedAt?: number | Date;
  running?: boolean;
}) {
  const hasDuration = duration != null && duration !== false;
  const [now, setNow] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (!running || startedAt == null || completedAt != null || hasDuration) return;
    const tick = () => setNow(Date.now());
    const start = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 100);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, [completedAt, hasDuration, running, startedAt]);

  if (duration != null && duration !== false) return duration;

  const start = toEpoch(startedAt);
  const end = toEpoch(completedAt);
  if (start == null) return null;

  if (end != null) return formatElapsed(end - start);
  if (running && now != null) return formatElapsed(now - start);
  return null;
}
