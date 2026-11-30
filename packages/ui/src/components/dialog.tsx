"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AlertCircle, AlertTriangle, Info, Loader2, X } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Button } from "./button";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogPortal = DialogPrimitive.Portal;
export const DialogClose = DialogPrimitive.Close;
/** Raw Radix content — custom positioning (e.g. bottom sheet). */
export const DialogContentBase = DialogPrimitive.Content;

export type DialogSide = "center" | "top" | "bottom" | "left" | "right";
export type DialogSize = "sm" | "md" | "lg" | "xl" | "full";
export type NativeDialogVariant = "default" | "alert" | "confirm" | "error" | "loading";

export const DialogOverlay = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    data-slot="dialog-overlay"
    className={cn("dsn-dialog-overlay", className)}
    {...props}
  />
));
DialogOverlay.displayName = "DialogOverlay";

const VIEW_PAD = 8;

function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), Math.max(min, max));
}

type DialogContentProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
  side?: DialogSide;
  size?: DialogSize;
  /** Show dimmed overlay. Default true for center, false for sides. */
  overlay?: boolean;
  compact?: boolean;
  scrollable?: boolean;
  draggable?: boolean;
  inset?: boolean;
  showClose?: boolean;
  /** When false — no close button, Esc, or outside click. */
  dismissible?: boolean;
};

let zCounter = 300;

export const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  (
    {
      className,
      children,
      side = "center",
      size = "md",
      overlay,
      compact = false,
      scrollable = false,
      draggable = false,
      inset = true,
      showClose = true,
      dismissible = true,
      style,
      onEscapeKeyDown,
      onPointerDownOutside,
      onInteractOutside,
      ...props
    },
    ref,
  ) => {
    const showOverlay = overlay ?? side === "center";
    const canClose = dismissible && showClose;
    const [pos, setPos] = React.useState({ x: 0, y: 0 });
    const [z, setZ] = React.useState(() => {
      zCounter += 1;
      return zCounter;
    });
    const dragRef = React.useRef<{
      ox: number;
      oy: number;
      px: number;
      py: number;
      w: number;
      h: number;
    } | null>(null);
    const panelRef = React.useRef<HTMLDivElement | null>(null);
    const dragRaf = React.useRef<number | null>(null);
    const pendingPos = React.useRef(pos);

    const setRefs = React.useCallback(
      (node: HTMLDivElement | null) => {
        panelRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );

    React.useEffect(() => {
      return () => {
        if (dragRaf.current != null) cancelAnimationFrame(dragRaf.current);
      };
    }, []);

    const bumpZ = () => {
      zCounter += 1;
      setZ(zCounter);
    };

    const clampCenterOffset = (nx: number, ny: number, w: number, h: number) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const baseLeft = vw / 2 - w / 2;
      const baseTop = vh / 2 - h / 2;
      const left = clamp(baseLeft + nx, VIEW_PAD, vw - w - VIEW_PAD);
      const top = clamp(baseTop + ny, VIEW_PAD, vh - h - VIEW_PAD);
      return { x: left - baseLeft, y: top - baseTop };
    };

    const onDragStart = (e: React.PointerEvent) => {
      if (!draggable) return;
      const target = e.target as HTMLElement;
      if (target.closest("button, a, input, textarea, [data-no-drag]")) return;
      const el = panelRef.current;
      if (!el) return;
      bumpZ();
      const rect = el.getBoundingClientRect();
      dragRef.current = {
        ox: e.clientX,
        oy: e.clientY,
        px: pos.x,
        py: pos.y,
        w: rect.width,
        h: rect.height,
      };
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    };

    const flushPos = () => {
      dragRaf.current = null;
      setPos(pendingPos.current);
    };

    const onDragMove = (e: React.PointerEvent) => {
      if (!dragRef.current) return;
      const { ox, oy, px, py, w, h } = dragRef.current;
      pendingPos.current = clampCenterOffset(px + (e.clientX - ox), py + (e.clientY - oy), w, h);
      if (dragRaf.current == null) {
        dragRaf.current = requestAnimationFrame(flushPos);
      }
    };

    const onDragEnd = () => {
      if (dragRaf.current != null) {
        cancelAnimationFrame(dragRaf.current);
        dragRaf.current = null;
        setPos(pendingPos.current);
      }
      dragRef.current = null;
    };

    const blockDismiss = (e: { preventDefault: () => void }) => {
      if (!dismissible) e.preventDefault();
    };

    const dragStyle: React.CSSProperties = {
      zIndex: z,
      ...(draggable && side === "center"
        ? { translate: `calc(-50% + ${pos.x}px) calc(-50% + ${pos.y}px)` }
        : null),
      ...style,
    };

    return (
      <DialogPortal>
        {showOverlay ? <DialogOverlay /> : null}
        <DialogPrimitive.Content
          ref={setRefs}
          data-slot="dialog-content"
          data-side={side}
          data-size={size}
          data-compact={compact || undefined}
          data-scrollable={scrollable || undefined}
          data-inset={inset ? "true" : "false"}
          data-window={draggable || undefined}
          data-dismissible={dismissible ? undefined : "false"}
          className={cn("dsn-dialog-content", className)}
          style={dragStyle}
          onPointerDown={bumpZ}
          onEscapeKeyDown={(e) => {
            blockDismiss(e);
            onEscapeKeyDown?.(e);
          }}
          onPointerDownOutside={(e) => {
            blockDismiss(e);
            onPointerDownOutside?.(e);
          }}
          onInteractOutside={(e) => {
            blockDismiss(e);
            onInteractOutside?.(e);
          }}
          {...props}
        >
          {draggable ? (
            <div
              data-slot="dialog-window-bar"
              className="dsn-dialog-window-bar"
              onPointerDown={onDragStart}
              onPointerMove={onDragMove}
              onPointerUp={onDragEnd}
              onPointerCancel={onDragEnd}
            >
              <div className="dsn-dialog-window-actions" data-no-drag>
                {canClose ? (
                  <DialogPrimitive.Close className="dsn-dialog-win-btn" aria-label="Close">
                    <X />
                  </DialogPrimitive.Close>
                ) : null}
              </div>
            </div>
          ) : null}

          <div data-slot="dialog-body" className={cn("dsn-dialog-body", scrollable && "dsn-scroll")}>
            {children}
          </div>

          {canClose && !draggable ? (
            <DialogPrimitive.Close data-slot="dialog-close" className="dsn-dialog-close" aria-label="Close">
              <X />
            </DialogPrimitive.Close>
          ) : null}
        </DialogPrimitive.Content>
      </DialogPortal>
    );
  },
);
DialogContent.displayName = "DialogContent";

/** Native HTML <dialog> — alert / confirm / error / loading presets. */
export function NativeDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  variant = "default",
  size,
  compact,
  scrollable,
  showClose,
  dismissible,
  confirmLabel = "OK",
  cancelLabel = "Cancel",
  onConfirm,
  className,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  variant?: NativeDialogVariant;
  size?: DialogSize;
  compact?: boolean;
  scrollable?: boolean;
  showClose?: boolean;
  /** When false — no X / Esc. Default false for loading. */
  dismissible?: boolean;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  className?: string;
}) {
  const ref = React.useRef<HTMLDialogElement>(null);
  const isLoading = variant === "loading";
  const isPreset = variant !== "default";
  const resolvedSize = size ?? "sm";
  const canDismiss = dismissible ?? !isLoading;
  // Presets use footer actions — hide X by default
  const canClose = canDismiss && (showClose ?? !isPreset);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open) {
      if (!el.open) el.showModal();
    } else if (el.open) {
      el.close();
    }
  }, [open]);

  const handleConfirm = () => {
    onConfirm?.();
    onOpenChange(false);
  };

  const actionVariant = variant === "confirm" || variant === "error" ? "destructive" : "default";

  const icon =
    variant === "confirm" ? (
      <AlertTriangle />
    ) : variant === "error" ? (
      <AlertCircle />
    ) : variant === "alert" ? (
      <Info />
    ) : null;

  return (
    <dialog
      ref={ref}
      data-slot="dialog-native"
      data-native=""
      data-variant={variant}
      data-size={resolvedSize}
      data-compact={compact || undefined}
      data-scrollable={scrollable || undefined}
      data-dismissible={canDismiss ? undefined : "false"}
      className={cn("dsn-dialog-native", className)}
      onClose={() => onOpenChange(false)}
      onCancel={(e) => {
        e.preventDefault();
        if (!canDismiss) return;
        onOpenChange(false);
      }}
    >
      <div data-slot="dialog-body" className={cn("dsn-dialog-body", scrollable && "dsn-scroll")}>
        {isLoading ? (
          <div className="dsn-dialog-native-loading">
            <Loader2 className="dsn-dialog-spinner" aria-hidden />
            {title ? <h2 className="dsn-dialog-title">{title}</h2> : null}
            {description ? <p className="dsn-dialog-description">{description}</p> : null}
            {children}
          </div>
        ) : isPreset ? (
          <div className="dsn-dialog-native-alert" data-variant={variant}>
            <span className="dsn-dialog-native-icon" aria-hidden>
              {icon}
            </span>
            {title ? <h2 className="dsn-dialog-title">{title}</h2> : null}
            {description ? <p className="dsn-dialog-description">{description}</p> : null}
            {children}
            <div className="dsn-dialog-footer">
              {variant === "confirm" || variant === "error" ? (
                <Button type="button" variant="outline" size="sm" onClick={() => onOpenChange(false)}>
                  {cancelLabel}
                </Button>
              ) : null}
              <Button type="button" size="sm" variant={actionVariant} onClick={handleConfirm}>
                {confirmLabel}
              </Button>
            </div>
          </div>
        ) : (
          <>
            {title ? <h2 className="dsn-dialog-title">{title}</h2> : null}
            {description ? <p className="dsn-dialog-description">{description}</p> : null}
            {children}
          </>
        )}
      </div>
      {canClose ? (
        <form method="dialog" className="dsn-dialog-native-close">
          <button type="submit" data-slot="dialog-close" className="dsn-dialog-close" aria-label="Close">
            <X />
          </button>
        </form>
      ) : null}
    </dialog>
  );
}

export function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dialog-header" className={cn("dsn-dialog-header", className)} {...props} />;
}

export function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dialog-footer" className={cn("dsn-dialog-footer", className)} {...props} />;
}

export const DialogTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title ref={ref} data-slot="dialog-title" className={cn("dsn-dialog-title", className)} {...props} />
));
DialogTitle.displayName = "DialogTitle";

export const DialogDescription = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    data-slot="dialog-description"
    className={cn("dsn-dialog-description", className)}
    {...props}
  />
));
DialogDescription.displayName = "DialogDescription";
