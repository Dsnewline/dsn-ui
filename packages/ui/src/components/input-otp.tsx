"use client";

import * as React from "react";
<<<<<<< HEAD
import {
  OTPInput,
  OTPInputContext,
  REGEXP_ONLY_CHARS,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
  type SlotProps as LibSlotProps,
} from "input-otp";
import { Loader2 } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Button } from "./button";
import { Label } from "./label";

export type InputOTPSize = "xs" | "sm" | "md" | "lg" | "xl";
export type InputOTPVariant = "default" | "outline" | "filled" | "underline" | "ghost";
export type InputOTPStatus = "default" | "success" | "warning" | "error" | "info";
export type InputOTPLayout = "segmented" | "grouped" | "connected" | "separated";
export type InputOTPPatternPreset = "numeric" | "alphabetic" | "alphanumeric";

export type InputOTPSlotRenderArgs = LibSlotProps & {
  index: number;
  masked: boolean;
  display: string | null;
};

type InputOTPUiContextValue = {
  size: InputOTPSize;
  variant: InputOTPVariant;
  status: InputOTPStatus;
  layout: InputOTPLayout;
  mask: boolean;
  maskChar: string;
  slotClassName?: string;
  radius?: string;
  renderSlot?: (args: InputOTPSlotRenderArgs) => React.ReactNode;
};

const InputOTPUiContext = React.createContext<InputOTPUiContextValue>({
  size: "md",
  variant: "default",
  status: "default",
  layout: "segmented",
  mask: false,
  maskChar: "•",
});

function resolvePattern(
  pattern?: string | RegExp | InputOTPPatternPreset,
): string | undefined {
  if (pattern == null) return undefined;
  if (pattern === "numeric") return REGEXP_ONLY_DIGITS;
  if (pattern === "alphabetic") return REGEXP_ONLY_CHARS;
  if (pattern === "alphanumeric") return REGEXP_ONLY_DIGITS_AND_CHARS;
  if (pattern instanceof RegExp) return pattern.source;
  return pattern;
}

function resolveInputMode(
  pattern: string | RegExp | InputOTPPatternPreset | undefined,
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"],
) {
  if (inputMode) return inputMode;
  if (pattern === "numeric" || pattern === REGEXP_ONLY_DIGITS) return "numeric";
  return "text";
}

export type InputOTPProps = Omit<
  React.ComponentPropsWithoutRef<typeof OTPInput>,
  "render" | "children" | "maxLength" | "onChange" | "pattern" | "size"
> & {
  children?: React.ReactNode;
  /** Alias of maxLength. */
  length?: number;
  maxLength?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  onPaste?: React.ClipboardEventHandler<HTMLInputElement>;
  onFocus?: React.FocusEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  onInvalid?: (value: string) => void;
  onClear?: () => void;
  size?: InputOTPSize;
  variant?: InputOTPVariant;
  status?: InputOTPStatus;
  layout?: InputOTPLayout;
  radius?: string;
  gap?: number | string;
  spacing?: number | string;
  pattern?: string | RegExp | InputOTPPatternPreset;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  mask?: boolean;
  maskChar?: string;
  placeholder?: string;
  separator?: React.ReactNode;
  /** Group sizes, e.g. [3, 3] for 6-digit codes. */
  groups?: number[];
  autoFocus?: boolean;
  autoSubmit?: boolean;
  /** Library always advances; kept for API symmetry (default true). */
  autoAdvance?: boolean;
  selectOnFocus?: boolean;
  allowPaste?: boolean;
  pasteTransformer?: (pasted: string) => string;
  clearOnError?: boolean;
  clearOnComplete?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
  loading?: boolean;
  label?: React.ReactNode;
  description?: React.ReactNode;
  errorMessage?: React.ReactNode;
  helperText?: React.ReactNode;
  renderSlot?: (args: InputOTPSlotRenderArgs) => React.ReactNode;
  className?: string;
  containerClassName?: string;
  slotClassName?: string;
  id?: string;
};

function defaultSlots(
  length: number,
  groups: number[] | undefined,
  separator: React.ReactNode,
) {
  const parts = groups?.length ? groups : [length];
  const sum = parts.reduce((a, b) => a + b, 0);
  const counts = sum === length ? parts : [length];
  let offset = 0;
  const nodes: React.ReactNode[] = [];
  counts.forEach((count, groupIndex) => {
    nodes.push(
      <InputOTPGroup key={`g-${groupIndex}`}>
        {Array.from({ length: count }, (_, i) => (
          <InputOTPSlot key={offset + i} index={offset + i} />
        ))}
      </InputOTPGroup>,
    );
    offset += count;
    if (groupIndex < counts.length - 1) {
      nodes.push(
        <InputOTPSeparator key={`s-${groupIndex}`}>{separator}</InputOTPSeparator>,
      );
    }
  });
  return nodes;
}

export const InputOTP = React.forwardRef<HTMLInputElement, InputOTPProps>(function InputOTP(
  {
    className,
    containerClassName,
    slotClassName,
    size = "md",
    variant = "default",
    status = "default",
    layout = "segmented",
    radius,
    gap,
    spacing,
    length,
    maxLength,
    pattern,
    inputMode,
    autoComplete = "one-time-code",
    mask = false,
    maskChar = "•",
    placeholder,
    separator,
    groups,
    autoFocus,
    autoSubmit = false,
    autoAdvance = true,
    selectOnFocus = true,
    allowPaste = true,
    pasteTransformer,
    clearOnError = false,
    clearOnComplete = false,
    disabled,
    readOnly,
    required,
    invalid = false,
    loading = false,
    label,
    description,
    errorMessage,
    helperText,
    renderSlot,
    children,
    value,
    defaultValue,
    onChange,
    onComplete,
    onPaste,
    onFocus,
    onBlur,
    onInvalid,
    onClear,
    id,
    ...props
  },
  ref,
) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const descId = `${inputId}-description`;
  const errId = `${inputId}-error`;

  const resolvedLength = maxLength ?? length ?? groups?.reduce((a, b) => a + b, 0) ?? 6;
  const resolvedPattern = resolvePattern(pattern);
  const resolvedStatus = invalid || Boolean(errorMessage) ? "error" : status;
  const isLocked = Boolean(disabled || loading);

  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(String(defaultValue ?? ""));
  const current = isControlled ? String(value ?? "") : internal;
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const setRefs = React.useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  const prevStatus = React.useRef(resolvedStatus);
  React.useEffect(() => {
    const was = prevStatus.current;
    prevStatus.current = resolvedStatus;
    if (!clearOnError || resolvedStatus !== "error" || was === "error") return;
    if (!current) return;
    if (!isControlled) setInternal("");
    onChange?.("");
    onClear?.();
  }, [clearOnError, resolvedStatus, current, isControlled, onChange, onClear]);

  const ui = React.useMemo<InputOTPUiContextValue>(
    () => ({
      size,
      variant,
      status: resolvedStatus,
      layout,
      mask,
      maskChar,
      slotClassName,
      radius,
      renderSlot,
    }),
    [size, variant, resolvedStatus, layout, mask, maskChar, slotClassName, radius, renderSlot],
  );

  const handleChange = (next: string) => {
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  const handleComplete = (next: string) => {
    onComplete?.(next);
    if (autoSubmit) {
      const form = inputRef.current?.form;
      form?.requestSubmit();
    }
    if (clearOnComplete) {
      if (!isControlled) setInternal("");
      onChange?.("");
      onClear?.();
    }
  };

  const handlePaste: React.ClipboardEventHandler<HTMLInputElement> = (e) => {
    if (!allowPaste) {
      e.preventDefault();
      return;
    }
    onPaste?.(e);
  };

  const rootStyle: React.CSSProperties = {
    ["--dsn-otp-gap" as string]:
      gap != null || spacing != null
        ? typeof (gap ?? spacing) === "number"
          ? `${gap ?? spacing}px`
          : String(gap ?? spacing)
        : undefined,
    ["--dsn-otp-radius" as string]: radius,
  };

  const showChrome = Boolean(label || description || helperText || errorMessage || loading);
  const field = (
    <OTPInput
      ref={setRefs}
      id={inputId}
      data-slot="input-otp"
      data-size={size}
      data-variant={variant}
      data-status={resolvedStatus}
      data-layout={layout}
      data-loading={loading || undefined}
      data-disabled={isLocked || undefined}
      data-invalid={resolvedStatus === "error" || undefined}
      data-auto-advance={autoAdvance || undefined}
      maxLength={resolvedLength}
      value={isControlled ? value : current}
      onChange={handleChange}
      onComplete={handleComplete}
      pattern={resolvedPattern}
      inputMode={resolveInputMode(pattern ?? resolvedPattern, inputMode)}
      autoComplete={autoComplete}
      autoFocus={autoFocus}
      disabled={isLocked}
      readOnly={readOnly}
      required={required}
      placeholder={placeholder}
      pasteTransformer={allowPaste ? pasteTransformer : () => ""}
      aria-invalid={resolvedStatus === "error" || undefined}
      aria-required={required || undefined}
      aria-describedby={
        [description || helperText ? descId : null, errorMessage ? errId : null]
          .filter(Boolean)
          .join(" ") || undefined
      }
      containerClassName={cn("dsn-input-otp", !showChrome && className, containerClassName)}
      className="dsn-input-otp-native"
      onPaste={handlePaste}
      onFocus={(e) => {
        if (selectOnFocus) e.currentTarget.select();
        onFocus?.(e);
      }}
      onBlur={onBlur}
      onInvalid={() => onInvalid?.(current)}
      {...props}
    >
      {children ?? defaultSlots(resolvedLength, groups, separator)}
    </OTPInput>
  );

  return (
    <InputOTPUiContext.Provider value={ui}>
      <div
        data-slot="input-otp-root"
        data-size={size}
        data-variant={variant}
        data-status={resolvedStatus}
        data-layout={layout}
        data-disabled={isLocked || undefined}
        data-loading={loading || undefined}
        data-invalid={resolvedStatus === "error" || undefined}
        className={cn("dsn-input-otp-root", showChrome && className)}
        style={rootStyle}
      >
        {label ? (
          <Label htmlFor={isLocked ? undefined : inputId} required={required} className="dsn-input-otp-label">
            {label}
          </Label>
        ) : null}
        <div className="dsn-input-otp-field">
          {field}
          {loading ? (
            <Loader2 className="dsn-input-otp-spinner animate-spin" aria-hidden />
          ) : null}
        </div>
        {(description || helperText) && (
          <p id={descId} data-slot="input-otp-description" className="dsn-input-otp-description">
            {description ?? helperText}
          </p>
        )}
        {errorMessage ? (
          <p id={errId} role="alert" data-slot="input-otp-error" className="dsn-input-otp-error">
            {errorMessage}
          </p>
        ) : null}
      </div>
    </InputOTPUiContext.Provider>
  );
});
=======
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
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
InputOTP.displayName = "InputOTP";

export type InputOTPGroupProps = React.ComponentProps<"div">;

export function InputOTPGroup({ className, ...props }: InputOTPGroupProps) {
<<<<<<< HEAD
  const { layout } = React.useContext(InputOTPUiContext);
  return (
    <div
      data-slot="input-otp-group"
      data-layout={layout}
      className={cn("dsn-input-otp-group", className)}
      {...props}
    />
  );
=======
  return <div data-slot="input-otp-group" className={cn("dsn-input-otp-group", className)} {...props} />;
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
}

export type InputOTPSlotProps = React.ComponentProps<"div"> & {
  index: number;
};

export function InputOTPSlot({ index, className, ...props }: InputOTPSlotProps) {
  const ctx = React.useContext(OTPInputContext);
<<<<<<< HEAD
  const ui = React.useContext(InputOTPUiContext);
=======
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  const slot = ctx.slots[index];

  if (!slot) return null;

<<<<<<< HEAD
  const display =
    slot.char != null && ui.mask ? ui.maskChar : (slot.char ?? slot.placeholderChar);
  const masked = Boolean(ui.mask && slot.char);

  const content = ui.renderSlot
    ? ui.renderSlot({ ...slot, index, masked, display })
    : (
        <>
          {display}
          {slot.hasFakeCaret ? (
            <span className="dsn-input-otp-caret" aria-hidden>
              <span className="dsn-input-otp-caret-bar" />
            </span>
          ) : null}
        </>
      );

=======
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  return (
    <div
      data-slot="input-otp-slot"
      data-active={slot.isActive || undefined}
<<<<<<< HEAD
      data-filled={slot.char ? true : undefined}
      data-masked={masked || undefined}
      data-variant={ui.variant}
      data-status={ui.status}
      data-size={ui.size}
      className={cn(
        "dsn-input-otp-slot",
        slot.isActive && "is-active",
        ui.slotClassName,
        className,
      )}
      style={ui.radius ? { borderRadius: ui.radius } : undefined}
      {...props}
    >
      {content}
=======
      className={cn("dsn-input-otp-slot", slot.isActive && "is-active", className)}
      {...props}
    >
      {slot.char ?? slot.placeholderChar}
      {slot.hasFakeCaret ? <span className="dsn-input-otp-caret" aria-hidden /> : null}
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
    </div>
  );
}

<<<<<<< HEAD
export function InputOTPSeparator({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
=======
export function InputOTPSeparator({ className, ...props }: React.ComponentProps<"div">) {
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  return (
    <div
      role="separator"
      data-slot="input-otp-separator"
      className={cn("dsn-input-otp-separator", className)}
      {...props}
    >
<<<<<<< HEAD
      {children ?? <span aria-hidden>–</span>}
    </div>
  );
}

export type InputOTPCountdownProps = Omit<React.ComponentProps<"span">, "children"> & {
  seconds?: number;
  running?: boolean;
  onExpire?: () => void;
  format?: (remaining: number) => React.ReactNode;
  children?: (remaining: number) => React.ReactNode;
};

export function InputOTPCountdown({
  seconds = 60,
  running = true,
  onExpire,
  format,
  children,
  className,
  ...props
}: InputOTPCountdownProps) {
  const [remaining, setRemaining] = React.useState(seconds);

  React.useEffect(() => {
    setRemaining(seconds);
  }, [seconds]);

  React.useEffect(() => {
    if (!running || remaining <= 0) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, seconds]); // restart when seconds/running change

  React.useEffect(() => {
    if (remaining === 0) onExpire?.();
  }, [remaining, onExpire]);

  const body =
    children?.(remaining) ??
    format?.(remaining) ??
    `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;

  return (
    <span
      data-slot="input-otp-countdown"
      data-expired={remaining === 0 || undefined}
      className={cn("dsn-input-otp-countdown", className)}
      {...props}
    >
      {body}
    </span>
  );
}

export type InputOTPResendProps = {
  cooldown?: number;
  onResend?: () => void | Promise<void>;
  label?: React.ReactNode;
  cooldownLabel?: (remaining: number) => React.ReactNode;
  locale?: string;
  className?: string;
  disabled?: boolean;
};

export function InputOTPResend({
  cooldown = 60,
  onResend,
  label,
  cooldownLabel,
  locale,
  className,
  disabled,
}: InputOTPResendProps) {
  const [left, setLeft] = React.useState(0);
  const [pending, setPending] = React.useState(false);
  const ru = locale?.toLowerCase().startsWith("ru");

  React.useEffect(() => {
    if (left <= 0) return;
    const id = window.setInterval(() => setLeft((v) => Math.max(0, v - 1)), 1000);
    return () => window.clearInterval(id);
  }, [left]);

  const handleClick = async () => {
    if (left > 0 || pending) return;
    setPending(true);
    try {
      await onResend?.();
      setLeft(cooldown);
    } finally {
      setPending(false);
    }
  };

  return (
    <Button
      type="button"
      variant="link"
      size="sm"
      className={cn("dsn-input-otp-resend", className)}
      disabled={disabled || pending || left > 0}
      loading={pending}
      onClick={handleClick}
    >
      {left > 0
        ? (cooldownLabel?.(left) ??
          (ru ? `Повтор через ${left}с` : `Resend in ${left}s`))
        : (label ?? (ru ? "Отправить снова" : "Resend code"))}
    </Button>
  );
}

export {
  REGEXP_ONLY_CHARS,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
};
=======
      <span aria-hidden>–</span>
    </div>
  );
}
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
