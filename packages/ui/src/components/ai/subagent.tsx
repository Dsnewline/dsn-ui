"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";
import { Button } from "../button";
import type { AiStatus } from "./disclosure";
import { AiTrace, AiTraceRow, useTraceDuration, type AiTraceSize, type AiTraceStatus, type AiTraceVariant } from "./trace";

export type SubagentStatus = AiStatus | "cancelled";

export type SubagentProps = Omit<React.ComponentProps<"div">, "children"> & {
  id?: string;
  name: React.ReactNode;
  task?: React.ReactNode;
  status?: SubagentStatus;
  duration?: React.ReactNode;
  startedAt?: number | Date;
  completedAt?: number | Date;
  progress?: number;
  streaming?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  collapsible?: boolean;
  disabled?: boolean;
  onCancel?: () => void;
  onRetry?: () => void;
  cancelLabel?: string;
  retryLabel?: string;
  size?: AiTraceSize;
  variant?: AiTraceVariant;
  children?: React.ReactNode;
};

export type SubagentGroupProps = React.ComponentProps<"div"> & {
  id?: string;
  parallel?: boolean;
  size?: AiTraceSize;
  variant?: AiTraceVariant;
};

function mapSubagentStatus(status?: SubagentStatus): AiTraceStatus {
  if (status === "running") return "running";
  if (status === "complete") return "complete";
  if (status === "error") return "error";
  if (status === "cancelled") return "cancelled";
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

function SubagentProgress({ value }: { value: number }) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      data-slot="subagent-progress"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
    >
      <span data-slot="subagent-progress-bar" style={{ width: `${clamped}%` }} />
    </div>
  );
}

function SubagentToolbar({
  onCancel,
  onRetry,
  disabled,
  cancelLabel = "Cancel",
  retryLabel = "Retry",
}: {
  onCancel?: () => void;
  onRetry?: () => void;
  disabled?: boolean;
  cancelLabel?: string;
  retryLabel?: string;
}) {
  if (!onCancel && !onRetry) return null;
  return (
    <div data-slot="subagent-toolbar">
      {onRetry ? (
        <Button type="button" variant="ghost" size="sm" data-slot="subagent-action" onClick={onRetry} disabled={disabled}>
          {retryLabel}
        </Button>
      ) : null}
      {onCancel ? (
        <Button type="button" variant="ghost" size="sm" data-slot="subagent-action" onClick={onCancel} disabled={disabled}>
          {cancelLabel}
        </Button>
      ) : null}
    </div>
  );
}

function resolveBody({
  task,
  progress,
  children,
}: {
  task?: React.ReactNode;
  progress?: number;
  children?: React.ReactNode;
}) {
  const hasActions = React.Children.toArray(children).some(
    (child) => React.isValidElement(child) && child.type === SubagentActions,
  );
  if (task == null && progress == null && (children == null || children === false)) return null;

  return (
    <div data-slot="subagent-body">
      {progress != null ? <SubagentProgress value={progress} /> : null}
      {task != null ? <SubagentTask task={task} /> : null}
      {hasActions ? children : children != null ? <SubagentActions>{children}</SubagentActions> : null}
    </div>
  );
}

export const Subagent = React.forwardRef<HTMLDivElement, SubagentProps>(function Subagent(
  {
    id,
    name,
    task,
    status = "complete",
    duration,
    startedAt,
    completedAt,
    progress,
    streaming = false,
    open,
    defaultOpen = false,
    onOpenChange,
    collapsible = true,
    disabled = false,
    onCancel,
    onRetry,
    cancelLabel,
    retryLabel,
    size = "md",
    variant = "default",
    className,
    children,
    ...props
  },
  ref,
) {
  const traceStatus = mapSubagentStatus(status);
  const busy = streaming || status === "running";
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const durationLabel = useTraceDuration({ duration, startedAt, completedAt, running: busy });
  const body = resolveBody({ task, progress, children });
  const hasToolbar = Boolean(onCancel || onRetry);

  return (
    <div
      ref={ref}
      id={id}
      data-slot="subagent"
      data-status={status}
      data-streaming={busy ? "true" : "false"}
      className={cn(className)}
      {...props}
    >
      <AiTrace size={size} variant={variant}>
        <div data-slot="subagent-row">
          <AiTraceRow
            title={name}
            meta={
              durationLabel != null ? (
                <span data-slot="subagent-duration">{durationLabel}</span>
              ) : null
            }
            status={traceStatus}
            streaming={streaming}
            open={isOpen}
            onOpenChange={setOpen}
            collapsible={collapsible}
            disabled={disabled}
            actions={hasToolbar ? (
              <SubagentToolbar
                onCancel={onCancel}
                onRetry={onRetry}
                cancelLabel={cancelLabel}
                retryLabel={retryLabel}
                disabled={disabled}
              />
            ) : null}
          >
            {body}
          </AiTraceRow>
        </div>
      </AiTrace>
    </div>
  );
});

export const SubagentGroup = React.forwardRef<HTMLDivElement, SubagentGroupProps>(function SubagentGroup(
  { id, parallel, size: _size, variant: _variant, className, children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      id={id}
      data-slot="subagent-group"
      data-parallel={parallel ? "true" : "false"}
      className={cn(className)}
      {...props}
    >
      {children}
    </div>
  );
});

export function SubagentTask({
  task,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  task?: React.ReactNode;
}) {
  const content = children ?? task;
  if (content == null || content === false) return null;
  return (
    <div data-slot="subagent-task" className={cn(className)} {...props}>
      {content}
    </div>
  );
}

export function SubagentActions({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="subagent-actions" className={cn(className)} {...props}>
      {children}
    </div>
  );
}
