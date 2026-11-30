import type {
  CalendarCell,
  DateFieldPart,
  DatePreset,
  DateRange,
  DateSegments,
  DateValue,
  MonthValue,
  WeekStartsOn,
  YearValue,
} from "./types";

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

/** Local calendar fields only. Does not read UTC components. */
export function dateToDateValue(date: Date): DateValue {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

/** Local midnight of that calendar day. */
export function dateValueToDate(value: DateValue): Date {
  const [year = NaN, month = NaN, day = NaN] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function isValidDateValue(value: string | null | undefined): value is DateValue {
  if (!value || !ISO_DATE.test(value)) return false;
  return dateToDateValue(dateValueToDate(value)) === value;
}

export function parseDateValue(input: string | Date | null | undefined, pattern?: string): DateValue | null {
  if (input == null || input === "") return null;
  if (input instanceof Date) {
    if (Number.isNaN(input.getTime())) return null;
    return dateToDateValue(input);
  }
  const trimmed = input.trim();
  if (isValidDateValue(trimmed)) return trimmed;
  if (!pattern) {
    const flexible = parseLooseDate(trimmed);
    return flexible && isValidDateValue(flexible) ? flexible : null;
  }
  const parsed = parseWithPattern(trimmed, pattern);
  return parsed && isValidDateValue(parsed) ? parsed : null;
}

function parseLooseDate(input: string): string | null {
  const iso = input.match(/^(\d{4})[./-](\d{1,2})[./-](\d{1,2})$/);
  if (iso) return `${iso[1]}-${pad2(Number(iso[2]))}-${pad2(Number(iso[3]))}`;
  const dmy = input.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
  if (dmy) return `${dmy[3]}-${pad2(Number(dmy[2]))}-${pad2(Number(dmy[1]))}`;
  return null;
}

function parseWithPattern(input: string, pattern: string): string | null {
  const tokens = pattern.match(/yyyy|yy|MM|M|dd|d/g);
  if (!tokens) return parseLooseDate(input);
  const source = input.match(/\d+/g);
  if (!source || source.length < tokens.length) return null;
  let year = "";
  let month = "";
  let day = "";
  tokens.forEach((token, index) => {
    const part = source[index] ?? "";
    if (token === "yyyy") year = part.padStart(4, "0");
    if (token === "yy") year = String(2000 + Number(part)).padStart(4, "0");
    if (token === "MM" || token === "M") month = pad2(Number(part));
    if (token === "dd" || token === "d") day = pad2(Number(part));
  });
  if (!year || !month || !day) return null;
  return `${year}-${month}-${day}`;
}

export function compareDateValues(a: DateValue, b: DateValue): number {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

export function addDays(value: DateValue, amount: number): DateValue {
  const date = dateValueToDate(value);
  date.setDate(date.getDate() + amount);
  return dateToDateValue(date);
}

export function addMonths(value: DateValue, amount: number): DateValue {
  const date = dateValueToDate(value);
  const day = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + amount);
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(day, last));
  return dateToDateValue(date);
}

export function addYears(value: DateValue, amount: number): DateValue {
  return addMonths(value, amount * 12);
}

export function startOfMonth(value: DateValue): DateValue {
  return `${value.slice(0, 7)}-01`;
}

export function endOfMonth(value: DateValue): DateValue {
  const [year = NaN, month = NaN] = value.split("-").map(Number);
  const last = new Date(year, month, 0).getDate();
  return `${value.slice(0, 7)}-${pad2(last)}`;
}

export function startOfYear(value: DateValue | YearValue): DateValue {
  return `${value.slice(0, 4)}-01-01`;
}

export function endOfYear(value: DateValue | YearValue): DateValue {
  return `${value.slice(0, 4)}-12-31`;
}

export function toMonthValue(value: DateValue): MonthValue {
  return value.slice(0, 7);
}

export function toYearValue(value: DateValue | MonthValue): YearValue {
  return value.slice(0, 4);
}

export function weekdayOf(value: DateValue): WeekStartsOn {
  return dateValueToDate(value).getDay() as WeekStartsOn;
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(month: MonthValue): number {
  const [year = NaN, monthIndex = NaN] = month.split("-").map(Number);
  return new Date(year, monthIndex, 0).getDate();
}

/** Inclusive day count. Null when either end is missing. */
export function rangeLengthDays(range: DateRange): number | null {
  if (!range.start || !range.end) return null;
  const [start, end] = range.start <= range.end ? [range.start, range.end] : [range.end, range.start];
  const ms = dateValueToDate(end).getTime() - dateValueToDate(start).getTime();
  return Math.round(ms / 86_400_000) + 1;
}

export function normalizeRange(range: DateRange): DateRange {
  if (range.start && range.end && range.end < range.start) {
    return { start: range.end, end: range.start };
  }
  return range;
}

export function isDateInRange(date: DateValue, range: DateRange, inclusive = true): boolean {
  if (!range.start || !range.end) return false;
  const normalized = normalizeRange(range);
  if (!normalized.start || !normalized.end) return false;
  if (inclusive) return date >= normalized.start && date <= normalized.end;
  return date > normalized.start && date < normalized.end;
}

export function shiftWeekday(day: number, weekStartsOn: WeekStartsOn): number {
  return (day - weekStartsOn + 7) % 7;
}

export function startOfWeek(value: DateValue, weekStartsOn: WeekStartsOn = 1): DateValue {
  const offset = shiftWeekday(weekdayOf(value), weekStartsOn);
  return addDays(value, -offset);
}

export function endOfWeek(value: DateValue, weekStartsOn: WeekStartsOn = 1): DateValue {
  return addDays(startOfWeek(value, weekStartsOn), 6);
}

export function weekRange(value: DateValue, weekStartsOn: WeekStartsOn = 1): DateRange {
  return { start: startOfWeek(value, weekStartsOn), end: endOfWeek(value, weekStartsOn) };
}

/** ISO-8601 week number (Monday, week 1 contains the first Thursday). */
export function isoWeekNumber(value: DateValue): number {
  const date = dateValueToDate(value);
  const utc = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  return Math.ceil(((utc.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7);
}

export function isoWeekYear(value: DateValue): number {
  const date = dateValueToDate(value);
  const utc = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - day);
  return utc.getUTCFullYear();
}

export function buildMonthGrid(
  month: MonthValue,
  options: { weekStartsOn?: WeekStartsOn; fixedWeeks?: boolean; showOutsideDays?: boolean } = {},
): CalendarCell[][] {
  const weekStartsOn = options.weekStartsOn ?? 1;
  const first = `${month}-01`;
  if (!isValidDateValue(first)) return [];
  const gridStart = startOfWeek(first, weekStartsOn);
  const last = endOfMonth(first);
  const minimumWeeks = options.fixedWeeks ? 6 : Math.ceil((shiftWeekday(weekdayOf(first), weekStartsOn) + daysInMonth(month)) / 7);
  const weeks: CalendarCell[][] = [];
  let cursor = gridStart;
  for (let week = 0; week < minimumWeeks; week += 1) {
    const row: CalendarCell[] = [];
    for (let day = 0; day < 7; day += 1) {
      const outside = cursor < first || cursor > last;
      row.push({
        date: cursor,
        outside: options.showOutsideDays === false ? outside : outside,
        weekday: weekdayOf(cursor),
        weekNumber: isoWeekNumber(cursor),
      });
      cursor = addDays(cursor, 1);
    }
    weeks.push(row);
  }
  return weeks;
}

export function dateFieldOrder(locale: string): DateFieldPart[] {
  const parts = new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(2024, 2, 5));
  const order: DateFieldPart[] = [];
  for (const part of parts) {
    if (part.type === "year" || part.type === "month" || part.type === "day") order.push(part.type);
  }
  return order.length === 3 ? order : ["day", "month", "year"];
}

export function segmentsFromDateValue(value: DateValue | null): DateSegments {
  if (!value || !isValidDateValue(value)) return { year: "", month: "", day: "" };
  const [year = "", month = "", day = ""] = value.split("-");
  return { year, month, day };
}

export function dateValueFromSegments(segments: DateSegments): DateValue | null {
  if (segments.year.length !== 4 || segments.month.length === 0 || segments.day.length === 0) return null;
  const candidate = `${segments.year}-${pad2(Number(segments.month))}-${pad2(Number(segments.day))}`;
  return isValidDateValue(candidate) ? candidate : null;
}

export function monthNames(locale: string, width: "long" | "short" | "narrow" = "long"): string[] {
  return Array.from({ length: 12 }, (_, index) =>
    new Intl.DateTimeFormat(locale, { month: width }).format(new Date(2024, index, 1)),
  );
}

export function weekdayNames(
  locale: string,
  weekStartsOn: WeekStartsOn = 1,
  width: "long" | "short" | "narrow" = "short",
): string[] {
  const sunday = new Date(2024, 0, 7);
  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(sunday);
    day.setDate(sunday.getDate() + ((index + weekStartsOn) % 7));
    return new Intl.DateTimeFormat(locale, { weekday: width }).format(day);
  });
}

export function formatDateValue(
  value: DateValue,
  options: { locale?: string; pattern?: string } = {},
): string {
  if (!isValidDateValue(value)) return "";
  const date = dateValueToDate(value);
  const locale = options.locale ?? "en";
  const pattern = options.pattern;
  if (!pattern || pattern === "P") {
    return new Intl.DateTimeFormat(locale, { year: "numeric", month: "short", day: "numeric" }).format(date);
  }
  if (pattern === "PPP") {
    return new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric" }).format(date);
  }
  const names = monthNames(locale, pattern.includes("MMMM") ? "long" : "short");
  const [year = "", month = "", day = ""] = value.split("-");
  const fields: Record<string, string> = {
    yyyy: year,
    yy: year.slice(2),
    MMMM: names[Number(month) - 1] ?? month,
    MMM: names[Number(month) - 1] ?? month,
    MM: month,
    M: String(Number(month)),
    dd: day,
    d: String(Number(day)),
  };
  return pattern.replace(/yyyy|yy|MMMM|MMM|MM|M|dd|d/g, (token) => fields[token] ?? token);
}

export function builtinDatePresets(today: DateValue): DatePreset[] {
  const monthStart = startOfMonth(today);
  const previousMonthDay = addMonths(monthStart, -1);
  return [
    { id: "today", range: { start: today, end: today } },
    { id: "yesterday", range: { start: addDays(today, -1), end: addDays(today, -1) } },
    { id: "last7", range: { start: addDays(today, -6), end: today } },
    { id: "last30", range: { start: addDays(today, -29), end: today } },
    { id: "thisMonth", range: { start: monthStart, end: endOfMonth(today) } },
    { id: "lastMonth", range: { start: startOfMonth(previousMonthDay), end: endOfMonth(previousMonthDay) } },
    { id: "thisYear", range: { start: startOfYear(today), end: endOfYear(today) } },
  ];
}

export function decadeStart(year: number): number {
  return Math.floor(year / 10) * 10;
}
