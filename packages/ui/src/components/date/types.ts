/**
 * Shared date contract for Calendar, Date Picker, and Time Picker.
 *
 * A calendar date, a wall-clock time, and an absolute instant are different
 * values. Never turn a DateValue into UTC with `toISOString().slice(0, 10)` —
 * that shifts the selected day. Serialize DateValue as `YYYY-MM-DD`.
 *
 * This folder is the only place for parse, format, grid, and zone math.
 * Components import it; they do not reimplement it.
 */

/** Calendar day `YYYY-MM-DD`. Not an instant and not a timezone. */
export type DateValue = string;

/** `YYYY-MM`. */
export type MonthValue = string;

/** `YYYY`. */
export type YearValue = string;

/** Inclusive calendar range. Ends may be null while the user is still choosing. */
export type DateRange = {
  start: DateValue | null;
  end: DateValue | null;
};

/**
 * Wall-clock time `HH:mm` or `HH:mm:ss` in 24-hour form.
 * No date and no offset. 12-hour display is a format, not a stored value.
 */
export type TimeValue = string;

export type TimeRange = {
  start: TimeValue | null;
  end: TimeValue | null;
};

/** Calendar date plus wall time. `timeZone` is an IANA name when the value is zoned. */
export type DateTimeValue = {
  date: DateValue;
  time: TimeValue;
  timeZone?: string;
};

export type DateTimeRange = {
  start: DateTimeValue | null;
  end: DateTimeValue | null;
};

/** 0 = Sunday … 6 = Saturday. ISO weeks use 1 (Monday). */
export type WeekStartsOn = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type CalendarSelectionMode =
  | "single"
  | "multiple"
  | "range"
  | "multiple-ranges"
  | "week"
  | "month"
  | "year";

export type CalendarView = "day" | "month" | "year" | "decade";

export type CalendarEvent = {
  id: string;
  date: DateValue;
  label?: string;
  /** Token name or CSS color. Prefer a token (`--primary`) over a raw palette. */
  color?: string;
};

export type DateFieldPart = "year" | "month" | "day";

export type DateSegments = {
  year: string;
  month: string;
  day: string;
};

export type TimeFieldPart = "hour" | "minute" | "second" | "dayPeriod";

export type ZonedInstant = {
  /** Absolute moment. */
  instant: Date;
  /** Requested wall time exists in that zone. */
  valid: boolean;
  /** Wall time occurs twice (fall back). `instant` is the earlier offset. */
  ambiguous: boolean;
  alternative?: Date;
};

export type DatePresetId =
  | "today"
  | "yesterday"
  | "last7"
  | "last30"
  | "thisMonth"
  | "lastMonth"
  | "thisYear";

export type DatePreset = {
  id: string;
  range: DateRange;
};

export type TimeInterval = {
  start: TimeValue;
  end: TimeValue;
};

export type CalendarCell = {
  date: DateValue;
  outside: boolean;
  weekday: WeekStartsOn;
  weekNumber: number;
};

export type DateConstraintOptions = {
  minDate?: DateValue;
  maxDate?: DateValue;
  disabledDates?: DateValue[];
  /** Weekdays that cannot be selected (0 = Sunday). */
  disabledWeekdays?: WeekStartsOn[];
  isDateDisabled?: (date: DateValue) => boolean;
};

export type RangeConstraintOptions = {
  /** Inclusive day count. */
  minRange?: number;
  maxRange?: number;
};

export type TimeConstraintOptions = {
  minTime?: TimeValue;
  maxTime?: TimeValue;
  disabledTimes?: TimeValue[];
  disabledHours?: number[];
  disabledMinutes?: number[];
  disabledSeconds?: number[];
  disabledIntervals?: TimeInterval[];
  /** When true, a range may cross midnight (`22:00`–`06:00`). */
  allowOvernight?: boolean;
};
