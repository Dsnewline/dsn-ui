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
  Plus,
  Trash2,
} from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { m, useReducedMotion } from "../../motion";
import { dsnTransition } from "../../motion/presets";
import { Badge } from "../badge";
import { Button } from "../button";
import { Checkbox } from "../checkbox";

export type PlanStepStatus =
  | "pending"
  | "running"
  | "completed"
  | "complete"
  | "error"
  | "cancelled"
  | "skipped";

export type PlanVariant = "default" | "minimal" | "timeline" | "card";
export type PlanSize = "sm" | "md" | "lg";
export type PlanPhase = "draft" | "ready" | "executing" | "completed" | "cancelled" | "error";

export type PlanStepChange =
  | { type: "add"; parentId?: string; step: PlanStepData }
  | { type: "remove"; id: string }
  | { type: "rename"; id: string; title: string }
  | { type: "reorder"; id: string; toIndex: number; parentId?: string }
  | { type: "status"; id: string; status: PlanStepStatus }
  | { type: "checked"; id: string; checked: boolean }
  | { type: "replace"; steps: PlanStepData[] };

export type PlanStepData = {
  id: string;
  title: string;
  description?: string;
  status?: PlanStepStatus;
  checked?: boolean;
  dependsOn?: string[];
  children?: PlanStepData[];
};

const move = { duration: 0.24, ease: [0.2, 0, 0, 1] } as const;

const STATUS_ICON = {
  pending: Circle,
  running: LoaderCircle,
  completed: CircleCheck,
  complete: CircleCheck,
  error: CircleAlert,
  cancelled: CircleX,
  skipped: CircleMinus,
} as const;

const STATUS_LABEL: Record<Exclude<PlanStepStatus, "complete">, string> = {
  pending: "Pending",
  running: "Running",
  completed: "Done",
  error: "Error",
  cancelled: "Cancelled",
  skipped: "Skipped",
};

const PHASE_LABEL: Record<PlanPhase, string> = {
  draft: "Draft",
  ready: "Ready",
  executing: "Executing",
  completed: "Completed",
  cancelled: "Cancelled",
  error: "Error",
};

function labelForStatus(status: PlanStepStatus | PlanPhase) {
  if (status in PHASE_LABEL) return PHASE_LABEL[status as PlanPhase];
  return STATUS_LABEL[normalizeStatus(status as PlanStepStatus)];
}

function normalizeStatus(status: PlanStepStatus = "pending"): Exclude<PlanStepStatus, "complete"> {
  return status === "complete" ? "completed" : status;
}

function isDone(status: PlanStepStatus) {
  const next = normalizeStatus(status);
  return next === "completed" || next === "skipped" || next === "cancelled";
}

function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void) {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value ?? inner;
  const set = React.useCallback(
    (next: T) => {
      onChange?.(next);
      if (value === undefined) setInner(next);
    },
    [onChange, value],
  );
  return [current, set] as const;
}

type OpenStore = React.RefObject<Map<string, boolean>>;
type CheckedStore = React.RefObject<Map<string, boolean>>;

type PlanContextValue = {
  size: PlanSize;
  variant: PlanVariant;
  disabled: boolean;
  collapsible: boolean;
  editable: boolean;
  openStore: OpenStore;
  checkedStore: CheckedStore;
  onStepChange?: (change: PlanStepChange) => void;
  onToggle?: (id: string, open: boolean) => void;
  registerStep: (id: string, status: PlanStepStatus) => void;
  unregisterStep: (id: string) => void;
};

const PlanContext = React.createContext<PlanContextValue | null>(null);
const PlanStepContext = React.createContext<{ id: string; depth: number } | null>(null);

function usePlan() {
  return React.useContext(PlanContext);
}

function Chevron({ open }: { open: boolean }) {
  return (
    <span data-slot="plan-chevron" data-state={open ? "open" : "closed"} aria-hidden>
      <ChevronRight />
    </span>
  );
}

function StatusIcon({ status }: { status: PlanStepStatus }) {
  const resolved = normalizeStatus(status);
  const Icon = STATUS_ICON[resolved];
  const reduceMotion = useReducedMotion();
  return (
    <span data-slot="plan-status-icon" data-status={resolved} aria-hidden>
      <m.span
        key={resolved}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={reduceMotion ? { duration: 0 } : dsnTransition.fast}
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
      data-slot="plan-panel"
      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
      animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
      transition={reduceMotion ? { duration: 0 } : move}
      style={{ overflow: "hidden" }}
    >
      <div data-slot="plan-nested" inert={open ? undefined : true}>
        {children}
      </div>
    </m.div>
  );
}

function badgeVariantFor(status: Exclude<PlanStepStatus, "complete"> | PlanPhase) {
  if (status === "error") return "destructive" as const;
  if (status === "running" || status === "executing") return "info" as const;
  if (status === "completed") return "success" as const;
  if (status === "cancelled" || status === "skipped") return "secondary" as const;
  return "outline" as const;
}

function countSteps(nodes: React.ReactNode): { total: number; done: number } {
  let total = 0;
  let done = 0;
  React.Children.forEach(nodes, (child) => {
    if (!React.isValidElement<{ children?: React.ReactNode }>(child)) return;
    if (child.type === PlanStep) {
      total += 1;
      const status = normalizeStatus((child.props as PlanStepProps).status ?? "pending");
      if (isDone(status)) done += 1;
    }
    const nested = countSteps(child.props.children);
    total += nested.total;
    done += nested.done;
  });
  return { total, done };
}

export type PlanProps = Omit<React.ComponentProps<"div">, "title"> & {
  id?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  status?: PlanStepStatus | PlanPhase;
  progress?: number;
  completedCount?: number;
  totalCount?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  collapsible?: boolean;
  disabled?: boolean;
  size?: PlanSize;
  variant?: PlanVariant;
  showProgress?: boolean;
  showStatus?: boolean;
  editable?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmed?: boolean;
  cancelled?: boolean;
  onStepChange?: (change: PlanStepChange) => void;
  onToggle?: (id: string, open: boolean) => void;
  onAddStep?: (parentId?: string) => void;
};

export const Plan = React.forwardRef<HTMLDivElement, PlanProps>(function Plan(
  {
    id,
    title,
    description,
    status = "ready",
    progress,
    completedCount,
    totalCount,
    open,
    defaultOpen = true,
    onOpenChange,
    collapsible = true,
    disabled = false,
    size = "md",
    variant = "default",
    showProgress = true,
    showStatus = true,
    editable = false,
    onConfirm,
    onCancel,
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    confirmed = false,
    cancelled = false,
    onStepChange,
    onToggle,
    onAddStep,
    className,
    children,
    ...props
  },
  ref,
) {
  const reactId = React.useId();
  const contentId = `${reactId}-content`;
  const labelId = `${reactId}-label`;
  const openStore = React.useRef(new Map<string, boolean>());
  const checkedStore = React.useRef(new Map<string, boolean>());
  const [stepRegistry, setStepRegistry] = React.useState(() => new Map<string, PlanStepStatus>());

  const registerStep = React.useCallback((stepId: string, stepStatus: PlanStepStatus) => {
    setStepRegistry((current) => {
      if (current.get(stepId) === stepStatus) return current;
      return new Map(current).set(stepId, stepStatus);
    });
  }, []);
  const unregisterStep = React.useCallback((stepId: string) => {
    setStepRegistry((current) => {
      if (!current.has(stepId)) return current;
      const next = new Map(current);
      next.delete(stepId);
      return next;
    });
  }, []);

  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const hasBody = children != null && children !== false;
  const canToggle = collapsible && hasBody && !disabled && title != null;

  const initialCount = React.useMemo(() => countSteps(children), [children]);
  const registryEntries = [...stepRegistry.values()];
  const registryTotal = registryEntries.length;
  const registryDone = registryEntries.filter((s) => isDone(s)).length;
  const total = totalCount ?? (registryTotal > 0 ? registryTotal : initialCount.total);
  const done = completedCount ?? (registryTotal > 0 ? registryDone : initialCount.done);
  const pct =
    progress != null
      ? Math.min(100, Math.max(0, progress))
      : total > 0
        ? Math.round((done / total) * 100)
        : 0;

  const phase: PlanPhase | Exclude<PlanStepStatus, "complete"> =
    cancelled || status === "cancelled"
      ? "cancelled"
      : confirmed && status === "draft"
        ? "ready"
        : status === "complete"
          ? "completed"
          : status;

  const busy = phase === "executing" || phase === "running";
  const canEdit = editable && !busy;
  const context = React.useMemo<PlanContextValue>(
    () => ({
      size,
      variant,
      disabled,
      collapsible,
      editable: canEdit,
      openStore,
      checkedStore,
      onStepChange,
      onToggle,
      registerStep,
      unregisterStep,
    }),
    [canEdit, collapsible, disabled, onStepChange, onToggle, registerStep, size, unregisterStep, variant],
  );

  const showActions = Boolean(onConfirm || onCancel) && !cancelled && phase !== "cancelled";

  return (
    <PlanContext.Provider value={context}>
      <div
        ref={ref}
        id={id}
        data-slot="plan"
        data-status={phase}
        data-size={size}
        data-variant={variant}
        data-state={canToggle ? (isOpen ? "open" : "closed") : "open"}
        data-editable={editable ? "true" : undefined}
        aria-busy={busy || undefined}
        className={cn(className)}
        {...props}
      >
        {title != null ? (
          <div data-slot="plan-header">
            {canToggle ? (
              <button
                type="button"
                data-slot="plan-trigger"
                aria-expanded={isOpen}
                aria-controls={contentId}
                disabled={disabled}
                onClick={() => {
                  const next = !isOpen;
                  setOpen(next);
                  if (id) onToggle?.(id, next);
                }}
              >
                <span data-slot="plan-label" id={labelId}>
                  <span data-slot="plan-title">{title}</span>
                  <Chevron open={isOpen} />
                </span>
                {description ? <span data-slot="plan-description">{description}</span> : null}
              </button>
            ) : (
              <div data-slot="plan-trigger" data-static="true">
                <span data-slot="plan-label" id={labelId}>
                  <span data-slot="plan-title">{title}</span>
                </span>
                {description ? <span data-slot="plan-description">{description}</span> : null}
              </div>
            )}
            {showStatus ? (
              <Badge data-slot="plan-badge" variant={badgeVariantFor(phase)} size="sm" appearance="soft" loading={busy}>
                {labelForStatus(phase)}
              </Badge>
            ) : null}
            {showProgress && total > 0 ? (
              <span data-slot="plan-count" aria-label={`${done} of ${total}`}>
                {done}/{total}
              </span>
            ) : null}
          </div>
        ) : null}

        {showProgress && (progress != null || total > 0) ? <PlanProgress value={pct} /> : null}

        {canToggle ? (
          <Panel id={contentId} labelledBy={labelId} open={isOpen}>
            <PlanBody
              editable={canEdit}
              showActions={showActions}
              confirmLabel={confirmLabel}
              cancelLabel={cancelLabel}
              onConfirm={confirmed || busy ? undefined : onConfirm}
              onCancel={onCancel}
              confirmed={confirmed}
              disabled={disabled}
              onAddStep={onAddStep}
              onStepChange={onStepChange}
            >
              {children}
            </PlanBody>
          </Panel>
        ) : hasBody ? (
          <PlanBody
            editable={canEdit}
            showActions={showActions}
            confirmLabel={confirmLabel}
            cancelLabel={cancelLabel}
            onConfirm={confirmed || busy ? undefined : onConfirm}
            onCancel={onCancel}
            confirmed={confirmed}
            disabled={disabled}
            onAddStep={onAddStep}
            onStepChange={onStepChange}
          >
            {children}
          </PlanBody>
        ) : null}
      </div>
    </PlanContext.Provider>
  );
});

function PlanBody({
  children,
  editable,
  showActions,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
  confirmed,
  disabled,
  onAddStep,
  onStepChange,
}: {
  children?: React.ReactNode;
  editable: boolean;
  showActions: boolean;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  confirmed: boolean;
  disabled: boolean;
  onAddStep?: (parentId?: string) => void;
  onStepChange?: (change: PlanStepChange) => void;
}) {
  return (
    <>
      <ol data-slot="plan-steps">{children}</ol>
      {editable && (onAddStep || onStepChange) ? (
        <div data-slot="plan-edit-bar">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            data-slot="plan-add"
            disabled={disabled}
            onClick={() => {
              onAddStep?.();
              onStepChange?.({
                type: "add",
                step: { id: `step-${Date.now()}`, title: "New step", status: "pending" },
              });
            }}
          >
            <Plus />
            Add step
          </Button>
        </div>
      ) : null}
      {showActions ? (
        <PlanActions
          confirmLabel={confirmLabel}
          cancelLabel={cancelLabel}
          onConfirm={onConfirm}
          onCancel={onCancel}
          confirmed={confirmed}
          disabled={disabled}
        />
      ) : null}
    </>
  );
}

export function PlanProgress({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      data-slot="plan-progress"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      className={cn(className)}
    >
      <span data-slot="plan-progress-bar" style={{ width: `${clamped}%` }} />
    </div>
  );
}

export function PlanActions({
  onConfirm,
  onCancel,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  confirmed = false,
  disabled = false,
  className,
  children,
}: {
  onConfirm?: () => void;
  onCancel?: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmed?: boolean;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  if (confirmed && !onCancel && children == null) {
    return (
      <p data-slot="plan-actions-result" className={cn(className)}>
        Confirmed
      </p>
    );
  }
  if (!onConfirm && !onCancel && children == null) return null;
  return (
    <div data-slot="plan-actions" className={cn(className)}>
      {onCancel ? (
        <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={onCancel}>
          {cancelLabel}
        </Button>
      ) : null}
      {onConfirm ? (
        <Button type="button" size="sm" disabled={disabled} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      ) : null}
      {children}
    </div>
  );
}

export function PlanTitle({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="plan-title" className={cn(className)} {...props} />;
}

export function PlanDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="plan-description" className={cn(className)} {...props} />;
}

export type PlanStepProps = Omit<React.ComponentProps<"li">, "title" | "id"> & {
  id?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  status?: PlanStepStatus;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onToggle?: (open: boolean) => void;
  dependsOn?: string[];
  collapsible?: boolean;
  disabled?: boolean;
  editable?: boolean;
  onRename?: (title: string) => void;
  onRemove?: () => void;
  onAddChild?: () => void;
  showCheckbox?: boolean;
  showStatus?: boolean;
};

export function PlanStep({
  id: idProp,
  title,
  description,
  status = "pending",
  checked,
  defaultChecked,
  onCheckedChange,
  open,
  defaultOpen,
  onOpenChange,
  onToggle,
  dependsOn,
  collapsible,
  disabled: disabledProp,
  editable: editableProp,
  onRename,
  onRemove,
  onAddChild,
  showCheckbox = true,
  showStatus = true,
  className,
  children,
  ...props
}: PlanStepProps) {
  const plan = usePlan();
  const parent = React.useContext(PlanStepContext);
  const reactId = React.useId();
  const id = idProp ?? reactId;
  const contentId = `${reactId}-content`;
  const labelId = `${reactId}-label`;
  const depth = (parent?.depth ?? 0) + 1;
  const resolved = normalizeStatus(status);
  const disabled = disabledProp || plan?.disabled || false;
  const editable = editableProp ?? plan?.editable ?? false;
  const canCollapse = collapsible ?? plan?.collapsible ?? true;

  const nestedSteps = React.Children.toArray(children).filter(
    (child) => React.isValidElement(child) && child.type === PlanStep,
  );
  const bodyChildren = React.Children.toArray(children).filter(
    (child) => !(React.isValidElement(child) && child.type === PlanStep),
  );
  const hasBody =
    description != null ||
    bodyChildren.length > 0 ||
    nestedSteps.length > 0 ||
    (dependsOn != null && dependsOn.length > 0) ||
    editable;
  const canToggle = canCollapse && hasBody && !disabled;

  const [innerOpen, setInnerOpen] = React.useState(
    () => plan?.openStore.current.get(id) ?? defaultOpen ?? (resolved === "error" || resolved === "running"),
  );
  const isOpen = canToggle ? (open ?? innerOpen) : hasBody;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (idProp && plan?.openStore.current) plan.openStore.current.set(idProp, next);
      onOpenChange?.(next);
      onToggle?.(next);
      plan?.onToggle?.(id, next);
      if (open === undefined) setInnerOpen(next);
    },
    [id, idProp, onOpenChange, onToggle, open, plan],
  );

  const [innerChecked, setInnerChecked] = React.useState(
    () => plan?.checkedStore.current.get(id) ?? defaultChecked,
  );
  const isChecked = checked ?? innerChecked ?? isDone(resolved);
  const setChecked = (next: boolean) => {
    if (idProp) plan?.checkedStore.current.set(idProp, next);
    onCheckedChange?.(next);
    plan?.onStepChange?.({ type: "checked", id, checked: next });
    if (checked === undefined) setInnerChecked(next);
  };

  React.useEffect(() => {
    if (idProp && plan?.openStore.current) plan.openStore.current.set(idProp, isOpen);
  }, [idProp, isOpen, plan]);

  const registerStep = plan?.registerStep;
  const unregisterStep = plan?.unregisterStep;
  React.useEffect(() => {
    registerStep?.(id, status);
  }, [id, registerStep, status]);
  React.useEffect(() => () => unregisterStep?.(id), [id, unregisterStep]);

  const previous = React.useRef(resolved);
  React.useEffect(() => {
    if (previous.current === resolved) return;
    const prior = previous.current;
    previous.current = resolved;
    if (resolved === "error" && prior !== "error") setOpen(true);
    if (resolved === "running" && prior !== "running" && hasBody) setOpen(true);
  }, [hasBody, resolved, setOpen]);

  const [renaming, setRenaming] = React.useState(false);
  const [draftTitle, setDraftTitle] = React.useState(typeof title === "string" ? title : "");

  return (
    <PlanStepContext.Provider value={{ id, depth }}>
      <li
        data-slot="plan-step"
        data-status={resolved}
        data-state={canToggle ? (isOpen ? "open" : "closed") : hasBody ? "open" : "closed"}
        data-depth={depth}
        data-checked={isChecked ? "true" : "false"}
        className={cn(className)}
        {...props}
      >
        <span data-slot="plan-connector" aria-hidden />
        <div data-slot="plan-step-header">
          {showCheckbox && resolved !== "running" && resolved !== "error" ? (
            <Checkbox
              size="sm"
              checked={isChecked}
              disabled={disabled}
              aria-label={typeof title === "string" ? title : "Step"}
              onCheckedChange={(value) => setChecked(value === true)}
            />
          ) : showStatus || resolved === "running" || resolved === "error" ? (
            <StatusIcon status={resolved} />
          ) : null}
          {renaming ? (
            <input
              data-slot="plan-step-rename"
              value={draftTitle}
              autoFocus
              aria-label="Rename step"
              onChange={(event) => setDraftTitle(event.target.value)}
              onBlur={() => {
                setRenaming(false);
                const nextTitle = draftTitle.trim();
                if (nextTitle && nextTitle !== title) {
                  onRename?.(nextTitle);
                  plan?.onStepChange?.({ type: "rename", id, title: nextTitle });
                }
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.nativeEvent.isComposing) {
                  event.preventDefault();
                  event.currentTarget.blur();
                }
                if (event.key === "Escape") setRenaming(false);
              }}
            />
          ) : canToggle ? (
            <button
              type="button"
              data-slot="plan-step-trigger"
              aria-expanded={isOpen}
              aria-controls={contentId}
              disabled={disabled}
              onClick={() => setOpen(!isOpen)}
            >
              <span data-slot="plan-step-label" id={labelId}>
                <span data-slot="plan-step-title">{title}</span>
                <Chevron open={isOpen} />
              </span>
            </button>
          ) : (
            <div data-slot="plan-step-trigger" data-static="true">
              <span data-slot="plan-step-label" id={labelId}>
                <span data-slot="plan-step-title">{title}</span>
              </span>
            </div>
          )}
          <span data-slot="plan-step-meta" data-status={resolved}>
            {STATUS_LABEL[resolved]}
          </span>
          {editable && (plan?.onStepChange || onRename || onRemove || onAddChild) ? (
            <div data-slot="plan-step-edit">
              {plan?.onStepChange || onRename ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label="Rename"
                  disabled={disabled}
                  onClick={() => {
                    setDraftTitle(typeof title === "string" ? title : "");
                    setRenaming(true);
                  }}
                >
                  Rename
                </Button>
              ) : null}
              {plan?.onStepChange || onAddChild ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label="Add nested step"
                  disabled={disabled}
                  onClick={() => {
                    onAddChild?.();
                    plan?.onStepChange?.({
                      type: "add",
                      parentId: id,
                      step: { id: `${id}-child-${Date.now()}`, title: "New step", status: "pending" },
                    });
                  }}
                >
                  <Plus />
                </Button>
              ) : null}
              {plan?.onStepChange || onRemove ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label="Remove step"
                  disabled={disabled}
                  onClick={() => {
                    onRemove?.();
                    plan?.onStepChange?.({ type: "remove", id });
                  }}
                >
                  <Trash2 />
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
        {hasBody ? (
          <Panel id={contentId} labelledBy={labelId} open={isOpen}>
            {description != null ? <div data-slot="plan-step-body">{description}</div> : null}
            {dependsOn && dependsOn.length > 0 ? (
              <p data-slot="plan-step-deps">
                Depends on: {dependsOn.join(", ")}
              </p>
            ) : null}
            {bodyChildren.length > 0 ? <div data-slot="plan-step-body">{bodyChildren}</div> : null}
            {nestedSteps.length > 0 ? <ol data-slot="plan-steps">{nestedSteps}</ol> : null}
          </Panel>
        ) : null}
      </li>
    </PlanStepContext.Provider>
  );
}

export function PlanStepDescription({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="plan-step-body" className={cn(className)} {...props} />;
}

export function PlanSteps({ className, children, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol data-slot="plan-steps" className={cn(className)} {...props}>
      {children}
    </ol>
  );
}

/* Named exports for coordinator (index.ts):
 * Plan, PlanStep, PlanProgress, PlanActions, PlanTitle, PlanDescription,
 * PlanStepDescription, PlanSteps,
 * types: PlanStepStatus, PlanVariant, PlanSize, PlanPhase, PlanStepChange, PlanStepData, PlanProps, PlanStepProps
 */
