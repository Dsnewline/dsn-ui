"use client";

import * as React from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { cn } from "@dsnewline/utils";

export const separatorVariants = [
  "default",
  "vertical",
  "dashed",
  "dotted",
  "double",
  "gradient",
  "fade",
  "text",
  "icon",
  "badge",
  "section",
  "date",
  "unread",
  "inset",
  "glow",
] as const;

export type SeparatorVariant = (typeof separatorVariants)[number];

const contentVariants = new Set<SeparatorVariant>([
  "text",
  "icon",
  "badge",
  "section",
  "date",
  "unread",
]);

export type SeparatorProps = React.ComponentProps<typeof SeparatorPrimitive.Root> & {
  variant?: SeparatorVariant;
  /** Middle content for text, badge, section, date, and unread. A string becomes the accessible name. */
  label?: React.ReactNode;
  /** Graphic for the icon variant. */
  icon?: React.ReactNode;
  /** Counter for the badge and unread variants. */
  count?: number;
};

function nodeText(node: React.ReactNode): string | undefined {
  if (typeof node === "string") {
    const value = node.trim();
    return value.length > 0 ? value : undefined;
  }
  if (typeof node === "number") return String(node);
  return undefined;
}

function hasContent(node: React.ReactNode): boolean {
  if (node == null || node === false) return false;
  if (typeof node === "string") return node.trim().length > 0;
  return true;
}

function resolveVariant(
  variant: SeparatorVariant,
  label: React.ReactNode,
  icon: React.ReactNode,
  count: number | undefined,
  children: React.ReactNode,
): SeparatorVariant {
  if (variant !== "default") return variant;
  if (icon != null) return "icon";
  if (count != null) return "badge";
  if (hasContent(label) || hasContent(children)) return "text";
  return "default";
}

function accessibleName(
  variant: SeparatorVariant,
  label: React.ReactNode,
  children: React.ReactNode,
  count: number | undefined,
): string | undefined {
  const base = nodeText(label) ?? (variant === "icon" ? undefined : nodeText(children));
  if (variant === "badge") return base ?? (count != null ? String(count) : undefined);
  if (variant === "unread" && count != null) return base ? `${base}, ${count}` : String(count);
  return base;
}

export const Separator = React.forwardRef<
  React.ComponentRef<typeof SeparatorPrimitive.Root>,
  SeparatorProps
>(function Separator(
  {
    className,
    orientation: orientationProp = "horizontal",
    decorative: decorativeProp,
    variant = "default",
    label,
    icon,
    count,
    children,
    ...props
  },
  ref,
) {
  const resolved = resolveVariant(variant, label, icon, count, children);
  const orientation = resolved === "vertical" ? "vertical" : orientationProp;
  const content = contentVariants.has(resolved);
  const name = accessibleName(resolved, label, children, count);
  const decorative = decorativeProp ?? (!content || (resolved === "icon" && name == null));
  const labelled = name != null;

  let middle: React.ReactNode = null;
  if (resolved === "icon") {
    const node = icon ?? children;
    if (node != null && node !== false) {
      middle = (
        <span className="dsn-separator-icon" data-slot="separator-icon" aria-hidden>
          {node}
        </span>
      );
    }
  } else if (resolved === "badge") {
    const node = label ?? children ?? count;
    if (node != null && node !== false && node !== "") {
      middle = (
        <span
          className="dsn-separator-badge"
          data-slot="separator-badge"
          aria-hidden={labelled || undefined}
        >
          {node}
        </span>
      );
    }
  } else if (resolved === "date") {
    const node = label ?? children;
    if (node != null && node !== false && node !== "") {
      middle = (
        <span
          className="dsn-separator-chip"
          data-slot="separator-chip"
          aria-hidden={labelled || undefined}
        >
          {node}
        </span>
      );
    }
  } else if (content) {
    const node = label ?? children;
    const showLabel = node != null && node !== false && node !== "";
    if (showLabel || (resolved === "unread" && count != null)) {
      middle = (
        <span
          className="dsn-separator-label"
          data-slot="separator-label"
          aria-hidden={labelled || undefined}
        >
          {showLabel ? node : null}
          {resolved === "unread" && count != null ? (
            <span className="dsn-separator-count">{count}</span>
          ) : null}
        </span>
      );
    }
  }

  const lined = content && resolved !== "date";

  return (
    <SeparatorPrimitive.Root
      ref={ref}
      data-slot="separator"
      data-variant={resolved}
      data-content={content ? "true" : undefined}
      decorative={decorative}
      orientation={orientation}
      aria-label={decorative ? undefined : name}
      className={cn("dsn-separator", className)}
      {...props}
    >
      {lined ? <span className="dsn-separator-rule" aria-hidden /> : null}
      {middle}
      {lined ? <span className="dsn-separator-rule" aria-hidden /> : null}
    </SeparatorPrimitive.Root>
  );
});
Separator.displayName = "Separator";
