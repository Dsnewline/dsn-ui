"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2, X } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";

const badgeVariants = cva("dsn-badge", {
  variants: {
    variant: {
      default: "",
      secondary: "",
      outline: "",
      success: "",
      warning: "",
      destructive: "",
      info: "",
    },
    size: {
      sm: "",
      md: "",
      lg: "",
    },
    appearance: {
      solid: "",
      soft: "",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
    appearance: "solid",
  },
});

export type BadgeProps = Omit<React.ComponentProps<"span">, "children"> &
  VariantProps<typeof badgeVariants> & {
    children?: React.ReactNode;
    /** Leading icon / content */
    before?: React.ReactNode;
    /** Trailing icon / content */
    after?: React.ReactNode;
    /** Show spinner instead of before */
    loading?: boolean;
    /** Status dot before label */
    dot?: boolean;
    /** Removable chip — shows X */
    onRemove?: () => void;
    removeLabel?: string;
  };

export function Badge({
  className,
  variant = "default",
  size = "md",
  appearance = "solid",
  before,
  after,
  loading = false,
  dot = false,
  onRemove,
  removeLabel = "Remove",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-variant={variant ?? "default"}
      data-size={size ?? "md"}
      data-appearance={appearance ?? "solid"}
      data-loading={loading || undefined}
      data-dot={dot || undefined}
      className={cn(badgeVariants({ variant, size, appearance }), className)}
      {...props}
    >
      {dot ? <span className="dsn-badge-dot" aria-hidden /> : null}
      {loading ? (
        <Loader2 data-slot="spinner" className="dsn-badge-spinner" aria-hidden />
      ) : before ? (
        <span className="dsn-badge-icon" data-slot="badge-before">
          {before}
        </span>
      ) : null}
      {children != null && children !== false ? (
        <span className="dsn-badge-label">{children}</span>
      ) : null}
      {!loading && after ? (
        <span className="dsn-badge-icon" data-slot="badge-after">
          {after}
        </span>
      ) : null}
      {onRemove ? (
        <button
          type="button"
          className="dsn-badge-remove"
          aria-label={removeLabel}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
        >
          <X aria-hidden />
        </button>
      ) : null}
    </span>
  );
}

export { badgeVariants };
