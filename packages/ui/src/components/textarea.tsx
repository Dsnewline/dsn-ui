"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";

export type TextareaProps = Omit<React.ComponentProps<"textarea">, "size"> & {
  label?: string;
  floating?: boolean;
  size?: "sm" | "md" | "lg";
  resize?: "none" | "vertical" | "horizontal" | "both";
  error?: boolean;
};

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      floating = false,
      size = "md",
      resize = "vertical",
      error = false,
      disabled,
      id,
      placeholder,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const isLocked = Boolean(disabled);
    const useFloating = Boolean(floating && label);

    const field = (
      <textarea
        ref={ref}
        id={inputId}
        data-slot="textarea"
        data-size={size}
        data-floating={useFloating || undefined}
        data-resize={resize}
        disabled={isLocked}
        aria-disabled={isLocked || undefined}
        aria-invalid={error || props["aria-invalid"] ? true : undefined}
        placeholder={useFloating ? placeholder || " " : placeholder}
        className={cn("dsn-textarea", !useFloating && !label && className)}
        {...props}
      />
    );

    if (label && !useFloating) {
      return (
        <div
          data-slot="textarea-root"
          data-size={size}
          data-disabled={isLocked || undefined}
          className={cn("dsn-textarea-root", className)}
        >
          <label htmlFor={isLocked ? undefined : inputId} className="dsn-textarea-label">
            {label}
          </label>
          {field}
        </div>
      );
    }

    if (useFloating) {
      return (
        <div
          data-slot="textarea-root"
          data-size={size}
          data-floating=""
          data-disabled={isLocked || undefined}
          className={cn("dsn-textarea-root", className)}
        >
          {field}
          <label
            htmlFor={isLocked ? undefined : inputId}
            data-slot="textarea-floating-label"
            className="dsn-textarea-floating-label"
          >
            {label}
          </label>
        </div>
      );
    }

    return field;
  },
);
Textarea.displayName = "Textarea";