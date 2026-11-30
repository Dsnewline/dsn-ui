import {
  addDays,
  compareDateValues,
  isDateInRange,
  isValidDateValue,
  rangeLengthDays,
  weekdayOf,
} from "./calendar-date";
import type { DateConstraintOptions, DateRange, DateValue, RangeConstraintOptions } from "./types";

export function isDateDisabled(date: DateValue, options: DateConstraintOptions = {}): boolean {
  if (!isValidDateValue(date)) return true;
  if (options.minDate && compareDateValues(date, options.minDate) < 0) return true;
  if (options.maxDate && compareDateValues(date, options.maxDate) > 0) return true;
  if (options.disabledDates?.includes(date)) return true;
  if (options.disabledWeekdays?.includes(weekdayOf(date))) return true;
  if (options.isDateDisabled?.(date)) return true;
  return false;
}

export function isRangeLengthAllowed(range: DateRange, options: RangeConstraintOptions = {}): boolean {
  const length = rangeLengthDays(range);
  if (length == null) return false;
  if (options.minRange != null && length < options.minRange) return false;
  if (options.maxRange != null && length > options.maxRange) return false;
  return true;
}

export function clampRangeEnd(start: DateValue, end: DateValue, options: RangeConstraintOptions = {}): DateValue {
  const normalized = start <= end ? { start, end } : { start: end, end: start };
  if (isRangeLengthAllowed(normalized, options)) return normalized.end ?? end;
  const length = rangeLengthDays(normalized) ?? 1;
  if (options.maxRange != null && length > options.maxRange) {
    return addDays(normalized.start ?? start, options.maxRange - 1);
  }
  return normalized.end ?? end;
}

export function rangeHasDisabledDate(range: DateRange, options: DateConstraintOptions = {}): boolean {
  if (!range.start || !range.end) return false;
  const start = range.start <= range.end ? range.start : range.end;
  const end = range.start <= range.end ? range.end : range.start;
  let cursor = start;
  while (cursor <= end) {
    if (isDateDisabled(cursor, options)) return true;
    cursor = addDays(cursor, 1);
  }
  return false;
}

export function isDateBetween(date: DateValue, range: DateRange): boolean {
  return isDateInRange(date, range, true);
}
