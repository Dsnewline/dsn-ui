"use client";

import * as React from "react";
import { CheckCircle2, X } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { CountrySelect, type CountrySelectValue } from "./country-select";
import { Input } from "./input";
import { Label } from "./label";
import { buildCountryOptions } from "../lib/countries";
import {
  applyPhoneInput,
  asCountryCode,
  buildPhoneValue,
  countryAllowed,
  dialCodeFor,
  examplePlaceholder,
  placeholderKind,
  reformatForCountry,
  type PhoneInputFormat,
  type PhoneInputValue,
} from "../lib/phone";

export type {
  PhoneInputFormat,
  PhoneInputValue,
  PhoneFieldStatus,
  PhonePlaceholderKind,
} from "../lib/phone";

export type PhoneInputSize = "xs" | "sm" | "md" | "lg";
export type PhoneInputVariant = "default" | "outline" | "filled" | "ghost" | "floating";
export type PhoneInputLayout = "default" | "compact" | "minimal" | "separated";
export type PhonePlaceholderMode = "example" | "custom" | "none";
export type PhoneValidationMode = "blur" | "change" | "submit";

export type PhoneValidationState = {
  isValid: boolean;
  isPossible: boolean;
  e164: string;
  country: string;
  extension: string;
  status: PhoneInputValue["status"];
};

export type PhoneInputProps = {
  defaultCountry?: string;
  country?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: PhoneInputValue) => void;
  onCountryChange?: (country: CountrySelectValue) => void;
  onValidationChange?: (state: PhoneValidationState) => void;
  locale?: string;
  /** @deprecated Prefer `format`. `false` selects national formatting. */
  international?: boolean;
  format?: PhoneInputFormat;
  placeholderMode?: PhonePlaceholderMode;
  /** Example metadata style. The calling code is omitted when it is already shown. */
  placeholderFormat?: PhoneInputFormat;
  size?: PhoneInputSize;
  variant?: PhoneInputVariant;
  layout?: PhoneInputLayout;
  showFlag?: boolean;
  showCountryName?: boolean;
  showDialCode?: boolean;
  allowedCountries?: string[];
  excludedCountries?: string[];
  /** Alias of `excludedCountries`, matching CountrySelect. */
  excludeCountries?: string[];
  priorityCountries?: string[];
  /** Switch country while typing an international number, only when metadata is unambiguous. */
  autoDetectCountry?: boolean;
  /** `true` locks the current country. A string locks that ISO code. */
  fixedCountry?: boolean | string;
  searchable?: boolean;
  clearable?: boolean;
  showExtension?: boolean;
  extension?: string;
  defaultExtension?: string;
  /** Show format validity after `validationMode`. A valid format is not proof the number exists. */
  showValidation?: boolean;
  validationMode?: PhoneValidationMode;
  readOnly?: boolean;
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  success?: boolean;
  helperText?: string;
  label?: string;
  placeholder?: string;
  className?: string;
  id?: string;
  name?: string;
};

function copy(locale: string) {
  const ru = locale.toLowerCase().startsWith("ru");
  return {
    extension: ru ? "Добавочный" : "Extension",
    clear: ru ? "Очистить номер" : "Clear phone number",
    invalid: ru ? "Некорректный формат номера" : "Number format is invalid",
    required: ru ? "Укажите номер" : "Phone number is required",
    incomplete: ru ? "Номер введён не до конца" : "Number is incomplete",
    valid: ru ? "Формат подходит" : "Format looks valid",
    ext: ru ? "доб." : "ext",
  };
}

function toValidation(value: PhoneInputValue): PhoneValidationState {
  return {
    isValid: value.isValid,
    isPossible: value.isPossible,
    e164: value.e164,
    country: value.country,
    extension: value.extension,
    status: value.status,
  };
}

export const PhoneInput = React.forwardRef<HTMLInputElement, PhoneInputProps>(function PhoneInput(
  {
    defaultCountry = "US",
    country,
    value,
    defaultValue = "",
    onValueChange,
    onCountryChange,
    onValidationChange,
    locale = "en",
    international = true,
    format: formatProp,
    placeholderMode,
    placeholderFormat,
    size = "md",
    variant = "default",
    layout = "default",
    showFlag,
    showCountryName,
    showDialCode,
    allowedCountries = [],
    excludedCountries,
    excludeCountries = [],
    priorityCountries,
    autoDetectCountry = false,
    fixedCountry,
    searchable = true,
    clearable = false,
    showExtension = false,
    extension: extensionProp,
    defaultExtension = "",
    showValidation = false,
    validationMode = "blur",
    readOnly,
    disabled,
    required,
    error,
    success,
    helperText,
    label,
    placeholder,
    className,
    id,
    name,
  },
  ref,
) {
  const text = copy(locale);
  const format = formatProp ?? (international ? "international" : "national");
  const excluded = excludedCountries ?? excludeCountries;
  const locked = fixedCountry === true || typeof fixedCountry === "string";
  const lockedCode = typeof fixedCountry === "string" ? fixedCountry : undefined;

  const [internalCountry, setInternalCountry] = React.useState(() =>
    asCountryCode(lockedCode ?? country ?? defaultCountry),
  );
  const selectedCountry = asCountryCode(
    lockedCode ?? country ?? internalCountry,
    asCountryCode(defaultCountry),
  );

  const flag = showFlag ?? true;
  const nameVisible = showCountryName ?? (layout === "default" || layout === "separated");
  const dialVisible = showDialCode ?? layout !== "minimal";
  const inlineCallingCode = format === "international" && !dialVisible;
  const floating = variant === "floating" && Boolean(label);

  const [internalDisplay, setInternalDisplay] = React.useState(() =>
    applyPhoneInput(defaultValue, defaultValue.length, {
      country: selectedCountry,
      format,
      inlineCallingCode,
      autoDetect: false,
      locked: true,
    }).display,
  );
  const [internalExtension, setInternalExtension] = React.useState(defaultExtension);
  const extension = extensionProp !== undefined ? extensionProp : internalExtension;
  const display =
    value !== undefined
      ? applyPhoneInput(value, value.length, {
          country: selectedCountry,
          format,
          inlineCallingCode,
          autoDetect: false,
          locked: true,
        }).display
      : internalDisplay;

  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const caretRef = React.useRef<number | null>(null);
  const [focused, setFocused] = React.useState(false);
  const [blurred, setBlurred] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const options = React.useMemo(() => buildCountryOptions(locale), [locale]);
  const snapshot = React.useMemo(
    () => buildPhoneValue(display, selectedCountry, extension, inlineCallingCode),
    [display, selectedCountry, extension, inlineCallingCode],
  );

  const onValueRef = React.useRef(onValueChange);
  const onCountryRef = React.useRef(onCountryChange);
  const onValidationRef = React.useRef(onValidationChange);
  onValueRef.current = onValueChange;
  onCountryRef.current = onCountryChange;
  onValidationRef.current = onValidationChange;

  React.useLayoutEffect(() => {
    const node = inputRef.current;
    if (!node || caretRef.current == null) return;
    const pos = Math.max(0, Math.min(caretRef.current, node.value.length));
    caretRef.current = null;
    node.setSelectionRange(pos, pos);
  }, [display]);

  React.useEffect(() => {
    const node = inputRef.current;
    const form = node?.form;
    if (!form || validationMode !== "submit") return;
    const mark = () => setSubmitted(true);
    form.addEventListener("submit", mark);
    return () => form.removeEventListener("submit", mark);
  }, [validationMode]);

  const setRefs = React.useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  const publish = React.useCallback((next: PhoneInputValue, countryOption?: CountrySelectValue) => {
    onValueRef.current?.(next);
    onValidationRef.current?.(toValidation(next));
    if (countryOption) onCountryRef.current?.(countryOption);
  }, []);

  const countryOption = React.useCallback(
    (code: string): CountrySelectValue => {
      const found = options.find((item) => item.code === code);
      if (found) return found;
      return {
        code,
        name: code,
        dialCode: dialCodeFor(asCountryCode(code, selectedCountry)),
        searchText: code.toLowerCase(),
      };
    },
    [options, selectedCountry],
  );

  const write = (
    raw: string,
    caret: number,
    source: "edit" | "paste" | "clear",
    nextExtension = extension,
  ) => {
    if (disabled || readOnly) return;
    const applied =
      source === "clear"
        ? { display: "", country: selectedCountry, caret: 0, extension: "" }
        : applyPhoneInput(raw, caret, {
            country: selectedCountry,
            format,
            inlineCallingCode,
            autoDetect: source === "paste" ? true : autoDetectCountry,
            fromPaste: source === "paste",
            locked,
            allowed: allowedCountries,
            excluded,
          });

    const nextCountry = asCountryCode(applied.country, selectedCountry);
    const nextExt = applied.extension ?? nextExtension;
    if (value === undefined) setInternalDisplay(applied.display);
    if (extensionProp === undefined && (source === "clear" || applied.extension)) {
      setInternalExtension(source === "clear" ? "" : nextExt);
    }
    if (country === undefined && lockedCode === undefined && nextCountry !== selectedCountry) {
      setInternalCountry(nextCountry);
    }
    caretRef.current = applied.caret;
    const node = inputRef.current;
    if (node && applied.display === node.value) {
      const pos = Math.max(0, Math.min(applied.caret, node.value.length));
      node.setSelectionRange(pos, pos);
      caretRef.current = null;
    }
    const nextValue = buildPhoneValue(
      applied.display,
      nextCountry,
      source === "clear" ? "" : nextExt,
      inlineCallingCode,
    );
    publish(
      nextValue,
      nextCountry !== selectedCountry ? countryOption(nextCountry) : undefined,
    );
  };

  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const mode = placeholderMode ?? (placeholder !== undefined ? "custom" : "example");
  const kind = placeholderKind({
    format,
    inlineCallingCode,
    showDialCode: dialVisible,
    placeholderFormat,
  });
  const resolvedPlaceholder =
    mode === "none"
      ? ""
      : mode === "custom"
        ? (placeholder ?? "")
        : examplePlaceholder(selectedCountry, kind);

  const showError =
    error === true ||
    (error !== false &&
      showValidation &&
      ((snapshot.status === "invalid" &&
        (validationMode === "change" ||
          (validationMode === "blur" && blurred) ||
          (validationMode === "submit" && submitted))) ||
        ((snapshot.status === "incomplete" || (snapshot.status === "empty" && required)) &&
          ((validationMode === "blur" && blurred && !focused) ||
            (validationMode === "submit" && submitted)))));

  const showSuccess =
    success === true ||
    (success !== false &&
      showValidation &&
      !showError &&
      snapshot.status === "valid" &&
      (validationMode === "change" || blurred || submitted));

  const message =
    helperText ??
    (showError
      ? snapshot.status === "empty"
        ? text.required
        : snapshot.status === "incomplete"
          ? text.incomplete
          : text.invalid
      : showSuccess
        ? text.valid
        : "");

  const inputSize = size === "lg" ? "lg" : size === "xs" ? "sm" : size;

  const countrySelect = flag || nameVisible || dialVisible ? (
    <CountrySelect
      value={selectedCountry}
      locale={locale}
      searchable={searchable}
      showFlag={flag}
      showCountryName={nameVisible}
      showDialCode={dialVisible}
      showChevron={layout !== "minimal"}
      priorityCountries={priorityCountries}
      excludeCountries={excluded}
      allowedCountries={allowedCountries}
      disabled={disabled}
      readOnly={readOnly || locked}
      required={required}
      error={showError}
      size={size}
      variant={layout === "minimal" ? "ghost" : variant === "floating" ? "outline" : variant}
      className={cn(
        "dsn-phone-country",
        layout === "separated" && "w-[12.5rem] shrink-0",
        layout === "default" && "w-auto max-w-[14.5rem] shrink-0",
        (layout === "compact" || layout === "minimal") && "w-auto shrink-0",
      )}
      onValueChange={(item) => {
        if (locked || disabled || readOnly) return;
        if (!countryAllowed(item.code, allowedCountries, excluded)) return;
        const next = asCountryCode(item.code, selectedCountry);
        if (country === undefined && lockedCode === undefined) setInternalCountry(next);
        const reformatted = reformatForCountry(
          display,
          selectedCountry,
          next,
          format,
          inlineCallingCode,
        );
        if (value === undefined) setInternalDisplay(reformatted);
        caretRef.current = reformatted.length;
        publish(buildPhoneValue(reformatted, next, extension, inlineCallingCode), item);
      }}
    />
  ) : null;

  const field = (
    <div className="dsn-phone-field">
      {layout === "minimal" ? countrySelect : null}
      <Input
        ref={setRefs}
        id={inputId}
        name={name}
        type="tel"
        inputMode="tel"
        autoComplete={inlineCallingCode || format === "international" ? "tel" : "tel-national"}
        size={inputSize}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        label={floating ? label : undefined}
        floating={floating}
        aria-invalid={showError || undefined}
        aria-describedby={message ? hintId : undefined}
        placeholder={resolvedPlaceholder}
        value={display}
        className="dsn-phone-number"
        onFocus={() => setFocused(true)}
        onBlur={() => {
          setFocused(false);
          setBlurred(true);
        }}
        onKeyDown={(event) => {
          if (disabled || readOnly) return;
          if (event.key !== "Backspace" && event.key !== "Delete") return;
          if (event.metaKey || event.ctrlKey || event.altKey) return;
          const input = event.currentTarget;
          const start = input.selectionStart ?? 0;
          const end = input.selectionEnd ?? 0;
          if (start !== end) return;
          const current = input.value;
          if (event.key === "Backspace") {
            if (start === 0 || /\d/.test(current[start - 1] ?? "")) return;
            event.preventDefault();
            let digit = start - 2;
            while (digit >= 0 && !/\d/.test(current[digit] ?? "")) digit -= 1;
            if (digit < 0) {
              write(current.slice(start), 0, "edit");
              return;
            }
            write(current.slice(0, digit) + current.slice(start), digit, "edit");
            return;
          }
          if (start >= current.length || /\d/.test(current[start] ?? "")) return;
          event.preventDefault();
          let digit = start + 1;
          while (digit < current.length && !/\d/.test(current[digit] ?? "")) digit += 1;
          if (digit >= current.length) return;
          write(current.slice(0, start) + current.slice(digit + 1), start, "edit");
        }}
        onChange={(event) => {
          const next = event.target.value;
          const caret = event.target.selectionStart ?? next.length;
          write(next, caret, "edit");
        }}
        onPaste={(event) => {
          const pasted = event.clipboardData.getData("text");
          if (!pasted) return;
          event.preventDefault();
          const input = event.currentTarget;
          const start = input.selectionStart ?? display.length;
          const end = input.selectionEnd ?? display.length;
          const merged = `${display.slice(0, start)}${pasted}${display.slice(end)}`;
          write(merged, start + pasted.length, "paste");
        }}
      />
      {showSuccess ? (
        <span className="dsn-phone-status" data-state="success" aria-hidden>
          <CheckCircle2 />
        </span>
      ) : null}
      {clearable && display && !disabled && !readOnly ? (
        <button
          type="button"
          className="dsn-phone-clear"
          aria-label={text.clear}
          onClick={() => {
            write("", 0, "clear");
            inputRef.current?.focus();
          }}
        >
          <X />
        </button>
      ) : null}
    </div>
  );

  return (
    <div
      className={cn("dsn-phone", className)}
      data-layout={layout}
      data-variant={variant}
      data-size={size}
      data-invalid={showError || undefined}
      data-success={showSuccess || undefined}
      data-disabled={disabled || undefined}
    >
      {label && !floating ? (
        <Label htmlFor={inputId}>
          {label}
          {required ? <span aria-hidden> *</span> : null}
        </Label>
      ) : null}
      <div className="dsn-phone-control">
        {layout !== "minimal" ? countrySelect : null}
        {field}
        {showExtension ? (
          <Input
            className="dsn-phone-ext"
            type="text"
            inputMode="numeric"
            autoComplete="tel-extension"
            size={inputSize}
            disabled={disabled}
            readOnly={readOnly}
            aria-label={text.extension}
            placeholder={text.ext}
            value={extension}
            onChange={(event) => {
              const next = event.target.value.replace(/[^\d]/g, "");
              if (extensionProp === undefined) setInternalExtension(next);
              publish(buildPhoneValue(display, selectedCountry, next, inlineCallingCode));
            }}
          />
        ) : null}
      </div>
      {message ? (
        <p id={hintId} className="dsn-phone-hint" data-invalid={showError || undefined} data-success={showSuccess || undefined}>
          {message}
        </p>
      ) : null}
    </div>
  );
});

PhoneInput.displayName = "PhoneInput";
