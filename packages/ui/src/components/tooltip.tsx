"use client";

import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn } from "@dsnewline/utils";

export type TooltipVariant = "default" | "inverted" | "glass" | "outline";
export type TooltipSize = "sm" | "md" | "lg";
export type TooltipAnimation = "fade" | "scale" | "slide" | "spring" | "none";
export type TooltipStatus = "success" | "warning" | "error" | "info";

type TooltipCtx = {
  followCursor: boolean;
  pointer: { x: number; y: number };
  setPointer: (next: { x: number; y: number }) => void;
  closeDelay: number;
};

const TooltipContext = React.createContext<TooltipCtx | null>(null);

export type TooltipProviderProps = React.ComponentProps<typeof TooltipPrimitive.Provider>;

export function TooltipProvider({ delayDuration = 200, ...props }: TooltipProviderProps) {
  return <TooltipPrimitive.Provider delayDuration={delayDuration} {...props} />;
}

export type TooltipProps = React.ComponentProps<typeof TooltipPrimitive.Root> & {
  /** Delay before closing (ms). */
  closeDelay?: number;
  /** Tooltip follows the pointer. */
  followCursor?: boolean;
};

export function Tooltip({
  children,
  open: openProp,
  defaultOpen,
  onOpenChange,
  delayDuration,
  closeDelay = 0,
  followCursor = false,
  ...props
}: TooltipProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen ?? false);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : uncontrolled;
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const [pointer, setPointer] = React.useState({ x: 0, y: 0 });

  React.useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    [],
  );

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setUncontrolled(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const handleOpenChange = React.useCallback(
    (next: boolean) => {
      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
        closeTimer.current = null;
      }
      if (next || closeDelay <= 0) {
        setOpen(next);
        return;
      }
      closeTimer.current = setTimeout(() => {
        setOpen(false);
        closeTimer.current = null;
      }, closeDelay);
    },
    [closeDelay, setOpen],
  );

  const ctx = React.useMemo<TooltipCtx>(
    () => ({
      followCursor,
      pointer,
      setPointer,
      closeDelay,
    }),
    [followCursor, pointer, closeDelay],
  );

  return (
    <TooltipContext.Provider value={ctx}>
      <TooltipPrimitive.Root
        open={open}
        onOpenChange={handleOpenChange}
        delayDuration={delayDuration}
        {...props}
      >
        {children}
      </TooltipPrimitive.Root>
    </TooltipContext.Provider>
  );
}

export type TooltipTriggerProps = React.ComponentProps<typeof TooltipPrimitive.Trigger>;

export const TooltipTrigger = React.forwardRef<
  React.ComponentRef<typeof TooltipPrimitive.Trigger>,
  TooltipTriggerProps
>(({ children, onMouseMove, onMouseEnter, ...props }, ref) => {
  const ctx = React.useContext(TooltipContext);

  const trackPointer = (event: React.MouseEvent) => {
    if (ctx?.followCursor) {
      ctx.setPointer({ x: event.clientX, y: event.clientY });
    }
  };

  return (
    <TooltipPrimitive.Trigger
      ref={ref}
      onMouseEnter={(event) => {
        trackPointer(event);
        onMouseEnter?.(event);
      }}
      onMouseMove={(event) => {
        trackPointer(event);
        onMouseMove?.(event);
      }}
      {...props}
    >
      {children}
    </TooltipPrimitive.Trigger>
  );
});
TooltipTrigger.displayName = TooltipPrimitive.Trigger.displayName;

export type TooltipContentProps = React.ComponentProps<typeof TooltipPrimitive.Content> & {
  variant?: TooltipVariant;
  size?: TooltipSize;
  animation?: TooltipAnimation;
  status?: TooltipStatus;
  showArrow?: boolean;
  maxWidth?: number | string;
  /** Leading icon (rich / status). */
  icon?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** IDE-style shortcut keys, e.g. ["⌘", "K"] or "Ctrl+S". */
  shortcut?: React.ReactNode;
};

export const TooltipContent = React.forwardRef<
  React.ComponentRef<typeof TooltipPrimitive.Content>,
  TooltipContentProps
>(
  (
    {
      className,
      side = "top",
      align = "center",
      sideOffset = 8,
      variant = "default",
      size = "md",
      animation = "scale",
      status,
      showArrow = false,
      maxWidth = 240,
      icon,
      title,
      description,
      shortcut,
      children,
      style,
      ...props
    },
    ref,
  ) => {
    const ctx = React.useContext(TooltipContext);
    const follow = Boolean(ctx?.followCursor);
    const rich = title != null || description != null || icon != null || shortcut != null;

    return (
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Content
          ref={ref}
          data-slot="tooltip-content"
          data-variant={variant}
          data-size={size}
          data-animation={animation}
          data-status={status || undefined}
          data-follow={follow ? "true" : undefined}
          data-rich={rich ? "true" : undefined}
          side={side}
          align={align}
          sideOffset={follow ? 0 : sideOffset}
          className={cn("dsn-tooltip-content", className)}
          style={
            {
              ...style,
              maxWidth: typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth,
              ...(follow
                ? ({
                    "--tooltip-x": `${(ctx?.pointer.x ?? 0) + sideOffset}px`,
                    "--tooltip-y": `${(ctx?.pointer.y ?? 0) + sideOffset}px`,
                  } as React.CSSProperties)
                : null),
            } as React.CSSProperties
          }
          {...props}
        >
          {rich ? (
            <div className="dsn-tooltip-body">
              {icon ? <span className="dsn-tooltip-icon">{icon}</span> : null}
              <div className="dsn-tooltip-copy">
                {title != null ? <div className="dsn-tooltip-title">{title}</div> : null}
                {description != null ? (
                  <div className="dsn-tooltip-description">{description}</div>
                ) : null}
                {children}
              </div>
              {shortcut != null ? <TooltipShortcut>{shortcut}</TooltipShortcut> : null}
            </div>
          ) : (
            children
          )}
          {showArrow ? <TooltipPrimitive.Arrow className="dsn-tooltip-arrow" width={10} height={5} /> : null}
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    );
  },
);
TooltipContent.displayName = TooltipPrimitive.Content.displayName;

export type TooltipShortcutProps = React.ComponentProps<"span">;

/** Renders shortcut keys inside a tooltip. */
export function TooltipShortcut({ className, children, ...props }: TooltipShortcutProps) {
  const keys =
    typeof children === "string"
      ? children.split("+").map((part) => part.trim()).filter(Boolean)
      : null;

  return (
    <span data-slot="tooltip-shortcut" className={cn("dsn-tooltip-shortcut", className)} {...props}>
      {keys
        ? keys.map((key) => (
            <kbd key={key} className="dsn-tooltip-kbd">
              {key}
            </kbd>
          ))
        : children}
    </span>
  );
}

export type TruncatedTooltipProps = Omit<TooltipProps, "children"> & {
  children: React.ReactNode;
  content?: React.ReactNode;
  className?: string;
  contentProps?: TooltipContentProps;
};

/** Shows a tooltip only when the text is visually truncated. */
export function TruncatedTooltip({
  children,
  content,
  className,
  contentProps,
  delayDuration = 200,
  ...props
}: TruncatedTooltipProps) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const [truncated, setTruncated] = React.useState(false);

  const measure = React.useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setTruncated(el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1);
  }, []);

  React.useEffect(() => {
    measure();
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure, children]);

  return (
    <Tooltip delayDuration={delayDuration} disableHoverableContent {...props}>
      <TooltipTrigger asChild>
        <span
          ref={ref}
          className={cn("dsn-tooltip-truncated", className)}
          onMouseEnter={measure}
          tabIndex={truncated ? 0 : undefined}
        >
          {children}
        </span>
      </TooltipTrigger>
      {truncated ? (
        <TooltipContent {...contentProps}>{content ?? children}</TooltipContent>
      ) : null}
    </Tooltip>
  );
}
