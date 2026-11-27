"use client";

import * as React from "react";
import { format, isValid, parse } from "date-fns";
import { Clock } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

export type DatePickerProps = {
  value?: Date;
  defaultValue?: Date;
  onChange?: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  formatString?: string;
  trigger?: "input" | "button";
  className?: string;
  id?: string;
  align?: React.ComponentProps<typeof PopoverContent>["align"];
};

export function DatePicker({
  value,
  defaultValue,
  onChange,
  placeholder = "Pick a date",
  disabled = false,
  size = "md",
  formatString = "PPP",
  trigger = "input",
  className,
  id,
  align = "start",
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [uncontrolled, setUncontrolled] = React.useState<Date | undefined>(defaultValue);
  const selected = value ?? uncontrolled;

  const setSelected = (next: Date | undefined) => {
    if (value === undefined) setUncontrolled(next);
    onChange?.(next);
  };

  const label = selected ? format(selected, formatString) : placeholder;

  return (
    <Popover open={disabled ? false : open} onOpenChange={(next) => !disabled && setOpen(next)}>
      <PopoverTrigger asChild>
        {trigger === "button" ? (
          <Button
            type="button"
            variant="outline"
            size={size}
            disabled={disabled}
            id={id}
            data-slot="date-picker-trigger"
            className={cn("dsn-date-picker-trigger", !selected && "is-placeholder", className)}
          >
            <Clock aria-hidden />
            {label}
          </Button>
        ) : (
          <button
            type="button"
            id={id}
            disabled={disabled}
            data-slot="date-picker-trigger"
            data-size={size}
            className={cn(
              "dsn-date-picker-input-wrap",
              "dsn-select-trigger",
              "dsn-date-picker-input-trigger",
              !selected && "is-placeholder",
              className,
            )}
          >
            <span className="dsn-select-value">
              {selected ? (
                format(selected, formatString)
              ) : (
                <span className="dsn-select-placeholder">{placeholder}</span>
              )}
            </span>
            <Clock className="dsn-select-chevron" aria-hidden />
          </button>
        )}
      </PopoverTrigger>
      <PopoverContent align={align} className="dsn-date-picker-content p-0 w-auto">
        <Calendar
          mode="single"
          selected={selected}
          onSelect={(date) => {
            setSelected(date);
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

export function parseDatePickerValue(text: string, formatString = "PPP") {
  const parsed = parse(text, formatString, new Date());
  return isValid(parsed) ? parsed : undefined;
}
