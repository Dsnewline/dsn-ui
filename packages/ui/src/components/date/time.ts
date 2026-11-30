import type { TimeConstraintOptions, TimeInterval, TimeValue } from "./types";
import { pad2 } from "./calendar-date";

const TIME_24 = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/;

export type ParsedTime = {
  hour: number;
  minute: number;
  second: number;
};

export function parseTimeValue(input: string | null | undefined): TimeValue | null {
  if (input == null) return null;
  const trimmed = input.trim();
  const meridiem = trimmed.match(/^(\d{1,2})(?::(\d{2}))?(?::(\d{2}))?\s*([AaPp][Mm])$/);
  if (meridiem) {
    let hour = Number(meridiem[1]);
    const minute = Number(meridiem[2] ?? "0");
    const second = Number(meridiem[3] ?? "0");
    const pm = meridiem[4]?.toLowerCase() === "pm";
    if (hour < 1 || hour > 12 || minute > 59 || second > 59) return null;
    if (hour === 12) hour = pm ? 12 : 0;
    else if (pm) hour += 12;
    return formatTimeParts(hour, minute, second, Boolean(meridiem[3]));
  }
  const match = trimmed.match(TIME_24);
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  const second = Number(match[3] ?? "0");
  if (hour > 23 || minute > 59 || second > 59) return null;
  return formatTimeParts(hour, minute, second, Boolean(match[3]));
}

export function formatTimeParts(hour: number, minute: number, second = 0, withSeconds = false): TimeValue {
  const base = `${pad2(hour)}:${pad2(minute)}`;
  return withSeconds ? `${base}:${pad2(second)}` : base;
}

export function splitTime(value: TimeValue): ParsedTime {
  const parsed = parseTimeValue(value);
  const source = parsed ?? "00:00:00";
  const [hour = 0, minute = 0, second = 0] = source.split(":").map(Number);
  return { hour, minute, second };
}

export function timeToSeconds(value: TimeValue): number {
  const { hour, minute, second } = splitTime(value);
  return hour * 3600 + minute * 60 + second;
}

export function secondsToTime(total: number, withSeconds = false): TimeValue {
  const normalized = ((total % 86_400) + 86_400) % 86_400;
  const hour = Math.floor(normalized / 3600);
  const minute = Math.floor((normalized % 3600) / 60);
  const second = normalized % 60;
  return formatTimeParts(hour, minute, second, withSeconds);
}

export function formatTimeValue(
  value: TimeValue,
  options: { hourCycle?: 12 | 24; locale?: string; showSeconds?: boolean } = {},
): string {
  const parsed = parseTimeValue(value);
  if (!parsed) return "";
  const { hour, minute, second } = splitTime(parsed);
  const showSeconds = options.showSeconds ?? parsed.length > 5;
  if ((options.hourCycle ?? 24) === 24) {
    return formatTimeParts(hour, minute, second, showSeconds);
  }
  const date = new Date(2024, 0, 1, hour, minute, second);
  return new Intl.DateTimeFormat(options.locale ?? "en", {
    hour: "numeric",
    minute: "2-digit",
    second: showSeconds ? "2-digit" : undefined,
    hourCycle: "h12",
  }).format(date);
}

export function snapTime(value: TimeValue, steps: { hour?: number; minute?: number; second?: number }): TimeValue {
  const { hour, minute, second } = splitTime(value);
  const hourStep = steps.hour ?? 1;
  const minuteStep = steps.minute ?? 1;
  const secondStep = steps.second ?? 1;
  const snappedHour = Math.min(23, Math.round(hour / hourStep) * hourStep);
  const snappedMinute = Math.min(59, Math.round(minute / minuteStep) * minuteStep);
  const snappedSecond = Math.min(59, Math.round(second / secondStep) * secondStep);
  return formatTimeParts(snappedHour, snappedMinute, snappedSecond, value.length > 5);
}

export function compareTimeValues(a: TimeValue, b: TimeValue): number {
  return timeToSeconds(a) - timeToSeconds(b);
}

export function isTimeWithinInterval(value: TimeValue, interval: TimeInterval, allowOvernight = false): boolean {
  const time = timeToSeconds(value);
  const start = timeToSeconds(interval.start);
  const end = timeToSeconds(interval.end);
  if (start <= end) return time >= start && time <= end;
  if (!allowOvernight) return false;
  return time >= start || time <= end;
}

export function isOvernightRange(start: TimeValue, end: TimeValue): boolean {
  return timeToSeconds(end) < timeToSeconds(start);
}

export function isTimeDisabled(value: TimeValue, options: TimeConstraintOptions = {}): boolean {
  const parsed = parseTimeValue(value);
  if (!parsed) return true;
  const { hour, minute, second } = splitTime(parsed);
  if (options.disabledHours?.includes(hour)) return true;
  if (options.disabledMinutes?.includes(minute)) return true;
  if (options.disabledSeconds?.includes(second)) return true;
  if (options.disabledTimes?.some((item) => timeToSeconds(item) === timeToSeconds(parsed))) return true;
  if (options.minTime && timeToSeconds(parsed) < timeToSeconds(options.minTime)) return true;
  if (options.maxTime && timeToSeconds(parsed) > timeToSeconds(options.maxTime)) return true;
  if (options.disabledIntervals?.some((interval) => isTimeWithinInterval(parsed, interval, options.allowOvernight))) {
    return true;
  }
  return false;
}

export function isTimeRangeAllowed(
  start: TimeValue | null,
  end: TimeValue | null,
  options: TimeConstraintOptions = {},
): boolean {
  if (!start || !end) return false;
  if (isTimeDisabled(start, options) || isTimeDisabled(end, options)) return false;
  if (isOvernightRange(start, end)) return options.allowOvernight === true;
  return timeToSeconds(start) <= timeToSeconds(end);
}

export function timeColumn(max: number, step: number): number[] {
  const safeStep = Number.isFinite(step) ? Math.max(1, Math.floor(step)) : 1;
  const values: number[] = [];
  for (let value = 0; value <= max; value += safeStep) values.push(value);
  return values;
}
