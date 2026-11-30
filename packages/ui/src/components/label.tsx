"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
<<<<<<< HEAD
import { AlertCircle, AlertTriangle, CheckCircle2, Info, Loader2 } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Badge } from "./badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";

export type LabelSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
export type LabelWeight = "normal" | "medium" | "semibold" | "bold";
export type LabelVariant = "default" | "muted" | "subtle" | "strong" | "uppercase";
export type LabelStatus = "default" | "success" | "warning" | "error" | "info";
export type LabelIndicatorPosition = "start" | "end";
export type LabelAlign = "start" | "center" | "end";
export type LabelJustify = "start" | "between" | "end";
export type LabelOrientation = "horizontal" | "vertical" | "inline";
export type LabelLocale = "en" | "ru";

const REQUIRED_TEXT: Record<LabelLocale, string> = {
  en: "Required",
  ru: "Обязательно",
};

const OPTIONAL_TEXT: Record<LabelLocale, string> = {
  en: "Optional",
  ru: "Необязательно",
};

function resolveLocale(locale?: string): LabelLocale {
  if (!locale) return "en";
  return locale.toLowerCase().startsWith("ru") ? "ru" : "en";
}

export type LabelProps = Omit<React.ComponentProps<typeof LabelPrimitive.Root>, "color"> & {
  size?: LabelSize;
  weight?: LabelWeight;
  variant?: LabelVariant;
  status?: LabelStatus;
  required?: boolean;
  optional?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  loading?: boolean;
  requiredIndicator?: React.ReactNode;
  optionalText?: React.ReactNode;
  indicatorPosition?: LabelIndicatorPosition;
  hideRequiredIndicator?: boolean;
  locale?: string;
  icon?: React.ReactNode;
  endIcon?: React.ReactNode;
  description?: React.ReactNode;
  tooltip?: React.ReactNode;
  help?: React.ReactNode;
  badge?: React.ReactNode;
  action?: React.ReactNode;
  counter?: React.ReactNode;
  statusIcon?: boolean | React.ReactNode;
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
  orientation?: LabelOrientation;
  align?: LabelAlign;
  justify?: LabelJustify;
  gap?: number | string;
  fullWidth?: boolean;
  truncate?: boolean;
  maxLines?: number;
  labelWidth?: number | string;
  descriptionPosition?: "below" | "end";
  visuallyHidden?: boolean;
  floating?: boolean;
};

function defaultStatusIcon(status: LabelStatus) {
  switch (status) {
    case "success":
      return <CheckCircle2 aria-hidden />;
    case "warning":
      return <AlertTriangle aria-hidden />;
    case "error":
      return <AlertCircle aria-hidden />;
    case "info":
      return <Info aria-hidden />;
    default:
      return null;
  }
}
=======
import { cn } from "@dsnewline/utils";

export type LabelProps = React.ComponentProps<typeof LabelPrimitive.Root>;
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f

export const Label = React.forwardRef<
  React.ComponentRef<typeof LabelPrimitive.Root>,
  LabelProps
<<<<<<< HEAD
>(function Label(
  {
    className,
    style,
    children,
    size = "md",
    weight = "medium",
    variant = "default",
    status = "default",
    required = false,
    optional = false,
    disabled = false,
    readOnly = false,
    loading = false,
    requiredIndicator,
    optionalText,
    indicatorPosition = "end",
    hideRequiredIndicator = false,
    locale,
    icon,
    endIcon,
    description,
    tooltip,
    help,
    badge,
    action,
    counter,
    statusIcon,
    startContent,
    endContent,
    orientation = "vertical",
    align = "start",
    justify = "start",
    gap,
    fullWidth = false,
    truncate = false,
    maxLines,
    labelWidth,
    descriptionPosition = "below",
    visuallyHidden = false,
    floating = false,
    htmlFor,
    id,
    ...props
  },
  ref,
) {
  const loc = resolveLocale(locale);
  const showRequired = required && !hideRequiredIndicator;
  const showOptional = optional && !required;
  const resolvedRequired =
    requiredIndicator ?? <span className="dsn-label-required" aria-hidden>*</span>;
  const resolvedOptional =
    optionalText ?? <span className="dsn-label-optional">{OPTIONAL_TEXT[loc]}</span>;

  const resolvedStatusIcon =
    statusIcon === true
      ? defaultStatusIcon(status)
      : statusIcon === false
        ? null
        : (statusIcon ?? (status !== "default" ? defaultStatusIcon(status) : null));

  const tip = tooltip ?? help;

  const indicatorStart = indicatorPosition === "start" && (
    <>
      {showRequired ? resolvedRequired : null}
      {showOptional ? resolvedOptional : null}
    </>
  );
  const indicatorEnd = indicatorPosition === "end" && (
    <>
      {showRequired ? resolvedRequired : null}
      {showOptional ? resolvedOptional : null}
    </>
  );

  const labelStyle: React.CSSProperties = {
    ...style,
    ...(gap != null ? { ["--dsn-label-gap" as string]: typeof gap === "number" ? `${gap}px` : gap } : null),
    ...(labelWidth != null
      ? { ["--dsn-label-width" as string]: typeof labelWidth === "number" ? `${labelWidth}px` : labelWidth }
      : null),
    ...(maxLines != null ? { ["--dsn-label-lines" as string]: String(maxLines) } : null),
  };

  const hasChrome =
    Boolean(
      icon ||
        endIcon ||
        description ||
        tip ||
        badge ||
        action ||
        counter ||
        loading ||
        startContent ||
        endContent ||
        resolvedStatusIcon ||
        fullWidth ||
        orientation !== "vertical" ||
        floating,
    ) ||
    justify !== "start" ||
    align !== "start";

  const labelNode = (
    <LabelPrimitive.Root
      ref={ref}
      id={id}
      htmlFor={htmlFor}
      data-slot="label"
      data-size={size}
      data-weight={weight}
      data-variant={variant}
      data-status={status}
      data-disabled={disabled || undefined}
      data-readonly={readOnly || undefined}
      data-loading={loading || undefined}
      data-required={required || undefined}
      data-optional={showOptional || undefined}
      data-floating={floating || undefined}
      data-truncate={truncate || undefined}
      data-multiline={maxLines && maxLines > 1 ? "" : undefined}
      data-visually-hidden={visuallyHidden || undefined}
      className={cn("dsn-label", !hasChrome && className)}
      style={!hasChrome ? labelStyle : undefined}
      {...props}
    >
      {indicatorStart}
      {startContent}
      {icon ? <span className="dsn-label-icon" aria-hidden>{icon}</span> : null}
      <span className="dsn-label-text">{children}</span>
      {loading ? (
        <span className="dsn-label-loading" aria-hidden>
          <Loader2 className="animate-spin" />
        </span>
      ) : null}
      {resolvedStatusIcon ? (
        <span className="dsn-label-status-icon" aria-hidden>
          {resolvedStatusIcon}
        </span>
      ) : null}
      {endIcon ? <span className="dsn-label-icon is-end" aria-hidden>{endIcon}</span> : null}
      {indicatorEnd}
      {endContent}
    </LabelPrimitive.Root>
  );

  if (visuallyHidden && !hasChrome) {
    return labelNode;
  }

  if (!hasChrome) {
    return labelNode;
  }

  const aside = (
    <>
      {typeof badge === "string" || typeof badge === "number" ? (
        <Badge size="sm" appearance="soft" className="dsn-label-badge">
          {badge}
        </Badge>
      ) : (
        badge
      )}
      {counter != null ? <span className="dsn-label-counter">{counter}</span> : null}
      {tip ? (
        <TooltipProvider delayDuration={200}>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                className="dsn-label-help"
                aria-label={loc === "ru" ? "Справка" : "Help"}
              >
                <Info aria-hidden />
              </button>
            </TooltipTrigger>
            <TooltipContent size="sm">{tip}</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ) : null}
      {action}
    </>
  );

  const descriptionNode = description ? (
    <p
      data-slot="label-description"
      className="dsn-label-description"
      id={id ? `${id}-description` : undefined}
    >
      {description}
    </p>
  ) : null;

  return (
    <div
      data-slot="label-root"
      data-orientation={orientation}
      data-align={align}
      data-justify={justify}
      data-full-width={fullWidth || undefined}
      data-floating={floating || undefined}
      data-disabled={disabled || undefined}
      className={cn("dsn-label-root", className)}
      style={labelStyle}
    >
      <div className="dsn-label-row">
        {labelNode}
        {aside}
      </div>
      {descriptionPosition === "below" ? descriptionNode : null}
      {descriptionPosition === "end" ? (
        <div className="dsn-label-end-meta">{descriptionNode}</div>
      ) : null}
    </div>
  );
});

Label.displayName = "Label";

export { REQUIRED_TEXT, OPTIONAL_TEXT, resolveLocale };
=======
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    data-slot="label"
    className={cn(
      "text-[length:var(--font-size-sm)] font-medium leading-none text-[var(--foreground)]",
      "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
Label.displayName = "Label";
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
