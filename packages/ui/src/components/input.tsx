"use client";

import * as React from "react";
import { AnimatePresence, m } from "motion/react";
import { File as FileIcon, Loader2, Upload, X } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { dsnTransition } from "../motion/presets";

export type InputProps = Omit<React.ComponentProps<"input">, "size"> & {
  before?: React.ReactNode;
  after?: React.ReactNode;
  loading?: boolean;
  clearable?: boolean;
  onClear?: () => void;
  label?: string;
  floating?: boolean;
  size?: "sm" | "md" | "lg";
  /** Initial file name for file inputs (docs / uncontrolled preview) */
  defaultFileName?: string;
  /** Initial image preview src for file inputs */
  defaultPreviewSrc?: string;
};

function isImageFile(file: globalThis.File | undefined) {
  return Boolean(file && file.type.startsWith("image/"));
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = "text",
      before,
      after,
      loading = false,
      clearable = false,
      onClear,
      label,
      floating = false,
      size = "md",
      disabled,
      value,
      defaultValue,
      onChange,
      id,
      placeholder,
      defaultFileName,
      defaultPreviewSrc,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const isFile = type === "file";
    const isLocked = Boolean(disabled || loading);
    const useFloating = Boolean(floating && label && !isFile);

    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState(() => String(defaultValue ?? ""));
    const [fileMeta, setFileMeta] = React.useState<{
      name: string;
      previewUrl: string | null;
      isImage: boolean;
    }>(() => ({
      name: defaultFileName ?? "",
      previewUrl: defaultPreviewSrc ?? null,
      isImage: Boolean(defaultPreviewSrc),
    }));

    const current = isControlled ? String(value ?? "") : internal;
    const hasValue = isFile ? fileMeta.name.length > 0 : current.length > 0;
    const showClear = clearable && !isLocked && !isFile && hasValue;
    const showAfter = Boolean(after) && !loading && !showClear;

    React.useEffect(() => {
      return () => {
        if (fileMeta.previewUrl?.startsWith("blob:")) {
          URL.revokeObjectURL(fileMeta.previewUrl);
        }
      };
    }, [fileMeta.previewUrl]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (isFile) {
        const file = e.target.files?.[0];
        if (fileMeta.previewUrl?.startsWith("blob:")) {
          URL.revokeObjectURL(fileMeta.previewUrl);
        }
        if (!file) {
          setFileMeta({ name: "", previewUrl: null, isImage: false });
        } else if (isImageFile(file)) {
          setFileMeta({
            name: file.name,
            previewUrl: URL.createObjectURL(file),
            isImage: true,
          });
        } else {
          setFileMeta({ name: file.name, previewUrl: null, isImage: false });
        }
      } else if (!isControlled) {
        setInternal(e.target.value);
      }
      onChange?.(e);
    };

    const handleClear = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (isLocked) return;
      if (!isControlled) setInternal("");
      onClear?.();
      onChange?.({
        target: { value: "" },
        currentTarget: { value: "" },
      } as React.ChangeEvent<HTMLInputElement>);
    };

    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const setRefs = React.useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );

    /* ---------- File (custom) ---------- */
    if (isFile) {
      const leftIcon = before ?? (
        fileMeta.isImage && fileMeta.previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={fileMeta.previewUrl} alt="" className="dsn-input-file-thumb" />
        ) : fileMeta.name ? (
          <FileIcon />
        ) : (
          <Upload />
        )
      );

      const displayText = loading
        ? placeholder || "Uploading…"
        : fileMeta.name || placeholder || "Choose file";

      return (
        <div
          data-slot="input-root"
          data-type="file"
          data-size={size}
          data-disabled={isLocked || undefined}
          className={cn("dsn-input-file", isLocked && "is-locked", className)}
        >
          <input
            ref={setRefs}
            id={inputId}
            type="file"
            data-slot="input"
            data-type="file"
            disabled={isLocked}
            className="dsn-input-file-native"
            onChange={handleChange}
            {...props}
          />
          <label htmlFor={isLocked ? undefined : inputId} className="dsn-input-file-ui">
            <span
              data-slot="input-before"
              className={cn(
                "dsn-input-adornment is-before",
                fileMeta.isImage && fileMeta.previewUrl && "is-thumb",
              )}
              aria-hidden
            >
              {leftIcon}
            </span>
            <span
              data-slot="input-file-text"
              className={cn("dsn-input-file-text", (fileMeta.name || loading) && "has-file")}
            >
              {displayText}
            </span>
            {loading ? (
              <span data-slot="input-loading" className="dsn-input-adornment is-after" aria-hidden>
                <Loader2 className="animate-spin" />
              </span>
            ) : null}
          </label>
        </div>
      );
    }

    const hasAdornment = Boolean(before || after || loading || clearable || useFloating);

    const field = (
      <input
        ref={setRefs}
        id={inputId}
        type={type}
        data-slot="input"
        data-size={size}
        data-floating={useFloating || undefined}
        data-has-before={before ? "" : undefined}
        data-has-after={showAfter || loading || showClear ? "" : undefined}
        spellCheck={false}
        autoComplete="off"
        value={isControlled ? value : current}
        onChange={isLocked ? undefined : handleChange}
        placeholder={useFloating ? placeholder || " " : placeholder}
        className={cn("dsn-input", !hasAdornment && className)}
        {...props}
        disabled={isLocked}
        readOnly={isLocked || props.readOnly}
        tabIndex={isLocked ? -1 : props.tabIndex}
        aria-disabled={isLocked || undefined}
        onFocus={(e) => {
          if (isLocked) {
            e.currentTarget.blur();
            return;
          }
          props.onFocus?.(e);
        }}
      />
    );

    if (!hasAdornment) {
      return field;
    }

    return (
      <div
        data-slot="input-root"
        data-size={size}
        data-floating={useFloating || undefined}
        data-disabled={isLocked || undefined}
        className={cn("dsn-input-root", className)}
      >
        {before ? (
          <span data-slot="input-before" className="dsn-input-adornment is-before" aria-hidden>
            {before}
          </span>
        ) : null}

        {field}

        {useFloating ? (
          <label
            htmlFor={isLocked ? undefined : inputId}
            data-slot="input-floating-label"
            className={cn("dsn-input-floating-label", before && "has-before")}
          >
            {label}
          </label>
        ) : null}

        {/* Right slot: fixed box so Motion scale doesn't break positioning */}
        <span className="dsn-input-trailing" data-slot="input-trailing">
          {loading ? (
            <span data-slot="input-loading" className="dsn-input-trailing-icon" aria-hidden>
              <Loader2 className="animate-spin" />
            </span>
          ) : null}

          <AnimatePresence initial={false}>
            {showClear ? (
              <m.button
                key="clear"
                type="button"
                data-slot="input-clear"
                className="dsn-input-clear"
                aria-label="Clear"
                tabIndex={-1}
                disabled={isLocked}
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.75 }}
                transition={dsnTransition.fast}
                onClick={handleClear}
              >
                <X />
              </m.button>
            ) : null}
          </AnimatePresence>

          {showAfter ? (
            <span data-slot="input-after" className="dsn-input-trailing-icon" aria-hidden>
              {after}
            </span>
          ) : null}
        </span>
      </div>
    );
  },
);
Input.displayName = "Input";
