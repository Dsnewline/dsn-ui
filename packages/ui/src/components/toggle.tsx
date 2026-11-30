"use client";

import * as React from "react";
import * as TogglePrimitive from "@radix-ui/react-toggle";
import { Loader2 } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";

export type ToggleProps = React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root> & {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "outline";
  loading?: boolean;
  fullWidth?: boolean;
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
};

export const Toggle = React.forwardRef<
  React.ComponentRef<typeof TogglePrimitive.Root>,
  ToggleProps
>(
  (
    {
      asChild,
      children,
      className,
      disabled,
      endContent,
      fullWidth,
      loading,
      size = "md",
      startContent,
      variant = "default",
      ...props
    },
    ref,
  ) => (
    <TogglePrimitive.Root
      ref={ref}
      asChild={asChild}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      data-slot="toggle"
      data-size={size}
      data-variant={variant}
      data-full-width={fullWidth || undefined}
      className={cn("dsn-toggle", className)}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {loading ? <Loader2 aria-hidden className="dsn-toggle-spinner" /> : startContent}
          {children}
          {endContent}
        </>
      )}
    </TogglePrimitive.Root>
  ),
);
Toggle.displayName = TogglePrimitive.Root.displayName;
