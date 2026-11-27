"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { m, type HTMLMotionProps } from "motion/react";
import { Loader2 } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { dsnTransition } from "../motion/presets";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "rounded-md text-sm font-medium",
    "transition-[background-color,border-color,color,box-shadow,opacity,transform]",
    "duration-150 ease-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
    "cursor-pointer select-none",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-xs hover:opacity-90",
        secondary: "bg-secondary text-secondary-foreground hover:bg-accent",
        outline:
          "border border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
        ghost: "bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
        destructive: "bg-destructive text-destructive-foreground shadow-xs hover:opacity-90",
        link: "bg-transparent text-foreground underline-offset-4 hover:underline p-0 h-auto shadow-none",
      },
      size: {
        sm: "h-8 px-3 text-xs [&_svg]:size-3.5",
        md: "h-9 px-3.5 text-sm",
        lg: "h-10 px-4 text-base [&_svg]:size-4",
        icon: "size-9 p-0",
        "icon-sm": "size-8 p-0 [&_svg]:size-3.5",
        "icon-lg": "size-10 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

type MotionButtonProps = Omit<
  HTMLMotionProps<"button">,
  "children" | "disabled" | "className" | "ref"
>;

export type ButtonProps = MotionButtonProps &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    loading?: boolean;
    /** Content before the label (usually an icon) */
    before?: React.ReactNode;
    /** Content after the label (icon, counter, etc.) */
    after?: React.ReactNode;
    children?: React.ReactNode;
    className?: string;
    disabled?: boolean;
  };

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      disabled,
      before,
      after,
      children,
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;
    const isIconSize = size === "icon" || size === "icon-sm" || size === "icon-lg";
    const iconOnly = isIconSize || (!children && Boolean(before || after));
    const resolvedSize = iconOnly && !isIconSize ? "icon" : size;
    const classes = cn(
      buttonVariants({ variant, size: resolvedSize }),
      loading && "[&_svg:not([data-slot=spinner])]:hidden",
      className,
    );

    const body = (
      <>
        {loading ? <Loader2 data-slot="spinner" className="animate-spin" aria-hidden /> : before}
        {loading && iconOnly ? null : (
          <>
            {children}
            {after}
          </>
        )}
      </>
    );

    if (asChild) {
      return (
        <Slot
          ref={ref}
          data-slot="button"
          data-variant={variant ?? "default"}
          data-size={resolvedSize ?? "md"}
          data-loading={loading || undefined}
          className={classes}
          aria-disabled={isDisabled ? true : undefined}
          aria-busy={loading || undefined}
          {...(props as React.ComponentPropsWithoutRef<"button">)}
        >
          {children}
        </Slot>
      );
    }

    return (
      <m.button
        ref={ref}
        type="button"
        data-slot="button"
        data-variant={variant ?? "default"}
        data-size={resolvedSize ?? "md"}
        data-loading={loading || undefined}
        className={classes}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        whileHover={variant === "link" || isDisabled ? undefined : { y: -1 }}
        whileTap={variant === "link" || isDisabled ? undefined : { scale: 0.97 }}
        transition={dsnTransition.fast}
        {...props}
      >
        {body}
      </m.button>
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
