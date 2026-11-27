"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check, Minus } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";

export type CheckboxProps = Omit<React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>, "onCheckedChange"> & {
  size?: "sm" | "md" | "lg";
  /** Locked: visible value, no toggle (unlike faded disabled). */
  locked?: boolean;
  onCheckedChange?: (checked: boolean | "indeterminate") => void;
};

export const Checkbox = React.forwardRef<React.ComponentRef<typeof CheckboxPrimitive.Root>, CheckboxProps>(
  (
    {
      className,
      size = "md",
      locked = false,
      disabled,
      onCheckedChange,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const isDisabled = Boolean(disabled);
    const blockToggle = isDisabled || locked;

    return (
      <CheckboxPrimitive.Root
        ref={ref}
        data-slot="checkbox"
        data-size={size}
        data-locked={locked || undefined}
        disabled={blockToggle}
        aria-disabled={blockToggle || undefined}
        className={cn("dsn-checkbox", className)}
        onCheckedChange={(value) => {
          if (blockToggle) return;
          onCheckedChange?.(value);
        }}
        onKeyDown={onKeyDown}
        {...props}
      >
        <CheckboxPrimitive.Indicator data-slot="checkbox-indicator" className="dsn-checkbox-indicator">
          <Check className="dsn-checkbox-check" strokeWidth={2.5} aria-hidden />
          <Minus className="dsn-checkbox-indeterminate" strokeWidth={2.5} aria-hidden />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
    );
  },
);
Checkbox.displayName = "Checkbox";
