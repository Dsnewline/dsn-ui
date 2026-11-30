"use client";

import * as React from "react";
<<<<<<< HEAD
import { format, isValid, parse, type Locale } from "date-fns";
import { enUS } from "date-fns/locale";
import { Clock } from "@dsnewline/icons";
import {
  dateMatchModifiers,
  TZDate,
  type DateRange as DayPickerDateRange,
  type Matcher,
  type PropsRange,
} from "react-day-picker";
import { cn } from "@dsnewline/utils";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { Input } from "./input";
import { Popover, PopoverContent, PopoverPortal, PopoverTrigger } from "./popover";

export type DatePickerProps = Pick<
  React.AriaAttributes,
  "aria-label" | "aria-describedby" | "aria-invalid"
> & {
  value?: Date | null;
  defaultValue?: Date;
  onChange?: (date: Date | undefined) => void;
  onInputChange?: (text: string) => void;
  editable?: boolean;
  readOnly?: boolean;
  minDate?: Date;
  maxDate?: Date;
  calendarProps?: Omit<React.ComponentProps<typeof Calendar>, "mode" | "selected" | "onSelect">;
=======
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
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  placeholder?: string;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  formatString?: string;
<<<<<<< HEAD
  presentation?: "popover" | "inline";
=======
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  trigger?: "input" | "button";
  className?: string;
  id?: string;
  align?: React.ComponentProps<typeof PopoverContent>["align"];
};

<<<<<<< HEAD
export type DatePickerRange = DayPickerDateRange;

export type MultiDatePickerProps = Omit<DatePickerProps, "value" | "defaultValue" | "onChange" | "onInputChange" | "trigger"> & {
  value?: Date[];
  defaultValue?: Date[];
  onChange?: (dates: Date[]) => void;
  dateInputLabel?: string;
  addLabel?: string;
  doneLabel?: string;
  invalidDateLabel?: string;
  dimBackground?: boolean;
};

export function MultiDatePicker({
  value,
  defaultValue = [],
  onChange,
  placeholder = "Pick dates",
  editable = true,
  dateInputLabel = "Date to add",
  addLabel = "Add",
  doneLabel = "Done",
  invalidDateLabel = "Enter an available date.",
  dimBackground = false,
  formatString = "dd.MM.yyyy",
  presentation = "popover",
  disabled,
  readOnly,
  minDate,
  maxDate,
  calendarProps,
  size = "md",
  align,
  className,
  id,
  ...accessibility
}: MultiDatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const [draft, setDraft] = React.useState("");
  const [invalid, setInvalid] = React.useState(false);
  const [visibleMonth, setVisibleMonth] = React.useState<Date>();
  const inputId = React.useId();
  const dates = value ?? uncontrolled;
  const blocked = disabled || readOnly;
  const timeZone = calendarProps?.timeZone;
  const locale = calendarProps?.locale ? { ...enUS, ...calendarProps.locale } : undefined;
  const disabledDates = buildDisabledDates(calendarProps?.disabled, minDate, maxDate, timeZone);
  const dateKey = (date: Date) => format(inCalendarTimeZone(date, timeZone), "yyyy-MM-dd");

  function update(next: Date[]) {
    if (value === undefined) setUncontrolled(next);
    onChange?.(next);
  }

  function addDate() {
    const next = parseDatePickerValue(draft.trim(), formatString, { locale, timeZone });
    if (!next || dateMatchModifiers(next, disabledDates)) {
      setInvalid(true);
      return;
    }
    if (!dates.some((date) => dateKey(date) === dateKey(next))) update([...dates, next]);
    setVisibleMonth(next);
    calendarProps?.onMonthChange?.(next);
    setDraft("");
    setInvalid(false);
  }

  const content = (
    <>
      {editable && !blocked && (
        <div className="dsn-multi-date-entry">
          <div className="dsn-multi-date-entry-row">
            <Input
              id={inputId}
              size="sm"
              aria-label={dateInputLabel}
              aria-invalid={invalid || undefined}
              aria-describedby={invalid ? `${inputId}-error` : undefined}
              placeholder={formatString.toUpperCase()}
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value);
                setInvalid(false);
              }}
              onKeyDown={(event) => {
                if (event.key !== "Enter") return;
                event.preventDefault();
                addDate();
              }}
            />
            <Button type="button" size="sm" variant="outline" onClick={addDate} disabled={!draft.trim()}>{addLabel}</Button>
          </div>
          {invalid && <p id={`${inputId}-error`} role="status" className="dsn-form-message">{invalidDateLabel}</p>}
        </div>
      )}
      <Calendar
        defaultMonth={dates[0]}
        {...calendarProps}
        month={calendarProps?.month ?? visibleMonth}
        onMonthChange={(month) => {
          setVisibleMonth(month);
          calendarProps?.onMonthChange?.(month);
        }}
        mode="multiple"
        selected={dates}
        disabled={blocked || disabledDates}
        onSelect={(next) => update(next ?? [])}
      />
    </>
  );

  if (presentation === "inline") return <div id={id} className={className} {...accessibility}>{content}</div>;

  return (
    <Popover open={!blocked && open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          size={size}
          disabled={blocked}
          className={cn("dsn-date-picker-trigger", className)}
          {...accessibility}
        >
          <Clock aria-hidden />
          {placeholder}{dates.length ? ` (${dates.length})` : null}
        </Button>
      </PopoverTrigger>
      {!blocked && open && dimBackground && (
        <PopoverPortal><div aria-hidden className="dsn-date-picker-backdrop" /></PopoverPortal>
      )}
      <PopoverContent align={align} className="dsn-date-picker-content w-auto p-0">
        {content}
        <div className="dsn-multi-date-footer">
          <Button variant="outline" size="sm" type="button" onClick={() => setOpen(false)}>{doneLabel}</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export type DateRangePickerProps = Omit<
  DatePickerProps,
  "value" | "defaultValue" | "onChange" | "onInputChange" | "editable" | "calendarProps" | "trigger"
> & {
  value?: DatePickerRange | null;
  defaultValue?: DatePickerRange;
  onChange?: (range: DatePickerRange | undefined) => void;
  calendarProps?: DatePickerProps["calendarProps"] &
    Pick<PropsRange, "min" | "max" | "excludeDisabled" | "resetOnSelect">;
  closeOnSelect?: boolean;
};

function buildDisabledDates(
  matchers?: Matcher | Matcher[],
  minDate?: Date,
  maxDate?: Date,
  timeZone?: string,
) {
  return [
    ...[matchers].flat().filter((matcher) => matcher !== undefined),
    ...(minDate ? [{ before: inCalendarTimeZone(minDate, timeZone) }] : []),
    ...(maxDate ? [{ after: inCalendarTimeZone(maxDate, timeZone) }] : []),
  ];
}

function inCalendarTimeZone(date: Date, timeZone?: string) {
  return timeZone ? new TZDate(date, timeZone) : date;
}

=======
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
export function DatePicker({
  value,
  defaultValue,
  onChange,
<<<<<<< HEAD
  onInputChange,
  editable = false,
  readOnly = false,
  minDate,
  maxDate,
  calendarProps,
=======
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  placeholder = "Pick a date",
  disabled = false,
  size = "md",
  formatString = "PPP",
<<<<<<< HEAD
  presentation = "popover",
=======
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  trigger = "input",
  className,
  id,
  align = "start",
<<<<<<< HEAD
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [uncontrolled, setUncontrolled] = React.useState<Date | undefined>(defaultValue);
  const selected = value === undefined ? uncontrolled : (value ?? undefined);
  const [draft, setDraft] = React.useState<string | null>(null);
  const [invalid, setInvalid] = React.useState(false);
  const [visibleMonth, setVisibleMonth] = React.useState<Date>();
  const blocked = disabled || readOnly;
  const timeZone = calendarProps?.timeZone;
  const locale = calendarProps?.locale ? { ...enUS, ...calendarProps.locale } : undefined;
  const disabledDates = buildDisabledDates(calendarProps?.disabled, minDate, maxDate, timeZone);

  const commitInput = () => {
    if (draft === null || blocked) return;
    const next = draft.trim()
      ? parseDatePickerValue(draft.trim(), formatString, { locale, timeZone })
      : undefined;
    if ((draft.trim() && !next) || (next && dateMatchModifiers(next, disabledDates))) {
      setInvalid(true);
      return;
    }
    setSelected(next);
    if (next) {
      setVisibleMonth(next);
      calendarProps?.onMonthChange?.(next);
    }
    setDraft(null);
    setInvalid(false);
  };
=======
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [uncontrolled, setUncontrolled] = React.useState<Date | undefined>(defaultValue);
  const selected = value ?? uncontrolled;
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f

  const setSelected = (next: Date | undefined) => {
    if (value === undefined) setUncontrolled(next);
    onChange?.(next);
  };

<<<<<<< HEAD
  const label =
    selected && isValid(selected)
      ? format(inCalendarTimeZone(selected, timeZone), formatString, { locale })
      : placeholder;
  const accessibility = {
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedBy,
    "aria-invalid": invalid || ariaInvalid,
  };
  const calendar = (
    <Calendar
      defaultMonth={selected}
      {...calendarProps}
      month={calendarProps?.month ?? visibleMonth}
      onMonthChange={(month) => {
        setVisibleMonth(month);
        calendarProps?.onMonthChange?.(month);
      }}
      mode="single"
      selected={selected}
      disabled={blocked || disabledDates}
      onSelect={(date) => {
        setSelected(date);
        setDraft(null);
        setInvalid(false);
        setOpen(false);
      }}
    />
  );

  const dateInput = (
    <Input
      id={id}
      type="text"
      size={size}
      value={draft ?? (selected ? label : "")}
      placeholder={placeholder}
      {...accessibility}
      aria-label={ariaLabel ?? (id ? undefined : placeholder)}
      disabled={disabled}
      readOnly={readOnly}
      onChange={(event) => {
        setDraft(event.target.value);
        setInvalid(false);
        onInputChange?.(event.target.value);
      }}
      onBlur={commitInput}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          commitInput();
        }
      }}
    />
  );

  if (presentation === "inline") {
    return (
      <div id={editable ? undefined : id} className={cn(editable && "inline-grid gap-2", className)} {...(editable ? {} : accessibility)}>
        {editable ? dateInput : null}
        {calendar}
      </div>
    );
  }

  return (
    <Popover open={!blocked && open} onOpenChange={(next) => !blocked && setOpen(next)}>
      {editable ? (
        <div className={cn("dsn-date-picker-editable", className)}>
          {dateInput}
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="icon"
              disabled={blocked}
              aria-label={placeholder}
            >
              <Clock aria-hidden />
            </Button>
          </PopoverTrigger>
        </div>
      ) : (
        <PopoverTrigger asChild>
          {trigger === "button" ? (
            <Button
              type="button"
              variant="outline"
              size={size}
              disabled={blocked}
              id={id}
              data-slot="date-picker-trigger"
              {...accessibility}
              className={cn("dsn-date-picker-trigger", !selected && "is-placeholder", className)}
            >
              <Clock aria-hidden />
              {label}
            </Button>
          ) : (
            <button
              type="button"
              id={id}
              disabled={blocked}
              data-slot="date-picker-trigger"
              data-size={size}
              {...accessibility}
              className={cn(
                "dsn-date-picker-input-wrap",
                "dsn-select-trigger",
                "dsn-date-picker-input-trigger",
                !selected && "is-placeholder",
                className,
              )}
            >
              <span className="dsn-select-value">
                {selected ? label : <span className="dsn-select-placeholder">{placeholder}</span>}
              </span>
              <Clock className="dsn-select-chevron" aria-hidden />
            </button>
          )}
        </PopoverTrigger>
      )}
      <PopoverContent align={align} className="dsn-date-picker-content w-auto p-0">
        {calendar}
      </PopoverContent>
    </Popover>
  );
}

export function DateRangePicker({
  value,
  defaultValue,
  onChange,
  minDate,
  maxDate,
  calendarProps,
  placeholder = "Pick a date range",
  disabled = false,
  readOnly = false,
  size = "md",
  formatString = "PP",
  presentation = "popover",
  closeOnSelect = true,
  className,
  id,
  align = "start",
  ...accessibility
}: DateRangePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const range = value === undefined ? uncontrolled : (value ?? undefined);
  const timeZone = calendarProps?.timeZone;
  const locale = calendarProps?.locale ? { ...enUS, ...calendarProps.locale } : undefined;
  const blocked = disabled || readOnly;
  const formatDate = (date?: Date) =>
    date && isValid(date)
      ? format(inCalendarTimeZone(date, timeZone), formatString, { locale })
      : undefined;
  const fromLabel = formatDate(range?.from);
  const toLabel = formatDate(range?.to);
  const label = fromLabel && toLabel ? `${fromLabel} – ${toLabel}` : (fromLabel ?? placeholder);
  const calendar = (
    <Calendar
      defaultMonth={range?.from}
      min={1}
      resetOnSelect
      excludeDisabled
      autoFocus={presentation === "popover"}
      {...calendarProps}
      mode="range"
      selected={range}
      disabled={blocked || buildDisabledDates(calendarProps?.disabled, minDate, maxDate, timeZone)}
      onSelect={(next) => {
        if (value === undefined) setUncontrolled(next);
        onChange?.(next);
        if (closeOnSelect && next?.from && next.to) setOpen(false);
      }}
    />
  );

  if (presentation === "inline") {
    return (
      <div id={id} className={className} {...accessibility}>
        {calendar}
      </div>
    );
  }

  return (
    <Popover open={!blocked && open} onOpenChange={(next) => !blocked && setOpen(next)}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size={size}
          disabled={blocked}
          id={id}
          data-slot="date-range-picker-trigger"
          className={cn("dsn-date-picker-trigger", !fromLabel && "is-placeholder", className)}
          {...accessibility}
        >
          <Clock aria-hidden />
          {label}
        </Button>
      </PopoverTrigger>
      <PopoverContent align={align} className="dsn-date-picker-content w-auto p-0">
        {calendar}
=======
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
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
      </PopoverContent>
    </Popover>
  );
}

<<<<<<< HEAD
export function parseDatePickerValue(
  text: string,
  formatString = "PPP",
  { locale, timeZone }: { locale?: Locale; timeZone?: string } = {},
) {
  const referenceDate = timeZone ? new TZDate(new Date(), timeZone) : new Date();
  const parsed = parse(text, formatString, referenceDate, { locale });
=======
export function parseDatePickerValue(text: string, formatString = "PPP") {
  const parsed = parse(text, formatString, new Date());
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  return isValid(parsed) ? parsed : undefined;
}
