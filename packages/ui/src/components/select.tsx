"use client";

import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown, ChevronUp, X } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";

export const Select = SelectPrimitive.Root;
export const SelectGroup = SelectPrimitive.Group;
export const SelectValue = SelectPrimitive.Value;

export type SelectTriggerProps = React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "md" | "lg";
  /** Filled surface background */
  filled?: boolean;
  /** Locked — looks active, no open */
  locked?: boolean;
  /** Leading icon / avatar in trigger */
  before?: React.ReactNode;
  /** Show clear (X) when value present */
  clearable?: boolean;
  onClear?: () => void;
  clearLabel?: string;
};

export const SelectTrigger = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Trigger>,
  SelectTriggerProps
>(
  (
    {
      className,
      children,
      size = "md",
      filled = false,
      locked = false,
      before,
      clearable = false,
      onClear,
      clearLabel = "Clear",
      disabled,
      ...props
    },
    ref,
  ) => {
    const block = Boolean(disabled || locked);

    return (
      <SelectPrimitive.Trigger
        ref={ref}
        data-slot="select-trigger"
        data-size={size}
        data-filled={filled || undefined}
        data-locked={locked || undefined}
        disabled={block}
        aria-disabled={block || undefined}
        className={cn("dsn-select-trigger", className)}
        {...props}
      >
        {before ? <span className="dsn-select-before">{before}</span> : null}
        <span className="dsn-select-value">{children}</span>
        {clearable ? (
          <span
            role="button"
            tabIndex={-1}
            className="dsn-select-clear"
            aria-label={clearLabel}
            data-slot="select-clear"
            onPointerDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onClear?.();
            }}
          >
            <X aria-hidden />
          </span>
        ) : null}
        <SelectPrimitive.Icon asChild>
          <ChevronDown className="dsn-select-chevron" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
    );
  },
);
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

export const SelectScrollUpButton = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    data-slot="select-scroll-up"
    className={cn("dsn-select-scroll-btn", className)}
    {...props}
  >
    <ChevronUp className="size-4" />
  </SelectPrimitive.ScrollUpButton>
));
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;

export const SelectScrollDownButton = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    data-slot="select-scroll-down"
    className={cn("dsn-select-scroll-btn", className)}
    {...props}
  >
    <ChevronDown className="size-4" />
  </SelectPrimitive.ScrollDownButton>
));
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;

<<<<<<< HEAD
const selectScrollScope =
  'body[data-scroll-locked="1"]:has([data-dsn-select-scroll][data-state="open"]):not(:has([data-slot="dialog-content"][data-state="open"], dialog[open]))';

export const SelectContent = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", style, ...props }, ref) => {
  const [content, setContent] = React.useState<HTMLDivElement | null>(null);
  const contentRef = React.useCallback((node: HTMLDivElement | null) => {
    setContent(node);
    if (typeof ref === "function") {
      const cleanup = (ref as (value: HTMLDivElement | null) => void | (() => void))(node);
      if (typeof cleanup === "function") {
        return () => {
          setContent(null);
          cleanup();
        };
      }
    } else if (ref) {
      ref.current = node;
    }
  }, [ref]);

  React.useEffect(() => {
    if (!content) return;
    const doc = content.ownerDocument;
    const allowOutsideScroll = (event: Event) => {
      // Radix cancels outside scroll at document bubble phase. Keep the browser's
      // default gesture for a standalone Select, without unlocking a parent modal.
      if (doc.body.matches(selectScrollScope) && !event.composedPath().includes(content)) {
        event.stopPropagation();
      }
    };
    const options = { capture: true, passive: true };
    doc.addEventListener("wheel", allowOutsideScroll, options);
    doc.addEventListener("touchmove", allowOutsideScroll, options);
    return () => {
      doc.removeEventListener("wheel", allowOutsideScroll, options);
      doc.removeEventListener("touchmove", allowOutsideScroll, options);
    };
  }, [content]);

  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        ref={contentRef}
        data-slot="select-content"
        data-dsn-select-scroll=""
        className={cn("dsn-select-content", className)}
        style={{
          backgroundColor: "var(--popover)",
          color: "var(--popover-foreground)",
          ...style,
        }}
        position={position}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          className={cn(
            "dsn-scroll dsn-select-viewport",
            position === "popper" &&
              "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]",
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
});
=======
export const SelectContent = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", style, ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      data-slot="select-content"
      className={cn("dsn-select-content", className)}
      style={{
        backgroundColor: "var(--popover)",
        color: "var(--popover-foreground)",
        ...style,
      }}
      position={position}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.Viewport
        className={cn(
          "dsn-scroll dsn-select-viewport",
          position === "popper" &&
            "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]",
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      <SelectScrollDownButton />
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
));
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
SelectContent.displayName = SelectPrimitive.Content.displayName;

export const SelectLabel = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    data-slot="select-label"
    className={cn("dsn-select-label", className)}
    {...props}
  />
));
SelectLabel.displayName = SelectPrimitive.Label.displayName;

export const SelectItem = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item> & {
    before?: React.ReactNode;
  }
>(({ className, children, before, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    data-slot="select-item"
    className={cn("dsn-select-item", className)}
    {...props}
  >
    <span className="dsn-select-item-check">
      <SelectPrimitive.ItemIndicator>
        <Check className="size-4" />
      </SelectPrimitive.ItemIndicator>
    </span>
    {before ? <span className="dsn-select-item-before">{before}</span> : null}
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
));
SelectItem.displayName = SelectPrimitive.Item.displayName;

export const SelectSeparator = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    data-slot="select-separator"
    className={cn("dsn-select-separator", className)}
    {...props}
  />
));
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;
