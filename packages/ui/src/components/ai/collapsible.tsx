"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";

type CollapsibleContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  contentId: string;
  disabled: boolean;
};

const CollapsibleContext = React.createContext<CollapsibleContextValue | null>(null);

export type CollapsibleProps = React.ComponentProps<"div"> & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
};

export function Collapsible({
  open,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  className,
  children,
  ...props
}: CollapsibleProps) {
  const [inner, setInner] = React.useState(defaultOpen);
  const isOpen = open ?? inner;
  const contentId = React.useId();
  const setOpen = React.useCallback(
    (next: boolean) => {
      onOpenChange?.(next);
      if (open === undefined) setInner(next);
    },
    [onOpenChange, open],
  );

  const value = React.useMemo(
    () => ({ open: isOpen, setOpen, contentId, disabled }),
    [contentId, disabled, isOpen, setOpen],
  );

  return (
    <CollapsibleContext.Provider value={value}>
      <div
        data-slot="collapsible"
        data-state={isOpen ? "open" : "closed"}
        className={cn(className)}
        {...props}
      >
        {children}
      </div>
    </CollapsibleContext.Provider>
  );
}

function useCollapsible() {
  const ctx = React.useContext(CollapsibleContext);
  if (!ctx) throw new Error("CollapsibleTrigger/Content must be used within Collapsible.");
  return ctx;
}

export function CollapsibleTrigger({
  className,
  children,
  onClick,
  ...props
}: React.ComponentProps<"button">) {
  const { open, setOpen, contentId, disabled } = useCollapsible();
  return (
    <button
      type="button"
      data-slot="collapsible-trigger"
      data-state={open ? "open" : "closed"}
      aria-expanded={open}
      aria-controls={contentId}
      disabled={disabled || props.disabled}
      className={cn(className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setOpen(!open);
      }}
      {...props}
    >
      {children}
    </button>
  );
}

export function CollapsibleContent({
  className,
  children,
  forceMount,
  ...props
}: React.ComponentProps<"div"> & { forceMount?: boolean }) {
  const { open, contentId } = useCollapsible();
  if (!open && !forceMount) return null;
  return (
    <div
      id={contentId}
      data-slot="collapsible-content"
      data-state={open ? "open" : "closed"}
      hidden={!open || undefined}
      className={cn(className)}
      {...props}
    >
      {children}
    </div>
  );
}
