"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";
import {
  Label,
  type LabelProps,
  type LabelSize,
  type LabelStatus,
  resolveLocale,
  REQUIRED_TEXT,
} from "./label";

export type FieldOrientation = "vertical" | "horizontal";
export type FieldStatus = LabelStatus;
export type FieldSize = LabelSize;
export type FieldFloatingAnimation = "slide" | "scale" | "fade" | "none";

type FieldContextValue = {
  id: string;
  controlId: string;
  descriptionId: string;
  errorId: string;
  successId: string;
  warningId: string;
  counterId: string;
  required: boolean;
  disabled: boolean;
  readOnly: boolean;
  invalid: boolean;
  status: FieldStatus;
  size: FieldSize;
  orientation: FieldOrientation;
  locale: string;
  floating: boolean;
  floatingAnimation: FieldFloatingAnimation;
  focused: boolean;
  filled: boolean;
  setFocused: (v: boolean) => void;
  setFilled: (v: boolean) => void;
};

const FieldContext = React.createContext<FieldContextValue | null>(null);

export function useField() {
  const ctx = React.useContext(FieldContext);
  if (!ctx) {
    throw new Error("useField must be used within <Field>");
  }
  return ctx;
}

function useFieldOptional() {
  return React.useContext(FieldContext);
}

export type FieldProps = React.ComponentProps<"div"> & {
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  status?: FieldStatus;
  size?: FieldSize;
  orientation?: FieldOrientation;
  locale?: string;
  floating?: boolean;
  floatingAnimation?: FieldFloatingAnimation;
  labelWidth?: number | string;
  gap?: number | string;
};

export function Field({
  className,
  style,
  required = false,
  disabled = false,
  readOnly = false,
  invalid = false,
  status = "default",
  size = "md",
  orientation = "vertical",
  locale = "en",
  floating = false,
  floatingAnimation = "slide",
  labelWidth,
  gap,
  children,
  ...props
}: FieldProps) {
  const reactId = React.useId();
  const id = reactId.replace(/:/g, "");
  const [focused, setFocused] = React.useState(false);
  const [filled, setFilled] = React.useState(false);

  const resolvedStatus: FieldStatus = invalid ? "error" : status;

  const value = React.useMemo<FieldContextValue>(
    () => ({
      id,
      controlId: `${id}-control`,
      descriptionId: `${id}-description`,
      errorId: `${id}-error`,
      successId: `${id}-success`,
      warningId: `${id}-warning`,
      counterId: `${id}-counter`,
      required,
      disabled,
      readOnly,
      invalid: invalid || resolvedStatus === "error",
      status: resolvedStatus,
      size,
      orientation,
      locale,
      floating,
      floatingAnimation,
      focused,
      filled,
      setFocused,
      setFilled,
    }),
    [
      id,
      required,
      disabled,
      readOnly,
      invalid,
      resolvedStatus,
      size,
      orientation,
      locale,
      floating,
      floatingAnimation,
      focused,
      filled,
    ],
  );

  const fieldStyle: React.CSSProperties = {
    ...style,
    ...(gap != null ? { ["--dsn-field-gap" as string]: typeof gap === "number" ? `${gap}px` : gap } : null),
    ...(labelWidth != null
      ? { ["--dsn-field-label-width" as string]: typeof labelWidth === "number" ? `${labelWidth}px` : labelWidth }
      : null),
  };

  return (
    <FieldContext.Provider value={value}>
      <div
        data-slot="field"
        data-orientation={orientation}
        data-size={size}
        data-status={resolvedStatus}
        data-invalid={value.invalid || undefined}
        data-disabled={disabled || undefined}
        data-readonly={readOnly || undefined}
        data-required={required || undefined}
        data-floating={floating || undefined}
        data-floating-animation={floating ? floatingAnimation : undefined}
        data-focused={focused || undefined}
        data-filled={filled || undefined}
        className={cn("dsn-field", className)}
        style={fieldStyle}
        {...props}
      >
        {children}
      </div>
    </FieldContext.Provider>
  );
}

export type FieldLabelProps = LabelProps;

export const FieldLabel = React.forwardRef<
  React.ComponentRef<typeof Label>,
  FieldLabelProps
>(function FieldLabel({ className, htmlFor, required, disabled, readOnly, status, size, locale, floating, ...props }, ref) {
  const ctx = useField();
  return (
    <Label
      ref={ref}
      data-slot="field-label"
      className={cn("dsn-field-label", className)}
      htmlFor={htmlFor ?? ctx.controlId}
      required={required ?? ctx.required}
      disabled={disabled ?? ctx.disabled}
      readOnly={readOnly ?? ctx.readOnly}
      status={status ?? (ctx.invalid ? "error" : ctx.status)}
      size={size ?? ctx.size}
      locale={locale ?? ctx.locale}
      floating={floating ?? ctx.floating}
      {...props}
    />
  );
});
FieldLabel.displayName = "FieldLabel";

export type FieldControlProps = {
  children: React.ReactElement;
  className?: string;
};

export function FieldControl({ children, className }: FieldControlProps) {
  const ctx = useField();
  const child = React.Children.only(children) as React.ReactElement<Record<string, unknown>>;

  React.useEffect(() => {
    const v = child.props.value ?? child.props.defaultValue;
    if (v != null) {
      ctx.setFilled(String(v).length > 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [child.props.value, child.props.defaultValue]);

  const describedBy = [
    child.props["aria-describedby"] as string | undefined,
    ctx.descriptionId,
    ctx.invalid ? ctx.errorId : null,
    ctx.status === "success" ? ctx.successId : null,
    ctx.status === "warning" ? ctx.warningId : null,
    ctx.counterId,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div data-slot="field-control" className={cn("dsn-field-control", className)}>
      {React.cloneElement(child, {
        id: (child.props.id as string | undefined) ?? ctx.controlId,
        disabled: Boolean(ctx.disabled || child.props.disabled),
        readOnly: Boolean(ctx.readOnly || child.props.readOnly),
        required: Boolean(ctx.required || child.props.required),
        "aria-invalid": ctx.invalid || (child.props["aria-invalid"] as boolean | undefined) || undefined,
        "aria-required": ctx.required || (child.props["aria-required"] as boolean | undefined) || undefined,
        "aria-describedby": describedBy || undefined,
        onFocus: (e: React.FocusEvent) => {
          ctx.setFocused(true);
          (child.props.onFocus as ((ev: React.FocusEvent) => void) | undefined)?.(e);
        },
        onBlur: (e: React.FocusEvent) => {
          ctx.setFocused(false);
          (child.props.onBlur as ((ev: React.FocusEvent) => void) | undefined)?.(e);
        },
        onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
          const next = e?.target && "value" in e.target ? String(e.target.value ?? "") : "";
          ctx.setFilled(next.length > 0);
          (child.props.onChange as ((ev: typeof e) => void) | undefined)?.(e);
        },
      })}
    </div>
  );
}

export type FieldDescriptionProps = React.ComponentProps<"p">;

export function FieldDescription({ className, id, ...props }: FieldDescriptionProps) {
  const ctx = useField();
  return (
    <p
      data-slot="field-description"
      id={id ?? ctx.descriptionId}
      className={cn("dsn-field-description", className)}
      {...props}
    />
  );
}

export type FieldErrorProps = React.ComponentProps<"p">;

export function FieldError({ className, id, children, ...props }: FieldErrorProps) {
  const ctx = useField();
  if (!children && !ctx.invalid) return null;
  return (
    <p
      data-slot="field-error"
      id={id ?? ctx.errorId}
      role="alert"
      className={cn("dsn-field-message is-error", className)}
      {...props}
    >
      {children}
    </p>
  );
}

export type FieldSuccessProps = React.ComponentProps<"p">;

export function FieldSuccess({ className, id, children, ...props }: FieldSuccessProps) {
  const ctx = useField();
  if (!children) return null;
  return (
    <p
      data-slot="field-success"
      id={id ?? ctx.successId}
      className={cn("dsn-field-message is-success", className)}
      {...props}
    >
      {children}
    </p>
  );
}

export type FieldWarningProps = React.ComponentProps<"p">;

export function FieldWarning({ className, id, children, ...props }: FieldWarningProps) {
  const ctx = useField();
  if (!children) return null;
  return (
    <p
      data-slot="field-warning"
      id={id ?? ctx.warningId}
      className={cn("dsn-field-message is-warning", className)}
      {...props}
    >
      {children}
    </p>
  );
}

export type FieldCounterProps = React.ComponentProps<"p"> & {
  value?: number;
  max?: number;
};

export function FieldCounter({ className, id, value, max, children, ...props }: FieldCounterProps) {
  const ctx = useField();
  const body =
    children ??
    (value != null && max != null ? `${value}/${max}` : value != null ? String(value) : null);
  if (body == null) return null;
  return (
    <p
      data-slot="field-counter"
      id={id ?? ctx.counterId}
      className={cn("dsn-field-counter", className)}
      {...props}
    >
      {body}
    </p>
  );
}

export type FieldActionProps = React.ComponentProps<"div">;

export function FieldAction({ className, ...props }: FieldActionProps) {
  return <div data-slot="field-action" className={cn("dsn-field-action", className)} {...props} />;
}

export type FieldGroupProps = React.ComponentProps<"div">;

export function FieldGroup({ className, ...props }: FieldGroupProps) {
  return <div data-slot="field-group" className={cn("dsn-field-group", className)} role="group" {...props} />;
}

export type FieldsetProps = React.ComponentProps<"fieldset">;

export function Fieldset({ className, disabled, ...props }: FieldsetProps) {
  return (
    <fieldset
      data-slot="fieldset"
      disabled={disabled}
      className={cn("dsn-fieldset", className)}
      {...props}
    />
  );
}

export type FieldLegendProps = React.ComponentProps<"legend"> &
  Pick<LabelProps, "required" | "optional" | "size" | "locale">;

export function FieldLegend({
  className,
  required,
  optional,
  size = "md",
  locale,
  children,
  ...props
}: FieldLegendProps) {
  const loc = resolveLocale(locale);
  return (
    <legend
      data-slot="field-legend"
      data-size={size}
      className={cn("dsn-field-legend", className)}
      {...props}
    >
      <span className="dsn-label-text">{children}</span>
      {required ? (
        <span className="dsn-label-required" title={REQUIRED_TEXT[loc]} aria-hidden>
          *
        </span>
      ) : null}
      {optional && !required ? (
        <span className="dsn-label-optional">{loc === "ru" ? "Необязательно" : "Optional"}</span>
      ) : null}
    </legend>
  );
}

export { useFieldOptional };
