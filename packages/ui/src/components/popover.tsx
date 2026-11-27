"use client";

import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { cn } from "@dsnewline/utils";

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverAnchor = PopoverPrimitive.Anchor;
export const PopoverPortal = PopoverPrimitive.Portal;

export const PopoverContent = React.forwardRef<
  React.ComponentRef<typeof PopoverPrimitive.Content>,
  React.ComponentProps<typeof PopoverPrimitive.Content>
>(({ className, align = "start", sideOffset = 6, style, ...props }, ref) => (
  <PopoverPortal>
    <PopoverPrimitive.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      data-slot="popover-content"
      className={cn(
        "z-[var(--z-popover)] w-[var(--radix-popover-trigger-width)] min-w-[220px] overflow-hidden",
        "rounded-[var(--radius)] border border-border bg-popover p-0 text-popover-foreground shadow-[var(--shadow-md)]",
        "outline-none",
        className,
      )}
      style={{
        backgroundColor: "var(--popover)",
        color: "var(--popover-foreground)",
        ...style,
      }}
      {...props}
    />
  </PopoverPortal>
));
PopoverContent.displayName = "PopoverContent";
