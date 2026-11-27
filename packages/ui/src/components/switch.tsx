"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@dsnewline/utils";

export type SwitchProps = Omit<React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>, "onCheckedChange"> & {
  size?: "sm" | "md" | "lg";
  /** Locked: value stays visible, toggle blocked (unlike faded disabled). */
  locked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

export const Switch = React.forwardRef<React.ComponentRef<typeof SwitchPrimitive.Root>, SwitchProps>(
  ({ className, size = "md", locked = false, disabled, onCheckedChange, ...props }, ref) => {
    const isDisabled = Boolean(disabled);
    const blockToggle = isDisabled || locked;

    return (
      <SwitchPrimitive.Root
        ref={ref}
        data-slot="switch"
        data-size={size}
        data-locked={locked || undefined}
        disabled={blockToggle}
        aria-disabled={blockToggle || undefined}
        className={cn("dsn-switch", className)}
        onCheckedChange={(value) => {
          if (blockToggle) return;
          onCheckedChange?.(value);
        }}
        {...props}
      >
        <SwitchPrimitive.Thumb data-slot="switch-thumb" className="dsn-switch-thumb" />
      </SwitchPrimitive.Root>
    );
  },
);
Switch.displayName = "Switch";
