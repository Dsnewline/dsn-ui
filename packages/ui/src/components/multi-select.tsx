"use client";

import * as React from "react";
import { Check, ChevronDown, Search, SearchX, X } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { Badge } from "./badge";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

export type MultiSelectOption = {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
  icon?: React.ReactNode;
  avatarSrc?: string;
  avatarFallback?: string;
};

export type MultiSelectProps = {
  options: MultiSelectOption[];
  /** Multi values. Ignored when `multiple={false}`. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Single-select mode (still searchable / avatar-friendly). */
  multiple?: boolean;
  searchable?: boolean;
  clearable?: boolean;
  filled?: boolean;
  locked?: boolean;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  /** Leading icon on trigger */
  before?: React.ReactNode;
  /** Start with the dropdown open (demos). */
  defaultOpen?: boolean;
  className?: string;
  id?: string;
  name?: string;
};

export function MultiSelect({
  options,
  value,
  defaultValue,
  onValueChange,
  multiple = true,
  searchable = true,
  clearable = true,
  filled = false,
  locked = false,
  disabled = false,
  size = "md",
  placeholder = "Select…",
  searchPlaceholder = "Search…",
  emptyText = "Nothing found",
  before,
  defaultOpen = false,
  className,
  id,
  name,
}: MultiSelectProps) {
  const [open, setOpen] = React.useState(defaultOpen);
  const [query, setQuery] = React.useState("");
  const [uncontrolled, setUncontrolled] = React.useState<string[]>(defaultValue ?? []);
  const selected = value ?? uncontrolled;
  const block = disabled || locked;

  const setSelected = (next: string[]) => {
    if (value === undefined) setUncontrolled(next);
    onValueChange?.(next);
  };

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        o.value.toLowerCase().includes(q) ||
        o.description?.toLowerCase().includes(q),
    );
  }, [options, query]);

  const selectedOptions = options.filter((o) => selected.includes(o.value));

  const toggle = (optionValue: string) => {
    if (block) return;
    const option = options.find((o) => o.value === optionValue);
    if (option?.disabled) return;

    if (!multiple) {
      setSelected([optionValue]);
      setOpen(false);
      setQuery("");
      return;
    }

    if (selected.includes(optionValue)) {
      setSelected(selected.filter((v) => v !== optionValue));
    } else {
      setSelected([...selected, optionValue]);
    }
  };

  const clear = () => {
    if (block) return;
    setSelected([]);
  };

  const removeOne = (optionValue: string) => {
    if (block) return;
    setSelected(selected.filter((v) => v !== optionValue));
  };

  return (
    <Popover
      open={block ? false : open}
      onOpenChange={(next) => {
        if (block) return;
        setOpen(next);
        if (!next) setQuery("");
      }}
    >
      <PopoverTrigger asChild>
        <div
          id={id}
          role="combobox"
          tabIndex={block ? -1 : 0}
          data-slot="multi-select-trigger"
          data-size={size}
          data-filled={filled || undefined}
          data-locked={locked || undefined}
          data-multiple={multiple || undefined}
          data-disabled={block || undefined}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-disabled={block || undefined}
          className={cn("dsn-select-trigger dsn-multi-select-trigger", className)}
          onKeyDown={(e) => {
            if (block) return;
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setOpen((v) => !v);
            }
          }}
        >
          {name ? (
            <input type="hidden" name={name} value={selected.join(",")} readOnly />
          ) : null}
          {before ? <span className="dsn-select-before">{before}</span> : null}

          <span className="dsn-select-value dsn-multi-select-value">
            {selectedOptions.length === 0 ? (
              <span className="dsn-select-placeholder">{placeholder}</span>
            ) : multiple ? (
              <span className="dsn-multi-select-badges">
                {selectedOptions.map((opt) => (
                  <Badge
                    key={opt.value}
                    size="sm"
                    variant="secondary"
                    appearance="soft"
                    className="dsn-multi-select-badge"
                    before={
                      opt.avatarSrc || opt.avatarFallback ? (
                        <Avatar className="dsn-multi-select-badge-avatar">
                          {opt.avatarSrc ? <AvatarImage src={opt.avatarSrc} alt="" /> : null}
                          <AvatarFallback>{opt.avatarFallback ?? opt.label.slice(0, 1)}</AvatarFallback>
                        </Avatar>
                      ) : opt.icon ? (
                        opt.icon
                      ) : undefined
                    }
                    onRemove={
                      block
                        ? undefined
                        : () => {
                            removeOne(opt.value);
                          }
                    }
                    removeLabel={`Remove ${opt.label}`}
                  >
                    {opt.label}
                  </Badge>
                ))}
              </span>
            ) : (
              <span className="dsn-multi-select-single">
                {selectedOptions[0]?.avatarSrc || selectedOptions[0]?.avatarFallback ? (
                  <Avatar className="dsn-select-avatar">
                    {selectedOptions[0].avatarSrc ? (
                      <AvatarImage src={selectedOptions[0].avatarSrc} alt="" />
                    ) : null}
                    <AvatarFallback>
                      {selectedOptions[0].avatarFallback ?? selectedOptions[0].label.slice(0, 1)}
                    </AvatarFallback>
                  </Avatar>
                ) : selectedOptions[0]?.icon ? (
                  <span className="dsn-select-item-before">{selectedOptions[0].icon}</span>
                ) : null}
                <span className="truncate">{selectedOptions[0]?.label}</span>
              </span>
            )}
          </span>

          {clearable && selected.length > 0 && !block ? (
            <button
              type="button"
              className="dsn-select-clear"
              aria-label="Clear"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                clear();
              }}
            >
              <X aria-hidden />
            </button>
          ) : null}
          <ChevronDown className="dsn-select-chevron" />
        </div>
      </PopoverTrigger>

      <PopoverContent className="dsn-multi-select-content p-0" align="start">
        {searchable ? (
          <div className="dsn-multi-select-search">
            <Search className="dsn-multi-select-search-icon" aria-hidden />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="dsn-multi-select-search-input"
              autoFocus
            />
            {query ? (
              <button
                type="button"
                className="dsn-select-clear"
                aria-label="Clear search"
                onClick={() => setQuery("")}
              >
                <X aria-hidden />
              </button>
            ) : null}
          </div>
        ) : null}

        <ul role="listbox" aria-multiselectable={multiple || undefined} className="dsn-scroll dsn-multi-select-list">
          {filtered.length === 0 ? (
            <li className="dsn-multi-select-empty" role="presentation">
              <SearchX className="dsn-multi-select-empty-icon" aria-hidden />
              <span className="dsn-multi-select-empty-text">{emptyText}</span>
            </li>
          ) : (
            filtered.map((opt) => {
              const active = selected.includes(opt.value);
              return (
                <li key={opt.value} role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    disabled={opt.disabled}
                    className={cn("dsn-multi-select-option", active && "is-active")}
                    onClick={() => toggle(opt.value)}
                  >
                    {opt.avatarSrc || opt.avatarFallback ? (
                      <Avatar className="dsn-select-avatar">
                        {opt.avatarSrc ? <AvatarImage src={opt.avatarSrc} alt="" /> : null}
                        <AvatarFallback>{opt.avatarFallback ?? opt.label.slice(0, 1)}</AvatarFallback>
                      </Avatar>
                    ) : opt.icon ? (
                      <span className="dsn-select-item-before">{opt.icon}</span>
                    ) : null}
                    <span className="dsn-multi-select-option-copy">
                      <span className="dsn-multi-select-option-label">{opt.label}</span>
                      {opt.description ? (
                        <span className="dsn-multi-select-option-desc">{opt.description}</span>
                      ) : null}
                    </span>
                    {active ? <Check className="dsn-multi-select-check" aria-hidden /> : null}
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
