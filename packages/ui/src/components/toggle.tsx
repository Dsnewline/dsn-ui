"use client";

import * as React from "react";
import * as TogglePrimitive from "@radix-ui/react-toggle";
import { cn } from "@dsnewline/utils";

export type ToggleProps = React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root> & {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "outline";
};

export const Toggle = React.forwardRef<React.ComponentRef<typeof TogglePrimitive.Root>, ToggleProps>(
  ({ className, size = "md", variant = "default", ...props }, ref) => (
    <TogglePrimitive.Root
      ref={ref}
      data-slot="toggle"
      data-size={size}
      data-variant={variant}
      className={cn("dsn-toggle", className)}
      {...props}
    />
  ),
);
Toggle.displayName = TogglePrimitive.Root.displayName;