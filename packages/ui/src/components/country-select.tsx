"use client";

import * as React from "react";
import { Flag } from "@dsnewline/flags";
import { ChevronDown, Search, SearchX, X } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import {
  buildCountryOptions,
  filterCountries,
  type CountryOption,
} from "../lib/countries";

export type CountrySelectValue = CountryOption;
export type CountrySelectSize = "xs" | "sm" | "md" | "lg";
export type CountrySelectVariant = "default" | "outline" | "filled" | "ghost";

export type CountrySelectProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (country: CountrySelectValue) => void;
  locale?: string;
  searchable?: boolean;
  showFlag?: boolean;
  showCountryName?: boolean;
  showDialCode?: boolean;
  showChevron?: boolean;
  priorityCountries?: string[];
  excludeCountries?: string[];
  allowedCountries?: string[];
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  error?: boolean;
  placeholder?: string;
  className?: string;
  id?: string;
  name?: string;
  size?: CountrySelectSize;
  variant?: CountrySelectVariant;
};

export function CountrySelect({
  value,
  defaultValue,
  onValueChange,
  locale = "en",
  searchable = true,
  showFlag = true,
  showCountryName = true,
  showDialCode = true,
  showChevron = true,
  priorityCountries = [],
  excludeCountries = [],
  allowedCountries = [],
  disabled,
  readOnly,
  required,
  error,
  placeholder,
  className,
  id,
  name,
  size = "md",
  variant = "default",
}: CountrySelectProps) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue?.toUpperCase() ?? "");
  const selectedCode = (value ?? uncontrolled)?.toUpperCase() ?? "";

  const options = React.useMemo(() => buildCountryOptions(locale), [locale]);
  const filtered = React.useMemo(
    () => filterCountries(options, query, priorityCountries, excludeCountries, allowedCountries),
    [options, query, priorityCountries, excludeCountries, allowedCountries],
  );
  const selected = options.find((item) => item.code === selectedCode);

  const select = (item: CountryOption) => {
    if (value === undefined) setUncontrolled(item.code);
    onValueChange?.(item);
    setOpen(false);
    setQuery("");
  };

  const label =
    placeholder ??
    (locale.startsWith("ru") ? "Выберите страну" : "Select country");

  const sizeClass =
    size === "xs"
      ? "h-7 gap-1.5 px-2 text-[12px]"
      : size === "sm"
        ? "h-8 gap-1.5 px-2.5 text-[12px]"
        : size === "lg"
          ? "h-10 px-3 text-[15px]"
          : "h-9 px-3 text-[length:var(--font-size-sm)]";

  const variantClass =
    variant === "filled"
      ? "border border-transparent bg-[var(--muted)] shadow-none"
      : variant === "ghost"
        ? "border border-transparent bg-transparent shadow-none"
        : variant === "outline"
          ? "border border-[var(--border)] bg-transparent shadow-[var(--shadow-xs)]"
          : "border border-[var(--input)] bg-transparent shadow-[var(--shadow-xs)]";

  const flagSize = size === "xs" || size === "sm" ? 16 : 18;

  return (
    <Popover
      open={readOnly || disabled ? false : open}
      onOpenChange={(next) => {
        if (readOnly || disabled) return;
        setOpen(next);
        if (!next) setQuery("");
      }}
    >
      <PopoverTrigger asChild>
        <button
          type="button"
          id={id}
          disabled={disabled}
          data-slot="country-select"
          data-size={size}
          data-variant={variant}
          aria-required={required || undefined}
          aria-invalid={error || undefined}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={selected ? `${selected.name} ${selected.dialCode}` : label}
          className={cn(
            "flex w-full items-center gap-2 rounded-[var(--radius)] text-left text-[var(--foreground)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]",
            "disabled:cursor-not-allowed disabled:opacity-50",
            sizeClass,
            variantClass,
            error && "border-[var(--destructive)]",
            className,
          )}
        >
          {name ? <input type="hidden" name={name} value={selectedCode} readOnly /> : null}
          {showFlag && selected ? <Flag country={selected.code} size={flagSize} /> : null}
          {showCountryName || !selected ? (
            <span className={cn("min-w-0 flex-1 truncate", !selected && "text-[var(--muted-foreground)]")}>
              {selected ? selected.name : label}
            </span>
          ) : null}
          {showDialCode && selected ? (
            <span className="shrink-0 text-[var(--muted-foreground)]">{selected.dialCode}</span>
          ) : null}
          {showChevron ? <ChevronDown className="size-4 shrink-0 opacity-60" /> : null}
        </button>
      </PopoverTrigger>
      <PopoverContent className="dsn-country-select-content p-0" align="start">
        {searchable ? (
          <div className="dsn-country-select-search">
            <Search className="dsn-country-select-search-icon" aria-hidden />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={locale.startsWith("ru") ? "Поиск…" : "Search…"}
              className="dsn-country-select-search-input"
              autoFocus
            />
            {query ? (
              <button
                type="button"
                className="dsn-select-clear"
                aria-label={locale.startsWith("ru") ? "Очистить" : "Clear search"}
                onClick={() => setQuery("")}
              >
                <X aria-hidden />
              </button>
            ) : null}
          </div>
        ) : null}
        <ul
          role="listbox"
          className="dsn-scroll dsn-country-select-list"
          aria-label={label}
        >
          {filtered.length === 0 ? (
            <li className="dsn-country-select-empty" role="presentation">
              <SearchX className="dsn-country-select-empty-icon" aria-hidden />
              <span>
                {locale.startsWith("ru") ? "Ничего не найдено" : "No results"}
              </span>
            </li>
          ) : (
            filtered.map((item) => {
              const active = item.code === selectedCode;
              return (
                <li key={item.code} role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    className={cn(
                      "dsn-country-select-option",
                      active && "is-active",
                    )}
                    onClick={() => select(item)}
                  >
                    {showFlag ? <Flag country={item.code} size={18} /> : null}
                    <span className="dsn-country-select-option-name">{item.name}</span>
                    <span className="dsn-country-select-option-code">{item.code}</span>
                    {showDialCode ? (
                      <span className="dsn-country-select-option-dial">{item.dialCode}</span>
                    ) : null}
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
