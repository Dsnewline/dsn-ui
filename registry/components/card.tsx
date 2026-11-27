"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";

export type CardProps = React.ComponentProps<"div"> & {
  /** Density / padding for slots */
  size?: "sm" | "md" | "lg";
  /** Surface style */
  variant?: "default" | "outline" | "soft" | "ghost";
  /** Lift + border on hover */
  hoverable?: boolean;
  /**
   * Media interaction:
   * - `overlay` — text fades over photo on hover
   * - `flip` — 3D flip to the back face on hover
   */
  effect?: "overlay" | "flip";
};

export function Card({
  className,
  size = "md",
  variant = "default",
  hoverable = false,
  effect,
  ...props
}: CardProps) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-variant={variant}
      data-hoverable={hoverable || undefined}
      data-effect={effect || undefined}
      className={cn("dsn-card", className)}
      {...props}
    />
  );
}

/** Top-right slot inside header (badge, menu, button). */
export function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="card-action" className={cn("dsn-card-action", className)} {...props} />
  );
}

export function CardHeader({ className, children, ...props }: React.ComponentProps<"div">) {
  const items = React.Children.toArray(children);
  const actions = items.filter(
    (child) => React.isValidElement(child) && child.type === CardAction,
  );
  const main = items.filter(
    (child) => !(React.isValidElement(child) && child.type === CardAction),
  );

  return (
    <div data-slot="card-header" className={cn("dsn-card-header", className)} {...props}>
      <div className="dsn-card-header-main">{main}</div>
      {actions.length > 0 ? <div className="dsn-card-header-aside">{actions}</div> : null}
    </div>
  );
}

export function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3 data-slot="card-title" className={cn("dsn-card-title", className)} {...props} />
  );
}

export function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn("dsn-card-description", className)}
      {...props}
    />
  );
}

/** Full-bleed media strip (image / map / chart). Place before header or content. */
export function CardMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="card-media" className={cn("dsn-card-media", className)} {...props} />
  );
}

/**
 * Overlay copy on media — fades in on hover when Card has `effect="overlay"`,
 * or always when placed without effect (static caption).
 */
export function CardOverlay({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="card-overlay" className={cn("dsn-card-overlay", className)} {...props} />
  );
}

/** Front face for `effect="flip"`. */
export function CardFace({
  className,
  side = "front",
  ...props
}: React.ComponentProps<"div"> & { side?: "front" | "back" }) {
  return (
    <div
      data-slot="card-face"
      data-side={side}
      className={cn("dsn-card-face", className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="card-content" className={cn("dsn-card-content", className)} {...props} />
  );
}

export function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="card-footer" className={cn("dsn-card-footer", className)} {...props} />
  );
}
