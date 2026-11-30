"use client";

import * as React from "react";
<<<<<<< HEAD
import { Loader2, Maximize2, X } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Button } from "./button";
import { Label } from "./label";
import { useTextareaAutosize } from "./use-textarea-autosize";

export type TextareaSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
export type TextareaVariant =
  | "default"
  | "outline"
  | "filled"
  | "ghost"
  | "underline"
  | "minimal"
  | "floating";
export type TextareaStatus = "default" | "success" | "warning" | "error" | "info";
export type TextareaResize = "none" | "vertical" | "horizontal" | "both";
export type TextareaCountMode = "utf16" | "codepoints" | "grapheme";
export type TextareaLimitMode = "hard" | "soft";
export type TextareaCounterPosition = "inside-end" | "outside-end" | "footer";

export type TextareaProps = Omit<React.ComponentProps<"textarea">, "size" | "prefix"> & {
  label?: React.ReactNode;
  floating?: boolean;
  size?: TextareaSize;
  variant?: TextareaVariant;
  status?: TextareaStatus;
  resize?: TextareaResize;
  error?: boolean | string;
  errorMessage?: React.ReactNode;
  warning?: React.ReactNode;
  success?: React.ReactNode;
  description?: React.ReactNode;
  helperText?: React.ReactNode;
  required?: boolean;
  optional?: boolean;
  loading?: boolean;
  clearable?: boolean;
  onClear?: () => void;
  onValueChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  onResize?: (size: { width: number; height: number }) => void;
  onLimitReached?: (info: { type: "chars" | "words" | "lines"; value: number; max: number }) => void;
  autoResize?: boolean;
  animateResize?: boolean;
  minRows?: number;
  maxRows?: number;
  minHeight?: number | string;
  maxHeight?: number | string;
  width?: number | string;
  height?: number | string;
  fullWidth?: boolean;
  radius?: string;
  minWords?: number;
  maxWords?: number;
  maxLines?: number;
  showCharacterCount?: boolean;
  showWordCount?: boolean;
  showLineCount?: boolean;
  counterPosition?: TextareaCounterPosition;
  counterFormatter?: (info: {
    chars: number;
    words: number;
    lines: number;
    maxLength?: number;
    maxWords?: number;
    maxLines?: number;
  }) => React.ReactNode;
  countMode?: TextareaCountMode;
  limitMode?: TextareaLimitMode;
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  toolbar?: React.ReactNode;
  actions?: React.ReactNode;
  expandable?: boolean;
  onExpand?: () => void;
  /** Custom resize handle (only when autoResize is off and resize !== "none"). */
  showResizeHandle?: boolean;
  locale?: string;
};

function countText(value: string, mode: TextareaCountMode) {
  if (!value) return 0;
  if (mode === "utf16") return value.length;
  if (mode === "codepoints") return Array.from(value).length;
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const Seg = (Intl as any).Segmenter;
    if (typeof Seg === "function") {
      const segmenter = new Seg(undefined, { granularity: "grapheme" });
      return Array.from(segmenter.segment(value) as Iterable<{ segment: string }>).length;
    }
  } catch {
    /* ignore */
  }
  return Array.from(value).length;
}

function countWords(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

function countLines(value: string) {
  if (!value) return 0;
  return value.split(/\r\n|\r|\n/).length;
}

function applyHardLimit(
  next: string,
  {
    maxLength,
    maxWords,
    maxLines,
    countMode,
  }: {
    maxLength?: number;
    maxWords?: number;
    maxLines?: number;
    countMode: TextareaCountMode;
  },
) {
  let value = next;
  if (maxLength != null) {
    if (countMode === "utf16") value = value.slice(0, maxLength);
    else {
      let units: string[] = Array.from(value);
      if (countMode === "grapheme") {
        try {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const Seg = (Intl as any).Segmenter;
          if (typeof Seg === "function") {
            const segmenter = new Seg(undefined, { granularity: "grapheme" });
            units = Array.from(
              segmenter.segment(value) as Iterable<{ segment: string }>,
              (part) => part.segment,
            );
          }
        } catch {
          /* keep codepoints */
        }
      }
      value = units.slice(0, maxLength).join("");
    }
  }
  if (maxWords != null) {
    const parts = value.split(/(\s+)/);
    let words = 0;
    let out = "";
    for (const part of parts) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        if (words > 0) out += part;
        continue;
      }
      if (words >= maxWords) break;
      out += part;
      words += 1;
    }
    value = out;
  }
  if (maxLines != null) {
    value = value.split(/\r\n|\r|\n/).slice(0, maxLines).join("\n");
  }
  return value;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    className,
    style,
    label,
    floating = false,
    size = "md",
    variant = "default",
    status = "default",
    resize = "vertical",
    error = false,
    errorMessage,
    warning,
    success,
    description,
    helperText,
    required = false,
    optional = false,
    loading = false,
    clearable = false,
    onClear,
    onValueChange,
    onSubmit,
    onResize,
    onLimitReached,
    autoResize = false,
    animateResize = true,
    minRows = 2,
    maxRows,
    minHeight,
    maxHeight,
    width,
    height,
    fullWidth = true,
    radius,
    minLength,
    maxLength,
    minWords,
    maxWords,
    maxLines,
    showCharacterCount = false,
    showWordCount = false,
    showLineCount = false,
    counterPosition = "outside-end",
    counterFormatter,
    countMode = "grapheme",
    limitMode = "hard",
    startContent,
    endContent,
    prefix,
    suffix,
    header,
    footer,
    toolbar,
    actions,
    expandable = false,
    onExpand,
    showResizeHandle = false,
    locale,
    disabled,
    readOnly,
    id,
    placeholder,
    value,
    defaultValue,
    onChange,
    rows,
    ...props
  },
  ref,
) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const descId = `${inputId}-description`;
  const msgId = `${inputId}-message`;
  const counterId = `${inputId}-counter`;

  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(String(defaultValue ?? ""));
  const current = isControlled ? String(value ?? "") : internal;
  const composing = React.useRef(false);

  const localRef = React.useRef<HTMLTextAreaElement | null>(null);
  const setRefs = React.useCallback(
    (node: HTMLTextAreaElement | null) => {
      localRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  const resolvedVariant = floating || variant === "floating" ? "floating" : variant;
  const useFloating = Boolean((floating || resolvedVariant === "floating") && label);
  const isLocked = Boolean(disabled || loading);
  const invalid = Boolean(error) || status === "error";
  const resolvedErrorMessage =
    errorMessage ?? (typeof error === "string" ? error : undefined);
  const showClear = clearable && !isLocked && !readOnly && current.length > 0;

  const chars = countText(current, countMode);
  const words = countWords(current);
  const lines = countLines(current);

  const nearLimit =
    (maxLength != null && chars / maxLength >= 0.85) ||
    (maxWords != null && words / maxWords >= 0.85) ||
    (maxLines != null && lines / maxLines >= 0.85);
  const overLimit =
    limitMode === "soft" &&
    ((maxLength != null && chars > maxLength) ||
      (maxWords != null && words > maxWords) ||
      (maxLines != null && lines > maxLines));

  useTextareaAutosize(localRef, {
    enabled: autoResize,
    minRows: rows ?? minRows,
    maxRows,
    minHeight,
    maxHeight,
    animate: animateResize,
    value: current,
  });

  React.useEffect(() => {
    const el = localRef.current;
    if (!el || !onResize) return;
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      onResize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    }) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [onResize]);

  const emitLimit = React.useCallback(
    (type: "chars" | "words" | "lines", valueCount: number, max: number) => {
      onLimitReached?.({ type, value: valueCount, max });
    },
    [onLimitReached],
  );

  const commitValue = React.useCallback(
    (next: string, event?: React.ChangeEvent<HTMLTextAreaElement>) => {
      let valueNext = next;
      if (limitMode === "hard") {
        const before = valueNext;
        valueNext = applyHardLimit(valueNext, { maxLength, maxWords, maxLines, countMode });
        if (valueNext !== before) {
          if (maxLength != null && countText(before, countMode) > maxLength) {
            emitLimit("chars", countText(before, countMode), maxLength);
          }
          if (maxWords != null && countWords(before) > maxWords) {
            emitLimit("words", countWords(before), maxWords);
          }
          if (maxLines != null && countLines(before) > maxLines) {
            emitLimit("lines", countLines(before), maxLines);
          }
        }
      } else {
        if (maxLength != null && countText(valueNext, countMode) > maxLength) {
          emitLimit("chars", countText(valueNext, countMode), maxLength);
        }
        if (maxWords != null && countWords(valueNext) > maxWords) {
          emitLimit("words", countWords(valueNext), maxWords);
        }
        if (maxLines != null && countLines(valueNext) > maxLines) {
          emitLimit("lines", countLines(valueNext), maxLines);
        }
      }

      if (!isControlled) setInternal(valueNext);
      onValueChange?.(valueNext);
      if (event) {
        if (valueNext !== event.target.value) {
          const native = event.nativeEvent;
          const patched = {
            ...event,
            target: { ...event.target, value: valueNext },
            currentTarget: { ...event.currentTarget, value: valueNext },
            nativeEvent: native,
          } as React.ChangeEvent<HTMLTextAreaElement>;
          onChange?.(patched);
        } else {
          onChange?.(event);
        }
      }
    },
    [
      countMode,
      emitLimit,
      isControlled,
      limitMode,
      maxLength,
      maxLines,
      maxWords,
      onChange,
      onValueChange,
    ],
  );

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (composing.current) {
      if (!isControlled) setInternal(e.target.value);
      onChange?.(e);
      return;
    }
    commitValue(e.target.value, e);
  };

  const handleClear = () => {
    commitValue("");
    onClear?.();
    localRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    props.onKeyDown?.(e);
    if (e.defaultPrevented) return;
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && onSubmit) {
      e.preventDefault();
      if (!composing.current) onSubmit(current);
    }
  };

  const describedBy = [
    description || helperText ? descId : null,
    resolvedErrorMessage || warning || success ? msgId : null,
    showCharacterCount || showWordCount || showLineCount ? counterId : null,
    props["aria-describedby"],
  ]
    .filter(Boolean)
    .join(" ");

  const counterNode =
    showCharacterCount || showWordCount || showLineCount || counterFormatter ? (
      <div
        id={counterId}
        data-slot="textarea-counter"
        data-near-limit={nearLimit || undefined}
        data-over-limit={overLimit || undefined}
        className={cn(
          "dsn-textarea-counter",
          nearLimit && "is-near",
          overLimit && "is-over",
        )}
      >
        {counterFormatter?.({
          chars,
          words,
          lines,
          maxLength,
          maxWords,
          maxLines,
        }) ?? (
          <>
            {showCharacterCount ? (
              <span>
                {chars}
                {maxLength != null ? `/${maxLength}` : ""}
              </span>
            ) : null}
            {showWordCount ? (
              <span>
                {words}
                {maxWords != null ? `/${maxWords}` : ""} {locale?.startsWith("ru") ? "сл." : "words"}
              </span>
            ) : null}
            {showLineCount ? (
              <span>
                {lines}
                {maxLines != null ? `/${maxLines}` : ""} {locale?.startsWith("ru") ? "стр." : "lines"}
              </span>
            ) : null}
          </>
        )}
      </div>
    ) : null;

  const rootStyle: React.CSSProperties = {
    ...style,
    width: width ?? (fullWidth ? "100%" : undefined),
    height,
    minHeight,
    maxHeight,
    borderRadius: radius,
  };

  const field = (
    <textarea
      ref={setRefs}
      id={inputId}
      data-slot="textarea"
      data-size={size}
      data-variant={resolvedVariant}
      data-status={invalid ? "error" : status}
      data-floating={useFloating || undefined}
      data-resize={autoResize ? "none" : resize}
      data-loading={loading || undefined}
      disabled={isLocked}
      readOnly={readOnly}
      required={required}
      aria-disabled={isLocked || undefined}
      aria-invalid={invalid || overLimit || undefined}
      aria-required={required || undefined}
      aria-describedby={describedBy || undefined}
      placeholder={useFloating ? placeholder || " " : placeholder}
      value={isControlled ? value : current}
      rows={rows ?? minRows}
      minLength={minLength}
      className={cn("dsn-textarea", "dsn-scroll", !label && !header && !footer && !toolbar && !actions && className)}
      {...props}
      onChange={isLocked || readOnly ? undefined : handleChange}
      onKeyDown={handleKeyDown}
      onCompositionStart={(e) => {
        composing.current = true;
        props.onCompositionStart?.(e);
      }}
      onCompositionEnd={(e) => {
        composing.current = false;
        props.onCompositionEnd?.(e);
        commitValue(e.currentTarget.value);
      }}
    />
  );

  const shell = (
    <div
      data-slot="textarea-root"
      data-size={size}
      data-variant={resolvedVariant}
      data-status={invalid ? "error" : status}
      data-floating={useFloating || undefined}
      data-disabled={isLocked || undefined}
      data-readonly={readOnly || undefined}
      data-invalid={invalid || undefined}
      data-loading={loading || undefined}
      data-auto-resize={autoResize || undefined}
      className={cn(
        "dsn-textarea-root",
        (label || header || footer || toolbar || actions || startContent || endContent || prefix || suffix || clearable || loading || counterNode) &&
          className,
      )}
      style={rootStyle}
    >
      {header ? <div data-slot="textarea-header" className="dsn-textarea-header">{header}</div> : null}
      {toolbar ? <div data-slot="textarea-toolbar" className="dsn-textarea-toolbar">{toolbar}</div> : null}

      {label && !useFloating ? (
        <Label
          htmlFor={isLocked ? undefined : inputId}
          required={required}
          optional={optional}
          locale={locale}
          className="dsn-textarea-label"
        >
          {label}
        </Label>
      ) : null}

      <div className="dsn-textarea-frame">
        {prefix || startContent ? (
          <div className="dsn-textarea-affix is-start">
            {prefix}
            {startContent}
          </div>
        ) : null}

        <div className="dsn-textarea-control">
          {field}
          {useFloating ? (
            <label
              htmlFor={isLocked ? undefined : inputId}
              data-slot="textarea-floating-label"
              className="dsn-textarea-floating-label"
            >
              {label}
              {required ? <span className="dsn-label-required" aria-hidden>*</span> : null}
            </label>
          ) : null}
        </div>

        {suffix || endContent || showClear || loading || expandable || actions ? (
          <div className="dsn-textarea-affix is-end">
            {loading ? <Loader2 className="dsn-textarea-spinner animate-spin" aria-hidden /> : null}
            {showClear ? (
              <Button
                type="button"
                size="icon-sm"
                variant="ghost"
                className="dsn-textarea-clear"
                aria-label={locale?.startsWith("ru") ? "Очистить" : "Clear"}
                onClick={handleClear}
              >
                <X />
              </Button>
            ) : null}
            {expandable ? (
              <Button
                type="button"
                size="icon-sm"
                variant="ghost"
                aria-label={locale?.startsWith("ru") ? "Развернуть" : "Expand"}
                onClick={onExpand}
              >
                <Maximize2 />
              </Button>
            ) : null}
            {suffix}
            {endContent}
            {actions}
          </div>
        ) : null}

        {showResizeHandle && !autoResize && resize !== "none" ? (
          <span
            data-slot="textarea-resize-handle"
            className="dsn-textarea-resize-handle"
            aria-hidden
          />
        ) : null}
      </div>

      {counterPosition === "inside-end" ? counterNode : null}

      {(description || helperText) && (
        <p id={descId} data-slot="textarea-description" className="dsn-textarea-description">
          {description ?? helperText}
        </p>
      )}

      {resolvedErrorMessage || warning || success ? (
        <p
          id={msgId}
          role={resolvedErrorMessage ? "alert" : undefined}
          data-slot="textarea-message"
          data-status={resolvedErrorMessage ? "error" : warning ? "warning" : "success"}
          className={cn(
            "dsn-textarea-message",
            resolvedErrorMessage && "is-error",
            warning && "is-warning",
            success && "is-success",
          )}
        >
          {resolvedErrorMessage ?? warning ?? success}
        </p>
      ) : null}

      {counterPosition === "outside-end" ? counterNode : null}
      {footer || counterPosition === "footer" ? (
        <div data-slot="textarea-footer" className="dsn-textarea-footer">
          {footer}
          {counterPosition === "footer" ? counterNode : null}
        </div>
      ) : null}
    </div>
  );

  if (
    label ||
    header ||
    footer ||
    toolbar ||
    actions ||
    startContent ||
    endContent ||
    prefix ||
    suffix ||
    clearable ||
    loading ||
    expandable ||
    showResizeHandle ||
    description ||
    helperText ||
    resolvedErrorMessage ||
    warning ||
    success ||
    showCharacterCount ||
    showWordCount ||
    showLineCount
  ) {
    return shell;
  }

  return (
    <textarea
      ref={setRefs}
      id={inputId}
      data-slot="textarea"
      data-size={size}
      data-variant={resolvedVariant}
      data-status={invalid ? "error" : status}
      data-resize={autoResize ? "none" : resize}
      data-auto-resize={autoResize || undefined}
      disabled={isLocked}
      readOnly={readOnly}
      required={required}
      aria-invalid={invalid || overLimit || undefined}
      aria-describedby={describedBy || undefined}
      placeholder={placeholder}
      value={isControlled ? value : current}
      rows={rows ?? minRows}
      minLength={minLength}
      className={cn("dsn-textarea", "dsn-scroll", className)}
      style={rootStyle}
      {...props}
      onChange={isLocked || readOnly ? undefined : handleChange}
      onKeyDown={handleKeyDown}
      onCompositionStart={(e) => {
        composing.current = true;
        props.onCompositionStart?.(e);
      }}
      onCompositionEnd={(e) => {
        composing.current = false;
        props.onCompositionEnd?.(e);
        commitValue(e.currentTarget.value);
      }}
    />
  );
});

Textarea.displayName = "Textarea";

export function TextareaGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="textarea-group" className={cn("dsn-textarea-group", className)} {...props} />;
}

export function TextareaCounter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <div data-slot="textarea-counter" className={cn("dsn-textarea-counter", className)} {...props} />;
}

export function TextareaToolbar({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="textarea-toolbar" className={cn("dsn-textarea-toolbar", className)} {...props} />;
}

export function TextareaActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="textarea-actions" className={cn("dsn-textarea-actions", className)} {...props} />;
}

export function TextareaFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="textarea-footer" className={cn("dsn-textarea-footer", className)} {...props} />;
}

export function TextareaSkeleton({
  className,
  rows = 4,
  ...props
}: React.ComponentProps<"div"> & { rows?: number }) {
  return (
    <div
      data-slot="textarea-skeleton"
      className={cn("dsn-textarea-skeleton", className)}
      style={{ minHeight: `${rows * 1.45}rem` }}
      {...props}
    />
  );
}

export const AutoResizeTextarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function AutoResizeTextarea(props, ref) {
    return <Textarea ref={ref} autoResize resize="none" {...props} />;
  },
);
AutoResizeTextarea.displayName = "AutoResizeTextarea";

export function copyTextareaValue(value: string) {
  return navigator.clipboard.writeText(value);
}
=======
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
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
