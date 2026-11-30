"use client";

import * as React from "react";
import {
  ChevronRight,
  Circle,
  CircleAlert,
  CircleCheck,
  CircleMinus,
  CircleX,
  LoaderCircle,
  RefreshCw,
  TriangleAlert,
} from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { m, useReducedMotion } from "../../motion";
import { dsnTransition } from "../../motion/presets";

export type ChainOfThoughtStatus =
  | "pending"
  | "running"
  | "complete"
  | "error"
  | "warning"
  | "skipped"
  | "cancelled"
  | "retrying";

export type ChainOfThoughtVariant = "default" | "minimal" | "timeline" | "detailed" | "card";
export type ChainOfThoughtSize = "sm" | "md" | "lg";
export type ChainOfThoughtStatusVariant = "neutral" | "colored";

export type ChainOfThoughtHandle = {
  expandAll: () => void;
  collapseAll: () => void;
};

type CotContextValue = {
  variant: ChainOfThoughtVariant;
  size: ChainOfThoughtSize;
  statusVariant: ChainOfThoughtStatusVariant;
  shimmer: boolean;
  autoOpenActive: boolean;
  autoCollapseOnComplete: boolean;
  disabled: boolean;
  collapsible: boolean;
  open: boolean;
  setOpen: (open: boolean) => void;
  contentId: string;
  command: { type: "expand" | "collapse"; nonce: number } | null;
};

const CotContext = React.createContext<CotContextValue | null>(null);

function useCot() {
  const context = React.useContext(CotContext);
  if (!context) {
    throw new Error("Chain of Thought parts must be rendered inside ChainOfThought.");
  }
  return context;
}

type StepContextValue = {
  id: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  collapsible: boolean;
  disabled: boolean;
  hasContent: boolean;
  setHasContent: (value: boolean) => void;
  status?: ChainOfThoughtStatus;
  contentId: string;
  labelId: string;
};

const StepContext = React.createContext<StepContextValue | null>(null);

function useStep() {
  const context = React.useContext(StepContext);
  if (!context) {
    throw new Error("Chain of Thought step parts must be rendered inside ChainOfThoughtStep.");
  }
  return context;
}

const STATUS_ICON = {
  pending: Circle,
  running: LoaderCircle,
  complete: CircleCheck,
  error: CircleAlert,
  warning: TriangleAlert,
  skipped: CircleMinus,
  cancelled: CircleX,
  retrying: RefreshCw,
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

function moveFocus(current: HTMLElement, key: string) {
  if (key !== "ArrowDown" && key !== "ArrowUp" && key !== "Home" && key !== "End") return;
  const root = current.closest("[data-slot='cot']");
  if (!root) return;
  const triggers = [...root.querySelectorAll<HTMLElement>("[data-slot='cot-header-trigger'], [data-slot='cot-step-trigger']")].filter(
    (node) => !node.hasAttribute("disabled"),
  );
  const index = triggers.indexOf(current);
  if (index < 0) return;
  const next =
    key === "Home" ? triggers[0] : key === "End" ? triggers[triggers.length - 1] : triggers[index + (key === "ArrowDown" ? 1 : -1)];
  if (!next) return;
  next.focus();
}

const cotMove = { duration: 0.24, ease: [0.2, 0, 0, 1] } as const;

export function ChainOfThoughtStatusIcon({
  status = "complete",
}: {
  status?: ChainOfThoughtStatus;
}) {
  const reduceMotion = useReducedMotion();
  const Icon = STATUS_ICON[status];
  return (
    <span data-slot="cot-icon" data-status={status} aria-hidden>
      <m.span
        key={status}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.65 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={reduceMotion ? { duration: 0 } : dsnTransition.fast}
        style={{ display: "inline-flex" }}
      >
        <Icon />
      </m.span>
    </span>
  );
}

export const ChainOfThought = React.forwardRef<HTMLDivElement, ChainOfThoughtProps>(function ChainOfThought(
  {
    title,
    status = "complete",
    defaultOpen = false,
    open,
    onOpenChange,
    collapsible = true,
    disabled = false,
    variant = "default",
    size = "md",
    statusVariant = "neutral",
    shimmer = false,
    autoOpenActive = false,
    autoCollapseOnComplete = false,
    expandAll,
    collapseAll,
    className,
    children,
    ...props
  },
  ref,
) {
  const reduceMotion = useReducedMotion();
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const contentId = React.useId();
  const commandNonce = React.useRef(0);
  const [command, setCommand] = React.useState<CotContextValue["command"]>(null);
  const expanded = collapsible ? isOpen : true;

  const queue = React.useCallback((type: "expand" | "collapse") => {
    commandNonce.current += 1;
    setCommand({ type, nonce: commandNonce.current });
  }, []);

  React.useEffect(() => {
    if (expandAll) queue("expand");
  }, [expandAll, queue]);

  React.useEffect(() => {
    if (collapseAll) queue("collapse");
  }, [collapseAll, queue]);

  const context = React.useMemo<CotContextValue>(
    () => ({
      variant,
      size,
      statusVariant,
      shimmer,
      autoOpenActive,
      autoCollapseOnComplete,
      disabled,
      collapsible,
      open: expanded,
      setOpen,
      contentId,
      command,
    }),
    [
      autoCollapseOnComplete,
      autoOpenActive,
      collapsible,
      command,
      contentId,
      disabled,
      expanded,
      setOpen,
      shimmer,
      size,
      statusVariant,
      variant,
    ],
  );

  return (
    <CotContext.Provider value={context}>
      <div
        ref={ref as React.Ref<HTMLDivElement>}
        data-slot="cot"
        data-variant={variant}
        data-size={size}
        data-status-variant={statusVariant}
        data-state={expanded ? "open" : "closed"}
        data-reduce-motion={reduceMotion ? "true" : "false"}
        className={cn(className)}
        {...props}
      >
        {title != null ? (
          <>
            <ChainOfThoughtHeader status={status}>{title}</ChainOfThoughtHeader>
            <ChainOfThoughtContent>{children}</ChainOfThoughtContent>
          </>
        ) : (
          children
        )}
      </div>
    </CotContext.Provider>
  );
});

export type ChainOfThoughtProps = React.ComponentProps<"div"> & {
  title?: React.ReactNode;
  status?: ChainOfThoughtStatus;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  collapsible?: boolean;
  disabled?: boolean;
  variant?: ChainOfThoughtVariant;
  size?: ChainOfThoughtSize;
  statusVariant?: ChainOfThoughtStatusVariant;
  shimmer?: boolean;
  autoOpenActive?: boolean;
  autoCollapseOnComplete?: boolean;
  expandAll?: boolean;
  collapseAll?: boolean;
};

type HeaderProps = {
  status?: ChainOfThoughtStatus;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

export function ChainOfThoughtHeader({ status = "complete", icon, children, className }: HeaderProps) {
  const cot = useCot();
  const canToggle = cot.collapsible && !cot.disabled;

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    moveFocus(event.currentTarget, event.key);
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Home" || event.key === "End") {
      if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Home" || event.key === "End") {
        event.preventDefault();
      }
    }
  };

  return (
    <div data-slot="cot-header" className={cn(className)}>
      {canToggle ? (
        <button
          type="button"
          data-slot="cot-header-trigger"
          aria-expanded={cot.open}
          aria-controls={cot.contentId}
          disabled={cot.disabled}
          onClick={() => cot.setOpen(!cot.open)}
          onKeyDown={onKeyDown}
        >
          {icon ?? <ChainOfThoughtStatusIcon status={status} />}
          <span data-slot="cot-header-title">{children}</span>
          <Chevron open={cot.open} />
        </button>
      ) : (
        <div data-slot="cot-header-trigger" data-static="true">
          {icon ?? <ChainOfThoughtStatusIcon status={status} />}
          <span data-slot="cot-header-title">{children}</span>
        </div>
      )}
    </div>
  );
}

export function ChainOfThoughtContent({ children, className }: { children?: React.ReactNode; className?: string }) {
  const cot = useCot();
  const reduceMotion = useReducedMotion();

  return (
    <m.div
      id={cot.contentId}
      data-slot="cot-panel"
      aria-hidden={!cot.open}
      initial={false}
      animate={{ height: cot.open ? "auto" : 0, opacity: cot.open ? 1 : 0 }}
      transition={reduceMotion ? { duration: 0 } : cotMove}
      style={{ overflow: "hidden" }}
      className={cn(className)}
    >
      <div data-slot="cot-steps" inert={cot.open ? undefined : true}>
        {children}
      </div>
    </m.div>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <span data-slot="cot-chevron" data-state={open ? "open" : "closed"} aria-hidden>
      <ChevronRight />
    </span>
  );
}

export type ChainOfThoughtStepProps = {
  id?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  status?: ChainOfThoughtStatus;
  duration?: React.ReactNode;
  badge?: React.ReactNode;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  collapsible?: boolean;
  disabled?: boolean;
  onRetry?: () => void;
  onCancel?: () => void;
  retryLabel?: string;
  cancelLabel?: string;
  className?: string;
  children?: React.ReactNode;
};

export function ChainOfThoughtStep({
  id,
  title,
  description,
  status = "complete",
  duration,
  badge,
  icon,
  defaultOpen = false,
  open,
  onOpenChange,
  collapsible = true,
  disabled,
  onRetry,
  onCancel,
  retryLabel = "Retry",
  cancelLabel = "Cancel",
  className,
  children,
}: ChainOfThoughtStepProps) {
  const cot = useCot();
  const reactId = React.useId();
  const stepId = id ?? reactId;
  const contentId = `${reactId}-content`;
  const labelId = `${reactId}-label`;
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const [hasContent, setHasContent] = React.useState(title != null && children != null && children !== false);
  const previousStatus = React.useRef(status);
  const seenCommand = React.useRef(0);
  const stepDisabled = disabled ?? cot.disabled;
  const canToggle = collapsible && hasContent && !stepDisabled;

  React.useEffect(() => {
    const next = cot.command;
    if (!next || next.nonce === seenCommand.current) return;
    seenCommand.current = next.nonce;
    setOpen(next.type === "expand");
  }, [cot.command, setOpen]);

  React.useEffect(() => {
    const previous = previousStatus.current;
    if (previous !== status) {
      if (cot.autoOpenActive && status === "running") setOpen(true);
      if (cot.autoCollapseOnComplete && previous !== "complete" && status === "complete") setOpen(false);
    }
    previousStatus.current = status;
  }, [cot.autoCollapseOnComplete, cot.autoOpenActive, setOpen, status]);

  const reduceMotion = useReducedMotion();

  const stepContext = React.useMemo<StepContextValue>(
    () => ({
      id: stepId,
      open: canToggle ? isOpen : hasContent,
      setOpen,
      collapsible: canToggle,
      disabled: stepDisabled,
      hasContent,
      setHasContent,
      status,
      contentId,
      labelId,
    }),
    [canToggle, contentId, hasContent, isOpen, labelId, setOpen, status, stepDisabled, stepId],
  );

  return (
    <StepContext.Provider value={stepContext}>
      <m.div
        data-slot="cot-step"
        data-status={status}
        data-state={stepContext.open ? "open" : "closed"}
        data-shimmer={cot.shimmer && status === "running" ? "true" : "false"}
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : cotMove}
        className={cn(className)}
      >
        <span data-slot="cot-connector" aria-hidden />
        {title != null ? (
          <ChainOfThoughtStepHeader
            status={status}
            icon={icon}
            description={description}
            duration={duration}
            badge={badge}
            onRetry={onRetry}
            onCancel={onCancel}
            retryLabel={retryLabel}
            cancelLabel={cancelLabel}
          >
            {title}
          </ChainOfThoughtStepHeader>
        ) : null}
        {title != null && children != null && children !== false ? (
          <ChainOfThoughtStepContent>{children}</ChainOfThoughtStepContent>
        ) : title == null ? (
          children
        ) : null}
      </m.div>
    </StepContext.Provider>
  );
}

export function ChainOfThoughtStepHeader({
  status,
  icon,
  description,
  duration,
  badge,
  onRetry,
  onCancel,
  retryLabel = "Retry",
  cancelLabel = "Cancel",
  children,
  className,
}: {
  status?: ChainOfThoughtStatus;
  icon?: React.ReactNode;
  description?: React.ReactNode;
  duration?: React.ReactNode;
  badge?: React.ReactNode;
  onRetry?: () => void;
  onCancel?: () => void;
  retryLabel?: string;
  cancelLabel?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  const step = useStep();
  const resolvedStatus = status ?? step.status;

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Home" || event.key === "End") {
      event.preventDefault();
      moveFocus(event.currentTarget, event.key);
    }
  };

  return (
    <div data-slot="cot-step-header" className={cn(className)}>
      {step.collapsible ? (
        <button
          type="button"
          id={step.labelId}
          data-slot="cot-step-trigger"
          aria-expanded={step.open}
          aria-controls={step.contentId}
          disabled={step.disabled}
          onClick={() => step.setOpen(!step.open)}
          onKeyDown={onKeyDown}
        >
          <StepLabel icon={icon} status={resolvedStatus} description={description} duration={duration} badge={badge}>
            {children}
          </StepLabel>
          <Chevron open={step.open} />
        </button>
      ) : (
        <div id={step.labelId} data-slot="cot-step-trigger" data-static="true">
          <StepLabel icon={icon} status={resolvedStatus} description={description} duration={duration} badge={badge}>
            {children}
          </StepLabel>
        </div>
      )}
      {onCancel ? (
        <button type="button" data-slot="cot-action" onClick={onCancel}>
          {cancelLabel}
        </button>
      ) : null}
      {onRetry ? (
        <button type="button" data-slot="cot-action" onClick={onRetry}>
          {retryLabel}
        </button>
      ) : null}
    </div>
  );
}

function StepLabel({
  icon,
  status,
  description,
  duration,
  badge,
  children,
}: {
  icon?: React.ReactNode;
  status?: ChainOfThoughtStatus;
  description?: React.ReactNode;
  duration?: React.ReactNode;
  badge?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <>
      {icon ?? <ChainOfThoughtStatusIcon status={status} />}
      <span data-slot="cot-step-label">
        <span data-slot="cot-step-title">{children}</span>
        {description ? <ChainOfThoughtStepDescription>{description}</ChainOfThoughtStepDescription> : null}
      </span>
      {badge ? <ChainOfThoughtStepBadge>{badge}</ChainOfThoughtStepBadge> : null}
      {duration != null && duration !== "" ? <span data-slot="cot-duration">{duration}</span> : null}
    </>
  );
}

export function ChainOfThoughtStepContent({ children, className }: { children?: React.ReactNode; className?: string }) {
  const step = useStep();
  const reduceMotion = useReducedMotion();

  const setHasContent = step.setHasContent;
  React.useEffect(() => {
    setHasContent(true);
    return () => setHasContent(false);
  }, [setHasContent]);

  return (
    <m.div
      id={step.contentId}
      role="region"
      aria-labelledby={step.labelId}
      data-slot="cot-step-panel"
      aria-hidden={!step.open}
      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
      animate={{ height: step.open ? "auto" : 0, opacity: step.open ? 1 : 0 }}
      transition={reduceMotion ? { duration: 0 } : cotMove}
      style={{ overflow: "hidden" }}
      className={cn(className)}
    >
      <m.div
        data-slot="cot-nested"
        inert={step.open ? undefined : true}
        initial={false}
        animate={{ opacity: step.open ? 1 : 0, y: step.open ? 0 : -4 }}
        transition={reduceMotion ? { duration: 0 } : { ...cotMove, delay: step.open ? 0.04 : 0 }}
      >
        {children}
      </m.div>
    </m.div>
  );
}

export function ChainOfThoughtStepDescription({ children, className }: React.ComponentProps<"p">) {
  return (
    <p data-slot="cot-step-description" className={cn(className)}>
      {children}
    </p>
  );
}

export function ChainOfThoughtStepIcon({
  status,
  children,
  className,
}: {
  status?: ChainOfThoughtStatus;
  children?: React.ReactNode;
  className?: string;
}) {
  if (children == null) return <ChainOfThoughtStatusIcon status={status} />;
  return (
    <span data-slot="cot-icon" data-status={status} className={cn(className)} aria-hidden>
      {children}
    </span>
  );
}

export function ChainOfThoughtStepBadge({ children, className }: React.ComponentProps<"span">) {
  return (
    <span data-slot="cot-badge" className={cn(className)}>
      {children}
    </span>
  );
}

export function ChainOfThoughtSources({ children, className }: React.ComponentProps<"ul">) {
  return (
    <ul data-slot="cot-sources" className={cn(className)}>
      {children}
    </ul>
  );
}

export function ChainOfThoughtSource({
  href,
  children,
  className,
}: {
  href: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <li>
      <a data-slot="cot-source" className={cn(className)} href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    </li>
  );
}

export function ChainOfThoughtImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return <img data-slot="cot-image" className={cn(className)} src={src} alt={alt} />;
}

export function ChainOfThoughtCode({ children, className }: { children?: React.ReactNode; className?: string }) {
  return (
    <pre data-slot="cot-code" className={cn("dsn-scroll", className)}>
      {children}
    </pre>
  );
}
