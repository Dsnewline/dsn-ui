"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { m, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Loader2, X } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { dsnTransition } from "../motion/presets";

export type TabsVariant = "segmented" | "underline" | "pill" | "outline";
export type TabsSize = "xs" | "sm" | "md" | "lg";
export type TabsAnimation = "spring" | "slide" | "fade" | "scale" | "none";
export type TabsOrientation = "horizontal" | "vertical";

type TabsCtx = {
  indicatorId: string;
  direction: number;
  register: (value: string) => void;
  unregister: (value: string) => void;
  setDirectionFrom: (next: string) => void;
  variant: TabsVariant;
  size: TabsSize;
  animation: TabsAnimation;
  orientation: TabsOrientation;
  fullWidth: boolean;
  loading: boolean;
  getOrder: () => string[];
  setOrder: (next: string[]) => void;
  onReorder?: (next: string[]) => void;
};

const TabsContext = React.createContext<TabsCtx | null>(null);

function useTabsContext(optional = false) {
  const ctx = React.useContext(TabsContext);
  if (!ctx && !optional) {
    throw new Error("Tabs components must be used within <Tabs>");
  }
  return ctx;
}

function indicatorTransition(animation: TabsAnimation, reduce: boolean | null) {
  if (reduce || animation === "none") return { duration: 0 };
  if (animation === "spring") return dsnTransition.spring;
  if (animation === "fade") return dsnTransition.normal;
  if (animation === "scale") return { ...dsnTransition.normal, type: "tween" as const };
  return dsnTransition.normal;
}

export type TabsProps = React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root> & {
  variant?: TabsVariant;
  size?: TabsSize;
  animation?: TabsAnimation;
  fullWidth?: boolean;
  loading?: boolean;
  /** Fired after drag-reorder of triggers. */
  onReorder?: (order: string[]) => void;
};

export const Tabs = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Root>,
  TabsProps
>(
  (
    {
      className,
      value,
      defaultValue,
      onValueChange,
      orientation = "horizontal",
      variant = "segmented",
      size = "md",
      animation = "spring",
      fullWidth = false,
      loading = false,
      onReorder,
      ...props
    },
    ref,
  ) => {
    const indicatorId = React.useId();
    const orderRef = React.useRef<string[]>([]);
    const currentRef = React.useRef<string | undefined>(
      value !== undefined ? value : defaultValue,
    );
    const [direction, setDirection] = React.useState(0);
    const onReorderRef = React.useRef(onReorder);
    onReorderRef.current = onReorder;

    const setOrder = React.useCallback((next: string[]) => {
      orderRef.current = next;
      onReorderRef.current?.(next);
    }, []);

    const register = React.useCallback((tabValue: string) => {
      if (!orderRef.current.includes(tabValue)) {
        orderRef.current = [...orderRef.current, tabValue];
      }
    }, []);

    const unregister = React.useCallback((tabValue: string) => {
      if (!orderRef.current.includes(tabValue)) return;
      orderRef.current = orderRef.current.filter((v) => v !== tabValue);
    }, []);

    const setDirectionFrom = React.useCallback((next: string) => {
      const list = orderRef.current;
      const prev = currentRef.current;
      const prevIdx = prev ? list.indexOf(prev) : -1;
      const nextIdx = list.indexOf(next);
      if (prevIdx !== -1 && nextIdx !== -1 && prevIdx !== nextIdx) {
        setDirection(nextIdx > prevIdx ? 1 : -1);
      } else if (prev !== next) {
        setDirection(1);
      }
      currentRef.current = next;
    }, []);

    React.useEffect(() => {
      if (value !== undefined && currentRef.current !== value) {
        setDirectionFrom(value);
      }
    }, [value, setDirectionFrom]);

    const getOrder = React.useCallback(() => orderRef.current, []);

    const ctxValue = React.useMemo<TabsCtx>(
      () => ({
        indicatorId,
        direction,
        register,
        unregister,
        setDirectionFrom,
        variant,
        size,
        animation,
        orientation,
        fullWidth,
        loading,
        getOrder,
        setOrder,
        onReorder,
      }),
      [
        indicatorId,
        direction,
        register,
        unregister,
        setDirectionFrom,
        variant,
        size,
        animation,
        orientation,
        fullWidth,
        loading,
        getOrder,
        setOrder,
        onReorder,
      ],
    );

    return (
      <TabsContext.Provider value={ctxValue}>
        <TabsPrimitive.Root
          ref={ref}
          data-slot="tabs"
          data-variant={variant}
          data-size={size}
          data-animation={animation}
          data-orientation={orientation}
          data-full-width={fullWidth ? "true" : undefined}
          data-loading={loading ? "true" : undefined}
          orientation={orientation}
          className={cn("dsn-tabs", className)}
          value={value}
          defaultValue={defaultValue}
          onValueChange={(next) => {
            setDirectionFrom(next);
            onValueChange?.(next);
          }}
          {...props}
        />
      </TabsContext.Provider>
    );
  },
);
Tabs.displayName = TabsPrimitive.Root.displayName;

export type TabsListProps = React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> & {
  /** Enable overflow scroll + hover arrows (horizontal only). */
  scrollable?: boolean;
  showArrows?: boolean | "always";
  prevLabel?: string;
  nextLabel?: string;
};

export const TabsList = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.List>,
  TabsListProps
>(
  (
    {
      className,
      children,
      scrollable = false,
      showArrows = true,
      prevLabel = "Previous tabs",
      nextLabel = "Next tabs",
      ...props
    },
    ref,
  ) => {
    const ctx = useTabsContext(true);
    const trackRef = React.useRef<HTMLDivElement | null>(null);
    const [canPrev, setCanPrev] = React.useState(false);
    const [canNext, setCanNext] = React.useState(false);
    const [hovered, setHovered] = React.useState(false);
    const orientation = ctx?.orientation ?? "horizontal";
    const isScrollable = scrollable && orientation === "horizontal";

    const updateArrows = React.useCallback(() => {
      const el = trackRef.current;
      if (!el) return;
      const max = el.scrollWidth - el.clientWidth;
      setCanPrev(el.scrollLeft > 2);
      setCanNext(el.scrollLeft < max - 2);
    }, []);

    React.useEffect(() => {
      if (!isScrollable) return;
      const el = trackRef.current;
      if (!el) return;
      updateArrows();
      el.addEventListener("scroll", updateArrows, { passive: true });
      const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateArrows) : null;
      ro?.observe(el);
      return () => {
        el.removeEventListener("scroll", updateArrows);
        ro?.disconnect();
      };
    }, [isScrollable, updateArrows, children]);

    const scrollByDir = (dir: -1 | 1) => {
      const el = trackRef.current;
      if (!el) return;
      el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.7, 120), behavior: "smooth" });
    };

    const arrowsVisible =
      isScrollable &&
      showArrows !== false &&
      (showArrows === "always" || hovered) &&
      (canPrev || canNext);

    const list = (
      <TabsPrimitive.List
        ref={ref}
        data-slot="tabs-list"
        data-scrollable={isScrollable ? "true" : undefined}
        className={cn("dsn-tabs-list", className)}
        {...props}
      >
        {children}
      </TabsPrimitive.List>
    );

    if (!isScrollable) return list;

    return (
      <div
        data-slot="tabs-scroll"
        data-arrows={arrowsVisible ? "visible" : undefined}
        className="dsn-tabs-scroll"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <button
          type="button"
          className="dsn-tabs-scroll-arrow dsn-tabs-scroll-arrow--prev"
          aria-label={prevLabel}
          disabled={!canPrev}
          tabIndex={arrowsVisible ? 0 : -1}
          onClick={() => scrollByDir(-1)}
        >
          <ChevronLeft aria-hidden />
        </button>
        <div ref={trackRef} className="dsn-tabs-scroll-track">
          {list}
        </div>
        <button
          type="button"
          className="dsn-tabs-scroll-arrow dsn-tabs-scroll-arrow--next"
          aria-label={nextLabel}
          disabled={!canNext}
          tabIndex={arrowsVisible ? 0 : -1}
          onClick={() => scrollByDir(1)}
        >
          <ChevronRight aria-hidden />
        </button>
      </div>
    );
  },
);
TabsList.displayName = TabsPrimitive.List.displayName;

export type TabsTriggerProps = React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger> & {
  /** Leading icon (use alone for icon tabs). */
  icon?: React.ReactNode;
  /** Count / notification indicator. */
  badge?: React.ReactNode;
  /** Show close control (browser/IDE style). */
  closable?: boolean;
  onClose?: (event: React.SyntheticEvent) => void;
  closeLabel?: string;
  loading?: boolean;
  /** Enable HTML5 drag reorder within the list. */
  draggableTab?: boolean;
};

export const TabsTrigger = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Trigger>,
  TabsTriggerProps
>(
  (
    {
      className,
      children,
      value,
      icon,
      badge,
      closable = false,
      onClose,
      closeLabel = "Close tab",
      loading = false,
      draggableTab = false,
      disabled,
      asChild = false,
      ...props
    },
    ref,
  ) => {
    const ctx = useTabsContext();
    const reduceMotion = useReducedMotion();
    const localRef = React.useRef<HTMLButtonElement | null>(null);
    const [active, setActive] = React.useState(false);
    const [dragging, setDragging] = React.useState(false);

    const register = ctx?.register;
    const unregister = ctx?.unregister;

    React.useEffect(() => {
      if (!value || !register || !unregister) return;
      const id = String(value);
      register(id);
      return () => unregister(id);
    }, [value, register, unregister]);

    const setRefs = React.useCallback(
      (node: HTMLButtonElement | null) => {
        localRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );

    React.useEffect(() => {
      const el = localRef.current;
      if (!el) return;
      const sync = () => setActive(el.getAttribute("data-state") === "active");
      sync();
      const mo = new MutationObserver(sync);
      mo.observe(el, { attributes: true, attributeFilter: ["data-state"] });
      return () => mo.disconnect();
    }, []);

    const showIndicator = Boolean(active && ctx && !asChild);

    const isIconOnly = Boolean(icon) && (children === undefined || children === null || children === "");

    const onDragStart = (event: React.DragEvent<HTMLButtonElement>) => {
      if (!draggableTab || !value) return;
      setDragging(true);
      event.dataTransfer.setData("text/dsn-tab", String(value));
      event.dataTransfer.effectAllowed = "move";
    };

    const onDragOver = (event: React.DragEvent<HTMLButtonElement>) => {
      if (!draggableTab) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
    };

    const onDrop = (event: React.DragEvent<HTMLButtonElement>) => {
      if (!draggableTab || !ctx || !value) return;
      event.preventDefault();
      const from = event.dataTransfer.getData("text/dsn-tab");
      const to = String(value);
      setDragging(false);
      if (!from || from === to) return;
      const next = [...ctx.getOrder()];
      const fromIdx = next.indexOf(from);
      const toIdx = next.indexOf(to);
      if (fromIdx < 0 || toIdx < 0) return;
      next.splice(fromIdx, 1);
      next.splice(toIdx, 0, from);
      ctx.setOrder(next);
    };

    const sharedProps = {
      ref: setRefs,
      value,
      disabled: disabled || ctx?.loading,
      "data-slot": "tabs-trigger" as const,
      "data-icon-only": isIconOnly ? ("true" as const) : undefined,
      "data-dragging": dragging ? ("true" as const) : undefined,
      "data-closable": closable ? ("true" as const) : undefined,
      className: cn("dsn-tabs-trigger", className),
      ...props,
    };

    /* Navigation / routing: compose with Link or <a> — no inner chrome. */
    if (asChild) {
      return (
        <TabsPrimitive.Trigger asChild {...sharedProps}>
          {children}
        </TabsPrimitive.Trigger>
      );
    }

    return (
      <TabsPrimitive.Trigger
        {...sharedProps}
        draggable={draggableTab || undefined}
        onDragStart={draggableTab ? onDragStart : undefined}
        onDragOver={draggableTab ? onDragOver : undefined}
        onDrop={draggableTab ? onDrop : undefined}
        onDragEnd={draggableTab ? () => setDragging(false) : undefined}
      >
        {showIndicator && ctx ? (
          ctx.animation === "none" || reduceMotion ? (
            <span
              className={cn("dsn-tabs-indicator", `dsn-tabs-indicator--${ctx.variant}`)}
              aria-hidden
            />
          ) : (
            <m.span
              layoutId={`dsn-tabs-indicator-${ctx.indicatorId}`}
              className={cn("dsn-tabs-indicator", `dsn-tabs-indicator--${ctx.variant}`)}
              transition={indicatorTransition(ctx.animation, reduceMotion)}
              aria-hidden
            />
          )
        ) : null}
        <span className="dsn-tabs-trigger-inner">
          {loading || (ctx?.loading && active) ? (
            <Loader2 aria-hidden className="dsn-tabs-spinner" />
          ) : icon ? (
            <span className="dsn-tabs-trigger-icon" aria-hidden={children ? true : undefined}>
              {icon}
            </span>
          ) : null}
          {children ? <span className="dsn-tabs-trigger-label">{children}</span> : null}
          {badge !== undefined && badge !== null ? (
            <span className="dsn-tabs-badge">{badge}</span>
          ) : null}
        </span>
        {closable ? (
          <span
            role="button"
            className="dsn-tabs-close"
            aria-label={closeLabel}
            tabIndex={-1}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onClose?.(event);
            }}
            onPointerDown={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                event.stopPropagation();
                onClose?.(event);
              }
            }}
          >
            <X aria-hidden className="dsn-tabs-close-icon" />
          </span>
        ) : null}
      </TabsPrimitive.Trigger>
    );
  },
);
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

export type TabsContentProps = React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>;

export const TabsContent = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Content>,
  TabsContentProps
>(({ className, ...props }, ref) => {
  const ctx = useTabsContext(true);
  const dir = ctx?.direction ?? 1;
  const animation = ctx?.animation ?? "spring";

  return (
    <TabsPrimitive.Content
      ref={ref}
      data-slot="tabs-content"
      data-dir={dir >= 0 ? "forward" : "back"}
      data-animation={animation}
      className={cn("dsn-tabs-content", className)}
      {...props}
    />
  );
});
TabsContent.displayName = TabsPrimitive.Content.displayName;
