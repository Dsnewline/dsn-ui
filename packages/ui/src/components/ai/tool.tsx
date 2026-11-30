"use client";

import * as React from "react";
import {
  Boxes,
  ChevronRight,
  Circle,
  CircleAlert,
  CircleX,
  Command,
  File,
  Globe,
  ImageIcon,
  LoaderCircle,
  Monitor,
  RefreshCw,
  Rows3,
  Search,
  Settings,
  Shield,
  Terminal,
} from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { m, useReducedMotion } from "../../motion";
import { dsnTransition } from "../../motion/presets";
import { Button } from "../button";

export type ToolCallStatus =
  | "pending"
  | "running"
  | "streaming"
  | "success"
  | "complete"
  | "error"
  | "cancelled"
  | "retrying"
  | "approval-required"
  | "approved"
  | "rejected";

export type ToolType =
  | "terminal"
  | "web-search"
  | "file"
  | "api"
  | "database"
  | "code"
  | "image"
  | "mcp"
  | "browser"
  | "custom";

export type ToolVariant = "default" | "minimal" | "timeline" | "card";
export type ToolSize = "sm" | "md" | "lg";

const TYPE_ICON = {
  terminal: Terminal,
  "web-search": Search,
  file: File,
  api: Globe,
  database: Rows3,
  code: Command,
  image: ImageIcon,
  mcp: Boxes,
  browser: Monitor,
  custom: Settings,
} as const;

const toolMove = { duration: 0.24, ease: [0.2, 0, 0, 1] } as const;

export type AiSdkToolPart = {
  type?: string;
  toolCallId?: string;
  toolName?: string;
  state?: string;
  input?: unknown;
  output?: unknown;
  errorText?: string;
  approval?: { approved?: boolean };
};

export function toolStateFromAiSdk(state?: string, approved?: boolean): ToolCallStatus {
  switch (state) {
    case "input-streaming":
      return "streaming";
    case "input-available":
      return "running";
    case "output-available":
      return "success";
    case "output-error":
      return "error";
    case "approval-requested":
      return "approval-required";
    case "approval-responded":
      return approved === false ? "rejected" : "approved";
    case "output-denied":
      return "rejected";
    default:
      return "pending";
  }
}

export function toolPropsFromAiSdk(part: AiSdkToolPart) {
  const name = part.toolName ?? part.type?.replace(/^tool-/, "") ?? "tool";
  return {
    id: part.toolCallId,
    name,
    status: toolStateFromAiSdk(part.state, part.approval?.approved),
    input: part.input,
    output: part.output,
    error: part.errorText,
  };
}

function normalizeStatus(status: ToolCallStatus): Exclude<ToolCallStatus, "complete"> {
  return status === "complete" ? "success" : status;
}

function isErrorStatus(status: ToolCallStatus) {
  return normalizeStatus(status) === "error";
}

function isSuccessStatus(status: ToolCallStatus) {
  const next = normalizeStatus(status);
  return next === "success" || next === "approved";
}

function formatValue(value: unknown): React.ReactNode {
  if (value == null || value === false) return null;
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (React.isValidElement(value)) return value;
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}

function formatClock(duration: React.ReactNode, startedAt?: number | Date, completedAt?: number | Date) {
  if (duration != null && duration !== false) return duration;
  if (startedAt == null || completedAt == null) return null;
  const start = startedAt instanceof Date ? startedAt.getTime() : startedAt;
  const end = completedAt instanceof Date ? completedAt.getTime() : completedAt;
  const ms = Math.max(0, end - start);
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
}

const STATUS_LABEL: Record<Exclude<ToolCallStatus, "complete">, string> = {
  pending: "Pending",
  running: "Running",
  streaming: "Streaming",
  success: "Done",
  error: "Error",
  cancelled: "Cancelled",
  retrying: "Retrying",
  "approval-required": "Approval",
  approved: "Approved",
  rejected: "Rejected",
};

type ToolContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  disabled: boolean;
  collapsible: boolean;
  status: Exclude<ToolCallStatus, "complete">;
  type: ToolType;
  contentId: string;
  labelId: string;
  durationLabel: React.ReactNode;
};

const ToolContext = React.createContext<ToolContextValue | null>(null);
const ToolStoreContext = React.createContext<Map<string, boolean> | null>(null);

function useTool() {
  const value = React.useContext(ToolContext);
  if (!value) throw new Error("Tool parts must be rendered inside Tool.");
  return value;
}

export type ToolProps = Omit<React.ComponentProps<"div">, "title"> & {
  id?: string;
  name?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  type?: ToolType;
  status?: ToolCallStatus;
  input?: unknown;
  output?: unknown;
  error?: React.ReactNode;
  icon?: React.ReactNode;
  size?: ToolSize;
  variant?: ToolVariant;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  collapsible?: boolean;
  disabled?: boolean;
  streaming?: boolean;
  duration?: React.ReactNode;
  startedAt?: number | Date;
  completedAt?: number | Date;
  showInput?: boolean;
  showOutput?: boolean;
  showStatus?: boolean;
  showDuration?: boolean;
  autoExpandOnError?: boolean;
  autoCollapseOnComplete?: boolean;
  copyable?: boolean;
  retryable?: boolean;
  cancellable?: boolean;
  onRetry?: () => void;
  onCancel?: () => void;
  onApprove?: () => void;
  onReject?: () => void;
  renderInput?: (input: unknown) => React.ReactNode;
  renderOutput?: (output: unknown) => React.ReactNode;
  renderError?: (error: React.ReactNode) => React.ReactNode;
  approveLabel?: string;
  rejectLabel?: string;
  copyLabel?: string;
  retryLabel?: string;
  cancelLabel?: string;
};

export const Tool = React.forwardRef<HTMLDivElement, ToolProps>(function Tool(
  {
    id,
    name,
    title,
    description,
    type = "custom",
    status = "success",
    input,
    output,
    error,
    icon,
    size = "md",
    variant = "default",
    open,
    defaultOpen = false,
    onOpenChange,
    collapsible = true,
    disabled = false,
    streaming = false,
    duration,
    startedAt,
    completedAt,
    showInput = true,
    showOutput = true,
    showStatus = true,
    showDuration = true,
    autoExpandOnError = true,
    autoCollapseOnComplete = false,
    copyable = false,
    retryable = false,
    cancellable = false,
    onRetry,
    onCancel,
    onApprove,
    onReject,
    renderInput,
    renderOutput,
    renderError,
    approveLabel = "Approve",
    rejectLabel = "Reject",
    copyLabel = "Copy",
    retryLabel = "Retry",
    cancelLabel = "Cancel",
    className,
    children,
    ...props
  },
  ref,
) {
  const store = React.useContext(ToolStoreContext);
  const reactId = React.useId();
  const contentId = `${reactId}-content`;
  const labelId = `${reactId}-label`;
  const resolved = normalizeStatus(status);
  const durationLabel = formatClock(duration, startedAt, completedAt);
  const heading = title ?? name;
  const visibleInput = showInput && input != null;
  const visibleOutput = showOutput && output != null;
  const needsApproval = resolved === "approval-required" || resolved === "approved" || resolved === "rejected";
  const hasBody = Boolean(visibleInput || visibleOutput || error != null || needsApproval || children);
  const canToggle = collapsible && hasBody && !disabled;
  const [inner, setInner] = React.useState(() => {
    const stored = id ? store?.get(id) : undefined;
    return stored ?? (defaultOpen || (autoExpandOnError && isErrorStatus(status)));
  });
  const isOpen = canToggle ? (open ?? inner) : hasBody;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (id) store?.set(id, next);
      onOpenChange?.(next);
      if (open === undefined) setInner(next);
    },
    [id, onOpenChange, open, store],
  );
  const previous = React.useRef(status);

  React.useEffect(() => {
    if (id) store?.set(id, isOpen);
  }, [id, isOpen, store]);

  React.useEffect(() => {
    if (previous.current === status) return;
    const prior = previous.current;
    previous.current = status;
    if (autoExpandOnError && isErrorStatus(status) && !isErrorStatus(prior)) setOpen(true);
    if (autoCollapseOnComplete && isSuccessStatus(status) && !isSuccessStatus(prior)) setOpen(false);
  }, [autoCollapseOnComplete, autoExpandOnError, setOpen, status]);

  const context = React.useMemo<ToolContextValue>(
    () => ({
      open: isOpen,
      setOpen,
      disabled,
      collapsible: canToggle,
      status: resolved,
      type,
      contentId,
      labelId,
      durationLabel,
    }),
    [canToggle, contentId, disabled, durationLabel, isOpen, labelId, resolved, setOpen, type],
  );

  const busy = streaming || resolved === "running" || resolved === "streaming" || resolved === "retrying";
  const command = type === "terminal" && typeof input === "string";

  return (
    <ToolContext.Provider value={context}>
      <div
        ref={ref}
        data-slot="tool"
        data-type={type}
        data-status={resolved}
        data-variant={variant}
        data-size={size}
        data-state={isOpen ? "open" : "closed"}
        data-streaming={busy ? "true" : "false"}
        aria-busy={busy || undefined}
        id={id}
        className={cn(className)}
        {...props}
      >
        <span data-slot="tool-connector" aria-hidden />
        {heading != null ? (
          <div data-slot="tool-header">
            <ToolIcon status={resolved} type={type}>
              {icon}
            </ToolIcon>
            <div data-slot="tool-main">
              {canToggle ? (
                <button
                  type="button"
                  data-slot="tool-trigger"
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  disabled={disabled}
                  onClick={() => setOpen(!isOpen)}
                >
                  <span data-slot="tool-label" id={labelId}>
                    <ToolTitle>{heading}</ToolTitle>
                    <Chevron open={isOpen} />
                  </span>
                  {description ? <span data-slot="tool-description">{description}</span> : null}
                </button>
              ) : (
                <div data-slot="tool-trigger" data-static="true">
                  <span data-slot="tool-label" id={labelId}>
                    <ToolTitle>{heading}</ToolTitle>
                  </span>
                  {description ? <span data-slot="tool-description">{description}</span> : null}
                </div>
              )}
              {showStatus ? <ToolStatus /> : null}
              {showDuration && durationLabel != null ? <ToolDuration /> : null}
              <ToolActions
                copyable={copyable}
                retryable={retryable || Boolean(onRetry)}
                cancellable={cancellable || Boolean(onCancel)}
                copyLabel={copyLabel}
                retryLabel={retryLabel}
                cancelLabel={cancelLabel}
                onCopy={() => {
                  const text =
                    typeof output === "string"
                      ? output
                      : typeof input === "string"
                        ? input
                        : JSON.stringify(output ?? input ?? "");
                  void navigator.clipboard?.writeText(text);
                }}
                onRetry={onRetry}
                onCancel={onCancel}
              />
            </div>
          </div>
        ) : null}
        {heading != null ? (
          <ToolContent>
            {command ? (
              <ToolCommand input={String(input)} output={typeof output === "string" ? output : undefined} error={typeof error === "string" ? error : undefined} />
            ) : (
              <>
                {visibleInput ? (renderInput ? renderInput(input) : <ToolInput>{formatValue(input)}</ToolInput>) : null}
                {visibleOutput ? (renderOutput ? renderOutput(output) : <ToolOutput>{formatValue(output)}</ToolOutput>) : null}
                {error != null ? (renderError ? renderError(error) : <ToolError>{error}</ToolError>) : null}
              </>
            )}
            {needsApproval ? (
              <ToolApproval
                approveLabel={approveLabel}
                rejectLabel={rejectLabel}
                onApprove={onApprove}
                onReject={onReject}
              />
            ) : null}
            {children}
          </ToolContent>
        ) : (
          children
        )}
      </div>
    </ToolContext.Provider>
  );
});

function Chevron({ open }: { open: boolean }) {
  return (
    <span data-slot="tool-chevron" data-state={open ? "open" : "closed"} aria-hidden>
      <ChevronRight />
    </span>
  );
}

export function ToolGroup({
  parallel = false,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { parallel?: boolean }) {
  const [store] = React.useState(() => new Map<string, boolean>());
  return (
    <ToolStoreContext.Provider value={store}>
      <div data-slot="tool-group" data-layout={parallel ? "parallel" : "sequence"} className={cn(className)} {...props}>
        {children}
      </div>
    </ToolStoreContext.Provider>
  );
}

export function ToolHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="tool-header" className={cn(className)} {...props} />;
}

export function ToolIcon({
  status,
  type,
  children,
  className,
}: {
  status?: ToolCallStatus;
  type?: ToolType;
  children?: React.ReactNode;
  className?: string;
}) {
  const tool = React.useContext(ToolContext);
  const reduceMotion = useReducedMotion();
  const resolved = normalizeStatus(status ?? tool?.status ?? "success");
  const kind = type ?? tool?.type ?? "custom";
  const TypeIcon = TYPE_ICON[kind];
  const busy = resolved === "running" || resolved === "streaming" || resolved === "retrying";
  const StatusIcon = busy
    ? resolved === "retrying"
      ? RefreshCw
      : LoaderCircle
    : resolved === "error"
      ? CircleAlert
      : resolved === "cancelled" || resolved === "rejected"
        ? CircleX
        : resolved === "pending"
          ? Circle
          : TypeIcon;
  const glyph = children ?? <StatusIcon />;
  return (
    <span data-slot="tool-icon" data-status={resolved} className={cn(className)} aria-hidden>
      <m.span
        key={resolved}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={reduceMotion ? { duration: 0 } : dsnTransition.fast}
        style={{ display: "inline-flex" }}
      >
        {glyph}
      </m.span>
    </span>
  );
}

export function ToolTitle({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="tool-title" className={cn(className)} {...props} />;
}

export function ToolStatus({ status, children, className }: { status?: ToolCallStatus; children?: React.ReactNode; className?: string }) {
  const tool = React.useContext(ToolContext);
  const resolved = normalizeStatus(status ?? tool?.status ?? "success");
  return (
    <span data-slot="tool-status" data-status={resolved} className={cn(className)}>
      {children ?? STATUS_LABEL[resolved]}
    </span>
  );
}

export function ToolTrigger({ className, children, ...props }: React.ComponentProps<"button">) {
  const tool = useTool();
  if (!tool.collapsible) {
    return (
      <div data-slot="tool-trigger" data-static="true" className={cn(className)}>
        {children}
      </div>
    );
  }
  return (
    <button
      type="button"
      data-slot="tool-trigger"
      aria-expanded={tool.open}
      aria-controls={tool.contentId}
      disabled={tool.disabled || props.disabled}
      className={cn(className)}
      onClick={(event) => {
        props.onClick?.(event);
        if (!event.defaultPrevented) tool.setOpen(!tool.open);
      }}
    >
      {children}
      <Chevron open={tool.open} />
    </button>
  );
}

export function ToolContent({ className, children }: { className?: string; children?: React.ReactNode }) {
  const tool = useTool();
  const reduceMotion = useReducedMotion();
  return (
    <m.div
      id={tool.contentId}
      role="region"
      aria-labelledby={tool.labelId}
      data-slot="tool-panel"
      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
      animate={{ height: tool.open ? "auto" : 0, opacity: tool.open ? 1 : 0 }}
      transition={reduceMotion ? { duration: 0 } : toolMove}
      style={{ overflow: "hidden" }}
      className={cn(className)}
    >
      <m.div
        data-slot="tool-nested"
        inert={tool.open ? undefined : true}
        initial={false}
        animate={{ opacity: tool.open ? 1 : 0, y: tool.open ? 0 : -4 }}
        transition={reduceMotion ? { duration: 0 } : toolMove}
      >
        {children}
      </m.div>
    </m.div>
  );
}

export function ToolInput({ children, className, label }: { children?: React.ReactNode; className?: string; label?: React.ReactNode }) {
  return (
    <div data-slot="tool-block">
      {label ? <p data-slot="tool-caption">{label}</p> : null}
      <pre data-slot="tool-input" className={cn("dsn-scroll", className)}>
        {children}
      </pre>
    </div>
  );
}

export function ToolOutput({ children, className, label }: { children?: React.ReactNode; className?: string; label?: React.ReactNode }) {
  const code = typeof children === "string" || typeof children === "number";
  return (
    <div data-slot="tool-block">
      {label ? <p data-slot="tool-caption">{label}</p> : null}
      {code ? (
        <pre data-slot="tool-code" className={cn("dsn-scroll", className)}>
          {children}
        </pre>
      ) : (
        <div data-slot="tool-output" className={cn(className)}>
          {children}
        </div>
      )}
    </div>
  );
}

export function ToolError({ children, className }: { children?: React.ReactNode; className?: string }) {
  return (
    <pre data-slot="tool-error" className={cn("dsn-scroll", className)}>
      {children}
    </pre>
  );
}

function ToolCommand({ input, output, error }: { input: string; output?: string; error?: string }) {
  return (
    <pre data-slot="tool-code" className="dsn-scroll">
      <span data-slot="tool-command">$ {input}</span>
      {output ? `\n${output}` : null}
      {error ? <span data-slot="tool-error-line">{`\n${error}`}</span> : null}
    </pre>
  );
}

export function ToolDuration({ children, className }: { children?: React.ReactNode; className?: string }) {
  const tool = React.useContext(ToolContext);
  return (
    <span data-slot="tool-duration" className={cn(className)}>
      {children ?? tool?.durationLabel}
    </span>
  );
}

export function ToolActions({
  copyable,
  retryable,
  cancellable,
  copyLabel = "Copy",
  retryLabel = "Retry",
  cancelLabel = "Cancel",
  onCopy,
  onRetry,
  onCancel,
  children,
  className,
}: {
  copyable?: boolean;
  retryable?: boolean;
  cancellable?: boolean;
  copyLabel?: string;
  retryLabel?: string;
  cancelLabel?: string;
  onCopy?: () => void;
  onRetry?: () => void;
  onCancel?: () => void;
  children?: React.ReactNode;
  className?: string;
}) {
  if (!copyable && !retryable && !cancellable && children == null) return null;
  return (
    <div data-slot="tool-actions" className={cn(className)}>
      {copyable ? (
        <Button type="button" variant="ghost" size="sm" data-slot="tool-action" onClick={onCopy}>
          {copyLabel}
        </Button>
      ) : null}
      {retryable ? (
        <Button type="button" variant="ghost" size="sm" data-slot="tool-action" onClick={onRetry}>
          {retryLabel}
        </Button>
      ) : null}
      {cancellable ? (
        <Button type="button" variant="ghost" size="sm" data-slot="tool-action" onClick={onCancel}>
          {cancelLabel}
        </Button>
      ) : null}
      {children}
    </div>
  );
}

export function ToolApproval({
  approveLabel = "Approve",
  rejectLabel = "Reject",
  onApprove,
  onReject,
  className,
}: {
  approveLabel?: string;
  rejectLabel?: string;
  onApprove?: () => void;
  onReject?: () => void;
  className?: string;
}) {
  const tool = React.useContext(ToolContext);
  const status = tool?.status;
  if (status === "approved" || status === "rejected") {
    return (
      <p data-slot="tool-approval-result" className={cn(className)}>
        {STATUS_LABEL[status]}
      </p>
    );
  }
  return (
    <div data-slot="tool-approval" className={cn(className)}>
      <Shield aria-hidden />
      <Button type="button" variant="outline" size="sm" onClick={onReject}>
        {rejectLabel}
      </Button>
      <Button type="button" size="sm" onClick={onApprove}>
        {approveLabel}
      </Button>
    </div>
  );
}
