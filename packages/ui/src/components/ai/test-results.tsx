"use client";

import * as React from "react";
import { ChevronRight, Circle, CircleAlert, CircleCheck, CircleMinus, LoaderCircle } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { m, useReducedMotion } from "../../motion";

export type TestStatus = "pending" | "running" | "passed" | "failed" | "skipped";
export type TestVariant = "default" | "minimal" | "timeline" | "card";
export type TestSize = "sm" | "md" | "lg";

const move = { duration: 0.24, ease: [0.2, 0, 0, 1] } as const;

const STATUS_ICON = {
  pending: Circle,
  running: LoaderCircle,
  passed: CircleCheck,
  failed: CircleAlert,
  skipped: CircleMinus,
} as const;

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

function Chevron({ open }: { open: boolean }) {
  return (
    <span data-slot="test-chevron" data-state={open ? "open" : "closed"} aria-hidden>
      <ChevronRight />
    </span>
  );
}

function StatusIcon({ status }: { status: TestStatus }) {
  const Icon = STATUS_ICON[status];
  const reduceMotion = useReducedMotion();
  return (
    <span data-slot="test-icon" data-status={status} aria-hidden>
      <m.span
        key={status}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.12, ease: [0.2, 0, 0, 1] }}
        style={{ display: "inline-flex" }}
      >
        <Icon />
      </m.span>
    </span>
  );
}

function Panel({
  id,
  labelledBy,
  open,
  children,
}: {
  id: string;
  labelledBy: string;
  open: boolean;
  children?: React.ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <m.div
      id={id}
      role="region"
      aria-labelledby={labelledBy}
      data-slot="test-panel"
      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
      animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
      transition={reduceMotion ? { duration: 0 } : move}
      style={{ overflow: "hidden" }}
    >
      <div data-slot="test-nested" inert={open ? undefined : true}>
        {children}
      </div>
    </m.div>
  );
}

export function TestError({
  children,
  stack,
  className,
}: {
  children?: React.ReactNode;
  stack?: React.ReactNode;
  className?: string;
}) {
  return (
    <pre data-slot="test-code" className={cn("dsn-scroll", className)}>
      {children}
      {children != null && stack != null ? "\n\n" : null}
      {stack}
    </pre>
  );
}

function Node({
  status,
  title,
  meta,
  label,
  open,
  canToggle,
  onToggle,
  contentId,
  labelId,
  className,
  children,
}: {
  status: TestStatus;
  title: React.ReactNode;
  meta?: React.ReactNode;
  label?: React.ReactNode;
  open: boolean;
  canToggle: boolean;
  onToggle: () => void;
  contentId: string;
  labelId: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div data-slot="test-node" data-status={status} data-state={open ? "open" : "closed"} className={cn(className)}>
      <span data-slot="test-connector" aria-hidden />
      <div data-slot="test-header">
        <StatusIcon status={status} />
        {canToggle ? (
          <button type="button" data-slot="test-trigger" aria-expanded={open} aria-controls={contentId} onClick={onToggle}>
            <span data-slot="test-label" id={labelId}>
              <span data-slot="test-title">{title}</span>
              <Chevron open={open} />
            </span>
            {label ? <span data-slot="test-sr">{label}</span> : null}
          </button>
        ) : (
          <div data-slot="test-trigger" data-static="true">
            <span data-slot="test-label" id={labelId}>
              <span data-slot="test-title">{title}</span>
            </span>
            {label ? <span data-slot="test-sr">{label}</span> : null}
          </div>
        )}
        {meta != null && meta !== false ? <span data-slot="test-meta">{meta}</span> : null}
      </div>
      {canToggle ? (
        <Panel id={contentId} labelledBy={labelId} open={open}>
          <div data-slot="test-branch">{children}</div>
        </Panel>
      ) : null}
    </div>
  );
}

export type TestResultsProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode;
  summary?: React.ReactNode;
  status?: TestStatus;
  passed?: number;
  failed?: number;
  skipped?: number;
  duration?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  collapsible?: boolean;
  disabled?: boolean;
  size?: TestSize;
  variant?: TestVariant;
};

function countSummary(passed?: number, failed?: number, skipped?: number) {
  const parts = [
    passed != null ? `${passed} passed` : null,
    failed != null ? `${failed} failed` : null,
    skipped != null ? `${skipped} skipped` : null,
  ].filter(Boolean);
  return parts.length ? parts.join(", ") : null;
}

export const TestResults = React.forwardRef<HTMLDivElement, TestResultsProps>(function TestResults(
  {
    title,
    summary,
    status,
    passed,
    failed,
    skipped,
    duration,
    open,
    defaultOpen = true,
    onOpenChange,
    collapsible = true,
    disabled = false,
    size = "md",
    variant = "default",
    className,
    children,
    ...props
  },
  ref,
) {
  const reactId = React.useId();
  const heading = title ?? summary ?? countSummary(passed, failed, skipped) ?? "Tests";
  const detail = title != null ? (summary ?? countSummary(passed, failed, skipped)) : null;
  const resolved = status ?? (failed ? "failed" : "passed");
  const hasBody = children != null && children !== false;
  const canToggle = collapsible && hasBody && !disabled;
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);

  return (
    <div
      ref={ref}
      data-slot="test-results"
      data-status={resolved}
      data-size={size}
      data-variant={variant}
      data-state={canToggle ? (isOpen ? "open" : "closed") : "open"}
      className={cn(className)}
      {...props}
    >
      <Node
        status={resolved}
        title={heading}
        meta={
          detail || duration != null ? (
            <>
              {detail}
              {duration != null ? <span data-slot="test-duration">{duration}</span> : null}
            </>
          ) : undefined
        }
        open={canToggle ? isOpen : true}
        canToggle={canToggle}
        onToggle={() => setOpen(!isOpen)}
        contentId={`${reactId}-content`}
        labelId={`${reactId}-label`}
      >
        {children}
      </Node>
    </div>
  );
});

export type TestGroupProps = {
  name: React.ReactNode;
  status?: TestStatus;
  duration?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  collapsible?: boolean;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
};

export function TestGroup({
  name,
  status = "passed",
  duration,
  open,
  defaultOpen = true,
  onOpenChange,
  collapsible = true,
  disabled = false,
  className,
  children,
}: TestGroupProps) {
  const reactId = React.useId();
  const hasBody = children != null && children !== false;
  const canToggle = collapsible && hasBody && !disabled;
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  return (
    <Node
      status={status}
      title={name}
      meta={duration}
      open={canToggle ? isOpen : true}
      canToggle={canToggle}
      onToggle={() => setOpen(!isOpen)}
      contentId={`${reactId}-content`}
      labelId={`${reactId}-label`}
      className={className}
    >
      {children}
    </Node>
  );
}

export type TestResultProps = {
  name: React.ReactNode;
  status?: TestStatus;
  label?: React.ReactNode;
  duration?: React.ReactNode;
  error?: React.ReactNode;
  stack?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  collapsible?: boolean;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
};

export function TestResult({
  name,
  status = "passed",
  label,
  duration,
  error,
  stack,
  open,
  defaultOpen,
  onOpenChange,
  collapsible = true,
  disabled = false,
  className,
  children,
}: TestResultProps) {
  const reactId = React.useId();
  const hasBody = error != null || stack != null || (children != null && children !== false);
  const canToggle = collapsible && hasBody && !disabled;
  const [isOpen, setOpen] = useControllable(open, defaultOpen ?? status === "failed", onOpenChange);
  const previous = React.useRef(status);

  React.useEffect(() => {
    if (previous.current === status) return;
    const prior = previous.current;
    previous.current = status;
    if (status === "failed" && prior !== "failed") setOpen(true);
  }, [setOpen, status]);
  return (
    <Node
      status={status}
      title={name}
      meta={duration}
      label={label}
      open={canToggle ? isOpen : false}
      canToggle={canToggle}
      onToggle={() => setOpen(!isOpen)}
      contentId={`${reactId}-content`}
      labelId={`${reactId}-label`}
      className={className}
    >
      {error != null || stack != null ? <TestError stack={stack}>{error}</TestError> : null}
      {children}
    </Node>
  );
}
