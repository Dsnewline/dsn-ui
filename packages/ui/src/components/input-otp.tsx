"use client";

import * as React from "react";
import { OTPInput, OTPInputContext } from "input-otp";
import { cn } from "@dsnewline/utils";

export type InputOTPProps = React.ComponentProps<typeof OTPInput> & {
  size?: "sm" | "md" | "lg";
};

export const InputOTP = React.forwardRef<React.ComponentRef<typeof OTPInput>, InputOTPProps>(
  ({ className, containerClassName, size = "md", ...props }, ref) => (
    <OTPInput
      ref={ref}
      data-slot="input-otp"
      data-size={size}
      containerClassName={cn("dsn-input-otp", className, containerClassName)}
      {...props}
    />
  ),
);
InputOTP.displayName = "InputOTP";

export type InputOTPGroupProps = React.ComponentProps<"div">;

export function InputOTPGroup({ className, ...props }: InputOTPGroupProps) {
  return <div data-slot="input-otp-group" className={cn("dsn-input-otp-group", className)} {...props} />;
}

export type InputOTPSlotProps = React.ComponentProps<"div"> & {
  index: number;
};

export function InputOTPSlot({ index, className, ...props }: InputOTPSlotProps) {
  const ctx = React.useContext(OTPInputContext);
  const slot = ctx.slots[index];

  if (!slot) return null;

  return (
    <div
      data-slot="input-otp-slot"
      data-active={slot.isActive || undefined}
      className={cn("dsn-input-otp-slot", slot.isActive && "is-active", className)}
      {...props}
    >
      {slot.char ?? slot.placeholderChar}
      {slot.hasFakeCaret ? <span className="dsn-input-otp-caret" aria-hidden /> : null}
    </div>
  );
}

export function InputOTPSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="separator"
      data-slot="input-otp-separator"
      className={cn("dsn-input-otp-separator", className)}
      {...props}
    >
      <span aria-hidden>–</span>
    </div>
  );
}
