import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@dsnewline/utils";

const badgeVariants = cva(
  [
    "inline-flex items-center gap-1 rounded-[var(--radius-sm)] border px-2 py-0.5",
    "text-[length:var(--font-size-xs)] font-medium whitespace-nowrap",
    "transition-colors duration-[var(--duration-fast)]",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "border-transparent bg-[var(--primary)] text-[var(--primary-foreground)]",
        secondary: "border-transparent bg-[var(--secondary)] text-[var(--secondary-foreground)]",
        outline: "border-[var(--border)] text-[var(--foreground)]",
        success: "border-transparent bg-[var(--success)] text-[var(--success-foreground)]",
        warning: "border-transparent bg-[var(--warning)] text-[var(--warning-foreground)]",
        destructive:
          "border-transparent bg-[var(--destructive)] text-[var(--destructive-foreground)]",
        info: "border-transparent bg-[var(--info)] text-[var(--info-foreground)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type BadgeProps = React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { badgeVariants };
